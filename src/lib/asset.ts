/**
 * Resolve a file in `public/` against Vite's base URL.
 *
 * The site may be built with `--base=/some/subpath/` (the router already reads
 * `BASE_URL`). A literal "/images/x.webp" would then point at the domain root
 * and 404, so every public asset path goes through here instead.
 *
 *   asset("images/team/2025-26.jpg")  ->  "/ShareWebsite/images/team/2025-26.jpg"
 */
export const asset = (path: string) =>
  `${import.meta.env.BASE_URL}${path.replace(/^\//, "")}`;
