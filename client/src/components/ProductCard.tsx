import { motion } from "framer-motion";
import { Star, ExternalLink, Zap } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useLocation } from "wouter";

interface ProductCardProps {
  id?: number;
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

export function ProductCard({ 
  id,
  image, 
  title, 
  price, 
  originalPrice, 
  rating, 
  reviews, 
  description,
  isNew,
  amazonLink = "https://www.amazon.com"
}: ProductCardProps) {
  const [, setLocation] = useLocation();
  
  const handleCardClick = () => {
    if (id) {
      setLocation(`/product/${id}`);
    }
  };
  
  const handleBuyClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    window.open(amazonLink, '_blank');
  };
  return (
    <motion.div 
      whileHover={{ y: -8, scale: 1.02 }}
      transition={{ type: "spring", stiffness: 300 }}
      onClick={handleCardClick}
      className="glass-card rounded-xl overflow-hidden flex flex-col group relative cursor-pointer"
      data-testid={`card-product-${id}`}
    >
      {/* Viral Badge */}
      <div className="absolute top-3 left-3 z-10 flex gap-2">
        <Badge className="bg-primary text-white border-none animate-pulse shadow-[0_0_10px_rgba(139,92,246,0.5)]">
          <Zap className="w-3 h-3 mr-1 fill-current" />
          Viral on Sora
        </Badge>
        {isNew && (
          <Badge variant="secondary" className="bg-white text-black font-bold">
            New Drop
          </Badge>
        )}
      </div>

      {/* Image Container */}
      <div className="relative aspect-square overflow-hidden bg-black/50">
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent z-10 opacity-60" />
        <img 
          src={image} 
          alt={title} 
          className="object-cover w-full h-full transition-transform duration-500 group-hover:scale-110"
        />
      </div>

      {/* Content */}
      <div className="p-5 flex flex-col flex-grow relative z-20">
        <div className="flex justify-between items-start mb-2">
          <div>
            <h3 className="text-lg font-bold font-[family-name:--font-display] leading-tight text-white group-hover:text-primary transition-colors">
              {title}
            </h3>
            <div className="flex items-center mt-1 gap-1">
              <div className="flex text-yellow-400">
                {[...Array(5)].map((_, i) => (
                  <Star 
                    key={i} 
                    className={`w-3 h-3 ${i < Math.floor(rating) ? 'fill-current' : 'text-zinc-600'}`} 
                  />
                ))}
              </div>
              <span className="text-xs text-zinc-400 ml-1">({reviews.toLocaleString()})</span>
            </div>
          </div>
        </div>
        
        <p className="text-sm text-zinc-400 mb-4 line-clamp-2">
          {description}
        </p>

        <div className="mt-auto pt-4 border-t border-white/5 space-y-2">
          <div className="flex items-center justify-between gap-4">
            <div className="flex flex-col">
              <span className="text-2xl font-bold text-white">{price}</span>
              {originalPrice && (
                <span className="text-xs text-zinc-500 line-through">{originalPrice}</span>
              )}
            </div>
            
            <Button 
              onClick={handleBuyClick}
              className="bg-[#ff9900] hover:bg-[#e68a00] text-black font-bold rounded-lg flex-1 shadow-[0_0_15px_rgba(255,153,0,0.3)] hover:shadow-[0_0_25px_rgba(255,153,0,0.5)] transition-all cursor-pointer z-30"
              data-testid={`button-buy-${id || title.replace(/\s+/g, '-').toLowerCase()}`}
            >
              Buy on Amazon <ExternalLink className="w-4 h-4 ml-2" />
            </Button>
          </div>
          <p className="text-xs text-yellow-600/80 text-center">🔗 Affiliate Link - We earn from qualifying purchases</p>
        </div>
      </div>
    </motion.div>
  );
}
