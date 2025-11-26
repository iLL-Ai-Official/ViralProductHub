import type { Express, Request, Response, NextFunction } from "express";
import type { Session } from "express-session";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { generateSora2Prompt, getProductList, generateBlogPost, getBlogTopics, searchProductsWithGroq, generateSora2PromptForProduct } from "./groq-service";
import { insertPromptSchema, insertBlogSchema, insertProductSchema } from "@shared/schema";
import bcrypt from "bcrypt";
import Stripe from "stripe";
import Groq from "groq-sdk";

declare global {
  namespace Express {
    interface SessionData {
      userId?: string;
    }
    interface Request {
      userId?: string;
    }
  }
}

const authMiddleware = async (req: Request, res: Response, next: NextFunction) => {
  const userId = (req.session as any)?.userId;
  if (!userId) {
    return res.status(401).json({ message: "Not authenticated" });
  }
  req.userId = userId;
  next();
};

const adminMiddleware = async (req: Request, res: Response, next: NextFunction) => {
  const userId = (req.session as any)?.userId;
  if (!userId) {
    return res.status(401).json({ message: "Not authenticated" });
  }
  
  const user = await storage.getUser(userId);
  if (!user || user.isOwner !== "true") {
    return res.status(403).json({ message: "Admin access required" });
  }
  
  req.userId = userId;
  next();
};

