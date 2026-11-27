import { useTheme, type Theme } from "@/lib/theme";
import Icon from "./Icon";
import { cn } from "@/lib/utils";

const OPTIONS: { value: Theme; label: string; icon: "moon" | "sun" }[] = [
  { value: "dark", label: "Dark theme", icon: "moon" },
  { value: "light", label: "Light theme", icon: "sun" },
];

/**
 * Moon / sun theme switch, icons only. Both symbols stay visible so the
 * current theme is always readable: the active one sits on the green.
 * Each button carries an accessible name for screen readers.
 */
export default function ThemeToggle({ className }: { className?: string }) {
  const { theme, setTheme } = useTheme();

  return (
    <div
      role="radiogroup"
      aria-label="Colour theme"
      className={cn(
        "inline-flex shrink-0 items-center rounded-full border border-edge-2 p-0.5",
        className,
      )}
    >
      {OPTIONS.map((opt) => {
        const on = theme === opt.value;
        return (
          <button
            key={opt.value}
            type="button"
            role="radio"
            aria-checked={on}
            aria-label={opt.label}
            title={opt.label}
            onClick={() => setTheme(opt.value)}
            className={cn(
              "grid h-8 w-8 place-items-center rounded-full transition-colors duration-300",
              on ? "bg-lime text-black" : "text-sage hover:text-cream",
            )}
          >
            <Icon name={opt.icon} className="h-4 w-4" strokeWidth={2} />
          </button>
        );
      })}
    </div>
  );
}
