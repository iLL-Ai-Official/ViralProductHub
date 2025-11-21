import { useLocation } from "wouter";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Check, ChevronLeft } from "lucide-react";
import { subscriptionPlans } from "@shared/schema";

export default function Pricing() {
  const [, setLocation] = useLocation();

  return (
    <div className="min-h-screen bg-black">
      <div className="border-b border-white/5 bg-black/80 backdrop-blur-xl sticky top-0 z-40">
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

      <div className="container mx-auto px-4 py-20">
        <div className="text-center mb-16">
          <h1 className="text-5xl font-bold text-white mb-4">Simple, Transparent Pricing</h1>
          <p className="text-xl text-zinc-400">Choose the plan that fits your affiliate goals</p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {subscriptionPlans.map((plan, index) => (
            <motion.div
              key={plan.tier}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="relative"
              data-testid={`card-pricing-${plan.tier}`}
            >
              <div className="absolute -inset-0.5 bg-gradient-to-r from-purple-600 to-pink-600 rounded-lg opacity-30 group-hover:opacity-60 blur transition duration-300" />
              <div className="relative bg-black/60 border border-white/10 rounded-lg p-8 flex flex-col h-full hover:border-purple-600/50 transition">
                <div className="mb-6">
                  <h3 className="text-2xl font-bold text-white mb-2">{plan.name}</h3>
                  <div className="flex items-baseline gap-1">
                    <span className="text-5xl font-bold text-white">${plan.price}</span>
                    {plan.price > 0 && <span className="text-zinc-400">/month</span>}
                  </div>
                </div>

                <div className="space-y-4 mb-8 flex-1">
                  {plan.features.map((feature) => (
                    <div key={feature} className="flex gap-3">
                      <Check className="w-5 h-5 text-green-400 flex-shrink-0 mt-0.5" />
                      <span className="text-zinc-300">{feature}</span>
                    </div>
                  ))}
                </div>

                <Button
                  onClick={() => setLocation(plan.tier === "free" ? "/signup" : `/payment/${plan.tier}`)}
                  className={`w-full py-3 font-bold ${
                    plan.tier === "free"
                      ? "bg-zinc-700 hover:bg-zinc-600 text-white"
                      : "bg-purple-600 hover:bg-purple-700 text-white"
                  }`}
                  data-testid={`button-select-${plan.tier}`}
                >
                  {plan.price === 0 ? "Get Started Free" : "Choose Plan"}
                </Button>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="mt-20 p-8 bg-white/5 border border-white/10 rounded-lg text-center">
          <h3 className="text-xl font-bold text-white mb-4">Frequently Asked Questions</h3>
          <div className="space-y-4 text-left max-w-2xl mx-auto">
            <div>
              <p className="font-semibold text-white mb-2">Can I upgrade or downgrade anytime?</p>
              <p className="text-zinc-400">Yes, you can change your plan at any time. Changes take effect on your next billing cycle.</p>
            </div>
            <div>
              <p className="font-semibold text-white mb-2">What if I use the free tier?</p>
              <p className="text-zinc-400">The free tier is perfect for testing. You'll use our default Amazon Associate ID for links.</p>
            </div>
            <div>
              <p className="font-semibold text-white mb-2">Do you have billing support?</p>
              <p className="text-zinc-400">Yes! Email support@thebeststufftobuy.com for any billing questions.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
