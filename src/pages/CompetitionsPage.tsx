import { useState } from "react";
import { Link } from "react-router-dom";
import {
  Trophy,
  Calendar,
  MapPin,
  ArrowRight,
  Sparkles,
} from "lucide-react";
import { eventsData, type EventItem } from "@/data/events";
import { clubConfig } from "@/data/clubConfig";

const statusConfig: Record<
  EventItem["status"],
  { label: string; badgeClass: string }
> = {
  active: {
    label: "Registrations Open",
    badgeClass: "bg-emerald-950 text-emerald-300 border-emerald-800",
  },
  upcoming: {
    label: "Upcoming",
    badgeClass: "bg-amber-950 text-amber-300 border-amber-800",
  },
  past: {
    label: "Concluded",
    badgeClass: "bg-neutral-800 text-neutral-400 border-neutral-700",
  },
};

export default function CompetitionsPage() {
  const [filter, setFilter] = useState<string>("all");

  const filterTabs = [
    { id: "all", label: "All Events" },
    { id: "active", label: "Open Now" },
    { id: "upcoming", label: "Upcoming" },
    { id: "past", label: "Past" },
  ];

  const filteredEvents =
    filter === "all"
      ? eventsData
      : eventsData.filter((evt) => evt.status === filter);

  const spotlightEvent = eventsData.find((e) => e.status === "active") || eventsData[0];

  return (
    <div className="flex flex-col w-full">
      {/* ================= HERO ================= */}
      <section className="relative min-h-[55vh] flex items-center justify-center px-4 sm:px-6 lg:px-8 py-20 overflow-hidden">
        <div className="meme-bg-container">
          <img
            src={clubConfig.memes.eventsBg}
            alt="Meme background placeholder"
            className="w-full h-full object-cover opacity-25"
          />
          <div className="meme-bg-overlay" />
        </div>

        <div className="relative z-10 max-w-4xl mx-auto text-center space-y-4">
          <div className="skeleton-badge mx-auto">
            <Trophy className="w-3.5 h-3.5" />
            <span>Competitions & Workshops</span>
          </div>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-neutral-100">
            Events & Competitions
          </h1>
          <p className="text-base sm:text-xl text-neutral-400 max-w-2xl mx-auto leading-relaxed">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.
          </p>
        </div>
      </section>

      {/* ================= SPOTLIGHT FEATURED EVENT ================= */}
      {spotlightEvent && (
        <section className="py-12 px-4 sm:px-6 lg:px-8 border-t border-neutral-900 bg-neutral-950">
          <div className="max-w-7xl mx-auto">
            <div className="skeleton-card p-8 sm:p-10 border-neutral-700 space-y-6">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-2">
                  <span className="skeleton-badge">
                    <Sparkles className="w-3 h-3 text-neutral-300" /> Featured Spotlight
                  </span>
                  <span
                    className={`text-xs px-2.5 py-1 rounded border font-semibold ${
                      statusConfig[spotlightEvent.status].badgeClass
                    }`}
                  >
                    {statusConfig[spotlightEvent.status].label}
                  </span>
                </div>
                <span className="text-sm text-neutral-400 flex items-center gap-1.5">
                  <Calendar className="w-4 h-4" /> {spotlightEvent.date}
                </span>
              </div>

              <div className="space-y-3">
                <h2 className="text-2xl sm:text-4xl font-extrabold text-neutral-100">
                  {spotlightEvent.title}
                </h2>
                <p className="text-neutral-400 text-base max-w-3xl leading-relaxed">
                  {spotlightEvent.shortDesc}
                </p>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-4 border-t border-neutral-800 text-sm">
                <div>
                  <span className="block text-xs text-neutral-500 uppercase">Category</span>
                  <span className="font-semibold text-neutral-200">{spotlightEvent.category}</span>
                </div>
                <div>
                  <span className="block text-xs text-neutral-500 uppercase">Venue</span>
                  <span className="font-semibold text-neutral-200">{spotlightEvent.venue}</span>
                </div>
                <div>
                  <span className="block text-xs text-neutral-500 uppercase">Team Format</span>
                  <span className="font-semibold text-neutral-200">
                    {spotlightEvent.allowTeams ? `Teams of ${spotlightEvent.maxTeamSize}` : "Individual"}
                  </span>
                </div>
                <div>
                  <span className="block text-xs text-neutral-500 uppercase">Prize Pool</span>
                  <span className="font-semibold text-neutral-200">{spotlightEvent.prizePool || "Goodies & Certificates"}</span>
                </div>
              </div>

              <div className="pt-2 flex flex-wrap gap-4">
                <Link
                  to={`/competitions/${spotlightEvent.slug}`}
                  className="skeleton-btn-primary"
                >
                  <span>View Details & Register</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* ================= ALL EVENTS EXPLORER ================= */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 border-t border-neutral-900 bg-neutral-900/20">
        <div className="max-w-7xl mx-auto space-y-10">
          {/* Tabs */}
          <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2">
            {filterTabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setFilter(tab.id)}
                className={`px-4 py-2 rounded-lg text-xs font-semibold uppercase tracking-wider transition-colors cursor-pointer ${
                  filter === tab.id
                    ? "bg-neutral-100 text-neutral-950 font-bold"
                    : "bg-neutral-900 text-neutral-400 hover:text-neutral-200 border border-neutral-800"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {/* Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredEvents.map((evt) => (
              <div
                key={evt.id}
                className="skeleton-card p-6 flex flex-col justify-between space-y-6"
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={`text-xs px-2.5 py-0.5 rounded border font-semibold ${
                        statusConfig[evt.status].badgeClass
                      }`}
                    >
                      {statusConfig[evt.status].label}
                    </span>
                    <span className="text-xs text-neutral-400">{evt.date}</span>
                  </div>

                  <h3 className="text-xl font-bold text-neutral-100">
                    {evt.title}
                  </h3>

                  <p className="text-sm text-neutral-400 leading-relaxed line-clamp-3">
                    {evt.shortDesc}
                  </p>

                  <div className="space-y-1.5 pt-2 text-xs text-neutral-400 border-t border-neutral-800/60">
                    <div className="flex items-center justify-between">
                      <span className="flex items-center gap-1">
                        <MapPin className="w-3.5 h-3.5" /> {evt.venue}
                      </span>
                      <span>{evt.category}</span>
                    </div>
                  </div>
                </div>

                <div className="pt-4 border-t border-neutral-800 flex items-center justify-between">
                  <span className="text-xs text-neutral-400">
                    {evt.allowTeams ? `Teams up to ${evt.maxTeamSize}` : "Individual"}
                  </span>
                  <Link
                    to={`/competitions/${evt.slug}`}
                    className="text-xs font-semibold text-neutral-200 hover:underline inline-flex items-center gap-1"
                  >
                    Details <ArrowRight className="w-3 h-3" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
