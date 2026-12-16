import React from 'react';
import { DestinationsExplorer } from '../components/planner/DestinationsExplorer';
import { FoodAndBarGuide } from '../components/planner/FoodAndBarGuide';
import { href, useRoute } from '../router';

const TABS = [
  { id: 'places', label: 'Places' },
  { id: 'food', label: 'Food and bars' },
];

export const ExploreScreen: React.FC = () => {
  const { param } = useRoute();
  const current = TABS.some((t) => t.id === param) ? param : 'places';

  return (
    <div className="mx-auto max-w-7xl space-y-6 px-4 py-6 sm:px-6 md:py-8">
      <nav aria-label="Explore" className="flex w-fit gap-1 rounded-lg border border-ink-200 bg-white p-1.5">
        {TABS.map((t) => (
          <a key={t.id} href={href('explore', t.id)} aria-current={current === t.id ? 'page' : undefined} className="tab">
            {t.label}
          </a>
        ))}
      </nav>

      {current === 'places' ? <DestinationsExplorer /> : <FoodAndBarGuide />}
    </div>
  );
};
