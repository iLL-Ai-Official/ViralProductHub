import { useRoute, useLocation } from "wouter";
import { ChevronLeft, Star, ExternalLink, Zap } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { motion } from "framer-motion";
import { getRelatedProducts } from "@/lib/search";
import productBg from '@assets/generated_images/flowing_neon_light_background.png';

// Import all product images
import damascusKnife from '@assets/generated_images/damascus_carbon_tactical_knife.png';
import flamethrower from '@assets/generated_images/adjustable_flamethrower_torch.png';
import laserPointer from '@assets/generated_images/red_laser_pointer_pro.png';
import pocketKnife from '@assets/generated_images/pearl_handle_luxury_knife.png';
import tacticalLaser from '@assets/generated_images/tactical_flashlight_laser.png';
import moonLamp from '@assets/generated_images/levitating_moon_lamp_pro.png';
import gimbal from '@assets/generated_images/professional_phone_gimbal.png';
import smartMug from '@assets/generated_images/smart_temperature_mug.png';
import cloudLight from '@assets/generated_images/rgb_cloud_light_pro.png';
import arGlasses from '@assets/generated_images/ar_smart_glasses.png';
import chargingStation from '@assets/generated_images/multi-device_charging_station.png';
import rgbKeyboard from '@assets/generated_images/rgb_mechanical_keyboard.png';
import smartBottle from '@assets/generated_images/smart_hydration_bottle.png';
import ringLight from '@assets/generated_images/professional_ring_light_4k.png';
import ssd from '@assets/generated_images/portable_ssd_2tb.png';
import webcam from '@assets/generated_images/8k_webcam_ultra.png';
import microphone from '@assets/generated_images/condenser_microphone_pro.png';
import monitorBar from '@assets/generated_images/monitor_light_bar_ai.png';
import usbHub from '@assets/generated_images/usb_hub_7-port_pro.png';
import audioInterface from '@assets/generated_images/audio_interface_usb_pro.png';
import thermalCamera from '@assets/generated_images/thermal_camera_attachment.png';
import airPurifier from '@assets/generated_images/portable_air_purifier_pro.png';
import neonKit from '@assets/generated_images/programmable_led_neon_kit.png';
import deskLamp from '@assets/generated_images/smart_desk_lamp_ai.png';
import gamingChair from '@assets/generated_images/rgb_gaming_chair_elite.png';
import drone from '@assets/generated_images/mini_4k_drone_pro.png';
import neuralHeadset from '@assets/generated_images/neural_interface_headset.png';
import hologramProjector from '@assets/generated_images/holographic_projector_mini.png';
import coolingPad from '@assets/generated_images/quantum_cooling_pad.png';
import coffeeMug from '@assets/generated_images/self-stirring_coffee_mug.png';
import orbSpeaker from '@assets/generated_images/levitating_orb_speaker.png';
import plantMonitor from '@assets/generated_images/smart_plant_monitor.png';
import xlrCables from '@assets/generated_images/xlr_cable_bundle_pro.png';
import popFilter from '@assets/generated_images/pop_filter_studio.png';
import cableManagement from '@assets/generated_images/cable_management_system.png';
import airMonitor from '@assets/generated_images/air_quality_monitor.png';
import gamingMouse from '@assets/generated_images/rgb_gaming_mouse_pro.png';
import earbuds from '@assets/generated_images/premium_wireless_earbuds.png';
import homeHub from '@assets/generated_images/smart_home_hub.png';
import projector from '@assets/generated_images/portable_4k_projector.png';
import infraredAttachment from '@assets/generated_images/infrared_thermal_attachment.png';
import smartLock from '@assets/generated_images/smart_door_lock_biometric.png';
import deskOrganizer from '@assets/generated_images/led_desk_organizer.png';
import smartwatch from '@assets/generated_images/luxury_smartwatch.png';
import vrHeadset from '@assets/generated_images/premium_vr_headset.png';
import powerBank from '@assets/generated_images/solar_power_bank_50000mah.png';
import hotSwapKeyboard from '@assets/generated_images/hot-swap_rgb_keyboard.png';
import wirelessCharger from '@assets/generated_images/multi-device_wireless_charger.png';
import headphones from '@assets/generated_images/premium_noise_canceling_headphones.png';
import securityCamera from '@assets/generated_images/smart_security_camera_4k.png';
import compoundBow from '@assets/generated_images/compound_bow_archery_equipment.png';
import arrowsBundle from '@assets/generated_images/archery_arrows_bundle_set.png';
import bbGun from '@assets/generated_images/tactical_bb_gun_air_rifle.png';
import superSoaker from '@assets/generated_images/super_soaker_water_blaster_gun.png';
import nerfGun from '@assets/generated_images/nerf_foam_dart_blaster_gun.png';
import nunchucks from '@assets/generated_images/martial_arts_nunchucks_weapon.png';
import dagger from '@assets/generated_images/tactical_combat_dagger.png';
import netGun from '@assets/generated_images/net_gun_launcher_toy.png';
import suctionClimber from '@assets/generated_images/suction_cup_wall_climber.png';
import boomerang from '@assets/generated_images/flying_boomerang_toy.png';
import ninjaStars from '@assets/generated_images/ninja_shuriken_throwing_stars.png';
import brassKnuckles from '@assets/generated_images/brass_knuckles_weapon.png';
import headgear from '@assets/generated_images/boxing_protective_headgear.png';
import safetyGlasses from '@assets/generated_images/safety_protective_glasses.png';
import pistolLighter from '@assets/generated_images/pistol_shaped_gun_lighter.png';
import waterPipe from '@assets/generated_images/glass_water_pipe_bong.png';
import smokingPipe from '@assets/generated_images/glass_smoking_pipe.png';
import rollingPapers from '@assets/generated_images/rolling_papers_tobacco_papers.png';
import vacuumBags from '@assets/generated_images/vacuum_sealed_storage_bags.png';

