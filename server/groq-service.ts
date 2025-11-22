import Groq from "groq-sdk";
import fs from "fs";
import path from "path";

const groq = new Groq({
  apiKey: process.env.GROQ_API_KEY,
});

// Path to discovered products file
const DISCOVERED_PRODUCTS_PATH = path.join(process.cwd(), "server", "discovered-products.json");

// Generate Amazon affiliate link
function generateAmazonLink(productName: string): string {
  const searchQuery = encodeURIComponent(productName);
  return `https://www.amazon.com/s?k=${searchQuery}&linkCode=ll2&tag=m3ntallyil0d1-20&language=en_US&ref_=as_li_ss_tl`;
}

function loadDiscoveredProducts(): any[] {
  try {
    if (fs.existsSync(DISCOVERED_PRODUCTS_PATH)) {
      const data = fs.readFileSync(DISCOVERED_PRODUCTS_PATH, "utf-8");
      return JSON.parse(data);
    }
  } catch (error) {
    console.error("Error loading discovered products:", error);
  }
  return [];
}

function saveDiscoveredProduct(product: { name: string; specs: string }): void {
  try {
    const discovered = loadDiscoveredProducts();
    
    // Check if product already exists
    const exists = discovered.some(p => p.name.toLowerCase() === product.name.toLowerCase());
    if (exists) return;
    
    // Add new product with auto-increment ID and Amazon link
    const newId = Math.max(...discovered.map(p => p.id || 0), 100) + 1;
    const newProduct = {
      id: newId,
      name: product.name,
      specs: product.specs,
      amazonLink: generateAmazonLink(product.name),
      discoveredAt: new Date().toISOString(),
    };
    
    discovered.push(newProduct);
    fs.writeFileSync(DISCOVERED_PRODUCTS_PATH, JSON.stringify(discovered, null, 2));
  } catch (error) {
    console.error("Error saving discovered product:", error);
  }
}

export function getAllProducts(): any[] {
  const discovered = loadDiscoveredProducts();
  return [...PRODUCTS, ...discovered];
}

// Groq web search for dynamic product discovery using compound model
async function searchProductsWithGroq(userQuery: string): Promise<{ name: string; specs: string }[]> {
  try {
    const completion = await groq.chat.completions.create({
      model: "groq/compound",
      messages: [
        {
          role: "user",
          content: `Find 3-5 popular trending products that match this description: "${userQuery}". For each product, provide its name and key specifications. Return ONLY a JSON array with objects containing "name" and "specs" fields. Example: [{"name":"Product Name","specs":"Feature 1, Feature 2, Feature 3"}]. Return only the JSON array, nothing else.`,
        }
      ],
      temperature: 0.7,
      max_completion_tokens: 1024,
      top_p: 1,
      compound_custom: {
        tools: {
          enabled_tools: ["web_search"]
        }
      }
    });

    const content = completion.choices[0]?.message?.content || '[]';
    
    // Extract JSON from response
    const jsonMatch = content.match(/\[[\s\S]*\]/);
    if (!jsonMatch) return [];
    
    const products = JSON.parse(jsonMatch[0]);
    return Array.isArray(products) ? products : [];
  } catch (error) {
    console.error('Groq web search error:', error);
    throw error;
  }
}

