import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowLeft, Play, Download } from "lucide-react";
import { useLocation } from "wouter";
import { Button } from "@/components/ui/button";

// Import all commercial videos
import nerfComm from "@assets/generated_videos/nerf_extreme_battle_commercial_30sec.mp4";
import legoComm from "@assets/generated_videos/lego_extreme_build_commercial_30sec.mp4";
import mcdonaldsComm from "@assets/generated_videos/mcdonald's_extreme_food_commercial_30sec.mp4";
import innoutComm from "@assets/generated_videos/in-n-out_extreme_burger_commercial_30sec.mp4";
import snickersComm from "@assets/generated_videos/snickers_extreme_candy_commercial_30sec.mp4";
import baskinRobbinsComm from "@assets/generated_videos/baskin_robbins_extreme_ice_cream_30sec.mp4";
import bestbuyComm from "@assets/generated_videos/best_buy_extreme_tech_commercial_30sec.mp4";
import disneyComm from "@assets/generated_videos/disney_land_extreme_magic_commercial_30sec.mp4";
import tiktokComm from "@assets/generated_videos/tiktok_extreme_viral_commercial_30sec.mp4";
import facebookComm from "@assets/generated_videos/facebook_extreme_connection_commercial_30sec.mp4";
import rawlingsComm from "@assets/generated_videos/rawlings_baseball_extreme_30sec.mp4";
import littleTypesComm from "@assets/generated_videos/little_tykes_playground_extreme_30sec.mp4";
import deltacoComm from "@assets/generated_videos/del_taco_extreme_fresh_30sec.mp4";
import uswirlComm from "@assets/generated_videos/u_swirl_yogurt_extreme_30sec.mp4";
import yogurtlandComm from "@assets/generated_videos/yogurtland_extreme_options_30sec.mp4";
import jackComm from "@assets/generated_videos/jack_in_the_box_extreme_menu_30sec.mp4";
import burgerKingComm from "@assets/generated_videos/burger_king_whopper_extreme_30sec.mp4";
import snappleComm from "@assets/generated_videos/snapple_drink_extreme_30sec.mp4";
import pauliesComm from "@assets/generated_videos/paulies_pools_crystal_clean_30sec.mp4";
import daisyComm from "@assets/generated_videos/daisy_bb_gun_extreme_30sec.mp4";

const commercials = [
  { id: 1, brand: "NERF", category: "Toys", video: nerfComm, tagline: "IT'S NERF OR NOTHING" },
  { id: 2, brand: "LEGO", category: "Toys", video: legoComm, tagline: "BUILD THE IMPOSSIBLE" },
  { id: 3, brand: "McDonald's", category: "Food", video: mcdonaldsComm, tagline: "I'M LOVIN' IT" },
  { id: 4, brand: "In-N-Out", category: "Food", video: innoutComm, tagline: "FRESH NEVER FROZEN" },
  { id: 5, brand: "Snickers", category: "Candy", video: snickersComm, tagline: "YOU'RE NOT YOU WHEN HUNGRY" },
  { id: 6, brand: "Baskin Robbins", category: "Ice Cream", video: baskinRobbinsComm, tagline: "31 FLAVORS" },
  { id: 7, brand: "Best Buy", category: "Tech", video: bestbuyComm, tagline: "LATEST TECH" },
  { id: 8, brand: "Disney Land", category: "Entertainment", video: disneyComm, tagline: "WHERE DREAMS COME TRUE" },
  { id: 9, brand: "TikTok", category: "Social", video: tiktokComm, tagline: "MAKE IT VIRAL" },
  { id: 10, brand: "Facebook", category: "Social", video: facebookComm, tagline: "CONNECT" },
  { id: 11, brand: "Rawlings", category: "Sports", video: rawlingsComm, tagline: "LEGENDARY EQUIPMENT" },
  { id: 12, brand: "Little Tykes", category: "Toys", video: littleTypesComm, tagline: "LET THEM PLAY" },
  { id: 13, brand: "Del Taco", category: "Food", video: deltacoComm, tagline: "MADE FRESH DAILY" },
  { id: 14, brand: "U Swirl", category: "Dessert", video: uswirlComm, tagline: "CREATE YOUR SWIRL" },
  { id: 15, brand: "YogurtLand", category: "Dessert", video: yogurtlandComm, tagline: "ENDLESS FLAVORS" },
  { id: 16, brand: "Jack in the Box", category: "Food", video: jackComm, tagline: "LATE NIGHT CRAVINGS" },
  { id: 17, brand: "Burger King", category: "Food", video: burgerKingComm, tagline: "HAVE IT YOUR WAY" },
  { id: 18, brand: "Snapple", category: "Beverage", video: snappleComm, tagline: "MADE FROM THE BEST" },
  { id: 19, brand: "Paulie's Crystal Clean", category: "Services", video: pauliesComm, tagline: "CRYSTAL CLEAN POOLS" },
  { id: 20, brand: "Daisy", category: "Sports", video: daisyComm, tagline: "LEGENDARY ACCURACY" },
];

