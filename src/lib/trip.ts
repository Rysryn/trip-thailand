import { Activity } from '../types';

/** Parse a YYYY-MM-DD string as a local date (new Date('2025-11-15') would be UTC). */
const parseLocal = (iso: string): Date => {
  const [y, m, d] = iso.split('-').map(Number);
  return new Date(y, (m || 1) - 1, d || 1);
};

export const dayDate = (startDate: string, dayNumber: number): Date => {
  const date = parseLocal(startDate);
  date.setDate(date.getDate() + (dayNumber - 1));
  return date;
};

export const formatShortDate = (date: Date) =>
  date.toLocaleDateString('en-GB', { weekday: 'short', day: 'numeric', month: 'short' });

export const formatLongDate = (date: Date) =>
  date.toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });

/** Checks a day against opening days, sell-out times and overall length. */
export const dayWarnings = (startDate: string, dayNumber: number, activities: Activity[]): string[] => {
  const warnings: string[] = [];
  const date = dayDate(startDate, dayNumber);
  const dow = date.getDay(); // 0 = Sunday
  const weekday = date.toLocaleDateString('en-GB', { weekday: 'long' });
  const mentions = (needle: string) =>
    activities.filter((a) => a.venueName.toLowerCase().includes(needle) || a.title.toLowerCase().includes(needle));

  if (mentions('chatuchak').length && dow !== 0 && dow !== 6) {
    warnings.push(
      `Day ${dayNumber} is a ${weekday}. Chatuchak's full market only runs on Saturday and Sunday. Change the start date or swap with day 6.`,
    );
  }

  const sriLueng = mentions('sri lueng')[0];
  if (sriLueng?.startTime && Number(sriLueng.startTime.split(':')[0]) >= 14) {
    warnings.push(
      `Sri Lueng Pochana is planned for ${sriLueng.startTime}. The chicken rice often sells out by 13:30, so aim for lunch before 12:30.`,
    );
  }

  if (mentions('nai mong').length && (dow === 1 || dow === 2)) {
    warnings.push(`Nai Mong Hoi Thod is closed on Mondays and Tuesdays. Day ${dayNumber} is a ${weekday}.`);
  }

  if (mentions('here hai').length && (dow === 1 || dow === 2)) {
    warnings.push(`Here Hai is closed on Mondays and Tuesdays. Day ${dayNumber} is a ${weekday}.`);
  }

  const minutes = activities.reduce((sum, a) => sum + (a.durationMinutes || 0) + (a.travelTimeMinutes || 0), 0);
  if (minutes > 600) {
    warnings.push(`Day ${dayNumber} has more than 10 hours of stops and travel. Consider dropping an optional stop.`);
  }

  return warnings;
};

export const formatDuration = (minutes: number) => {
  if (minutes < 60) return `${minutes} min`;
  const h = Math.floor(minutes / 60);
  const m = minutes % 60;
  return m ? `${h} h ${m} min` : `${h} h`;
};
