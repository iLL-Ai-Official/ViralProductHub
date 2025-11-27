import { useState } from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { Spinner } from "@/components/ui/spinner";
import { Copy, Zap, Search, Globe } from "lucide-react";
import { useMutation, useQuery } from "@tanstack/react-query";
import { useLocation } from "wouter";
import promptBg from '@assets/generated_images/neon_graffiti_urban_background.png';
import { PRODUCTS } from "@/data/products";

interface GeneratedPrompt {
  id: string;
  productName: string;
  productSpecs: string;
  videoPrompt: string;
}

interface FoundProduct {
  name: string;
  specs: string;
}

interface User {
  id: string;
  username: string;
  email?: string;
  amazonAssociateId: string;
  subscriptionTier: string;
  credits: number;
  createdAt: string;
  isOwner?: string;
}

export default function PromptGenerator() {
  const [, setLocation] = useLocation();
  const [selectedPrompt, setSelectedPrompt] = useState<GeneratedPrompt | null>(null);
  const [copied, setCopied] = useState(false);
  const [searchInput, setSearchInput] = useState("");
  const [currentProductId, setCurrentProductId] = useState<number | undefined>(undefined);
  const [activeTab, setActiveTab] = useState<"catalog" | "amazon">("catalog");
  const [amazonSearchInput, setAmazonSearchInput] = useState("");
  const [foundProducts, setFoundProducts] = useState<FoundProduct[]>([]);
  const [selectedFoundProduct, setSelectedFoundProduct] = useState<FoundProduct | null>(null);
  const [user, setUser] = useState<User | null>(null);
  const [associateIdInput, setAssociateIdInput] = useState("");
  const [showAssociateIdForm, setShowAssociateIdForm] = useState(false);
  const [updatingAssociateId, setUpdatingAssociateId] = useState(false);

  const generateMutation = useMutation({
    mutationFn: async ({ productId, tone = "normal" }: { productId?: number; tone?: string }) => {
      const response = await fetch("/api/generate-prompt", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ productId, tone }),
      });
      const data = await response.json();
      if (!data.success) throw new Error(data.error);
      return data;
    },
    onSuccess: (data) => {
      setSelectedPrompt(data.data);
      if (user) {
        setUser({ ...user, credits: data.credits });
      }
    },
  });

  const dynamicSearchMutation = useMutation({
    mutationFn: async ({ search, tone = "normal" }: { search: string; tone?: string }) => {
      const response = await fetch("/api/generate-prompt-dynamic", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ search, tone }),
      });
      const data = await response.json();
      if (!data.success) throw new Error(data.error);
      return data;
    },
    onSuccess: (data) => {
      setFoundProducts(data.data.allProducts || []);
      if (data.data.allProducts && data.data.allProducts.length > 0) {
        setSelectedFoundProduct(data.data.allProducts[0]);
        setSelectedPrompt({
          id: data.data.id,
          productName: data.data.productName,
          productSpecs: data.data.productSpecs,
          videoPrompt: data.data.videoPrompt,
        });
      }
      if (user) {
        setUser({ ...user, credits: data.credits });
      }
    },
  });

  const updateAssociateIdMutation = useMutation({
    mutationFn: async (newAssociateId: string) => {
      const response = await fetch("/api/auth/update-associate-id", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ amazonAssociateId: newAssociateId }),
        credentials: "include",
      });
      const data = await response.json();
      if (!data.success) throw new Error("Failed to update");
      return data;
    },
    onSuccess: () => {
      if (user) {
        setUser({ ...user, amazonAssociateId: associateIdInput });
      }
      setAssociateIdInput("");
      setShowAssociateIdForm(false);
    },
  });


  // Fetch user data
  const { data: userData } = useQuery({
    queryKey: ["user"],
    queryFn: async () => {
      const response = await fetch("/api/auth/me", {
        credentials: "include",
      });
      const data = await response.json();
      return data;
    },
    retry: false,
  });

  useQuery({
    queryKey: ["user"],
    enabled: !!userData,
    queryFn: async () => {
      if (userData) {
        setUser(userData);
      }
      return userData;
    },
  });

  // Fetch products from API (includes discovered products from Amazon)
  const { data: productsData } = useQuery({
    queryKey: ["products"],
    queryFn: async () => {
      const response = await fetch("/api/products");
      const data = await response.json();
      return data.data;
    },
    staleTime: 60000, // Revalidate every minute to get newly discovered products
  });
  
  const products = productsData || PRODUCTS;

  const { data: promptHistory } = useQuery({
    queryKey: ["prompts"],
    queryFn: async () => {
      const response = await fetch("/api/prompts?limit=10");
      const data = await response.json();
      return data.data;
    },
  });

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (!searchInput.trim()) return;
    
    const productId = parseInt(searchInput);
    if (!isNaN(productId)) {
      setCurrentProductId(productId);
      generateMutation.mutate({ productId });
    } else {
      const foundProduct = products?.find((p: any) => 
        (p.title || p.name)?.toLowerCase().includes(searchInput.toLowerCase())
      );
      if (foundProduct) {
        setCurrentProductId(foundProduct.id);
        generateMutation.mutate({ productId: foundProduct.id });
        setSearchInput("");
      }
    }
  };

  const regenerateWithTone = (tone: "craziness" | "virality" | "humor" | "satisfying" | "pov" | "transformation" | "unboxing" | "problem-solution") => {
    if (activeTab === "amazon" && selectedFoundProduct) {
      dynamicSearchMutation.mutate({ search: amazonSearchInput, tone });
    } else {
      generateMutation.mutate({ productId: currentProductId, tone });
    }
  };

  const handleAmazonSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (!amazonSearchInput.trim()) return;
    dynamicSearchMutation.mutate({ search: amazonSearchInput });
  };

  const filteredProducts = products?.filter((p: any) =>
    searchInput.trim() === "" 
      ? false 
      : (p.title || p.name)?.toLowerCase().includes(searchInput.toLowerCase()) ||
        p.id.toString().includes(searchInput)
  ) || [];

  return (
    <div className="min-h-screen bg-background text-foreground pb-10 relative overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <img 
          src={promptBg} 
          alt="Background" 
          className="w-full h-full object-cover opacity-40"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/70 to-background" />
      </div>

      {/* Hero Section */}
      <section className="relative h-[70vh] flex items-center justify-center overflow-hidden">
        <div className="container mx-auto px-4 text-center max-w-4xl mx-auto relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <Badge className="mb-6 bg-gradient-to-r from-purple-600/30 to-pink-600/30 hover:from-purple-600/50 hover:to-pink-600/50 text-white px-4 py-2 backdrop-blur-sm border border-purple-500/50 rounded-full text-sm uppercase tracking-widest font-bold">
              🎬 AI-Powered Video Prompt Generator
            </Badge>
            <h1 className="text-5xl md:text-7xl font-bold font-[family-name:--font-display] mb-6 leading-none tracking-tighter text-transparent bg-clip-text bg-gradient-to-r from-white via-white to-zinc-500">
              Create <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 via-pink-400 to-purple-400">Sora 2</span> Video Prompts
            </h1>
            <p className="text-xl md:text-2xl text-zinc-300 mb-10 max-w-2xl mx-auto leading-relaxed">
              Generate viral video prompts in seconds. Choose from 32+ real products or search Amazon. 100% authentic, zero hallucinations.
            </p>
          </motion.div>
        </div>
      </section>

      <div className="container mx-auto px-4 max-w-6xl relative z-10 pt-8">
        {/* Header with Credits and Associate ID */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-12"
        >
          <div className="flex items-center justify-between mb-6 gap-4 flex-wrap">
            <div>
              <h2 className="text-3xl font-bold font-[family-name:--font-display] mb-2">
                Start Generating
              </h2>
              <p className="text-lg text-zinc-400">
                Choose from our curated catalog or search any Amazon product
              </p>
            </div>
            
            {/* User Info & Credits */}
            {user && (
              <div className="glass-card rounded-xl p-4 w-full sm:w-auto">
                <div className="space-y-3">
                  {/* Credits Display */}
                  <div className="flex items-center gap-3 justify-between">
                    <div>
                      <p className="text-xs text-zinc-400 uppercase tracking-wide">Available Credits</p>
                      <p className="text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-400">{user.credits}</p>
                    </div>
                    <div className="text-4xl">💳</div>
                  </div>
                  
                  {/* Associate ID Display */}
                  <div className="border-t border-white/10 pt-3">
                    <p className="text-xs text-zinc-400 uppercase tracking-wide mb-1">Amazon Associate ID</p>
                    {!showAssociateIdForm ? (
                      <div className="flex items-center gap-2 justify-between">
                        <code className="text-sm text-zinc-300 bg-black/40 px-2 py-1 rounded truncate">{user.amazonAssociateId}</code>
                        <Button
                          size="sm"
                          variant="ghost"
                          onClick={() => {
                            setAssociateIdInput(user.amazonAssociateId);
                            setShowAssociateIdForm(true);
                          }}
                          className="text-xs text-primary hover:text-pink-400"
                          data-testid="button-edit-associate-id"
                        >
                          Edit
                        </Button>
                      </div>
                    ) : (
                      <form onSubmit={(e) => {
                        e.preventDefault();
                        if (associateIdInput.trim()) {
                          updateAssociateIdMutation.mutate(associateIdInput);
                        }
                      }} className="space-y-2">
                        <input
                          type="text"
                          value={associateIdInput}
                          onChange={(e) => setAssociateIdInput(e.target.value)}
                          placeholder="Enter your Associate ID..."
                          className="w-full bg-white/5 border border-white/20 rounded px-2 py-1 text-sm text-white placeholder:text-zinc-500 focus:outline-none focus:ring-2 focus:ring-primary/50"
                          data-testid="input-associate-id"
                        />
                        <div className="flex gap-2">
                          <Button
                            type="submit"
                            size="sm"
                            disabled={updateAssociateIdMutation.isPending}
                            className="flex-1 h-7 text-xs bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-500 hover:to-pink-500"
                            data-testid="button-save-associate-id"
                          >
                            {updateAssociateIdMutation.isPending ? "Saving..." : "Save"}
                          </Button>
                          <Button
                            type="button"
                            size="sm"
                            variant="ghost"
                            onClick={() => setShowAssociateIdForm(false)}
                            className="flex-1 h-7 text-xs"
                            data-testid="button-cancel-associate-id"
                          >
                            Cancel
                          </Button>
                        </div>
                      </form>
                    )}
                  </div>
                </div>
              </div>
            )}
          </div>
        </motion.div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Main Generator */}
          <div className="lg:col-span-2 space-y-6">
            {/* Tabs */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="flex gap-2"
            >
              <Button
                onClick={() => setActiveTab("catalog")}
                className={`flex-1 ${activeTab === "catalog" ? "bg-primary hover:bg-primary/90" : "bg-white/10 hover:bg-white/20"}`}
                data-testid="tab-catalog"
              >
                <Zap className="w-4 h-4 mr-2" />
                Catalog
              </Button>
              <Button
                onClick={() => setActiveTab("amazon")}
                className={`flex-1 ${activeTab === "amazon" ? "bg-primary hover:bg-primary/90" : "bg-white/10 hover:bg-white/20"}`}
                data-testid="tab-amazon"
              >
                <Globe className="w-4 h-4 mr-2" />
                Search Amazon
              </Button>
            </motion.div>

            {/* Product Selector */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="glass-card rounded-xl p-6 space-y-4"
            >
              {activeTab === "catalog" && (
                <>
                  <div className="mb-4">
                    <h2 className="text-2xl font-bold">Browse Products</h2>
                    <p className="text-sm text-zinc-400 mt-2">Select from our curated catalog of 89 products to generate viral video prompts</p>
                  </div>

                  {/* Search Input */}
                  <form onSubmit={handleSearch} className="relative">
                    <div className="flex gap-2">
                      <div className="flex-1 relative">
                        <input
                          type="text"
                          placeholder="Search product name or enter ID..."
                          value={searchInput}
                          onChange={(e) => setSearchInput(e.target.value)}
                          className="w-full bg-white/5 border border-white/20 rounded-lg px-4 py-3 text-white placeholder:text-zinc-500 focus:outline-none focus:ring-2 focus:ring-primary/50"
                          data-testid="input-product-search"
                        />
                        {filteredProducts.length > 0 && (
                          <div className="absolute top-full left-0 right-0 mt-2 bg-black border border-white/20 rounded-lg overflow-hidden z-10 max-h-48 overflow-y-auto">
                            {filteredProducts.slice(0, 8).map((product: any) => (
                              <button
                                key={product.id}
                                type="button"
                                onClick={() => {
                                  setCurrentProductId(product.id);
                                  generateMutation.mutate({ productId: product.id });
                                  setSearchInput("");
                                }}
                                className="w-full text-left px-4 py-2 text-white hover:bg-white/10 border-b border-white/5 last:border-b-0 text-sm transition-colors"
                              >
                                <span className="font-semibold">{product.title || product.name}</span>
                                <span className="text-xs text-zinc-500 ml-2">#{product.id}</span>
                              </button>
                            ))}
                          </div>
                        )}
                      </div>
                      <Button
                        type="submit"
                        className="bg-primary hover:bg-primary/90 text-white"
                        disabled={generateMutation.isPending || !searchInput.trim()}
                        data-testid="button-search"
                      >
                        <Search className="w-4 h-4" />
                      </Button>
                    </div>
                  </form>

                  {/* Quick Select Buttons */}
                  <div className="space-y-2">
                    <p className="text-sm text-zinc-400">Or choose from popular products:</p>
                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                      <Button
                        onClick={() => {
                          setCurrentProductId(undefined);
                          generateMutation.mutate({ productId: undefined });
                        }}
                        className="bg-primary hover:bg-primary/90 text-white"
                        disabled={generateMutation.isPending}
                        data-testid="button-random"
                      >
                        {generateMutation.isPending ? (
                          <>
                            <Spinner className="w-4 h-4 mr-2" />
                            Generating...
                          </>
                        ) : (
                          <>
                            <Zap className="w-4 h-4 mr-2" />
                            Random
                          </>
                        )}
                      </Button>
                      {products?.slice(0, 5).map((product: any) => (
                        <Button
                          key={product.id}
                          onClick={() => {
                            setCurrentProductId(product.id);
                            generateMutation.mutate({ productId: product.id });
                          }}
                          variant="outline"
                          className="text-sm border-white/20 hover:bg-white/10"
                          disabled={generateMutation.isPending}
                          data-testid={`button-product-${product.id}`}
                        >
                          {(product.title || product.name).split(" ")[0]}
                        </Button>
                      ))}
                    </div>
                  </div>
                </>
              )}

              {activeTab === "amazon" && (
                <>
                  <div className="mb-4">
                    <h2 className="text-2xl font-bold">Search Amazon Products</h2>
                    <p className="text-sm text-zinc-400 mt-2">Search for ANY product on Amazon and generate video prompts</p>
                  </div>

                  {/* Amazon Search Input */}
                  <form onSubmit={handleAmazonSearch} className="relative">
                    <div className="flex gap-2">
                      <input
                        type="text"
                        placeholder="Search for products (e.g., wireless headphones, smartwatch)..."
                        value={amazonSearchInput}
                        onChange={(e) => setAmazonSearchInput(e.target.value)}
                        className="flex-1 bg-white/5 border border-white/20 rounded-lg px-4 py-3 text-white placeholder:text-zinc-500 focus:outline-none focus:ring-2 focus:ring-primary/50"
                        data-testid="input-amazon-search"
                      />
                      <Button
                        type="submit"
                        className="bg-primary hover:bg-primary/90 text-white"
                        disabled={dynamicSearchMutation.isPending || !amazonSearchInput.trim() || !user || user.credits < 1}
                        data-testid="button-amazon-search"
                      >
                        {dynamicSearchMutation.isPending ? (
                          <Spinner className="w-4 h-4" />
                        ) : (
                          <Search className="w-4 h-4" />
                        )}
                      </Button>
                    </div>
                  </form>

                  {/* Found Products List */}
                  {foundProducts.length > 0 && (
                    <div className="space-y-2">
                      <p className="text-sm text-zinc-400">Found {foundProducts.length} products:</p>
                      <div className="space-y-2 max-h-48 overflow-y-auto">
                        {foundProducts.map((product, idx) => (
                          <button
                            key={idx}
                            onClick={() => setSelectedFoundProduct(product)}
                            className={`w-full text-left p-3 rounded-lg border transition-colors ${
                              selectedFoundProduct?.name === product.name
                                ? "border-primary bg-primary/10"
                                : "border-white/10 bg-black/40 hover:bg-white/5"
                            }`}
                            data-testid={`button-product-option-${idx}`}
                          >
                            <p className="font-semibold text-white">{product.name}</p>
                            <p className="text-xs text-zinc-400 mt-1">{product.specs}</p>
                          </button>
                        ))}
                      </div>
                    </div>
                  )}

                  {dynamicSearchMutation.isError && (
                    <div className="p-4 bg-red-900/20 border border-red-600/30 rounded-lg">
                      <p className="text-red-400 text-sm">
                        No products found. Try a different search term.
                      </p>
                    </div>
                  )}

                  {user && user.credits < 1 && (
                    <div className="p-4 bg-amber-900/20 border border-amber-600/30 rounded-lg">
                      <p className="text-amber-400 text-sm font-semibold mb-1">Insufficient Credits</p>
                      <p className="text-amber-300 text-xs">
                        You need at least 1 credit to generate prompts. Each generation costs 1 credit.
                      </p>
                    </div>
                  )}
                </>
              )}

            </motion.div>

            {/* Generated Prompt Display */}
            {selectedPrompt && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="glass-card rounded-xl p-6 space-y-4"
              >
                <div className="space-y-4">
                  {/* Product Name */}
                  <div className="border-b border-white/10 pb-4">
                    <p className="text-sm text-zinc-400 mb-1">PRODUCT</p>
                    <h3 className="text-2xl font-bold text-primary">
                      {selectedPrompt.productName}
                    </h3>
                  </div>

                  {/* Product Specs */}
                  <div className="bg-black/40 rounded-lg p-4">
                    <p className="text-sm text-zinc-400 mb-2">FULL SPECS</p>
                    <p className="text-white leading-relaxed">
                      {selectedPrompt.productSpecs}
                    </p>
                  </div>

                  {/* Video Prompt */}
                  <div className="bg-black/40 rounded-lg p-4 space-y-3">
                    <p className="text-sm text-zinc-400 mb-2">SORA 2 VIDEO PROMPT</p>
                    <p className="text-white leading-relaxed">
                      {selectedPrompt.videoPrompt}
                    </p>

                    {/* AI Disclosure */}
                    <div className="text-xs text-zinc-500 pt-3 border-t border-white/10 italic">
                      ⚠️ Disclaimer: This video contains AI-generated content created using Sora 2
                    </div>
                  </div>

                  {/* Prompt Styles */}
                  <div className="space-y-2">
                    <p className="text-sm text-zinc-400">Try different video styles:</p>
                    <div className="grid grid-cols-3 gap-2">
                      <Button
                        onClick={() => regenerateWithTone("satisfying")}
                        className="bg-blue-900/30 hover:bg-blue-900/50 border border-blue-500/30 text-blue-300 text-sm"
                        disabled={generateMutation.isPending}
                        data-testid="button-style-satisfying"
                      >
                        ✨ Satisfying
                      </Button>
                      <Button
                        onClick={() => regenerateWithTone("pov")}
                        className="bg-purple-900/30 hover:bg-purple-900/50 border border-purple-500/30 text-purple-300 text-sm"
                        disabled={generateMutation.isPending}
                        data-testid="button-style-pov"
                      >
                        👁️ POV
                      </Button>
                      <Button
                        onClick={() => regenerateWithTone("transformation")}
                        className="bg-cyan-900/30 hover:bg-cyan-900/50 border border-cyan-500/30 text-cyan-300 text-sm"
                        disabled={generateMutation.isPending}
                        data-testid="button-style-transformation"
                      >
                        🔄 Transform
                      </Button>
                      <Button
                        onClick={() => regenerateWithTone("unboxing")}
                        className="bg-amber-900/30 hover:bg-amber-900/50 border border-amber-500/30 text-amber-300 text-sm"
                        disabled={generateMutation.isPending}
                        data-testid="button-style-unboxing"
                      >
                        📦 Unboxing
                      </Button>
                      <Button
                        onClick={() => regenerateWithTone("problem-solution")}
                        className="bg-green-900/30 hover:bg-green-900/50 border border-green-500/30 text-green-300 text-sm"
                        disabled={generateMutation.isPending}
                        data-testid="button-style-problem-solution"
                      >
                        💡 Problem→Solution
                      </Button>
                      <Button
                        onClick={() => regenerateWithTone("craziness")}
                        className="bg-orange-900/30 hover:bg-orange-900/50 border border-orange-500/30 text-orange-300 text-sm"
                        disabled={generateMutation.isPending}
                        data-testid="button-tone-craziness"
                      >
                        🎢 Craziness
                      </Button>
                    </div>
                    <p className="text-xs text-zinc-500 mt-2">Or keep the energy high:</p>
                    <div className="grid grid-cols-2 gap-2">
                      <Button
                        onClick={() => regenerateWithTone("virality")}
                        className="bg-rose-900/30 hover:bg-rose-900/50 border border-rose-500/30 text-rose-300 text-sm"
                        disabled={generateMutation.isPending}
                        data-testid="button-tone-virality"
                      >
                        🚀 Virality
                      </Button>
                      <Button
                        onClick={() => regenerateWithTone("humor")}
                        className="bg-yellow-900/30 hover:bg-yellow-900/50 border border-yellow-500/30 text-yellow-300 text-sm"
                        disabled={generateMutation.isPending}
                        data-testid="button-tone-humor"
                      >
                        😂 Humor
                      </Button>
                    </div>
                  </div>

                  {/* Copy Button */}
                  <Button
                    onClick={() => copyToClipboard(selectedPrompt.videoPrompt)}
                    className="w-full bg-white/10 hover:bg-white/20 border border-white/20"
                    data-testid="button-copy-prompt"
                  >
                    <Copy className="w-4 h-4 mr-2" />
                    {copied ? "Copied!" : "Copy Prompt"}
                  </Button>
                </div>
              </motion.div>
            )}
          </div>

          {/* Sidebar - History */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="glass-card rounded-xl p-6 h-fit"
          >
            <h2 className="text-xl font-bold mb-4">Recent Prompts</h2>
            <div className="space-y-3 max-h-96 overflow-y-auto">
              {promptHistory?.map((prompt: any) => (
                <motion.button
                  key={prompt.id}
                  onClick={() => setSelectedPrompt(prompt)}
                  whileHover={{ x: 4 }}
                  className="w-full text-left p-3 rounded-lg bg-white/5 hover:bg-white/10 transition-colors"
                >
                  <p className="font-semibold text-sm text-white truncate">
                    {prompt.productName}
                  </p>
                  <p className="text-xs text-zinc-500 truncate">
                    {prompt.videoPrompt.substring(0, 50)}...
                  </p>
                </motion.button>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
