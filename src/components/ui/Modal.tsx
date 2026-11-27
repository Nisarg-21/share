import { useEffect, useRef, type ReactNode } from "react";
import { createPortal } from "react-dom";
import Icon from "./Icon";

/**
 * Detail panel. Slides in from the right on desktop and up from the bottom on
 * phones, traps focus while open and restores the scroll lock on close.
 */
export default function Modal({
  open,
  onClose,
  children,
  label,
}: {
  open: boolean;
  onClose: () => void;
  children: ReactNode;
  label: string;
}) {
  const panel = useRef<HTMLDivElement>(null);
  const closer = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;

    const previouslyFocused = document.activeElement as HTMLElement | null;
    const { overflow, paddingRight } = document.body.style;
    const gap = window.innerWidth - document.documentElement.clientWidth;
    document.body.style.overflow = "hidden";
    if (gap > 0) document.body.style.paddingRight = `${gap}px`;
    closer.current?.focus();

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
        return;
      }
      if (e.key !== "Tab" || !panel.current) return;
      const focusables = panel.current.querySelectorAll<HTMLElement>(
        'a[href], button:not([disabled]), input, select, textarea, [tabindex]:not([tabindex="-1"])',
      );
      if (!focusables.length) return;
      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = overflow;
      document.body.style.paddingRight = paddingRight;
      previouslyFocused?.focus?.();
    };
  }, [open, onClose]);

  if (!open) return null;

  /*
   * Rendered into <body>: page sections carry a finished `fade-up` animation,
   * and a settled transform still makes an element the containing block for
   * `position: fixed` descendants — which would pin the panel inside the
   * section instead of the viewport.
   */
  return createPortal(
    <div
      role="dialog"
      aria-modal="true"
      aria-label={label}
      className="fixed inset-0 z-[70] flex items-end justify-end sm:items-stretch"
    >
      <button
        aria-label="Close"
        tabIndex={-1}
        onClick={onClose}
        className="absolute inset-0 cursor-default bg-ink/90 backdrop-blur-md"
        style={{ animation: "fade-up .3s ease both" }}
      />
      <div
        ref={panel}
        className="relative flex max-h-[92vh] w-full flex-col overflow-hidden rounded-t-3xl border border-edge bg-ink-2 sm:ml-auto sm:h-full sm:max-h-none sm:max-w-xl sm:rounded-none sm:rounded-l-3xl sm:border-y-0 sm:border-r-0"
        style={{
          animation:
            "modal-in .55s cubic-bezier(.16,1,.3,1) both",
        }}
      >
        <style>{`@keyframes modal-in{from{opacity:0;transform:translateY(24px)}to{opacity:1;transform:translateY(0)}}
        @media (min-width:640px){@keyframes modal-in{from{opacity:0;transform:translateX(40px)}to{opacity:1;transform:translateX(0)}}}`}</style>

        

        <div className="flex items-center justify-end border-b border-edge/70 px-5 py-4 sm:px-8">
          <button
            ref={closer}
            onClick={onClose}
            className="group flex h-10 items-center gap-2 rounded-full border border-edge px-4 text-sm text-sage transition-colors duration-300 hover:border-lime hover:text-accent"
          >
            <span className="mono-label">Close</span>
            <Icon
              name="close"
              className="h-3.5 w-3.5 transition-transform duration-500 group-hover:rotate-90"
              strokeWidth={2}
            />
          </button>
        </div>

        <div className="no-scrollbar overflow-y-auto px-5 pb-16 pt-8 sm:px-8">
          {children}
        </div>
      </div>
    </div>,
    document.body,
  );
}
