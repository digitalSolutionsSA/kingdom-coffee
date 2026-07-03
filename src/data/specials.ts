export interface Special {
  id: string;
  title: string;
  message: string;
  emoji: string;
  /** JS Date.getDay() values (0=Sun...6=Sat) this special is active on. Omit to run every day. */
  days?: number[];
}

export const SPECIALS: Special[] = [
  {
    id: 'friday-doughnut',
    title: 'Friday Special',
    message: 'Buy any large coffee today and get a free doughnut!',
    emoji: '🍩',
    days: [5],
  },
];

export function getActiveSpecial(date: Date = new Date()): Special | null {
  const day = date.getDay();
  return SPECIALS.find((s) => !s.days || s.days.includes(day)) ?? null;
}
