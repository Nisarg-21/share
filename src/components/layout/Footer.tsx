import { Link } from "react-router-dom";
import { Mail, Instagram, Linkedin } from "lucide-react";
import { clubConfig } from "@/data/clubConfig";

const footerLinks = [
  {
    title: "Explore",
    links: [
      { label: "About Us", href: "/about" },
      { label: "Events & Competitions", href: "/competitions" },
      { label: "Resources & Roadmaps", href: "/resources" },
      { label: "Blog & Articles", href: "/blogs" },
      { label: "Announcements", href: "/announcements" },
    ],
  },
  {
    title: "Organization",
    links: [
      { label: "Our Team", href: "/team" },
      { label: "Specialized Divisions", href: "/investment-team" },
      { label: "Partners & Sponsors", href: "/sponsors" },
    ],
  },
];

export default function Footer() {
  return (
    <footer className="bg-neutral-950 border-t border-neutral-900 text-neutral-400">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 lg:gap-12">
          {/* Brand Info */}
          <div className="md:col-span-2 space-y-4">
            <Link to="/" className="flex items-center gap-3">
              <div className="w-8 h-8 rounded bg-neutral-800 border border-neutral-700 flex items-center justify-center font-bold text-xs text-neutral-200">
                {clubConfig.acronym}
              </div>
              <div>
                <span className="font-bold text-base text-neutral-100 block">
                  {clubConfig.name}
                </span>
                <span className="text-xs text-neutral-400 block">
                  {clubConfig.institution}
                </span>
              </div>
            </Link>
            <p className="text-sm text-neutral-400 max-w-sm leading-relaxed">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.
            </p>
            {/* Social Links */}
            <div className="flex items-center gap-2 pt-2">
              <a
                href={clubConfig.socials.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="w-8 h-8 rounded bg-neutral-900 border border-neutral-800 flex items-center justify-center text-neutral-400 hover:text-neutral-100 hover:border-neutral-700 transition-colors"
              >
                <Instagram className="w-4 h-4" />
              </a>
              <a
                href={clubConfig.socials.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="w-8 h-8 rounded bg-neutral-900 border border-neutral-800 flex items-center justify-center text-neutral-400 hover:text-neutral-100 hover:border-neutral-700 transition-colors"
              >
                <Linkedin className="w-4 h-4" />
              </a>
              <a
                href={`mailto:${clubConfig.email}`}
                aria-label="Email"
                className="w-8 h-8 rounded bg-neutral-900 border border-neutral-800 flex items-center justify-center text-neutral-400 hover:text-neutral-100 hover:border-neutral-700 transition-colors"
              >
                <Mail className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Nav Columns */}
          {footerLinks.map((column) => (
            <div key={column.title} className="space-y-3">
              <h3 className="text-xs font-bold uppercase tracking-wider text-neutral-200">
                {column.title}
              </h3>
              <ul className="space-y-2 text-sm">
                {column.links.map((link) => (
                  <li key={link.href}>
                    <Link
                      to={link.href}
                      className="hover:text-neutral-100 transition-colors"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom Sub-footer */}
        <div className="mt-12 pt-8 border-t border-neutral-900 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-neutral-500">
          <p>© {new Date().getFullYear()} {clubConfig.name}. All rights reserved.</p>
          <p>Skeletal wireframe foundation built with React + Vite + TypeScript + Tailwind.</p>
        </div>
      </div>
    </footer>
  );
}