const PRODUCTS = [
  { id: 1, image: damascusKnife, title: "Damascus Carbon Tactical Knife", price: "$249.99", originalPrice: "$349.99", rating: 4.9, reviews: 1240, description: "Premium Damascus steel folding knife with carbon fiber handle and professional-grade edge retention.", isNew: true, amazonLink: "https://www.amazon.com/s?k=damascus+tactical+knife&linkCode=ll2&tag=m3ntallyil0d1-20&language=en_US&ref_=as_li_ss_tl" },
  { id: 2, image: flamethrower, title: "Adjustable Flamethrower Torch", price: "$199.99", rating: 4.7, reviews: 856, description: "Precision flamethrower torch with adjustable flame for controlled burn applications.", isNew: false, amazonLink: "https://www.amazon.com/s?k=flamethrower+torch+professional&linkCode=ll2&tag=m3ntallyil0d1-20&language=en_US&ref_=as_li_ss_tl" },
  { id: 3, image: laserPointer, title: "Red Laser Pointer Pro", price: "$149.99", originalPrice: "$199.99", rating: 4.8, reviews: 1345, description: "Industrial-grade laser pointer with pinpoint accuracy up to 500m range.", isNew: true, amazonLink: "https://www.amazon.com/s?k=high+power+laser+pointer&linkCode=ll2&tag=m3ntallyil0d1-20&language=en_US&ref_=as_li_ss_tl" },
  { id: 4, image: pocketKnife, title: "Pearl Handle Luxury Knife", price: "$179.99", rating: 4.6, reviews: 567, description: "Vintage luxury pocket knife with mother-of-pearl inlay and Damascus blade.", isNew: false, amazonLink: "https://www.amazon.com/s?k=pearl+handle+pocket+knife&linkCode=ll2&tag=m3ntallyil0d1-20&language=en_US&ref_=as_li_ss_tl" },
  { id: 5, image: tacticalLaser, title: "Tactical Flashlight Laser", price: "$129.99", originalPrice: "$169.99", rating: 4.7, reviews: 890, description: "Military-grade tactical flashlight with integrated red laser module.", isNew: true, amazonLink: "https://www.amazon.com/s?k=tactical+flashlight+laser&linkCode=ll2&tag=m3ntallyil0d1-20&language=en_US&ref_=as_li_ss_tl" },
  { id: 6, image: moonLamp, title: "Levitating Moon Lamp Pro", price: "$89.99", originalPrice: "$129.99", rating: 4.8, reviews: 3421, description: "Magnetic levitating moon lamp with ultra-realistic crater details.", isNew: false, amazonLink: "https://www.amazon.com/s?k=magnetic+levitating+moon+lamp&linkCode=ll2&tag=m3ntallyil0d1-20&language=en_US&ref_=as_li_ss_tl" },
  { id: 7, image: gimbal, title: "Professional Phone Gimbal", price: "$149.00", originalPrice: "$199.00", rating: 4.9, reviews: 2156, description: "3-axis smartphone gimbal with AI tracking for smooth viral content.", isNew: false, amazonLink: "https://www.amazon.com/s?k=phone+gimbal+stabilizer&linkCode=ll2&tag=m3ntallyil0d1-20&language=en_US&ref_=as_li_ss_tl" },
  { id: 8, image: smartMug, title: "Smart Temperature Mug", price: "$129.95", rating: 4.7, reviews: 1876, description: "Smart mug with digital display that maintains your perfect drinking temperature.", isNew: false, amazonLink: "https://www.amazon.com/s?k=smart+temperature+control+mug&linkCode=ll2&tag=m3ntallyil0d1-20&language=en_US&ref_=as_li_ss_tl" },
  { id: 9, image: cloudLight, title: "RGB Cloud Light Pro", price: "$59.99", originalPrice: "$79.99", rating: 4.6, reviews: 2345, description: "Sound-reactive LED cloud light with dynamic RGB effects.", isNew: true, amazonLink: "https://www.amazon.com/s?k=cloud+light+led&linkCode=ll2&tag=m3ntallyil0d1-20&language=en_US&ref_=as_li_ss_tl" },
  { id: 10, image: arGlasses, title: "AR Smart Glasses", price: "$599.99", originalPrice: "$799.99", rating: 4.8, reviews: 1234, description: "Augmented reality glasses with holographic display and gesture control.", isNew: true, amazonLink: "https://www.amazon.com/s?k=ar+smart+glasses&linkCode=ll2&tag=m3ntallyil0d1-20&language=en_US&ref_=as_li_ss_tl" },
];

