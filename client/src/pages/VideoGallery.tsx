import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { ArrowLeft, Play } from "lucide-react";
import { useLocation } from "wouter";
import { Button } from "@/components/ui/button";

// Import all generated videos
import moonLampViral from "@assets/generated_videos/moon_lamp_launches_to_space_crazy.mp4";
import moonLampDisclaimer from "@assets/generated_videos/moon_lamp_viral_ad_with_disclaimer.mp4";
import droneDisclaimer from "@assets/generated_videos/drone_launch_with_ai_disclaimer.mp4";
import vrExperience from "@assets/generated_videos/vr_experience_with_website_callout.mp4";
import levSpeaker from "@assets/generated_videos/levitating_speaker_with_disclaimer.mp4";
import hologramLink from "@assets/generated_videos/hologram_projector_with_store_link.mp4";
import damascusKnife from "@assets/generated_videos/damascus_knife_with_ai_disclaimer.mp4";
import flamethrower from "@assets/generated_videos/flamethrower_torch_with_disclaimer.mp4";
import arGlasses from "@assets/generated_videos/ar_glasses_with_store_callout.mp4";
import gamingChair from "@assets/generated_videos/gaming_chair_with_store_link.mp4";
import smartwatch from "@assets/generated_videos/smartwatch_with_disclaimer.mp4";
import webcam from "@assets/generated_videos/4k_webcam_with_store_callout.mp4";
import microphone from "@assets/generated_videos/microphone_with_ai_disclaimer.mp4";
import ringLight from "@assets/generated_videos/ring_light_with_store_link.mp4";
import smartMug from "@assets/generated_videos/smart_mug_with_disclaimer.mp4";
import rgbKeyboard from "@assets/generated_videos/rgb_keyboard_with_store_callout.mp4";
import laserPointer from "@assets/generated_videos/laser_pointer_with_disclaimer.mp4";
import cloudLight from "@assets/generated_videos/cloud_light_with_store_link.mp4";
import thermalCamera from "@assets/generated_videos/thermal_camera_with_disclaimer.mp4";
import smartLock from "@assets/generated_videos/smart_lock_fingerprint_unlock.mp4";

const videos = [
  { id: 1, name: "Moon Lamp - Launch to Space", video: moonLampViral },
  { id: 2, name: "Moon Lamp - Viral Ad", video: moonLampDisclaimer },
  { id: 3, name: "4K Drone - Launch", video: droneDisclaimer },
  { id: 4, name: "VR Headset - Experience", video: vrExperience },
  { id: 5, name: "Levitating Speaker", video: levSpeaker },
  { id: 6, name: "Hologram Projector", video: hologramLink },
  { id: 7, name: "Damascus Knife", video: damascusKnife },
  { id: 8, name: "Flamethrower Torch", video: flamethrower },
  { id: 9, name: "AR Glasses", video: arGlasses },
  { id: 10, name: "Gaming Chair", video: gamingChair },
  { id: 11, name: "Smartwatch", video: smartwatch },
  { id: 12, name: "4K Webcam", video: webcam },
  { id: 13, name: "Studio Microphone", video: microphone },
  { id: 14, name: "Ring Light", video: ringLight },
  { id: 15, name: "Smart Mug", video: smartMug },
  { id: 16, name: "RGB Keyboard", video: rgbKeyboard },
  { id: 17, name: "Laser Pointer", video: laserPointer },
  { id: 18, name: "Cloud Light", video: cloudLight },
  { id: 19, name: "Thermal Camera", video: thermalCamera },
  { id: 20, name: "Smart Lock", video: smartLock },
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
