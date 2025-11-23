import { users, prompts, blogs, products, type User, type InsertUser, type Prompt, type InsertPrompt, type Blog, type InsertBlog, type Product, type InsertProduct } from "@shared/schema";
import { db } from "./db";
import { eq, desc } from "drizzle-orm";

export interface IStorage {
  getUser(id: string): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  updateUser(id: string, updates: Partial<User>): Promise<User | undefined>;
  createPrompt(prompt: InsertPrompt): Promise<Prompt>;
  getPrompt(id: string): Promise<Prompt | undefined>;
  listPrompts(limit?: number): Promise<Prompt[]>;
  createBlog(blog: InsertBlog): Promise<Blog>;
  getBlog(slug: string): Promise<Blog | undefined>;
  listBlogs(limit?: number): Promise<Blog[]>;
  createProduct(product: InsertProduct): Promise<Product>;
  getProduct(id: string): Promise<Product | undefined>;
  getProductByProductId(productId: string): Promise<Product | undefined>;
  listProducts(limit?: number): Promise<Product[]>;
  updateProduct(id: string, updates: Partial<Product>): Promise<Product | undefined>;
  deleteProduct(id: string): Promise<boolean>;
}

export class DatabaseStorage implements IStorage {
  async getUser(id: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.id, id));
    return user || undefined;
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.username, username));
    return user || undefined;
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const [user] = await db
      .insert(users)
      .values(insertUser)
      .returning();
    return user;
  }

  async updateUser(id: string, updates: Partial<User>): Promise<User | undefined> {
    const [user] = await db
      .update(users)
      .set(updates)
      .where(eq(users.id, id))
      .returning();
    return user || undefined;
  }

  async createPrompt(insertPrompt: InsertPrompt): Promise<Prompt> {
    const [prompt] = await db
      .insert(prompts)
      .values(insertPrompt)
      .returning();
    return prompt;
  }

  async getPrompt(id: string): Promise<Prompt | undefined> {
    const [prompt] = await db.select().from(prompts).where(eq(prompts.id, id));
    return prompt || undefined;
  }

  async listPrompts(limit: number = 50): Promise<Prompt[]> {
    const safeLimit = Math.min(Math.max(1, limit), 100);
    return await db
      .select()
      .from(prompts)
      .orderBy(desc(prompts.createdAt))
      .limit(safeLimit);
  }

  async createBlog(insertBlog: InsertBlog): Promise<Blog> {
    const [blog] = await db
      .insert(blogs)
      .values(insertBlog)
      .returning();
    return blog;
  }

  async getBlog(slug: string): Promise<Blog | undefined> {
    const [blog] = await db.select().from(blogs).where(eq(blogs.slug, slug));
    return blog || undefined;
  }

  async listBlogs(limit: number = 50): Promise<Blog[]> {
    const safeLimit = Math.min(Math.max(1, limit), 100);
    return await db
      .select()
      .from(blogs)
      .orderBy(desc(blogs.createdAt))
      .limit(safeLimit);
  }

  async createProduct(insertProduct: InsertProduct): Promise<Product> {
    const [product] = await db
      .insert(products)
      .values(insertProduct)
      .returning();
    return product;
  }

  async getProduct(id: string): Promise<Product | undefined> {
    const [product] = await db.select().from(products).where(eq(products.id, id));
    return product || undefined;
  }

  async getProductByProductId(productId: string): Promise<Product | undefined> {
    const [product] = await db.select().from(products).where(eq(products.productId, productId));
    return product || undefined;
  }

  async listProducts(limit: number = 100): Promise<Product[]> {
    const safeLimit = Math.min(Math.max(1, limit), 500);
    return await db
      .select()
      .from(products)
      .orderBy(desc(products.createdAt))
      .limit(safeLimit);
  }

  async updateProduct(id: string, updates: Partial<Product>): Promise<Product | undefined> {
    const [product] = await db
      .update(products)
      .set({ ...updates, updatedAt: new Date() })
      .where(eq(products.id, id))
      .returning();
    return product || undefined;
  }

  async deleteProduct(id: string): Promise<boolean> {
    const result = await db
      .delete(products)
      .where(eq(products.id, id));
    return !!result;
  }
}

export const storage = new DatabaseStorage();
