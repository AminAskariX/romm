import { describe, expect, it } from "vitest";
import { foldSearchText, matchesSearchText } from "./persianSearch";

describe("Persian search folding", () => {
  it.each([
    ["كليد", "کلید"],
    ["علي", "علی"],
    ["بازی ۱۲۳", "بازی 123"],
    ["بازی ١٢٣", "بازی 123"],
    ["می‌خواهم", "میخواهم"],
    ["بَازی", "بازی"],
    ["ROM 2026", "rom 2026"],
  ])("folds %s to %s", (source, expected) => {
    expect(foldSearchText(source)).toBe(expected);
  });

  it.each([
    ["کنسول بازی", "كنسول"],
    ["بازی‌های قدیمی", "بازی های"],
    ["بازی های قدیمی", "بازی‌های"],
    ["بازی‌های قدیمی", "بازیهای"],
    ["نسخه ۲", "نسخه 2"],
    ["Version 2", "۲"],
    ["PlayStation 2", "PLAYSTATION"],
  ])("matches %s using %s", (title, query) => {
    expect(matchesSearchText(title, query)).toBe(true);
  });

  it("does not collapse Latin word boundaries or match a removed mark alone", () => {
    expect(matchesSearchText("Game Boy", "gameboy")).toBe(false);
    expect(matchesSearchText("بازی", "كنسول")).toBe(false);
    expect(matchesSearchText("بازی", "\u064B")).toBe(false);
  });
});
