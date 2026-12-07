import { describe, expect, test } from "bun:test";
import { initialState } from "../src/core/game";
import { loadState, saveState, STORAGE_KEY } from "../src/core/storage";
import { P } from "../src/data/puzzles";
import type { GameState } from "../src/types";

const fakeStore = (initial: Record<string, string> = {}) => {
  const data = new Map(Object.entries(initial));
  return {
    data,
    getItem: (k: string) => data.get(k) ?? null,
    setItem: (k: string, v: string) => {
      data.set(k, v);
    },
  };
};

const withItem = (value: unknown) =>
  fakeStore({ [STORAGE_KEY]: JSON.stringify(value) });

const valid = {
  v: 1,
  pz: 2,
  mode: "a",
  g: {
    0: { h: { done: ["s"], log: [{ k: "s", c: "g", s: "s" }] } },
    2: { a: { done: [], log: [{ k: "u", c: "x" }] }, e: { done: [], log: [] } },
  },
};

describe("loadState", () => {
  test("missing store or item gives the initial state", () => {
    expect(loadState(null)).toEqual(initialState());
    expect(loadState(fakeStore())).toEqual(initialState());
  });

  test("a valid save loads", () => {
    expect(loadState(withItem(valid))).toEqual({
      pz: valid.pz,
      mode: "a",
      g: valid.g,
    } as GameState);
  });

  test("bad JSON gives the initial state", () => {
    expect(loadState(fakeStore({ [STORAGE_KEY]: "{nope" }))).toEqual(
      initialState(),
    );
  });

  test("wrong version gives the initial state", () => {
    for (const v of [undefined, 0, 2, 3, 4, "1"])
      expect(loadState(withItem({ ...valid, v }))).toEqual(initialState());
  });

  test("out-of-range pz gives the initial state", () => {
    for (const pz of [-1, P.length, 999, 1.5, "1", null])
      expect(loadState(withItem({ ...valid, pz }))).toEqual(initialState());
  });

  test("bad mode gives the initial state", () => {
    for (const mode of ["x", "", null, 1])
      expect(loadState(withItem({ ...valid, mode }))).toEqual(initialState());
  });

  test("malformed g gives the initial state", () => {
    const bad: unknown[] = [
      null,
      [],
      "g",
      { x: {} },
      { 0: null },
      { 0: { z: { done: [], log: [] } } },
      { 0: { h: { done: "s", log: [] } } },
      { 0: { h: { done: [1], log: [] } } },
      { 0: { h: { done: [], log: {} } } },
      { 0: { h: { done: [], log: [{ k: 1, c: "g" }] } } },
      { 0: { h: { done: [], log: [{ k: "s", c: "r" }] } } },
      { 0: { h: { done: [], log: [{ k: "s", c: "g", s: 1 }] } } },
      { 0: { h: { done: [] } } },
      { 99: { h: { done: [], log: [] } } },
    ];
    for (const g of bad)
      expect(loadState(withItem({ ...valid, g }))).toEqual(initialState());
  });

  test("a non-object save gives the initial state", () => {
    for (const d of [null, 1, "x", []])
      expect(loadState(withItem(d))).toEqual(initialState());
  });
});

describe("saveState", () => {
  test("save then load round-trips", () => {
    const store = fakeStore();
    const state: GameState = {
      pz: valid.pz,
      mode: "a",
      g: valid.g,
    } as GameState;
    saveState(store, state);
    expect(JSON.parse(store.data.get(STORAGE_KEY) ?? "")).toEqual(valid);
    expect(loadState(store)).toEqual(state);
  });

  test("a throwing setItem is swallowed", () => {
    const store = {
      setItem: () => {
        throw new Error("quota");
      },
    };
    expect(() => {
      saveState(store, initialState());
    }).not.toThrow();
  });

  test("a null store is ignored", () => {
    expect(() => {
      saveState(null, initialState());
    }).not.toThrow();
  });
});
