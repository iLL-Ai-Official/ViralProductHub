import { motion } from "framer-motion";
import { ProductCard } from "@/components/ProductCard";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ChevronRight, Sparkles } from "lucide-react";

// Import generated assets
import heroBg from '@assets/generated_images/abstract_neon_ai_network_background.png';
import moonLamp from '@assets/generated_images/ultra_luxury_levitating_moon_lamp.png';
import gimbal from '@assets/generated_images/professional_gimbal_stabilizer.png';
import smartMug from '@assets/generated_images/smart_temperature_display_mug.png';
import cloudLight from '@assets/generated_images/premium_rgb_cloud_light.png';
import damascusKnife from '@assets/generated_images/damascus_tactical_folding_knife.png';
import flamethrower from '@assets/generated_images/professional_flamethrower_torch_device.png';
import laserPointer from '@assets/generated_images/high_power_red_laser_pointer.png';
import pocketKnife from '@assets/generated_images/pearl_inlay_pocket_knife.png';
import tacticalLaser from '@assets/generated_images/tactical_flashlight_laser_module.png';
import arGlasses from '@assets/generated_images/ar_smart_glasses_display.png';

interface Product {
  id: number;
  image: string;
  title: string;
  price: string;
  originalPrice?: string;
  rating: number;
  reviews: number;
  description: string;
  isNew: boolean;
  amazonLink: string;
}

