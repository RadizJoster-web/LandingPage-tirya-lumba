export function getLocalTodayStr(): string {
  const now = new Date();
  const yyyy = now.getFullYear();
  const mm = String(now.getMonth() + 1).padStart(2, '0');
  const dd = String(now.getDate()).padStart(2, '0');
  return `${yyyy}-${mm}-${dd}`;
}

export function addDaysStr(dateStr: string, days: number): string {
  const d = new Date(`${dateStr}T00:00:00Z`);
  d.setUTCDate(d.getUTCDate() + days);
  return d.toISOString().slice(0, 10);
}

export function getNextMondayLocalStr(): string {
  const today = getLocalTodayStr();
  const d = new Date(`${today}T00:00:00Z`);
  const dow = d.getUTCDay(); // 0=Minggu, 1=Senin..6=Sabtu
  const daysUntilNextMonday = dow === 0 ? 1 : 8 - dow;
  return addDaysStr(today, daysUntilNextMonday);
}

export function getWeekBoundsStr(dateStr: string): { weekStart: string; weekEnd: string } {
  const d = new Date(`${dateStr}T00:00:00Z`);
  const dow = d.getUTCDay();
  const offsetToMonday = dow === 0 ? -6 : 1 - dow;
  const weekStart = addDaysStr(dateStr, offsetToMonday);
  const weekEnd = addDaysStr(weekStart, 6);
  return { weekStart, weekEnd };
}

export function parseTimeToMinutes(timeStr?: string): number | null {
  if (!timeStr) return null;
  const match = timeStr.trim().match(/^(\d{1,2})[:.](\d{2})/);
  if (!match) return null;
  return Number(match[1]) * 60 + Number(match[2]);
}

export function isSessionPassedToday(firstMeetDate: string, startTime?: string): boolean {
  if (!firstMeetDate || firstMeetDate !== getLocalTodayStr()) return false;
  const startMinutes = parseTimeToMinutes(startTime);
  if (startMinutes === null) return false;
  const now = new Date();
  const nowMinutes = now.getHours() * 60 + now.getMinutes();
  return nowMinutes >= startMinutes;
}
