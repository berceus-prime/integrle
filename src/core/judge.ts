import { P } from "../data/puzzles";
import type {
  Color,
  GameState,
  Mode,
  Progress,
  Puzzle,
  RuleKey,
  Step,
  Tile,
} from "../types";

const rank: Record<Color, number> = { x: 1, y: 2, g: 3 };

export const tile = (pz: Puzzle, id: string): Tile | undefined =>
  pz.tiles.find((t) => t.id == id);

export const ruleOf = (pz: Puzzle, sid: string): RuleKey => {
  const t = tile(pz, sid);
  if (!t) throw new Error(`No tile for step ${sid}`);
  return t.r;
};

// named modes: key is a rule and may match any step using it; easy: key is one tile
export function judge(
  pz: Puzzle,
  key: string,
  done: string[],
  nm: boolean,
): { st: Step | null; c: Color } {
  const cands = pz.steps.filter(
    (s) => (nm ? ruleOf(pz, s.id) == key : s.id == key) && !done.includes(s.id),
  );
  const ok = cands.find((s) => s.d.every((d) => done.includes(d)));
  if (ok) return { st: ok, c: "g" };
  return { st: null, c: cands.length ? "y" : "x" };
}

export const getProgress = (
  state: GameState,
  i: number,
  mode: Mode = state.mode,
): Progress => state.g[i]?.[mode] ?? { done: [], log: [] };

export const isSolved = (state: GameState, i: number, mode?: Mode): boolean =>
  getProgress(state, i, mode).done.length == P[i]?.steps.length;

export const currentSegments = (pz: Puzzle, done: string[]): string[] => {
  const s = pz.segs.slice();
  pz.steps.forEach((st) => {
    if (done.includes(st.id))
      for (const k in st.set) s[Number(k)] = st.set[Number(k)] ?? "";
  });
  return s;
};

export const bestColors = (cur: Progress): Record<string, Color> => {
  const b: Record<string, Color> = {};
  cur.log.forEach((l) => {
    const c = b[l.k];
    if (!c || rank[l.c] > rank[c]) b[l.k] = l.c;
  });
  return b;
};
