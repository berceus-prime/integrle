import { describe, expect, test } from "bun:test";
import { P } from "../src/data/puzzles";
import { PuzzleSchema, PuzzlesSchema } from "../src/data/schema";
import type { Step, Tile } from "../src/types";

// tiles stay loosely typed so tests can plant invalid rule keys
const valid = () => ({
  name: "Test",
  src: "test",
  q: "\\int x\\,dx",
  segs: ["\\int x\\,dx", ""],
  ans: "\\frac{x^2}{2}+C",
  tiles: [
    { id: "p", r: "p", t: "x" },
    { id: "k", r: "k", t: "" },
    { id: "bad", r: "i", t: "x", bad: "No." },
  ] as { id: string; r: string; t: string; bad?: string }[],
  steps: [
    { id: "p", d: [], set: { 0: "\\frac{x^2}{2}" }, why: "Power rule." },
    { id: "k", d: ["p"], set: { 1: "+C" }, why: "Constant." },
  ] as Step[],
});

function issuePaths(data: unknown): PropertyKey[][] {
  const r = PuzzleSchema.safeParse(data);
  expect(r.success).toBe(false);
  return r.error?.issues.map((i) => i.path) ?? [];
}

test("every built-in puzzle parses", () => {
  expect(P.length).toBeGreaterThan(0);
  for (const pz of P) expect(PuzzleSchema.safeParse(pz).success).toBe(true);
});

test("the fixture parses", () => {
  expect(PuzzleSchema.safeParse(valid()).success).toBe(true);
});

describe("rejects", () => {
  test("an unknown rule key", () => {
    const pz = valid();
    pz.tiles[0] = { id: "p", r: "zz", t: "x" };
    expect(issuePaths(pz)).toEqual([["tiles", 0, "r"]]);
  });

  test("an extra key", () => {
    const pz = valid();
    pz.tiles[1] = { id: "k", r: "k", t: "", note: "" } as Tile;
    expect(issuePaths(pz)).toEqual([["tiles", 1]]);
  });

  test("a duplicate tile id", () => {
    const pz = valid();
    pz.tiles.push({ id: "p", r: "p", t: "x" });
    expect(issuePaths(pz)).toEqual([["tiles", 3, "id"]]);
  });

  test("a duplicate step id", () => {
    const pz = valid();
    pz.steps.push({ id: "k", d: [], set: {}, why: "" });
    expect(issuePaths(pz)).toEqual([["steps", 2, "id"]]);
  });

  test("a step without a tile", () => {
    const pz = valid();
    pz.steps.push({ id: "nope", d: [], set: {}, why: "" });
    expect(issuePaths(pz)).toEqual([["steps", 2, "id"]]);
  });

  test("a step whose tile is bad", () => {
    const pz = valid();
    pz.steps.push({ id: "bad", d: [], set: {}, why: "" });
    expect(issuePaths(pz)).toEqual([["steps", 2, "id"]]);
  });

  test("an unknown dependency", () => {
    const pz = valid();
    pz.steps[1] = { id: "k", d: ["p", "nope"], set: {}, why: "" };
    expect(issuePaths(pz)).toEqual([["steps", 1, "d", 1]]);
  });

  test("a dependency cycle", () => {
    const pz = valid();
    pz.steps[0] = { id: "p", d: ["k"], set: {}, why: "" };
    expect(issuePaths(pz)).toEqual([["steps"]]);
  });

  test("a set key out of range", () => {
    const pz = valid();
    pz.steps[1] = { id: "k", d: [], set: { 2: "+C" }, why: "" };
    expect(issuePaths(pz)).toEqual([["steps", 1, "set", "2"]]);
  });

  test("a non-numeric set key", () => {
    const pz = {
      ...valid(),
      steps: [{ id: "p", d: [], set: { x: "" }, why: "" }],
    };
    expect(issuePaths(pz)).toEqual([["steps", 0, "set", "x"]]);
  });

  test("an empty puzzle list", () => {
    const r = PuzzlesSchema.safeParse([]);
    expect(r.success).toBe(false);
    expect(r.error?.issues.map((i) => i.path)).toEqual([[]]);
  });
});
