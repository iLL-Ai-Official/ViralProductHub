import { useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/lib/useAuth";
import { LogOut, Menu, X } from "lucide-react";
import { useState } from "react";

export function Navbar() {
  const [, setLocation] = useLocation();
  const { user, logout } = useAuth();
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleLogout = async () => {
    await logout();
    setLocation("/");
  };

  const navItems = [
    { label: "Home", href: "/" },
    { label: "Products", href: "/black-friday" },
    { label: "Guides", href: "/how-to-guides" },
    { label: "Blog", href: "/blog" },
  ];

  return (
    <nav className="border-b border-white/10 bg-black/50 backdrop-blur-xl sticky top-0 z-50">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-8">
            <button
              onClick={() => setLocation("/")}
              className="text-xl font-bold text-white hover:text-purple-400"
              data-testid="link-home"
            >
              The Best Stuff To Buy
            </button>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center gap-6">
              {navItems.map((item) => (
                <button
                  key={item.href}
                  onClick={() => setLocation(item.href)}
                  className="text-zinc-400 hover:text-white transition"
                  data-testid={`link-${item.label.toLowerCase()}`}
                >
                  {item.label}
                </button>
              ))}
            </div>
          </div>

          {/* Auth Section */}
          <div className="hidden md:flex items-center gap-4">
            {user ? (
              <>
                <div className="flex items-center gap-3">
                  <div className="text-right">
                    <p className="text-white text-sm font-medium">{user.username}</p>
                    <p className="text-zinc-400 text-xs">Credits: {user.credits}</p>
                  </div>
                </div>
                <Button
                  onClick={() => setLocation("/admin/dashboard")}
                  className="bg-purple-600 hover:bg-purple-700"
                  data-testid="button-dashboard"
                >
                  Dashboard
                </Button>
                <Button
                  onClick={() => setLocation("/prompt-generator")}
                  className="bg-blue-600 hover:bg-blue-700"
                  data-testid="button-generator"
                >
                  Generate Video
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
              </>
            ) : (
              <>
                <Button
                  onClick={() => setLocation("/login")}
                  variant="ghost"
                  className="text-zinc-400 hover:text-white"
                  data-testid="button-login"
                >
                  Login
                </Button>
                <Button
                  onClick={() => setLocation("/signup")}
                  className="bg-purple-600 hover:bg-purple-700"
                  data-testid="button-signup"
                >
                  Sign Up
                </Button>
              </>
            )}
          </div>

          {/* Mobile Menu Toggle */}
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="md:hidden text-white"
            data-testid="button-mobile-menu"
          >
            {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {mobileOpen && (
          <div className="md:hidden mt-4 space-y-2 border-t border-white/10 pt-4">
            {navItems.map((item) => (
              <button
                key={item.href}
                onClick={() => {
                  setLocation(item.href);
                  setMobileOpen(false);
                }}
                className="block w-full text-left text-zinc-400 hover:text-white py-2"
                data-testid={`link-mobile-${item.label.toLowerCase()}`}
              >
                {item.label}
              </button>
            ))}
            <div className="border-t border-white/10 pt-4 space-y-2">
              {user ? (
                <>
                  <div className="text-white text-sm">
                    {user.username} • {user.credits} credits
                  </div>
                  <button
                    onClick={() => {
                      setLocation("/admin/dashboard");
                      setMobileOpen(false);
                    }}
                    className="block w-full text-left text-purple-400 py-2"
                    data-testid="link-mobile-dashboard"
                  >
                    Dashboard
                  </button>
                  <button
                    onClick={() => {
                      setLocation("/prompt-generator");
                      setMobileOpen(false);
                    }}
                    className="block w-full text-left text-blue-400 py-2"
                    data-testid="link-mobile-generator"
                  >
                    Generate Video
                  </button>
                  <button
                    onClick={handleLogout}
                    className="block w-full text-left text-red-400 py-2"
                    data-testid="button-mobile-logout"
                  >
                    Logout
                  </button>
                </>
              ) : (
                <>
                  <button
                    onClick={() => {
                      setLocation("/login");
                      setMobileOpen(false);
                    }}
                    className="block w-full text-left text-zinc-400 py-2"
                    data-testid="link-mobile-login"
                  >
                    Login
                  </button>
                  <button
                    onClick={() => {
                      setLocation("/signup");
                      setMobileOpen(false);
                    }}
                    className="block w-full text-left text-purple-400 py-2"
                    data-testid="link-mobile-signup"
                  >
                    Sign Up
                  </button>
                </>
              )}
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}
