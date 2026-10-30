import { Link } from "react-router-dom";
import { cn } from "@/lib/utils";

/**
 * Wordmark: "ShARE" set wide, with a green block that slides out from under
 * it on hover, and the chapter name after a rule.
 */
export default function Logo({
  className,
  compact = false,
}: {
  className?: string;
  compact?: boolean;
}) {
  return (
    <Link
      to="/"
      aria-label="ShARE IIT Bombay, home"
      className={cn("group/logo flex items-center gap-3", className)}
    >
      <span className="relative inline-block px-1.5 py-0.5">
        <span
          aria-hidden="true"
          className="absolute inset-0 bg-lime transition-transform duration-500 ease-[cubic-bezier(.22,1,.36,1)] group-hover/logo:scale-x-[1.08]"
          style={{ transformOrigin: "left" }}
        />
        <span className="relative font-display text-[1.3rem] leading-none text-black [font-weight:800]">
          ShARE
        </span>
      </span>
      {!compact && (
        <span className="border-l border-edge-2 pl-3 text-[0.8rem] font-medium leading-none text-sage transition-colors duration-300 group-hover/logo:text-cream">
          IIT Bombay
        </span>
      )}
    </Link>
  );
}