const PRODUCT_TEMPLATES = [
  { title: "Levitating Luna Lamp", description: "Magnetic levitating moon lamp with 3D printed NASA imagery.", price: "$89.99", originalPrice: "$129.99", amazonKey: "magnetic+levitating+moon+lamp", image: moonLamp },
  { title: "AI Tracking Gimbal Pro", description: "Personal cameraman gimbal with AI tracking for viral content.", price: "$149.00", originalPrice: "$199.00", amazonKey: "phone+gimbal+stabilizer", image: gimbal },
  { title: "EmberTemp Smart Mug", description: "Smart temperature control mug that keeps drinks at perfect temperature.", price: "$129.95", amazonKey: "smart+temperature+control+mug", image: smartMug },
  { title: "Storm Cloud RGB", description: "Sound-reactive LED cloud light with lightning effects.", price: "$59.99", originalPrice: "$79.99", amazonKey: "cloud+light+led", image: cloudLight },
  { title: "Damascus Tactical Knife", description: "Premium Damascus steel folding knife with professional-grade edge retention.", price: "$249.99", originalPrice: "$349.99", amazonKey: "damascus+steel+knife", image: damascusKnife },
  { title: "Professional Flamethrower Torch", description: "Precision flamethrower for controlled burn applications and special effects.", price: "$199.99", amazonKey: "flamethrower+torch+professional", image: flamethrower },
  { title: "High Power Laser Pointer", description: "Industrial-grade laser pointer with pinpoint accuracy up to 500m.", price: "$149.99", originalPrice: "$199.99", amazonKey: "high+power+laser+pointer", image: laserPointer },
  { title: "Pearl Handle Pocket Knife", description: "Vintage luxury pocket knife with mother-of-pearl inlay and Damascus blade.", price: "$179.99", amazonKey: "pearl+handle+pocket+knife", image: pocketKnife },
  { title: "Tactical Flashlight Laser", description: "Military-grade tactical flashlight with integrated laser module.", price: "$129.99", originalPrice: "$169.99", amazonKey: "tactical+flashlight+laser", image: tacticalLaser },
  { title: "Levitating Orb Speaker", description: "Floating wireless speaker with 360° surround sound.", price: "$199.99", originalPrice: "$249.99", amazonKey: "levitating+bluetooth+speaker", image: moonLamp },
  { title: "Neural Interface Headset", description: "Brain-computer interface for next-gen gaming and work.", price: "$399.00", amazonKey: "neural+interface+headset", image: arGlasses },
  { title: "Holographic Projector Mini", description: "Pocket-sized hologram projector for immersive display.", price: "$299.99", originalPrice: "$349.99", amazonKey: "holographic+projector", image: arGlasses },
  { title: "Quantum Cooling Pad", description: "AI-powered cooling pad for laptops and gaming devices.", price: "$79.99", amazonKey: "laptop+cooling+pad", image: smartMug },
  { title: "Self-Stirring Coffee Mug", description: "Automatic stirring mug with wireless charging.", price: "$49.99", originalPrice: "$69.99", amazonKey: "self+stirring+mug", image: smartMug },
  { title: "Drone Mini 4K", description: "Ultra-compact 4K drone with 30-min flight time.", price: "$299.00", amazonKey: "mini+drone+4k", image: gimbal },
  { title: "AR Smart Glasses", description: "Augmented reality glasses with gesture control.", price: "$599.99", originalPrice: "$799.99", amazonKey: "ar+smart+glasses", image: gimbal },
  { title: "RGB Gaming Chair", description: "Ergonomic chair with built-in LED lighting system.", price: "$349.99", amazonKey: "rgb+gaming+chair", image: cloudLight },
  { title: "Wireless Charging Station", description: "Multi-device charging pad for phones, watches, buds.", price: "$39.99", amazonKey: "wireless+charging+pad", image: smartMug },
  { title: "Smart Water Bottle", description: "Hydration tracking bottle with app integration.", price: "$44.99", originalPrice: "$59.99", amazonKey: "smart+water+bottle", image: smartMug },
  { title: "Thermal Camera Phone", description: "Infrared thermal imaging attachment for smartphones.", price: "$199.00", amazonKey: "thermal+camera+phone", image: gimbal },
  { title: "Portable Air Purifier", description: "Compact HEPA air purifier with UV sterilization.", price: "$129.99", originalPrice: "$179.99", amazonKey: "portable+air+purifier", image: moonLamp },
  { title: "LED Neon Sign Kit", description: "Custom programmable neon signs for any room.", price: "$89.99", amazonKey: "led+neon+signs", image: cloudLight },
  { title: "Smart Plant Monitor", description: "AI soil monitor that tells you when to water plants.", price: "$34.99", amazonKey: "smart+plant+sensor", image: smartMug },
  { title: "Mechanical Keyboard RGB", description: "Premium gaming keyboard with custom switches.", price: "$159.99", originalPrice: "$199.99", amazonKey: "mechanical+keyboard+rgb", image: gimbal },
  { title: "Desk Lamp Smart AI", description: "AI-powered desk lamp that adjusts based on circadian rhythm.", price: "$79.99", amazonKey: "smart+desk+lamp", image: moonLamp },
  { title: "Ring Light Pro 4K", description: "Professional ring light for content creators and streamers.", price: "$99.99", amazonKey: "ring+light+4k", image: cloudLight },
  { title: "Portable SSD 2TB", description: "Fast external SSD perfect for creators and gamers.", price: "$149.99", amazonKey: "portable+ssd+2tb", image: gimbal },
  { title: "Webcam 8K Ultra", description: "Ultra HD webcam for professional streaming and calls.", price: "$199.99", originalPrice: "$249.99", amazonKey: "webcam+8k", image: gimbal },
  { title: "Microphone Condenser Pro", description: "Studio-grade condenser mic for content creators.", price: "$129.99", amazonKey: "condenser+microphone", image: gimbal },
  { title: "Pop Filter Studio", description: "Acoustic pop filter for professional audio recording.", price: "$19.99", amazonKey: "pop+filter+microphone", image: smartMug },
  { title: "XLR Cable Bundle", description: "Premium XLR cables for studio audio setup.", price: "$39.99", amazonKey: "xlr+cable+studio", image: gimbal },
  { title: "Audio Interface USB", description: "Professional audio interface for home recording studio.", price: "$179.99", amazonKey: "usb+audio+interface", image: gimbal },
  { title: "Monitor Light Bar", description: "AI-lit monitor bar that matches on-screen colors.", price: "$89.99", amazonKey: "monitor+light+bar", image: cloudLight },
  { title: "Desk Cable Management", description: "Magnetic cable organizer for clean desk setup.", price: "$24.99", amazonKey: "cable+management+desk", image: smartMug },
  { title: "USB Hub 7-Port", description: "High-speed USB hub with power delivery.", price: "$34.99", amazonKey: "usb+hub+7+port", image: gimbal },
];

function generateProducts(): Product[] {
  const products: Product[] = [];
  let id = 1;
  
  for (let i = 0; i < 12; i++) {
    PRODUCT_TEMPLATES.forEach((template) => {
      const variantNum = i + 1;
      const priceModifier = (Math.random() * 30 - 15);
      const basePrice = parseFloat(template.price.replace('$', ''));
      const finalPrice = basePrice + priceModifier;
      const rating = 4.2 + Math.random() * 0.8;
      const reviews = Math.floor(100 + Math.random() * 5000);
      
      products.push({
        id: id++,
        image: template.image,
        title: variantNum > 1 ? `${template.title} (v${variantNum})` : template.title,
        price: `$${finalPrice.toFixed(2)}`,
        originalPrice: template.originalPrice ? `$${(finalPrice + 25 + Math.random() * 30).toFixed(2)}` : undefined,
        rating: parseFloat(rating.toFixed(1)),
        reviews: reviews,
        description: template.description,
        isNew: Math.random() > 0.7,
        amazonLink: `https://www.amazon.com/s?k=${template.amazonKey}`
      });
    });
  }
  
  return products;
}

