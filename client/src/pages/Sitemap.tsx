import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { ChevronLeft } from "lucide-react";
import { useLocation } from "wouter";

export default function Sitemap() {
  const [, setLocation] = useLocation();

  const categories = [
    {
      name: "Shopping",
      pages: [
        { label: "Home - Browse All Products", path: "/" },
        { label: "Black Friday Deals", path: "/black-friday" },
        { label: "Product Search", path: "/search/query" },
      ],
    },
    {
      name: "Learning & Guides",
      pages: [
        { label: "How-To Guides", path: "/how-to-guides" },
        { label: "Blog Posts", path: "/blog" },
      ],
    },
    {
      name: "Video Content Creation",
      pages: [
        { label: "Prompt Generator", path: "/prompt-generator" },
        { label: "Sora 2 Video Prompt Creator", path: "/prompt-generator" },
      ],
    },
    {
      name: "Account",
      pages: [
        { label: "Sign Up", path: "/signup" },
        { label: "Log In", path: "/login" },
        { label: "Admin Dashboard", path: "/admin/dashboard" },
      ],
    },
    {
      name: "Subscription & Payment",
      pages: [
        { label: "Pricing Plans", path: "/pricing" },
        { label: "Payment - Free Tier", path: "/payment/free" },
        { label: "Payment - Pro Tier", path: "/payment/pro" },
        { label: "Payment - Premium Tier", path: "/payment/premium" },
      ],
    },
    {
      name: "Featured Products",
      pages: [
        { label: "Product #1", path: "/product/1" },
        { label: "Product #2", path: "/product/2" },
        { label: "Product #3", path: "/product/3" },
        { label: "Product #4", path: "/product/4" },
        { label: "Product #5", path: "/product/5" },
        { label: "View All 32 Products →", path: "/" },
      ],
    },
  ];

  return (
    <div className="min-h-screen bg-black relative overflow-hidden">
      {/* Gradient Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-purple-900/20 via-black to-pink-900/20" />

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

      {/* Content */}
      <section className="relative py-16">
        <div className="container mx-auto px-4 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="max-w-4xl mx-auto"
          >
            {/* Title */}
            <div className="mb-12">
              <h1 className="text-5xl md:text-6xl font-bold font-[family-name:--font-display] mb-4 text-transparent bg-clip-text bg-gradient-to-r from-purple-400 via-pink-400 to-purple-600">
                Site Map
              </h1>
              <p className="text-xl text-zinc-300">
                Complete guide to all pages and sections of itsiLL.store
              </p>
            </div>

            {/* Sitemap Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
              {categories.map((category, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.1 }}
                  className="group"
                >
                  <div className="absolute -inset-0.5 bg-gradient-to-r from-purple-600 to-pink-600 rounded-lg opacity-20 group-hover:opacity-40 blur transition" />
                  <div className="relative bg-black/60 border border-white/10 rounded-lg p-6 hover:border-purple-600/50 transition">
                    <h2 className="text-xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-400 mb-4">
                      {category.name}
                    </h2>
                    <ul className="space-y-3">
                      {category.pages.map((page, pageIdx) => (
                        <li key={pageIdx}>
                          <button
                            onClick={() => setLocation(page.path)}
                            className="text-zinc-300 hover:text-purple-400 transition text-sm flex items-center gap-2 group/link"
                            data-testid={`link-sitemap-${page.path.replace(/\//g, '-')}`}
                          >
                            <span className="text-purple-600 group-hover/link:text-purple-400">→</span>
                            {page.label}
                          </button>
                        </li>
                      ))}
                    </ul>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* SEO Info Box */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="bg-gradient-to-r from-purple-900/20 to-pink-900/20 border border-purple-600/30 rounded-lg p-6 mb-8"
            >
              <h3 className="text-lg font-bold text-white mb-3">For Search Engines</h3>
              <p className="text-zinc-300 text-sm mb-3">
                This sitemap helps search engines like Google discover and index all pages on itsiLL.store. 
                An XML sitemap is also available at:
              </p>
              <code className="bg-black/50 border border-purple-600/30 rounded px-4 py-2 text-purple-300 text-sm break-all block">
                /sitemap.xml
              </code>
            </motion.div>

            {/* Features Description */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="bg-black/40 border border-white/10 rounded-lg p-6 space-y-4"
            >
              <h3 className="text-lg font-bold text-white">What's on itsiLL.store?</h3>
              <ul className="space-y-3 text-sm text-zinc-300">
                <li className="flex gap-3">
                  <span className="text-purple-400 font-bold flex-shrink-0">✓</span>
                  <span><strong>32+ Trending Products:</strong> Carefully curated Amazon products with affiliate links</span>
                </li>
                <li className="flex gap-3">
                  <span className="text-purple-400 font-bold flex-shrink-0">✓</span>
                  <span><strong>Haynes Manual-Style Guides:</strong> Step-by-step tutorials for building professional setups</span>
                </li>
                <li className="flex gap-3">
                  <span className="text-purple-400 font-bold flex-shrink-0">✓</span>
                  <span><strong>AI Video Prompt Generator:</strong> Create Sora 2 prompts for viral product videos</span>
                </li>
                <li className="flex gap-3">
                  <span className="text-purple-400 font-bold flex-shrink-0">✓</span>
                  <span><strong>Credit System:</strong> 50 free credits on signup, earn more for video generation</span>
                </li>
                <li className="flex gap-3">
                  <span className="text-purple-400 font-bold flex-shrink-0">✓</span>
                  <span><strong>Custom Affiliate Links:</strong> Input your Amazon Associates ID for personalized earnings</span>
                </li>
                <li className="flex gap-3">
                  <span className="text-purple-400 font-bold flex-shrink-0">✓</span>
                  <span><strong>Premium Features:</strong> Unlock unlimited prompts and advanced video generation</span>
                </li>
              </ul>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Footer CTA */}
      <section className="relative py-16">
        <div className="container mx-auto px-4 relative z-10 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl font-bold text-white mb-4">Ready to Explore?</h2>
            <p className="text-xl text-zinc-300 mb-8">Discover our curated collection of the illest products</p>
            <Button
              onClick={() => setLocation("/")}
              size="lg"
              className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-500 hover:to-pink-500 text-white font-bold px-8 py-4"
              data-testid="button-shop-all"
            >
              Shop All Products
            </Button>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
