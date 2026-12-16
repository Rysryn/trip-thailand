import React from 'react';
import { ArrowDown, ArrowUp, Check, MapPin, Pencil } from 'lucide-react';
import { Activity } from '../../types';
import { LINES, LineKey } from '../ui/lines';
import { formatDuration } from '../../lib/trip';

interface StopCardProps {
  activity: Activity;
  line: LineKey;
  isFirst: boolean;
  isLast: boolean;
  isActive: boolean;
  canShowOnMap: boolean;
  cost: string;
  onEdit: () => void;
  onMoveUp: () => void;
  onMoveDown: () => void;
  onFocusOnMap: () => void;
}

/** The dot on the line doubles as the "done" control, like marking a station as reached. */
export const StopDot: React.FC<{ line: LineKey; done: boolean; label: string; onToggle: () => void }> = ({ line, done, label, onToggle }) => {
  const l = LINES[line];
  return (
    <button
      type="button"
      onClick={onToggle}
      aria-pressed={done}
      aria-label={label}
      className="relative z-10 flex h-10 w-10 items-center justify-center rounded-full"
    >
      <span
        className={`flex h-6 w-6 items-center justify-center rounded-full border-[5px] ${l.ring} ${done ? `${l.solid} text-white` : 'bg-white'}`}
      >
        {done && <Check className="h-3.5 w-3.5" strokeWidth={4} aria-hidden="true" />}
      </span>
    </button>
  );
};

export const StopCard: React.FC<StopCardProps> = ({
  activity: a, line, isFirst, isLast, isActive, canShowOnMap, cost,
  onEdit, onMoveUp, onMoveDown, onFocusOnMap,
}) => {
  const l = LINES[line];

  return (
    <article
      id={`stop-${a.id}`}
      className={`scroll-mt-40 rounded-lg border bg-white p-4 transition-shadow duration-150 ${
        isActive ? 'border-ink-900 shadow-[0_0_0_1px_#0F2036]' : 'border-ink-200'
      } ${a.completed ? 'bg-chalk-100' : ''}`}
    >
      <div className="flex items-start justify-between gap-3">
        <p className={`font-display text-xl font-semibold leading-none ${l.text}`}>
          {a.startTime || a.timeSlot}
          <span className="ml-2 font-sans text-sm font-normal text-ink-600">{formatDuration(a.durationMinutes)}</span>
        </p>
        <p className="font-display text-xl font-semibold leading-none tabular-nums text-ink-900">{cost}</p>
      </div>

      <h3 className={`mt-2 font-display text-2xl font-semibold leading-tight ${a.completed ? 'text-ink-600 line-through decoration-2' : 'text-ink-900'}`}>
        {a.title}
      </h3>

      <div className="mt-2 flex flex-wrap gap-1.5">
        <span className="chip">{a.category}</span>
        {a.isOptional && <span className="chip">Optional</span>}
        {a.reservationRequired && <span className="chip bg-saffron-100 text-saffron-900">Needs a booking</span>}
      </div>

      {a.description && <p className="mt-3 max-w-prose leading-relaxed text-ink-700">{a.description}</p>}

      {(a.location || a.personalNotes || (isFirst && a.transportMethod)) && (
        <ul className="mt-3 space-y-1 text-sm text-ink-700">
          {a.location && (
            <li className="flex items-start gap-1.5">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-ink-500" aria-hidden="true" />
              {a.location}
            </li>
          )}
          {isFirst && a.transportMethod && (
            <li className="pl-[1.375rem]">Getting there: {a.transportMethod}, {a.travelTimeMinutes} min</li>
          )}
          {a.personalNotes && <li className="border-l-4 border-saffron-400 pl-3 italic text-ink-800">{a.personalNotes}</li>}
        </ul>
      )}

      <div className="mt-3 flex items-center gap-1 border-t border-ink-100 pt-3">
        <button type="button" onClick={onEdit} className="btn btn-quiet !min-h-[40px]">
          <Pencil className="h-4 w-4" aria-hidden="true" /> Edit
        </button>
        {canShowOnMap && (
          <button type="button" onClick={onFocusOnMap} className="btn btn-ghost" aria-label={`On map: ${a.title}`}>
            <MapPin className="h-4 w-4" aria-hidden="true" /> On map
          </button>
        )}
        <span className="ml-auto flex">
          <button type="button" onClick={onMoveUp} disabled={isFirst} className="btn-icon disabled:opacity-30" aria-label={`Move ${a.title} earlier`}>
            <ArrowUp className="h-4 w-4" aria-hidden="true" />
          </button>
          <button type="button" onClick={onMoveDown} disabled={isLast} className="btn-icon disabled:opacity-30" aria-label={`Move ${a.title} later`}>
            <ArrowDown className="h-4 w-4" aria-hidden="true" />
          </button>
        </span>
      </div>
    </article>
  );
};
