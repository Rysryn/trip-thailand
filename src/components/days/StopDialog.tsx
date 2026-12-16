import React, { useState } from 'react';
import { Trash2, X } from 'lucide-react';
import { useTrip } from '../../context/TripContext';
import { Activity, Category } from '../../types';

const CATEGORIES: Category[] = [
  'Attraction', 'Temple / Culture', 'Beach', 'Food / Restaurant', 'Café / Coffee', 'Dessert', 'Cocktail Bar',
  'Nightlife', 'Shopping', 'Market', 'Photo / Camera Shopping', 'Museum / Immersive Experience', 'Transport Hub', 'Hotel',
];

interface StopDialogProps {
  /** The day this stop is on (or will be added to). */
  dayNumber: number;
  /** Leave out to add a new stop. */
  activity?: Activity;
  onClose: () => void;
}

export const StopDialog: React.FC<StopDialogProps> = ({ dayNumber, activity, onClose }) => {
  const { dayPlans, addActivity, updateActivity, deleteActivity, moveActivityToDay } = useTrip();
  const editing = Boolean(activity);

  const [day, setDay] = useState(dayNumber);
  const [form, setForm] = useState({
    title: activity?.title ?? '',
    timeSlot: activity?.timeSlot ?? ('Morning' as Activity['timeSlot']),
    startTime: activity?.startTime ?? '09:00',
    durationMinutes: activity?.durationMinutes ?? 90,
    category: activity?.category ?? ('Attraction' as Category),
    location: activity?.location ?? '',
    description: activity?.description ?? '',
    estimatedCostTHB: activity?.estimatedCostTHB ?? 0,
    transportMethod: activity?.transportMethod ?? 'Grab / BTS',
    travelTimeMinutes: activity?.travelTimeMinutes ?? 15,
    personalNotes: activity?.personalNotes ?? '',
    isOptional: activity?.isOptional ?? false,
    reservationRequired: activity?.reservationRequired ?? false,
  });

  const set = <K extends keyof typeof form>(key: K, value: (typeof form)[K]) => setForm((f) => ({ ...f, [key]: value }));

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const title = form.title.trim();
    if (!title) return;

    const values = {
      ...form,
      title,
      venueName: activity?.venueName || title,
      durationMinutes: Number(form.durationMinutes) || 0,
      estimatedCostTHB: Number(form.estimatedCostTHB) || 0,
      travelTimeMinutes: Number(form.travelTimeMinutes) || 0,
    };

    if (activity) {
      if (day !== dayNumber) moveActivityToDay(dayNumber, day, activity.id);
      updateActivity(day, activity.id, values);
    } else {
      addActivity(day, {
        id: `act-${Date.now()}`,
        dayNumber: day,
        priority: 'must_visit',
        completed: false,
        ...values,
      });
    }
    onClose();
  };

  const remove = () => {
    if (!activity) return;
    if (window.confirm(`Delete "${activity.title}" from day ${dayNumber}?`)) {
      deleteActivity(dayNumber, activity.id);
      onClose();
    }
  };

  return (
    <div className="scrim" onClick={onClose}>
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="stop-dialog-title"
        className="dialog max-h-[92dvh] max-w-lg overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
        onKeyDown={(e) => { if (e.key === 'Escape') onClose(); }}
      >
        <div className="sticky top-0 z-10 flex items-center justify-between gap-3 border-b border-ink-200 bg-white px-5 py-3">
          <h2 id="stop-dialog-title" className="font-display text-2xl font-semibold text-ink-900">
            {editing ? 'Edit stop' : `Add a stop to day ${dayNumber}`}
          </h2>
          <button type="button" onClick={onClose} className="btn-icon" aria-label="Close">
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        <form onSubmit={submit} className="space-y-4 p-5">
          <div>
            <label htmlFor="stop-title" className="field-label">Name</label>
            <input
              id="stop-title"
              type="text"
              required
              autoFocus={!editing}
              placeholder="Afternoon tea at Pieces Cafe, Song Wat"
              value={form.title}
              onChange={(e) => set('title', e.target.value)}
              className="field"
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label htmlFor="stop-day" className="field-label">Day</label>
              <select id="stop-day" value={day} onChange={(e) => setDay(Number(e.target.value))} className="field">
                {dayPlans.map((d) => (
                  <option key={d.dayNumber} value={d.dayNumber}>Day {d.dayNumber}</option>
                ))}
              </select>
            </div>
            <div>
              <label htmlFor="stop-time" className="field-label">Start time</label>
              <input id="stop-time" type="time" value={form.startTime} onChange={(e) => set('startTime', e.target.value)} className="field" />
            </div>
            <div>
              <label htmlFor="stop-slot" className="field-label">Part of the day</label>
              <select id="stop-slot" value={form.timeSlot} onChange={(e) => set('timeSlot', e.target.value as Activity['timeSlot'])} className="field">
                {['Morning', 'Afternoon', 'Evening', 'Night', 'Flexible'].map((s) => <option key={s}>{s}</option>)}
              </select>
            </div>
            <div>
              <label htmlFor="stop-duration" className="field-label">How long (minutes)</label>
              <input id="stop-duration" type="number" min={0} inputMode="numeric" value={form.durationMinutes} onChange={(e) => set('durationMinutes', Number(e.target.value))} className="field" />
            </div>
          </div>

          <div>
            <label htmlFor="stop-category" className="field-label">Kind of stop</label>
            <select id="stop-category" value={form.category} onChange={(e) => set('category', e.target.value as Category)} className="field">
              {CATEGORIES.map((c) => <option key={c}>{c}</option>)}
            </select>
          </div>

          <div>
            <label htmlFor="stop-location" className="field-label">Where</label>
            <input id="stop-location" type="text" placeholder="Song Wat Road, Chinatown" value={form.location} onChange={(e) => set('location', e.target.value)} className="field" />
          </div>

          <div>
            <label htmlFor="stop-desc" className="field-label">What you'll do</label>
            <textarea id="stop-desc" rows={3} placeholder="Dishes to order, a good photo spot…" value={form.description} onChange={(e) => set('description', e.target.value)} className="field" />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label htmlFor="stop-cost" className="field-label">Cost (THB)</label>
              <input id="stop-cost" type="number" min={0} inputMode="numeric" value={form.estimatedCostTHB} onChange={(e) => set('estimatedCostTHB', Number(e.target.value))} className="field" />
            </div>
            <div>
              <label htmlFor="stop-travel" className="field-label">Travel time (minutes)</label>
              <input id="stop-travel" type="number" min={0} inputMode="numeric" value={form.travelTimeMinutes} onChange={(e) => set('travelTimeMinutes', Number(e.target.value))} className="field" />
            </div>
          </div>

          <div>
            <label htmlFor="stop-transport" className="field-label">How you'll get there</label>
            <input id="stop-transport" type="text" placeholder="BTS, Grab" value={form.transportMethod} onChange={(e) => set('transportMethod', e.target.value)} className="field" />
          </div>

          <div>
            <label htmlFor="stop-notes" className="field-label">Your note</label>
            <textarea id="stop-notes" rows={2} value={form.personalNotes} onChange={(e) => set('personalNotes', e.target.value)} className="field" />
          </div>

          <div className="space-y-2">
            <label className="flex cursor-pointer items-center gap-2">
              <input type="checkbox" checked={form.isOptional} onChange={(e) => set('isOptional', e.target.checked)} className="h-5 w-5 rounded border-ink-300" />
              <span>This stop is optional</span>
            </label>
            <label className="flex cursor-pointer items-center gap-2">
              <input type="checkbox" checked={form.reservationRequired} onChange={(e) => set('reservationRequired', e.target.checked)} className="h-5 w-5 rounded border-ink-300" />
              <span>Needs a booking</span>
            </label>
          </div>

          <div className="flex items-center justify-between gap-2 border-t border-ink-200 pt-4">
            {editing ? (
              <button type="button" onClick={remove} className="btn text-taxi-700 hover:bg-taxi-50">
                <Trash2 className="h-4 w-4" aria-hidden="true" /> Delete
              </button>
            ) : <span />}
            <div className="flex gap-2">
              <button type="button" onClick={onClose} className="btn btn-quiet">Cancel</button>
              <button type="submit" className="btn btn-primary">{editing ? 'Save changes' : 'Add stop'}</button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
};
