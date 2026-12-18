import { useEffect, useState } from 'react';

export interface Route {
  /** First path segment, e.g. "lesson" for #/lesson/html/2 */
  name: string;
  /** Remaining path segments. */
  params: string[];
  query: URLSearchParams;
  /** Raw hash, e.g. "#/lesson/html/2". */
  hash: string;
}

export function parseHash(): Route {
  const hash = window.location.hash || '#/dashboard';
  const raw = hash.replace(/^#/, '');
  const qIndex = raw.indexOf('?');
  const path = qIndex >= 0 ? raw.slice(0, qIndex) : raw;
  const query = new URLSearchParams(qIndex >= 0 ? raw.slice(qIndex + 1) : '');
  const parts = path.split('/').filter((x) => x.length > 0);
  return {
    name: parts[0] ?? 'dashboard',
    params: parts.slice(1).map((p) => decodeURIComponent(p)),
    query,
    hash,
  };
}

export function navigate(path: string): void {
  window.location.hash = path.startsWith('#') ? path : `#${path}`;
}

export function useHashRoute(): Route {
  const [route, setRoute] = useState<Route>(() => parseHash());
  useEffect(() => {
    const onChange = (): void => setRoute(parseHash());
    window.addEventListener('hashchange', onChange);
    return () => window.removeEventListener('hashchange', onChange);
  }, []);
  return route;
}
