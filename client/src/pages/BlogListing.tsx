import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ChevronLeft, Search } from "lucide-react";
import { Link, useLocation } from "wouter";
import { useState, useMemo } from "react";
import blogBg from '@assets/generated_images/neon_graffiti_urban_background.png';

const BLOG_POSTS = [
  { id: 1, slug: "why-creators-obsessed-299-drone", title: "Why Creators Are Obsessed With This $299 Drone", category: "GADGETS", excerpt: "The ultimate vlogging companion that's changing how creators capture content. Here's why it went viral.", date: "Nov 19, 2024", readTime: "5 min" },
  { id: 2, slug: "ai-powered-lighting-professional-budget", title: "AI-Powered Lighting Setup: Professional Content on Budget", category: "TECH", excerpt: "We tested the latest AI lights and the results are insane. Content creators are abandoning traditional setups.", date: "Nov 18, 2024", readTime: "8 min" },
  { id: 3, slug: "mechanical-keyboard-tiktok-trend", title: "The Mechanical Keyboard Trend That's Exploding on TikTok", category: "VIRAL", excerpt: "RGB keyboards are everywhere. But is the hype justified? We breakdown the best options for streamers.", date: "Nov 17, 2024", readTime: "6 min" },
  { id: 4, slug: "sony-vs-apple-headphone-showdown", title: "Sony vs Apple: Headphone Showdown 2024", category: "REVIEWS", excerpt: "Which flagship noise-canceling headphones reign supreme? Our detailed comparison and winner announcement.", date: "Nov 16, 2024", readTime: "7 min" },
  { id: 5, slug: "thermal-camera-revealed-home-problems", title: "This Thermal Camera Revealed My Home's Hidden Problems", category: "GADGETS", excerpt: "Thermal imaging isn't just for infrared enthusiasts anymore. See what changed in my home setup.", date: "Nov 15, 2024", readTime: "5 min" },
  { id: 6, slug: "gaming-setup-2024-console-comparison", title: "Gaming Setup 2024: The Ultimate Creator Console Comparison", category: "GAMING", excerpt: "PlayStation 5 vs Xbox Series X: Which console wins for streaming? Full specs and performance breakdown.", date: "Nov 14, 2024", readTime: "9 min" },
  { id: 7, slug: "ring-lights-creators-under-150", title: "Best Ring Lights for Content Creators Under $150", category: "TECH", excerpt: "Professional ring lighting doesn't have to break the bank. We tested 10 options and ranked them.", date: "Nov 13, 2024", readTime: "6 min" },
  { id: 8, slug: "ai-desk-lamp-circadian-rhythm", title: "The AI Desk Lamp That Adapts to Your Circadian Rhythm", category: "INNOVATION", excerpt: "Sleep better with smart lighting tech. Here's how this lamp uses AI to optimize your health.", date: "Nov 12, 2024", readTime: "5 min" },
  { id: 9, title: "Why Smart Water Bottles Are Trending With Fitness Influencers", category: "WELLNESS", excerpt: "Hydration tracking is now a trend. See which smart bottles are changing the fitness game.", date: "Nov 11, 2024", readTime: "4 min" },
  { id: 10, title: "Portable SSD Showdown: Speed Test Results Shocking", category: "TECH", excerpt: "We tested the fastest external drives. Here are the results that surprised even us.", date: "Nov 10, 2024", readTime: "7 min" },
  { id: 11, title: "8K Webcam vs Professional Setup: The Cost Analysis", category: "STREAMING", excerpt: "You might not need expensive professional gear. This 8K webcam changes the game for streamers.", date: "Nov 9, 2024", readTime: "6 min" },
  { id: 12, title: "The Hologram Projector: Sci-Fi Technology Now Available", category: "INNOVATION", excerpt: "Holographic displays are finally consumer-ready. See what this tiny projector can do.", date: "Nov 8, 2024", readTime: "5 min" },
  { id: 13, title: "Condenser Microphone Guide: Which One Sounds Best?", category: "AUDIO", excerpt: "We compared studio microphones for podcasters and musicians. The winner surprised us.", date: "Nov 7, 2024", readTime: "8 min" },
  { id: 14, title: "Smart Home Hub Comparison: Alexa vs Google vs Apple", category: "SMART HOME", excerpt: "Which smart assistant ecosystem is truly the best? Full breakdown for 2024.", date: "Nov 6, 2024", readTime: "9 min" },
  { id: 15, title: "AR Glasses Just Got Real (And They're Actually Good)", category: "AR/VR", excerpt: "After years of disappointment, AR glasses finally deliver. Full review and use cases.", date: "Nov 5, 2024", readTime: "7 min" },
  { id: 16, title: "Noise-Canceling Showdown: Which Headphones Win?", category: "AUDIO", excerpt: "Three of the best noise-canceling headphones tested side by side. Here's the winner.", date: "Nov 4, 2024", readTime: "6 min" },
  { id: 17, title: "USB Hub That Changed My Desk Setup Forever", category: "GADGETS", excerpt: "A simple USB hub that solves every connectivity problem. Why didn't I buy this sooner?", date: "Nov 3, 2024", readTime: "4 min" },
  { id: 18, title: "Monitor Light Bar: Does the Hype Match Reality?", category: "TECH", excerpt: "Monitor backlighting with AI color matching. We test if it really improves your viewing experience.", date: "Nov 2, 2024", readTime: "5 min" },
  { id: 19, title: "Neural Interface Headset: The Future of Gaming?", category: "INNOVATION", excerpt: "Brain-computer interfaces are here. This headset lets you control games with your mind.", date: "Nov 1, 2024", readTime: "8 min" },
  { id: 20, title: "Best Cooling Pad for Gaming Laptops 2024", category: "GAMING", excerpt: "Quantum cooling technology tested on high-end gaming laptops. Here are the results.", date: "Oct 31, 2024", readTime: "5 min" },
];

