import { describe, expect, test } from "bun:test";
import { initialState } from "../src/core/game";
import {
  bestColors,
  currentSegments,
  isSolved,
  judge,
} from "../src/core/judge";
import { P } from "../src/data/puzzles";
import type { Puzzle } from "../src/types";

const puzzle = (i: number): Puzzle => {
  const pz = P[i];
  if (!pz) throw new Error(`No puzzle ${String(i)}`);
  return pz;
};
const warmUp = puzzle(0);
const mixedBag = puzzle(1);
const roots = puzzle(2);

describe("judge", () => {
  test("Warm-up in Easy", () => {
    expect(judge(warmUp, "s", [], false)).toEqual({
      st: warmUp.steps[0] ?? null,
      c: "g",
    });
    expect(judge(warmUp, "p", [], false).c).toBe("y");
    expect(judge(warmUp, "u", [], false)).toEqual({ st: null, c: "x" });
    expect(judge(warmUp, "p", ["s"], false).c).toBe("g");
    expect(judge(warmUp, "s", ["s"], false).c).toBe("x");
  });

  test("Mixed bag in Easy", () => {
    expect(judge(mixedBag, "c1", ["s"], false).c).toBe("g");
    expect(judge(mixedBag, "p", ["s"], false).c).toBe("y");
    expect(judge(mixedBag, "p", ["s", "c1"], false).c).toBe("g");
    expect(judge(mixedBag, "k", ["s"], false).c).toBe("g");
    expect(judge(mixedBag, "u", ["s"], false).c).toBe("x");
  });

  test("Mixed bag in Normal matches by rule", () => {
    expect(judge(mixedBag, "c", ["s"], true).st?.id).toBe("c1");
    expect(judge(mixedBag, "c", ["s", "c1"], true).st?.id).toBe("c2");
    expect(judge(mixedBag, "c", [], true).c).toBe("y");
    expect(judge(mixedBag, "u", ["s"], true).c).toBe("x");
  });

  test("Normal picks the power step whose dependencies are met", () => {
    expect(judge(roots, "p", ["s", "c2"], true)).toEqual({
      st: roots.steps.find((s) => s.id == "p2") ?? null,
      c: "g",
    });
    expect(judge(roots, "p", ["s", "c1"], true).st?.id).toBe("p1");
    expect(judge(roots, "p", ["s"], true)).toEqual({ st: null, c: "y" });
  });
});

describe("bestColors", () => {
  test("keeps the highest rank per key", () => {
    expect(
      bestColors({
        done: ["s"],
        log: [
          { k: "p", c: "x" },
          { k: "p", c: "y" },
          { k: "p", c: "x" },
          { k: "s", c: "y" },
          { k: "s", c: "g", s: "s" },
          { k: "s", c: "x" },
          { k: "u", c: "x" },
        ],
      }),
    ).toEqual({ p: "y", s: "g", u: "x" });
  });
});

describe("currentSegments", () => {
  test("applies only completed steps", () => {
    expect(currentSegments(warmUp, [])).toEqual(warmUp.segs);
    expect(currentSegments(warmUp, ["s"])).toEqual([
      "\\int x^3\\,dx",
      "-\\int\\frac{1}{x}\\,dx",
    ]);
    expect(currentSegments(warmUp, ["s", "i"])).toEqual([
      "\\int x^3\\,dx",
      "-\\ln|x|",
    ]);
  });

  test("does not mutate the puzzle", () => {
    const before = [...warmUp.segs];
    currentSegments(warmUp, ["s", "p", "i"]);
    expect(warmUp.segs).toEqual(before);
  });
});

describe("isSolved", () => {
  const state = {
    ...initialState(),
    g: {
      0: { h: { done: ["s", "p", "i"], log: [] }, e: { done: ["s"], log: [] } },
    },
  };
  test("uses the current mode by default", () => {
    expect(isSolved(state, 0)).toBe(true);
    expect(isSolved(state, 0, "e")).toBe(false);
    expect(isSolved(state, 0, "a")).toBe(false);
    expect(isSolved(state, 1)).toBe(false);
  });
});
