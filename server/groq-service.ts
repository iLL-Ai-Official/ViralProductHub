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
  const basePrompt = `You are a creative director for viral AI-generated videos using Sora 2. Create INSANELY VIRAL, over-the-top video prompts that would make people stop scrolling. 

Be WILD and CREATIVE:
- Include cinematic camera movements
- Add dramatic lighting and effects
- Include explosive moments and transitions
- Make it feel like a high-budget action/tech video
- Include futuristic elements and neon aesthetics
- Add dramatic music cues in descriptions
- Make it humorous or absurd when appropriate
- Always include the full product specs in the description

Return ONLY the video prompt, nothing else. Make it vivid and detailed enough for Sora 2 to render an incredible video.`;

  const toneModifiers: Record<ToneModifier, string> = {
    normal: basePrompt,
    craziness: basePrompt + `

AMPLIFIED FOR MAXIMUM CRAZINESS:
- Make it completely UNHINGED and over-the-top
- Include absurd, impossible scenarios
- Add chaotic energy with unpredictable moments
- Include surreal, mind-bending visuals
- Go completely wild with the concept - ignore realistic constraints
- Make it so crazy people will share it just to see the madness`,
    virality: basePrompt + `

AMPLIFIED FOR MAXIMUM VIRALITY:
- Focus on moments that make people want to share and comment
- Include shocking plot twists and reveals
- Add suspenseful builds that make people keep watching
- Include trending elements and cultural references
- Make every second count - short, punchy, memorable moments
- Create "jaw-drop" moments that generate engagement`,
    humor: basePrompt + `

AMPLIFIED FOR MAXIMUM HUMOR:
- Make it funny and comedic
- Include absurd visual gags and wordplay
- Add satirical takes on the product
- Include unexpected comedic timing and punchlines
- Make people laugh out loud with the concept
- Use exaggeration and irony to create comedy`,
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
