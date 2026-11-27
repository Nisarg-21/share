import { useEffect, useRef, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { nav } from "@/data/site";
import Logo from "./Logo";
import Icon from "@/components/ui/Icon";
import ThemeToggle from "@/components/ui/ThemeToggle";
import { cn } from "@/lib/utils";

/**
 * Fixed header: transparent over the top of the page, a solid bar once you
 * scroll, with a panel under each tab that has children. The moon / sun
 * theme switch sits at the far right, after Join ShARE, on every screen
 * size; on phones the tabs move into a drawer.
 */
export default function Header() {
  const [condensed, setCondensed] = useState(false);
  const [openMenu, setOpenMenu] = useState<string | null>(null);
  const [drawer, setDrawer] = useState(false);
  const closeTimer = useRef<number | null>(null);
  const { pathname, hash } = useLocation();

  useEffect(() => {
    const onScroll = () => setCondensed(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  /* Route change, or a jump to a section, closes everything. */
  useEffect(() => {
    setOpenMenu(null);
    setDrawer(false);
  }, [pathname, hash]);

  useEffect(() => {
    document.body.style.overflow = drawer ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [drawer]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpenMenu(null);
        setDrawer(false);
      }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, []);

  const hoverOpen = (label: string) => {
    if (closeTimer.current) window.clearTimeout(closeTimer.current);
    setOpenMenu(label);
  };
  const hoverClose = () => {
    if (closeTimer.current) window.clearTimeout(closeTimer.current);
    closeTimer.current = window.setTimeout(() => setOpenMenu(null), 140);
  };

  const isActive = (to: string) => {
    const path = to.split("#")[0];
    return path === "/" ? pathname === "/" : pathname === path || pathname.startsWith(`${path}/`);
  };

  return (
    <header className="pointer-events-none fixed inset-x-0 top-0 z-50">
      <div
        className={cn(
          "pointer-events-auto relative z-50 border-b transition-[background-color,border-color] duration-500",
          condensed || drawer
            ? "border-edge bg-ink/90 backdrop-blur-md"
            : "border-transparent bg-transparent",
        )}
      >
      <div className="container-x">
        <div
          className={cn(
            "flex items-center gap-2 transition-[height] duration-500 ease-[cubic-bezier(.22,1,.36,1)]",
            condensed ? "h-16 md:h-20" : "h-20 md:h-24",
          )}
        >
          <Logo />

          {/* desktop tabs */}
          <nav className="ml-auto hidden items-center lg:flex" aria-label="Main">
            {nav.map((item) => {
              const open = openMenu === item.label;
              return (
                <div
                  key={item.label}
                  className="relative"
                  onPointerEnter={() => item.children && hoverOpen(item.label)}
                  onPointerLeave={hoverClose}
                >
                  <NavLink
                    to={item.to}
                    aria-expanded={item.children ? open : undefined}
                    className={cn(
                      "group relative flex items-center gap-1.5 px-4 py-2.5 text-[0.9rem] font-medium transition-colors duration-300",
                      isActive(item.to) ? "text-cream" : "text-sage hover:text-cream",
                    )}
                  >
                    {item.label}
                    {item.children && (
                      <Icon
                        name="chevron"
                        className={cn(
                          "h-3 w-3 rotate-90 opacity-60 transition-transform duration-400",
                          open && "-rotate-90 opacity-100",
                        )}
                        strokeWidth={2}
                      />
                    )}
                    <span
                      className={cn(
                        "absolute inset-x-4 bottom-0.5 h-[2px] origin-left bg-lime transition-transform duration-500 ease-[cubic-bezier(.16,1,.3,1)]",
                        isActive(item.to) || open ? "scale-x-100" : "scale-x-0",
                      )}
                    />
                  </NavLink>

                  {item.children && (
                    <div
                      className={cn(
                        "absolute left-0 top-full w-[21rem] pt-3 transition-all duration-400 ease-[cubic-bezier(.16,1,.3,1)]",
                        open
                          ? "visible translate-y-0 opacity-100"
                          : "invisible -translate-y-2 opacity-0",
                      )}
                    >
                      <div className="overflow-hidden rounded-xl border border-edge bg-panel p-2 shadow-card">
                        {item.children.map((child, i) => (
                          <Link
                            key={child.to}
                            to={child.to}
                            className="group/item flex items-start gap-3 rounded px-3 py-3 transition-colors duration-300 hover:bg-panel"
                            style={{
                              animation: open
                                ? `fade-up .45s cubic-bezier(.16,1,.3,1) ${i * 45}ms both`
                                : undefined,
                            }}
                          >
                            <span className="mt-1.5 h-1.5 w-1.5 shrink-0 bg-edge-2 transition-colors duration-300 group-hover/item:bg-lime" />
                            <span className="min-w-0">
                              <span className="block text-sm font-semibold text-cream transition-colors duration-300 group-hover/item:text-accent">
                                {child.label}
                              </span>
                              <span className="mt-0.5 block text-xs leading-snug text-sage-2">
                                {child.note}
                              </span>
                            </span>
                            <span className="arrow-slide ml-auto mt-1 shrink-0 text-sage-2 opacity-0 transition-opacity duration-300 group-hover/item:opacity-100">
                              <span className="inline-flex">
                                <Icon
                                  name="arrowUpRight"
                                  className="h-3.5 w-3.5"
                                  strokeWidth={2}
                                />
                              </span>
                            </span>
                          </Link>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </nav>

          <div className="ml-auto flex items-center gap-2 lg:ml-3">
            <Link
              to="/join"
              className="btn btn-primary hidden px-4 py-2.5 text-[0.85rem] sm:inline-flex"
            >
              <span>Join ShARE</span>
            </Link>
            <ThemeToggle />

            <button
              onClick={() => setDrawer((v) => !v)}
              aria-label={drawer ? "Close menu" : "Open menu"}
              aria-expanded={drawer}
              className="grid h-10 w-10 place-items-center rounded border border-edge text-cream transition-colors duration-300 hover:border-lime hover:text-accent lg:hidden"
            >
              <span className="relative flex h-3 w-4 flex-col justify-between">
                <span
                  className={cn(
                    "h-[1.5px] w-full origin-center bg-current transition-transform duration-400 ease-[cubic-bezier(.16,1,.3,1)]",
                    drawer && "translate-y-[5.5px] rotate-45",
                  )}
                />
                <span
                  className={cn(
                    "h-[1.5px] w-full bg-current transition-opacity duration-200",
                    drawer && "opacity-0",
                  )}
                />
                <span
                  className={cn(
                    "h-[1.5px] w-full origin-center bg-current transition-transform duration-400 ease-[cubic-bezier(.16,1,.3,1)]",
                    drawer && "-translate-y-[5.5px] -rotate-45",
                  )}
                />
              </span>
            </button>
          </div>
        </div>
      </div>
      </div>

      {/* mobile drawer */}
      <div
        className={cn(
          "pointer-events-auto fixed inset-0 top-0 z-40 lg:hidden",
          drawer ? "visible" : "invisible",
        )}
      >
        <button
          tabIndex={-1}
          aria-hidden="true"
          onClick={() => setDrawer(false)}
          className={cn(
            "absolute inset-0 cursor-default bg-ink/80 transition-opacity duration-400",
            drawer ? "opacity-100" : "opacity-0",
          )}
        />
        <nav
          aria-label="Mobile"
          className={cn(
            "no-scrollbar absolute inset-x-0 max-h-[calc(100vh-5rem)] overflow-y-auto border-b border-edge bg-ink px-5 pb-6 pt-2 transition-all duration-500 ease-[cubic-bezier(.16,1,.3,1)]",
            condensed ? "top-16" : "top-20",
            drawer
              ? "translate-y-0 opacity-100"
              : "-translate-y-3 opacity-0",
          )}
        >
          {nav.map((item, i) => (
            <div
              key={item.label}
              className="border-b border-edge/70 py-3 last:border-0"
              style={{
                animation: drawer
                  ? `fade-up .5s cubic-bezier(.16,1,.3,1) ${80 + i * 55}ms both`
                  : undefined,
              }}
            >
              <Link
                to={item.to}
                className={cn(
                  "flex items-center justify-between gap-3 py-1 text-lg",
                  isActive(item.to) ? "text-accent" : "text-cream",
                )}
              >
                <span className="font-display text-xl">{item.label}</span>
                <Icon name="arrowUpRight" className="h-4 w-4 text-sage-2" />
              </Link>
              {item.children && (
                <div className="mt-2 grid gap-1 pl-1">
                  {item.children.map((child) => (
                    <Link
                      key={child.to}
                      to={child.to}
                      className="group/sub flex items-baseline gap-2.5 rounded-lg py-1.5 text-sm text-sage transition-colors duration-300 hover:text-accent"
                    >
                      <span className="h-1 w-1 shrink-0 bg-edge-2 transition-colors duration-300 group-hover/sub:bg-lime" />
                      {child.label}
                      <span className="text-xs text-sage-2">{child.note}</span>
                    </Link>
                  ))}
                </div>
              )}
            </div>
          ))}

          <div className="mt-4 grid gap-2">
            <Link to="/join" className="btn btn-primary w-full">
              <span>Join ShARE</span>
            </Link>
            <Link to="/contact" className="btn btn-ghost w-full">
              <span>Contact</span>
            </Link>
          </div>
        </nav>
      </div>
    </header>
  );
}
