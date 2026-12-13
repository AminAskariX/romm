import { describe, expect, it } from "vitest";
import {
  anniversaryQuery,
  dateFormattingLocale,
  isPersianLocale,
  formatPlaytime,
  formatPlaytimeBound,
  formatReleaseDate,
  formatTrackTime,
  newYearUtcOffsetMinutes,
  releaseYear,
} from "./time";

// West of UTC on purpose: release dates are UTC-midnight timestamps, so a
// local-time reader lands on the previous day. See rommapp/romm#4321.
process.env.TZ = "America/New_York";

describe("formatTrackTime", () => {
  it("formats seconds as a digital track position", () => {
    expect(formatTrackTime(157)).toBe("2:37");
    expect(formatTrackTime(5)).toBe("0:05");
    expect(formatTrackTime(0)).toBe("0:00");
    expect(formatTrackTime(5412)).toBe("90:12");
  });

  it("treats missing or unusable values as zero", () => {
    for (const value of [undefined, null, -3, Number.NaN, Infinity]) {
      expect(formatTrackTime(value)).toBe("0:00");
    }
  });

  it("truncates fractional seconds", () => {
    expect(formatTrackTime(61.9)).toBe("1:01");
  });
});

describe("isPersianLocale", () => {
  it.each(["fa", "fa_IR", "fa-IR", "FA-ir"])("recognizes %s", (locale) => {
    expect(isPersianLocale(locale)).toBe(true);
  });

  it.each([undefined, "", "en_US", "fake", "ar"])("rejects %s", (locale) => {
    expect(isPersianLocale(locale)).toBe(false);
  });
});

describe("formatReleaseDate", () => {
  it("uses the Persian calendar and Persian digits without changing the UTC day", () => {
    const timestamp = Date.UTC(2024, 2, 20);
    const formatted = formatReleaseDate(timestamp, "fa_IR");
    expect(formatted).toBe(
      new Intl.DateTimeFormat("fa-IR-u-ca-persian-nu-arabext", {
        day: "2-digit",
        month: "short",
        year: "numeric",
        timeZone: "UTC",
      }).format(timestamp),
    );
    expect(formatted).toContain("۱۴۰۳");
    expect(formatted).toContain("فروردین");
    expect(releaseYear(timestamp)).toBe(2024);
    expect(dateFormattingLocale("en_US")).toBe("en-US");
  });

  it("renders the stored UTC day, not the local one", () => {
    expect(formatReleaseDate(Date.UTC(2024, 2, 15), "en-US")).toBe(
      "Mar 15, 2024",
    );
  });

  it("accepts a stringified timestamp", () => {
    expect(formatReleaseDate(String(Date.UTC(1998, 10, 21)), "en-US")).toBe(
      "Nov 21, 1998",
    );
  });

  it("returns null for missing or unusable values", () => {
    for (const value of [undefined, null, 0, "0", "", "not-a-date"]) {
      expect(formatReleaseDate(value, "en-US")).toBeNull();
    }
  });
});

describe("newYearUtcOffsetMinutes", () => {
  it("uses the winter offset even in summer", () => {
    expect(newYearUtcOffsetMinutes(new Date(2026, 6, 1))).toBe(-300);
  });
});

describe("releaseYear", () => {
  it("reads the year in UTC", () => {
    expect(releaseYear(Date.UTC(2024, 0, 1))).toBe(2024);
  });

  it("returns null for missing or unusable values", () => {
    for (const value of [undefined, null, 0, "0", "nope"]) {
      expect(releaseYear(value)).toBeNull();
    }
  });
});

const HOUR = 3600;

describe("formatPlaytime", () => {
  it("localizes Persian hours, minutes and filter bounds", () => {
    expect(formatPlaytime(45 * 60, "fa_IR")).toBe("۴۵ دقیقه");
    expect(formatPlaytime(12.5 * HOUR, "fa-IR")).toBe("۱۲٫۵ ساعت");
    expect(formatPlaytimeBound(5.25 * HOUR, "fa_IR")).toBe("۵٫۲۵ ساعت");
    expect(formatPlaytimeBound(0, "fa_IR")).toBe("۰ ساعت");
  });

  it("rounds a crowd-sourced estimate to the nearest half hour", () => {
    expect(formatPlaytime(12.4 * HOUR, "en-US")).toBe("12.5h");
    expect(formatPlaytime(40 * HOUR, "en-US")).toBe("40h");
  });

  it("falls back to minutes under an hour, and null when unset", () => {
    expect(formatPlaytime(45 * 60, "en-US")).toBe("45m");
    expect(formatPlaytime(0, "en-US")).toBeNull();
    expect(formatPlaytime(null, "en-US")).toBeNull();
  });

  it("reports an estimate that rounds to 60 minutes as an hour", () => {
    expect(formatPlaytime(59 * 60 + 30, "en-US")).toBe("1h");
    expect(formatPlaytime(59 * 60 + 29, "en-US")).toBe("59m");
  });

  it("formats the number in the caller's locale", () => {
    expect(formatPlaytime(12.5 * HOUR, "de-DE")).toBe("12,5h");
  });
});

describe("formatPlaytimeBound", () => {
  it("reports the bound as saved instead of rounding it", () => {
    expect(formatPlaytimeBound(5.25 * HOUR, "en-US")).toBe("5.25h");
    expect(formatPlaytime(5.25 * HOUR, "en-US")).toBe("5.5h");
  });

  it("keeps a zero bound, which is an active filter", () => {
    expect(formatPlaytimeBound(0, "en-US")).toBe("0h");
  });

  it("formats the number in the caller's locale", () => {
    expect(formatPlaytimeBound(5.25 * HOUR, "de-DE")).toBe("5,25h");
  });
});

describe("anniversaryQuery", () => {
  /** Local time, the clock the widget reads. */
  const on = (year: number, month: number, day: number) =>
    new Date(year, month - 1, day, 12);

  it("asks for the day itself, in years before the current one", () => {
    expect(anniversaryQuery(on(2026, 9, 8))).toEqual({
      days: ["9-8"],
      beforeYear: 2026,
    });
  });

  it("returns nothing on 1 January, where year-only metadata piles up", () => {
    expect(anniversaryQuery(on(2026, 1, 1))).toBeNull();
  });

  it("rolls 29 February onto 28 February in a non-leap year", () => {
    // Otherwise a leap baby surfaces once every four years.
    expect(anniversaryQuery(on(2027, 2, 28))?.days).toEqual(["2-28", "2-29"]);
  });

  it("leaves 28 February alone in a leap year", () => {
    // 29 February is tomorrow, so it gets its own day.
    expect(anniversaryQuery(on(2028, 2, 28))?.days).toEqual(["2-28"]);
    expect(anniversaryQuery(on(2028, 2, 29))?.days).toEqual(["2-29"]);
  });

  it("does not bleed across the year boundary", () => {
    expect(anniversaryQuery(on(2026, 12, 31))).toEqual({
      days: ["12-31"],
      beforeYear: 2026,
    });
  });
});
