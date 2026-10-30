import { type ElementType, type ReactNode } from "react";
import { cn } from "@/lib/utils";

/**
 * A liquid-glass panel (see `.glass` in index.css). Interactive cards also
 * lift on hover; the light that follows the pointer comes from the global
 * listener in lib/useGlassPointer.ts.
 */
export default function Card({
  children,
  as: Tag = "div",
  className,
  interactive = true,
  ...rest
}: {
  children: ReactNode;
  as?: ElementType;
  className?: string;
  interactive?: boolean;
} & Record<string, unknown>) {
  return (
    <Tag
      className={cn(
        "glass rounded-2xl",
        interactive && "card-glow",
        className,
      )}
      {...rest}
    >
      {children}
    </Tag>
  );
}
