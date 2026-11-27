import { cn } from "@/lib/utils";

export const initials = (name: string) =>
  name
    .replace(/[^A-Za-z ]/g, "")
    .split(" ")
    .filter(Boolean)
    .map((w) => w[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();

/**
 * A round portrait, or the person's initials where no portrait is supplied.
 */
export default function Avatar({
  name,
  src,
  size = "md",
  className,
}: {
  name: string;
  src?: string | null;
  size?: "sm" | "md" | "lg";
  className?: string;
}) {
  const dims = {
    sm: "h-10 w-10 text-[0.7rem]",
    md: "h-12 w-12 text-xs",
    lg: "h-16 w-16 text-sm",
  }[size];

  return (
    <span
      className={cn(
        "group/av relative grid shrink-0 place-items-center overflow-hidden rounded-full",
        "bg-panel-2 font-semibold text-sage",
        dims,
        className,
      )}
      title={name}
    >
      {src ? (
        <img src={src} alt={name} className="h-full w-full object-cover" />
      ) : (
        <>
          <span className="relative">{initials(name)}</span>
          <span className="absolute inset-0 rounded-full border border-transparent transition-colors duration-500 group-hover/av:border-lime/40" />
        </>
      )}
    </span>
  );
}
