import { Link } from "react-router-dom";
import {
  ArrowRight,
  Trophy,
  Users,
  Layers,
  Sparkles,
  Building2,
  FileText,
  CheckCircle2,
} from "lucide-react";
import { clubConfig } from "@/data/clubConfig";
import { eventsData } from "@/data/events";
import { blogPosts } from "@/data/blogs";
import { sponsors } from "@/data/sponsors";

export default function HomePage() {
  const featuredEvents = eventsData.slice(0, 3);
  const latestBlogs = blogPosts.slice(0, 3);

  const domains = [
    {
      title: "Lorem Focus Domain One",
      desc: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
      tags: ["Topic A", "Topic B", "Topic C"],
    },
    {
      title: "Lorem Focus Domain Two",
      desc: "Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.",
      tags: ["Topic D", "Topic E", "Topic F"],
    },
    {
      title: "Lorem Focus Domain Three",
      desc: "Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur.",
      tags: ["Topic G", "Topic H", "Topic I"],
    },
    {
      title: "Lorem Focus Domain Four",
      desc: "Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.",
      tags: ["Topic J", "Topic K", "Topic L"],
    },
    {
      title: "Lorem Focus Domain Five",
      desc: "Curabitur sodales ligula in libero. Sed dignissim lacinia nunc. Curabitur tortor pellentesque nibh.",
      tags: ["Topic M", "Topic N", "Topic O"],
    },
    {
      title: "Lorem Focus Domain Six",
      desc: "Morbi in sem quis dui placerat ornare. Pellentesque odio nisi, euismod in pharetra a ultricies in.",
      tags: ["Topic P", "Topic Q", "Topic R"],
    },
  ];

  return (
    <div className="flex flex-col w-full">
      {/* ================= HERO SECTION ================= */}
      <section className="relative min-h-[85vh] flex items-center justify-center px-4 sm:px-6 lg:px-8 py-20 overflow-hidden">
        {/* Meme Background Placeholder */}
        <div className="meme-bg-container">
          <img
            src={clubConfig.memes.heroBg}
            alt="Meme background placeholder"
            className="w-full h-full object-cover opacity-30"
          />
          <div className="meme-bg-overlay" />
        </div>

        {/* Hero Content */}
        <div className="relative z-10 max-w-5xl mx-auto text-center space-y-6">
          <div className="skeleton-badge mx-auto">
            <Sparkles className="w-3.5 h-3.5 text-neutral-400" />
            <span>{clubConfig.institution} · {clubConfig.acronym}</span>
          </div>

          <h1 className="text-4xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight text-neutral-100">
            Lorem Ipsum Dolor Sit Amet
          </h1>

          <p className="text-lg sm:text-xl text-neutral-400 max-w-3xl mx-auto leading-relaxed">
            {clubConfig.tagline} Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
            <Link to="/competitions" className="skeleton-btn-primary">
              <Trophy className="w-4 h-4" />
              <span>Explore Events</span>
            </Link>
            <Link to="/resources" className="skeleton-btn-secondary">
              <span>View Resources</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          {/* Quick Metrics Bar */}
          <div className="pt-8">
            <div className="skeleton-card p-6 grid grid-cols-2 md:grid-cols-4 gap-6 max-w-4xl mx-auto">
              {clubConfig.stats.map((stat) => (
                <div key={stat.label} className="text-center space-y-1">
                  <div className="text-2xl sm:text-3xl font-extrabold text-neutral-100">
                    {stat.value}
                  </div>
                  <div className="text-xs text-neutral-400 font-medium uppercase tracking-wider">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ================= ABOUT / MISSION HIGHLIGHTS ================= */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 border-t border-neutral-900 bg-neutral-950">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <div className="skeleton-badge">
                <Users className="w-3.5 h-3.5 text-neutral-400" />
                <span>About Our Society</span>
              </div>
              <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-neutral-100">
                Lorem Ipsum Dolor Sit Amet Consectetur
              </h2>
              <p className="text-neutral-400 leading-relaxed">
                Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.
              </p>
              <p className="text-neutral-400 leading-relaxed">
                Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.
              </p>
              <div>
                <Link to="/about" className="skeleton-btn-secondary">
                  <span>Read Full Story</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>

            {/* Visual Box / Placeholder Card */}
            <div className="skeleton-card p-8 relative overflow-hidden space-y-4">
              <h3 className="text-xl font-bold text-neutral-200">
                Lorem Core Pillars
              </h3>
              <ul className="space-y-3 text-sm text-neutral-400">
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-neutral-300 shrink-0 mt-0.5" />
                  <span>Lorem ipsum pillar one: Hands-on structured workshops & case studies.</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-neutral-300 shrink-0 mt-0.5" />
                  <span>Lorem ipsum pillar two: Inter-collegiate competitions with industry mentorship.</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-neutral-300 shrink-0 mt-0.5" />
                  <span>Lorem ipsum pillar three: Publications, reports, and community projects.</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* ================= FOCUS AREAS / DOMAINS ================= */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 border-t border-neutral-900 bg-neutral-900/30">
        <div className="max-w-7xl mx-auto space-y-12">
          <div className="text-center max-w-3xl mx-auto space-y-4">
            <div className="skeleton-badge mx-auto">
              <Layers className="w-3.5 h-3.5 text-neutral-400" />
              <span>What We Do</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold text-neutral-100">
              Lorem Focus Areas & Wings
            </h2>
            <p className="text-neutral-400">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Integer nec odio praesent libero sed cursus ante dapibus diam.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {domains.map((dom, index) => (
              <div key={index} className="skeleton-card p-6 space-y-4 flex flex-col justify-between">
                <div className="space-y-3">
                  <div className="w-10 h-10 rounded bg-neutral-800 border border-neutral-700 flex items-center justify-center text-neutral-300 font-bold text-sm">
                    0{index + 1}
                  </div>
                  <h3 className="text-lg font-bold text-neutral-100">
                    {dom.title}
                  </h3>
                  <p className="text-sm text-neutral-400 leading-relaxed">
                    {dom.desc}
                  </p>
                </div>

                <div className="flex flex-wrap gap-1.5 pt-2">
                  {dom.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-2 py-0.5 text-[11px] bg-neutral-800 text-neutral-400 rounded border border-neutral-700/50"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================= FEATURED EVENTS ================= */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 border-t border-neutral-900 bg-neutral-950">
        <div className="max-w-7xl mx-auto space-y-12">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div className="space-y-3">
              <div className="skeleton-badge">
                <Trophy className="w-3.5 h-3.5 text-neutral-400" />
                <span>Competitions & Events</span>
              </div>
              <h2 className="text-3xl sm:text-4xl font-bold text-neutral-100">
                Lorem Featured Initiatives
              </h2>
              <p className="text-neutral-400 max-w-xl">
                Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore.
              </p>
            </div>
            <Link to="/competitions" className="skeleton-btn-secondary shrink-0">
              <span>View All Events</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {featuredEvents.map((evt) => (
              <div key={evt.id} className="skeleton-card p-6 flex flex-col justify-between space-y-6">
                <div className="space-y-4">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-semibold px-2.5 py-1 rounded bg-neutral-800 text-neutral-300 border border-neutral-700">
                      {evt.category}
                    </span>
                    <span className="text-xs text-neutral-400">{evt.date}</span>
                  </div>

                  <h3 className="text-xl font-bold text-neutral-100">
                    {evt.title}
                  </h3>

                  <p className="text-sm text-neutral-400 line-clamp-3">
                    {evt.shortDesc}
                  </p>
                </div>

                <div className="pt-4 border-t border-neutral-800/80 flex items-center justify-between text-xs text-neutral-400">
                  <span>{evt.allowTeams ? `Teams of ${evt.maxTeamSize}` : "Individual"}</span>
                  <Link
                    to={`/competitions/${evt.slug}`}
                    className="text-neutral-200 font-semibold hover:underline inline-flex items-center gap-1"
                  >
                    Details <ArrowRight className="w-3 h-3" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================= PARTNERS / SPONSORS ================= */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 border-t border-neutral-900 bg-neutral-900/20">
        <div className="max-w-7xl mx-auto space-y-10">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div className="space-y-3">
              <div className="skeleton-badge">
                <Building2 className="w-3.5 h-3.5 text-neutral-400" />
                <span>Our Collaborators</span>
              </div>
              <h2 className="text-3xl sm:text-4xl font-bold text-neutral-100">
                Lorem Partners & Sponsors
              </h2>
            </div>
            <Link to="/sponsors" className="skeleton-btn-secondary shrink-0">
              <span>Partner With Us</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
            {sponsors.map((sp) => (
              <div
                key={sp.id}
                className="skeleton-card p-6 flex items-center justify-center text-center font-bold text-neutral-400 text-sm tracking-wider border-neutral-800 min-h-[90px]"
              >
                {sp.logoText}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================= LATEST BLOGS ================= */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 border-t border-neutral-900 bg-neutral-950">
        <div className="max-w-7xl mx-auto space-y-10">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div className="space-y-3">
              <div className="skeleton-badge">
                <FileText className="w-3.5 h-3.5 text-neutral-400" />
                <span>Insights & Publications</span>
              </div>
              <h2 className="text-3xl sm:text-4xl font-bold text-neutral-100">
                Lorem Latest Articles
              </h2>
            </div>
            <Link to="/blogs" className="skeleton-btn-secondary shrink-0">
              <span>All Articles</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {latestBlogs.map((post) => (
              <div key={post.id} className="skeleton-card p-6 flex flex-col justify-between space-y-4">
                <div className="space-y-3">
                  <div className="flex items-center justify-between text-xs text-neutral-400">
                    <span>{post.tag}</span>
                    <span>{post.date}</span>
                  </div>
                  <h3 className="text-lg font-bold text-neutral-100">
                    {post.title}
                  </h3>
                  <p className="text-sm text-neutral-400 line-clamp-3">
                    {post.excerpt}
                  </p>
                </div>
                <div className="pt-4 border-t border-neutral-800">
                  <Link
                    to={`/blogs/${post.slug}`}
                    className="text-xs font-semibold text-neutral-200 hover:underline inline-flex items-center gap-1"
                  >
                    Read Post <ArrowRight className="w-3 h-3" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================= CALL TO ACTION ================= */}
      <section className="relative py-24 px-4 sm:px-6 lg:px-8 border-t border-neutral-900 bg-neutral-950 overflow-hidden">
        {/* Meme background placeholder */}
        <div className="meme-bg-container">
          <img
            src={clubConfig.memes.ctaBg}
            alt="Meme background placeholder"
            className="w-full h-full object-cover opacity-20"
          />
          <div className="meme-bg-overlay" />
        </div>

        <div className="relative z-10 max-w-3xl mx-auto text-center space-y-6">
          <div className="skeleton-badge mx-auto">
            <span>Join the Community</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-neutral-100 tracking-tight">
            Lorem Ready To Get Involved?
          </h2>
          <p className="text-neutral-400 text-base sm:text-lg leading-relaxed">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
            <Link to="/competitions" className="skeleton-btn-primary">
              <Trophy className="w-4 h-4" />
              <span>Explore Events</span>
            </Link>
            <Link to="/team" className="skeleton-btn-secondary">
              <Users className="w-4 h-4" />
              <span>Meet the Team</span>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
