import { users, prompts, blogs, type User, type InsertUser, type Prompt, type InsertPrompt, type Blog, type InsertBlog } from "@shared/schema";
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
}

export const storage = new DatabaseStorage();
