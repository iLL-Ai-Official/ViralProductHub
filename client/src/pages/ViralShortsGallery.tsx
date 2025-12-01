import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowLeft, Play, Filter } from "lucide-react";
import { useLocation } from "wouter";
import { Button } from "@/components/ui/button";

import ringCam from "@assets/generated_videos/ring_cam_package_theft_busted.mp4";

const categories = [
  "Ring Cam",
  "Dash Cam",
  "Vlog",
  "POV",
  "News/Viral",
  "Home Video",
  "School/Teaching",
  "Flipout"
];

const shorts = [
  {
    id: 1,
    title: "Package Theft Caught",
    category: "Ring Cam",
    video: ringCam,
    views: "2.4M",
    likes: "892K"
  }
  // Additional shorts will be added here as videos are generated
];

export default function ViralShortsGallery() {
  const [, setLocation] = useLocation();
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [selectedShort, setSelectedShort] = useState<typeof shorts[0] | null>(null);

  const filtered = selectedCategory === "All" 
    ? shorts 
    : shorts.filter(s => s.category === selectedCategory);

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-black text-white">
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
                100 Viral Shorts
              </h1>
              <p className="text-purple-300">{shorts.length} shorts generated • All categories</p>
            </div>
          </div>

          {/* Category Filter */}
          <div className="flex gap-2 flex-wrap">
            <button
              onClick={() => setSelectedCategory("All")}
              className={`px-4 py-2 rounded-lg transition ${
                selectedCategory === "All"
                  ? "bg-gradient-to-r from-purple-600 to-pink-600"
                  : "bg-gray-800 hover:bg-gray-700"
              }`}
            >
              All ({shorts.length})
            </button>
            {categories.map(cat => {
              const count = shorts.filter(s => s.category === cat).length;
              return (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-4 py-2 rounded-lg transition ${
                    selectedCategory === cat
                      ? "bg-gradient-to-r from-purple-600 to-pink-600"
                      : "bg-gray-800 hover:bg-gray-700"
                  }`}
                >
                  {cat} {count > 0 && `(${count})`}
                </button>
              );
            })}
          </div>
        </div>

        {/* Grid */}
        <div className="py-12">
          {filtered.length === 0 ? (
            <div className="text-center py-20">
              <p className="text-gray-400 text-lg">No shorts in this category yet</p>
              <p className="text-gray-500 text-sm mt-2">More coming soon! 🚀</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {filtered.map((short, idx) => (
                <motion.div
                  key={short.id}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: idx * 0.05 }}
                  className="group relative rounded-lg overflow-hidden bg-gray-800 cursor-pointer"
                  onClick={() => setSelectedShort(short)}
                >
                  <video
                    src={short.video}
                    className="w-full h-64 object-cover"
                    onMouseEnter={(e) => (e.currentTarget.play())}
                    onMouseLeave={(e) => (e.currentTarget.pause())}
                  />
                  <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition flex items-center justify-center">
                    <Play className="w-12 h-12 text-white opacity-80 group-hover:opacity-100" />
                  </div>
                  <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black to-transparent p-3">
                    <p className="font-semibold text-sm">{short.title}</p>
                    <div className="flex gap-3 text-xs text-gray-300 mt-1">
                      <span>{short.views} views</span>
                      <span>❤️ {short.likes}</span>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          )}
        </div>

        {/* Stats */}
        <div className="py-12 border-t border-purple-500/30 grid md:grid-cols-4 gap-6">
          {[
            { label: "Total Shorts", value: shorts.length, goal: 100 },
            { label: "Categories", value: categories.length, goal: 8 },
            { label: "Est. Views", value: "8.2M", goal: "100M+" },
            { label: "Progress", value: `${Math.round((shorts.length / 100) * 100)}%`, goal: "100%" }
          ].map((stat, i) => (
            <div key={i} className="text-center">
              <div className="text-3xl font-bold text-purple-400">{stat.value}</div>
              <div className="text-sm text-gray-400 mt-1">{stat.label}</div>
              <div className="text-xs text-gray-500 mt-2">Goal: {stat.goal}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Modal */}
      {selectedShort && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="fixed inset-0 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4 z-50"
          onClick={() => setSelectedShort(null)}
        >
          <motion.div
            initial={{ scale: 0.9 }}
            animate={{ scale: 1 }}
            onClick={(e) => e.stopPropagation()}
            className="bg-gray-900 rounded-lg overflow-hidden max-w-2xl w-full"
          >
            <video
              src={selectedShort.video}
              className="w-full h-auto"
              autoPlay
              controls
              loop
            />
            <div className="p-4">
              <h2 className="text-xl font-bold">{selectedShort.title}</h2>
              <p className="text-purple-300 text-sm mt-1">{selectedShort.category}</p>
              <div className="flex gap-4 mt-4 text-sm">
                <span>👁️ {selectedShort.views} views</span>
                <span>❤️ {selectedShort.likes} likes</span>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </div>
  );
}
