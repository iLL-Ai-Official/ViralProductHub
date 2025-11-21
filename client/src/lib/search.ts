import { BLOG_POSTS } from './blogPosts';

export interface Product {
  id: number;
  title: string;
  description: string;
  price: string;
  amazonLink?: string;
}

export interface SearchResult {
  type: 'product' | 'blog';
  id: number;
  title: string;
  description: string;
  slug?: string;
}

export const PRODUCTS_DATA: Product[] = [
  { id: 1, title: "Damascus Carbon Tactical Knife", description: "Premium Damascus steel folding knife with carbon fiber handle", price: "$249.99", amazonLink: "https://www.amazon.com/s?k=damascus+tactical+knife&tag=m3ntallyil0d1-20" },
  { id: 2, title: "Adjustable Flamethrower Torch", description: "Precision flamethrower torch with adjustable flame", price: "$199.99", amazonLink: "https://www.amazon.com/s?k=flamethrower+torch&tag=m3ntallyil0d1-20" },
  { id: 3, title: "Red Laser Pointer Pro", description: "Industrial-grade laser pointer with pinpoint accuracy", price: "$149.99", amazonLink: "https://www.amazon.com/s?k=laser+pointer&tag=m3ntallyil0d1-20" },
  { id: 6, title: "Levitating Moon Lamp Pro", description: "Magnetic levitating moon lamp with realistic crater details", price: "$89.99", amazonLink: "https://www.amazon.com/s?k=levitating+moon+lamp&tag=m3ntallyil0d1-20" },
  { id: 7, title: "Professional Phone Gimbal", description: "3-axis smartphone gimbal with AI tracking", price: "$149.00", amazonLink: "https://www.amazon.com/s?k=phone+gimbal&tag=m3ntallyil0d1-20" },
  { id: 8, title: "Smart Temperature Mug", description: "Smart mug with digital display that maintains temperature", price: "$129.95", amazonLink: "https://www.amazon.com/s?k=smart+mug&tag=m3ntallyil0d1-20" },
  { id: 9, title: "RGB Cloud Light Pro", description: "Sound-reactive LED cloud light with dynamic RGB effects", price: "$59.99", amazonLink: "https://www.amazon.com/s?k=cloud+light&tag=m3ntallyil0d1-20" },
  { id: 10, title: "AR Smart Glasses", description: "Augmented reality glasses with holographic display", price: "$599.99", amazonLink: "https://www.amazon.com/s?k=ar+glasses&tag=m3ntallyil0d1-20" },
  { id: 21, title: "Professional Drone 4K", description: "Mini 4K drone with AI tracking and obstacle avoidance", price: "$299.99", amazonLink: "https://www.amazon.com/s?k=4k+drone&tag=m3ntallyil0d1-20" },
  { id: 22, title: "Professional Ring Light 4K", description: "Studio-quality ring light for content creators", price: "$89.99", amazonLink: "https://www.amazon.com/s?k=ring+light&tag=m3ntallyil0d1-20" },
];

export function searchProducts(query: string): Product[] {
  const lowerQuery = query.toLowerCase();
  return PRODUCTS_DATA.filter(product => 
    product.title.toLowerCase().includes(lowerQuery) ||
    product.description.toLowerCase().includes(lowerQuery)
  );
}

export function searchBlogs(query: string) {
  const lowerQuery = query.toLowerCase();
  return BLOG_POSTS.filter(blog =>
    blog.title.toLowerCase().includes(lowerQuery) ||
    blog.excerpt.toLowerCase().includes(lowerQuery) ||
    blog.category.toLowerCase().includes(lowerQuery)
  );
}

export function combinedSearch(query: string): SearchResult[] {
  const products = searchProducts(query).map(p => ({
    type: 'product' as const,
    id: p.id,
    title: p.title,
    description: p.description,
  }));

  const blogs = searchBlogs(query).map(b => ({
    type: 'blog' as const,
    id: b.id,
    title: b.title,
    description: b.excerpt,
    slug: b.slug,
  }));

  return [...products, ...blogs];
}

export function getRelatedProducts(currentId: number, limit: number = 3): Product[] {
  return PRODUCTS_DATA.filter(p => p.id !== currentId).slice(0, limit);
}

export function getRelatedBlogs(currentSlug: string, limit: number = 3) {
  return BLOG_POSTS.filter(b => b.slug !== currentSlug).slice(0, limit);
}
