import { useState } from "react";
import {
  Handshake,
  CheckCircle2,
  Send,
  Users,
  Target,
  Megaphone,
} from "lucide-react";
import { sponsors, sponsorshipPerks } from "@/data/sponsors";
import { clubConfig } from "@/data/clubConfig";

export default function SponsorsPage() {
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    company: "",
    tier: "platinum",
    message: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormSubmitted(true);
  };

  const titleSponsors = sponsors.filter((s) => s.tier === "title");
  const platinumSponsors = sponsors.filter((s) => s.tier === "platinum");
  const goldSponsors = sponsors.filter((s) => s.tier === "gold");
  const otherSponsors = sponsors.filter(
    (s) => s.tier === "silver" || s.tier === "community"
  );

  return (
    <div className="flex flex-col w-full">
      {/* ================= HERO ================= */}
      <section className="relative min-h-[55vh] flex items-center justify-center px-4 sm:px-6 lg:px-8 py-20 overflow-hidden">
        <div className="meme-bg-container">
          <img
            src={clubConfig.memes.sponsorsBg}
            alt="Meme background placeholder"
            className="w-full h-full object-cover opacity-25"
          />
          <div className="meme-bg-overlay" />
        </div>

        <div className="relative z-10 max-w-4xl mx-auto text-center space-y-4">
          <div className="skeleton-badge mx-auto">
            <Handshake className="w-3.5 h-3.5" />
            <span>Corporate Relations</span>
          </div>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-neutral-100">
            Partner With Us
          </h1>
          <p className="text-base sm:text-xl text-neutral-400 max-w-2xl mx-auto leading-relaxed">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.
          </p>
        </div>
      </section>

      {/* ================= EXISTING PARTNERS ================= */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 border-t border-neutral-900 bg-neutral-950">
        <div className="max-w-7xl mx-auto space-y-16">
          <div className="text-center max-w-3xl mx-auto space-y-3">
            <h2 className="text-3xl font-bold text-neutral-100">
              Our Current & Past Collaborators
            </h2>
            <p className="text-neutral-400 text-sm">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit sed do eiusmod.
            </p>
          </div>

          {/* Title Sponsors */}
          {titleSponsors.length > 0 && (
            <div className="space-y-4">
              <div className="text-center">
                <span className="text-xs font-bold uppercase tracking-widest text-neutral-400">
                  Title Partner
                </span>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-3xl mx-auto">
                {titleSponsors.map((s) => (
                  <div
                    key={s.id}
                    className="skeleton-card p-8 text-center space-y-2 border-neutral-700 bg-neutral-900/60"
                  >
                    <span className="text-2xl font-extrabold text-neutral-100 tracking-wider">
                      {s.logoText}
                    </span>
                    {s.description && (
                      <p className="text-xs text-neutral-400">{s.description}</p>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Platinum Sponsors */}
          {platinumSponsors.length > 0 && (
            <div className="space-y-4 pt-6">
              <div className="text-center">
                <span className="text-xs font-bold uppercase tracking-widest text-neutral-400">
                  Platinum Partners
                </span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
                {platinumSponsors.map((s) => (
                  <div
                    key={s.id}
                    className="skeleton-card p-6 text-center space-y-2"
                  >
                    <span className="text-lg font-bold text-neutral-200 tracking-wider">
                      {s.logoText}
                    </span>
                    {s.description && (
                      <p className="text-xs text-neutral-400">{s.description}</p>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Gold & Community Sponsors */}
          <div className="space-y-4 pt-6">
            <div className="text-center">
              <span className="text-xs font-bold uppercase tracking-widest text-neutral-400">
                Gold & Community Partners
              </span>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 max-w-5xl mx-auto">
              {[...goldSponsors, ...otherSponsors].map((s) => (
                <div
                  key={s.id}
                  className="skeleton-card p-4 text-center flex items-center justify-center font-bold text-xs text-neutral-400 min-h-[70px]"
                >
                  {s.logoText}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ================= WHY PARTNER WITH US ================= */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 border-t border-neutral-900 bg-neutral-900/30">
        <div className="max-w-7xl mx-auto space-y-12">
          <div className="text-center max-w-3xl mx-auto space-y-3">
            <h2 className="text-3xl font-bold text-neutral-100">
              Why Collaborate With Us?
            </h2>
            <p className="text-neutral-400 text-sm">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="skeleton-card p-6 space-y-3">
              <Users className="w-6 h-6 text-neutral-300" />
              <h3 className="text-lg font-bold text-neutral-100">
                Direct Talent Access
              </h3>
              <p className="text-xs text-neutral-400 leading-relaxed">
                Lorem ipsum dolor sit amet, consectetur adipiscing elit. Direct pipeline to top students and technical talent.
              </p>
            </div>

            <div className="skeleton-card p-6 space-y-3">
              <Megaphone className="w-6 h-6 text-neutral-300" />
              <h3 className="text-lg font-bold text-neutral-100">
                Brand Visibility & Reach
              </h3>
              <p className="text-xs text-neutral-400 leading-relaxed">
                Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.
              </p>
            </div>

            <div className="skeleton-card p-6 space-y-3">
              <Target className="w-6 h-6 text-neutral-300" />
              <h3 className="text-lg font-bold text-neutral-100">
                Impact & Custom Challenges
              </h3>
              <p className="text-xs text-neutral-400 leading-relaxed">
                Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ================= SPONSORSHIP TIERS TABLE ================= */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 border-t border-neutral-900 bg-neutral-950">
        <div className="max-w-7xl mx-auto space-y-12">
          <div className="text-center max-w-3xl mx-auto space-y-3">
            <h2 className="text-3xl font-bold text-neutral-100">
              Sponsorship Packages & Perks
            </h2>
            <p className="text-neutral-400 text-sm">
              Lorem ipsum dolor sit amet tier benefits.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {sponsorshipPerks.map((pkg) => (
              <div
                key={pkg.tierName}
                className="skeleton-card p-8 flex flex-col justify-between space-y-6"
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <h3 className="text-xl font-bold text-neutral-100">
                      {pkg.tierName}
                    </h3>
                    <span className="text-xs font-bold uppercase tracking-wider px-2 py-0.5 rounded bg-neutral-800 text-neutral-300 border border-neutral-700">
                      {pkg.badge}
                    </span>
                  </div>

                  <ul className="space-y-3 text-xs text-neutral-400 pt-2 border-t border-neutral-800">
                    {pkg.perks.map((perk, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <CheckCircle2 className="w-4 h-4 text-neutral-300 shrink-0 mt-0.5" />
                        <span>{perk}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <a
                  href="#partner-form"
                  className="skeleton-btn-secondary text-xs w-full text-center"
                >
                  Inquire for {pkg.tierName}
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================= PARTNERSHIP INQUIRY FORM ================= */}
      <section id="partner-form" className="py-20 px-4 sm:px-6 lg:px-8 border-t border-neutral-900 bg-neutral-900/20">
        <div className="max-w-3xl mx-auto space-y-8">
          <div className="text-center space-y-3">
            <h2 className="text-3xl font-bold text-neutral-100">
              Connect With Our Relations Team
            </h2>
            <p className="text-neutral-400 text-sm">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Fill out the form below to initiate collaboration.
            </p>
          </div>

          <div className="skeleton-card p-8 sm:p-10">
            {formSubmitted ? (
              <div className="text-center py-10 space-y-4">
                <CheckCircle2 className="w-12 h-12 text-emerald-400 mx-auto" />
                <h3 className="text-xl font-bold text-neutral-100">
                  Thank You for Reaching Out!
                </h3>
                <p className="text-sm text-neutral-400 max-w-md mx-auto">
                  Lorem ipsum dolor sit amet inquiry received. Our corporate team will get back to you shortly.
                </p>
                <button
                  type="button"
                  onClick={() => setFormSubmitted(false)}
                  className="skeleton-btn-secondary text-xs mt-4 cursor-pointer"
                >
                  Submit Another Inquiry
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-xs font-semibold text-neutral-300 block">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) =>
                        setFormData({ ...formData, name: e.target.value })
                      }
                      placeholder="Lorem Contact Name"
                      className="skeleton-input text-xs"
                    />
                  </div>

                  <div className="space-y-2">
                    <label className="text-xs font-semibold text-neutral-300 block">
                      Corporate Email *
                    </label>
                    <input
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) =>
                        setFormData({ ...formData, email: e.target.value })
                      }
                      placeholder="contact@company.com"
                      className="skeleton-input text-xs"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-xs font-semibold text-neutral-300 block">
                      Company / Organization *
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.company}
                      onChange={(e) =>
                        setFormData({ ...formData, company: e.target.value })
                      }
                      placeholder="Lorem Enterprise Inc."
                      className="skeleton-input text-xs"
                    />
                  </div>

                  <div className="space-y-2">
                    <label className="text-xs font-semibold text-neutral-300 block">
                      Tier Interest
                    </label>
                    <select
                      value={formData.tier}
                      onChange={(e) =>
                        setFormData({ ...formData, tier: e.target.value })
                      }
                      className="skeleton-input text-xs bg-neutral-900"
                    >
                      <option value="title">Title Partner</option>
                      <option value="platinum">Platinum Partner</option>
                      <option value="gold">Gold Partner</option>
                      <option value="custom">Custom Collaboration</option>
                    </select>
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-xs font-semibold text-neutral-300 block">
                    Message / Collaboration Objectives
                  </label>
                  <textarea
                    rows={4}
                    value={formData.message}
                    onChange={(e) =>
                      setFormData({ ...formData, message: e.target.value })
                    }
                    placeholder="Lorem ipsum dolor sit amet notes or requirements..."
                    className="skeleton-input text-xs resize-none"
                  />
                </div>

                <button
                  type="submit"
                  className="skeleton-btn-primary w-full text-center flex items-center justify-center gap-2 cursor-pointer"
                >
                  <Send className="w-4 h-4" />
                  <span>Submit Partnership Inquiry</span>
                </button>
              </form>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
