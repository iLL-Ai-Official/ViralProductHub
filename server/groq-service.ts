import Groq from "groq-sdk";

const groq = new Groq({
  apiKey: process.env.GROQ_API_KEY,
});

const PRODUCTS = [
  { id: 1, name: "Damascus Carbon Tactical Knife", specs: "Premium Damascus steel, carbon fiber handle, 3.5\" blade, professional edge retention" },
  { id: 2, name: "Adjustable Flamethrower Torch", specs: "Professional grade, adjustable flame control, 10ft range, portable design" },
  { id: 3, name: "Red Laser Pointer Pro", specs: "Industrial-grade, 500m range, pinpoint accuracy, waterproof, 5mW power" },
  { id: 4, name: "Pearl Handle Luxury Knife", specs: "Mother-of-pearl inlay, Damascus blade, vintage style, 4\" blade" },
  { id: 5, name: "Tactical Flashlight Laser", specs: "Military-grade, integrated red laser, 1000 lumens, aluminum body" },
  { id: 6, name: "Levitating Moon Lamp Pro", specs: "Magnetic suspension, 3D printed lunar surface, 360° rotation, USB powered" },
  { id: 7, name: "Professional Phone Gimbal", specs: "3-axis stabilization, AI tracking, 30-min battery, 4K compatible" },
  { id: 8, name: "Smart Temperature Mug", specs: "Digital display, maintains 40-60°C, 400ml capacity, wireless charging" },
  { id: 9, name: "RGB Cloud Light Pro", specs: "Sound-reactive LEDs, 16 color modes, 500W power, smart app control" },
  { id: 10, name: "AR Smart Glasses", specs: "Holographic display, gesture control, 8-hour battery, 1080p resolution" },
];

type ToneModifier = "normal" | "craziness" | "virality" | "humor";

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

  const prompt = completion.choices[0]?.message?.content || "";

  return {
    product: product.name,
    specs: product.specs,
    prompt: prompt,
  };
}

const BLOG_TOPICS = [
  { slug: "why-creators-obsessed-299-drone", title: "Why Creators Are Obsessed With This $299 Drone", category: "GADGETS", excerpt: "The ultimate vlogging companion that's changing how creators capture content. Here's why it went viral.", date: "Nov 19, 2024", readTime: "5 min" },
  { slug: "ai-powered-lighting-professional-budget", title: "AI-Powered Lighting Setup: Professional Content on Budget", category: "TECH", excerpt: "We tested the latest AI lights and the results are insane. Content creators are abandoning traditional setups.", date: "Nov 18, 2024", readTime: "8 min" },
  { slug: "mechanical-keyboard-tiktok-trend", title: "The Mechanical Keyboard Trend That's Exploding on TikTok", category: "VIRAL", excerpt: "RGB keyboards are everywhere. But is the hype justified? We breakdown the best options for streamers.", date: "Nov 17, 2024", readTime: "6 min" },
  { slug: "sony-vs-apple-headphone-showdown", title: "Sony vs Apple: Headphone Showdown 2024", category: "REVIEWS", excerpt: "Which flagship noise-canceling headphones reign supreme? Our detailed comparison and winner announcement.", date: "Nov 16, 2024", readTime: "7 min" },
  { slug: "thermal-camera-revealed-home-problems", title: "This Thermal Camera Revealed My Home's Hidden Problems", category: "GADGETS", excerpt: "Thermal imaging isn't just for infrared enthusiasts anymore. See what changed in my home setup.", date: "Nov 15, 2024", readTime: "5 min" },
  { slug: "gaming-setup-2024-console-comparison", title: "Gaming Setup 2024: The Ultimate Creator Console Comparison", category: "GAMING", excerpt: "PlayStation 5 vs Xbox Series X: Which console wins for streaming? Full specs and performance breakdown.", date: "Nov 14, 2024", readTime: "9 min" },
  { slug: "ring-lights-creators-under-150", title: "Best Ring Lights for Content Creators Under $150", category: "TECH", excerpt: "Professional ring lighting doesn't have to break the bank. We tested 10 options and ranked them.", date: "Nov 13, 2024", readTime: "6 min" },
  { slug: "ai-desk-lamp-circadian-rhythm", title: "The AI Desk Lamp That Adapts to Your Circadian Rhythm", category: "INNOVATION", excerpt: "Sleep better with smart lighting tech. Here's how this lamp uses AI to optimize your health.", date: "Nov 12, 2024", readTime: "5 min" },
];

export async function generateBlogPost(topic: typeof BLOG_TOPICS[0]): Promise<{ title: string; category: string; excerpt: string; content: string; date: string; readTime: string; slug: string; image: string }> {
  const completion = await groq.chat.completions.create({
    model: "llama-3.3-70b-versatile",
    max_tokens: 2000,
    messages: [
      {
        role: "system",
        content: `You are an expert tech blogger writing engaging, informative articles for a tech product review site. Write a detailed, well-structured blog post about the given topic. Include real information, actual benefits, and honest takes. Make it engaging and shareable but always truthful.

Format your response as a single cohesive blog post with multiple paragraphs. Use clear section breaks with simple headers when appropriate. Write in a conversational, engaging tone that appeals to tech enthusiasts and content creators.`,
      },
      {
        role: "user",
        content: `Write a full blog post about: "${topic.title}"

Category: ${topic.category}
Brief outline: ${topic.excerpt}

Write a comprehensive 800-1200 word blog post that covers the topic in depth. Make it informative, engaging, and shareable.`,
      },
    ],
  });

  const content = completion.choices[0]?.message?.content || "";
  
  // Use placeholder image path - will be generated separately
  const image = `/blog-images/${topic.slug}.png`;

  return {
    title: topic.title,
    category: topic.category,
    excerpt: topic.excerpt,
    content: content,
    date: topic.date,
    readTime: topic.readTime,
    slug: topic.slug,
    image: image,
  };
}

export function getBlogTopics() {
  return BLOG_TOPICS;
}

export function getProductList() {
  return PRODUCTS;
}
