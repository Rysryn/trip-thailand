import React, { useEffect, useRef } from 'react';
import L from 'leaflet';
import { LINE_HEX, LineKey } from '../ui/lines';

export interface MapStop {
  id: string;
  /** Position in the day, starting at 1. Shown on the pin. */
  number: number;
  title: string;
  coordinates: [number, number];
}

interface DayMapProps {
  stops: MapStop[];
  line: LineKey;
  activeId: string | null;
  onSelect: (id: string) => void;
  className?: string;
}

const pin = (n: number, colour: string, active: boolean) => {
  const size = active ? 40 : 32;
  return L.divIcon({
    className: 'custom-editorial-marker',
    html: `<div style="width:${size}px;height:${size}px;border-radius:50%;background:${colour};color:#fff;
      border:3px solid ${active ? '#0F2036' : '#fff'};box-shadow:0 0 0 1px rgba(15,32,54,.45);display:flex;
      align-items:center;justify-content:center;font:700 ${active ? 17 : 15}px 'Barlow Condensed',sans-serif;">${n}</div>`,
    iconSize: [size, size],
    iconAnchor: [size / 2, size / 2],
  });
};

/** The day's stops as numbered pins joined in order, in the colour of the day's line. */
export const DayMap: React.FC<DayMapProps> = ({ stops, line, activeId, onSelect, className = '' }) => {
  const elRef = useRef<HTMLDivElement>(null);
  const mapRef = useRef<L.Map | null>(null);
  const layerRef = useRef<L.LayerGroup | null>(null);
  const markersRef = useRef<Record<string, L.Marker>>({});
  const onSelectRef = useRef(onSelect);
  onSelectRef.current = onSelect;

  const colour = LINE_HEX[line];

  useEffect(() => {
    if (!elRef.current) return;
    const map = L.map(elRef.current, {
      center: [13.42, 100.75],
      zoom: 9,
      zoomControl: false,
      scrollWheelZoom: false,
      // On phones a one-finger drag should scroll the page, not trap you in the map
      dragging: !L.Browser.mobile,
    });
    L.control.zoom({ position: 'bottomright' }).addTo(map);
    L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
      maxZoom: 19,
    }).addTo(map);
    layerRef.current = L.layerGroup().addTo(map);
    mapRef.current = map;
    return () => {
      map.remove();
      mapRef.current = null;
    };
  }, []);

  // Pins and the line between them
  useEffect(() => {
    const map = mapRef.current;
    const layer = layerRef.current;
    if (!map || !layer) return;

    layer.clearLayers();
    markersRef.current = {};

    stops.forEach((s) => {
      const marker = L.marker(s.coordinates, { icon: pin(s.number, colour, false), title: s.title, keyboard: true });
      marker.on('click', () => onSelectRef.current(s.id));
      marker.addTo(layer);
      markersRef.current[s.id] = marker;
    });

    if (stops.length > 1) {
      L.polyline(stops.map((s) => s.coordinates), { color: colour, weight: 5, opacity: 0.85 }).addTo(layer);
    }

    if (stops.length) {
      map.fitBounds(L.latLngBounds(stops.map((s) => s.coordinates)), { padding: [48, 48], maxZoom: 15, animate: false });
    }
    // Leaflet needs a nudge when its container has just changed size
    const frame = requestAnimationFrame(() => map.invalidateSize());
    return () => cancelAnimationFrame(frame);
  }, [stops, colour]);

  // The selected stop gets a bigger pin and is brought into view
  useEffect(() => {
    const map = mapRef.current;
    stops.forEach((s) => {
      const marker = markersRef.current[s.id];
      if (!marker) return;
      const active = s.id === activeId;
      marker.setIcon(pin(s.number, colour, active));
      marker.setZIndexOffset(active ? 1000 : 0);
    });
    const current = stops.find((s) => s.id === activeId);
    if (map && current && !map.getBounds().contains(current.coordinates)) {
      map.panTo(current.coordinates, { animate: false });
    }
  }, [activeId, stops, colour]);

  return (
    <div
      ref={elRef}
      role="region"
      aria-label="Map of the day's stops"
      className={`z-0 w-full overflow-hidden rounded-lg border border-ink-200 bg-chalk-100 ${className}`}
    />
  );
};
