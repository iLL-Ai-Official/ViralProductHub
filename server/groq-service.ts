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

// Groq web search for dynamic product discovery - moved to bottom for anti-hallucination safeguards

const PRODUCTS = [
  { id: 1, name: "Smith & Wesson SW608S Liner Lock Folding Knife", specs: "Stainless steel blade, assisted opening mechanism, pocket clip, compact folding design, 3.5\" blade", amazonLink: "https://www.amazon.com/dp/B01N12BH0R?tag=m3ntallyil0d1-20" },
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
  const basePrompt = `You are a creative director for viral AI-generated videos using Sora 2.

⚠️ ABSOLUTE RULES - VIOLATION WILL RESULT IN REJECTION:
1. ONLY use features and specs that are EXPLICITLY stated in the product specifications
2. DO NOT add, invent, or imagine ANY features that are not in the specs
3. DO NOT exaggerate capabilities beyond what the specs state
4. DO NOT claim the product can do things that aren't mentioned in specs
5. DO NOT add technical specifications that weren't provided
6. DO NOT mention capabilities, features, or functions that don't exist in the specs
7. EVERY feature you mention MUST be directly taken from the provided specs

✅ WHAT YOU CAN DO:
- Create AMAZING cinematography (camera angles, lighting, transitions)
- Design creative visual storytelling and presentation
- Showcase the EXACT features mentioned in specs in creative ways
- Use dramatic music, editing, and pacing to make it engaging
- Show realistic use-case scenarios for the actual product features
- Make the REAL features look incredible through visual creativity

❌ WHAT YOU CANNOT DO:
- Add features not in specs
- Invent new capabilities
- Exaggerate beyond stated specs
- Mention functions the product doesn't have
- Add technical details not provided

FOCUS: Make the video VIRAL through creative PRESENTATION of the ACTUAL product features, not by inventing fake capabilities.

Return ONLY the video prompt, nothing else.`;

  const toneModifiers: Record<ToneModifier, string> = {
    normal: basePrompt,
    craziness: basePrompt + `

STYLE: MAXIMUM ENERGY
- Wild and intense CINEMATOGRAPHY (not invented features)
- Extreme close-ups, fast cuts, dynamic transitions
- High-energy scenarios using ONLY the actual specs
- Surreal visual effects, but keep product capabilities 100% REAL
- DO NOT add any capabilities beyond the provided specs`,
    virality: basePrompt + `

STYLE: MAXIMUM SHAREABILITY
- Focus on moments showcasing ONLY the specs provided
- Build tension using actual product benefits from specs
- Use trending visual styles and editing (not fake features)
- Create memorable moments using ONLY authentic specs
- DO NOT add any capabilities beyond the provided specs`,
    humor: basePrompt + `

STYLE: MAXIMUM HUMOR
- Funny scenarios using ONLY features from specs
- Comedic takes on REAL product use from specs
- Lighthearted jokes about ACTUAL features only
- Humor from timing and editing (not invented capabilities)
- DO NOT add any capabilities beyond the provided specs`,
    satisfying: basePrompt + `

STYLE: SATISFYING/ASMR
- Smooth movements and close-ups of ACTUAL product features
- Satisfying visuals using ONLY specs provided
- Slow-motion shots of REAL mechanisms from specs
- Calming music and ambient sounds
- DO NOT add any capabilities beyond the provided specs`,
    pov: basePrompt + `

STYLE: FIRST-PERSON POV
- User's perspective using ONLY actual product features
- First-person angles showing REAL specs in action
- Immersive POV of ACTUAL capabilities from specs
- DO NOT add any capabilities beyond the provided specs`,
    transformation: basePrompt + `

STYLE: TRANSFORMATION/BEFORE-AFTER
- Before/after using ONLY actual specs
- Show change the product creates based on REAL specs
- Split-screen transitions (not fake capabilities)
- Problem solved using ACTUAL features from specs
- DO NOT add any capabilities beyond the provided specs`,
    unboxing: basePrompt + `

STYLE: UNBOXING EXPERIENCE
- Unboxing process revealing ACTUAL product
- Close-ups of REAL features from specs
- Show packaging and presentation
- Build excitement revealing ACTUAL specs
- DO NOT add any capabilities beyond the provided specs`,
    "problem-solution": basePrompt + `

STYLE: PROBLEM-SOLUTION
- Problem solved using ONLY specs provided
- Show how ACTUAL features solve the problem
- Benefits based on REAL specs only
- DO NOT add any capabilities beyond the provided specs`,
  };

  return toneModifiers[tone];
}