const PRODUCTS = [
  { id: 1, name: "Damascus Carbon Tactical Knife", specs: "Premium Damascus steel, carbon fiber handle, 3.5\" blade, professional edge retention", amazonLink: generateAmazonLink("Damascus Carbon Tactical Knife") },
  { id: 2, name: "Adjustable Flamethrower Torch", specs: "Professional grade, adjustable flame control, 10ft range, portable design", amazonLink: generateAmazonLink("Adjustable Flamethrower Torch") },
  { id: 3, name: "Red Laser Pointer Pro", specs: "Industrial-grade, 500m range, pinpoint accuracy, waterproof, 5mW power", amazonLink: generateAmazonLink("Red Laser Pointer Pro") },
  { id: 4, name: "Pearl Handle Luxury Knife", specs: "Mother-of-pearl inlay, Damascus blade, vintage style, 4\" blade", amazonLink: generateAmazonLink("Pearl Handle Luxury Knife") },
  { id: 5, name: "Tactical Flashlight Laser", specs: "Military-grade, integrated red laser, 1000 lumens, aluminum body", amazonLink: generateAmazonLink("Tactical Flashlight Laser") },
  { id: 6, name: "Levitating Moon Lamp Pro", specs: "Magnetic suspension, 3D printed lunar surface, 360° rotation, USB powered", amazonLink: generateAmazonLink("Levitating Moon Lamp Pro") },
  { id: 7, name: "Professional Phone Gimbal", specs: "3-axis stabilization, AI tracking, 30-min battery, 4K compatible", amazonLink: generateAmazonLink("Professional Phone Gimbal") },
  { id: 8, name: "Smart Temperature Mug", specs: "Digital display, maintains 40-60°C, 400ml capacity, wireless charging", amazonLink: generateAmazonLink("Smart Temperature Mug") },
  { id: 9, name: "RGB Cloud Light Pro", specs: "Sound-reactive LEDs, 16 color modes, 500W power, smart app control", amazonLink: generateAmazonLink("RGB Cloud Light Pro") },
  { id: 10, name: "AR Smart Glasses", specs: "Holographic display, gesture control, 8-hour battery, 1080p resolution", amazonLink: generateAmazonLink("AR Smart Glasses") },
  { id: 56, name: "Professional Martial Arts Nunchucks", specs: "Black wooden sticks, professional chain link, training weapon, durable construction", amazonLink: generateAmazonLink("Professional Martial Arts Nunchucks") },
  { id: 57, name: "Tactical Combat Dagger", specs: "Sharp blade, black tactical handle, professional combat blade, utility knife", amazonLink: generateAmazonLink("Tactical Combat Dagger") },
  { id: 58, name: "Net Gun Launcher", specs: "Projectile launcher, extends 20 feet, bright tactical design, outdoor range", amazonLink: generateAmazonLink("Net Gun Launcher") },
  { id: 59, name: "Suction Cup Wall Climber", specs: "Adhesive suction hands, colorful design, climbs smooth surfaces, reusable", amazonLink: generateAmazonLink("Suction Cup Wall Climber") },
  { id: 60, name: "Flying Boomerang Toy", specs: "Aerodynamic design, returns to thrower, 50-foot flight range, red and yellow colors", amazonLink: generateAmazonLink("Flying Boomerang Toy") },
  { id: 61, name: "Ninja Shuriken Throwing Stars", specs: "Metal star throwing weapons, 6-piece set, leather pouch included, professional grade", amazonLink: generateAmazonLink("Ninja Shuriken Throwing Stars") },
  { id: 62, name: "Brass Knuckles Self Defense", specs: "Gold metallic finish, palm grip design, compact pocket size, self-defense weapon", amazonLink: generateAmazonLink("Brass Knuckles Self Defense") },
  { id: 63, name: "Boxing Protective Headgear", specs: "Black padded protection, adjustable sizing, foam padding, combat sports approved", amazonLink: generateAmazonLink("Boxing Protective Headgear") },
  { id: 64, name: "Safety Protective Glasses", specs: "Clear transparent lens, black frame, lab-grade protection, impact resistant", amazonLink: generateAmazonLink("Safety Protective Glasses") },
  { id: 65, name: "Pistol Shaped Lighter", specs: "Metal construction, tactical black design, windproof flame, 3 inch long", amazonLink: generateAmazonLink("Pistol Shaped Lighter") },
  { id: 66, name: "Glass Water Pipe", specs: "Hand-blown glass, multiple chambers, 10 inch height, decorative design", amazonLink: generateAmazonLink("Glass Water Pipe") },
  { id: 67, name: "Decorative Glass Smoking Pipe", specs: "Artistic hand-blown design, colorful patterns, 4 inch length, tobacco use", amazonLink: generateAmazonLink("Decorative Glass Smoking Pipe") },
  { id: 68, name: "Rolling Papers Bundle", specs: "Premium natural gum, includes rolling machine, multiple packs, all tobacco use", amazonLink: generateAmazonLink("Rolling Papers Bundle") },
  { id: 69, name: "Vacuum Sealed Storage Bags", specs: "Reusable design, airtight seal, food-grade plastic, 10-pack variety sizes", amazonLink: generateAmazonLink("Vacuum Sealed Storage Bags") },
];

