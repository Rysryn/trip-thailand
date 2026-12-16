import React from 'react';
import { InteractiveMap } from '../components/map/InteractiveMap';

/** The whole-trip map fills the space between the top bar and the bottom tabs. */
export const MapScreen: React.FC = () => (
  <div className="relative h-[calc(100dvh-7.75rem-env(safe-area-inset-bottom))] min-h-[28rem] md:h-[calc(100dvh-4rem)] [&>div]:rounded-none [&>div]:border-0">
    <InteractiveMap height="100%" />
  </div>
);