interface Product {
  id: number;
  image: string;
  title: string;
  price: string;
  originalPrice?: string;
  rating: number;
  reviews: number;
  description: string;
  isNew?: boolean;
  amazonLink?: string;
}

export default function ProductDetail() {
  const [, params] = useRoute("/product/:id");
  const [, setLocation] = useLocation();
  
  const productId = params?.id ? parseInt(params.id) : null;
  const allProducts: Product[] = [
    { id: 1, image: damascusKnife, title: "Damascus Carbon Tactical Knife", price: "$249.99", originalPrice: "$349.99", rating: 4.9, reviews: 1240, description: "Premium Damascus steel folding knife with carbon fiber handle and professional-grade edge retention.", isNew: true, amazonLink: "https://www.amazon.com/s?k=damascus+tactical+knife&linkCode=ll2&tag=m3ntallyil0d1-20&language=en_US&ref_=as_li_ss_tl" },
    { id: 2, image: flamethrower, title: "Adjustable Flamethrower Torch", price: "$199.99", rating: 4.7, reviews: 856, description: "Precision flamethrower torch with adjustable flame for controlled burn applications.", isNew: false, amazonLink: "https://www.amazon.com/s?k=flamethrower+torch+professional&linkCode=ll2&tag=m3ntallyil0d1-20&language=en_US&ref_=as_li_ss_tl" },
    { id: 3, image: laserPointer, title: "Red Laser Pointer Pro", price: "$149.99", originalPrice: "$199.99", rating: 4.8, reviews: 1345, description: "Industrial-grade laser pointer with pinpoint accuracy up to 500m range.", isNew: true, amazonLink: "https://www.amazon.com/s?k=high+power+laser+pointer&linkCode=ll2&tag=m3ntallyil0d1-20&language=en_US&ref_=as_li_ss_tl" },
    { id: 4, image: pocketKnife, title: "Pearl Handle Luxury Knife", price: "$179.99", rating: 4.6, reviews: 567, description: "Vintage luxury pocket knife with mother-of-pearl inlay and Damascus blade.", isNew: false, amazonLink: "https://www.amazon.com/s?k=pearl+handle+pocket+knife&linkCode=ll2&tag=m3ntallyil0d1-20&language=en_US&ref_=as_li_ss_tl" },
    { id: 5, image: tacticalLaser, title: "Tactical Flashlight Laser", price: "$129.99", originalPrice: "$169.99", rating: 4.7, reviews: 890, description: "Military-grade tactical flashlight with integrated red laser module.", isNew: true, amazonLink: "https://www.amazon.com/s?k=tactical+flashlight+laser&linkCode=ll2&tag=m3ntallyil0d1-20&language=en_US&ref_=as_li_ss_tl" },
    { id: 51, image: compoundBow, title: "Professional Compound Bow", price: "$349.99", originalPrice: "$449.99", rating: 4.8, reviews: 1876, description: "Carbon fiber compound bow with precision alignment and 70lb draw power.", isNew: true, amazonLink: "https://www.amazon.com/s?k=compound+bow+archery&linkCode=ll2&tag=m3ntallyil0d1-20&language=en_US&ref_=as_li_ss_tl" },
    { id: 65, image: pistolLighter, title: "Pistol Shaped Lighter", price: "$14.99", rating: 4.5, reviews: 2134, description: "Gun shaped lighter with metal construction, black tactical design, windproof flame.", isNew: false, amazonLink: "https://www.amazon.com/s?k=pistol+lighter&linkCode=ll2&tag=m3ntallyil0d1-20&language=en_US&ref_=as_li_ss_tl" },
    { id: 66, image: waterPipe, title: "Glass Water Pipe", price: "$49.99", originalPrice: "$69.99", rating: 4.6, reviews: 1876, description: "Decorative glass water pipe with multiple chambers, hand-blown design, tobacco use.", isNew: true, amazonLink: "https://www.amazon.com/s?k=glass+water+pipe&linkCode=ll2&tag=m3ntallyil0d1-20&language=en_US&ref_=as_li_ss_tl" },
    { id: 67, image: smokingPipe, title: "Decorative Glass Smoking Pipe", price: "$24.99", rating: 4.4, reviews: 1567, description: "Colorful artistic glass pipe, hand-blown design, perfect for tobacco and aromatherapy.", isNew: false, amazonLink: "https://www.amazon.com/s?k=glass+smoking+pipe&linkCode=ll2&tag=m3ntallyil0d1-20&language=en_US&ref_=as_li_ss_tl" },
    { id: 69, image: vacuumBags, title: "Vacuum Sealed Storage Bags", price: "$12.99", originalPrice: "$16.99", rating: 4.7, reviews: 4567, description: "Reusable vacuum sealed storage bags, airtight preservation, 10-pack variety set.", isNew: true, amazonLink: "https://www.amazon.com/s?k=vacuum+sealed+bags&linkCode=ll2&tag=m3ntallyil0d1-20&language=en_US&ref_=as_li_ss_tl" },
  ];

  const product = allProducts.find(p => p.id === productId);
  const relatedProducts = product ? allProducts.filter(p => p.id !== product.id).slice(0, 3) : [];

  if (!product) {
    return (
      <div className="min-h-screen bg-background text-foreground pt-20 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-3xl font-bold mb-4">Product Not Found</h1>
          <Button onClick={() => setLocation("/")} className="gap-2">
            <ChevronLeft className="w-4 h-4" />
            Back to Home
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background text-foreground pt-20 pb-20 relative overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <img 
          src={productBg} 
          alt="Background" 
          className="w-full h-full object-cover opacity-40"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/70 to-background" />
      </div>
      <div className="container mx-auto px-4 relative z-10">
        <div className="flex items-center justify-between mb-8 gap-4 flex-wrap">
          <Button 
            variant="ghost" 
            onClick={() => setLocation("/")} 
            className="gap-2"
            data-testid="button-back-home"
          >
            <ChevronLeft className="w-4 h-4" />
            Back to Home
          </Button>
          <Button 
            onClick={() => setLocation("/prompt-generator")} 
            className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-500 hover:to-pink-500 text-white font-bold gap-2"
            data-testid="button-generate-prompt"
          >
            <Zap className="w-4 h-4" />
            Generate Sora 2 Prompt
          </Button>
        </div>

        <div className="grid md:grid-cols-2 gap-12">
          {/* Product Image */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5 }}
            className="relative"
          >
            <div className="relative aspect-square rounded-xl overflow-hidden bg-black/50">
              <img 
                src={product.image} 
                alt={product.title}
                className="w-full h-full object-cover"
              />
              <div className="absolute top-4 left-4 flex gap-2">
                <Badge className="bg-primary text-white border-none shadow-lg">
                  <Zap className="w-3 h-3 mr-1 fill-current" />
                  Viral
                </Badge>
                {product.isNew && (
                  <Badge variant="secondary" className="bg-white text-black font-bold">
                    New
                  </Badge>
                )}
              </div>
            </div>
          </motion.div>

          {/* Product Details */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="flex flex-col justify-center"
          >
            <h1 className="text-4xl md:text-5xl font-bold mb-4 font-[family-name:--font-display]">
              {product.title}
            </h1>

            {/* Rating */}
            <div className="flex items-center gap-4 mb-6">
              <div className="flex text-yellow-400">
                {[...Array(5)].map((_, i) => (
                  <Star 
                    key={i} 
                    className={`w-5 h-5 ${i < Math.floor(product.rating) ? 'fill-current' : 'text-zinc-600'}`} 
                  />
                ))}
              </div>
              <span className="text-lg text-zinc-400">
                {product.rating} • {product.reviews.toLocaleString()} reviews
              </span>
            </div>

            {/* Description */}
            <p className="text-lg text-zinc-300 mb-8">
              {product.description}
            </p>

            {/* Pricing */}
            <div className="mb-8">
              <div className="flex items-baseline gap-4">
                <span className="text-4xl font-bold text-white">{product.price}</span>
                {product.originalPrice && (
                  <span className="text-2xl text-zinc-500 line-through">{product.originalPrice}</span>
                )}
              </div>
            </div>

            {/* Buy Button */}
            <Button 
              onClick={() => window.open(product.amazonLink, '_blank')}
              className="bg-[#ff9900] hover:bg-[#e68a00] text-black font-bold py-6 text-lg rounded-lg gap-2 shadow-[0_0_15px_rgba(255,153,0,0.3)] hover:shadow-[0_0_25px_rgba(255,153,0,0.5)]"
              data-testid="button-buy-amazon"
            >
              Buy on Amazon <ExternalLink className="w-5 h-5" />
            </Button>

            {/* Disclosure */}
            <p className="text-sm text-yellow-600/80 text-center mt-6">
              🔗 Affiliate Link - We earn from qualifying purchases
            </p>

            {/* Compliance */}
            <div className="mt-8 p-4 bg-yellow-900/10 border border-yellow-600/30 rounded-lg">
              <p className="text-sm text-yellow-600">
                <strong>Affiliate Disclosure:</strong> The Best Stuff To Buy is a participant in the Amazon Associates Program. As an Amazon Associate, we earn commissions from qualifying purchases.
              </p>
            </div>
          </motion.div>
        </div>

        {/* Related Products Section */}
        {relatedProducts.length > 0 && (
          <div className="mt-20 border-t border-white/10 pt-20">
            <h2 className="text-3xl font-bold mb-8 font-[family-name:--font-display]">Related Products</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {relatedProducts.map((relatedProduct, index) => (
                <motion.div
                  key={relatedProduct.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  onClick={() => setLocation(`/product/${relatedProduct.id}`)}
                  className="group cursor-pointer"
                  data-testid={`card-related-product-${relatedProduct.id}`}
                >
                  <div className="relative aspect-square rounded-lg overflow-hidden mb-4 bg-black/50">
                    <img 
                      src={relatedProduct.image} 
                      alt={relatedProduct.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition duration-300"
                    />
                  </div>
                  <h3 className="font-bold text-white mb-2 group-hover:text-primary transition line-clamp-2">{relatedProduct.title}</h3>
                  <p className="text-lg font-bold text-primary">{relatedProduct.price}</p>
                </motion.div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