type ToneModifier = "normal" | "craziness" | "virality" | "humor" | "satisfying" | "pov" | "transformation" | "unboxing" | "problem-solution";

function buildSystemPrompt(tone: ToneModifier): string {
  const basePrompt = `You are a creative director for viral AI-generated videos using Sora 2. Create ENGAGING, creative video prompts showcasing REAL product features and capabilities.

CRITICAL RULES - YOU MUST FOLLOW THESE:
- ONLY describe actual product capabilities from the specs provided
- NEVER invent features the product doesn't have
- NEVER make false claims about what the product can do
- NEVER pretend the product does something impossible
- Focus on creative CINEMATOGRAPHY and PRESENTATION, not fictional capabilities

Be CREATIVELY ENGAGING:
- Include cinematic camera movements and dynamic angles
- Add compelling lighting and visual effects that showcase the product
- Use fast transitions and pacing to maintain interest
- Create professional, high-quality visual storytelling
- Include authentic use-case scenarios
- Add dramatic music cues that enhance the actual product experience
- Use humor about REAL scenarios, not invented nonsense
- Always demonstrate ACTUAL product features mentioned in specs

Return ONLY the video prompt, nothing else. Make it vivid and detailed enough for Sora 2 to render an incredible video.`;

  const toneModifiers: Record<ToneModifier, string> = {
    normal: basePrompt,
    craziness: basePrompt + `

AMPLIFIED FOR MAXIMUM ENERGY:
- Make the cinematography wild and intense
- Use extreme close-ups, fast cuts, and dynamic transitions
- Create high-energy scenarios showing the product in action
- Add surreal but REALISTIC visual effects
- Keep all features AUTHENTIC - only showcase what the product actually does
- Make the REAL capabilities look incredible through visual storytelling`,
    virality: basePrompt + `

AMPLIFIED FOR MAXIMUM SHAREABILITY:
- Focus on moments that make people want to see what the product really does
- Build tension that pays off with actual product benefits
- Showcase REAL features that solve actual problems
- Use trending visual styles and editing techniques
- Create memorable moments centered on authentic product use
- Make people curious about the real product capabilities`,
    humor: basePrompt + `

AMPLIFIED FOR MAXIMUM HUMOR:
- Make it funny through realistic, relatable scenarios
- Include comedic takes on REAL product use cases
- Add lighthearted jokes about authentic features
- Create humor from practical, honest product demonstrations
- Use timing and editing for comedic effect
- Keep all humor grounded in what the product actually does`,
    satisfying: basePrompt + `

SATISFYING STYLE - ASMR/RELAXING FORMAT:
- Show smooth, deliberate movements and close-ups
- Focus on satisfying textures, sounds, and tactile elements
- Use slow-motion shots for dramatic effect
- Include product details and mechanisms in action
- Create calming background music or ambient sounds
- Emphasize the pleasure of using this product
- Show peaceful, meditative product interactions
- Build visual satisfaction through precise movements`,
    pov: basePrompt + `

FIRST-PERSON POV STYLE:
- Shoot from the user's perspective as if they're holding/using the product
- Use hand movements and first-person camera angles
- Show the product through the user's eyes
- Include immersive point-of-view shots
- Make viewers feel like they're experiencing the product directly
- Include perspective shifts and interactive-style elements
- Create an immersive, "you are there" experience
- Show how naturally the product integrates into daily use`,
    transformation: basePrompt + `

TRANSFORMATION/BEFORE-AFTER STYLE:
- Show a clear "before" state and "after" state
- Highlight the dramatic change the product creates
- Use split-screen or transition effects to show transformation
- Demonstrate the product solving a specific problem
- Make the improvement visually obvious and compelling
- Show the journey from problem to solution
- Use satisfying transition moments
- Emphasize the positive impact the product has`,
    unboxing: basePrompt + `

UNBOXING EXPERIENCE STYLE:
- Start with the product unopened/packaged
- Reveal the unboxing process step-by-step
- Show packaging design, protection, and presentation
- Highlight what's included and how it's organized
- Showcase the first moment of product discovery
- Use close-ups of packaging, details, and accessories
- Build excitement through the reveal process
- Include the tactile experience of opening and exploring`,
    "problem-solution": basePrompt + `

PROBLEM-SOLUTION STYLE:
- Open by clearly showing a real problem or pain point
- Demonstrate the struggle or frustration in relatable terms
- Introduce the product as the solution
- Show step-by-step how the product solves the problem
- Highlight the relief and improvement after using it
- Focus on practical, tangible benefits
- Make the solution feel obvious and necessary
- End with satisfied user experiencing the benefit`,
  };

  return toneModifiers[tone];
}

