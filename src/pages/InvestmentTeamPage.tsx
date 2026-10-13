import { Link } from "react-router-dom";
import {
  FileText,
  ArrowRight,
  Users,
  Sparkles,
  CheckCircle2,
} from "lucide-react";
import { divisions } from "@/data/divisions";
import { clubConfig } from "@/data/clubConfig";

export default function InvestmentTeamPage() {
  const reports = [
    {
      title: "Lorem Sector Deep-Dive Report 2025",
      division: "Division One",
      date: "October 2025",
    },
    {
      title: "Lorem Algorithmic Strategy & Risk Whitepaper",
      division: "Division Two",
      date: "September 2025",
    },
    {
      title: "Lorem Early Stage Innovation Landscape",
      division: "Division Three",
      date: "August 2025",
    },
    {
      title: "Lorem Annual Project Compilation & Thesis",
      division: "Division One",
      date: "July 2025",
    },
  ];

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
            <Sparkles className="w-3.5 h-3.5" />
            <span>Research & Special Teams</span>
          </div>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-neutral-100">
            Specialized Divisions
          </h1>
          <p className="text-base sm:text-xl text-neutral-400 max-w-2xl mx-auto leading-relaxed">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.
          </p>
        </div>
      </section>

      {/* ================= DIVISIONS OVERVIEW ================= */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 border-t border-neutral-900 bg-neutral-950">
        <div className="max-w-7xl mx-auto space-y-16">
          <div className="text-center max-w-3xl mx-auto space-y-3">
            <h2 className="text-3xl font-bold text-neutral-100">
              Our Core Divisions
            </h2>
            <p className="text-neutral-400 text-sm">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit sed do eiusmod.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {divisions.map((div, idx) => (
              <div
                key={div.id}
                className="skeleton-card p-8 flex flex-col justify-between space-y-6"
              >
                <div className="space-y-4">
                  <div className="w-10 h-10 rounded bg-neutral-800 border border-neutral-700 flex items-center justify-center font-bold text-sm text-neutral-200">
                    0{idx + 1}
                  </div>
                  <h3 className="text-xl font-bold text-neutral-100">
                    {div.name}
                  </h3>
                  <p className="text-sm text-neutral-400 leading-relaxed">
                    {div.fullDesc}
                  </p>

                  <div className="space-y-2 pt-2">
                    <h4 className="text-xs font-bold uppercase tracking-wider text-neutral-300">
                      Focus Areas:
                    </h4>
                    <ul className="space-y-1 text-xs text-neutral-400">
                      {div.focusAreas.map((fa, i) => (
                        <li key={i} className="flex items-start gap-2">
                          <CheckCircle2 className="w-3.5 h-3.5 text-neutral-400 shrink-0 mt-0.5" />
                          <span>{fa}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="pt-4 border-t border-neutral-800 space-y-2 text-xs text-neutral-400">
                  <div className="flex justify-between">
                    <span className="font-semibold text-neutral-300">Lead:</span>
                    <span>{div.teamLead}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================= PUBLICATIONS & REPORTS ================= */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 border-t border-neutral-900 bg-neutral-900/30">
        <div className="max-w-5xl mx-auto space-y-10">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div className="space-y-2">
              <div className="skeleton-badge">
                <FileText className="w-3.5 h-3.5" />
                <span>Publications</span>
              </div>
              <h2 className="text-3xl font-bold text-neutral-100">
                Lorem Reports & Deliverables
              </h2>
            </div>
            <Link to="/resources" className="skeleton-btn-secondary shrink-0">
              <span>View All Resources</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="space-y-4">
            {reports.map((rep, idx) => (
              <div
                key={idx}
                className="skeleton-card p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
              >
                <div className="space-y-1">
                  <span className="text-xs font-semibold px-2 py-0.5 rounded bg-neutral-800 text-neutral-300 border border-neutral-700">
                    {rep.division}
                  </span>
                  <h3 className="text-lg font-bold text-neutral-100 mt-2">
                    {rep.title}
                  </h3>
                  <p className="text-xs text-neutral-400">Published {rep.date}</p>
                </div>
                <button
                  type="button"
                  className="skeleton-btn-secondary text-xs shrink-0 self-start sm:self-center"
                >
                  Download PDF
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================= CTA ================= */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 border-t border-neutral-900 bg-neutral-950 text-center">
        <div className="max-w-2xl mx-auto space-y-6">
          <h2 className="text-2xl sm:text-3xl font-bold text-neutral-100">
            Interested in Joining a Division?
          </h2>
          <p className="text-neutral-400 text-sm">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit sed do eiusmod tempor incididunt ut labore.
          </p>
          <div className="flex justify-center gap-4">
            <Link to="/team" className="skeleton-btn-primary">
              <Users className="w-4 h-4" />
              <span>Contact Division Leads</span>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
