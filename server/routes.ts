import type { Express, Request, Response, NextFunction } from "express";
import type { Session } from "express-session";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { generateSora2Prompt, getProductList, generateBlogPost, getBlogTopics } from "./groq-service";
import { insertPromptSchema, insertBlogSchema } from "@shared/schema";
import bcrypt from "bcrypt";
import Stripe from "stripe";

declare global {
  namespace Express {
    interface Request {
      userId?: string;
      session?: Session & { userId?: string };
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

  // Payment: Create Stripe session
  app.post("/api/payment/create-session", authMiddleware, async (req, res) => {
    try {
      if (!process.env.STRIPE_SECRET_KEY) {
        return res.status(500).json({ message: "Payment system not configured" });
      }

      const stripe = new Stripe(process.env.STRIPE_SECRET_KEY);
      const { tier } = req.body;
      const user = await storage.getUser(req.userId!);
      if (!user) {
        return res.status(404).json({ message: "User not found" });
      }

      const priceMap: { [key: string]: number } = {
        pro: 4900,
        premium: 9900,
      };

      const amount = priceMap[tier];
      if (!amount) {
        return res.status(400).json({ message: "Invalid tier" });
      }

      const session = await stripe.checkout.sessions.create({
        payment_method_types: ["card"],
        line_items: [
          {
            price_data: {
              currency: "usd",
              product_data: {
                name: `The Best Stuff - ${tier === "pro" ? "Pro" : "Premium"} Plan`,
                description: "Affiliate subscription",
              },
              unit_amount: amount,
              recurring: {
                interval: "month",
                interval_count: 1,
              },
            },
            quantity: 1,
          },
        ],
        mode: "subscription",
        success_url: `${process.env.REPLIT_DOMAINS || "http://localhost:5000"}/admin/dashboard?session_id={CHECKOUT_SESSION_ID}`,
        cancel_url: `${process.env.REPLIT_DOMAINS || "http://localhost:5000"}/pricing`,
        customer_email: user.email || undefined,
        metadata: {
          userId: user.id,
          tier,
        },
      });

      res.json({ sessionId: session.id });
    } catch (error) {
      res.status(500).json({ message: "Payment session creation failed" });
    }
  });

  // Payment: Webhook for subscription updates
  app.post("/api/payment/webhook", async (req, res) => {
    try {
      if (!process.env.STRIPE_SECRET_KEY || !process.env.STRIPE_WEBHOOK_SECRET) {
        return res.status(500).json({ message: "Payment system not configured" });
      }

      const stripe = new Stripe(process.env.STRIPE_SECRET_KEY);
      const sig = req.headers["stripe-signature"] as string;
      
      const event = stripe.webhooks.constructEvent(
        req.body,
        sig,
        process.env.STRIPE_WEBHOOK_SECRET
      );

      if (event.type === "checkout.session.completed") {
        const session = event.data.object as any;
        const userId = session.metadata?.userId;
        const tier = session.metadata?.tier;

        if (userId && tier) {
          await storage.updateUser(userId, {
            subscriptionTier: tier,
            paymentStatus: "active",
          });
        }
      }

      res.json({ received: true });
    } catch (error) {
      res.status(400).json({ message: "Webhook verification failed" });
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

  const httpServer = createServer(app);
  return httpServer;
}
