import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/not-found";
import Home from "@/pages/Home";
import PromptGenerator from "@/pages/PromptGenerator";
import Blog from "@/pages/Blog";
import ProductDetail from "@/pages/ProductDetail";
import Search from "@/pages/Search";
import Signup from "@/pages/Signup";
import Pricing from "@/pages/Pricing";
import AdminDashboard from "@/pages/AdminDashboard";

function Router() {
  return (
    <Switch>
      <Route path="/" component={Home} />
      <Route path="/product/:id" component={ProductDetail} />
      <Route path="/blog/:slug" component={Blog} />
      <Route path="/search/:query" component={Search} />
      <Route path="/signup" component={Signup} />
      <Route path="/pricing" component={Pricing} />
      <Route path="/admin/dashboard" component={AdminDashboard} />
      <Route path="/admin/generate" component={PromptGenerator} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Router />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
