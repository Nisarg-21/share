import { Link } from "react-router-dom";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import Icon, { type IconKey } from "./Icon";

type Common = {
  children: ReactNode;
  variant?: "primary" | "ghost";
  icon?: IconKey;
  className?: string;
};

/**
 * Pill button. On hover a sheet wipes up from the bottom edge (see `.btn` in
 * index.css) and the trailing icon steps forward.
 */
function Inner({ children, icon }: { children: ReactNode; icon?: IconKey }) {
  return (
    <>
      <span>{children}</span>
      {icon && (
        <span className="arrow-right inline-flex">
          <span className="inline-flex">
            <Icon name={icon} className="h-4 w-4" strokeWidth={1.9} />
          </span>
        </span>
      )}
    </>
  );
}

export default function Button({
  children,
  variant = "primary",
  icon,
  className,
  to,
  href,
  onClick,
  type,
}: Common & {
  to?: string;
  href?: string;
  onClick?: () => void;
  type?: "button" | "submit";
}) {
  const classes = cn(
    "btn group",
    variant === "primary" ? "btn-primary" : "btn-ghost",
    className,
  );

  if (to) {
    return (
      <Link to={to} className={classes}>
        <Inner icon={icon}>{children}</Inner>
      </Link>
    );
  }
  if (href) {
    return (
      <a
        href={href}
        target={href.startsWith("http") ? "_blank" : undefined}
        rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
        className={classes}
      >
        <Inner icon={icon}>{children}</Inner>
      </a>
    );
  }
  return (
    <button type={type ?? "button"} onClick={onClick} className={classes}>
      <Inner icon={icon}>{children}</Inner>
    </button>
  );
}

/** Text link with a rule that draws in from the left. */
export function TextLink({
  children,
  to,
  href,
  onClick,
  icon = "arrow",
  className,
}: {
  children: ReactNode;
  to?: string;
  href?: string;
  onClick?: () => void;
  icon?: IconKey | null;
  className?: string;
}) {
  const body = (
    <>
      <span>{children}</span>
      {icon && (
        <span className={icon === "arrowUpRight" ? "arrow-slide" : "arrow-right inline-flex"}>
          <span className="inline-flex">
            <Icon name={icon} className="h-3.5 w-3.5" strokeWidth={2} />
          </span>
        </span>
      )}
    </>
  );
  const classes = cn("link-line text-sm font-semibold", className);

  if (to) return <Link to={to} className={classes}>{body}</Link>;
  if (href)
    return (
      <a
        href={href}
        target={href.startsWith("http") ? "_blank" : undefined}
        rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
        className={classes}
      >
        {body}
      </a>
    );
  return (
    <button type="button" onClick={onClick} className={classes}>
      {body}
    </button>
  );
}
