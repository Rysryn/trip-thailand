import React, { useEffect } from 'react';
import { CalendarDays, Compass, Ellipsis, Map as MapIcon, Route as RouteIcon } from 'lucide-react';
import { useTrip } from '../../context/TripContext';
import { href, Section, useRoute } from '../../router';

const NAV: { section: Section; label: string; icon: React.ElementType }[] = [
  { section: 'trip', label: 'Trip', icon: RouteIcon },
  { section: 'days', label: 'Days', icon: CalendarDays },
  { section: 'map', label: 'Map', icon: MapIcon },
  { section: 'explore', label: 'Explore', icon: Compass },
  { section: 'more', label: 'More', icon: Ellipsis },
];

export const AppShell: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { tripTitle } = useTrip();
  const { section, param } = useRoute();

  // A new screen always starts at the top
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [section, param]);

  return (
    <div className="flex min-h-screen flex-col bg-ink-100 text-ink-900">
      <a
        href="#main"
        onClick={(e) => {
          e.preventDefault();
          document.getElementById('main')?.focus();
        }}
        className="sr-only focus:not-sr-only focus:fixed focus:left-3 focus:top-3 focus:z-[60] focus:rounded focus:bg-saffron-400 focus:px-4 focus:py-2 focus:font-semibold focus:text-ink-900"
      >
        Skip to content
      </a>

      {/* Top bar. On phones it is just the name; on larger screens it carries the navigation. */}
      <header className="sticky top-0 z-40 bg-ink-900 text-white print:hidden">
        <div className="mx-auto flex h-14 max-w-7xl items-center justify-between gap-6 px-4 sm:px-6 md:h-16">
          <a href={href('trip')} className="font-display text-3xl font-extrabold leading-none text-white" aria-label={`${tripTitle}: trip home`}>
            {tripTitle}
          </a>

          <nav className="hidden items-center gap-1 md:flex" aria-label="Main">
            {NAV.map(({ section: s, label, icon: Icon }) => (
              <a
                key={s}
                href={href(s)}
                aria-current={section === s ? 'page' : undefined}
                className={`inline-flex items-center gap-2 rounded px-4 py-2 text-sm font-semibold transition-colors duration-150 ${
                  section === s ? 'bg-saffron-400 text-ink-900' : 'text-ink-100 hover:bg-ink-800'
                }`}
              >
                <Icon className="h-4 w-4" aria-hidden="true" />
                {label}
              </a>
            ))}
          </nav>
        </div>
      </header>

      <main
        id="main"
        tabIndex={-1}
        className="flex-1 pb-[calc(4.75rem+env(safe-area-inset-bottom))] outline-none md:pb-0"
      >
        {children}
      </main>

      {/* Bottom tabs: phones only */}
      <nav
        aria-label="Main"
        className="fixed inset-x-0 bottom-0 z-40 border-t border-ink-200 bg-white pb-[env(safe-area-inset-bottom)] print:hidden md:hidden"
      >
        <ul className="grid grid-cols-5">
          {NAV.map(({ section: s, label, icon: Icon }) => {
            const active = section === s;
            return (
              <li key={s}>
                <a
                  href={href(s)}
                  aria-current={active ? 'page' : undefined}
                  className={`relative flex h-[4.25rem] flex-col items-center justify-center gap-1 text-xs font-semibold transition-colors duration-150 ${
                    active ? 'text-ink-900' : 'text-ink-500 hover:text-ink-800'
                  }`}
                >
                  <span
                    aria-hidden="true"
                    className={`absolute inset-x-3 top-0 h-1 rounded-b ${active ? 'bg-saffron-400' : 'bg-transparent'}`}
                  />
                  <Icon className="h-6 w-6" aria-hidden="true" strokeWidth={active ? 2.4 : 1.8} />
                  {label}
                </a>
              </li>
            );
          })}
        </ul>
      </nav>
    </div>
  );
};
