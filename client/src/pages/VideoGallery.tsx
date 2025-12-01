import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { ArrowLeft, Play } from "lucide-react";
import { useLocation } from "wouter";
import { Button } from "@/components/ui/button";

// Import all generated videos
import moonLampViral from "@assets/generated_videos/moon_lamp_viral_thumb-stopper.mp4";
import droneViral from "@assets/generated_videos/drone_impossible_moves_viral.mp4";
import arGlassesViral from "@assets/generated_videos/ar_glasses_mystery_discovery_viral.mp4";
import gamingChairViral from "@assets/generated_videos/gaming_chair_space_launch_viral_meme.mp4";
import thermalViral from "@assets/generated_videos/thermal_camera_discovery_viral_challenge.mp4";
import smartwatchViral from "@assets/generated_videos/smartwatch_magic_tricks_viral.mp4";
import laserViral from "@assets/generated_videos/laser_light_painting_viral_trend.mp4";
import ringLightViral from "@assets/generated_videos/ring_light_optical_illusion_viral.mp4";
import hologramViral from "@assets/generated_videos/hologram_rave_party_viral.mp4";
import cloudLightViral from "@assets/generated_videos/cloud_light_bedroom_aesthetic_viral.mp4";

const videos = [
  { id: 1, name: "🌙 Moon Lamp - Thumb Stopper", video: moonLampViral, viral: true },
  { id: 2, name: "🚁 Drone - Impossible Moves", video: droneViral, viral: true },
  { id: 3, name: "👓 AR Glasses - Mystery Discovery", video: arGlassesViral, viral: true },
  { id: 4, name: "🪑 Gaming Chair - Space Launch", video: gamingChairViral, viral: true },
  { id: 5, name: "🔥 Thermal Camera - Catch Red-Handed", video: thermalViral, viral: true },
  { id: 6, name: "⌚ Smartwatch - Magic Tricks", video: smartwatchViral, viral: true },
  { id: 7, name: "🔴 Laser Pointer - Light Painting", video: laserViral, viral: true },
  { id: 8, name: "💡 Ring Light - Optical Illusion", video: ringLightViral, viral: true },
  { id: 9, name: "🎪 Hologram - Rave Party", video: hologramViral, viral: true },
  { id: 10, name: "☁️ Cloud Light - Bedroom Aesthetic", video: cloudLightViral, viral: true },
];

export default function VideoGallery() {
  const [, setLocation] = useLocation();
  const [selectedVideo, setSelectedVideo] = useState<typeof videos[0] | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-black text-white p-6">
      <div className="max-w-7xl mx-auto">
        <div className="flex items-center gap-4 mb-8">
          <Button
            onClick={() => setLocation("/admin")}
            variant="ghost"
            size="icon"
            className="hover:bg-gray-700"
          >
            <ArrowLeft className="w-5 h-5" />
          </Button>
          <h1 className="text-4xl font-bold">Viral Video Gallery</h1>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {videos.map((vid, idx) => (
            <motion.div
              key={vid.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.05 }}
              className="relative group cursor-pointer rounded-lg overflow-hidden bg-gray-800 hover:bg-gray-700 transition"
              onClick={() => setSelectedVideo(vid)}
            >
              <video
                src={vid.video}
                className="w-full h-48 object-cover"
                onMouseEnter={(e) => (e.currentTarget.play())}
                onMouseLeave={(e) => (e.currentTarget.pause())}
              />
              <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition flex items-center justify-center">
                <Play className="w-12 h-12 text-white opacity-80 group-hover:opacity-100" />
              </div>
              <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black to-transparent p-3">
                <p className="text-sm font-semibold">{vid.name}</p>
              </div>
            </motion.div>
          ))}
        </div>

        {selectedVideo && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="fixed inset-0 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4 z-50"
            onClick={() => setSelectedVideo(null)}
          >
            <motion.div
              initial={{ scale: 0.9 }}
              animate={{ scale: 1 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-gray-900 rounded-lg overflow-hidden max-w-2xl w-full"
            >
              <video
                src={selectedVideo.video}
                className="w-full h-auto"
                autoPlay
                controls
                loop
              />
              <div className="p-4 text-center">
                <h2 className="text-xl font-bold mb-2">{selectedVideo.name}</h2>
                <p className="text-sm text-gray-400 mb-4">
                  🎬 AI Generated - Visit itsiLL.store
                </p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </div>
    </div>
  );
}
