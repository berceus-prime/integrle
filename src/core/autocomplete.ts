import { R, RULE_KEYS } from "../data/rules";
import type { RuleKey } from "../types";

// Aleph autocomplete: the closest move label (same labels as Normal mode) whose start matches the typed text, shown inline
export const fold = (t: string): string =>
  t.toLowerCase().replace(/[′’`]/g, "'");

export function closest(v: string): RuleKey | null {
  const q = fold(v);
  if (!q.trim()) return null;
  const hits = RULE_KEYS.filter((r) => fold(R[r][1]).startsWith(q));
  return hits.sort((a, b) => R[a][1].length - R[b][1].length)[0] ?? null;
}
