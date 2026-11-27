import { Link } from "react-router-dom";
import { brand } from "@/data/images";
import { cn } from "@/lib/utils";

/**
 * The ShARE logo, linking home. The artwork has dark lettering under the
 * green, so a lightened copy is shown on dark backgrounds.
 */
export default function Logo({
  className,
  imgClassName = "h-14 md:h-[4.5rem]",
}: {
  className?: string;
  imgClassName?: string;
}) {
  const img = cn(
    "w-auto transition-transform duration-500 ease-[cubic-bezier(.22,1,.36,1)] group-hover/logo:scale-[1.04]",
    imgClassName,
  );
  return (
    <Link
      to="/"
      aria-label="ShARE IIT Bombay, home"
      className={cn("group/logo flex shrink-0 items-center", className)}
    >
      <img src={brand.shareOnDark} alt="ShARE IIT Bombay" className={cn("show-dark", img)} />
      <img src={brand.share} alt="ShARE IIT Bombay" className={cn("show-light", img)} />
    </Link>
  );
}

/** The UGAC logo, with the same light/dark handling. Not a link. */
export function UgacLogo({ className = "h-12" }: { className?: string }) {
  return (
    <span className="inline-flex shrink-0 items-center">
      <img src={brand.ugacOnDark} alt="Undergraduate Academic Council, IIT Bombay" className={cn("show-dark w-auto", className)} />
      <img src={brand.ugac} alt="Undergraduate Academic Council, IIT Bombay" className={cn("show-light w-auto", className)} />
    </span>
  );
}
