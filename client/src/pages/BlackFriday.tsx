import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ChevronLeft } from "lucide-react";
import { useLocation } from "wouter";
import blackFridayBg from '@assets/generated_images/neon_cyan_magenta_tech_background.png';

// Import all product images
import damascusKnife from '@assets/generated_images/damascus_carbon_tactical_knife.png';
import moonLamp from '@assets/generated_images/levitating_moon_lamp_pro.png';
import cloudLight from '@assets/generated_images/rgb_cloud_light_pro.png';
import rgbKeyboard from '@assets/generated_images/rgb_mechanical_keyboard.png';
import smartBottle from '@assets/generated_images/smart_hydration_bottle.png';
import webcam from '@assets/generated_images/8k_webcam_ultra.png';
import airPurifier from '@assets/generated_images/portable_air_purifier_pro.png';
import coffeeMug from '@assets/generated_images/self-stirring_coffee_mug.png';
import orbSpeaker from '@assets/generated_images/levitating_orb_speaker.png';
import hologramProjector from '@assets/generated_images/holographic_projector_mini.png';
import laserPointer from '@assets/generated_images/red_laser_pointer_pro.png';
import tacticalLaser from '@assets/generated_images/tactical_flashlight_laser.png';
import earbuds from '@assets/generated_images/premium_wireless_earbuds.png';
import smartLock from '@assets/generated_images/smart_door_lock_biometric.png';
import smartwatch from '@assets/generated_images/luxury_smartwatch.png';
import headphones from '@assets/generated_images/premium_noise_canceling_headphones.png';

