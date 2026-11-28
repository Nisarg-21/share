import { cn } from "@/lib/utils";

/** Horizontal filter row. Scrolls rather than wraps on small screens. */
export default function Chips({
  options,
  value,
  onChange,
  className,
  ariaLabel,
}: {
  options: string[];
  value: string;
  onChange: (next: string) => void;
  className?: string;
  ariaLabel: string;
}) {
  return (
    <div
      role="tablist"
      aria-label={ariaLabel}
      className={cn("no-scrollbar -mx-5 flex gap-2 overflow-x-auto px-5 md:mx-0 md:flex-wrap md:justify-center md:px-0", className)}
    >
      {options.map((opt) => (
        <button
          key={opt}
          role="tab"
          aria-selected={opt === value}
          data-on={opt === value}
          className="chip"
          onClick={() => onChange(opt)}
        >
          {opt}
        </button>
      ))}
    </div>
  );
}
