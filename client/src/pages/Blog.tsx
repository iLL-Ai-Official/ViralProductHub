import { useEffect, useState } from "react";
import { useRoute, useLocation } from "wouter";
import { motion } from "framer-motion";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ArrowLeft } from "lucide-react";
import { getBlogBySlug, getBlogContent, blogImageMap, BLOG_POSTS } from "@/lib/blogPosts";
import blogBg from '@assets/generated_images/neon_graffiti_urban_background.png';

interface BlogPost {
  id: number;
  slug: string;
  title: string;
  category: string;
  excerpt: string;
  content: string;
  date: string;
  readTime: string;
  image?: string;
  featuredProducts?: string;
}

export default function Blog() {
  const [, params] = useRoute("/blog/:slug");
  const [, setLocation] = useLocation();
  const [blog, setBlog] = useState<BlogPost | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const slug = params?.slug;

  useEffect(() => {
    if (!slug) return;

    try {
      const blogPost = getBlogBySlug(slug);
      if (!blogPost) {
        throw new Error("Blog post not found");
      }

      const content = getBlogContent(slug);
      const fullBlog: BlogPost = {
        ...blogPost,
        content,
        image: "/api/placeholder-blog.jpg",
        featuredProducts: "",
      };

      setBlog(fullBlog);
      document.title = `${fullBlog.title} | The Best Stuff To Buy`;
      updateMetaTags(fullBlog);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to load blog");
    } finally {
      setLoading(false);
    }
  }, [slug]);

  const updateMetaTags = (post: BlogPost) => {
    // Update Open Graph tags
    let ogTitle = document.querySelector('meta[property="og:title"]');
    if (!ogTitle) {
      ogTitle = document.createElement("meta");
      ogTitle.setAttribute("property", "og:title");
      document.head.appendChild(ogTitle);
    }
    ogTitle.setAttribute("content", post.title);

    let ogDescription = document.querySelector('meta[property="og:description"]');
    if (!ogDescription) {
      ogDescription = document.createElement("meta");
      ogDescription.setAttribute("property", "og:description");
      document.head.appendChild(ogDescription);
    }
    ogDescription.setAttribute("content", post.excerpt);

    let ogImage = document.querySelector('meta[property="og:image"]');
    if (!ogImage) {
      ogImage = document.createElement("meta");
      ogImage.setAttribute("property", "og:image");
      document.head.appendChild(ogImage);
    }
    ogImage.setAttribute("content", window.location.origin + post.image);

    // Update Twitter tags
    let twitterTitle = document.querySelector('meta[name="twitter:title"]');
    if (!twitterTitle) {
      twitterTitle = document.createElement("meta");
      twitterTitle.setAttribute("name", "twitter:title");
      document.head.appendChild(twitterTitle);
    }
    twitterTitle.setAttribute("content", post.title);

    let twitterDescription = document.querySelector('meta[name="twitter:description"]');
    if (!twitterDescription) {
      twitterDescription = document.createElement("meta");
      twitterDescription.setAttribute("name", "twitter:description");
      document.head.appendChild(twitterDescription);
    }
    twitterDescription.setAttribute("content", post.excerpt);

    let twitterImage = document.querySelector('meta[name="twitter:image"]');
    if (!twitterImage) {
      twitterImage = document.createElement("meta");
      twitterImage.setAttribute("name", "twitter:image");
      document.head.appendChild(twitterImage);
    }
    twitterImage.setAttribute("content", window.location.origin + post.image);
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-black">
        <div className="text-center">
          <div className="w-12 h-12 border-4 border-purple-600 border-t-transparent rounded-full animate-spin mx-auto mb-4" />
          <p className="text-zinc-400">Loading article...</p>
        </div>
      </div>
    );
  }

  if (error || !blog) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-black px-4">
        <h1 className="text-4xl font-bold text-white mb-4">Article Not Found</h1>
        <p className="text-zinc-400 mb-8">{error || "The article you're looking for doesn't exist."}</p>
        <Button onClick={() => setLocation("/")} className="bg-purple-600 hover:bg-purple-700">
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back to Home
        </Button>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-black relative overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <img 
          src={blogBg} 
          alt="Background" 
          className="w-full h-full object-cover opacity-30"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-black/80 to-black" />
      </div>
      {/* Header with back button */}
      <div className="border-b border-white/5 sticky top-0 z-40 bg-black/80 backdrop-blur-xl relative z-20">
        <div className="container mx-auto px-4 py-4">
          <Button
            variant="ghost"
            onClick={() => setLocation("/")}
            className="text-zinc-400 hover:text-white"
            data-testid="button-back-to-home"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back
          </Button>
        </div>
      </div>

      <article className="container mx-auto px-4 py-20 max-w-3xl relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          {/* Meta Info */}
          <div className="flex items-center gap-4 mb-6 text-sm text-zinc-400">
            <Badge className="bg-purple-600/20 text-purple-400 border-purple-600/50">
              {blog.category}
            </Badge>
            <span>{blog.date}</span>
            <span>•</span>
            <span>{blog.readTime} read</span>
          </div>

          {/* Title */}
          <h1 className="text-5xl md:text-6xl font-bold font-[family-name:--font-display] text-white mb-8 leading-tight">
            {blog.title}
          </h1>

          {/* Featured Image */}
          <div className="mb-12 rounded-xl overflow-hidden border border-white/10">
            <img
              src={blog.image}
              alt={blog.title}
              className="w-full h-96 object-cover"
              data-testid={`image-blog-featured-${blog.slug}`}
            />
          </div>

          {/* Image Gallery */}
          {blogImageMap[blog.slug] && (
            <div className="mb-12">
              <h3 className="text-2xl font-bold text-white mb-6">Visual Guides</h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {blogImageMap[blog.slug].map((imageUrl, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 }}
                    className="rounded-lg overflow-hidden border border-white/10 hover:border-purple-600/50 transition"
                  >
                    <img
                      src={imageUrl}
                      alt={`${blog.title} visual guide ${index + 1}`}
                      className="w-full h-64 object-cover hover:scale-105 transition duration-300"
                      data-testid={`image-blog-gallery-${blog.slug}-${index}`}
                    />
                  </motion.div>
                ))}
              </div>
            </div>
          )}

          {/* Content */}
          <div className="prose prose-invert max-w-none mb-12">
            <div
              className="text-zinc-300 leading-relaxed space-y-6 text-lg"
              dangerouslySetInnerHTML={{
                __html: blog.content
                  .split("\n\n")
                  .map((para) => `<p>${para}</p>`)
                  .join(""),
              }}
              data-testid={`text-blog-content-${blog.slug}`}
            />
          </div>

          {/* Featured Products Section */}
          {blog.featuredProducts && (
            <div className="border-t border-t-white/10 pt-12 mb-12">
              <h3 className="text-2xl font-bold text-white mb-8">Featured Products in This Guide</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {(() => {
                  try {
                    const products = JSON.parse(blog.featuredProducts);
                    return products.map((product: any) => (
                      <motion.div
                        key={product.id}
                        initial={{ opacity: 0, y: 10 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="group relative"
                      >
                        <div className="absolute -inset-0.5 bg-gradient-to-r from-purple-600 to-pink-600 rounded-lg opacity-30 group-hover:opacity-60 blur transition duration-300" />
                        <div className="relative bg-black/60 border border-white/10 rounded-lg p-6 flex flex-col h-full hover:border-purple-600/50 transition">
                          <h4 className="font-bold text-white mb-2 text-lg">{product.name}</h4>
                          <p className="text-sm text-zinc-400 mb-4 flex-1">{product.specs}</p>
                          <Button
                            onClick={() => window.open(product.link, "_blank")}
                            className="w-full bg-gradient-to-r from-purple-600 to-purple-700 hover:from-purple-500 hover:to-purple-600 text-white font-bold rounded-lg py-2"
                            data-testid={`button-product-${product.id}`}
                          >
                            Buy on Amazon →
                          </Button>
                        </div>
                      </motion.div>
                    ));
                  } catch (e) {
                    return null;
                  }
                })()}
              </div>
            </div>
          )}

          {/* Social Share Section */}
          <div className="border-t border-t-white/10 pt-12 mb-12">
            <h3 className="text-xl font-bold text-white mb-6">Share this article</h3>
            <div className="flex gap-4 flex-wrap">
              <Button
                onClick={() => {
                  const url = window.location.href;
                  const text = `Check out: ${blog.title}`;
                  window.open(
                    `https://twitter.com/intent/tweet?url=${encodeURIComponent(url)}&text=${encodeURIComponent(text)}`,
                    "_blank"
                  );
                }}
                className="bg-zinc-800 hover:bg-zinc-700 text-white"
                data-testid="button-share-twitter"
              >
                Share on Twitter
              </Button>
              <Button
                onClick={() => {
                  const url = window.location.href;
                  window.open(
                    `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}`,
                    "_blank"
                  );
                }}
                className="bg-zinc-800 hover:bg-zinc-700 text-white"
                data-testid="button-share-facebook"
              >
                Share on Facebook
              </Button>
              <Button
                onClick={() => {
                  const url = window.location.href;
                  navigator.clipboard.writeText(url).then(() => {
                    alert("Link copied to clipboard!");
                  });
                }}
                className="bg-purple-600 hover:bg-purple-700 text-white"
                data-testid="button-copy-link"
              >
                Copy Link
              </Button>
            </div>
          </div>

          {/* Related Articles Section */}
          <div className="border-t border-t-white/10 pt-12">
            <h3 className="text-2xl font-bold text-white mb-8">Read More Articles</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {BLOG_POSTS.filter(b => b.slug !== blog.slug).slice(0, 3).map((relatedBlog, index) => (
                <motion.div
                  key={relatedBlog.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  onClick={() => setLocation(`/blog/${relatedBlog.slug}`)}
                  className="group cursor-pointer"
                  data-testid={`card-related-blog-${relatedBlog.id}`}
                >
                  <div className="relative">
                    <div className="absolute -inset-0.5 bg-gradient-to-r from-purple-600 to-pink-600 rounded-lg opacity-30 group-hover:opacity-60 blur transition duration-300" />
                    <div className="relative bg-black/60 border border-white/10 rounded-lg p-6 hover:border-purple-600/50 transition h-full">
                      <Badge className="bg-purple-600/20 text-purple-400 border-purple-600/50 mb-3">
                        {relatedBlog.category}
                      </Badge>
                      <h4 className="font-bold text-white mb-2 group-hover:text-purple-400 transition line-clamp-2">
                        {relatedBlog.title}
                      </h4>
                      <p className="text-sm text-zinc-400 line-clamp-2 mb-3">{relatedBlog.excerpt}</p>
                      <p className="text-xs text-zinc-500">{relatedBlog.readTime} read</p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>
      </article>
    </div>
  );
}
