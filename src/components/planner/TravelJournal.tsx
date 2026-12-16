import React, { useState } from 'react';
import { useTrip } from '../../context/TripContext';
import { JournalEntry } from '../../types';
import { 
  Camera, 
  Star, 
  Plus, 
  Trash2, 
  Sparkles, 
  Calendar, 
  MapPin, 
  DollarSign, 
  Image as ImageIcon 
} from 'lucide-react';

export const TravelJournal: React.FC = () => {
  const { journalEntries, addJournalEntry, deleteJournalEntry, formatDualCurrency } = useTrip();

  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [newEntry, setNewEntry] = useState<Partial<JournalEntry>>({
    title: '',
    location: 'Bangkok',
    content: '',
    date: 'Day 1',
    photoUrls: ['https://images.unsplash.com/photo-1508009603885-50cf7c579365?auto=format&fit=crop&w=800&q=80'],
    rating: 5,
    highlights: ['First Thai meal', 'Tuk-tuk ride'],
    expensesTHB: 800,
    mood: 'Inspired'
  });

  const [newHighlightInput, setNewHighlightInput] = useState('');
  const [newPhotoInput, setNewPhotoInput] = useState('');

  const handleSaveEntry = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newEntry.title || !newEntry.content) return;

    addJournalEntry({
      id: `journal-${Date.now()}`,
      title: newEntry.title,
      location: newEntry.location || 'Thailand',
      content: newEntry.content,
      date: newEntry.date || new Date().toISOString().split('T')[0],
      photoUrls: newEntry.photoUrls || [],
      rating: Number(newEntry.rating) || 5,
      highlights: newEntry.highlights || [],
      expensesTHB: Number(newEntry.expensesTHB) || 0,
      mood: newEntry.mood as JournalEntry['mood'] || 'Inspired'
    });

    setIsAddModalOpen(false);
    setNewEntry({
      title: '',
      location: 'Bangkok',
      content: '',
      date: 'Day 1',
      photoUrls: ['https://images.unsplash.com/photo-1508009603885-50cf7c579365?auto=format&fit=crop&w=800&q=80'],
      rating: 5,
      highlights: [],
      mood: 'Inspired'
    });
  };

  return (
    <div className="space-y-6 font-sans">
      {/* Header */}
      <div className="pb-4 border-b border-ink-200 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="font-display text-3xl sm:text-4xl font-semibold text-ink-900">
            Journal
          </h2>
          <p className="text-sm text-ink-600 mt-0.5">
            Photos and notes from each day.
          </p>
        </div>

        <button
          onClick={() => setIsAddModalOpen(true)}
          className="btn btn-primary self-start md:self-auto"
        >
          <Plus className="w-4 h-4" /> Add an entry
        </button>
      </div>

      {/* Journal Cards Stream */}
      <div className="space-y-6">
        {journalEntries.map((entry) => (
          <div
            key={entry.id}
            className="p-6 rounded-lg bg-white border border-ink-200 space-y-4"
          >
            {/* Entry Meta Header */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-3 border-b border-chalk-200">
              <div>
                <span className=" text-sm text-ink-900 font-bold block">
                  {entry.date}, {entry.location}
                </span>
                <h3 className="font-display text-xl sm:text-2xl font-bold text-ink-900 mt-0.5">
                  {entry.title}
                </h3>
              </div>

              <div className="flex items-center gap-3">
                <span className="italic text-xl text-ink-800 font-bold">
                  Mood: {entry.mood}
                </span>
                <div className="flex items-center text-saffron-500">
                  {Array.from({ length: entry.rating }).map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-saffron-500" />
                  ))}
                </div>
                <button
                  onClick={() => deleteJournalEntry(entry.id)}
                  className="p-1 rounded text-ink-600 hover:text-ink-900 ml-2"
                  title="Delete Entry"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Content Text in Editorial Serif/Hand format */}
            <p className="italic text-lg text-ink-800 leading-relaxed italic bg-chalk-50/70 p-4 rounded-lg border border-chalk-200">
              "{entry.content}"
            </p>

            {/* Highlights Tag Cloud */}
            {entry.highlights.length > 0 && (
              <div className="flex flex-wrap items-center gap-1.5 text-sm">
                <span className="text-sm font-bold text-ink-600 mr-1">Highlights:</span>
                {entry.highlights.map((h, i) => (
                  <span
                    key={i}
                    className="px-2.5 py-0.5 rounded-full bg-gulf-50 text-ink-800 border border-gulf-100 text-sm font-medium"
                  >
                    ★ {h}
                  </span>
                ))}
              </div>
            )}

            {/* Photo Gallery Grid */}
            {entry.photoUrls.length > 0 && (
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3 pt-2">
                {entry.photoUrls.map((url, i) => (
                  <div key={i} className="h-36 rounded-lg overflow-hidden border border-ink-200 relative group bg-ink-900">
                    <img
                      src={url}
                      alt={`Memory ${i + 1}`}
                      className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                  </div>
                ))}
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Add Entry Modal */}
      {isAddModalOpen && (
        <div className="scrim">
          <div className="dialog max-w-lg max-h-[90vh] overflow-y-auto p-6">
            <div className="flex items-center justify-between pb-3 border-b border-chalk-200 mb-4">
              <h3 className="font-display text-xl font-bold text-ink-900">Add Travel Memory</h3>
              <button
                onClick={() => setIsAddModalOpen(false)}
                className="btn-icon" aria-label="Close"
              >
                ✕
              </button>
            </div>

            <form onSubmit={handleSaveEntry} className="space-y-4 text-sm">
              <div>
                <label className="field-label">Entry Title *</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Sunset at Red Temp & Wonnapha Seafood"
                  value={newEntry.title}
                  onChange={(e) => setNewEntry({ ...newEntry, title: e.target.value })}
                  className="field"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="field-label">Day / Date</label>
                  <input
                    type="text"
                    placeholder="Day 4"
                    value={newEntry.date}
                    onChange={(e) => setNewEntry({ ...newEntry, date: e.target.value })}
                    className="field"
                  />
                </div>

                <div>
                  <label className="field-label">Location</label>
                  <input
                    type="text"
                    placeholder="Bang Saen"
                    value={newEntry.location}
                    onChange={(e) => setNewEntry({ ...newEntry, location: e.target.value })}
                    className="field"
                  />
                </div>
              </div>

              <div>
                <label className="field-label">Reflections & Notes *</label>
                <textarea
                  rows={4}
                  required
                  placeholder="Describe the sensations, aromas, tastes, or serendipitous moments..."
                  value={newEntry.content}
                  onChange={(e) => setNewEntry({ ...newEntry, content: e.target.value })}
                  className="field"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="field-label">Mood</label>
                  <select
                    value={newEntry.mood}
                    onChange={(e) => setNewEntry({ ...newEntry, mood: e.target.value as JournalEntry['mood'] })}
                    className="field"
                  >
                    <option value="Inspired">Inspired</option>
                    <option value="Relaxed">Relaxed</option>
                    <option value="Adventurous">Adventurous</option>
                    <option value="Culinary Bliss">Culinary Bliss</option>
                    <option value="Sunset Chill">Sunset Chill</option>
                  </select>
                </div>

                <div>
                  <label className="field-label">Rating (1 to 5 Stars)</label>
                  <select
                    value={newEntry.rating}
                    onChange={(e) => setNewEntry({ ...newEntry, rating: Number(e.target.value) })}
                    className="field"
                  >
                    <option value="5">★★★★★ (5/5)</option>
                    <option value="4">★★★★☆ (4/5)</option>
                    <option value="3">★★★☆☆ (3/5)</option>
                  </select>
                </div>
              </div>

              {/* Photo URLs */}
              <div>
                <label className="field-label">Photo Image URL</label>
                <div className="flex gap-2">
                  <input
                    type="url"
                    placeholder="https://images.unsplash.com/..."
                    value={newPhotoInput}
                    onChange={(e) => setNewPhotoInput(e.target.value)}
                    className="flex-1 p-2 rounded-md border border-ink-200 bg-white text-sm"
                  />
                  <button
                    type="button"
                    onClick={() => {
                      if (newPhotoInput) {
                        setNewEntry({
                          ...newEntry,
                          photoUrls: [...(newEntry.photoUrls || []), newPhotoInput]
                        });
                        setNewPhotoInput('');
                      }
                    }}
                    className="btn btn-quiet"
                  >
                    Add
                  </button>
                </div>
              </div>

              <div className="flex justify-end gap-2 pt-3 border-t border-chalk-200">
                <button
                  type="button"
                  onClick={() => setIsAddModalOpen(false)}
                  className="btn btn-quiet"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="btn btn-primary"
                >
                  Save Entry
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
