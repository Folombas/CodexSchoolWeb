/**
 * Site-wide constants and URL helpers.
 *
 * GitHub Pages project sites live under a subpath, so every internal link and
 * asset must be prefixed with the configured Astro `base`. Change SITE_URL /
 * BASE_PATH at build time (see astro.config.mjs) to deploy elsewhere.
 */

function normalizeBase(value: string | undefined): string {
  const trimmed = (value ?? '/').replace(/^\/+|\/+$/g, '');
  return trimmed ? `/${trimmed}/` : '/';
}

export const BASE = normalizeBase(import.meta.env.BASE_URL);

export const SITE = {
  name: 'CodexSchool',
  url: (import.meta.env.SITE ?? 'https://folombas.github.io').replace(/\/+$/, ''),
  tagline: 'From meat proxy to AI engineer',
  description:
    'Learn AI coding harnesses the practical way: install Codex CLI on Linux Mint, compare it with OpenCode, and grow from meat proxy to AI engineer.',
  repo: 'https://github.com/Folombas/CodexSchoolWeb',
  themeStorageKey: 'codex-school-theme',
} as const;

export interface NavLink {
  label: string;
  href: string;
}

export const NAV_LINKS: NavLink[] = [
  { label: 'Home', href: '/' },
  { label: 'Install', href: '/install/' },
  { label: 'Compare', href: '/compare/' },
  { label: 'School', href: '/school/' },
  { label: 'Glossary', href: '/glossary/' },
  { label: 'FAQ', href: '/faq/' },
];

/** Prefix an app-relative path with the configured base path. */
export function href(path = ''): string {
  return `${BASE}${String(path).replace(/^\/+/, '')}`;
}

/** Absolute URL for canonical links, Open Graph and sitemap entries. */
export function absoluteUrl(path = ''): string {
  return `${SITE.url}${href(path)}`;
}

/** Normalize a pathname so `/CodexSchoolWeb/install/` and `/install` match. */
export function stripBase(pathname: string): string {
  let path = pathname;
  if (BASE !== '/') {
    if (path === BASE.slice(0, -1)) {
      path = '/';
    } else if (path.startsWith(BASE)) {
      path = `/${path.slice(BASE.length)}`;
    }
  }
  path = `/${path.replace(/^\/+|\/+$/g, '')}`;
  return path === '/' ? '/' : `${path}`;
}

/** True when the current page is the nav target (home is exact-only). */
export function isCurrent(currentPathname: string, target: string): boolean {
  const current = stripBase(currentPathname);
  const wanted = stripBase(target);
  if (wanted === '/') return current === '/';
  return current === wanted || current.startsWith(`${wanted}/`);
}
