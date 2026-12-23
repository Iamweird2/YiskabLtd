/**
 * Resolves static files in /public cleanly whether hosted at root ("/")
 * or on a GitHub Pages repository subpath ("./").
 */
export function assetUrl(path: string | null): string | null {
  if (!path) return null;
  if (/^https?:\/\//i.test(path)) return path;
  const cleaned = path.replace(/^\/+/, '');
  const base = import.meta.env.BASE_URL || '/';
  return `${base.endsWith('/') ? base : `${base}/`}${cleaned}`;
}
