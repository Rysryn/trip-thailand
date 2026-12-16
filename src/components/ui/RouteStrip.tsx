import React from 'react';
import { LINES, ROUTE } from './lines';

interface RouteStripProps {
  /** Index 0-4 of the station you are at. Leave undefined to show the whole route. */
  current?: number;
  labels?: boolean;
  tone?: 'light' | 'dark';
  className?: string;
}

/**
 * Transit-diagram strip of the trip: Bangkok, Pattaya, Bang Saen, Si Racha, Bangkok.
 * The line segment arriving at a station takes that station's colour.
 */
export const RouteStrip: React.FC<RouteStripProps> = ({
  current,
  labels = false,
  tone = 'light',
  className = '',
}) => {
  const dark = tone === 'dark';
  const hollow = dark ? 'bg-ink-900' : 'bg-white';
  const labelText = dark ? 'text-ink-100' : 'text-ink-700';
  const stationName = current !== undefined ? ROUTE[current].label : null;

  return (
    <div
      className={`relative ${className}`}
      role="img"
      aria-label={
        stationName
          ? `Route: Bangkok, Pattaya, Bang Saen, Si Racha, Bangkok. You are at ${stationName}.`
          : 'Route: Bangkok, Pattaya, Bang Saen, Si Racha, Bangkok.'
      }
    >
      <div className="absolute left-[10%] right-[10%] top-[10px] flex h-[4px] -translate-y-1/2">
        {ROUTE.slice(1).map((st, i) => (
          <span key={i} className={`flex-1 ${LINES[st.line].solid}`} />
        ))}
      </div>

      <ol className="relative grid grid-cols-5">
        {ROUTE.map((st, i) => {
          const isHere = current === i;
          const line = LINES[st.line];
          return (
            <li key={i} className="flex flex-col items-center gap-1">
              <span className="flex h-5 items-center justify-center">
                <span
                  className={`block rounded-full border-solid ${line.ring} ${
                    isHere
                      ? `h-5 w-5 border-[6px] ${hollow}`
                      : `h-3.5 w-3.5 border-[3px] ${current === undefined ? line.solid : hollow}`
                  }`}
                />
              </span>
              {labels && (
                <span
                  className={`text-center text-xs leading-tight ${labelText} ${
                    isHere ? 'font-bold' : 'font-medium'
                  }`}
                >
                  {st.label}
                </span>
              )}
            </li>
          );
        })}
      </ol>
    </div>
  );
};
