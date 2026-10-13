import { useState } from "react";
import { Mail, Phone, Linkedin, Users } from "lucide-react";
import { teamMembers, type TeamMember } from "@/data/team";
import { clubConfig } from "@/data/clubConfig";

export default function TeamPage() {
  const [activeCategory, setActiveCategory] = useState<string>("all");

  const categories = [
    { id: "all", label: "All Members" },
    { id: "manager", label: "Leadership" },
    { id: "convener", label: "Core Team" },
    { id: "coordinator", label: "Coordinators" },
  ];

  const filteredMembers =
    activeCategory === "all"
      ? teamMembers
      : teamMembers.filter((m) => m.category === activeCategory);

  const managers = teamMembers.filter((m) => m.category === "manager");
  const conveners = teamMembers.filter((m) => m.category === "convener");
  const coordinators = teamMembers.filter((m) => m.category === "coordinator");

  return (
    <div className="flex flex-col w-full">
      {/* ================= HERO ================= */}
      <section className="relative min-h-[55vh] flex items-center justify-center px-4 sm:px-6 lg:px-8 py-20 overflow-hidden">
        <div className="meme-bg-container">
          <img
            src={clubConfig.memes.teamBg}
            alt="Meme background placeholder"
            className="w-full h-full object-cover opacity-25"
          />
          <div className="meme-bg-overlay" />
        </div>

        <div className="relative z-10 max-w-4xl mx-auto text-center space-y-4">
          <div className="skeleton-badge mx-auto">
            <Users className="w-3.5 h-3.5" />
            <span>The People</span>
          </div>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-neutral-100">
            Meet the Team
          </h1>
          <p className="text-base sm:text-xl text-neutral-400 max-w-2xl mx-auto leading-relaxed">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.
          </p>
        </div>
      </section>

      {/* ================= TEAM SECTIONS ================= */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 border-t border-neutral-900 bg-neutral-950">
        <div className="max-w-7xl mx-auto space-y-16">
          {/* Category Filter Pills */}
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

          {/* If filtering, show unified grid */}
          {activeCategory !== "all" ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {filteredMembers.map((member) => (
                <MemberCard key={member.id} member={member} />
              ))}
            </div>
          ) : (
            <div className="space-y-16">
              {/* Leadership / Managers */}
              <div className="space-y-8">
                <div className="text-center space-y-2">
                  <div className="skeleton-badge mx-auto">Executive</div>
                  <h2 className="text-2xl sm:text-3xl font-bold text-neutral-100">
                    Leadership & Heads
                  </h2>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 max-w-3xl mx-auto">
                  {managers.map((member) => (
                    <MemberCard key={member.id} member={member} />
                  ))}
                </div>
              </div>

              {/* Core Team / Conveners */}
              <div className="space-y-8 pt-8 border-t border-neutral-900">
                <div className="text-center space-y-2">
                  <div className="skeleton-badge mx-auto">Core Team</div>
                  <h2 className="text-2xl sm:text-3xl font-bold text-neutral-100">
                    Conveners & Leads
                  </h2>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                  {conveners.map((member) => (
                    <MemberCard key={member.id} member={member} />
                  ))}
                </div>
              </div>

              {/* Coordinators */}
              <div className="space-y-8 pt-8 border-t border-neutral-900">
                <div className="text-center space-y-2">
                  <div className="skeleton-badge mx-auto">Operations</div>
                  <h2 className="text-2xl sm:text-3xl font-bold text-neutral-100">
                    Coordinators & Executives
                  </h2>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                  {coordinators.map((member) => (
                    <MemberCard key={member.id} member={member} />
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}

function MemberCard({ member }: { member: TeamMember }) {
  return (
    <div className="skeleton-card p-6 flex flex-col items-center text-center space-y-4">
      {/* Avatar Placeholder */}
      <div className="relative w-24 h-24 rounded-full overflow-hidden bg-neutral-800 border-2 border-neutral-700">
        <img
          src={member.photo}
          alt={member.name}
          className="w-full h-full object-cover"
        />
      </div>

      <div className="space-y-1">
        <h3 className="font-bold text-base sm:text-lg text-neutral-100">
          {member.name}
        </h3>
        <p className="text-xs sm:text-sm text-neutral-400 font-medium">
          {member.role}
        </p>
        {member.subTeam && (
          <span className="inline-block mt-1 px-2 py-0.5 text-[10px] rounded bg-neutral-800 text-neutral-300 border border-neutral-700/60 uppercase tracking-wider">
            {member.subTeam}
          </span>
        )}
      </div>

      {member.bio && (
        <p className="text-xs text-neutral-400 line-clamp-2">
          {member.bio}
        </p>
      )}

      {/* Social / Contact */}
      <div className="flex items-center gap-3 pt-2 text-neutral-400">
        {member.phone && (
          <a
            href={`tel:${member.phone}`}
            aria-label="Phone"
            className="hover:text-neutral-200 transition-colors"
          >
            <Phone className="w-3.5 h-3.5" />
          </a>
        )}
        <a
          href={`mailto:${member.email}`}
          aria-label="Email"
          className="hover:text-neutral-200 transition-colors"
        >
          <Mail className="w-3.5 h-3.5" />
        </a>
        <a
          href={member.linkedin}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="LinkedIn"
          className="hover:text-neutral-200 transition-colors"
        >
          <Linkedin className="w-3.5 h-3.5" />
        </a>
      </div>
    </div>
  );
}
