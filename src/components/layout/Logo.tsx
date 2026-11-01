import { Link } from "react-router-dom";
import { brand } from "@/data/images";
import { cn } from "@/lib/utils";

/** The ShARE logo, linking home. Cut from black, so it sits directly on the page. */
export default function Logo({ className }: { className?: string }) {
  return (
    <Link
      to="/"
      aria-label="ShARE IIT Bombay, home"
      className={cn("group/logo flex shrink-0 items-center", className)}
    >
      <img
        src={brand.share}
        alt="ShARE IIT Bombay"
        className="h-14 w-auto transition-transform duration-500 ease-[cubic-bezier(.22,1,.36,1)] group-hover/logo:scale-[1.04] md:h-[4.5rem]"
      />
    </Link>
  );
}