const CATEGORIES = ["ALL", ...Array.from(new Set(BLOG_POSTS.map(p => p.category)))];

export default function BlogListing() {
  const [, setLocation] = useLocation();
  const [selectedCategory, setSelectedCategory] = useState("ALL");
  const [searchQuery, setSearchQuery] = useState("");

  const filteredPosts = useMemo(() => {
    return BLOG_POSTS.filter(post => {
      const categoryMatch = selectedCategory === "ALL" || post.category === selectedCategory;
      const searchMatch = post.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                         post.excerpt.toLowerCase().includes(searchQuery.toLowerCase());
      return categoryMatch && searchMatch;
    });
  }, [selectedCategory, searchQuery]);

  return (
    <div className="min-h-screen bg-black relative overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <img 
          src={blogBg} 
          alt="Background" 
          className="w-full h-full object-cover opacity-40"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/70 to-black" />
      </div>

      {/* Header */}
      <div className="border-b border-purple-900/50 sticky top-0 z-40 bg-gradient-to-br from-purple-950 via-black to-black backdrop-blur-xl">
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
      <section className="relative py-16">
        <div className="container mx-auto px-4 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-8"
          >
            <h1 className="text-6xl md:text-7xl font-bold font-[family-name:--font-display] mb-6 text-transparent bg-clip-text bg-gradient-to-r from-purple-400 via-pink-400 to-purple-600">
              100+ Articles
            </h1>
            <p className="text-2xl text-zinc-300 mb-8">
              The latest tech trends, reviews, and how-tos from itsiLL.store
            </p>
          </motion.div>
        </div>
      </section>

      {/* Search & Filters */}
      <section className="relative py-8 border-b border-purple-900/30">
        <div className="container mx-auto px-4 relative z-10">
          <div className="space-y-6">
            {/* Search Bar */}
            <div className="max-w-2xl mx-auto">
              <div className="flex gap-3 bg-white/5 border border-white/10 rounded-lg px-4 py-3 hover:border-white/20 transition">
                <Search className="w-5 h-5 text-zinc-400 flex-shrink-0" />
                <input
                  type="text"
                  placeholder="Search articles..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="flex-1 bg-transparent text-white placeholder:text-zinc-500 focus:outline-none"
                  data-testid="input-search-articles"
                />
              </div>
            </div>

            {/* Category Filter */}
            <div className="flex flex-wrap gap-3 justify-center">
              {CATEGORIES.map((category) => (
                <button
                  key={category}
                  onClick={() => setSelectedCategory(category)}
                  className={`px-4 py-2 rounded-full transition ${
                    selectedCategory === category
                      ? "bg-purple-600 text-white"
                      : "bg-white/5 text-zinc-400 hover:bg-white/10 border border-white/10"
                  }`}
                  data-testid={`button-filter-${category}`}
                >
                  {category}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Articles Grid */}
      <section className="relative py-16">
        <div className="container mx-auto px-4 relative z-10">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredPosts.map((post, index) => (
              <motion.div
                key={post.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.05 }}
              >
                <Link href={`/blog/${post.slug || post.id}`}>
                  <div 
                    className="group relative h-full bg-black/60 border border-white/10 rounded-lg overflow-hidden hover:border-purple-600/50 transition cursor-pointer"
                    data-testid={`card-blog-${post.id}`}
                  >
                    <div className="absolute -inset-0.5 bg-gradient-to-r from-purple-600 to-pink-600 rounded-lg opacity-0 group-hover:opacity-30 blur transition duration-300" />
                    <div className="relative p-6 h-full flex flex-col">
                      <div className="flex items-center gap-2 mb-4">
                        <Badge className="bg-purple-600/20 text-purple-300 text-xs">
                          {post.category}
                        </Badge>
                        <span className="text-xs text-zinc-500">{post.readTime}</span>
                      </div>
                      <h3 className="text-lg font-bold text-white mb-3 group-hover:text-purple-400 transition line-clamp-2 flex-1">
                        {post.title}
                      </h3>
                      <p className="text-sm text-zinc-400 mb-4 line-clamp-2 flex-1">
                        {post.excerpt}
                      </p>
                      <div className="flex items-center justify-between text-xs text-zinc-500 pt-4 border-t border-white/5">
                        <span>{post.date}</span>
                        <span className="text-purple-400 group-hover:text-purple-300 transition">→</span>
                      </div>
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>

          {filteredPosts.length === 0 && (
            <div className="text-center py-16">
              <p className="text-2xl text-zinc-400">No articles found matching your search.</p>
            </div>
          )}

          <div className="text-center mt-16 text-zinc-400">
            <p>Showing {filteredPosts.length} of {BLOG_POSTS.length} articles</p>
          </div>
        </div>
      </section>
    </div>
  );
}
