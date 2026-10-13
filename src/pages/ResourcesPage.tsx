import { useState } from "react";
import {
  Search,
  BookOpen,
  Video,
  FileText,
  Link as LinkIcon,
  ExternalLink,
  Map,
} from "lucide-react";
import { resources, roadmapTracks, type Resource } from "@/data/resources";
import { clubConfig } from "@/data/clubConfig";

const typeIcons: Record<Resource["type"], typeof BookOpen> = {
  pdf: BookOpen,
  video: Video,
  link: LinkIcon,
  submission: FileText,
};

export default function ResourcesPage() {
  const [search, setSearch] = useState("");
  const [activeCategory, setActiveCategory] = useState("All");

  const categories = [
    "All",
    ...Array.from(new Set(resources.map((r) => r.category))),
  ];

  const filteredResources = resources.filter((res) => {
    const matchesSearch =
      res.title.toLowerCase().includes(search.toLowerCase()) ||
      res.description.toLowerCase().includes(search.toLowerCase());
    const matchesCategory =
      activeCategory === "All" || res.category === activeCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="flex flex-col w-full">
      {/* ================= HERO ================= */}
      <section className="relative min-h-[55vh] flex items-center justify-center px-4 sm:px-6 lg:px-8 py-20 overflow-hidden">
        <div className="meme-bg-container">
          <img
            src={clubConfig.memes.aboutBg}
            alt="Meme background placeholder"
            className="w-full h-full object-cover opacity-25"
          />
          <div className="meme-bg-overlay" />
        </div>

        <div className="relative z-10 max-w-4xl mx-auto text-center space-y-4">
          <div className="skeleton-badge mx-auto">
            <BookOpen className="w-3.5 h-3.5" />
            <span>Repository & Guides</span>
          </div>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-neutral-100">
            Resources & Learning
          </h1>
          <p className="text-base sm:text-xl text-neutral-400 max-w-2xl mx-auto leading-relaxed">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.
          </p>
        </div>
      </section>

      {/* ================= RESOURCE DIRECTORY ================= */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 border-t border-neutral-900 bg-neutral-950">
        <div className="max-w-7xl mx-auto space-y-10">
          {/* Controls Bar */}
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            {/* Category Pills */}
            <div className="flex flex-wrap items-center gap-2">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-semibold uppercase tracking-wider transition-colors cursor-pointer ${
                    activeCategory === cat
                      ? "bg-neutral-100 text-neutral-950 font-bold"
                      : "bg-neutral-900 text-neutral-400 hover:text-neutral-200 border border-neutral-800"
                  }`}
                >
                  {cat}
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
                placeholder="Search resources..."
                className="skeleton-input pl-9 text-xs"
              />
            </div>
          </div>

          {/* Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredResources.map((item) => {
              const Icon = typeIcons[item.type] || BookOpen;
              return (
                <div
                  key={item.id}
                  className="skeleton-card p-6 flex flex-col justify-between space-y-4"
                >
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-xs px-2 py-0.5 rounded bg-neutral-800 text-neutral-300 border border-neutral-700 font-medium">
                        {item.category}
                      </span>
                      <span className="text-[11px] text-neutral-500 uppercase tracking-wider font-semibold">
                        {item.type}
                      </span>
                    </div>

                    <div className="flex items-start gap-3 pt-1">
                      <div className="w-8 h-8 rounded bg-neutral-800 border border-neutral-700 flex items-center justify-center text-neutral-300 shrink-0">
                        <Icon className="w-4 h-4" />
                      </div>
                      <h3 className="font-bold text-base text-neutral-100">
                        {item.title}
                      </h3>
                    </div>

                    <p className="text-xs text-neutral-400 leading-relaxed">
                      {item.description}
                    </p>

                    {item.tags && (
                      <div className="flex flex-wrap gap-1 pt-1">
                        {item.tags.map((tag) => (
                          <span
                            key={tag}
                            className="px-2 py-0.5 text-[10px] rounded bg-neutral-900 text-neutral-400 border border-neutral-800"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>

                  <div className="pt-4 border-t border-neutral-800">
                    <a
                      href={item.link}
                      className="skeleton-btn-secondary text-xs w-full flex items-center justify-center gap-1.5"
                    >
                      <span>Access Material</span>
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  </div>
                </div>
              );
            })}
          </div>

          {filteredResources.length === 0 && (
            <div className="text-center py-12 text-neutral-500 text-sm">
              No resources found matching &quot;{search}&quot;.
            </div>
          )}
        </div>
      </section>

      {/* ================= ROADMAP TRACKS ================= */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 border-t border-neutral-900 bg-neutral-900/30">
        <div className="max-w-7xl mx-auto space-y-12">
          <div className="text-center max-w-3xl mx-auto space-y-3">
            <div className="skeleton-badge mx-auto">
              <Map className="w-3.5 h-3.5" />
              <span>Structured Roadmaps</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold text-neutral-100">
              Curated Learning Pathways
            </h2>
            <p className="text-neutral-400 text-sm">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit sed do eiusmod.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {roadmapTracks.map((track) => (
              <div
                key={track.id}
                className="skeleton-card p-6 flex flex-col justify-between space-y-6"
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-xs px-2.5 py-0.5 rounded bg-neutral-800 text-neutral-300 border border-neutral-700 font-bold uppercase tracking-wider">
                      {track.level}
                    </span>
                    <span className="text-xs text-neutral-400">
                      {track.steps.length} Steps
                    </span>
                  </div>

                  <h3 className="text-lg font-bold text-neutral-100">
                    {track.title}
                  </h3>

                  <p className="text-xs text-neutral-400 leading-relaxed">
                    {track.description}
                  </p>

                  <div className="space-y-2.5 pt-2 border-t border-neutral-800">
                    {track.steps.map((st, i) => (
                      <div
                        key={i}
                        className="p-3 rounded bg-neutral-900 border border-neutral-800 text-xs space-y-0.5"
                      >
                        <span className="font-semibold text-neutral-200 block">
                          {st.title}
                        </span>
                        <span className="text-neutral-400 block">
                          {st.description}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                <button
                  type="button"
                  className="skeleton-btn-primary text-xs w-full"
                >
                  Start Track Roadmap
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
