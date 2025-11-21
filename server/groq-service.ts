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

export function getProductList() {
  return PRODUCTS;
}
