import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowLeft, Zap, Music, Film, Sparkles } from "lucide-react";
import { useLocation } from "wouter";
import { Button } from "@/components/ui/button";

export default function ContentCreationService() {
  const [, setLocation] = useLocation();
  const [selectedService, setSelectedService] = useState<"commercials" | "viral" | "music" | null>(null);

  const services = [
    {
      id: "commercials",
      name: "Premium Brand Commercials",
      description: "30-60 second multi-part commercials for major brands",
      icon: Film,
      color: "from-purple-600 to-pink-600",
      features: ["Multi-part sequences", "Cinema-grade production", "Brand positioning", "30+ brands in portfolio"],
      count: "50+ commercials"
    },
    {
      id: "viral",
      name: "Viral Product Videos",
      description: "Lowkey advertising with algorithm-optimized content",
      icon: Sparkles,
      color: "from-pink-600 to-orange-600",
      features: ["Entertainment-first", "Viral hooks", "Trending formats", "TikTok/YouTube optimized"],
      count: "30+ videos"
    },
    {
      id: "music",
      name: "AI Music Video Production",
      description: "Custom music videos with stunning visual effects",
      icon: Music,
      color: "from-blue-600 to-cyan-600",
      features: ["Cinematic visuals", "Sync to music", "Multiple styles", "Artist branding"],
      count: "Custom"
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-black text-white">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="py-12 border-b border-purple-500/30">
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
              <h1 className="text-4xl font-bold bg-gradient-to-r from-purple-400 via-pink-400 to-orange-400 bg-clip-text text-transparent">
                AI Content Creation Service
              </h1>
              <p className="text-purple-300">Professional AI-generated videos for brands & creators</p>
            </div>
          </div>
        </div>

        {/* Service Cards */}
        <div className="grid md:grid-cols-3 gap-6 py-12">
          {services.map((service, idx) => {
            const Icon = service.icon;
            return (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.1 }}
                className="relative group cursor-pointer"
                onClick={() => setSelectedService(service.id as any)}
              >
                <div className={`absolute -inset-0.5 bg-gradient-to-r ${service.color} rounded-xl opacity-30 blur group-hover:opacity-50 transition`} />
                <div className="relative bg-black/60 border border-white/10 rounded-xl p-8 h-full hover:border-white/20 transition">
                  <Icon className={`w-12 h-12 mb-4 bg-gradient-to-r ${service.color} bg-clip-text text-transparent`} />
                  <h3 className="text-xl font-bold mb-2">{service.name}</h3>
                  <p className="text-sm text-gray-300 mb-4">{service.description}</p>
                  <div className="space-y-2 mb-4">
                    {service.features.map((feature, i) => (
                      <div key={i} className="flex items-center gap-2 text-xs text-purple-300">
                        <Zap className="w-3 h-3" />
                        {feature}
                      </div>
                    ))}
                  </div>
                  <div className={`bg-gradient-to-r ${service.color} bg-clip-text text-transparent font-bold text-lg`}>
                    {service.count}
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Pricing Section */}
        <div className="py-12 border-t border-purple-500/30">
          <h2 className="text-3xl font-bold mb-8">Service Packages</h2>
          <div className="grid md:grid-cols-3 gap-6">
            {[
              {
                name: "Startup",
                price: "$999",
                videos: "5 videos",
                details: ["30-sec commercials", "Fast turnaround", "1 revision round"]
              },
              {
                name: "Professional",
                price: "$4,999",
                videos: "25 videos",
                details: ["Multi-format content", "Premium production", "Full portfolio access", "2 revision rounds"]
              },
              {
                name: "Enterprise",
                price: "Custom",
                videos: "Unlimited",
                details: ["Dedicated team", "Custom storytelling", "Weekly content", "Unlimited revisions"]
              }
            ].map((pkg, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: i * 0.1 }}
                className="relative"
              >
                <div className={`absolute -inset-0.5 bg-gradient-to-r ${i === 1 ? "from-pink-600 to-purple-600" : "from-gray-600 to-gray-700"} rounded-lg opacity-20 blur`} />
                <div className="relative bg-black/60 border border-white/10 rounded-lg p-6">
                  <h3 className="text-lg font-bold mb-2">{pkg.name}</h3>
                  <div className="text-3xl font-bold mb-1">{pkg.price}</div>
                  <div className="text-sm text-purple-300 mb-4">{pkg.videos}</div>
                  <ul className="space-y-2">
                    {pkg.details.map((detail, j) => (
                      <li key={j} className="text-sm text-gray-300 flex items-center gap-2">
                        <span className="text-purple-400">✓</span> {detail}
                      </li>
                    ))}
                  </ul>
                  <Button className="w-full mt-6 bg-gradient-to-r from-purple-600 to-pink-600 hover:opacity-90">
                    Get Started
                  </Button>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Features */}
        <div className="py-12 border-t border-purple-500/30">
          <h2 className="text-3xl font-bold mb-8">Why Choose Our Service</h2>
          <div className="grid md:grid-cols-2 gap-6">
            {[
              { title: "Lightning Fast", desc: "30-60 sec videos generated in minutes" },
              { title: "Cinematic Quality", desc: "Professional-grade production value" },
              { title: "Algorithm Optimized", desc: "Built for viral success on social platforms" },
              { title: "Unlimited Concepts", desc: "Infinite creative variations instantly" },
              { title: "Brand Consistency", desc: "Maintain visual identity across campaigns" },
              { title: "Cost Effective", desc: "Fraction of traditional production costs" }
            ].map((feature, i) => (
              <div key={i} className="flex gap-4">
                <Sparkles className="w-6 h-6 text-purple-400 flex-shrink-0 mt-1" />
                <div>
                  <h3 className="font-bold mb-1">{feature.title}</h3>
                  <p className="text-sm text-gray-400">{feature.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
