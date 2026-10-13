import { useState } from "react";
import { Link } from "react-router-dom";
import {
  Bell,
  Calendar,
  Trophy,
  BookOpen,
  Info,
  CalendarDays,
  ArrowRight,
} from "lucide-react";
import { announcements, type Announcement } from "@/data/announcements";
import { clubConfig } from "@/data/clubConfig";

const categoryIcons: Record<Announcement["category"], typeof Trophy> = {
  competition: Trophy,
  event: CalendarDays,
  resource: BookOpen,
  general: Info,
};

export default function AnnouncementsPage() {
  const [activeCategory, setActiveCategory] = useState<string>("all");

  const categories = [
    { id: "all", label: "All Notices" },
    { id: "competition", label: "Competitions" },
    { id: "event", label: "Events" },
    { id: "resource", label: "Resources" },
    { id: "general", label: "General" },
  ];

  const filtered =
    activeCategory === "all"
      ? announcements
      : announcements.filter((a) => a.category === activeCategory);

  return (
    <div className="flex flex-col w-full">
      {/* ================= HERO ================= */}
      <section className="relative min-h-[55vh] flex items-center justify-center px-4 sm:px-6 lg:px-8 py-20 overflow-hidden">
        <div className="meme-bg-container">
          <img
            src={clubConfig.memes.heroBg}
            alt="Meme background placeholder"
            className="w-full h-full object-cover opacity-25"
          />
          <div className="meme-bg-overlay" />
        </div>

        <div className="relative z-10 max-w-4xl mx-auto text-center space-y-4">
          <div className="skeleton-badge mx-auto">
            <Bell className="w-3.5 h-3.5" />
            <span>Notice Board</span>
          </div>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-neutral-100">
            Announcements & Updates
          </h1>
          <p className="text-base sm:text-xl text-neutral-400 max-w-2xl mx-auto leading-relaxed">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.
          </p>
        </div>
      </section>

      {/* ================= ANNOUNCEMENTS LIST ================= */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 border-t border-neutral-900 bg-neutral-950">
        <div className="max-w-4xl mx-auto space-y-10">
          {/* Filter Pills */}
          <div className="flex flex-wrap items-center justify-center gap-2">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                className={`px-4 py-2 rounded-full text-xs font-semibold uppercase tracking-wider transition-colors cursor-pointer ${
                  activeCategory === cat.id
                    ? "bg-neutral-100 text-neutral-950 font-bold"
                    : "bg-neutral-900 text-neutral-400 hover:text-neutral-200 border border-neutral-800"
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>

          {/* Cards List */}
          <div className="space-y-6">
            {filtered.map((item) => {
              const Icon = categoryIcons[item.category] || Info;
              return (
                <div
                  key={item.id}
                  className="skeleton-card p-6 sm:p-8 space-y-4"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <div className="w-7 h-7 rounded bg-neutral-800 border border-neutral-700 flex items-center justify-center text-neutral-300">
                        <Icon className="w-3.5 h-3.5" />
                      </div>
                      <span className="text-xs font-semibold uppercase tracking-wider px-2 py-0.5 rounded bg-neutral-800 text-neutral-300 border border-neutral-700">
                        {item.category}
                      </span>
                      {item.important && (
                        <span className="text-xs font-bold uppercase tracking-wider px-2 py-0.5 rounded bg-rose-950 text-rose-300 border border-rose-800">
                          Important
                        </span>
                      )}
                    </div>
                    <span className="text-xs text-neutral-400 flex items-center gap-1">
                      <Calendar className="w-3.5 h-3.5" /> {item.date}
                    </span>
                  </div>

                  <h2 className="text-xl sm:text-2xl font-bold text-neutral-100">
                    {item.title}
                  </h2>

                  <p className="text-sm text-neutral-400 leading-relaxed">
                    {item.content}
                  </p>

                  {item.link && (
                    <div className="pt-2">
                      <Link
                        to={item.link}
                        className="skeleton-btn-secondary text-xs inline-flex items-center gap-1.5"
                      >
                        <span>View Details</span>
                        <ArrowRight className="w-3 h-3" />
                      </Link>
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {filtered.length === 0 && (
            <div className="text-center py-12 text-neutral-500 text-sm">
              No announcements found for this category.
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
