import React from 'react';
import { ArrowRight, Map as MapIcon } from 'lucide-react';
import { useTrip } from '../context/TripContext';
import { RouteStrip } from '../components/ui/RouteStrip';
import { LINES, lineForCity, lineForDay } from '../components/ui/lines';
import { dayDate, formatLongDate, formatShortDate } from '../lib/trip';
import { href } from '../router';

const HERO_IMAGE = 'https://images.unsplash.com/photo-1508009603885-50cf7c579365?auto=format&fit=crop&w=1600&q=85';

const PACE_STYLE = {
  Relaxed: 'bg-pine-100 text-pine-800',
  Moderate: 'bg-saffron-100 text-saffron-900',
  Intense: 'bg-taxi-100 text-taxi-800',
} as const;

const dayRange = (days: number[]) =>
  days.length === 1 ? `Day ${days[0]}` : `Days ${days[0]}\u2013${days[days.length - 1]}`;

export const TripScreen: React.FC = () => {
  const {
    tripTitle, subtitle, tagline, startDate, travellers, dayPlans, accommodations,
    budgetItems, checklist, formatDualCurrency,
  } = useTrip();

  const first = dayDate(startDate, 1);
  const planned = budgetItems.reduce((sum, b) => sum + b.plannedCostTHB, 0);
  const done = checklist.filter((c) => c.completed).length;
  const donePct = checklist.length ? Math.round((done / checklist.length) * 100) : 0;

  return (
    <div>
      {/* Hero: the photograph carries the place, the panel carries the plan */}
      <section aria-labelledby="trip-title" className="bg-ink-900 text-white lg:grid lg:min-h-[34rem] lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)]">
        <div className="relative aspect-[4/3] bg-ink-800 sm:aspect-[16/9] lg:order-2 lg:aspect-auto">
          <img
            src={HERO_IMAGE}
            alt="Tuk-tuks on a rain-wet Bangkok street at night, lit by neon signs"
            className="absolute inset-0 h-full w-full object-cover object-center"
          />
        </div>

        <div className="mx-auto flex w-full max-w-2xl flex-col justify-center gap-6 px-4 py-8 sm:px-6 lg:order-1 lg:max-w-none lg:px-12 lg:py-14 xl:pl-[max(3rem,calc((100vw-80rem)/2+1.5rem))]">
          <div>
            <h1 id="trip-title" className="font-display text-7xl font-extrabold uppercase leading-[0.85] text-saffron-400 sm:text-8xl">
              {tripTitle}
            </h1>
            <p className="mt-3 font-display text-2xl font-semibold uppercase leading-tight text-white sm:text-3xl">{subtitle}</p>
            <p className="mt-2 max-w-md text-ink-200">{tagline}</p>
          </div>

          <dl className="grid grid-cols-3 gap-4 border-t border-ink-700 pt-5">
            <div>
              <dt className="text-sm text-ink-300">Length</dt>
              <dd className="font-display text-2xl font-semibold leading-tight">7 days, 6 nights</dd>
            </div>
            <div>
              <dt className="text-sm text-ink-300">Travellers</dt>
              <dd className="font-display text-2xl font-semibold leading-tight">{travellers}</dd>
            </div>
            <div>
              <dt className="text-sm text-ink-300">Leaving</dt>
              <dd className="font-display text-2xl font-semibold leading-tight">{formatShortDate(first)}</dd>
              <dd className="text-sm text-ink-300">{first.getFullYear()}, provisional</dd>
            </div>
          </dl>

          <RouteStrip labels tone="dark" />

          <div className="flex flex-wrap gap-3">
            <a href={href('days', 1)} className="btn btn-signal">
              Start with day 1 <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
            <a href={href('map')} className="btn border border-ink-600 text-white hover:bg-ink-800">
              <MapIcon className="h-4 w-4" aria-hidden="true" /> See the route
            </a>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-7xl space-y-12 px-4 py-8 sm:px-6 md:py-12">
        {/* Seven days */}
        <section aria-labelledby="days-heading">
          <h2 id="days-heading" className="font-display text-3xl font-semibold text-ink-900 sm:text-4xl">The seven days</h2>
          <ol className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {dayPlans.map((dp) => {
              const line = LINES[lineForDay(dp.dayNumber)];
              return (
                <li key={dp.dayNumber}>
                  <a
                    href={href('days', dp.dayNumber)}
                    className="group flex h-full overflow-hidden rounded-lg border border-ink-200 bg-white transition-colors duration-150 hover:border-ink-400 sm:flex-col"
                  >
                    <div className="relative w-28 shrink-0 bg-ink-200 sm:h-36 sm:w-full">
                      <img src={dp.heroImage} alt="" loading="lazy" className="absolute inset-0 h-full w-full object-cover" />
                      <span className={`absolute inset-x-0 bottom-0 h-1.5 ${line.solid}`} aria-hidden="true" />
                    </div>
                    <div className="flex min-w-0 flex-1 flex-col gap-1 p-3 sm:p-4">
                      <p className={`text-sm font-semibold ${line.text}`}>
                        Day {dp.dayNumber}, {formatShortDate(dayDate(startDate, dp.dayNumber))}
                      </p>
                      <h3 className="font-display text-xl font-semibold leading-tight text-ink-900 sm:text-2xl">{dp.title}</h3>
                      <p className="line-clamp-2 text-sm text-ink-600">{dp.clusterName}</p>
                      <p className="mt-auto flex items-center gap-2 pt-2 text-sm text-ink-700">
                        {dp.activities.length} stops
                        <span className={`rounded-full px-2 py-0.5 text-xs font-semibold ${PACE_STYLE[dp.fatigueScore]}`}>{dp.fatigueScore}</span>
                      </p>
                    </div>
                  </a>
                </li>
              );
            })}
          </ol>
        </section>

        <div className="grid gap-8 lg:grid-cols-[minmax(0,3fr)_minmax(0,2fr)]">
          {/* Where you sleep */}
          <section aria-labelledby="stay-heading">
            <div className="flex items-baseline justify-between gap-4">
              <h2 id="stay-heading" className="font-display text-3xl font-semibold text-ink-900">Where you sleep</h2>
              <a href={href('more', 'hotels')} className="text-sm font-semibold text-gulf-700 underline underline-offset-2 hover:text-gulf-800">All hotels</a>
            </div>
            <ul className="mt-4 space-y-3">
              {accommodations.map((acc) => {
                const line = LINES[lineForCity(acc.city)];
                return (
                  <li key={acc.id} className={`flex items-start justify-between gap-4 rounded-lg border-l-4 bg-white p-4 ${line.rule}`}>
                    <div className="min-w-0">
                      <p className={`text-sm font-semibold ${line.text}`}>
                        {dayRange(acc.dayNumbers)}, {acc.nights} {acc.nights === 1 ? 'night' : 'nights'}
                      </p>
                      <p className="font-display text-xl font-semibold leading-tight text-ink-900">{acc.neighborhood}</p>
                      <p className="text-sm text-ink-600">{acc.hotelName}</p>
                    </div>
                    <p className="shrink-0 font-display text-xl font-semibold tabular-nums text-ink-900">
                      {formatDualCurrency(acc.totalCostTHB).thb}
                    </p>
                  </li>
                );
              })}
            </ul>
          </section>

          {/* Status */}
          <section aria-labelledby="status-heading" className="space-y-4">
            <h2 id="status-heading" className="font-display text-3xl font-semibold text-ink-900">Before you go</h2>

            <a href={href('more', 'checklist')} className="block rounded-lg border border-ink-200 bg-white p-4 transition-colors duration-150 hover:border-ink-400">
              <div className="flex items-baseline justify-between gap-3">
                <p className="font-display text-xl font-semibold text-ink-900">Checklist</p>
                <p className="text-sm text-ink-700">{done} of {checklist.length} done</p>
              </div>
              <div className="mt-3 h-2 overflow-hidden rounded-full bg-ink-100" role="progressbar" aria-valuemin={0} aria-valuemax={100} aria-valuenow={donePct} aria-label="Checklist progress">
                <div className="h-full rounded-full bg-pine-600" style={{ width: `${donePct}%` }} />
              </div>
            </a>

            <a href={href('more', 'budget')} className="block rounded-lg border border-ink-200 bg-white p-4 transition-colors duration-150 hover:border-ink-400">
              <p className="font-display text-xl font-semibold text-ink-900">Budget planned</p>
              <p className="mt-1 font-display text-4xl font-semibold tabular-nums text-ink-900">{formatDualCurrency(planned).thb}</p>
              <p className="text-sm text-ink-600">about {formatDualCurrency(planned).inr}, for {travellers} travellers</p>
            </a>

            <p className="text-sm text-ink-600">
              Starts {formatLongDate(first)}. Hours and prices change, so recheck anything marked &ldquo;needs verification&rdquo; before you go.
            </p>
          </section>
        </div>
      </div>
    </div>
  );
};