export async function registerRoutes(app: Express): Promise<Server> {
  // Auth: Signup
  app.post("/api/auth/signup", async (req, res) => {
    try {
      const { username, password, email } = req.body;
      
      if (!username || !password) {
        return res.status(400).json({ message: "Username and password required" });
      }

      const existing = await storage.getUserByUsername(username);
      if (existing) {
        return res.status(400).json({ message: "Username already taken" });
      }

      const hashedPassword = await bcrypt.hash(password, 10);
      const user = await storage.createUser({
        username,
        password: hashedPassword,
        email: email || undefined,
      });

      (req.session as any).userId = user.id;
      res.json({ success: true, message: "Account created" });
    } catch (error) {
      res.status(500).json({ message: "Signup failed" });
    }
  });

  // Auth: Login
  app.post("/api/auth/login", async (req, res) => {
    try {
      const { username, password } = req.body;

      const user = await storage.getUserByUsername(username);
      if (!user) {
        return res.status(401).json({ message: "Invalid credentials" });
      }

      const valid = await bcrypt.compare(password, user.password);
      if (!valid) {
        return res.status(401).json({ message: "Invalid credentials" });
      }

      (req.session as any).userId = user.id;
      res.json({ success: true, message: "Logged in" });
    } catch (error) {
      res.status(500).json({ message: "Login failed" });
    }
  });

  // Auth: Get current user
  app.get("/api/auth/me", authMiddleware, async (req, res) => {
    try {
      const user = await storage.getUser(req.userId!);
      if (!user) {
        return res.status(404).json({ message: "User not found" });
      }
      res.json({
        id: user.id,
        username: user.username,
        email: user.email,
        amazonAssociateId: user.amazonAssociateId,
        subscriptionTier: user.subscriptionTier,
        credits: parseInt(user.credits || "50"),
        createdAt: user.createdAt,
        isOwner: user.isOwner,
      });
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch user" });
    }
  });

  // Auth: Update Associate ID
  app.post("/api/auth/update-associate-id", authMiddleware, async (req, res) => {
    try {
      const { amazonAssociateId } = req.body;
      if (!amazonAssociateId) {
        return res.status(400).json({ message: "Associate ID required" });
      }

      await storage.updateUser(req.userId!, { amazonAssociateId });
      res.json({ success: true, message: "Associate ID updated" });
    } catch (error) {
      res.status(500).json({ message: "Update failed" });
    }
  });

  // Auth: Logout
  app.post("/api/auth/logout", (req, res) => {
    (req.session as any)?.destroy((err: Error | null) => {
      if (err) return res.status(500).json({ message: "Logout failed" });
      res.json({ success: true, message: "Logged out" });
    });
  });

  // Payment: Create Cash App payment link
  app.post("/api/payment/create-session", authMiddleware, async (req, res) => {
    try {
      const { tier } = req.body;
      const user = await storage.getUser(req.userId!);
      if (!user) {
        return res.status(404).json({ message: "User not found" });
      }

      const priceMap: { [key: string]: string } = {
        pro: "$49",
        premium: "$99",
      };

      const price = priceMap[tier];
      if (!price) {
        return res.status(400).json({ message: "Invalid tier" });
      }

      // Cash App payment link - sends to illaithegptstore
      const cashAppUrl = `https://cash.app/illaithegptstore/${price}`;

      // Save pending payment to user
      await storage.updateUser(req.userId!, {
        subscriptionTier: tier,
        paymentStatus: "pending",
      });

      res.json({ 
        success: true,
        paymentUrl: cashAppUrl,
        message: `Please send ${price} to @illaithegptstore on Cash App for ${tier === "pro" ? "Pro" : "Premium"} tier`,
      });
    } catch (error) {
      res.status(500).json({ message: "Payment session creation failed" });
    }
  });

  // Payment: Confirm Cash App payment (manual confirmation for now)
  app.post("/api/payment/confirm", authMiddleware, async (req, res) => {
    try {
      const user = await storage.getUser(req.userId!);
      if (!user) {
        return res.status(404).json({ message: "User not found" });
      }

      // Confirm the subscription tier
      await storage.updateUser(req.userId!, {
        paymentStatus: "active",
      });

      res.json({ 
        success: true, 
        message: `Successfully upgraded to ${user.subscriptionTier} tier`,
        tier: user.subscriptionTier,
      });
    } catch (error) {
      res.status(500).json({ message: "Payment confirmation failed" });
    }
  });
  // Generate Sora 2 prompt for a random product (requires auth and credits)
  app.post("/api/generate-prompt", authMiddleware, async (req, res) => {
    try {
      const { productId, tone } = req.body;
      
      // Check user credits
      const user = await storage.getUser(req.userId!);
      if (!user) {
        return res.status(404).json({ success: false, error: "User not found" });
      }
      
      const credits = parseInt(user.credits || "50");
      if (credits < 1) {
        return res.status(400).json({ 
          success: false, 
          error: "Insufficient credits. You need at least 1 credit to generate prompts.",
          credits 
        });
      }
      
      const result = await generateSora2Prompt(productId, tone || "normal");
      
      // Save to storage
      const prompt = await storage.createPrompt({
        productId: String(productId || Math.floor(Math.random() * 10) + 1),
        productName: result.product,
        productSpecs: result.specs,
        videoPrompt: result.prompt,
      });

      // Deduct 1 credit
      const newCredits = credits - 1;
      await storage.updateUser(req.userId!, { credits: String(newCredits) });

      res.json({
        success: true,
        data: {
          id: prompt.id,
          productName: prompt.productName,
          productSpecs: prompt.productSpecs,
          videoPrompt: prompt.videoPrompt,
        },
        credits: newCredits,
      });
    } catch (error) {
      console.error("Error generating prompt:", error);
      res.status(500).json({
        success: false,
        error: "Failed to generate prompt",
      });
    }
  });

  // Generate Sora 2 prompt with dynamic product discovery - REAL PRODUCTS ONLY (requires auth and credits)
  app.post("/api/generate-prompt-dynamic", authMiddleware, async (req, res) => {
    try {
      const { search, tone } = req.body;
      
      if (!search || typeof search !== "string") {
        return res.status(400).json({
          success: false,
          error: "Search query required",
        });
      }

      // Check user credits
      const user = await storage.getUser(req.userId!);
      if (!user) {
        return res.status(404).json({ success: false, error: "User not found" });
      }
      
      const credits = parseInt(user.credits || "50");
      if (credits < 1) {
        return res.status(400).json({ 
          success: false, 
          error: "Insufficient credits. You need at least 1 credit to generate prompts.",
          credits 
        });
      }

      // Search for REAL products on Amazon
      const foundProducts = await searchProductsWithGroq(search);
      
      if (!foundProducts || foundProducts.length === 0) {
        return res.status(404).json({
          success: false,
          error: "No products found matching your search. Try a different search term.",
        });
      }

      // Use the first product found
      const product = foundProducts[0];

      // Generate prompt with strict anti-hallucination safeguards
      const result = await generateSora2PromptForProduct(product, tone || "normal");

      // Save to storage
      const prompt = await storage.createPrompt({
        productId: "dynamic",
        productName: result.product,
        productSpecs: result.specs,
        videoPrompt: result.prompt,
      });

      // Deduct 1 credit
      const newCredits = credits - 1;
      await storage.updateUser(req.userId!, { credits: String(newCredits) });

      res.json({
        success: true,
        data: {
          id: prompt.id,
          productName: prompt.productName,
          productSpecs: prompt.productSpecs,
          videoPrompt: prompt.videoPrompt,
          foundCount: foundProducts.length,
          allProducts: foundProducts, // Return all found products for user to choose from
        },
        credits: newCredits,
      });
    } catch (error) {
      console.error("Error in dynamic product search:", error);
      res.status(500).json({
        success: false,
        error: "Failed to search for products. Please try again.",
      });
    }
  });

  // Bulk generate video prompts for all products (admin only)
  app.post("/api/bulk-generate-videos", adminMiddleware, async (req, res) => {
    try {
      const user = await storage.getUser(req.userId!);
      if (!user) {
        return res.status(404).json({ success: false, error: "User not found" });
      }

      const credits = parseInt(user.credits || "50");
      const allProducts = getProductList();
      const createdPrompts: any[] = [];
      let creditsUsed = 0;

      // Generate prompts for ALL products
      for (const product of allProducts) {
        // Check if we have enough credits
        if (credits - creditsUsed < 1) {
          break;
        }

        try {
          const result = await generateSora2PromptForProduct(product, "viral");
          
          // Save to storage
          const prompt = await storage.createPrompt({
            productId: String(product.id || Math.random()),
            productName: result.product,
            productSpecs: result.specs,
            videoPrompt: result.prompt,
          });

          createdPrompts.push({
            id: prompt.id,
            productName: prompt.productName,
            productSpecs: prompt.productSpecs,
          });

          creditsUsed += 1;
        } catch (error) {
          console.error(`Error generating prompt for ${product.name}:`, error);
          // Continue with next product
        }
      }

      // Deduct credits
      const newCredits = credits - creditsUsed;
      await storage.updateUser(req.userId!, { credits: String(newCredits) });

      res.json({
        success: true,
        data: {
          generatedCount: createdPrompts.length,
          totalProducts: allProducts.length,
          creditsUsed,
          creditsRemaining: newCredits,
          prompts: createdPrompts,
        },
      });
    } catch (error) {
      console.error("Error in bulk generation:", error);
      res.status(500).json({
        success: false,
        error: "Failed to generate bulk prompts",
      });
    }
  });

  // Get all products (public)
  app.get("/api/products", async (req, res) => {
    try {
      const products = await storage.listProducts(500);
      res.json({
        success: true,
        data: products,
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        error: "Failed to fetch products",
      });
    }
  });

  // Create product (admin only)
  app.post("/api/products", adminMiddleware, async (req, res) => {
    try {
      const validation = insertProductSchema.safeParse(req.body);
      if (!validation.success) {
        const errors = validation.error.errors.map(e => e.message).join("; ");
        return res.status(400).json({ message: `Invalid product data: ${errors}` });
      }

      const product = await storage.createProduct(validation.data);
      res.json({
        success: true,
        message: "Product created",
        data: product,
      });
    } catch (error) {
      console.error("Error creating product:", error);
      res.status(500).json({ message: "Failed to create product" });
    }
  });

  // Update product (admin only)
  app.put("/api/products/:id", adminMiddleware, async (req, res) => {
    try {
      const { name, specs, amazonLink, productId } = req.body;
      
      if (!name || !specs || !amazonLink || !productId) {
        return res.status(400).json({ message: "All fields required" });
      }

      // Validate Amazon link format
      const validation = insertProductSchema.safeParse({ name, specs, amazonLink, productId });
      if (!validation.success) {
        const errors = validation.error.errors.map(e => e.message).join("; ");
        return res.status(400).json({ message: `Invalid product data: ${errors}` });
      }

      const product = await storage.updateProduct(req.params.id, {
        name,
        specs,
        amazonLink,
        productId,
      });

      if (!product) {
        return res.status(404).json({ message: "Product not found" });
      }

      res.json({
        success: true,
        message: "Product updated",
        data: product,
      });
    } catch (error) {
      console.error("Error updating product:", error);
      res.status(500).json({ message: "Failed to update product" });
    }
  });

  // Delete product (admin only)
  app.delete("/api/products/:id", adminMiddleware, async (req, res) => {
    try {
      const success = await storage.deleteProduct(req.params.id);
      if (!success) {
        return res.status(404).json({ message: "Product not found" });
      }

      res.json({
        success: true,
        message: "Product deleted",
      });
    } catch (error) {
      console.error("Error deleting product:", error);
      res.status(500).json({ message: "Failed to delete product" });
    }
  });

  // Get prompt history
  app.get("/api/prompts", async (req, res) => {
    try {
      const requestedLimit = req.query.limit ? parseInt(req.query.limit as string) : 50;
      const limit = Math.min(Math.max(1, requestedLimit), 100);
      const prompts = await storage.listPrompts(limit);
      res.json({
        success: true,
        data: prompts,
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        error: "Failed to fetch prompts",
      });
    }
  });

  // Get specific prompt
  app.get("/api/prompts/:id", async (req, res) => {
    try {
      const prompt = await storage.getPrompt(req.params.id);
      if (!prompt) {
        return res.status(404).json({
          success: false,
          error: "Prompt not found",
        });
      }
      res.json({
        success: true,
        data: prompt,
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        error: "Failed to fetch prompt",
      });
    }
  });

  // Get all blogs
  app.get("/api/blogs", async (req, res) => {
    try {
      const requestedLimit = req.query.limit ? parseInt(req.query.limit as string) : 50;
      const limit = Math.min(Math.max(1, requestedLimit), 100);
      const blogList = await storage.listBlogs(limit);
      res.json({
        success: true,
        data: blogList,
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        error: "Failed to fetch blogs",
      });
    }
  });

  // Get specific blog by slug
  app.get("/api/blogs/:slug", async (req, res) => {
    try {
      const blog = await storage.getBlog(req.params.slug);
      if (!blog) {
        return res.status(404).json({
          success: false,
          error: "Blog not found",
        });
      }
      res.json({
        success: true,
        data: blog,
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        error: "Failed to fetch blog",
      });
    }
  });

  // Chat Assistant
  app.post("/api/chat", async (req, res) => {
    try {
      const { message } = req.body;
      
      if (!message || typeof message !== 'string') {
        return res.status(400).json({ reply: "Please provide a valid message" });
      }

      const groq = new Groq({ apiKey: process.env.GROQ_API_KEY });
      
      // Real products from catalog - link to product detail pages on site
      const realProducts = [
        { id: 3, name: "Red Laser Pointer Pro", price: "$29.99", discount: "$49.99" },
        { id: 5, name: "Tactical Flashlight Laser", price: "$39.99", discount: "$59.99" },
        { id: 1, name: "Damascus Carbon Tactical Knife", price: "$249.99", discount: "$349.99" },
        { id: 7, name: "Professional Phone Gimbal", price: "$149.00", discount: "$199.00" },
        { id: 9, name: "RGB Cloud Light Pro", price: "$59.99", discount: "$79.99" },
        { id: 16, name: "8K Webcam Ultra", price: "$199.99", discount: "$249.99" },
        { id: 38, name: "Premium Wireless Earbuds", price: "$129.99", discount: "$179.99" },
        { id: 44, name: "Luxury Smartwatch", price: "$399.99", discount: "$499.99" },
        { id: 6, name: "Levitating Moon Lamp Pro", price: "$89.99", discount: "$129.99" },
        { id: 12, name: "RGB Mechanical Keyboard", price: "$159.99", discount: "$199.99" },
        { id: 26, name: "Mini 4K Drone Pro", price: "$299.00" },
        { id: 10, name: "AR Smart Glasses", price: "$599.99", discount: "$799.99" },
      ];
      
      const productsContext = realProducts.map(p => {
        const priceInfo = p.discount ? `${p.price}, was ${p.discount}` : p.price;
        return `- ${p.name} (${priceInfo}): /product/${p.id}`;
      }).join('\n');
      
      const systemPrompt = `You are the friendly itsiLL Assistant for itsiLL.store.

⚠️ CRITICAL RULES - YOU MUST FOLLOW:
1. ONLY recommend products from the list below
2. NEVER invent or make up product names
3. NEVER mention products not in this list
4. NEVER create fake product links
5. If a user asks about a product not in the list, say "We don't carry that, but check out these similar items!" and suggest from the list

✅ PRODUCTS YOU CAN RECOMMEND (THESE ARE THE ONLY ONES):
${productsContext}

FORMATTING:
- Use markdown links: [Product Name](/product/id)
- Example: "Check out the [Red Laser Pointer Pro](/product/3) for just $29.99!"

STYLE:
- Enthusiastic but honest
- Casual language
- 2-3 sentences max
- Only recommend products from the list above`;


      const completion = await groq.chat.completions.create({
        model: "groq/compound",
        messages: [
          { role: "system", content: systemPrompt },
          { role: "user", content: message }
        ],
        temperature: 0.7,
        max_completion_tokens: 256,
        top_p: 1,
      } as any);

      const reply = completion.choices[0]?.message?.content || "I'm having trouble understanding. Can you rephrase?";
      res.json({ reply });
    } catch (error) {
      console.error('Chat error:', error);
      res.status(500).json({ reply: "Sorry, I'm having trouble right now. Try again later!" });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
