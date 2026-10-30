import { Link } from "react-router-dom";
import { site } from "@/data/site";
import Logo from "./Logo";
import Icon from "@/components/ui/Icon";

const explore = [
  { label: "About", to: "/about" },
  { label: "What We Do", to: "/what-we-do" },
  { label: "Team & Alumni", to: "/team" },
  { label: "Stories", to: "/stories" },
  { label: "Join ShARE", to: "/join" },
];

const linkCls =
  "text-sm text-sage transition-colors duration-300 hover:text-cream";

export default function Footer() {
  return (
    <footer className="border-t border-edge bg-black">
      <div className="container-x pb-10 pt-16 md:pt-20">
        <div className="grid gap-12 md:grid-cols-[1.6fr_1fr_1fr_1fr]">
          <div>
            <Logo />
            <p className="mt-6 text-sm text-sage">Do Well. Do Good.</p>
            <p className="mt-3 max-w-xs text-sm leading-relaxed text-sage">
              Part of the Do Well Do Good (DWDG) Future Leaders Programme.{" "}
              <span className="mt-1.5 inline-block rounded-md border border-dashed border-edge-2 px-2 py-0.5 text-xs text-sage-2">
                DWDG logo
              </span>
            </p>
          </div>

          <nav aria-label="Explore">
            <h2 className="mb-5 text-sm font-semibold text-cream">Explore</h2>
            <ul className="space-y-3">
              {explore.map((item) => (
                <li key={item.to}>
                  <Link to={item.to} className={linkCls}>
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Contact">
            <h2 className="mb-5 text-sm font-semibold text-cream">Contact</h2>
            <ul className="space-y-3">
              <li>
                <Link to="/contact" className={linkCls}>
                  Contact form
                </Link>
              </li>
              <li>
                <a href={`mailto:${site.email}`} className={`${linkCls} break-all`}>
                  {site.email}
                </a>
              </li>
              <li>
                <Link to="/contact?type=partner" className={linkCls}>
                  Partner with us
                </Link>
              </li>
            </ul>
          </nav>

          <nav aria-label="Follow">
            <h2 className="mb-5 text-sm font-semibold text-cream">Follow</h2>
            <ul className="space-y-3">
              {site.socials.map((s) => (
                <li key={s.label}>
                  <a
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`group inline-flex items-center gap-1.5 ${linkCls}`}
                  >
                    {s.label}
                    <span className="arrow-slide text-sage-2 group-hover:text-lime">
                      <span className="inline-flex">
                        <Icon name="arrowUpRight" className="h-3 w-3" strokeWidth={2} />
                      </span>
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <div className="mt-16 flex flex-col gap-2 border-t border-edge pt-6 text-xs text-sage-2 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} ShARE IIT Bombay</p>
        </div>
      </div>
    </footer>
  );
}
