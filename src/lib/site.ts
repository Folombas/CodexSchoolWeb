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
  name: 'HarnessSchool',
  url: (import.meta.env.SITE ?? 'https://folombas.github.io').replace(/\/+$/, ''),
  tagline: 'От ручного прокси к ИИ-инженеру',
  description:
    'Практическое изучение обвязок для ИИ-агентов: установка Codex CLI в Linux Mint, сравнение с OpenCode и Mistral Vibe и переход от ручного прокси к ИИ-инженеру.',
  repo: 'https://github.com/Folombas/CodexSchoolWeb',
  themeStorageKey: 'harness-school-theme',
} as const;

export interface NavLink {
  label: string;
  href: string;
}

export const NAV_LINKS: NavLink[] = [
  { label: 'Главная', href: '/' },
  { label: 'Установка', href: '/install/' },
  { label: 'Сравнение', href: '/compare/' },
  { label: 'Школа', href: '/school/' },
  { label: 'Словарь', href: '/glossary/' },
  { label: 'Вопросы', href: '/faq/' },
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
