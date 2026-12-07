import { describe, expect, test } from "bun:test";
import katex from "katex";
import { initialState, press, type Game } from "../src/core/game";
import { getProgress, isSolved, ruleOf } from "../src/core/judge";
import { P } from "../src/data/puzzles";
import { dependencyOrder } from "../src/data/schema";
import type { Mode, Puzzle, Step } from "../src/types";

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
  for (const s of dependencyOrder(pz.steps) ?? [])
    game = press(game, keyOf(s)).game;
  return game;
}

P.forEach((pz, i) => {
  describe(`puzzle ${String(i + 1)}: ${pz.name}`, () => {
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
