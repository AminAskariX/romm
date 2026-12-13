// Search-only folding. Never rewrite a displayed title, filename, or identifier.
const ARABIC_SCRIPT = /\p{Script=Arabic}/u;

export function foldSearchText(value: string): string {
  const lower = value.toLowerCase();
  if (!ARABIC_SCRIPT.test(lower)) return lower;

  return lower
    .replace(/[\u064A\u0649]/g, "\u06CC")
    .replace(/\u0643/g, "\u06A9")
    .replace(/[\u0660-\u0669\u06F0-\u06F9]/g, (digit) =>
      String(digit.charCodeAt(0) & 0x0f),
    )
    .replace(/[\u0640\u064B-\u065F\u0670]/g, "")
    .replace(/[\u200C\u200D]/g, "");
}

/** Match both with and without a Persian word separator. */
export function matchesSearchText(value: string, query: string): boolean {
  const text = foldSearchText(value);
  const term = foldSearchText(query);
  if (!term.trim()) return !query.trim();
  if (text.includes(term)) return true;

  // Keep Latin word boundaries unchanged, even in mixed-script titles.
  const compact = (s: string) =>
    s.replace(/(\p{Script=Arabic})\s+(?=\p{Script=Arabic})/gu, "$1");
  return ARABIC_SCRIPT.test(term) && compact(text).includes(compact(term));
}
