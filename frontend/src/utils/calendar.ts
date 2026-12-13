// Calendar arithmetic uses UTC Date values; only the displayed month/day
// belongs to the Persian calendar. No database or API date conversion.
const persianParts = new Intl.DateTimeFormat("en-US-u-ca-persian-nu-latn", {
  day: "numeric",
  month: "numeric",
  year: "numeric",
  timeZone: "UTC",
});

function addDays(date: Date, count: number): Date {
  const result = new Date(date);
  result.setUTCDate(result.getUTCDate() + count);
  return result;
}

export function calendarDay(date: Date, persian: boolean): number {
  if (!persian) return date.getUTCDate();
  return Number(persianParts.formatToParts(date).find((p) => p.type === "day")?.value);
}

export function calendarMonthStart(date: Date, persian: boolean): Date {
  const start = new Date(date);
  start.setUTCHours(0, 0, 0, 0);
  return addDays(start, 1 - calendarDay(start, persian));
}

export function shiftCalendarMonth(
  date: Date,
  delta: number,
  persian: boolean,
): Date {
  const day = calendarDay(date, persian);
  let start = calendarMonthStart(date, persian);
  if (!persian) {
    start.setUTCMonth(start.getUTCMonth() + delta);
  } else {
    // All Persian months are 29–31 days. A 32-day step lands in
    // the following month, and the previous day in the preceding month.
    for (let i = 0; i < Math.abs(delta); i += 1) {
      start = calendarMonthStart(addDays(start, delta > 0 ? 32 : -1), true);
    }
  }
  const next = persian
    ? calendarMonthStart(addDays(start, 32), true)
    : new Date(Date.UTC(start.getUTCFullYear(), start.getUTCMonth() + 1, 1));
  const lastDay = calendarDay(addDays(next, -1), persian);
  return addDays(start, Math.min(day, lastDay) - 1);
}
