import { useEffect, useState } from "react";
import { useLocation } from "wouter";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { LogOut, Settings, DollarSign, BarChart3, Link2, Plus, Trash2, Edit2, Zap, Film, Sparkles } from "lucide-react";

interface User {
  id: string;
  username: string;
  email: string;
  amazonAssociateId: string;
  subscriptionTier: string;
  createdAt: string;
  credits?: number | string;
}

interface Product {
  id: string;
  productId: string;
  name: string;
  specs: string;
  amazonLink: string;
}

const validateAmazonUrl = (url: string) => {
  try {
    const parsedUrl = new URL(url);
    const domain = parsedUrl.hostname;
    
    if (!domain || !domain.includes("amazon")) {
      return false;
    }
    
    const path = parsedUrl.pathname;
    if (!path.match(/\/(dp|product|gp|asin|B\d{9})/i)) {
      return false;
    }
    
    return true;
  } catch {
    return false;
  }
};

export default function AdminDashboard() {
  const [, setLocation] = useLocation();
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const [associateId, setAssociateId] = useState("");
  const [showIdForm, setShowIdForm] = useState(false);
  const [products, setProducts] = useState<Product[]>([]);
  const [showAddProduct, setShowAddProduct] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [formData, setFormData] = useState({ productId: "", name: "", specs: "", amazonLink: "" });
  const [formError, setFormError] = useState<string>("");
  const [generatingBulk, setGeneratingBulk] = useState(false);
  const [bulkProgress, setBulkProgress] = useState(0);
  const [bulkMessage, setBulkMessage] = useState("");

  useEffect(() => {
    const fetchUser = async () => {
      try {
        const res = await fetch("/api/auth/me", {
          credentials: "include",
        });
        if (!res.ok) {
          setLocation("/login");
          return;
        }
        const data = await res.json();
        setUser(data);
        setAssociateId(data.amazonAssociateId || "m3ntallyil0d1-20");
      } catch (err) {
        setLocation("/login");
      } finally {
        setLoading(false);
      }
    };
    fetchUser();
  }, [setLocation]);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const res = await fetch("/api/products");
        const data = await res.json();
        if (data.success) {
          setProducts(data.data);
        }
      } catch (err) {
        console.error("Error fetching products:", err);
      }
    };
    if (user) fetchProducts();
  }, [user]);

  const handleUpdateAssociateId = async () => {
    try {
      const res = await fetch("/api/auth/update-associate-id", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ amazonAssociateId: associateId }),
        credentials: "include",
      });

      if (res.ok) {
        setUser(prev => prev ? { ...prev, amazonAssociateId: associateId } : null);
        setShowIdForm(false);
      }
    } catch (err) {
      console.error(err);
    }
  };

  const handleLogout = async () => {
    await fetch("/api/auth/logout", { 
      method: "POST",
      credentials: "include",
    });
    setLocation("/");
  };

  const handleAddProduct = async () => {
    setFormError("");
    
    if (!formData.productId || !formData.name || !formData.specs || !formData.amazonLink) {
      setFormError("All fields required");
      return;
    }

    if (!validateAmazonUrl(formData.amazonLink)) {
      setFormError("Invalid Amazon URL. Must be a valid Amazon product link (e.g., https://www.amazon.com/dp/B0123456789)");
      return;
    }

    try {
      const res = await fetch("/api/products", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      if (res.ok) {
        const result = await res.json();
        setProducts([result.data, ...products]);
        setFormData({ productId: "", name: "", specs: "", amazonLink: "" });
        setShowAddProduct(false);
      } else {
        const error = await res.json();
        setFormError(error.message || "Failed to create product");
      }
    } catch (err) {
      console.error("Error adding product:", err);
      setFormError("Failed to create product. Please try again.");
    }
  };

  const handleUpdateProduct = async () => {
    setFormError("");
    
    if (!editingProduct || !formData.productId || !formData.name || !formData.specs || !formData.amazonLink) {
      setFormError("All fields required");
      return;
    }

    if (!validateAmazonUrl(formData.amazonLink)) {
      setFormError("Invalid Amazon URL. Must be a valid Amazon product link (e.g., https://www.amazon.com/dp/B0123456789)");
      return;
    }

    try {
      const res = await fetch(`/api/products/${editingProduct.id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      if (res.ok) {
        const result = await res.json();
        setProducts(products.map(p => p.id === editingProduct.id ? result.data : p));
        setEditingProduct(null);
        setFormData({ productId: "", name: "", specs: "", amazonLink: "" });
      } else {
        const error = await res.json();
        setFormError(error.message || "Failed to update product");
      }
    } catch (err) {
      console.error("Error updating product:", err);
      setFormError("Failed to update product. Please try again.");
    }
  };

  const handleDeleteProduct = async (id: string) => {
    if (!confirm("Delete this product?")) return;

    try {
      const res = await fetch(`/api/products/${id}`, { method: "DELETE" });
      if (res.ok) {
        setProducts(products.filter(p => p.id !== id));
      }
    } catch (err) {
      console.error("Error deleting product:", err);
    }
  };

  const startEdit = (product: Product) => {
    setEditingProduct(product);
    setFormData({
      productId: product.productId,
      name: product.name,
      specs: product.specs,
      amazonLink: product.amazonLink,
    });
    setShowAddProduct(false);
  };

  const handleBulkGenerateVideos = async () => {
    if (!confirm("Generate video prompts for ALL 89 products? This will use many credits.")) return;

    setGeneratingBulk(true);
    setBulkProgress(0);
    setBulkMessage("Starting bulk generation...");

    try {
      const res = await fetch("/api/bulk-generate-videos", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
      });

      const data = await res.json();
      
      if (data.success) {
        setBulkProgress(100);
        setBulkMessage(`✅ Generated ${data.data.generatedCount} videos! Used ${data.data.creditsUsed} credits. ${data.data.creditsRemaining} credits remaining.`);
        // Update user credits
        if (user) {
          setUser({ ...user, credits: data.data.creditsRemaining });
        }
        setTimeout(() => {
          setGeneratingBulk(false);
          setBulkProgress(0);
          setBulkMessage("");
        }, 3000);
      } else {
        setBulkMessage("❌ " + data.error);
      }
    } catch (error) {
      setBulkMessage("❌ Error generating videos: " + (error instanceof Error ? error.message : "Unknown error"));
    } finally {
      setGeneratingBulk(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-black flex items-center justify-center">
        <div className="text-center">
          <div className="w-12 h-12 border-4 border-purple-600 border-t-transparent rounded-full animate-spin mx-auto mb-4" />
          <p className="text-zinc-400">Loading dashboard...</p>
        </div>
      </div>
    );
  }

  if (!user) return null;

  return (
    <div className="min-h-screen bg-black">
      {/* Header */}
      <div className="border-b border-purple-900/50 bg-gradient-to-r from-purple-950/50 via-black to-black backdrop-blur-xl sticky top-0 z-40">
        <div className="container mx-auto px-4 py-6 flex items-center justify-between gap-4 flex-wrap">
          <div>
            <h1 className="text-3xl font-bold text-white font-[family-name:--font-display]">Admin Dashboard</h1>
            <p className="text-sm text-zinc-400">Welcome, {user.username} • Manage products and settings</p>
          </div>
          <div className="flex gap-2 flex-wrap">
            <Button
              onClick={() => setLocation("/viral-shorts")}
              className="bg-gradient-to-r from-red-600 to-orange-600 hover:opacity-90"
              data-testid="button-viral-shorts"
            >
              <Zap className="w-4 h-4 mr-2" />
              100 Viral Shorts
            </Button>
            <Button
              onClick={() => setLocation("/content-service")}
              className="bg-gradient-to-r from-orange-600 to-pink-600 hover:opacity-90"
              data-testid="button-content-service"
            >
              <Sparkles className="w-4 h-4 mr-2" />
              Content Service
            </Button>
            <Button
              onClick={() => setLocation("/commercials")}
              className="bg-gradient-to-r from-pink-600 to-purple-600 hover:opacity-90"
              data-testid="button-view-commercials"
            >
              <Film className="w-4 h-4 mr-2" />
              Brand Commercials
            </Button>
            <Button
              onClick={() => setLocation("/videos")}
              className="bg-gradient-to-r from-purple-600 to-pink-600 hover:opacity-90"
              data-testid="button-view-videos"
            >
              <Film className="w-4 h-4 mr-2" />
              Viral Videos
            </Button>
            <Button
              onClick={handleLogout}
              variant="ghost"
              className="text-zinc-400 hover:text-red-400"
              data-testid="button-logout"
            >
              <LogOut className="w-4 h-4 mr-2" />
              Logout
            </Button>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-12">
        <div className="grid md:grid-cols-3 gap-6 mb-12">
          {/* Plan Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="relative"
            data-testid="card-current-plan"
          >
            <div className="absolute -inset-0.5 bg-gradient-to-r from-purple-600 to-pink-600 rounded-lg opacity-30 blur" />
            <div className="relative bg-black/60 border border-white/10 rounded-lg p-6">
              <div className="flex items-start justify-between mb-4">
                <h3 className="text-xl font-bold text-white">Current Plan</h3>
                <Badge className="bg-purple-600/20 text-purple-400 capitalize">
                  {user.subscriptionTier}
                </Badge>
              </div>
              <p className="text-3xl font-bold text-white mb-4">
                {user.subscriptionTier === "free"
                  ? "$0"
                  : user.subscriptionTier === "pro"
                  ? "$49"
                  : "$99"}
                <span className="text-sm text-zinc-400">/month</span>
              </p>
              <Button
                onClick={() => setLocation("/pricing")}
                className="w-full bg-purple-600 hover:bg-purple-700"
                data-testid="button-upgrade"
              >
                Upgrade Plan
              </Button>
            </div>
          </motion.div>

          {/* Earnings Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="relative"
            data-testid="card-earnings"
          >
            <div className="absolute -inset-0.5 bg-gradient-to-r from-green-600 to-emerald-600 rounded-lg opacity-30 blur" />
            <div className="relative bg-black/60 border border-white/10 rounded-lg p-6">
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-zinc-400 text-sm mb-2">Total Earnings</p>
                  <p className="text-3xl font-bold text-green-400">$0.00</p>
                  <p className="text-xs text-zinc-500 mt-2">Earnings tracking coming soon</p>
                </div>
                <DollarSign className="w-8 h-8 text-green-400" />
              </div>
            </div>
          </motion.div>

          {/* Stats Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="relative"
            data-testid="card-stats"
          >
            <div className="absolute -inset-0.5 bg-gradient-to-r from-blue-600 to-cyan-600 rounded-lg opacity-30 blur" />
            <div className="relative bg-black/60 border border-white/10 rounded-lg p-6">
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-zinc-400 text-sm mb-2">Member Since</p>
                  <p className="text-lg font-bold text-white">{new Date(user.createdAt).toLocaleDateString()}</p>
                  <p className="text-xs text-zinc-500 mt-2">Active account</p>
                </div>
                <BarChart3 className="w-8 h-8 text-blue-400" />
              </div>
            </div>
          </motion.div>
        </div>

        {/* Bulk Video Generation Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="relative mb-12"
          data-testid="section-bulk-generate"
        >
          <div className="absolute -inset-0.5 bg-gradient-to-r from-blue-600 to-cyan-600 rounded-lg opacity-30 blur" />
          <div className="relative bg-black/60 border border-white/10 rounded-lg p-8">
            <div className="flex items-start justify-between mb-6">
              <div>
                <h3 className="text-2xl font-bold text-white flex items-center gap-2 mb-2">
                  <Zap className="w-5 h-5" />
                  Bulk Video Generation
                </h3>
                <p className="text-zinc-400">Generate viral Sora 2 video prompts for all 89 products at once</p>
              </div>
            </div>

            {generatingBulk ? (
              <div className="space-y-4">
                <div className="w-full bg-black/40 rounded-lg h-2 overflow-hidden border border-white/10">
                  <div 
                    className="bg-gradient-to-r from-blue-600 to-cyan-600 h-full transition-all duration-300"
                    style={{ width: `${bulkProgress}%` }}
                  />
                </div>
                <p className="text-sm text-zinc-400 text-center">{bulkMessage}</p>
              </div>
            ) : (
              <div className="space-y-4">
                {bulkMessage && (
                  <p className={`text-sm ${bulkMessage.includes("✅") ? "text-green-400" : "text-red-400"}`}>
                    {bulkMessage}
                  </p>
                )}
                <Button
                  onClick={handleBulkGenerateVideos}
                  disabled={generatingBulk}
                  className="w-full bg-blue-600 hover:bg-blue-700 disabled:opacity-50"
                  data-testid="button-bulk-generate"
                >
                  <Zap className="w-4 h-4 mr-2" />
                  Generate Videos for All Products
                </Button>
                <p className="text-xs text-zinc-500">Each video prompt costs 1 credit. You have {user?.credits || 0} credits available.</p>
              </div>
            )}
          </div>
        </motion.div>

        {/* Associate ID Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="relative mb-12"
          data-testid="section-associate-id"
        >
          <div className="absolute -inset-0.5 bg-gradient-to-r from-orange-600 to-red-600 rounded-lg opacity-20 blur" />
          <div className="relative bg-black/60 border border-white/10 rounded-lg p-8">
            <div className="flex items-start justify-between mb-6">
              <div>
                <h3 className="text-2xl font-bold text-white flex items-center gap-2 mb-2">
                  <Link2 className="w-5 h-5" />
                  Your Amazon Associate ID
                </h3>
                <p className="text-zinc-400">This ID is used in all affiliate links on your products</p>
              </div>
              {user.subscriptionTier !== "free" && (
                <Badge className="bg-blue-600/20 text-blue-400">Custom ID</Badge>
              )}
            </div>

            {!showIdForm ? (
              <div>
                <div className="bg-black/40 border border-white/5 rounded-lg p-4 mb-4">
                  <p className="text-white font-mono text-lg">{associateId}</p>
                </div>
                {user.subscriptionTier !== "free" && (
                  <Button
                    onClick={() => setShowIdForm(true)}
                    className="bg-purple-600 hover:bg-purple-700"
                    data-testid="button-edit-id"
                  >
                    <Settings className="w-4 h-4 mr-2" />
                    Edit Associate ID
                  </Button>
                )}
                {user.subscriptionTier === "free" && (
                  <p className="text-sm text-yellow-600">Upgrade to Pro or Premium to use your custom Associate ID</p>
                )}
              </div>
            ) : (
              <div className="space-y-4">
                <input
                  type="text"
                  value={associateId}
                  onChange={(e) => setAssociateId(e.target.value)}
                  className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-2 text-white"
                  placeholder="your-associate-id-12"
                  data-testid="input-associate-id"
                />
                <div className="flex gap-2">
                  <Button
                    onClick={handleUpdateAssociateId}
                    className="flex-1 bg-green-600 hover:bg-green-700"
                    data-testid="button-save-id"
                  >
                    Save Changes
                  </Button>
                  <Button
                    onClick={() => setShowIdForm(false)}
                    variant="outline"
                    className="flex-1 border-white/20 text-white hover:bg-white/5"
                    data-testid="button-cancel-id"
                  >
                    Cancel
                  </Button>
                </div>
              </div>
            )}
          </div>
        </motion.div>

        {/* Product Management Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="relative"
          data-testid="section-products"
        >
          <div className="absolute -inset-0.5 bg-gradient-to-r from-cyan-600 to-blue-600 rounded-lg opacity-20 blur" />
          <div className="relative bg-black/60 border border-white/10 rounded-lg p-8">
            <div className="flex items-start justify-between mb-6">
              <div>
                <h3 className="text-2xl font-bold text-white mb-2">Manage Products</h3>
                <p className="text-zinc-400">Add, edit, or remove products from your catalog</p>
              </div>
              <Button
                onClick={() => {
                  setShowAddProduct(!showAddProduct);
                  setEditingProduct(null);
                  setFormData({ productId: "", name: "", specs: "", amazonLink: "" });
                }}
                className="bg-cyan-600 hover:bg-cyan-700"
                data-testid="button-add-product"
              >
                <Plus className="w-4 h-4 mr-2" />
                Add Product
              </Button>
            </div>

            {/* Add/Edit Form */}
            {(showAddProduct || editingProduct) && (
              <div className="mb-8 bg-black/40 border border-cyan-600/30 rounded-lg p-6 space-y-4">
                {formError && (
                  <div className="bg-red-900/20 border border-red-600/50 rounded-lg p-4">
                    <p className="text-red-400 text-sm">{formError}</p>
                  </div>
                )}
                
                <input
                  type="text"
                  placeholder="Product ID (e.g., 1)"
                  value={formData.productId}
                  onChange={(e) => setFormData({ ...formData, productId: e.target.value })}
                  className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-2 text-white placeholder-zinc-500"
                  data-testid="input-product-id"
                />
                <input
                  type="text"
                  placeholder="Product Name"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-2 text-white placeholder-zinc-500"
                  data-testid="input-product-name"
                />
                <textarea
                  placeholder="Product Specs (comma-separated)"
                  value={formData.specs}
                  onChange={(e) => setFormData({ ...formData, specs: e.target.value })}
                  rows={3}
                  className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-2 text-white placeholder-zinc-500"
                  data-testid="input-product-specs"
                />
                <div>
                  <input
                    type="text"
                    placeholder="Amazon Link (e.g., https://www.amazon.com/dp/B0123456789)"
                    value={formData.amazonLink}
                    onChange={(e) => setFormData({ ...formData, amazonLink: e.target.value })}
                    className={`w-full bg-white/5 border rounded-lg px-4 py-2 text-white placeholder-zinc-500 ${
                      formData.amazonLink && !validateAmazonUrl(formData.amazonLink)
                        ? "border-red-600/50"
                        : "border-white/10"
                    }`}
                    data-testid="input-product-link"
                  />
                  {formData.amazonLink && !validateAmazonUrl(formData.amazonLink) && (
                    <p className="text-red-400 text-xs mt-2">
                      ⚠️ Invalid Amazon URL. Link must contain /dp/, /product/, /gp/, or /asin/ path
                    </p>
                  )}
                  {formData.amazonLink && validateAmazonUrl(formData.amazonLink) && (
                    <p className="text-green-400 text-xs mt-2">✓ Valid Amazon product link</p>
                  )}
                </div>
                
                <div className="flex gap-2">
                  <Button
                    onClick={editingProduct ? handleUpdateProduct : handleAddProduct}
                    className="flex-1 bg-green-600 hover:bg-green-700 disabled:opacity-50"
                    disabled={!formData.productId || !formData.name || !formData.specs || !validateAmazonUrl(formData.amazonLink)}
                    data-testid={editingProduct ? "button-save-product" : "button-create-product"}
                  >
                    {editingProduct ? "Update Product" : "Create Product"}
                  </Button>
                  <Button
                    onClick={() => {
                      setShowAddProduct(false);
                      setEditingProduct(null);
                      setFormData({ productId: "", name: "", specs: "", amazonLink: "" });
                      setFormError("");
                    }}
                    variant="outline"
                    className="flex-1 border-white/20 text-white hover:bg-white/5"
                    data-testid="button-cancel-product"
                  >
                    Cancel
                  </Button>
                </div>
              </div>
            )}

            {/* Products List */}
            <div className="space-y-2 max-h-96 overflow-y-auto">
              {products.length === 0 ? (
                <p className="text-zinc-400">No products yet. Add one to get started!</p>
              ) : (
                products.map((product) => (
                  <div
                    key={product.id}
                    className="flex items-start justify-between bg-black/40 border border-white/5 rounded-lg p-4 hover:border-white/10 transition"
                    data-testid={`product-item-${product.id}`}
                  >
                    <div className="flex-1">
                      <p className="font-semibold text-white">{product.name}</p>
                      <p className="text-xs text-zinc-500">ID: {product.productId}</p>
                      <p className="text-sm text-zinc-400 mt-1 truncate">{product.specs}</p>
                    </div>
                    <div className="flex gap-2 ml-4">
                      <Button
                        onClick={() => startEdit(product)}
                        size="sm"
                        variant="ghost"
                        className="text-blue-400 hover:text-blue-300"
                        data-testid={`button-edit-product-${product.id}`}
                      >
                        <Edit2 className="w-4 h-4" />
                      </Button>
                      <Button
                        onClick={() => handleDeleteProduct(product.id)}
                        size="sm"
                        variant="ghost"
                        className="text-red-400 hover:text-red-300"
                        data-testid={`button-delete-product-${product.id}`}
                      >
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
