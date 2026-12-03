import { BREAK, PHASES } from '../data/project';

/** Project pages use the real calendar date (workspace pages use the demo clock). */
export function today(): Date {
  const d = new Date();
  d.setHours(0, 0, 0, 0);
  return d;
}

export function parse(iso: string): Date {
  const [y, m, d] = iso.split('-').map(Number);
  return new Date(y, m - 1, d);
}

export function daysUntil(iso: string, from = today()): number {
  return Math.round((parse(iso).getTime() - from.getTime()) / 86_400_000);
}

/** Weekdays from tomorrow up to and including the date, excluding the holiday break. */
export function workdaysUntil(iso: string, from = today()): number {
  const end = parse(iso);
  const bs = parse(BREAK.start);
  const be = parse(BREAK.end);
  let n = 0;
  const d = new Date(from);
  while (d < end) {
    d.setDate(d.getDate() + 1);
    const wd = d.getDay();
    if (wd !== 0 && wd !== 6 && !(d >= bs && d <= be)) n++;
  }
  return n;
}

export function relative(iso: string): string {
  const n = daysUntil(iso);
  if (n === 0) return 'today';
  if (n > 0) return `in ${n} day${n === 1 ? '' : 's'}`;
  return `${-n} day${n === -1 ? '' : 's'} ago`;
}

export function currentPhase(from = today()) {
  return PHASES.find((p) => from >= parse(p.start) && from <= parse(p.end)) ?? null;
}

export function formatToday(): string {
  return today().toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric', year: 'numeric' });
}
