import React, { useRef } from 'react';
import { Download, Printer, RotateCcw, Upload } from 'lucide-react';
import { useTrip } from '../../context/TripContext';

const NOTE_FIELDS = [
  { key: 'things_we_might_change', label: 'Things we might change' },
  { key: 'places_to_research', label: 'Places to research' },
  { key: 'restaurants_to_try', label: 'Restaurants to try' },
  { key: 'bars_to_visit', label: 'Bars to visit' },
  { key: 'shopping_wishlist', label: 'Shopping wish list' },
  { key: 'rainy_day_alternatives', label: 'If it rains' },
  { key: 'experiences_to_book', label: 'Things to book' },
];

export const NotesPanel: React.FC = () => {
  const { customNotes, setCustomNote } = useTrip();

  return (
    <div className="space-y-6">
      <header className="border-b border-ink-200 pb-4">
        <h2 className="font-display text-3xl font-semibold text-ink-900 sm:text-4xl">Notes</h2>
        <p className="mt-1 text-ink-700">Loose ideas for the whole trip. They save as you type.</p>
      </header>
      <div className="grid gap-4 md:grid-cols-2">
        {NOTE_FIELDS.map((n) => (
          <div key={n.key}>
            <label htmlFor={`note-${n.key}`} className="field-label">{n.label}</label>
            <textarea
              id={`note-${n.key}`}
              rows={4}
              value={customNotes[n.key] || ''}
              onChange={(e) => setCustomNote(n.key, e.target.value)}
              className="field"
              placeholder="Add a note"
            />
          </div>
        ))}
      </div>
    </div>
  );
};

export const SettingsPanel: React.FC = () => {
  const {
    startDate, setStartDate, thbToInrRate, setThbToInrRate, travellerNames, setTravellerNames,
    exportTripData, importTripData, resetToDefaults,
  } = useTrip();
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleExport = () => {
    const blob = new Blob([exportTripData()], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `Thailand_Trip_Plan_${new Date().toISOString().split('T')[0]}.json`;
    link.click();
    URL.revokeObjectURL(url);
  };

  const handleImport = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (event) => {
      const content = event.target?.result as string;
      if (!content) return;
      alert(importTripData(content) ? 'Trip data imported.' : 'That file could not be read. Choose a JSON file exported from this app.');
    };
    reader.readAsText(file);
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  const handleReset = () => {
    if (window.confirm('Reset all trip data, notes and itineraries to the original plan? This cannot be undone.')) {
      resetToDefaults();
    }
  };

  return (
    <div className="space-y-8">
      <header className="border-b border-ink-200 pb-4">
        <h2 className="font-display text-3xl font-semibold text-ink-900 sm:text-4xl">Trip settings</h2>
        <p className="mt-1 text-ink-700">Everything saves on this device. Export a backup before you clear your browser data.</p>
      </header>

      <section aria-labelledby="settings-trip" className="panel max-w-xl space-y-4 p-5">
        <h3 id="settings-trip" className="font-display text-2xl font-semibold text-ink-900">The trip</h3>
        <div>
          <label htmlFor="trip-start-date" className="field-label">First day of the trip</label>
          <input id="trip-start-date" type="date" value={startDate} onChange={(e) => setStartDate(e.target.value)} className="field" />
          <p className="mt-1 text-sm text-ink-600">Days, weekday checks and opening-day warnings all follow this date.</p>
        </div>
        <div className="grid gap-3 sm:grid-cols-2">
          {[0, 1].map((i) => (
            <div key={i}>
              <label htmlFor={`traveller-${i}`} className="field-label">Traveller {i + 1}</label>
              <input
                id={`traveller-${i}`}
                type="text"
                value={travellerNames[i]}
                onChange={(e) => {
                  const names: [string, string] = [...travellerNames];
                  names[i] = e.target.value;
                  setTravellerNames(names);
                }}
                className="field"
              />
            </div>
          ))}
        </div>
        <div>
          <label htmlFor="thb-inr" className="field-label">Rupees per baht</label>
          <input
            id="thb-inr"
            type="number"
            step="0.01"
            min="0"
            inputMode="decimal"
            value={thbToInrRate}
            onChange={(e) => setThbToInrRate(Number(e.target.value))}
            className="field max-w-[10rem]"
          />
        </div>
      </section>

      <section aria-labelledby="settings-data" className="panel max-w-xl space-y-4 p-5">
        <h3 id="settings-data" className="font-display text-2xl font-semibold text-ink-900">Your data</h3>
        <div className="flex flex-wrap gap-2">
          <button type="button" onClick={handleExport} className="btn btn-quiet">
            <Download className="h-4 w-4" aria-hidden="true" /> Export a backup
          </button>
          <label className="btn btn-quiet cursor-pointer focus-within:outline focus-within:outline-[3px] focus-within:outline-gulf-600">
            <Upload className="h-4 w-4" aria-hidden="true" /> Restore from a backup
            <input ref={fileInputRef} type="file" accept=".json" onChange={handleImport} className="sr-only" />
          </label>
          <button type="button" onClick={() => window.print()} className="btn btn-quiet">
            <Printer className="h-4 w-4" aria-hidden="true" /> Print this page
          </button>
        </div>
        <div className="border-t border-ink-200 pt-4">
          <button type="button" onClick={handleReset} className="btn text-taxi-700 hover:bg-taxi-50">
            <RotateCcw className="h-4 w-4" aria-hidden="true" /> Reset to the original plan
          </button>
        </div>
      </section>
    </div>
  );
};
