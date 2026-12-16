import React, { useEffect, useMemo, useRef, useState } from 'react';
import { AlertTriangle, ArrowLeft, ArrowRight, ExternalLink, Luggage, Map as MapIcon, Navigation, Plus } from 'lucide-react';
import { useTrip } from '../context/TripContext';
import { DayMap, MapStop } from '../components/days/DayMap';
import { StopCard, StopDot } from '../components/days/StopCard';
import { StopDialog } from '../components/days/StopDialog';
import { LINES, lineForDay } from '../components/ui/lines';
import { dayDate, dayWarnings, formatDuration, formatLongDate, formatShortDate } from '../lib/trip';
import { useMediaQuery } from '../lib/useMediaQuery';
import { href, useRoute } from '../router';

const PACE_STYLE = {
  Relaxed: 'bg-pine-100 text-pine-800',
  Moderate: 'bg-saffron-100 text-saffron-900',
  Intense: 'bg-taxi-100 text-taxi-800',
} as const;

type DialogState = { mode: 'add' } | { mode: 'edit'; id: string } | null;

export const DaysScreen: React.FC = () => {
  const { dayPlans, destinations, startDate, reorderActivities, toggleActivityComplete, formatDualCurrency } = useTrip();
  const { param } = useRoute();
  const isDesktop = useMediaQuery('(min-width: 1024px)');

  // With no day in the address, open today's day if the trip is on, otherwise day 1
  const requested = Number(param);
  const today = new Date();
  const tripDayToday = dayPlans.find((d) => dayDate(startDate, d.dayNumber).toDateString() === today.toDateString())?.dayNumber;
  const dayNumber = dayPlans.some((d) => d.dayNumber === requested) ? requested : tripDayToday ?? 1;
  const day = dayPlans.find((d) => d.dayNumber === dayNumber) ?? dayPlans[0];
  const lineKey = lineForDay(day.dayNumber);
  const line = LINES[lineKey];
  const date = dayDate(startDate, day.dayNumber);
  const prev = dayPlans.find((d) => d.dayNumber === day.dayNumber - 1);
  const next = dayPlans.find((d) => d.dayNumber === day.dayNumber + 1);

  const [dialog, setDialog] = useState<DialogState>(null);
  const [activeId, setActiveId] = useState<string | null>(null);
  const [showMap, setShowMap] = useState(false);
  const chipRefs = useRef<Record<number, HTMLAnchorElement | null>>({});
  const mapAnchorRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setActiveId(null);
    setShowMap(false);
  }, [day.dayNumber]);

  // Keep the chosen day's chip in view in the scrolling row
  useEffect(() => {
    chipRefs.current[day.dayNumber]?.scrollIntoView({ block: 'nearest', inline: 'center' });
  }, [day.dayNumber]);

  const mapStops: MapStop[] = useMemo(
    () =>
      day.activities.flatMap((a, i) => {
        const dest = a.destinationId ? destinations.find((d) => d.id === a.destinationId) : undefined;
        return dest ? [{ id: a.id, number: i + 1, title: a.title, coordinates: dest.coordinates }] : [];
      }),
    [day.activities, destinations],
  );
  const mappable = new Set(mapStops.map((s) => s.id));

  const warnings = [...day.warnings, ...dayWarnings(startDate, day.dayNumber, day.activities)];
  const totalCost = day.activities.reduce((sum, a) => sum + a.estimatedCostTHB, 0);
  const totalMinutes = day.activities.reduce((sum, a) => sum + a.durationMinutes + a.travelTimeMinutes, 0);

  const selectOnMap = (id: string) => {
    setActiveId(id);
    document.getElementById(`stop-${id}`)?.scrollIntoView({ behavior: 'smooth', block: 'center' });
  };

  const focusOnMap = (id: string) => {
    setActiveId(id);
    if (!isDesktop) {
      setShowMap(true);
      requestAnimationFrame(() => mapAnchorRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' }));
    }
  };

  const googleMapsRoute = () => {
    const pts = mapStops.map((s) => s.coordinates.join(','));
    const params = new URLSearchParams({ api: '1', origin: pts[0], destination: pts[pts.length - 1], travelmode: 'driving' });
    if (pts.length > 2) params.set('waypoints', pts.slice(1, -1).slice(0, 8).join('|'));
    return `https://www.google.com/maps/dir/?${params.toString()}`;
  };

  const editing = dialog?.mode === 'edit' ? day.activities.find((a) => a.id === dialog.id) : undefined;

  const mapPanel = (className: string) => (
    <div className="flex h-full flex-col gap-2">
      <DayMap stops={mapStops} line={lineKey} activeId={activeId} onSelect={selectOnMap} className={className} />
      {mapStops.length > 1 && (
        <a href={googleMapsRoute()} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-sm font-semibold text-gulf-700 underline underline-offset-2 hover:text-gulf-800">
          <ExternalLink className="h-4 w-4" aria-hidden="true" /> Open this route in Google Maps
        </a>
      )}
    </div>
  );

  return (
    <div>
      {/* Day picker: one chip per day, in the colour of that day's line */}
      <nav aria-label="Days" className="sticky top-14 z-30 border-b border-ink-200 bg-white md:top-16 print:hidden">
        <ol className="mx-auto flex max-w-7xl gap-2 overflow-x-auto px-4 py-3 sm:px-6 md:grid md:grid-cols-7 md:overflow-visible">
          {dayPlans.map((dp) => {
            const l = LINES[lineForDay(dp.dayNumber)];
            const selected = dp.dayNumber === day.dayNumber;
            return (
              <li key={dp.dayNumber} className="shrink-0 md:shrink">
                <a
                  ref={(el) => { chipRefs.current[dp.dayNumber] = el; }}
                  href={href('days', dp.dayNumber)}
                  aria-current={selected ? 'page' : undefined}
                  className={`block min-w-[5.25rem] rounded border-b-4 px-3 py-1.5 transition-colors duration-150 md:min-w-0 ${l.ring} ${
                    selected ? `${l.solid} text-white` : 'bg-chalk-100 text-ink-900 hover:bg-chalk-200'
                  }`}
                >
                  <span className="block font-display text-xl font-semibold leading-tight">Day {dp.dayNumber}</span>
                  <span className={`block whitespace-nowrap text-xs ${selected ? 'text-white/90' : 'text-ink-600'}`}>
                    {formatShortDate(dayDate(startDate, dp.dayNumber))}
                  </span>
                </a>
              </li>
            );
          })}
        </ol>
      </nav>

      <div className="mx-auto max-w-7xl gap-10 px-4 py-6 sm:px-6 md:py-8 lg:grid lg:grid-cols-[minmax(0,1fr)_minmax(24rem,30rem)]">
        <div className="min-w-0">
          {/* Day header */}
          <header className="space-y-3">
            <div className="flex flex-wrap items-center gap-2">
              <span className={`line-badge ${line.badge}`}>{line.label}</span>
              <span className="text-sm text-ink-700">{formatLongDate(date)}</span>
              <span className={`rounded-full px-2.5 py-0.5 text-sm font-semibold ${PACE_STYLE[day.fatigueScore]}`}>{day.fatigueScore} pace</span>
            </div>
            <h1 className="font-display text-4xl font-semibold leading-none text-ink-900 sm:text-6xl">{day.title}</h1>
            <p className="text-lg font-semibold text-ink-700">{day.subtitle}</p>
            <p className="max-w-prose leading-relaxed text-ink-700">{day.editorialIntro}</p>

            <dl className="grid max-w-md grid-cols-3 gap-4 border-t-4 border-ink-900 pt-3">
              <div>
                <dt className="text-sm text-ink-600">Stops</dt>
                <dd className="font-display text-2xl font-semibold leading-tight">{day.activities.length}</dd>
              </div>
              <div>
                <dt className="text-sm text-ink-600">Out for</dt>
                <dd className="font-display text-2xl font-semibold leading-tight">{formatDuration(totalMinutes)}</dd>
              </div>
              <div>
                <dt className="text-sm text-ink-600">Spend</dt>
                <dd className="font-display text-2xl font-semibold leading-tight">{formatDualCurrency(totalCost).thb}</dd>
              </div>
            </dl>
          </header>

          {(warnings.length > 0 || day.luggageStrategy) && (
            <div className="mt-6 space-y-2">
              {warnings.map((w, i) => (
                <div key={i} className="flex items-start gap-2.5 rounded-r border-l-4 border-saffron-500 bg-saffron-50 p-3 text-saffron-900">
                  <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-saffron-700" aria-hidden="true" />
                  <span>{w}</span>
                </div>
              ))}
              {day.luggageStrategy && (
                <div className="flex items-start gap-2.5 rounded-r border-l-4 border-ink-900 bg-white p-3 text-ink-800">
                  <Luggage className="mt-0.5 h-5 w-5 shrink-0 text-ink-700" aria-hidden="true" />
                  <span><span className="font-semibold">Luggage: </span>{day.luggageStrategy}</span>
                </div>
              )}
            </div>
          )}

          {/* On phones the map opens inline; on desktop it sits beside the day */}
          {!isDesktop && mapStops.length > 0 && (
            <div ref={mapAnchorRef} className="mt-6 space-y-3">
              <button type="button" onClick={() => setShowMap((v) => !v)} aria-expanded={showMap} className="btn btn-quiet w-full">
                <MapIcon className="h-4 w-4" aria-hidden="true" />
                {showMap ? 'Hide the map' : `Show ${mapStops.length} ${mapStops.length === 1 ? 'stop' : 'stops'} on the map`}
              </button>
              {showMap && mapPanel('h-80')}
            </div>
          )}

          {/* Timeline: stops are stations on the day's line */}
          <section aria-labelledby="stops-heading" className="mt-8">
            <h2 id="stops-heading" className="sr-only">Stops</h2>

            {day.activities.length === 0 ? (
              <p className="rounded-lg border border-dashed border-ink-300 bg-white p-6 text-center text-ink-700">
                Nothing planned for this day yet. Add the first stop.
              </p>
            ) : (
              <ol>
                {day.activities.map((a, i) => {
                  const first = i === 0;
                  const last = i === day.activities.length - 1;
                  // The line runs station to station: down from the dot (first), through (middle), or just to the dot (last)
                  const segment = day.activities.length === 1 ? 'hidden' : first ? 'top-6 bottom-0' : last ? 'top-0 h-6' : 'inset-y-0';
                  return (
                    <li key={a.id} className="grid grid-cols-[2.5rem_minmax(0,1fr)] gap-x-3 sm:gap-x-4">
                      {!first && (
                        <>
                          <span aria-hidden="true" className="relative">
                            <span className={`absolute left-[17px] inset-y-0 w-[6px] ${line.solid}`} />
                          </span>
                          <p className="flex items-center gap-1.5 py-3 text-sm text-ink-600">
                            <Navigation className="h-4 w-4 shrink-0" aria-hidden="true" />
                            {a.transportMethod}, {a.travelTimeMinutes} min
                          </p>
                        </>
                      )}

                      <div className="relative pt-1">
                        <span aria-hidden="true" className={`absolute left-[17px] w-[6px] ${line.solid} ${segment}`} />
                        <StopDot
                          line={lineKey}
                          done={a.completed}
                          label={`${a.title}: ${a.completed ? 'done, mark as not done' : 'mark as done'}`}
                          onToggle={() => toggleActivityComplete(day.dayNumber, a.id)}
                        />
                      </div>
                      <div className="pb-0">
                        <StopCard
                          activity={a}
                          line={lineKey}
                          isFirst={first}
                          isLast={last}
                          isActive={activeId === a.id}
                          canShowOnMap={mappable.has(a.id)}
                          cost={formatDualCurrency(a.estimatedCostTHB).thb}
                          onEdit={() => setDialog({ mode: 'edit', id: a.id })}
                          onMoveUp={() => reorderActivities(day.dayNumber, i, i - 1)}
                          onMoveDown={() => reorderActivities(day.dayNumber, i, i + 1)}
                          onFocusOnMap={() => focusOnMap(a.id)}
                        />
                      </div>
                    </li>
                  );
                })}
              </ol>
            )}

            <button
              type="button"
              onClick={() => setDialog({ mode: 'add' })}
              className="mt-4 flex w-full items-center justify-center gap-2 rounded-lg border-2 border-dashed border-ink-300 bg-white py-4 font-semibold text-ink-800 transition-colors duration-150 hover:border-ink-500 hover:bg-chalk-100 print:hidden"
            >
              <Plus className="h-5 w-5" aria-hidden="true" /> Add a stop
            </button>
          </section>

          {/* Previous and next day */}
          <nav aria-label="Previous and next day" className="mt-10 grid grid-cols-2 gap-3 print:hidden">
            {prev ? (
              <a href={href('days', prev.dayNumber)} className="group flex flex-col rounded-lg border border-ink-200 bg-white p-3 hover:border-ink-400">
                <span className="flex items-center gap-1 text-sm text-ink-600"><ArrowLeft className="h-4 w-4" aria-hidden="true" /> Day {prev.dayNumber}</span>
                <span className="font-display text-lg font-semibold leading-tight text-ink-900">{prev.title}</span>
              </a>
            ) : <span />}
            {next ? (
              <a href={href('days', next.dayNumber)} className="group col-start-2 flex flex-col items-end rounded-lg border border-ink-200 bg-white p-3 text-right hover:border-ink-400">
                <span className="flex items-center gap-1 text-sm text-ink-600">Day {next.dayNumber} <ArrowRight className="h-4 w-4" aria-hidden="true" /></span>
                <span className="font-display text-lg font-semibold leading-tight text-ink-900">{next.title}</span>
              </a>
            ) : <span />}
          </nav>
        </div>

        {isDesktop && (
          <aside aria-label="Map" className="sticky top-36 h-[calc(100dvh-10.5rem)] self-start print:hidden">
            {mapStops.length > 0 ? (
              mapPanel('min-h-0 flex-1')
            ) : (
              <p className="rounded-lg border border-dashed border-ink-300 bg-white p-6 text-ink-700">
                None of this day&rsquo;s stops are on the map yet.
              </p>
            )}
          </aside>
        )}
      </div>

      {dialog && (
        <StopDialog
          key={dialog.mode === 'edit' ? dialog.id : 'new'}
          dayNumber={day.dayNumber}
          activity={editing}
          onClose={() => setDialog(null)}
        />
      )}
    </div>
  );
};
