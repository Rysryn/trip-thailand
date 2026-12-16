import React from 'react';
import { Banknote, Building2, Camera, Car, CheckSquare, ChevronLeft, ChevronRight, Settings, StickyNote } from 'lucide-react';
import { HotelPlanner } from '../components/planner/HotelPlanner';
import { TransportAndScooterPlanner } from '../components/planner/TransportAndScooterPlanner';
import { BudgetTracker } from '../components/planner/BudgetTracker';
import { PreparationChecklist } from '../components/planner/PreparationChecklist';
import { TravelJournal } from '../components/planner/TravelJournal';
import { NotesPanel, SettingsPanel } from '../components/more/Panels';
import { useMediaQuery } from '../lib/useMediaQuery';
import { href, useRoute } from '../router';

const PAGES: { id: string; label: string; hint: string; icon: React.ElementType; render: () => React.ReactNode }[] = [
  { id: 'hotels', label: 'Hotels', hint: 'Four stays, luggage and booking status', icon: Building2, render: () => <HotelPlanner /> },
  { id: 'transport', label: 'Getting around', hint: 'Transfers, trains, taxis and scooters', icon: Car, render: () => <TransportAndScooterPlanner /> },
  { id: 'budget', label: 'Budget', hint: 'Planned against actual spend', icon: Banknote, render: () => <BudgetTracker /> },
  { id: 'checklist', label: 'Checklist', hint: 'Documents, bookings and packing', icon: CheckSquare, render: () => <PreparationChecklist /> },
  { id: 'journal', label: 'Journal', hint: 'Write up each day as you go', icon: Camera, render: () => <TravelJournal /> },
  { id: 'notes', label: 'Notes', hint: 'Ideas, wish lists and rainy-day plans', icon: StickyNote, render: () => <NotesPanel /> },
  { id: 'settings', label: 'Trip settings', hint: 'Start date, backup and reset', icon: Settings, render: () => <SettingsPanel /> },
];

/** A list of pages. On phones the list and the page take turns; on desktop they sit side by side. */
export const MoreScreen: React.FC = () => {
  const { param } = useRoute();
  const isDesktop = useMediaQuery('(min-width: 1024px)');

  const requested = PAGES.find((p) => p.id === param);
  const current = requested ?? (isDesktop ? PAGES[0] : undefined);

  return (
    <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 md:py-8 lg:grid lg:grid-cols-[16rem_minmax(0,1fr)] lg:gap-10">
      {(isDesktop || !current) && (
        <nav aria-label="More" className="lg:sticky lg:top-24 lg:self-start">
          {!isDesktop && <h1 className="mb-4 font-display text-4xl font-semibold text-ink-900">More</h1>}
          <ul className="divide-y divide-ink-200 overflow-hidden rounded-lg border border-ink-200 bg-white">
            {PAGES.map((p) => {
              const Icon = p.icon;
              const active = current?.id === p.id;
              return (
                <li key={p.id}>
                  <a
                    href={href('more', p.id)}
                    aria-current={active ? 'page' : undefined}
                    className={`flex items-center gap-3 px-4 py-3.5 transition-colors duration-150 ${
                      active ? 'bg-ink-900 text-white' : 'text-ink-900 hover:bg-chalk-100'
                    }`}
                  >
                    <Icon className="h-5 w-5 shrink-0" aria-hidden="true" />
                    <span className="min-w-0 flex-1">
                      <span className="block font-semibold">{p.label}</span>
                      {!isDesktop && <span className="block text-sm text-ink-600">{p.hint}</span>}
                    </span>
                    <ChevronRight className={`h-5 w-5 shrink-0 ${active ? 'text-ink-300' : 'text-ink-400'}`} aria-hidden="true" />
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>
      )}

      {current && (
        <div className="min-w-0">
          {!isDesktop && (
            <a href={href('more')} className="mb-4 inline-flex items-center gap-1 text-sm font-semibold text-gulf-700 underline underline-offset-2 hover:text-gulf-800">
              <ChevronLeft className="h-4 w-4" aria-hidden="true" /> More
            </a>
          )}
          {current.render()}
        </div>
      )}
    </div>
  );
};
