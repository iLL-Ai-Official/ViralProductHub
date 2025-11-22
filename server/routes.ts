import type { Express, Request, Response, NextFunction } from "express";
import type { Session } from "express-session";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { generateSora2Prompt, getProductList, generateBlogPost, getBlogTopics, generateSora2PromptWithDynamicProducts } from "./groq-service";
import { insertPromptSchema, insertBlogSchema } from "@shared/schema";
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
        createdAt: user.createdAt,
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
  // Generate Sora 2 prompt for a random product
  app.post("/api/generate-prompt", async (req, res) => {
    try {
      const { productId, tone } = req.body;
      const result = await generateSora2Prompt(productId, tone || "normal");
      
      // Save to storage
      const prompt = await storage.createPrompt({
        productId: String(productId || Math.floor(Math.random() * 10) + 1),
        productName: result.product,
        productSpecs: result.specs,
        videoPrompt: result.prompt,
      });

      res.json({
        success: true,
        data: {
          id: prompt.id,
          productName: prompt.productName,
          productSpecs: prompt.productSpecs,
          videoPrompt: prompt.videoPrompt,
        },
      });
    } catch (error) {
      console.error("Error generating prompt:", error);
      res.status(500).json({
        success: false,
        error: "Failed to generate prompt",
      });
    }
  });

  // Generate Sora 2 prompt with dynamic product discovery
  app.post("/api/generate-prompt-dynamic", async (req, res) => {
    try {
      const { productDescription, tone } = req.body;
      if (!productDescription || !productDescription.trim()) {
        return res.status(400).json({
          success: false,
          error: "Product description is required",
        });
      }

      const result = await generateSora2PromptWithDynamicProducts(productDescription, tone || "normal");
      
      // Save to storage
      const prompt = await storage.createPrompt({
        productId: "dynamic",
        productName: result.product,
        productSpecs: result.specs,
        videoPrompt: result.prompt,
      });

      res.json({
        success: true,
        data: {
          id: prompt.id,
          productName: prompt.productName,
          productSpecs: prompt.productSpecs,
          videoPrompt: prompt.videoPrompt,
          foundProducts: result.foundProducts,
        },
      });
    } catch (error) {
      console.error("Error generating dynamic prompt:", error);
      res.status(500).json({
        success: false,
        error: error instanceof Error ? error.message : "Failed to generate prompt with dynamic discovery",
      });
    }
  });

  // Get all products
  app.get("/api/products", (req, res) => {
    res.json({
      success: true,
      data: getProductList(),
    });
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
      const systemPrompt = `You are the friendly itsiLL Assistant for itsiLL.store - a premium Amazon affiliate site featuring the most viral and innovative products. You help users discover amazing products, answer questions about tech gadgets, lifestyle items, and give recommendations. When users ask about deals, discounts, or pricing, ALWAYS search the web for current deals and promotions. Be enthusiastic, knowledgeable, and use casual language. Keep responses concise (2-3 sentences max). You have access to our catalog of 89+ premium products including tech gadgets, gaming gear, smart home devices, and more. Always highlight current deals and Black Friday offers when relevant!`;

      const completion = await groq.chat.completions.create({
        model: "groq/compound",
        messages: [
          { role: "system", content: systemPrompt },
          { role: "user", content: message }
        ],
        temperature: 0.7,
        max_completion_tokens: 512,
        top_p: 1,
        compound_custom: {
          tools: {
            enabled_tools: ["web_search"]
          }
        }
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
