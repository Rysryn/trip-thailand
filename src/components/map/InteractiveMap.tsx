import React, { useState, useEffect, useRef } from 'react';
import L from 'leaflet';
import { useTrip } from '../../context/TripContext';
import { Destination, Category, City, VerificationStatus } from '../../types';
import {
  Navigation,
  ExternalLink,
  CheckCircle2,
  AlertTriangle,
  Clock,
  Banknote,
  Sparkles,
  Info,
  X
} from 'lucide-react';
import { LINES, lineForCity } from '../ui/lines';

// Hex values of the city line colours (Leaflet markers are plain HTML, so they can't use Tailwind classes)
const LINE_HEX: Record<string, string> = {
  bangkok: '#C41E69',
  pattaya: '#0A7280',
  bangsaen: '#247349',
  siracha: '#653A8C',
  general: '#1B2D44',
};

interface InteractiveMapProps {
  height?: string;
  selectedCity?: City | 'All';
  selectedCategory?: Category | 'All';
  highlightDestinationId?: string;
  onSelectDestination?: (dest: Destination) => void;
  showFullControls?: boolean;
}

export const InteractiveMap: React.FC<InteractiveMapProps> = ({
  height = '600px',
  selectedCity: initialCity = 'All',
  selectedCategory: initialCategory = 'All',
  highlightDestinationId,
  onSelectDestination,
  showFullControls = true
}) => {
  const { destinations, toggleDestinationVisited, formatDualCurrency } = useTrip();
  const mapContainerRef = useRef<HTMLDivElement>(null);
  const mapInstanceRef = useRef<L.Map | null>(null);
  const markersRef = useRef<{ [id: string]: L.Marker }>({});
  const polylineRef = useRef<L.Polyline | null>(null);

  const [activeCity, setActiveCity] = useState<City | 'All'>(initialCity);
  const [activeCategory, setActiveCategory] = useState<Category | 'All'>(initialCategory);
  const [activeVerification, setActiveVerification] = useState<VerificationStatus | 'All'>('All');
  const [showRoute, setShowRoute] = useState<boolean>(true);
  const [activeDrawerDest, setActiveDrawerDest] = useState<Destination | null>(null);

  // Filtered destinations
  const filteredDestinations = destinations.filter(d => {
    const cityMatch = activeCity === 'All' || d.city === activeCity;
    const catMatch = activeCategory === 'All' || d.category === activeCategory;
    const verifMatch = activeVerification === 'All' || d.verificationStatus === activeVerification;
    return cityMatch && catMatch && verifMatch;
  });

  // Initialize Leaflet Map
  useEffect(() => {
    if (!mapContainerRef.current) return;
    if (mapInstanceRef.current) return; // already initialized

    // Center between Bangkok (13.75) and Pattaya (12.93)
    const map = L.map(mapContainerRef.current, {
      center: [13.42, 100.75],
      zoom: 9,
      zoomControl: false,
      scrollWheelZoom: false
    });

    L.control.zoom({ position: 'bottomright' }).addTo(map);

    // Standard OpenStreetMap tiles (CARTO's free tiles now require an API key)
    L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
      maxZoom: 19
    }).addTo(map);

    mapInstanceRef.current = map;

    return () => {
      map.remove();
      mapInstanceRef.current = null;
    };
  }, []);

  // Update Markers
  useEffect(() => {
    const map = mapInstanceRef.current;
    if (!map) return;

    // Clear existing markers
    Object.values(markersRef.current).forEach(marker => marker.remove());
    markersRef.current = {};

    filteredDestinations.forEach(dest => {
      const isVisited = dest.visited;
      const isNeedsVerif = dest.verificationStatus !== 'verified';

      // Custom HTML Marker Icon
      const customIcon = L.divIcon({
        className: 'custom-editorial-marker',
        html: `
          <div style="
            background: ${isVisited ? '#7C8DA0' : LINE_HEX[lineForCity(dest.city)]};
            border: 3px solid #FFFFFF;
            color: #FFFFFF;
            width: 34px;
            height: 34px;
            border-radius: 50%;
            display: flex;
            align-items: center;
            justify-content: center;
            box-shadow: 0 0 0 1px rgba(15,32,54,0.45);
            font-size: 14px;
            font-family: 'Sarabun', sans-serif;
            position: relative;
          ">
            ${dest.category === 'Temple / Culture' ? '🛕' :
              dest.category === 'Food / Restaurant' ? '🥢' :
              dest.category === 'Cocktail Bar' ? '🍸' :
              dest.category === 'Beach' ? '🌊' :
              dest.category === 'Shopping' || dest.category === 'Market' ? '🛍️' :
              dest.category === 'Photo / Camera Shopping' ? '📷' :
              dest.category === 'Hotel' ? '🏨' :
              dest.category === 'Café / Coffee' ? '☕' : '📍'}
            ${isNeedsVerif ? `<span style="position:absolute; top:-5px; right:-5px; width:12px; height:12px; background:#F6BE2C; border:2px solid #0F2036; border-radius:50%;"></span>` : ''}
          </div>
        `,
        iconSize: [34, 34],
        iconAnchor: [17, 17],
        popupAnchor: [0, -19]
      });

      const marker = L.marker(dest.coordinates, { icon: customIcon });

      marker.on('click', () => {
        setActiveDrawerDest(dest);
        if (onSelectDestination) onSelectDestination(dest);
      });

      marker.addTo(map);
      markersRef.current[dest.id] = marker;
    });

    // Draw Route Polyline: Bangkok -> Pattaya -> Bang Saen -> Si Racha -> Bangkok
    if (polylineRef.current) {
      polylineRef.current.remove();
      polylineRef.current = null;
    }

    if (showRoute) {
      const routeCoordinates: [number, number][] = [
        [13.7465, 100.4930], // Bangkok (Wat Pho / Silom)
        [12.9378, 100.8825], // Pattaya (Beach Rd)
        [12.9716, 100.8893], // Pattaya (Sanctuary of Truth)
        [13.2831, 100.9148], // Bang Saen Beach
        [13.3325, 100.9255], // Ang Sila
        [13.1738, 100.9192], // Si Racha (Koh Loy)
        [13.7465, 100.4930]  // Return to Bangkok
      ];

      const polyline = L.polyline(routeCoordinates, {
        color: '#0F2036', // Ink
        weight: 4,
        opacity: 0.8,
        dashArray: '10, 8',
        lineCap: 'round',
        lineJoin: 'round'
      }).addTo(map);

      polylineRef.current = polyline;
    }
  }, [filteredDestinations, showRoute, onSelectDestination]);

  // Focus Highlighted Destination
  useEffect(() => {
    if (highlightDestinationId && mapInstanceRef.current && markersRef.current[highlightDestinationId]) {
      const dest = destinations.find(d => d.id === highlightDestinationId);
      if (dest) {
        mapInstanceRef.current.flyTo(dest.coordinates, 14, { duration: 1.2 });
        setActiveDrawerDest(dest);
      }
    }
  }, [highlightDestinationId, destinations]);

  // Recenter map on active city
  const handleCitySelect = (city: City | 'All') => {
    setActiveCity(city);
    const map = mapInstanceRef.current;
    if (!map) return;

    if (city === 'Bangkok') map.flyTo([13.745, 100.52], 12);
    else if (city === 'Pattaya') map.flyTo([12.935, 100.88], 13);
    else if (city === 'Bang Saen') map.flyTo([13.285, 100.92], 13);
    else if (city === 'Si Racha' || city === 'Ang Sila') map.flyTo([13.22, 100.92], 12);
    else map.flyTo([13.42, 100.75], 9);
  };

  const fillParent = height === '100%';
  const drawerLine = activeDrawerDest ? LINES[lineForCity(activeDrawerDest.city)] : null;

  return (
    <div
      className={`${fillParent ? 'absolute inset-0' : 'relative w-full'} flex flex-col overflow-hidden rounded-lg border border-ink-200 bg-chalk-100 font-sans`}
    >
      {showFullControls && (
        <div className="relative z-[1000] border-b border-ink-200 bg-white p-3">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex max-w-full items-center gap-1 overflow-x-auto" role="group" aria-label="City">
              {(['All', 'Bangkok', 'Pattaya', 'Bang Saen', 'Si Racha'] as (City | 'All')[]).map(city => (
                <button
                  key={city}
                  type="button"
                  onClick={() => handleCitySelect(city)}
                  aria-pressed={activeCity === city}
                  className="tab"
                >
                  {city === 'All' ? 'All cities' : city}
                </button>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => setShowRoute(!showRoute)}
                aria-pressed={showRoute}
                className="tab border border-ink-300"
              >
                <Navigation className="h-4 w-4" aria-hidden="true" />
                {showRoute ? 'Route on' : 'Route off'}
              </button>

              <select
                value={activeCategory}
                onChange={(e) => setActiveCategory(e.target.value as Category | 'All')}
                aria-label="Filter by category"
                className="field w-auto"
              >
                <option value="All">All categories ({destinations.length})</option>
                <option value="Temple / Culture">Temples and culture</option>
                <option value="Food / Restaurant">Restaurants and street food</option>
                <option value="Cocktail Bar">Cocktail bars and nightlife</option>
                <option value="Café / Coffee">Cafés</option>
                <option value="Shopping">Shopping and markets</option>
                <option value="Photo / Camera Shopping">Vintage cameras</option>
                <option value="Beach">Beaches and coast</option>
              </select>
            </div>
          </div>
        </div>
      )}

      {/* Leaflet map canvas */}
      <div
        ref={mapContainerRef}
        style={fillParent ? undefined : { height }}
        className={`relative z-0 w-full ${fillParent ? 'min-h-0 flex-1' : ''}`}
      />

      {/* Legend: one colour per city */}
      <div className="absolute bottom-4 left-4 z-[999] hidden max-w-xs rounded-lg border border-ink-200 bg-white p-3 text-sm sm:block">
        <p className="mb-1.5 font-display text-base font-semibold text-ink-900">Route by city</p>
        <ul className="space-y-1 text-ink-800">
          {[
            { line: 'bangkok', label: 'Bangkok, days 1, 2, 6 and 7' },
            { line: 'pattaya', label: 'Pattaya, day 3' },
            { line: 'bangsaen', label: 'Bang Saen, day 4' },
            { line: 'siracha', label: 'Si Racha and Ang Sila, day 5' },
          ].map(item => (
            <li key={item.line} className="flex items-center gap-2">
              <span className={`inline-block h-3 w-3 shrink-0 rounded-full ${LINES[item.line as keyof typeof LINES].solid}`} aria-hidden="true" />
              {item.label}
            </li>
          ))}
          <li className="flex items-center gap-2 pt-1 text-ink-600">
            <span className="inline-block h-3 w-3 shrink-0 rounded-full border-2 border-ink-900 bg-saffron-400" aria-hidden="true" />
            Needs checking before you go
          </li>
        </ul>
      </div>

      {/* Detail drawer */}
      {activeDrawerDest && drawerLine && (
        <aside
          aria-label={activeDrawerDest.name}
          className="absolute bottom-0 right-0 top-0 z-[1001] w-full animate-slide-in overflow-y-auto border-l border-ink-200 bg-white shadow-lift sm:w-96"
        >
          <div className="relative h-48 w-full bg-ink-900">
            <img
              src={activeDrawerDest.heroImage}
              alt=""
              className="h-full w-full object-cover opacity-90"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-ink-900/90 via-transparent to-transparent" />
            <button
              type="button"
              onClick={() => setActiveDrawerDest(null)}
              aria-label="Close details"
              className="absolute right-3 top-3 flex h-10 w-10 items-center justify-center rounded bg-ink-900 text-white hover:bg-ink-700"
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>
            <div className="absolute bottom-3 left-4 right-4 text-white">
              <span className={`line-badge ${drawerLine.badge} mb-1`}>{activeDrawerDest.category}</span>
              <h3 className="font-display text-2xl font-semibold leading-tight">{activeDrawerDest.name}</h3>
              <p className="text-sm text-ink-100">{activeDrawerDest.neighborhood}, {activeDrawerDest.city}</p>
            </div>
          </div>

          <div className="space-y-4 p-5 text-sm text-ink-800">
            <div className="flex items-center justify-between gap-3 rounded-md bg-chalk-100 p-3">
              <div className="flex items-center gap-2">
                {activeDrawerDest.verificationStatus === 'verified' ? (
                  <CheckCircle2 className="h-5 w-5 text-pine-600" aria-hidden="true" />
                ) : (
                  <AlertTriangle className="h-5 w-5 text-saffron-700" aria-hidden="true" />
                )}
                <div>
                  <div className="font-semibold capitalize">
                    {activeDrawerDest.verificationStatus.replace('_', ' ')}
                  </div>
                  <div className="text-ink-600">Checked {activeDrawerDest.lastCheckedDate}</div>
                </div>
              </div>
              <button
                type="button"
                onClick={() => toggleDestinationVisited(activeDrawerDest.id)}
                aria-pressed={activeDrawerDest.visited}
                className="tab border border-ink-300"
              >
                {activeDrawerDest.visited ? 'Visited' : 'Mark visited'}
              </button>
            </div>

            {activeDrawerDest.verificationNote && (
              <div className="rounded-r border-l-4 border-saffron-500 bg-saffron-50 p-3 text-saffron-900">
                <p className="mb-0.5 flex items-center gap-1 font-semibold">
                  <Info className="h-4 w-4" aria-hidden="true" /> Check before you go
                </p>
                {activeDrawerDest.verificationNote}
              </div>
            )}

            <p className="leading-relaxed">{activeDrawerDest.description}</p>

            <dl className="space-y-2 border-y border-ink-200 py-3">
              <div className="flex items-start justify-between gap-3">
                <dt className="flex items-center gap-1.5 text-ink-600">
                  <Clock className="h-4 w-4" aria-hidden="true" /> Hours
                </dt>
                <dd className="text-right font-medium">{activeDrawerDest.operatingHours}</dd>
              </div>
              <div className="flex items-start justify-between gap-3">
                <dt className="flex items-center gap-1.5 text-ink-600">
                  <Banknote className="h-4 w-4" aria-hidden="true" /> Cost
                </dt>
                <dd className="text-right font-medium">{formatDualCurrency(activeDrawerDest.priceTHB).combined}</dd>
              </div>
              {activeDrawerDest.cocktailStyle && (
                <div className="flex items-start justify-between gap-3">
                  <dt className="flex items-center gap-1.5 text-ink-600">
                    <Sparkles className="h-4 w-4" aria-hidden="true" /> Style
                  </dt>
                  <dd className="text-right font-medium">{activeDrawerDest.cocktailStyle}</dd>
                </div>
              )}
            </dl>

            {activeDrawerDest.signatureDishes && activeDrawerDest.signatureDishes.length > 0 && (
              <div>
                <h4 className="mb-1.5 font-semibold text-ink-900">What to order</h4>
                <div className="flex flex-wrap gap-1.5">
                  {activeDrawerDest.signatureDishes.map((dish, i) => (
                    <span key={i} className="chip">{dish}</span>
                  ))}
                </div>
              </div>
            )}

            {activeDrawerDest.personalNotes && (
              <div className={`border-l-4 ${drawerLine.rule} pl-3`}>
                <h4 className="font-semibold text-ink-900">Your note</h4>
                <p className="text-ink-700">{activeDrawerDest.personalNotes}</p>
              </div>
            )}

            <a
              href={activeDrawerDest.mapLink}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-primary w-full"
            >
              <ExternalLink className="h-4 w-4" aria-hidden="true" /> Open in Google Maps
            </a>
          </div>
        </aside>
      )}
    </div>
  );
};
