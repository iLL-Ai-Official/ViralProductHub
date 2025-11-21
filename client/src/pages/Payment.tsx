import { useEffect, useState } from "react";
import { useLocation, useRoute } from "wouter";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ChevronLeft } from "lucide-react";

export default function Payment() {
  const [, params] = useRoute("/payment/:tier");
  const [, setLocation] = useLocation();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  
  const tier = params?.tier as "pro" | "premium";

  const tiers = {
    pro: { name: "Pro", price: 49, features: ["Custom associate ID", "Advanced analytics"] },
    premium: { name: "Premium", price: 99, features: ["Custom associate ID", "Full analytics", "24/7 support"] },
  };

  const tierInfo = tiers[tier];

  const handlePayment = async () => {
    setLoading(true);
    setError("");

    try {
      const res = await fetch("/api/payment/create-session", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ tier }),
      });

      if (!res.ok) {
        throw new Error("Payment session creation failed");
      }

      const { sessionId } = await res.json();
      if (typeof window !== "undefined" && (window as any).Stripe) {
        const stripe = (window as any).Stripe(import.meta.env.VITE_STRIPE_KEY);
        stripe.redirectToCheckout({ sessionId });
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : "Payment failed");
    } finally {
      setLoading(false);
    }
  };

  if (!tierInfo) {
    return (
      <div className="min-h-screen bg-black flex items-center justify-center">
        <Button onClick={() => setLocation("/pricing")}>Back to Pricing</Button>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-black">
      <div className="border-b border-white/5 bg-black/80 backdrop-blur-xl sticky top-0 z-40">
        <div className="container mx-auto px-4 py-4">
          <Button
            variant="ghost"
            onClick={() => setLocation("/pricing")}
            className="text-zinc-400 hover:text-white"
            data-testid="button-back"
          >
            <ChevronLeft className="w-4 h-4 mr-2" />
            Back
          </Button>
        </div>
      </div>

      <div className="container mx-auto px-4 py-20 max-w-2xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <h1 className="text-4xl font-bold text-white mb-2">Complete Your Purchase</h1>
          <p className="text-zinc-400 mb-12">Upgrade to {tierInfo.name} and unlock premium features</p>

          <div className="mb-12 p-8 border border-white/10 rounded-lg bg-white/5">
            <div className="flex justify-between items-start mb-6">
              <div>
                <h2 className="text-2xl font-bold text-white mb-2">{tierInfo.name}</h2>
                <p className="text-white">
                  <span className="text-4xl font-bold">${tierInfo.price}</span>
                  <span className="text-zinc-400">/month</span>
                </p>
              </div>
              <Badge className="bg-purple-600/20 text-purple-400">Recommended</Badge>
            </div>

            <ul className="space-y-3 mb-8">
              {tierInfo.features.map((feature) => (
                <li key={feature} className="text-white flex items-center gap-2">
                  <div className="w-2 h-2 bg-purple-400 rounded-full" />
                  {feature}
                </li>
              ))}
            </ul>

            {error && (
              <div className="p-4 bg-red-500/10 border border-red-500/30 rounded-lg mb-6">
                <p className="text-red-400">{error}</p>
              </div>
            )}

            <Button
              onClick={handlePayment}
              disabled={loading}
              className="w-full bg-purple-600 hover:bg-purple-700 text-white font-bold py-4 text-lg"
              data-testid="button-pay"
            >
              {loading ? "Processing..." : `Upgrade to ${tierInfo.name}`}
            </Button>

            <p className="text-xs text-zinc-500 text-center mt-4">
              You can cancel your subscription anytime. Your plan renews monthly.
            </p>
          </div>
        </motion.div>
      </div>

      <script src="https://js.stripe.com/v3/" async />
    </div>
  );
}
