import type { RuleKey } from "../types";

export const R: Record<RuleKey, readonly [long: string, short: string]> = {
  k: ["Constant", "Constant"],
  p: ["Power rule", "Power"],
  i: ["Reciprocal (1/x) rule", "Reciprocal"],
  e: ["Exponential", "Exp"],
  t: ["Trig basic", "Trig"],
  a: ["Arc basic", "Arc"],
  c: ["Constant multiple", "Multiple"],
  s: ["Sum / difference", "Split"],
  w: ["Rewrite", "Rewrite"],
  l: ["Linear inner", "Linear"],
  u: ["Substitution", "Sub"],
  h: ["Generalized power", "Generalized"],
  f: ["Logarithmic (f'/f) rule", "Logarithmic"],
  b: ["By parts", "Parts"],
};

export const RULE_KEYS = Object.keys(R) as RuleKey[];
