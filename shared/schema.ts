import { sql } from "drizzle-orm";
import { pgTable, text, varchar, timestamp } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const users = pgTable("users", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  username: text("username").notNull().unique(),
  password: text("password").notNull(),
  email: text("email"),
  amazonAssociateId: text("amazon_associate_id").default("m3ntallyil0d1-20"),
  subscriptionTier: text("subscription_tier").default("free"),
  paymentStatus: text("payment_status").default("active"),
  isOwner: text("is_owner").default("false"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const prompts = pgTable("prompts", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  productId: text("product_id").notNull(),
  productName: text("product_name").notNull(),
  productSpecs: text("product_specs").notNull(),
  videoPrompt: text("video_prompt").notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const blogs = pgTable("blogs", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  slug: text("slug").notNull().unique(),
  title: text("title").notNull(),
  category: text("category").notNull(),
  excerpt: text("excerpt").notNull(),
  content: text("content").notNull(),
  readTime: text("read_time").notNull(),
  date: text("date").notNull(),
  image: text("image").notNull(),
  featuredProducts: text("featured_products").notNull().default("[]"), // JSON array of product recommendations
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const blackFridayDeals = pgTable("black_friday_deals", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  productId: text("product_id").notNull(),
  productName: text("product_name").notNull(),
  originalPrice: text("original_price").notNull(),
  dealPrice: text("deal_price").notNull(),
  discountPercent: text("discount_percent").notNull(),
  dealDescription: text("deal_description").notNull(),
  active: text("active").default("true").notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const products = pgTable("products", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  productId: text("product_id").notNull().unique(),
  name: text("name").notNull(),
  specs: text("specs").notNull(),
  amazonLink: text("amazon_link").notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});

export const insertUserSchema = createInsertSchema(users).pick({
  username: true,
  password: true,
  email: true,
}).extend({
  email: z.string().email().optional(),
});

export const insertPromptSchema = createInsertSchema(prompts).omit({
  id: true,
  createdAt: true,
});

export const insertBlogSchema = createInsertSchema(blogs).omit({
  id: true,
  createdAt: true,
});

export const insertProductSchema = createInsertSchema(products).omit({
  id: true,
  createdAt: true,
  updatedAt: true,
});

export type InsertUser = z.infer<typeof insertUserSchema>;
export type User = typeof users.$inferSelect;
export type InsertProduct = z.infer<typeof insertProductSchema>;
export type Product = typeof products.$inferSelect;

export const subscriptionPlans = [
  { tier: "free", name: "Starter", price: 0, features: ["Basic analytics", "Default associate ID"] },
  { tier: "pro", name: "Pro", price: 49, features: ["Custom associate ID", "Advanced analytics", "Priority support"] },
  { tier: "premium", name: "Premium", price: 99, features: ["Custom associate ID", "Full analytics suite", "24/7 support", "White label options"] }
];
export type InsertPrompt = z.infer<typeof insertPromptSchema>;
export type Prompt = typeof prompts.$inferSelect;
export type InsertBlog = z.infer<typeof insertBlogSchema>;
export type Blog = typeof blogs.$inferSelect;