const SALE_PRODUCTS = [
  { id: 1, image: damascusKnife, title: "Damascus Carbon Tactical Knife", price: "$249.99", originalPrice: "$349.99", rating: 4.9, reviews: 1240, amazonLink: "https://www.amazon.com/s?k=damascus+tactical+knife&linkCode=ll2&tag=m3ntallyil0d1-20&language=en_US&ref_=as_li_ss_tl" },
  { id: 6, image: moonLamp, title: "Levitating Moon Lamp Pro", price: "$89.99", originalPrice: "$129.99", rating: 4.8, reviews: 3421, amazonLink: "https://www.amazon.com/s?k=magnetic+levitating+moon+lamp&linkCode=ll2&tag=m3ntallyil0d1-20&language=en_US&ref_=as_li_ss_tl" },
  { id: 9, image: cloudLight, title: "RGB Cloud Light Pro", price: "$59.99", originalPrice: "$79.99", rating: 4.6, reviews: 2345, amazonLink: "https://www.amazon.com/s?k=cloud+light+led&linkCode=ll2&tag=m3ntallyil0d1-20&language=en_US&ref_=as_li_ss_tl" },
  { id: 12, image: rgbKeyboard, title: "RGB Mechanical Keyboard", price: "$159.99", originalPrice: "$199.99", rating: 4.7, reviews: 3421, amazonLink: "https://www.amazon.com/s?k=mechanical+keyboard+rgb&linkCode=ll2&tag=m3ntallyil0d1-20&language=en_US&ref_=as_li_ss_tl" },
  { id: 13, image: smartBottle, title: "Smart Hydration Bottle", price: "$44.99", originalPrice: "$59.99", rating: 4.6, reviews: 1567, amazonLink: "https://www.amazon.com/s?k=smart+water+bottle&linkCode=ll2&tag=m3ntallyil0d1-20&language=en_US&ref_=as_li_ss_tl" },
  { id: 16, image: webcam, title: "8K Webcam Ultra", price: "$199.99", originalPrice: "$249.99", rating: 4.7, reviews: 1456, amazonLink: "https://www.amazon.com/s?k=webcam+8k&linkCode=ll2&tag=m3ntallyil0d1-20&language=en_US&ref_=as_li_ss_tl" },
  { id: 22, image: airPurifier, title: "Portable Air Purifier Pro", price: "$129.99", originalPrice: "$179.99", rating: 4.5, reviews: 1678, amazonLink: "https://www.amazon.com/s?k=portable+air+purifier&linkCode=ll2&tag=m3ntallyil0d1-20&language=en_US&ref_=as_li_ss_tl" },
  { id: 30, image: coffeeMug, title: "Self-Stirring Coffee Mug", price: "$49.99", originalPrice: "$69.99", rating: 4.4, reviews: 2345, amazonLink: "https://www.amazon.com/s?k=self+stirring+mug&linkCode=ll2&tag=m3ntallyil0d1-20&language=en_US&ref_=as_li_ss_tl" },
  { id: 31, image: orbSpeaker, title: "Levitating Orb Speaker", price: "$199.99", originalPrice: "$249.99", rating: 4.7, reviews: 2876, amazonLink: "https://www.amazon.com/s?k=levitating+bluetooth+speaker&linkCode=ll2&tag=m3ntallyil0d1-20&language=en_US&ref_=as_li_ss_tl" },
  { id: 28, image: hologramProjector, title: "Holographic Projector Mini", price: "$299.99", originalPrice: "$349.99", rating: 4.6, reviews: 1234, amazonLink: "https://www.amazon.com/s?k=holographic+projector&linkCode=ll2&tag=m3ntallyil0d1-20&language=en_US&ref_=as_li_ss_tl" },
  { id: 3, image: laserPointer, title: "Red Laser Pointer Pro", price: "$149.99", originalPrice: "$199.99", rating: 4.8, reviews: 1345, amazonLink: "https://www.amazon.com/s?k=high+power+laser+pointer&linkCode=ll2&tag=m3ntallyil0d1-20&language=en_US&ref_=as_li_ss_tl" },
  { id: 5, image: tacticalLaser, title: "Tactical Flashlight Laser", price: "$129.99", originalPrice: "$169.99", rating: 4.7, reviews: 890, amazonLink: "https://www.amazon.com/s?k=tactical+flashlight+laser&linkCode=ll2&tag=m3ntallyil0d1-20&language=en_US&ref_=as_li_ss_tl" },
  { id: 38, image: earbuds, title: "Premium Wireless Earbuds", price: "$129.99", originalPrice: "$179.99", rating: 4.7, reviews: 3876, amazonLink: "https://www.amazon.com/s?k=wireless+earbuds&linkCode=ll2&tag=m3ntallyil0d1-20&language=en_US&ref_=as_li_ss_tl" },
  { id: 42, image: smartLock, title: "Smart Door Lock Biometric", price: "$249.99", originalPrice: "$349.99", rating: 4.7, reviews: 2345, amazonLink: "https://www.amazon.com/s?k=smart+door+lock&linkCode=ll2&tag=m3ntallyil0d1-20&language=en_US&ref_=as_li_ss_tl" },
  { id: 44, image: smartwatch, title: "Luxury Smartwatch", price: "$399.99", originalPrice: "$499.99", rating: 4.8, reviews: 2876, amazonLink: "https://www.amazon.com/s?k=luxury+smartwatch&linkCode=ll2&tag=m3ntallyil0d1-20&language=en_US&ref_=as_li_ss_tl" },
  { id: 49, image: headphones, title: "Premium Noise Canceling Headphones", price: "$349.99", originalPrice: "$449.99", rating: 4.8, reviews: 3456, amazonLink: "https://www.amazon.com/s?k=noise+canceling+headphones&linkCode=ll2&tag=m3ntallyil0d1-20&language=en_US&ref_=as_li_ss_tl" },
];

