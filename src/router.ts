import { useSyncExternalStore } from 'react';

/**
 * Tiny hash router. Every screen has a URL (#/days/3, #/more/budget) so the
 * browser back button and shared links work on phones and desktops alike.
 */
export type Section = 'trip' | 'days' | 'map' | 'explore' | 'more';

export interface Route {
  section: Section;
  /** Second path segment: a day number, an Explore tab or a More page. */
  param: string | null;
}

const SECTIONS: Section[] = ['trip', 'days', 'map', 'explore', 'more'];

const parse = (hash: string): Route => {
  const [first, second] = hash.replace(/^#\/?/, '').split('/');
  const section = SECTIONS.includes(first as Section) ? (first as Section) : 'trip';
  return { section, param: second || null };
};

const subscribe = (onChange: () => void) => {
  window.addEventListener('hashchange', onChange);
  return () => window.removeEventListener('hashchange', onChange);
};

const getSnapshot = () => window.location.hash;

export const useRoute = (): Route => {
  const hash = useSyncExternalStore(subscribe, getSnapshot);
  return parse(hash);
};

export const href = (section: Section, param?: string | number | null) =>
  `#/${section}${param !== undefined && param !== null ? `/${param}` : ''}`;

export const navigate = (section: Section, param?: string | number | null) => {
  window.location.hash = href(section, param);
};
