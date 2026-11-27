import type { ReactNode } from "react";
import { Link } from "react-router-dom";
import PartnerButton from "@/components/sections/PartnerDialog";
import { nav, site } from "@/data/site";
import Logo, { UgacLogo } from "./Logo";

/** Brand glyphs for the social icons. */
const SOCIAL_ICONS: Record<string, ReactNode> = {
  LinkedIn: (
    <path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5zM3 9.75h4v11H3zm7 0h3.8v1.5h.05c.53-1 1.84-1.75 3.65-1.75 3.9 0 4.5 2.4 4.5 5.6v5.65h-4v-5c0-1.2 0-2.75-1.7-2.75s-1.95 1.3-1.95 2.65v5.1h-4z" />
  ),
  Instagram: (
    <path d="M12 7.3a4.7 4.7 0 1 0 0 9.4 4.7 4.7 0 0 0 0-9.4zm0 7.75a3.05 3.05 0 1 1 0-6.1 3.05 3.05 0 0 1 0 6.1zM16.9 6a1.1 1.1 0 1 0 0 2.2 1.1 1.1 0 0 0 0-2.2zM12 3.6c2.73 0 3.06 0 4.13.06 1 .05 1.53.21 1.89.35.48.18.82.4 1.18.76.36.36.58.7.76 1.18.14.36.3.9.35 1.89.05 1.07.06 1.4.06 4.13s0 3.06-.06 4.13c-.05 1-.21 1.53-.35 1.89-.18.48-.4.82-.76 1.18-.36.36-.7.58-1.18.76-.36.14-.9.3-1.89.35-1.07.05-1.4.06-4.13.06s-3.06 0-4.13-.06c-1-.05-1.53-.21-1.89-.35a3.15 3.15 0 0 1-1.18-.76 3.15 3.15 0 0 1-.76-1.18c-.14-.36-.3-.9-.35-1.89C3.61 15.06 3.6 14.73 3.6 12s0-3.06.06-4.13c.05-1 .21-1.53.35-1.89.18-.48.4-.82.76-1.18.36-.36.7-.58 1.18-.76.36-.14.9-.3 1.89-.35C8.94 3.61 9.27 3.6 12 3.6zM12 2c-2.72 0-3.06.01-4.12.06-1.07.05-1.8.22-2.43.46-.66.26-1.22.6-1.77 1.16-.56.55-.9 1.11-1.16 1.77-.24.64-.41 1.36-.46 2.43C2.01 8.94 2 9.28 2 12s.01 3.06.06 4.12c.05 1.07.22 1.8.46 2.43.26.66.6 1.22 1.16 1.77.55.56 1.11.9 1.77 1.16.64.24 1.36.41 2.43.46 1.06.05 1.4.06 4.12.06s3.06-.01 4.12-.06c1.07-.05 1.8-.22 2.43-.46a4.9 4.9 0 0 0 1.77-1.16c.56-.55.9-1.11 1.16-1.77.24-.64.41-1.36.46-2.43.05-1.06.06-1.4.06-4.12s-.01-3.06-.06-4.12c-.05-1.07-.22-1.8-.46-2.43a4.9 4.9 0 0 0-1.16-1.77 4.9 4.9 0 0 0-1.77-1.16c-.64-.24-1.36-.41-2.43-.46C15.06 2.01 14.72 2 12 2z" />
  ),
  Facebook: (
    <path d="M13.5 21.5v-8h2.7l.4-3.1h-3.1v-2c0-.9.25-1.5 1.55-1.5h1.65V4.1c-.29-.04-1.27-.12-2.4-.12-2.38 0-4 1.45-4 4.1v2.32H7.6v3.1h2.7v8z" />
  ),
};

/** The footer's own links: the top-level pages, then Join and Contact. */
const FOOTER_LINKS = [
  ...nav.map(({ label, to }) => ({ label, to })),
  { label: "Join ShARE", to: "/join" },
  { label: "Contact", to: "/contact" },
];

/**
 * The shared footer on every page: the closing call to action from Home,
 * then a compact footer with both logos, the pages, contact details and
 * social links.
 */
export default function Footer() {
  return (
    <footer>
      {/* closing call to action */}
      <section aria-labelledby="footer-cta" className="container-x pb-16 md:pb-24">
        <div className="relative overflow-hidden rounded-3xl bg-lime px-7 py-12 text-black md:px-14 md:py-16">
          <div className="grid gap-10 md:grid-cols-[1.4fr_auto] md:items-end">
            <div>
              <h2 id="footer-cta" className="display-lg max-w-2xl text-black">
                Ready to be part of it?
              </h2>
              <p className="mt-4 max-w-xl text-lg text-black/75 md:text-xl">
                Join the next batch, or work with our team on your project.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Link to="/join" className="btn btn-dark">
                <span>Join ShARE</span>
              </Link>
              <PartnerButton className="btn btn-outline-dark">Partner with us</PartnerButton>
            </div>
          </div>
        </div>
      </section>

      {/* compact footer */}
      <div className="border-t border-edge bg-ink-2">
        <div className="container-x py-12 md:py-14">
          <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-[1.1fr_0.8fr_1.2fr_auto]">
            <div className="flex items-center gap-6">
              <Logo imgClassName="h-14" />
              <span aria-hidden="true" className="h-12 w-px bg-edge-2" />
              <UgacLogo className="h-11" />
            </div>

            <nav aria-label="Footer">
              <ul className="grid grid-cols-2 gap-x-6 gap-y-2.5 text-sm">
                {FOOTER_LINKS.map((link) => (
                  <li key={link.to}>
                    <Link to={link.to} className="text-sage transition-colors duration-300 hover:text-cream">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>

            <div className="text-sm">
              <h2 className="font-display text-lg font-bold text-cream">Connect With Us</h2>
              <a
                href={`mailto:${site.email}`}
                className="mt-3 block break-all text-cream underline decoration-lime decoration-2 underline-offset-4 transition-colors duration-300 hover:text-accent"
              >
                {site.email}
              </a>
              <ul className="mt-3 space-y-1 text-sage">
                {site.phones.map((ph) => (
                  <li key={ph.number}>
                    {ph.name}:{" "}
                    <a
                      href={`tel:${ph.number.replace(/\s/g, "")}`}
                      className="text-cream transition-colors duration-300 hover:text-accent"
                    >
                      {ph.number}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <ul className="flex gap-2.5" aria-label="Social media">
              {site.socials.map((s) => (
                <li key={s.label}>
                  <a
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`ShARE IIT Bombay on ${s.label}`}
                    className="grid h-10 w-10 place-items-center rounded-full border border-edge-2 text-cream transition-colors duration-300 hover:border-lime hover:bg-lime hover:text-black"
                  >
                    <svg viewBox="0 0 24 24" className="h-[17px] w-[17px]" fill="currentColor" aria-hidden="true">
                      {SOCIAL_ICONS[s.label]}
                    </svg>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <p className="mt-12 border-t border-edge pt-6 text-xs text-sage-2">
            © {new Date().getFullYear()} ShARE IIT Bombay
          </p>
        </div>
      </div>
    </footer>
  );
}
