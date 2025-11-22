import { useRoute, useLocation } from "wouter";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ArrowLeft, Search as SearchIcon } from "lucide-react";
import { useState, useEffect } from "react";
import { combinedSearch } from "@/lib/search";
import searchBg from '@assets/generated_images/neon_cyan_magenta_tech_background.png';

export default function Search() {
  const [, params] = useRoute("/search/:query");
  const [, setLocation] = useLocation();
  const [results, setResults] = useState<any[]>([]);
  const [searchInput, setSearchInput] = useState("");

  const query = params?.query ? decodeURIComponent(params.query) : "";

  useEffect(() => {
    if (query) {
      const searchResults = combinedSearch(query);
      setResults(searchResults);
      setSearchInput(query);
      document.title = `Search: ${query} | The Best Stuff To Buy`;
    }
  }, [query]);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchInput.trim()) {
      setLocation(`/search/${encodeURIComponent(searchInput)}`);
    }
  };

  return (
    <div className="min-h-screen bg-black relative overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <img 
          src={searchBg} 
          alt="Background" 
          className="w-full h-full object-cover opacity-30"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-black/80 to-black" />
      </div>
      {/* Header */}
      <div className="border-b border-white/5 sticky top-0 z-40 bg-black/80 backdrop-blur-xl relative z-20">
        <div className="container mx-auto px-4 py-4">
          <Button
            variant="ghost"
            onClick={() => setLocation("/")}
            className="text-zinc-400 hover:text-white mb-4"
            data-testid="button-back-to-home"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back
          </Button>
          
          <form onSubmit={handleSearch} className="flex gap-2">
            <input
              type="text"
              value={searchInput}
              onChange={(e) => setSearchInput(e.target.value)}
              placeholder="Search products, blogs, gadgets..."
              className="flex-1 bg-white/10 border border-white/20 rounded-lg px-4 py-2 text-white placeholder:text-zinc-500 focus:outline-none focus:border-purple-500"
              data-testid="input-search"
            />
            <Button
              type="submit"
              className="bg-purple-600 hover:bg-purple-700"
              data-testid="button-search"
            >
              <SearchIcon className="w-4 h-4" />
            </Button>
          </form>
        </div>
      </div>

      {/* Results */}
      <div className="container mx-auto px-4 py-20 relative z-10">
        <h1 className="text-4xl font-bold text-white mb-2">
          Search Results for "{query}"
        </h1>
        <p className="text-zinc-400 mb-12">Found {results.length} result{results.length !== 1 ? 's' : ''}</p>

        {results.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {results.map((result, index) => (
              <motion.div
                key={`${result.type}-${result.id}`}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                onClick={() => {
                  if (result.type === 'product') {
                    setLocation(`/product/${result.id}`);
                  } else {
                    setLocation(`/blog/${result.slug}`);
                  }
                }}
                className="cursor-pointer"
                data-testid={`result-${result.type}-${result.id}`}
              >
                <div className="group relative">
                  <div className="absolute -inset-0.5 bg-gradient-to-r from-purple-600 to-pink-600 rounded-lg opacity-30 group-hover:opacity-60 blur transition duration-300" />
                  <div className="relative bg-black/60 border border-white/10 rounded-lg p-6 hover:border-purple-600/50 transition h-full">
                    <div className="flex items-start justify-between mb-3">
                      <h3 className="text-lg font-bold text-white flex-1">{result.title}</h3>
                      <Badge className={result.type === 'product' ? "bg-blue-600/20 text-blue-400" : "bg-purple-600/20 text-purple-400"}>
                        {result.type === 'product' ? 'Product' : 'Blog'}
                      </Badge>
                    </div>
                    <p className="text-sm text-zinc-400 line-clamp-2">{result.description}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        ) : (
          <div className="text-center py-20">
            <SearchIcon className="w-16 h-16 text-zinc-600 mx-auto mb-4" />
            <p className="text-xl text-zinc-400 mb-4">No results found for "{query}"</p>
            <p className="text-zinc-500 mb-8">Try searching for different keywords</p>
            <Button
              onClick={() => setLocation("/")}
              className="bg-purple-600 hover:bg-purple-700"
              data-testid="button-browse-all"
            >
              Browse All Products
            </Button>
          </div>
        )}
      </div>
    </div>
  );
}