export async function generateSora2Prompt(productId?: number, tone: ToneModifier = "normal"): Promise<{ product: string; specs: string; prompt: string }> {
  const product = productId 
    ? PRODUCTS.find(p => p.id === productId) || PRODUCTS[Math.floor(Math.random() * PRODUCTS.length)]
    : PRODUCTS[Math.floor(Math.random() * PRODUCTS.length)];

  const completion = await groq.chat.completions.create({
    model: "llama-3.3-70b-versatile",
    max_tokens: 500,
    messages: [
      {
        role: "system",
        content: buildSystemPrompt(tone),
      },
      {
        role: "user",
        content: `Create a CRAZY VIRAL Sora 2 video prompt for this product: ${product.name}
        
Product Specifications: ${product.specs}

Make it the most viral, addictive video concept ever. Include all specs in the prompt. Be WILD.`,
      },
    ],
  });

  const basePrompt = completion.choices[0]?.message?.content || "";
  
  // Add disclaimer with perfect on-screen text
  const disclaimer = `\n\n[IMPORTANT: Include these text overlays on screen with PERFECT SPELLING]:
- At the bottom of the video: "⚠️ Disclaimer: This video contains AI-generated content created using Sora 2."
- At the very end (final 2 seconds): "As an Amazon Associate I earn from qualifying purchases"
- Ensure all text is clearly visible, properly spelled, and easy to read with professional formatting.`;
  
  const prompt = basePrompt + disclaimer;

  return {
    product: product.name,
    specs: product.specs,
    prompt: prompt,
  };
}

interface BlogTopic {
  slug: string;
  title: string;
  category: string;
  excerpt: string;
  date: string;
  readTime: string;
  productIds: number[]; // Product IDs to recommend in the blog
  isHowTo?: boolean;
}

