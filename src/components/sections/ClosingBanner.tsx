import { useRef } from "react";
import { Link } from "react-router-dom";
import Reveal, { RevealLines } from "@/components/ui/Reveal";
import Icon from "@/components/ui/Icon";

const MOTTO = Array.from({ length: 6 }, () => "Do well. Do good.");

/**
 * The closing call to action: a full-width green field with black type.
 * The main action is a round black button that leans toward the pointer,
 * and the motto runs along the bottom edge as outlined type.
 */
export default function ClosingBanner({
  label,
  title,
  note,
  primary = { label: "Join ShARE", to: "/join" },
  secondary,
}: {
  label?: string;
  title: string;
  note?: string;
  primary?: { label: string; to: string };
  secondary?: { label: string; to: string };
}) {
  const zone = useRef<HTMLDivElement>(null);
  const btn = useRef<HTMLAnchorElement>(null);

  const lean = (e: React.PointerEvent) => {
    const z = zone.current, b = btn.current;
    if (!z || !b || e.pointerType !== "mouse") return;
    const r = z.getBoundingClientRect();
    const x = (e.clientX - (r.left + r.width / 2)) * 0.28;
    const y = (e.clientY - (r.top + r.height / 2)) * 0.28;
    b.style.transform = `translate3d(${x}px, ${y}px, 0)`;
  };
  const rest = () => {
    if (btn.current) btn.current.style.transform = "";
  };

  return (
    <section className="relative overflow-hidden bg-lime text-black">
      <div className="container-x relative grid items-center gap-12 pb-16 pt-20 md:grid-cols-12 md:pb-20 md:pt-28">
        <div className="md:col-span-8">
          {label && (
            <Reveal from="none" className="mb-6 block">
              <span className="inline-flex items-center gap-2.5 text-sm font-semibold text-black">
                <span aria-hidden="true" className="h-2 w-2 bg-black" />
                {label}
              </span>
            </Reveal>
          )}
          <RevealLines
            as="h2"
            className="display-lg max-w-3xl text-black"
            lines={[title]}
          />
          {note && (
            <Reveal delay={140}>
              <p className="mt-6 max-w-xl text-[1.0625rem] leading-relaxed text-black/75">
                {note}
              </p>
            </Reveal>
          )}
          {secondary && (
            <Reveal delay={220}>
              <Link
                to={secondary.to}
                className="group mt-8 inline-flex items-center gap-2 border-b-2 border-black/30 pb-1 font-semibold transition-colors duration-300 hover:border-black"
              >
                {secondary.label}
                <span className="arrow-right inline-flex">
                  <span className="inline-flex">
                    <Icon name="arrow" className="h-4 w-4" strokeWidth={2} />
                  </span>
                </span>
              </Link>
            </Reveal>
          )}
        </div>

        {/* magnetic area: the button drifts toward the pointer inside it */}
        <div
          ref={zone}
          onPointerMove={lean}
          onPointerLeave={rest}
          className="flex justify-start md:col-span-4 md:justify-end md:py-6 md:pr-6"
        >
          <Link
            ref={btn}
            to={primary.to}
            className="group relative grid h-40 w-40 place-items-center rounded-full bg-black text-center text-white shadow-[0_30px_60px_-20px_rgba(0,0,0,0.6)] transition-transform duration-500 ease-[cubic-bezier(.22,1,.36,1)] md:h-48 md:w-48"
          >
            <span
              aria-hidden="true"
              className="absolute inset-0 scale-0 rounded-full bg-white transition-transform duration-500 ease-[cubic-bezier(.22,1,.36,1)] group-hover:scale-100"
            />
            <span className="relative flex flex-col items-center gap-2 font-display text-lg font-bold transition-colors duration-300 group-hover:text-black">
              {primary.label}
              <Icon
                name="arrow"
                className="h-5 w-5 -rotate-45 transition-transform duration-500 group-hover:rotate-0"
                strokeWidth={2}
              />
            </span>
          </Link>
        </div>
      </div>

      {/* The motto runs along the bottom edge in Instrument Serif italic:
          "Do well." set solid, "Do good." outlined, so the pair reads as one
          phrase with the second half held back. */}
      <div aria-hidden="true" className="relative overflow-hidden border-t border-black/15 py-5">
        <div className="marquee-track" style={{ ["--mq-dur" as string]: "48s" }}>
          {[...MOTTO, ...MOTTO].map((_, i) => (
            <span
              key={i}
              className="shrink-0 whitespace-nowrap pr-14 text-5xl italic leading-none tracking-[-0.01em] md:text-7xl"
              style={{ fontFamily: "var(--font-motto)" }}
            >
              <span className="text-black">Do well.</span>{" "}
              <span className="text-transparent [-webkit-text-stroke:1px_rgba(0,0,0,0.6)]">
                Do good.
              </span>
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
