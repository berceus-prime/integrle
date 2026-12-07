import { describe, expect, test } from "bun:test";
import katex from "katex";
import { initialState, press, type Game } from "../src/core/game";
import { getProgress, isSolved, ruleOf, tile } from "../src/core/judge";
import { P } from "../src/data/puzzles";
import { R } from "../src/data/rules";
import type { Mode, Puzzle, Step } from "../src/types";

// steps in an order where every dependency comes first
function dependencyOrder(pz: Puzzle): Step[] {
  const out: Step[] = [];
  const done = new Set<string>();
  while (out.length < pz.steps.length) {
    const next = pz.steps.find(
      (s) => !done.has(s.id) && s.d.every((d) => done.has(d)),
    );
    if (!next) throw new Error(`${pz.name}: dependency cycle`);
    out.push(next);
    done.add(next.id);
  }
  return out;
}

const renders = (s: string) => {
  expect(() => katex.renderToString(s, { throwOnError: true })).not.toThrow();
};

function solve(
  pz: Puzzle,
  i: number,
  mode: Mode,
  keyOf: (s: Step) => string,
): Game {
  let game: Game = {
    state: { ...initialState(), pz: i, mode },
    msg: { t: "", c: "" },
  };
  for (const s of dependencyOrder(pz)) game = press(game, keyOf(s)).game;
  return game;
}

P.forEach((pz, i) => {
  describe(`puzzle ${String(i + 1)}: ${pz.name}`, () => {
    test("tile and step ids are unique, every step has a tile", () => {
      const tileIds = pz.tiles.map((t) => t.id);
      const stepIds = pz.steps.map((s) => s.id);
      expect(new Set(tileIds).size).toBe(tileIds.length);
      expect(new Set(stepIds).size).toBe(stepIds.length);
      for (const id of stepIds) expect(tile(pz, id)).toBeDefined();
    });

    test("no step's tile is bad", () => {
      for (const s of pz.steps) expect(tile(pz, s.id)?.bad).toBeUndefined();
    });

    test("dependencies are steps of this puzzle and acyclic", () => {
      const stepIds = pz.steps.map((s) => s.id);
      for (const s of pz.steps)
        for (const d of s.d) expect(stepIds).toContain(d);
      expect(dependencyOrder(pz)).toHaveLength(pz.steps.length);
    });

    test("set keys are segment indices", () => {
      for (const s of pz.steps)
        for (const k of Object.keys(s.set)) {
          const n = Number(k);
          expect(Number.isInteger(n)).toBe(true);
          expect(n).toBeGreaterThanOrEqual(0);
          expect(n).toBeLessThan(pz.segs.length);
        }
    });

    test("tile rules are keys of R", () => {
      for (const t of pz.tiles) expect(Object.keys(R)).toContain(t.r);
    });

    test("no tile has a note", () => {
      for (const t of pz.tiles) expect("note" in t).toBe(false);
    });

    test("all TeX renders", () => {
      renders(pz.q);
      renders(pz.ans);
      pz.segs.forEach(renders);
      for (const s of pz.steps) Object.values(s.set).forEach(renders);
      for (const t of pz.tiles) if (t.t) renders(t.t);
    });

    test("playing steps in dependency order solves it in Easy", () => {
      const game = solve(pz, i, "e", (s) => s.id);
      expect(isSolved(game.state, i)).toBe(true);
      expect(getProgress(game.state, i).log.every((l) => l.c == "g")).toBe(
        true,
      );
    });

    test("playing rule keys in dependency order solves it in Normal", () => {
      const game = solve(pz, i, "h", (s) => ruleOf(pz, s.id));
      expect(isSolved(game.state, i)).toBe(true);
      expect(getProgress(game.state, i).log.every((l) => l.c == "g")).toBe(
        true,
      );
    });
  });
});
