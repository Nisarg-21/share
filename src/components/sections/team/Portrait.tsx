import { initials } from "@/components/ui/Avatar";
import { cn } from "@/lib/utils";

/**
 * A portrait tile. The supplied portraits are cut out on transparent
 * backgrounds, so each stands on the shared studio backdrop
 * (`.portrait-stage` in index.css) and is cropped from the top, keeping the
 * face in frame at any size. Without a portrait it shows
 * initials, never a stand-in photo.
 */
export default function Portrait({
  name,
  src,
  className,
  imgClassName,
  eager = false,
}: {
  name: string;
  src?: string;
  className?: string;
  imgClassName?: string;
  eager?: boolean;
}) {
  return (
    <div className={cn("portrait-stage relative isolate overflow-hidden", className)}>
      {src ? (
        <img
          src={src}
          alt={`Portrait of ${name}`}
          loading={eager ? "eager" : "lazy"}
          decoding="async"
          className={cn("absolute inset-0 z-[1] h-full w-full object-cover object-top", imgClassName)}
        />
      ) : (
        <span
          role="img"
          aria-label={name}
          className="absolute inset-0 grid place-items-center font-display text-3xl font-bold text-sage-2"
        >
          {initials(name)}
        </span>
      )}
    </div>
  );
}