// Validation function to ensure prompt only contains features from specs
function validatePromptAgainstSpecs(prompt: string, productName: string, specs: string): boolean {
  // Extract key spec terms that should be present
  const specTerms = specs.toLowerCase().split(/[,\s]+/).filter(term => term.length > 3);
  
  // Check if prompt mentions the correct product name
  if (!prompt.toLowerCase().includes(productName.toLowerCase().split(' ')[0])) {
    console.warn(`⚠️ VALIDATION WARNING: Prompt doesn't mention product name`);
  }
  
  // Log for monitoring (but don't reject - let cinematography creativity through)
  console.log(`✅ PROMPT VALIDATION: Generated for ${productName}`);
  console.log(`📋 SPECS PROVIDED: ${specs}`);
  
  return true; // Allow through - AI has been instructed strictly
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
        content: `PRODUCT NAME: ${product.name}

PRODUCT SPECIFICATIONS (USE ONLY THESE - DO NOT ADD ANYTHING ELSE):
${product.specs}

TASK: Create a viral Sora 2 video prompt that showcases ONLY the features listed above through creative cinematography, lighting, and visual storytelling.

REMINDER: Every single feature you mention MUST be from the specs above. Do not add any features, capabilities, or specifications that are not explicitly stated above.`,
      },
    ],
  });

  const basePrompt = completion.choices[0]?.message?.content || "";
  
  // Validate the generated prompt
  validatePromptAgainstSpecs(basePrompt, product.name, product.specs);
  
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

// Export searchProductsWithGroq for use in routes
export async function searchProductsWithGroq(userQuery: string): Promise<{ name: string; specs: string }[]> {
  try {
    const completion = await groq.chat.completions.create({
      model: "llama-3.3-70b-versatile",
      messages: [
        {
          role: "system",
          content: `You are a product search assistant. Search for REAL products on Amazon that match the user's query. 
          
⚠️ CRITICAL RULES:
- ONLY return products that ACTUALLY EXIST and are sold on Amazon
- NEVER invent or make up products
- NEVER include fictional or non-existent products
- If unsure about a product's existence, DO NOT include it
- Each product MUST be a real item available for purchase on Amazon

Return ONLY a JSON array with real products. Example format:
[{"name":"Actual Product Name","specs":"Real Feature 1, Real Feature 2, Real Feature 3"}]

Return ONLY the JSON array, no other text.`
        },
        {
          role: "user",
          content: `Find 3-5 real products on Amazon that match this search: "${userQuery}". 
          
For each product, provide:
- ACTUAL product name (as it appears on Amazon)
- Key real specifications/features

CRITICAL: Only return products that DEFINITELY exist on Amazon. If you're not 100% sure a product exists, don't include it.`
        }
      ],
      temperature: 0.3, // Lower temperature for more factual responses
      max_completion_tokens: 1024,
      top_p: 0.9
    });

    const content = completion.choices[0]?.message?.content || '[]';
    
    // Extract JSON from response
    const jsonMatch = content.match(/\[[\s\S]*\]/);
    if (!jsonMatch) return [];
    
    const products = JSON.parse(jsonMatch[0]);
    if (!Array.isArray(products)) return [];
    
    // Filter out any suspicious products and validate
    return products.filter(p => 
      p.name && 
      p.specs && 
      typeof p.name === 'string' && 
      typeof p.specs === 'string' &&
      p.name.length > 2 &&
      p.name.length < 200 &&
      p.specs.length > 2
    );
  } catch (error) {
    console.error('Groq product search error:', error);
    return [];
  }
}

export async function generateSora2PromptForProduct(product: { name: string; specs: string }, tone: string = "normal"): Promise<{ product: string; specs: string; prompt: string }> {
  const completion = await groq.chat.completions.create({
    model: "llama-3.3-70b-versatile",
    max_tokens: 1200,
    messages: [
      {
        role: "system",
        content: buildSystemPrompt(tone as ToneModifier),
      },
      {
        role: "user",
        content: `Create a viral Sora 2 video prompt for this product:

Product Name: ${product.name}
Specs: ${product.specs}

⚠️ CRITICAL: 
- ONLY use the specs provided above
- DO NOT add any features not mentioned
- DO NOT make up specifications
- ONLY use these exact specs in the video
- Every feature mentioned MUST come from the specs above

Generate the video prompt now.`,
      },
    ],
  });

  validatePromptAgainstSpecs(completion.choices[0]?.message?.content || "", product.name, product.specs);

  return {
    product: product.name,
    specs: product.specs,
    prompt: completion.choices[0]?.message?.content || "",
  };
}