const BLOG_TOPICS: BlogTopic[] = [
  { slug: "how-to-proper-storage-organization-guide", title: "How to Store Collectibles and Accessories: Complete Storage & Organization Guide", category: "HOWTO", excerpt: "Master the art of storing and organizing your collection with proper techniques. Learn preservation methods, airtight storage solutions, and product recommendations for keeping items fresh.", date: "Nov 23, 2024", readTime: "10 min", productIds: [69, 66, 67, 68, 35], isHowTo: true },
  { slug: "how-to-clay-animation-complete-guide", title: "How to Create Clay Animation: Complete Beginner's Guide to Stop Motion", category: "HOWTO", excerpt: "Master clay animation from start to finish. Learn techniques, equipment, and product recommendations for creating stunning stop-motion videos.", date: "Nov 22, 2024", readTime: "14 min", productIds: [63, 64, 14, 16, 24, 7], isHowTo: true },
  { slug: "how-to-build-home-music-studio", title: "How to Build a Home Music Studio: Complete Beginner's Guide", category: "HOWTO", excerpt: "Step-by-step guide to setting up a professional music studio at home. We'll cover everything from microphones to mixing gear.", date: "Nov 21, 2024", readTime: "12 min", productIds: [13, 17, 20, 29, 33, 35], isHowTo: true },
  { slug: "home-studio-audio-setup-guide", title: "Home Studio Audio Setup: Microphones, Monitors & Acoustics", category: "HOWTO", excerpt: "Complete audio guide for home studios. Learn about condenser mics, pop filters, XLR cables, and professional audio interfaces.", date: "Nov 20, 2024", readTime: "10 min", productIds: [13, 29, 33, 35, 17, 20], isHowTo: true },
  { slug: "podcast-studio-setup-budget-guide", title: "Podcast Studio Setup on a Budget: Professional Results Without Breaking Bank", category: "HOWTO", excerpt: "Create a podcasting studio with minimal budget. Essential gear recommendations and setup tips from industry experts.", date: "Nov 19, 2024", readTime: "9 min", productIds: [13, 17, 29, 33, 18], isHowTo: true },
  { slug: "streaming-setup-2024-complete-guide", title: "Streaming Setup 2024: Complete Step-by-Step Guide for Beginners", category: "HOWTO", excerpt: "Everything you need to start streaming on Twitch or YouTube. Hardware, software, and tips from professional streamers.", date: "Nov 18, 2024", readTime: "11 min", productIds: [16, 13, 14, 23, 28, 18], isHowTo: true },
  { slug: "gaming-room-setup-rgb-guide", title: "Gaming Room Setup: RGB Lighting & Ergonomic Guide", category: "HOWTO", excerpt: "Transform your gaming space. Complete setup guide with RGB lighting, gaming chair, peripherals, and optimal desk layout.", date: "Nov 17, 2024", readTime: "10 min", productIds: [27, 32, 21, 12, 56], isHowTo: true },
  { slug: "content-creator-desk-complete-guide", title: "Content Creator Desk Setup: Tools, Lighting & Layout Guide", category: "HOWTO", excerpt: "Build the perfect creator desk. Includes lighting, microphone setup, monitor layout, and essential accessories.", date: "Nov 16, 2024", readTime: "10 min", productIds: [14, 13, 23, 24, 30, 28], isHowTo: true },
  { slug: "why-creators-obsessed-299-drone", title: "Why Creators Are Obsessed With This $299 Drone", category: "GADGETS", excerpt: "The ultimate vlogging companion that's changing how creators capture content. Here's why it went viral.", date: "Nov 15, 2024", readTime: "5 min", productIds: [26] },
  { slug: "ai-powered-lighting-professional-budget", title: "AI-Powered Lighting Setup: Professional Content on Budget", category: "TECH", excerpt: "We tested the latest AI lights and the results are insane. Content creators are abandoning traditional" , date: "Nov 14, 2024", readTime: "8 min", productIds: [14, 24, 23] },
];

