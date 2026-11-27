import { useCallback, useEffect, useState } from "react";

export type Theme = "dark" | "light";

const KEY = "share-theme";
const EVENT = "share-theme-change";

const read = (): Theme =>
  document.documentElement.getAttribute("data-theme") === "light" ? "light" : "dark";

/**
 * The site theme. Dark is the default; a visitor's choice is stored so it
 * carries across pages and visits. The inline script in index.html applies
 * the stored theme before the first paint, so this hook only ever switches.
 */
export function useTheme() {
  const [theme, setThemeState] = useState<Theme>(read);

  /* several toggles (header, mobile menu) stay in step */
  useEffect(() => {
    const sync = () => setThemeState(read());
    window.addEventListener(EVENT, sync);
    return () => window.removeEventListener(EVENT, sync);
  }, []);

  const setTheme = useCallback((next: Theme) => {
    const root = document.documentElement;
    /* switch in one frame, without every element running its own fade */
    root.classList.add("theme-switching");
    root.setAttribute("data-theme", next);
    document
      .querySelector('meta[name="theme-color"]')
      ?.setAttribute("content", next === "light" ? "#f3f5f4" : "#000000");
    try {
      localStorage.setItem(KEY, next);
    } catch {
      /* private mode: the choice lasts for this page only */
    }
    window.dispatchEvent(new Event(EVENT));
    requestAnimationFrame(() =>
      requestAnimationFrame(() => root.classList.remove("theme-switching")),
    );
  }, []);

  return { theme, setTheme };
}
