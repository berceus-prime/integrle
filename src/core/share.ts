import { R } from "../data/rules";
import type { Puzzle } from "../types";
import { tile } from "./judge";

// LaTeX → readable plain text for sharing
export function plainTex(t: string): string {
  let o = t.replace(/\\[td]?frac(\w)(\w)/g, "{$1}/{$2}").replace(/\\ /g, " ");
  for (let n = 0; n < 6; n++)
    o = o
      .replace(
        /\\[td]?frac\{([^{}]*)\}\{([^{}]*)\}/g,
        (_m, a: string, b: string) =>
          `${/^[\w.]+$/.test(a) ? a : "(" + a + ")"}/${/^[\w.]+$/.test(b) ? b : "(" + b + ")"}`,
      )
      .replace(/\\sqrt\[3\]\{([^{}]*)\}/g, "∛($1)")
      .replace(/\\sqrt\{([^{}]*)\}/g, "√($1)")
      .replace(/\\mathrm\{([^{}]*)\}/g, "$1");
  return o
    .replace(/\\int/g, "∫")
    .replace(/\\left|\\right|\\Big/g, "")
    .replace(/\\[,;!]/g, " ")
    .replace(/\\cdot/g, "·")
    .replace(/\\(ln|sin|cos|arcsin|arctan)/g, "$1")
    .replace(/\^\{([^{}]*)\}/g, "^($1)")
    .replace(/[{}]/g, "")
    .replace(/\s+/g, " ")
    .replace(/\s*([+\-=])\s*/g, " $1 ")
    .replace(/\( - /g, "(-")
    .replace(/^- /, "-")
    .replace(/(\d)(ln|arctg|arcsin|sin|cos|tg)/g, "$1 $2")
    .trim();
}

export const buildShareText = (i: number, pz: Puzzle): string =>
  [
    `Integrle #${String(i + 1)}: ${pz.name}`,
    plainTex(pz.q),
    "",
    ...pz.steps.map((s, k) => {
      const t = tile(pz, s.id);
      if (!t) throw new Error(`No tile for step ${s.id}`);
      return `${String(k + 1)}. ${R[t.r][0]}${t.t ? " on " + plainTex(t.t) : ""}: ${s.why}`;
    }),
    "",
    `= ${plainTex(pz.ans)}`,
  ].join("\n");
