import type { Express, Request } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertProductSchema, insertGalleryItemSchema, insertContentSchema } from "@shared/schema";

// Extend Express Request interface to include session
declare module 'express-serve-static-core' {
  interface Request {
    session: {
      userId?: string;
      isAdmin?: boolean;
      destroy(callback?: (err?: any) => void): void;
    };
  }
}

export async function registerRoutes(app: Express): Promise<Server> {
  // Auth routes
  app.post("/api/auth/login", async (req, res) => {
    try {
      const { username, password } = req.body;
      
      // Check against hardcoded admin credentials
      if (username === "mohamadnadimi84@gmail.com" && password === "Akliir") {
        req.session.userId = "admin";
        req.session.isAdmin = true;
        res.json({ success: true, user: { username, id: "admin" } });
      } else {
        res.status(401).json({ message: "اطلاعات ورود نادرست است" });
      }
    } catch (error) {
      res.status(500).json({ message: "خطای سرور" });
    }
  });

  app.post("/api/auth/logout", async (req, res) => {
    req.session.destroy((err) => {
      if (err) {
        res.status(500).json({ message: "خطا در خروج از سیستم" });
      } else {
        res.json({ success: true });
      }
    });
  });

  app.get("/api/auth/me", async (req, res) => {
    if (req.session.userId && req.session.isAdmin) {
      res.json({ 
        user: { 
          id: req.session.userId, 
          username: "mohamadnadimi84@gmail.com" 
        } 
      });
    } else {
      res.status(401).json({ message: "Unauthorized" });
    }
  });

  // Product routes
  app.get("/api/products", async (req, res) => {
    try {
      const products = await storage.getProducts();
      res.json(products);
    } catch (error) {
      res.status(500).json({ message: "خطا در دریافت محصولات" });
    }
  });

  app.get("/api/products/category/:category", async (req, res) => {
    try {
      const products = await storage.getProductsByCategory(req.params.category);
      res.json(products);
    } catch (error) {
      res.status(500).json({ message: "خطا در دریافت محصولات دسته بندی" });
    }
  });

  app.get("/api/products/:id", async (req, res) => {
    try {
      const product = await storage.getProduct(req.params.id);
      if (!product) {
        return res.status(404).json({ message: "محصول یافت نشد" });
      }
      res.json(product);
    } catch (error) {
      res.status(500).json({ message: "خطا در دریافت محصول" });
    }
  });

  app.post("/api/products", async (req, res) => {
    if (!req.session.isAdmin) {
      return res.status(401).json({ message: "دسترسی غیر مجاز" });
    }

    try {
      const validatedData = insertProductSchema.parse(req.body);
      const product = await storage.createProduct(validatedData);
      res.json(product);
    } catch (error) {
      res.status(400).json({ message: "داده های ورودی نامعتبر" });
    }
  });

  app.put("/api/products/:id", async (req, res) => {
    if (!req.session.isAdmin) {
      return res.status(401).json({ message: "دسترسی غیر مجاز" });
    }

    try {
      const product = await storage.updateProduct(req.params.id, req.body);
      if (!product) {
        return res.status(404).json({ message: "محصول یافت نشد" });
      }
      res.json(product);
    } catch (error) {
      res.status(500).json({ message: "خطا در بروزرسانی محصول" });
    }
  });

  app.delete("/api/products/:id", async (req, res) => {
    if (!req.session.isAdmin) {
      return res.status(401).json({ message: "دسترسی غیر مجاز" });
    }

    try {
      const deleted = await storage.deleteProduct(req.params.id);
      if (!deleted) {
        return res.status(404).json({ message: "محصول یافت نشد" });
      }
      res.json({ success: true });
    } catch (error) {
      res.status(500).json({ message: "خطا در حذف محصول" });
    }
  });

  // Gallery routes
  app.get("/api/gallery", async (req, res) => {
    try {
      const items = await storage.getGalleryItems();
      res.json(items);
    } catch (error) {
      res.status(500).json({ message: "خطا در دریافت گالری" });
    }
  });

  app.post("/api/gallery", async (req, res) => {
    if (!req.session.isAdmin) {
      return res.status(401).json({ message: "دسترسی غیر مجاز" });
    }

    try {
      const validatedData = insertGalleryItemSchema.parse(req.body);
      const item = await storage.createGalleryItem(validatedData);
      res.json(item);
    } catch (error) {
      res.status(400).json({ message: "داده های ورودی نامعتبر" });
    }
  });

  app.put("/api/gallery/:id", async (req, res) => {
    if (!req.session.isAdmin) {
      return res.status(401).json({ message: "دسترسی غیر مجاز" });
    }

    try {
      const item = await storage.updateGalleryItem(req.params.id, req.body);
      if (!item) {
        return res.status(404).json({ message: "آیتم گالری یافت نشد" });
      }
      res.json(item);
    } catch (error) {
      res.status(500).json({ message: "خطا در بروزرسانی آیتم گالری" });
    }
  });

  app.delete("/api/gallery/:id", async (req, res) => {
    if (!req.session.isAdmin) {
      return res.status(401).json({ message: "دسترسی غیر مجاز" });
    }

    try {
      const deleted = await storage.deleteGalleryItem(req.params.id);
      if (!deleted) {
        return res.status(404).json({ message: "آیتم گالری یافت نشد" });
      }
      res.json({ success: true });
    } catch (error) {
      res.status(500).json({ message: "خطا در حذف آیتم گالری" });
    }
  });

  // Content routes
  app.get("/api/content", async (req, res) => {
    try {
      const content = await storage.getAllContent();
      res.json(content);
    } catch (error) {
      res.status(500).json({ message: "خطا در دریافت محتوا" });
    }
  });

  app.get("/api/content/:key", async (req, res) => {
    try {
      const content = await storage.getContent(req.params.key);
      if (!content) {
        return res.status(404).json({ message: "محتوا یافت نشد" });
      }
      res.json(content);
    } catch (error) {
      res.status(500).json({ message: "خطا در دریافت محتوا" });
    }
  });

  app.post("/api/content", async (req, res) => {
    if (!req.session.isAdmin) {
      return res.status(401).json({ message: "دسترسی غیر مجاز" });
    }

    try {
      const validatedData = insertContentSchema.parse(req.body);
      const content = await storage.createOrUpdateContent(validatedData);
      res.json(content);
    } catch (error) {
      res.status(400).json({ message: "داده های ورودی نامعتبر" });
    }
  });

  // Simple placeholder image API
  app.get("/api/placeholder/:width/:height", (req, res) => {
    const { width, height } = req.params;
    res.redirect(`https://via.placeholder.com/${width}x${height}/1a1a1a/10b981?text=Persepuzzle`);
  });

  const httpServer = createServer(app);
  return httpServer;
}
