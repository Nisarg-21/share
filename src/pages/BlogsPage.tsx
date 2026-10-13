import { useState } from "react";
import { Link } from "react-router-dom";
import { Search, FileText, ArrowRight, User, Sparkles } from "lucide-react";
import { blogPosts } from "@/data/blogs";
import { clubConfig } from "@/data/clubConfig";

export default function BlogsPage() {
  const [search, setSearch] = useState("");
  const [activeTag, setActiveTag] = useState("All");

  const tags = ["All", ...Array.from(new Set(blogPosts.map((b) => b.tag)))];

  const filteredPosts = blogPosts.filter((post) => {
    const matchesSearch =
      post.title.toLowerCase().includes(search.toLowerCase()) ||
      post.excerpt.toLowerCase().includes(search.toLowerCase());
    const matchesTag = activeTag === "All" || post.tag === activeTag;
    return matchesSearch && matchesTag;
  });

  const featuredPost = blogPosts[0];

  return (
    <div className="flex flex-col w-full">
      {/* ================= HERO ================= */}
      <section className="relative min-h-[55vh] flex items-center justify-center px-4 sm:px-6 lg:px-8 py-20 overflow-hidden">
        <div className="meme-bg-container">
          <img
            src={clubConfig.memes.blogsBg}
            alt="Meme background placeholder"
            className="w-full h-full object-cover opacity-25"
          />
          <div className="meme-bg-overlay" />
        </div>

        <div className="relative z-10 max-w-4xl mx-auto text-center space-y-4">
          <div className="skeleton-badge mx-auto">
            <FileText className="w-3.5 h-3.5" />
            <span>Publications & Insights</span>
          </div>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-neutral-100">
            Articles & Blog
          </h1>
          <p className="text-base sm:text-xl text-neutral-400 max-w-2xl mx-auto leading-relaxed">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.
          </p>
        </div>
      </section>

      {/* ================= FEATURED POST ================= */}
      {featuredPost && (
        <section className="py-12 px-4 sm:px-6 lg:px-8 border-t border-neutral-900 bg-neutral-950">
          <div className="max-w-7xl mx-auto">
            <div className="skeleton-card p-8 sm:p-10 space-y-6">
              <div className="flex items-center gap-3">
                <span className="skeleton-badge">
                  <Sparkles className="w-3 h-3 text-neutral-300" /> Featured Article
                </span>
                <span className="text-xs text-neutral-400">{featuredPost.date}</span>
                <span className="text-xs text-neutral-400">·</span>
                <span className="text-xs text-neutral-400">{featuredPost.readingTime || "5 min read"}</span>
              </div>

              <div className="space-y-3">
                <h2 className="text-2xl sm:text-4xl font-extrabold text-neutral-100">
                  {featuredPost.title}
                </h2>
                <p className="text-base sm:text-lg text-neutral-400 leading-relaxed max-w-3xl">
                  {featuredPost.excerpt}
                </p>
              </div>

              <div className="flex items-center justify-between pt-4 border-t border-neutral-800">
                <div className="flex items-center gap-2 text-xs text-neutral-400">
                  <div className="w-6 h-6 rounded-full bg-neutral-800 border border-neutral-700 flex items-center justify-center">
                    <User className="w-3 h-3" />
                  </div>
                  <span>{featuredPost.author.name}</span>
                </div>
                <Link
                  to={`/blogs/${featuredPost.slug}`}
                  className="skeleton-btn-primary text-xs"
                >
                  <span>Read Full Article</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* ================= POSTS LISTING & FILTERS ================= */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 border-t border-neutral-900 bg-neutral-900/20">
        <div className="max-w-7xl mx-auto space-y-10">
          {/* Controls Bar */}
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            {/* Tag Pills */}
            <div className="flex flex-wrap items-center gap-2">
              {tags.map((tag) => (
                <button
                  key={tag}
                  onClick={() => setActiveTag(tag)}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-semibold uppercase tracking-wider transition-colors cursor-pointer ${
                    activeTag === tag
                      ? "bg-neutral-100 text-neutral-950 font-bold"
                      : "bg-neutral-900 text-neutral-400 hover:text-neutral-200 border border-neutral-800"
                  }`}
                >
                  {tag}
                </button>
              ))}
            </div>

            {/* Search */}
            <div className="relative w-full sm:w-72">
              <Search className="w-4 h-4 text-neutral-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search articles..."
                className="skeleton-input pl-9 text-xs"
              />
            </div>
          </div>

          {/* Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredPosts.map((post) => (
              <div
                key={post.id}
                className="skeleton-card p-6 flex flex-col justify-between space-y-4"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between text-xs text-neutral-400">
                    <span className="px-2 py-0.5 rounded bg-neutral-800 border border-neutral-700 font-medium">
                      {post.tag}
                    </span>
                    <span>{post.date}</span>
                  </div>

                  <h3 className="text-lg font-bold text-neutral-100">
                    {post.title}
                  </h3>

                  <p className="text-sm text-neutral-400 leading-relaxed line-clamp-3">
                    {post.excerpt}
                  </p>
                </div>

                <div className="pt-4 border-t border-neutral-800 flex items-center justify-between text-xs text-neutral-400">
                  <span>{post.author.name}</span>
                  <Link
                    to={`/blogs/${post.slug}`}
                    className="text-neutral-200 font-semibold hover:underline inline-flex items-center gap-1"
                  >
                    Read <ArrowRight className="w-3 h-3" />
                  </Link>
                </div>
              </div>
            ))}
          </div>

          {filteredPosts.length === 0 && (
            <div className="text-center py-12 text-neutral-500 text-sm">
              No articles found matching &quot;{search}&quot;.
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
