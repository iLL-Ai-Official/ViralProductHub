import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { Navbar } from "@/components/Navbar";
import { ProtectedRoute } from "@/components/ProtectedRoute";
import NotFound from "@/pages/not-found";
import Home from "@/pages/Home";
import BlackFriday from "@/pages/BlackFriday";
import HowToGuides from "@/pages/HowToGuides";
import BlogListing from "@/pages/BlogListing";
import PromptGenerator from "@/pages/PromptGenerator";
import Blog from "@/pages/Blog";
import ProductDetail from "@/pages/ProductDetail";
import Search from "@/pages/Search";
import Signup from "@/pages/Signup";
import Login from "@/pages/Login";
import Pricing from "@/pages/Pricing";
import Payment from "@/pages/Payment";
import AdminDashboard from "@/pages/AdminDashboard";
import VideoGallery from "@/pages/VideoGallery";
import CommercialPortfolio from "@/pages/CommercialPortfolio";
import ContentCreationService from "@/pages/ContentCreationService";
import ViralShortsGallery from "@/pages/ViralShortsGallery";
import Sitemap from "@/pages/Sitemap";

function Router() {
  return (
    <Switch>
      <Route path="/" component={Home} />
      <Route path="/black-friday" component={BlackFriday} />
      <Route path="/how-to-guides" component={HowToGuides} />
      <Route path="/blog" component={BlogListing} />
      <Route path="/product/:id" component={ProductDetail} />
      <Route path="/blog/:slug" component={Blog} />
      <Route path="/search/:query" component={Search} />
      <Route path="/signup" component={Signup} />
      <Route path="/login" component={Login} />
      <Route path="/pricing" component={Pricing} />
      <Route path="/payment/:tier" component={Payment} />
      <Route path="/admin/dashboard">
        {() => (
          <ProtectedRoute adminOnly>
            <AdminDashboard />
          </ProtectedRoute>
        )}
      </Route>
      <Route path="/admin/generate">
        {() => (
          <ProtectedRoute>
            <PromptGenerator />
          </ProtectedRoute>
        )}
      </Route>
      <Route path="/prompt-generator">
        {() => (
          <ProtectedRoute>
            <PromptGenerator />
          </ProtectedRoute>
        )}
      </Route>
      <Route path="/videos">
        {() => (
          <ProtectedRoute adminOnly>
            <VideoGallery />
          </ProtectedRoute>
        )}
      </Route>
      <Route path="/commercials">
        {() => (
          <ProtectedRoute adminOnly>
            <CommercialPortfolio />
          </ProtectedRoute>
        )}
      </Route>
      <Route path="/content-service">
        {() => (
          <ProtectedRoute adminOnly>
            <ContentCreationService />
          </ProtectedRoute>
        )}
      </Route>
      <Route path="/viral-shorts">
        {() => (
          <ProtectedRoute adminOnly>
            <ViralShortsGallery />
          </ProtectedRoute>
        )}
      </Route>
      <Route path="/sitemap" component={Sitemap} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Navbar />
        <Router />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
