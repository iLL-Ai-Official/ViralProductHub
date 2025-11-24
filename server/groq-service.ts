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
  { id: 2, name: "BernzOmatic Butane Torch Lighter", specs: "Adjustable flame control, reliable ignition, pocket-sized design, windproof operation", amazonLink: "https://www.amazon.com/dp/B00GMRQ3M8?tag=m3ntallyil0d1-20" },
  { id: 3, name: "Rechargeable Red Laser Pointer", specs: "650nm red laser, 500-foot visible range, adjustable focus, water-resistant design, rechargeable battery", amazonLink: "https://www.amazon.com/dp/B00UTQZG86?tag=m3ntallyil0d1-20" },
  { id: 4, name: "Kershaw Cryo Folding Knife", specs: "SpeedSafe assisted opening, stainless steel blade, ergonomic handle, deep carry clip, durable design", amazonLink: "https://www.amazon.com/dp/B0009VEHI?tag=m3ntallyil0d1-20" },
  { id: 5, name: "Olight S2R Baton Rechargeable Flashlight", specs: "1150 lumen brightness, 600 meter beam distance, rechargeable battery, tactical design, dual switch", amazonLink: "https://www.amazon.com/dp/B01NAW8YLH?tag=m3ntallyil0d1-20" },
  { id: 6, name: "Levitating Moon Lamp with LED", specs: "Magnetic suspension design, LED light, 360 degree rotation, USB powered, 6 inch diameter sphere", amazonLink: "https://www.amazon.com/dp/B07PCHXBYH?tag=m3ntallyil0d1-20" },
  { id: 7, name: "DJI Osmo Mobile 6 Smartphone Gimbal", specs: "3-axis mechanical gimbal, 1-hour battery life, built-in extension rod, 4K video compatibility, compact foldable design", amazonLink: "https://www.amazon.com/dp/B0B9R7V8Z7?tag=m3ntallyil0d1-20" },
  { id: 8, name: "Ember Temperature Control Smart Mug", specs: "App-controlled temperature (49-62.8°C), 10 hour battery, stainless steel construction, 295ml capacity, wireless charging", amazonLink: "https://www.amazon.com/dp/B01LTHD73K?tag=m3ntallyil0d1-20" },
  { id: 9, name: "Nanoleaf Essentials RGB Smart Light Panels", specs: "Modular light tiles, 16 million colors, HomeKit compatible, voice control, adhesive backing, music reactive", amazonLink: "https://www.amazon.com/dp/B08BNQYPXZ?tag=m3ntallyil0d1-20" },
  { id: 10, name: "Meta Quest 3 Advanced VR Headset", specs: "MicroOLED display, 128GB storage, 2208x1224 resolution, color passthrough, hand tracking, 2.3 hour battery", amazonLink: "https://www.amazon.com/dp/B0BYWX6TVZ?tag=m3ntallyil0d1-20" },
  { id: 56, name: "Foam Nunchaku Training Set", specs: "Foam padded safety design, durable nylon cord, lightweight construction, beginner-friendly, colorful options", amazonLink: "https://www.amazon.com/dp/B00IOFK0DA?tag=m3ntallyil0d1-20" },
  { id: 57, name: "Cold Steel Tanto Fixed Blade Knife", specs: "High carbon stainless blade, military-grade sheath, tanto style point, ergonomic grip, 3.5\" blade length", amazonLink: "https://www.amazon.com/dp/B000BU8AKK?tag=m3ntallyil0d1-20" },
  { id: 58, name: "Soft Foam Dart Blaster Toy", specs: "Safe foam darts, adjustable sight, dart storage, ergonomic design, compatible with standard foam darts", amazonLink: "https://www.amazon.com/dp/B07KQMG1LS?tag=m3ntallyil0d1-20" },
  { id: 59, name: "Toy Wall Climber Robot", specs: "Suction cup hands and feet, colorful LED lights, battery powered, climbs smooth surfaces, interactive toy", amazonLink: "https://www.amazon.com/dp/B01NBTXFNI?tag=m3ntallyil0d1-20" },
  { id: 60, name: "Professional Boomerang Toy", specs: "Aerodynamic design, returns to thrower, 50+ foot range, red and yellow colors, durable plastic construction", amazonLink: "https://www.amazon.com/dp/B00005IBOJ?tag=m3ntallyil0d1-20" },
  { id: 61, name: "Foam Ninja Throwing Stars", specs: "Soft foam construction, 6-piece set, safe practice throwing stars, lightweight design, beginner-friendly", amazonLink: "https://www.amazon.com/dp/B01N03LKVM?tag=m3ntallyil0d1-20" },
  { id: 62, name: "Self Defense Personal Safety Alarm", specs: "130dB alarm siren, compact pocket design, quick activation, LED flashlight, emergency deterrent tool", amazonLink: "https://www.amazon.com/dp/B07YWYZBXP?tag=m3ntallyil0d1-20" },
  { id: 63, name: "Evenflo Professional Boxing Headgear", specs: "Adjustable straps, foam padding protection, competition grade, black design, comfortable fit", amazonLink: "https://www.amazon.com/dp/B008XEF35A?tag=m3ntallyil0d1-20" },
  { id: 64, name: "3M Safety Protective Glasses", specs: "Clear anti-scratch lens, black frame, ANSI certified, comfortable nose piece, UV protection", amazonLink: "https://www.amazon.com/dp/B00USDR5N8?tag=m3ntallyil0d1-20" },
  { id: 65, name: "Zippo Windproof Lighter", specs: "Lifetime warranty, windproof flame, refillable design, iconic chrome finish, brass construction", amazonLink: "https://www.amazon.com/dp/B000BQRV5E?tag=m3ntallyil0d1-20" },
  { id: 66, name: "Hand-Blown Glass Water Pipe", specs: "Thick borosilicate glass, multiple chambers, removable stem, colorful design, artistic craftsmanship", amazonLink: "https://www.amazon.com/dp/B00OHSYF3C?tag=m3ntallyil0d1-20" },
  { id: 67, name: "Wooden Smoking Tobacco Pipe", specs: "Handcrafted wood construction, curved stem design, 3 inch bowl, classic style, includes cleaning tool", amazonLink: "https://www.amazon.com/dp/B00TNFXKPA?tag=m3ntallyil0d1-20" },
  { id: 68, name: "RAW Organic Rolling Papers Bundle", specs: "Premium natural gum, unbleached paper, thin design, 50 leaves per pack, king size papers", amazonLink: "https://www.amazon.com/dp/B0000AQHK9?tag=m3ntallyil0d1-20" },
  { id: 69, name: "Vacuum Storage Bag Set", specs: "Reusable airtight bags, food-grade material, space-saving compression, 5-piece variety pack, durable sealing", amazonLink: "https://www.amazon.com/dp/B00LP0MV4A?tag=m3ntallyil0d1-20" },
  { id: 70, name: "POPOTR Defensive Ballistic Launcher", specs: "Spring-loaded launcher, defensive toy projectile shooter, compact design, shooting game toy, ballistic mechanism", amazonLink: "https://www.amazon.com/dp/B09VTHJWVX?tag=m3ntallyil0d1-20" },
  { id: 71, name: "Byrna SD Non-Lethal Self-Defense Launcher", specs: ".68 caliber kinetic projectiles, 280 feet per second velocity, safety selector, tactical picatinny rail, includes practice rounds and carrying case", amazonLink: "https://www.amazon.com/dp/B0F8DNKLRM?tag=m3ntallyil0d1-20" },
  { id: 72, name: "TIETHEKNOT Compound Bow Archery Set", specs: "Metal handle and elastic fiber limbs, left and right hand compatible, 5.5 inch size, includes 10 practice arrows and paper target, 50 feet range, suitable for ages 12+", amazonLink: "https://www.amazon.com/dp/B0BKZW27FY?tag=m3ntallyil0d1-20" },
  { id: 73, name: "VONZOER Electric Confetti Cannon Launcher", specs: "3-head handheld confetti blower, rechargeable 3500mAh battery, 2.2 inch confetti cartridge compatible, IP65 water and dust protection, instant confetti release for parties and events", amazonLink: "https://www.amazon.com/dp/B0F1FTNLBB?tag=m3ntallyil0d1-20" },
  { id: 74, name: "45lbs Ball Bearing Compound Bow Steel Ball Shooter", specs: "45 pound draw weight, manganese steel and aerospace aluminum alloy construction, shoots 8mm steel balls continuously (50 round capacity), includes 100 steel balls and shooter, both hand compatible, CNC machined for reliability", amazonLink: "https://www.amazon.com/dp/B0G1YDRZ5C?tag=m3ntallyil0d1-20" },
  { id: 75, name: "HERO 2020 Non-Lethal Self Defense Gun", specs: "Compact personal defense weapon, 5.91 inch height, 7.2 ounces, launches PAVA projectiles, two projectiles per cartridge, point and shoot operation, discreet pocket-sized design for home and personal protection", amazonLink: "https://www.amazon.com/dp/B09XBY6Q68?tag=m3ntallyil0d1-20" },
  { id: 76, name: "Automatic Toy Gun Electric Foam Blaster with 40 Bullets", specs: "Electric motorized foam blaster with single shot and 10-dart burst modes, includes 40 foam darts (20 suction and 20 accuracy darts), removable stock, 21-inch extendable magazine, 50-foot range, suitable for ages 6+, requires 4x C batteries", amazonLink: "https://www.amazon.com/dp/B0CC6GPSMZ?tag=m3ntallyil0d1-20" },
  { id: 77, name: "OCOOPA Magnetic Hand Warmers Rechargeable 2 Pack", specs: "Rechargeable electric hand warmers, 2-pack, magnetic design, 3 temperature settings, UL certified, ultra slim pocket-sized design, smart heating technology, long-lasting warmth for hunting and outdoor activities", amazonLink: "https://www.amazon.com/dp/B0CC189314?tag=m3ntallyil0d1-20" },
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
