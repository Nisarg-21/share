import { Link } from "react-router-dom";
import {
  Target,
  Globe,
  Award,
  BookOpen,
  Users,
  Compass,
  Sparkles,
  Trophy,
} from "lucide-react";
import { clubConfig } from "@/data/clubConfig";

export default function AboutPage() {
  const initiatives = [
    {
      title: "Lorem Educational Initiatives",
      desc: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
      icon: BookOpen,
    },
    {
      title: "Lorem Competitions & Challenges",
      desc: "Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.",
      icon: Trophy,
    },
    {
      title: "Lorem Industry & Alumni Outreach",
      desc: "Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur.",
      icon: Globe,
    },
    {
      title: "Lorem Research & Publications",
      desc: "Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.",
      icon: Award,
    },
  ];

  const milestones = [
    {
      year: "2023",
      title: "Lorem Founding & Inception",
      desc: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Integer nec odio praesent libero.",
    },
    {
      year: "2024",
      title: "Lorem First Inter-Collegiate Symposium",
      desc: "Curabitur sodales ligula in libero. Sed dignissim lacinia nunc curabitur tortor.",
    },
    {
      year: "2025",
      title: "Lorem Expanded Research Wings & 2000+ Members",
      desc: "Morbi in sem quis dui placerat ornare. Pellentesque odio nisi, euismod in pharetra a.",
    },
  ];

  return (
    <div className="flex flex-col w-full">
      {/* ================= HERO ================= */}
      <section className="relative min-h-[60vh] flex items-center justify-center px-4 sm:px-6 lg:px-8 py-20 overflow-hidden">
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
            <Sparkles className="w-3.5 h-3.5" />
            <span>About Us</span>
          </div>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-neutral-100">
            About Lorem Club Society
          </h1>
          <p className="text-base sm:text-xl text-neutral-400 max-w-2xl mx-auto leading-relaxed">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.
          </p>
        </div>
      </section>

      {/* ================= WHO WE ARE ================= */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 border-t border-neutral-900 bg-neutral-950">
        <div className="max-w-4xl mx-auto space-y-8">
          <div className="skeleton-card p-8 sm:p-12 space-y-6">
            <h2 className="text-2xl sm:text-3xl font-bold text-neutral-100">
              Who We Are
            </h2>
            <div className="space-y-4 text-neutral-400 leading-relaxed text-base sm:text-lg">
              <p>
                Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.
              </p>
              <p>
                Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.
              </p>
              <p>
                Curabitur sodales ligula in libero. Sed dignissim lacinia nunc. Curabitur tortor. Pellentesque nibh. Aenean quam. In scelerisque sem at dolor. Maecenas mattis. Sed convallis tristique sem.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ================= MISSION & VISION ================= */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 border-t border-neutral-900 bg-neutral-900/30">
        <div className="max-w-7xl mx-auto space-y-10">
          <div className="text-center max-w-2xl mx-auto space-y-3">
            <h2 className="text-3xl font-bold text-neutral-100">
              Our Vision & Mission
            </h2>
            <p className="text-neutral-400 text-sm">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit sed do eiusmod.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="skeleton-card p-8 space-y-4">
              <div className="w-10 h-10 rounded bg-neutral-800 border border-neutral-700 flex items-center justify-center text-neutral-200">
                <Target className="w-5 h-5" />
              </div>
              <h3 className="text-xl font-bold text-neutral-100">
                Our Mission
              </h3>
              <p className="text-neutral-400 leading-relaxed text-sm">
                Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo.
              </p>
            </div>

            <div className="skeleton-card p-8 space-y-4">
              <div className="w-10 h-10 rounded bg-neutral-800 border border-neutral-700 flex items-center justify-center text-neutral-200">
                <Compass className="w-5 h-5" />
              </div>
              <h3 className="text-xl font-bold text-neutral-100">
                Our Vision
              </h3>
              <p className="text-neutral-400 leading-relaxed text-sm">
                Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ================= WHAT WE DO ================= */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 border-t border-neutral-900 bg-neutral-950">
        <div className="max-w-7xl mx-auto space-y-12">
          <div className="text-center max-w-3xl mx-auto space-y-3">
            <h2 className="text-3xl font-bold text-neutral-100">
              Core Activities & Initiatives
            </h2>
            <p className="text-neutral-400 text-sm">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {initiatives.map((item, i) => (
              <div key={i} className="skeleton-card p-6 space-y-3">
                <item.icon className="w-6 h-6 text-neutral-300" />
                <h3 className="text-lg font-bold text-neutral-100">
                  {item.title}
                </h3>
                <p className="text-sm text-neutral-400 leading-relaxed">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================= TIMELINE / MILESTONES ================= */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 border-t border-neutral-900 bg-neutral-900/30">
        <div className="max-w-4xl mx-auto space-y-10">
          <div className="text-center space-y-3">
            <h2 className="text-3xl font-bold text-neutral-100">
              Our Journey & Milestones
            </h2>
            <p className="text-neutral-400 text-sm">
              Lorem ipsum dolor sit amet milestone history.
            </p>
          </div>

          <div className="space-y-6">
            {milestones.map((m) => (
              <div key={m.year} className="skeleton-card p-6 flex flex-col sm:flex-row items-start gap-4">
                <div className="px-3 py-1 bg-neutral-800 border border-neutral-700 rounded text-sm font-bold text-neutral-200 shrink-0">
                  {m.year}
                </div>
                <div className="space-y-1">
                  <h3 className="text-lg font-bold text-neutral-100">
                    {m.title}
                  </h3>
                  <p className="text-sm text-neutral-400 leading-relaxed">
                    {m.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================= CTA ================= */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 border-t border-neutral-900 bg-neutral-950 text-center">
        <div className="max-w-2xl mx-auto space-y-6">
          <h2 className="text-2xl sm:text-3xl font-bold text-neutral-100">
            Want to Connect with Our Team?
          </h2>
          <p className="text-neutral-400 text-sm">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit sed do eiusmod.
          </p>
          <div className="flex justify-center gap-4">
            <Link to="/team" className="skeleton-btn-primary">
              <Users className="w-4 h-4" />
              <span>Meet the Team</span>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