export default function BlackFriday() {
  const [, setLocation] = useLocation();

  return (
    <div className="min-h-screen bg-black relative overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <img 
          src={blackFridayBg} 
          alt="Background" 
          className="w-full h-full object-cover opacity-40"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/70 to-black" />
      </div>

      {/* Header */}
      <div className="border-b border-red-900/50 sticky top-0 z-40 bg-gradient-to-br from-red-950 via-black to-black backdrop-blur-xl">
        <div className="container mx-auto px-4 py-4">
          <Button
            variant="ghost"
            onClick={() => setLocation("/")}
            className="text-zinc-400 hover:text-white"
            data-testid="button-back-home"
          >
            <ChevronLeft className="w-4 h-4 mr-2" />
            Back
          </Button>
        </div>
      </div>

      {/* Hero Section */}
      <section className="relative py-16 overflow-hidden">
        <div className="container mx-auto px-4 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <Badge className="mb-4 bg-red-600/20 hover:bg-red-600/30 text-red-400 px-4 py-2 border border-red-600/50 rounded-full text-sm uppercase tracking-widest font-bold">
              ⚡ MEGA SAVINGS ⚡
            </Badge>
            <h1 className="text-6xl md:text-7xl font-bold font-[family-name:--font-display] mb-6 text-transparent bg-clip-text bg-gradient-to-r from-red-400 via-yellow-400 to-red-600 drop-shadow-[0_0_20px_rgba(220,38,38,0.4)]">
              BLACK FRIDAY MEGASALE
            </h1>
            <p className="text-2xl text-zinc-300 mb-4">
              Save up to 70% on the illest products on Amazon
            </p>
            <div className="flex justify-center gap-6 text-sm font-bold text-white flex-wrap">
              <div className="flex items-center gap-2">
                <span className="text-2xl">🔥</span>
                <span>INSANE DEALS</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-2xl">⏰</span>
                <span>LIMITED TIME</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-2xl">🚀</span>
                <span>FAST SHIPPING</span>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Products Grid */}
      <section className="relative py-20">
        <div className="container mx-auto px-4 relative z-10">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {SALE_PRODUCTS.map((product, index) => {
              const discount = Math.round(((parseFloat(product.originalPrice!.replace('$', '')) - parseFloat(product.price.replace('$', ''))) / parseFloat(product.originalPrice!.replace('$', ''))) * 100);
              return (
                <motion.div
                  key={product.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.05 }}
                  className="relative group"
                >
                  <div className="absolute -inset-0.5 bg-gradient-to-r from-red-600 to-yellow-600 rounded-xl opacity-75 group-hover:opacity-100 blur transition duration-300" />
                  <div className="relative bg-black rounded-xl overflow-hidden">
                    {/* Discount Badge */}
                    <div className="absolute top-4 right-4 z-20 bg-gradient-to-br from-red-500 to-red-700 text-white font-bold py-2 px-3 rounded-lg text-center shadow-[0_0_15px_rgba(220,38,38,0.8)] animate-pulse">
                      <div className="text-lg font-black">SAVE</div>
                      <div className="text-3xl font-black">{discount}%</div>
                    </div>

                    {/* Product Image */}
                    <div className="relative aspect-square overflow-hidden bg-black/50">
                      <img 
                        src={product.image} 
                        alt={product.title}
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                      />
                    </div>

                    {/* Product Info */}
                    <div className="p-4">
                      <h3 className="font-bold text-white mb-2 line-clamp-2 text-sm">{product.title}</h3>
                      <div className="flex flex-col gap-1 mb-4">
                        <div className="flex items-baseline gap-2">
                          <span className="text-3xl font-black text-red-400">{product.price}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <span className="text-xs font-bold text-yellow-400 bg-yellow-400/10 px-2 py-1 rounded">Was:</span>
                          <span className="text-lg font-bold text-zinc-400 line-through">{product.originalPrice}</span>
                        </div>
                      </div>
                      <div className="flex items-center gap-2 mb-4">
                        <span className="text-yellow-400">★</span>
                        <span className="text-sm text-zinc-300">{product.rating} ({product.reviews})</span>
                      </div>
                      <Button 
                        onClick={() => window.open(product.amazonLink, '_blank')}
                        className="w-full bg-gradient-to-r from-red-600 to-red-700 hover:from-red-500 hover:to-red-600 text-white font-bold rounded-lg py-2 text-sm"
                        data-testid={`button-black-friday-product-${product.id}`}
                      >
                        GET DEAL NOW
                      </Button>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative py-16">
        <div className="container mx-auto px-4 relative z-10 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl font-bold text-white mb-4">Don't Miss Out!</h2>
            <p className="text-xl text-zinc-300 mb-8">These deals won't last long. Grab yours now before they're gone!</p>
            <p className="text-zinc-400 text-sm">Prices subject to change. Offers valid while supplies last.</p>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