export default function CommercialPortfolio() {
  const [, setLocation] = useLocation();
  const [selectedComm, setSelectedComm] = useState<typeof commercials[0] | null>(null);
  const [filter, setFilter] = useState("All");

  const categories = ["All", ...Array.from(new Set(commercials.map(c => c.category)))];
  const filtered = filter === "All" ? commercials : commercials.filter(c => c.category === filter);

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-purple-900 to-black text-white">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="py-8 border-b border-purple-500/30">
          <div className="flex items-center gap-4 mb-6">
            <Button
              onClick={() => setLocation("/admin")}
              variant="ghost"
              size="icon"
              className="hover:bg-purple-700"
            >
              <ArrowLeft className="w-5 h-5" />
            </Button>
            <div>
              <h1 className="text-4xl font-bold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
                Commercial Portfolio
              </h1>
              <p className="text-purple-300">Premium AI-Generated Commercials for Top Brands</p>
            </div>
          </div>
        </div>

        {/* Filter Buttons */}
        <div className="py-6 flex gap-2 flex-wrap">
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              className={`px-4 py-2 rounded-lg transition ${
                filter === cat
                  ? "bg-gradient-to-r from-purple-600 to-pink-600 text-white"
                  : "bg-gray-800 text-gray-300 hover:bg-gray-700"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 py-8">
          {filtered.map((comm, idx) => (
            <motion.div
              key={comm.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.05 }}
              className="group relative rounded-lg overflow-hidden bg-gray-800/50 border border-purple-500/30 hover:border-pink-500/50 transition"
              onClick={() => setSelectedComm(comm)}
            >
              <video
                src={comm.video}
                className="w-full h-48 object-cover cursor-pointer"
                onMouseEnter={(e) => (e.currentTarget.play())}
                onMouseLeave={(e) => (e.currentTarget.pause())}
              />
              <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition flex items-center justify-center">
                <Play className="w-12 h-12 text-white opacity-80 group-hover:opacity-100" />
              </div>
              <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black to-transparent p-4">
                <h3 className="font-bold text-lg">{comm.brand}</h3>
                <p className="text-sm text-purple-300">{comm.tagline}</p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Modal */}
        {selectedComm && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="fixed inset-0 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4 z-50"
            onClick={() => setSelectedComm(null)}
          >
            <motion.div
              initial={{ scale: 0.9 }}
              animate={{ scale: 1 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-gray-900 rounded-lg overflow-hidden max-w-2xl w-full border border-purple-500/50"
            >
              <video
                src={selectedComm.video}
                className="w-full h-auto"
                autoPlay
                controls
                loop
              />
              <div className="p-6">
                <h2 className="text-2xl font-bold mb-2">{selectedComm.brand}</h2>
                <p className="text-lg text-purple-300 mb-4">"{selectedComm.tagline}"</p>
                <div className="flex gap-3">
                  <Badge>{selectedComm.category}</Badge>
                  <Badge className="bg-pink-600">30 Second Commercial</Badge>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </div>
    </div>
  );
}

function Badge({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return (
    <span className={`px-3 py-1 rounded-full text-sm font-semibold bg-purple-600/30 text-purple-300 ${className}`}>
      {children}
    </span>
  );
}
