import React, { useState } from 'react';
import { useTrip } from '../../context/TripContext';
import { Destination } from '../../types';
import { 
  Utensils, 
  Wine, 
  Coffee, 
  Sparkles, 
  Clock, 
  DollarSign, 
  CheckCircle2, 
  AlertTriangle, 
  ExternalLink,
  Star,
  Plus,
  HelpCircle,
  ShieldAlert
} from 'lucide-react';

export const FoodAndBarGuide: React.FC = () => {
  const { destinations, updateDestination, formatDualCurrency } = useTrip();
  const [activeTab, setActiveTab] = useState<'all' | 'food' | 'bars' | 'cafes' | 'desserts'>('all');

  // Filter relevant gastronomic destinations
  const gastronomicPlaces = destinations.filter(d => 
    d.category === 'Food / Restaurant' ||
    d.category === 'Cocktail Bar' ||
    d.category === 'Café / Coffee' ||
    d.category === 'Dessert' ||
    d.category === 'Nightlife'
  );

  const filteredPlaces = gastronomicPlaces.filter(d => {
    if (activeTab === 'food') return d.category === 'Food / Restaurant';
    if (activeTab === 'bars') return d.category === 'Cocktail Bar' || d.category === 'Nightlife';
    if (activeTab === 'cafes') return d.category === 'Café / Coffee';
    if (activeTab === 'desserts') return d.category === 'Dessert';
    return true;
  });

  const toiDalat = destinations.find(d => d.id === 'toi-dalat');
  const photoBooth = destinations.find(d => d.id === 'find-the-photo-booth');

  return (
    <div className="space-y-6 font-sans">
      {/* Editorial Header */}
      <div className="pb-4 border-b border-ink-200 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="font-display text-3xl sm:text-4xl font-semibold text-ink-900">
            Food and bars
          </h2>
          <p className="text-sm text-ink-600 mt-0.5">
            Bib Gourmand noodles, street food, dessert and cocktail bars.
          </p>
        </div>

        {/* Tab Filters */}
        <div className="flex items-center gap-1.5 overflow-x-auto p-1 rounded-lg bg-chalk-100 border border-chalk-200">
          {[
            { id: 'all', label: 'All Gastronomy', icon: Utensils },
            { id: 'food', label: 'Eateries & Seafood', icon: Utensils },
            { id: 'bars', label: 'Cocktail Bars', icon: Wine },
            { id: 'cafes', label: 'Specialty Coffee', icon: Coffee },
            { id: 'desserts', label: 'Thai Desserts', icon: Sparkles },
          ].map((tab) => {
            const Icon = tab.icon;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as typeof activeTab)}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-md text-sm font-semibold whitespace-nowrap transition-all ${
                  activeTab === tab.id
                    ? 'bg-ink-900 text-white'
                    : 'text-ink-700 hover:bg-chalk-200'
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Special Unresolved Destination Advisory Banner (Toi Dalat & Photo Booth) */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {toiDalat && (
          <div className="p-4 rounded-lg bg-saffron-50 border border-saffron-300 space-y-2">
            <div className="flex items-center gap-2 text-saffron-900 font-display font-bold text-sm">
              <HelpCircle className="w-4 h-4 text-ink-900" /> Unresolved Destination: "Toi Dalat"
            </div>
            <p className="text-sm text-saffron-800 leading-relaxed">
              Traveller entered the exact name <strong>"Toi Dalat"</strong>. We have preserved this exact entry without substituting "Le Dalat". Awaiting traveller clarification to confirm the intended venue.
            </p>
            <div className="flex items-center gap-2 pt-1">
              <button
                onClick={() => {
                  const clarification = prompt('Enter confirmed venue name or address for Toi Dalat:', 'Le Dalat (Sukhumvit 23) or Vietnamese Bistro');
                  if (clarification) {
                    updateDestination('toi-dalat', {
                      name: clarification,
                      verificationStatus: 'verified',
                      verificationNote: `Confirmed by traveller: ${clarification}`
                    });
                  }
                }}
                className="px-3 py-1 rounded bg-saffron-200 hover:bg-saffron-300 text-saffron-900 font-bold text-sm"
              >
                Confirm Venue Identity
              </button>
            </div>
          </div>
        )}

        {photoBooth && (
          <div className="p-4 rounded-lg bg-ink-900 text-chalk-100 border border-ink-800 space-y-2">
            <div className="flex items-center gap-2 text-saffron-400 font-display font-bold text-sm">
              <ShieldAlert className="w-4 h-4" /> Nightlife Wishlist: Find The Photo Booth
            </div>
            <p className="text-sm text-ink-200 leading-relaxed">
              Previous Banthat Thong location reported closed. Kept on Wishlist pending official announcement of new opening address. Not scheduled into core route until verified.
            </p>
            <div className="text-sm text-ink-300">
              Status: Reopening under verification
            </div>
          </div>
        )}
      </div>

      {/* Gastronomy Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {filteredPlaces.map((dest) => (
          <div
            key={dest.id}
            className="rounded-lg overflow-hidden border border-ink-200 bg-white hover: transition-all flex flex-col justify-between"
          >
            {/* Header Image */}
            <div className="relative h-44 overflow-hidden bg-ink-900">
              <img
                src={dest.heroImage}
                alt={dest.name}
                className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent" />
              
              <div className="absolute top-2.5 left-2.5">
                <span className="px-2.5 py-0.5 rounded-full bg-ink-900/80 backdrop-blur-sm text-white text-sm font-bold">
                  {dest.category}
                </span>
              </div>

              <div className="absolute top-2.5 right-2.5">
                <span className="px-2 py-0.5 rounded-full bg-black/60 text-chalk-200 text-sm">
                  {dest.city}
                </span>
              </div>

              <div className="absolute bottom-2.5 left-3.5 right-3.5 text-white">
                <h3 className="font-display font-semibold text-2xl leading-tight drop-">
                  {dest.name}
                </h3>
                <span className="text-sm text-ink-200">{dest.neighborhood}</span>
              </div>
            </div>

            {/* Content Details */}
            <div className="p-4 space-y-3 text-sm text-ink-700 flex-1 flex flex-col justify-between">
              {/* Verification & Price */}
              <div className="flex items-center justify-between pb-2 border-b border-chalk-200">
                <span className="flex items-center gap-1 font-semibold text-sm text-ink-900">
                  <CheckCircle2 className="w-3.5 h-3.5" /> {dest.verificationStatus.replace('_', ' ')}
                </span>
                <span className="font-bold text-ink-900 text-sm">
                  {formatDualCurrency(dest.priceTHB).combined}
                </span>
              </div>

              {dest.verificationNote && (
                <div className="p-2.5 rounded-md bg-saffron-50 border-l-3 border-saffron-500 text-sm text-saffron-900 leading-relaxed font-medium">
                  {dest.verificationNote}
                </div>
              )}

              <p className="text-sm text-ink-600 leading-relaxed">
                {dest.description}
              </p>

              {/* Signature Orders */}
              {dest.signatureDishes && dest.signatureDishes.length > 0 && (
                <div className="space-y-1">
                  <span className="text-sm font-bold text-saffron-800 block">
                    Must-Try Signature Dishes:
                  </span>
                  <div className="flex flex-wrap gap-1">
                    {dest.signatureDishes.map((dish, i) => (
                      <span key={i} className="px-2 py-0.5 rounded bg-saffron-50 text-saffron-800 text-sm border border-saffron-100 font-medium">
                        {dish}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {/* Cocktail Style */}
              {dest.cocktailStyle && (
                <div className="p-2 rounded bg-ink-50 text-sm text-ink-800 border border-chalk-200">
                  <span className="font-bold text-ink-900 block text-sm">Cocktail Concept:</span>
                  {dest.cocktailStyle}
                </div>
              )}

              {/* Meta info & Map link */}
              <div className="flex items-center justify-between pt-2 border-t border-chalk-200 text-sm">
                <div className="flex items-center gap-1 text-ink-600">
                  <Clock className="w-3.5 h-3.5" />
                  <span>{dest.operatingHours}</span>
                </div>
                <a
                  href={dest.mapLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-1 font-semibold text-ink-900 hover:text-ink-900"
                >
                  <ExternalLink className="w-3 h-3" /> Map
                </a>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
