/**
 * The route-line system. Each city on the trip owns one line colour,
 * so colour tells you where you are in the trip without reading a label.
 */
export type LineKey = 'bangkok' | 'pattaya' | 'bangsaen' | 'siracha' | 'general';

export interface LineStyle {
  label: string;
  badge: string; // pill background + white text
  solid: string; // solid background
  ring: string; // border colour
  text: string; // readable text colour on white
  soft: string; // pale tint background
  rule: string; // left rule colour
}

export const LINES: Record<LineKey, LineStyle> = {
  bangkok: {
    label: 'Bangkok',
    badge: 'line-bangkok',
    solid: 'bg-taxi-600',
    ring: 'border-taxi-600',
    text: 'text-taxi-700',
    soft: 'bg-taxi-50',
    rule: 'border-taxi-600',
  },
  pattaya: {
    label: 'Pattaya',
    badge: 'line-pattaya',
    solid: 'bg-gulf-600',
    ring: 'border-gulf-600',
    text: 'text-gulf-700',
    soft: 'bg-gulf-50',
    rule: 'border-gulf-600',
  },
  bangsaen: {
    label: 'Bang Saen',
    badge: 'line-bangsaen',
    solid: 'bg-pine-600',
    ring: 'border-pine-600',
    text: 'text-pine-700',
    soft: 'bg-pine-50',
    rule: 'border-pine-600',
  },
  siracha: {
    label: 'Si Racha',
    badge: 'line-siracha',
    solid: 'bg-mangosteen-600',
    ring: 'border-mangosteen-600',
    text: 'text-mangosteen-700',
    soft: 'bg-mangosteen-50',
    rule: 'border-mangosteen-600',
  },
  general: {
    label: 'Trip',
    badge: 'line-general',
    solid: 'bg-ink-800',
    ring: 'border-ink-800',
    text: 'text-ink-800',
    soft: 'bg-ink-50',
    rule: 'border-ink-800',
  },
};

/** The five stations of the trip, in order. */
export const ROUTE: { line: LineKey; label: string }[] = [
  { line: 'bangkok', label: 'Bangkok' },
  { line: 'pattaya', label: 'Pattaya' },
  { line: 'bangsaen', label: 'Bang Saen' },
  { line: 'siracha', label: 'Si Racha' },
  { line: 'bangkok', label: 'Bangkok' },
];

/** Which line each day of the trip sits on. */
export const DAY_LINE: Record<number, LineKey> = {
  1: 'bangkok', 2: 'bangkok', 3: 'pattaya', 4: 'bangsaen', 5: 'siracha', 6: 'bangkok', 7: 'bangkok',
};

export const lineForDay = (day: number): LineKey => DAY_LINE[day] ?? 'general';

/** Hex values of the line colours, for Leaflet markers (plain HTML, no Tailwind). */
export const LINE_HEX: Record<LineKey, string> = {
  bangkok: '#C41E69',
  pattaya: '#0A7280',
  bangsaen: '#247349',
  siracha: '#653A8C',
  general: '#1B2D44',
};

export const lineForCity = (city: string): LineKey => {
  switch (city) {
    case 'Bangkok': return 'bangkok';
    case 'Pattaya': return 'pattaya';
    case 'Bang Saen': return 'bangsaen';
    case 'Si Racha':
    case 'Ang Sila': return 'siracha';
    default: return 'general';
  }
};
