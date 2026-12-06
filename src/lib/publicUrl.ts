/**
 * Resolve a file under `public/` against Vite's `base`.
 * Required for GitHub Pages project URLs (`/Presentation_PhD/...`).
 */
export function publicUrl(path: string): string {
  const base = import.meta.env.BASE_URL
  return `${base}${path.replace(/^\//, '')}`
}
