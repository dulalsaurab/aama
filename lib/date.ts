const MS_PER_WEEK = 7 * 24 * 60 * 60 * 1000;

export function calculateCurrentWeek(dueDate: Date): number {
  const now = new Date();
  const msUntilDue = dueDate.getTime() - now.getTime();
  const weeksUntilDue = Math.ceil(msUntilDue / MS_PER_WEEK);
  const currentWeek = 40 - weeksUntilDue;
  return Math.max(1, Math.min(42, currentWeek));
}

export function calculateDayOfWeek(): number {
  return (new Date().getDay() % 7) + 1;
}

export function formatWeeksRemaining(currentWeek: number): number {
  return Math.max(0, 40 - currentWeek);
}

export function getProgressFraction(currentWeek: number): number {
  return Math.min(1, Math.max(0, currentWeek / 40));
}

export function getTrimester(week: number): 1 | 2 | 3 {
  if (week <= 13) return 1;
  if (week <= 27) return 2;
  return 3;
}

export interface GestationalAge {
  weeks: number;
  days: number;
}

export function calculateGestationalAge(
  scanDate: Date,
  scanWeeks: number,
  scanDays: number,
): GestationalAge {
  const now = new Date();
  const msSinceScan = now.getTime() - scanDate.getTime();
  const daysSinceScan = Math.floor(msSinceScan / (24 * 60 * 60 * 1000));
  const totalDays = scanWeeks * 7 + scanDays + daysSinceScan;
  const weeks = Math.floor(totalDays / 7);
  const days = totalDays % 7;
  return { weeks: Math.max(0, Math.min(42, weeks)), days: Math.max(0, days) };
}

export function formatGestationalAge(ga: GestationalAge): string {
  return `${ga.weeks}w ${ga.days}d`;
}