const PRODUCTS = generateProducts();

export default function Home() {
  return (
    <div className="min-h-screen bg-background text-foreground overflow-x-hidden">
      {/* Navigation Overlay */}
      <nav className="fixed top-0 w-full z-50 border-b border-white/5 bg-black/50 backdrop-blur-md">
        <div className="container mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center shadow-[0_0_15px_rgba(139,92,246,0.5)]">
              <Sparkles className="w-5 h-5 text-white" />
            </div>
            <span className="text-xl font-bold font-[family-name:--font-display] tracking-wider">
              VIRAL<span className="text-primary">SORA</span>
            </span>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative h-[80vh] flex items-center justify-center overflow-hidden">
        {/* Background Image */}
        <div className="absolute inset-0 z-0">
          <img 
            src={heroBg} 
            alt="Background" 
            className="w-full h-full object-cover opacity-60"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-black/60 to-background" />
        </div>

        {/* Hero Content */}
        <div className="container relative z-10 px-4 text-center max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <Badge className="mb-6 bg-white/10 hover:bg-white/20 text-white px-4 py-2 backdrop-blur-sm border border-white/10 rounded-full text-sm uppercase tracking-widest">
              As Seen In The Simulation
            </Badge>
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold font-[family-name:--font-display] mb-6 leading-none tracking-tighter text-transparent bg-clip-text bg-gradient-to-r from-white via-white to-zinc-500 drop-shadow-[0_0_30px_rgba(255,255,255,0.3)]">
              FUTURE TECH <br/>
              <span className="text-primary drop-shadow-[0_0_30px_rgba(139,92,246,0.6)]">TODAY</span>
            </h1>
            <p className="text-xl md:text-2xl text-zinc-400 mb-10 max-w-2xl mx-auto leading-relaxed">
              The viral gadgets breaking the internet. Curated from the most viewed AI-generated content.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <Button size="lg" className="bg-primary hover:bg-primary/90 text-white px-8 py-6 text-lg rounded-full shadow-[0_0_20px_rgba(139,92,246,0.4)]">
                Shop The Collection
              </Button>
              <Button variant="outline" size="lg" className="border-white/20 text-white hover:bg-white/10 px-8 py-6 text-lg rounded-full backdrop-blur-sm">
                View Viral Videos <ChevronRight className="ml-2 w-5 h-5" />
              </Button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Product Grid */}
      <section className="py-20 container mx-auto px-4">
        <div className="flex items-end justify-between mb-12">
          <div>
            <h2 className="text-3xl md:text-4xl font-bold mb-2 font-[family-name:--font-display]">Trending Now</h2>
            <p className="text-zinc-400">Top picks from this week's most shared content.</p>
          </div>
          <Button variant="link" className="text-primary hidden md:flex">
            View All Products <ChevronRight className="ml-1 w-4 h-4" />
          </Button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {PRODUCTS.map((product, index) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
            >
              <ProductCard {...product} />
            </motion.div>
          ))}
        </div>
        
        <div className="mt-12 text-center md:hidden">
          <Button variant="outline" className="w-full py-6 rounded-full border-white/10">
            View All Products
          </Button>
        </div>
      </section>

      {/* Newsletter / Footer */}
      <section className="py-20 border-t border-white/5 bg-black/40 relative overflow-hidden">
        <div className="absolute inset-0 bg-primary/5 blur-3xl" />
        <div className="container mx-auto px-4 relative z-10 text-center max-w-2xl">
          <h2 className="text-3xl md:text-5xl font-bold font-[family-name:--font-display] mb-6">
            Don't Miss The Next <span className="text-primary">Viral Hit</span>
          </h2>
          <p className="text-zinc-400 mb-8 text-lg">
            Join 50,000+ futurists getting early access to the latest tech drops before they sell out.
          </p>
          <form className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
            <input 
              type="email" 
              placeholder="Enter your email" 
              className="flex-1 bg-white/5 border border-white/10 rounded-full px-6 py-3 text-white placeholder:text-zinc-500 focus:outline-none focus:ring-2 focus:ring-primary/50"
            />
            <Button className="rounded-full px-8 py-3 bg-white text-black hover:bg-zinc-200 font-bold">
              Subscribe
            </Button>
          </form>
        </div>
      </section>

      <footer className="py-8 border-t border-white/5 text-center text-zinc-600 text-sm">
        <p>© 2024 ViralSora. All rights reserved. Prices and availability subject to change.</p>
        <p className="mt-2">As an Amazon Associate we earn from qualifying purchases.</p>
      </footer>
    </div>
  );
}
