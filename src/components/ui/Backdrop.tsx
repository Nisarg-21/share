/**
 * Retired. The first version drew blurred light discs behind sections; the
 * redesign keeps sections flat black. Kept as a no-op so callers need no edits.
 */
export default function Backdrop(_props: {
  variant?: "soft" | "hero" | "edge";
  className?: string;
}) {
  return null;
}