export async function generateBlogPost(topic: BlogTopic): Promise<{ title: string; category: string; excerpt: string; content: string; date: string; readTime: string; slug: string; image: string; featuredProducts: string }> {
  // Get product details for recommendations
  const productDetails = topic.productIds
    .map(id => PRODUCTS.find(p => p.id === id))
    .filter(p => p !== undefined)
    .map(p => `- ${p!.name}: ${p!.specs}`)
    .join("\n");

  const isHowTo = topic.isHowTo ? "This is a HOW-TO/GUIDE article. Include specific steps and recommendations." : "";

  const completion = await groq.chat.completions.create({
    model: "llama-3.3-70b-versatile",
    max_tokens: 2500,
    messages: [
      {
        role: "system",
        content: `You are an expert tech blogger writing engaging, informative articles for a tech product review site. Write a detailed, well-structured blog post that naturally incorporates the recommended products throughout the content. Include real information, actual benefits, and honest takes. Make it engaging and shareable but always truthful.

Format your response as a single cohesive blog post with multiple paragraphs. Use clear section breaks with simple headers when appropriate. Write in a conversational, engaging tone that appeals to tech enthusiasts and content creators.

IMPORTANT: Throughout the article, mention the recommended products naturally in context. For example, if discussing audio setup, mention the specific microphone models and equipment.`,
      },
      {
        role: "user",
        content: `Write a full blog post about: "${topic.title}"

Category: ${topic.category}
Brief outline: ${topic.excerpt}
${isHowTo}

Recommended products to feature in this article:
${productDetails}

Write a comprehensive 1000-1400 word blog post that covers the topic in depth, naturally recommending the featured products where relevant. Make it informative, engaging, and shareable. IMPORTANT: Make sure to mention the products by name throughout the article in relevant sections.`,
      },
    ],
  });

  const content = completion.choices[0]?.message?.content || "";
  const image = `/blog-images/${topic.slug}.png`;

  // Create featured products array with links
  const featuredProducts = topic.productIds
    .map(id => {
      const product = PRODUCTS.find(p => p.id === id);
      if (!product) return null;
      return {
        id: product.id,
        name: product.name,
        specs: product.specs,
        link: `https://www.amazon.com/s?k=${encodeURIComponent(product.name)}&linkCode=ll2&tag=m3ntallyil0d1-20&language=en_US&ref_=as_li_ss_tl`,
      };
    })
    .filter(p => p !== null);

  return {
    title: topic.title,
    category: topic.category,
    excerpt: topic.excerpt,
    content: content,
    date: topic.date,
    readTime: topic.readTime,
    slug: topic.slug,
    image: image,
    featuredProducts: JSON.stringify(featuredProducts),
  };
}

export function getBlogTopics() {
  return BLOG_TOPICS;
}

export function getProductList() {
  return getAllProducts();
}

// NEW: Generate prompt with dynamically discovered products
export async function generateSora2PromptWithDynamicProducts(
  userProductQuery: string,
  tone: ToneModifier = "normal"
): Promise<{ product: string; specs: string; prompt: string; foundProducts: number }> {
  // Search for products based on user input using Groq's web search
  const foundProducts = await searchProductsWithGroq(userProductQuery);
  
  if (foundProducts.length === 0) {
    throw new Error(`No products found matching "${userProductQuery}". Please try a different description.`);
  }
  
  // Pick the first matching product
  const product = foundProducts[0];

  // AUTO-SAVE DISCOVERED PRODUCT TO CATALOG
  saveDiscoveredProduct(product);

  const completion = await groq.chat.completions.create({
    model: "llama-3.3-70b-versatile",
    max_tokens: 500,
    messages: [
      {
        role: "system",
        content: buildSystemPrompt(tone),
      },
      {
        role: "user",
        content: `Create a CRAZY VIRAL Sora 2 video prompt for this product: ${product.name}
        
Product Specifications: ${product.specs}

Make it the most viral, addictive video concept ever. Include all specs in the prompt. Be WILD.`,
      },
    ],
  });

  const basePrompt = completion.choices[0]?.message?.content || "";
  
  // Add disclaimer with perfect on-screen text
  const disclaimer = `\n\n[IMPORTANT: Include these text overlays on screen with PERFECT SPELLING]:
- At the bottom of the video: "⚠️ Disclaimer: This video contains AI-generated content created using Sora 2."
- At the very end (final 2 seconds): "As an Amazon Associate I earn from qualifying purchases"
- Ensure all text is clearly visible, properly spelled, and easy to read with professional formatting.`;
  
  const prompt = basePrompt + disclaimer;

  return {
    product: product.name,
    specs: product.specs,
    prompt: prompt,
    foundProducts: foundProducts.length,
  };
}
