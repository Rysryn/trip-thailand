import React, { useState } from 'react';
import { useTrip } from '../../context/TripContext';
import { Accommodation } from '../../types';
import { 
  Building, 
  MapPin, 
  DollarSign, 
  CheckCircle2, 
  Luggage, 
  Star, 
  Calendar,
  ExternalLink,
  Edit2
} from 'lucide-react';

export const HotelPlanner: React.FC = () => {
  const { accommodations, updateAccommodation, formatDualCurrency } = useTrip();
  const [editingHotel, setEditingHotel] = useState<Accommodation | null>(null);

  return (
    <div className="space-y-6 font-sans">
      {/* Header */}
      <div className="pb-4 border-b border-ink-200 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="font-display text-3xl sm:text-4xl font-semibold text-ink-900">
            Hotels
          </h2>
          <p className="text-sm text-ink-600 mt-0.5">
            Six nights across Bangkok, Pattaya and Bang Saen, with where your bags will be held between stays.
          </p>
        </div>
      </div>

      {/* Hotel Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {accommodations.map((acc) => (
          <div
            key={acc.id}
            className="rounded-lg overflow-hidden border border-ink-200 bg-white hover: transition-shadow flex flex-col justify-between"
          >
            {/* Header Image */}
            <div className="relative h-44 overflow-hidden bg-ink-900">
              <img
                src={acc.heroImage}
                alt={acc.hotelName}
                className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent" />
              
              <div className="absolute top-2.5 left-2.5 flex items-center gap-1.5">
                <span className="px-2.5 py-0.5 rounded-full bg-ink-900/80 backdrop-blur-sm text-white text-sm font-bold">
                  {acc.nights} {acc.nights > 1 ? "nights" : "night"}, {acc.dayNumbers.length > 1 ? "days" : "day"} {acc.dayNumbers.join(", ")}
                </span>
                <span className="px-2.5 py-0.5 rounded-full bg-black/60 text-chalk-200 text-sm">
                  {acc.city}
                </span>
              </div>

              <div className="absolute top-2.5 right-2.5">
                <span className={`px-2.5 py-0.5 rounded-full text-sm font-bold backdrop-blur-sm ${
                  acc.bookingStatus === 'booked' 
                    ? 'bg-pine-600 text-white' 
                    : 'bg-saffron-400 text-ink-900'
                }`}>
                  {acc.bookingStatus === 'booked' ? '✓ Booked' : 'Shortlisted'}
                </span>
              </div>

              <div className="absolute bottom-2.5 left-3.5 right-3.5 text-white">
                <h3 className="font-display font-semibold text-2xl leading-tight drop-">
                  {acc.hotelName}
                </h3>
                <span className="text-sm text-chalk-200">{acc.neighborhood}</span>
              </div>
            </div>

            {/* Details */}
            <div className="p-4 space-y-3 text-sm text-ink-700 flex-1 flex flex-col justify-between">
              <div className="space-y-1.5">
                <div className="flex items-center justify-between font-semibold">
                  <span className="text-ink-900">{acc.roomType}</span>
                  <div className="flex items-center gap-1 text-saffron-600">
                    <Star className="w-3.5 h-3.5 fill-saffron-500" />
                    <span>{acc.rating}</span>
                  </div>
                </div>

                <p className="text-sm text-ink-600 leading-relaxed">
                  <strong>Access:</strong> {acc.transportAccess}
                </p>

                <p className="text-sm text-ink-600 leading-relaxed">
                  <strong>Cancellation:</strong> {acc.cancellationPolicy}
                </p>
              </div>

              {/* Luggage Holding Confirmation */}
              <div className="p-2.5 rounded-md bg-chalk-100 border border-chalk-200 text-sm text-ink-900 space-y-0.5">
                <div className="font-bold flex items-center gap-1.5">
                  <Luggage className="w-3.5 h-3.5 text-ink-900" />
                  Luggage
                </div>
                <p className="text-ink-700 text-sm leading-relaxed">
                  {acc.luggageStorageDetails}
                </p>
              </div>

              {/* Pricing & Actions */}
              <div className="pt-2 border-t border-chalk-200 flex items-center justify-between">
                <div>
                  <span className="text-sm text-ink-600 block">Estimated cost ({acc.nights}N)</span>
                  <span className="font-bold text-ink-900 text-sm">
                    {formatDualCurrency(acc.totalCostTHB).combined}
                  </span>
                </div>

                <button
                  onClick={() => setEditingHotel(acc)}
                  className="flex items-center gap-1 px-3 py-1.5 rounded-md border border-ink-200 hover:bg-chalk-100 text-ink-700 font-semibold"
                >
                  <Edit2 className="w-3 h-3" /> Edit booking
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Edit Hotel Modal */}
      {editingHotel && (
        <div className="scrim">
          <div className="dialog max-w-lg max-h-[90vh] overflow-y-auto p-6">
            <div className="flex items-center justify-between pb-3 border-b border-chalk-200 mb-4">
              <h3 className="font-display text-xl font-bold text-ink-900">Edit Accommodation</h3>
              <button
                onClick={() => setEditingHotel(null)}
                className="btn-icon" aria-label="Close"
              >
                ✕
              </button>
            </div>

            <div className="space-y-4 text-sm">
              <div>
                <label className="field-label">Hotel Name</label>
                <input
                  type="text"
                  value={editingHotel.hotelName}
                  onChange={(e) => setEditingHotel({ ...editingHotel, hotelName: e.target.value })}
                  className="field"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="field-label">Booking Status</label>
                  <select
                    value={editingHotel.bookingStatus}
                    onChange={(e) => setEditingHotel({ ...editingHotel, bookingStatus: e.target.value as 'shortlisted' | 'booked' })}
                    className="field"
                  >
                    <option value="shortlisted">Shortlisted</option>
                    <option value="booked">Booked (Confirmed)</option>
                  </select>
                </div>

                <div>
                  <label className="field-label">Booking Reference</label>
                  <input
                    type="text"
                    placeholder="e.g. AGD-981240"
                    value={editingHotel.bookingReference || ''}
                    onChange={(e) => setEditingHotel({ ...editingHotel, bookingReference: e.target.value })}
                    className="field"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="field-label">Price / Night (THB)</label>
                  <input
                    type="number"
                    value={editingHotel.pricePerNightTHB}
                    onChange={(e) => {
                      const rate = Number(e.target.value);
                      setEditingHotel({
                        ...editingHotel,
                        pricePerNightTHB: rate,
                        totalCostTHB: rate * editingHotel.nights
                      });
                    }}
                    className="field"
                  />
                </div>

                <div>
                  <label className="field-label">Room Type</label>
                  <input
                    type="text"
                    value={editingHotel.roomType}
                    onChange={(e) => setEditingHotel({ ...editingHotel, roomType: e.target.value })}
                    className="field"
                  />
                </div>
              </div>

              <div>
                <label className="field-label">Luggage Storage Details</label>
                <textarea
                  rows={2}
                  value={editingHotel.luggageStorageDetails}
                  onChange={(e) => setEditingHotel({ ...editingHotel, luggageStorageDetails: e.target.value })}
                  className="field"
                />
              </div>

              <div className="flex justify-end gap-2 pt-3 border-t border-chalk-200">
                <button
                  onClick={() => setEditingHotel(null)}
                  className="btn btn-quiet"
                >
                  Cancel
                </button>
                <button
                  onClick={() => {
                    updateAccommodation(editingHotel.id, editingHotel);
                    setEditingHotel(null);
                  }}
                  className="btn btn-primary"
                >
                  Save Changes
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
