import { describe, expect, it } from "vitest";
import { calendarDay, calendarMonthStart, shiftCalendarMonth } from "./calendar";

const utc = (y: number, m: number, d: number) => new Date(Date.UTC(y, m - 1, d));
const iso = (date: Date) => date.toISOString().slice(0, 10);

describe("Persian calendar arithmetic", () => {
  it("finds Nowruz and the correct month start", () => {
    expect(calendarDay(utc(2024, 3, 20), true)).toBe(1);
    expect(iso(calendarMonthStart(utc(2024, 4, 5), true))).toBe("2024-03-20");
  });

  it("moves through Persian month boundaries", () => {
    expect(iso(shiftCalendarMonth(utc(2024, 3, 20), 1, true))).toBe("2024-04-20");
    expect(iso(shiftCalendarMonth(utc(2024, 4, 20), -1, true))).toBe("2024-03-20");
    expect(iso(shiftCalendarMonth(utc(2024, 3, 20), 12, true))).toBe("2025-03-21");
  });

  it("clamps the day to a shorter target month", () => {
    const lastFarvardin = utc(2024, 4, 19);
    const target = shiftCalendarMonth(lastFarvardin, 6, true);
    expect(calendarDay(target, true)).toBe(30);
    expect(iso(target)).toBe("2024-10-21");
  });

  it("keeps Gregorian navigation unchanged", () => {
    expect(iso(shiftCalendarMonth(utc(2024, 1, 31), 1, false))).toBe("2024-02-29");
    expect(iso(calendarMonthStart(utc(2024, 4, 5), false))).toBe("2024-04-01");
  });
});
