import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { generateSora2Prompt, getProductList, generateBlogPost, getBlogTopics } from "./groq-service";
import { insertPromptSchema, insertBlogSchema } from "@shared/schema";

export async function registerRoutes(app: Express): Promise<Server> {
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
