/**
 * Prefix an internal path with the site's base path, so links work
 * both locally (base "/") and on GitHub Pages (base "/Portfolio-Website").
 */
export function href(path: string): string {
  const base = import.meta.env.BASE_URL.replace(/\/$/, '');
  return base + path;
}
