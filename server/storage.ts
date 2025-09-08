import { type User, type InsertUser, type Product, type InsertProduct, type GalleryItem, type InsertGalleryItem, type Content, type InsertContent } from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  getUser(id: string): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  
  getProducts(): Promise<Product[]>;
  getProductsByCategory(category: string): Promise<Product[]>;
  getProduct(id: string): Promise<Product | undefined>;
  createProduct(product: InsertProduct): Promise<Product>;
  updateProduct(id: string, product: Partial<InsertProduct>): Promise<Product | undefined>;
  deleteProduct(id: string): Promise<boolean>;
  
  getGalleryItems(): Promise<GalleryItem[]>;
  getGalleryItem(id: string): Promise<GalleryItem | undefined>;
  createGalleryItem(item: InsertGalleryItem): Promise<GalleryItem>;
  updateGalleryItem(id: string, item: Partial<InsertGalleryItem>): Promise<GalleryItem | undefined>;
  deleteGalleryItem(id: string): Promise<boolean>;
  
  getContent(key: string): Promise<Content | undefined>;
  getAllContent(): Promise<Content[]>;
  createOrUpdateContent(content: InsertContent): Promise<Content>;
}

export class MemStorage implements IStorage {
  private users: Map<string, User>;
  private products: Map<string, Product>;
  private galleryItems: Map<string, GalleryItem>;
  private content: Map<string, Content>;

  constructor() {
    this.users = new Map();
    this.products = new Map();
    this.galleryItems = new Map();
    this.content = new Map();
    
    // Initialize default content
    this.initializeDefaultData();
  }

  private initializeDefaultData() {
    const defaultContent = [
      {
        id: randomUUID(),
        key: "hero_title",
        title: "آینه پازل",
        description: "و شیشه های تخصصی",
        content: "تولیدکننده انواع آینه پازل، آینه بگ لایت، شاسی کنسول و شیشه های تخصصی با کیفیت برتر و طراحی منحصر به فرد",
        updatedAt: new Date(),
      },
      {
        id: randomUUID(),
        key: "company_phone",
        title: null,
        description: null,
        content: "09159127816",
        updatedAt: new Date(),
      },
    ];

    defaultContent.forEach(item => {
      this.content.set(item.key, item);
    });

    // Initialize sample products
    const sampleProducts = [
      {
        id: randomUUID(),
        name: "آینه پازل مدرن",
        description: "آینه های پازل با طراحی منحصر به فرد و کیفیت بالا. مناسب برای فضاهای مسکونی و تجاری. امکان سفارشی سازی طرح و اندازه.",
        category: "puzzle-mirrors",
        image: "/api/placeholder/600/400",
        images: ["/api/placeholder/600/400", "/api/placeholder/600/400"],
        features: ["کیفیت بالا و ضمانت", "نصب رایگان", "مشاوره تخصصی"],
        isActive: true,
        createdAt: new Date(),
      },
      {
        id: randomUUID(),
        name: "آینه بگ لایت LED",
        description: "آینه های روشنایی دار با تکنولوژی LED مدرن. مناسب برای حمام، سالن زیبایی و فضاهای تجاری. قابلیت تنظیم نور.",
        category: "big-light-mirrors",
        image: "/api/placeholder/600/400",
        images: ["/api/placeholder/600/400", "/api/placeholder/600/400"],
        features: ["تکنولوژی LED پیشرفته", "قابلیت تنظیم نور", "مقاوم در برابر رطوبت"],
        isActive: true,
        createdAt: new Date(),
      },
    ];

    sampleProducts.forEach(product => {
      this.products.set(product.id, product);
    });

    // Initialize sample gallery items
    const sampleGalleryItems = [
      {
        id: randomUUID(),
        title: "آینه پازل مدرن",
        description: "سالن زیبایی لوکس",
        image: "/api/placeholder/600/400",
        category: "puzzle-mirrors",
        projectType: "commercial",
        isActive: true,
        createdAt: new Date(),
      },
      {
        id: randomUUID(),
        title: "آینه بگ لایت",
        description: "هتل پنج ستاره",
        image: "/api/placeholder/600/400",
        category: "big-light-mirrors",
        projectType: "commercial",
        isActive: true,
        createdAt: new Date(),
      },
    ];

    sampleGalleryItems.forEach(item => {
      this.galleryItems.set(item.id, item);
    });
  }

  async getUser(id: string): Promise<User | undefined> {
    return this.users.get(id);
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    return Array.from(this.users.values()).find(user => user.username === username);
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const id = randomUUID();
    const user: User = { ...insertUser, id };
    this.users.set(id, user);
    return user;
  }

  async getProducts(): Promise<Product[]> {
    return Array.from(this.products.values()).filter(p => p.isActive);
  }

  async getProductsByCategory(category: string): Promise<Product[]> {
    return Array.from(this.products.values()).filter(p => p.category === category && p.isActive);
  }

  async getProduct(id: string): Promise<Product | undefined> {
    return this.products.get(id);
  }

  async createProduct(product: InsertProduct): Promise<Product> {
    const id = randomUUID();
    const newProduct: Product = { 
      ...product, 
      id, 
      images: product.images || null,
      features: product.features || null,
      isActive: product.isActive !== false,
      createdAt: new Date() 
    };
    this.products.set(id, newProduct);
    return newProduct;
  }

  async updateProduct(id: string, product: Partial<InsertProduct>): Promise<Product | undefined> {
    const existing = this.products.get(id);
    if (!existing) return undefined;
    
    const updated: Product = { ...existing, ...product };
    this.products.set(id, updated);
    return updated;
  }

  async deleteProduct(id: string): Promise<boolean> {
    return this.products.delete(id);
  }

  async getGalleryItems(): Promise<GalleryItem[]> {
    return Array.from(this.galleryItems.values()).filter(item => item.isActive);
  }

  async getGalleryItem(id: string): Promise<GalleryItem | undefined> {
    return this.galleryItems.get(id);
  }

  async createGalleryItem(item: InsertGalleryItem): Promise<GalleryItem> {
    const id = randomUUID();
    const newItem: GalleryItem = { 
      ...item, 
      id, 
      description: item.description || null,
      category: item.category || null,
      projectType: item.projectType || null,
      isActive: item.isActive !== false,
      createdAt: new Date() 
    };
    this.galleryItems.set(id, newItem);
    return newItem;
  }

  async updateGalleryItem(id: string, item: Partial<InsertGalleryItem>): Promise<GalleryItem | undefined> {
    const existing = this.galleryItems.get(id);
    if (!existing) return undefined;
    
    const updated: GalleryItem = { ...existing, ...item };
    this.galleryItems.set(id, updated);
    return updated;
  }

  async deleteGalleryItem(id: string): Promise<boolean> {
    return this.galleryItems.delete(id);
  }

  async getContent(key: string): Promise<Content | undefined> {
    return this.content.get(key);
  }

  async getAllContent(): Promise<Content[]> {
    return Array.from(this.content.values());
  }

  async createOrUpdateContent(content: InsertContent): Promise<Content> {
    const existing = this.content.get(content.key);
    const newContent: Content = {
      id: existing?.id || randomUUID(),
      ...content,
      title: content.title || null,
      description: content.description || null,
      content: content.content || null,
      updatedAt: new Date(),
    };
    this.content.set(content.key, newContent);
    return newContent;
  }
}

export const storage = new MemStorage();
