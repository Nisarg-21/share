import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X } from "lucide-react";
import { clubConfig } from "@/data/clubConfig";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/competitions", label: "Events" },
  { href: "/resources", label: "Resources" },
  { href: "/team", label: "Team" },
  { href: "/blogs", label: "Blog" },
  { href: "/announcements", label: "Announcements" },
  { href: "/investment-team", label: "Divisions" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-colors duration-200 ${
          scrolled
            ? "bg-neutral-950/90 backdrop-blur-md border-b border-neutral-800"
            : "bg-neutral-950/60 backdrop-blur-sm border-b border-neutral-900"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          {/* Brand / Logo Placeholder */}
          <Link to="/" className="flex items-center gap-3">
            <div className="w-8 h-8 rounded bg-neutral-800 border border-neutral-700 flex items-center justify-center font-bold text-xs text-neutral-200">
              {clubConfig.acronym}
            </div>
            <div>
              <span className="font-bold text-sm sm:text-base text-neutral-100 block leading-tight">
                {clubConfig.shortName}
              </span>
              <span className="text-[11px] text-neutral-400 block leading-tight">
                {clubConfig.institution}
              </span>
            </div>
          </Link>

          {/* Desktop Nav Links */}
          <nav className="hidden lg:flex items-center gap-1">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                to={link.href}
                className={`px-3 py-1.5 rounded-md text-sm font-medium transition-colors ${
                  isActive(link.href)
                    ? "bg-neutral-800 text-neutral-100 font-semibold"
                    : "text-neutral-400 hover:text-neutral-200 hover:bg-neutral-900"
                }`}
              >
                {link.label}
              </Link>
            ))}
          </nav>

          {/* Desktop CTA */}
          <div className="hidden lg:flex items-center gap-3">
            <Link
              to="/sponsors"
              className="px-3.5 py-1.5 text-xs font-semibold uppercase tracking-wider bg-neutral-800 hover:bg-neutral-700 text-neutral-200 border border-neutral-700 rounded-md transition-colors"
            >
              Partner
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            type="button"
            onClick={() => setOpen(!open)}
            className="lg:hidden p-2 text-neutral-400 hover:text-neutral-100 hover:bg-neutral-800 rounded-md transition-colors"
            aria-label="Toggle navigation menu"
          >
            {open ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </header>

      {/* Mobile Menu Dropdown */}
      {open && (
        <div className="fixed inset-0 z-40 lg:hidden pt-16 bg-neutral-950/95 backdrop-blur-lg flex flex-col p-6 overflow-y-auto">
          <nav className="flex flex-col gap-2 mt-4">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                to={link.href}
                onClick={() => setOpen(false)}
                className={`px-4 py-3 rounded-lg text-base font-medium transition-colors ${
                  isActive(link.href)
                    ? "bg-neutral-800 text-neutral-100 font-semibold"
                    : "text-neutral-400 hover:text-neutral-200 hover:bg-neutral-900"
                }`}
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <div className="mt-6 pt-6 border-t border-neutral-800">
            <Link
              to="/sponsors"
              onClick={() => setOpen(false)}
              className="w-full block text-center py-3 text-sm font-semibold uppercase tracking-wider bg-neutral-800 hover:bg-neutral-700 text-neutral-200 border border-neutral-700 rounded-lg transition-colors"
            >
              Partner With Us
            </Link>
          </div>
        </div>
      )}
    </>
  );
}
