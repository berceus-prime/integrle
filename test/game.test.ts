import { describe, expect, test } from "bun:test";
import {
  enterCommand,
  initialState,
  press,
  resetPuzzle,
  selectPuzzle,
  setMode,
  undo,
  type Game,
} from "../src/core/game";
import { getProgress } from "../src/core/judge";
import type { GameState, Mode } from "../src/types";

const gameAt = (pz: number, mode: Mode, g: GameState["g"] = {}): Game => ({
  state: { pz, mode, g },
  msg: { t: "", c: "" },
});

const play = (game: Game, ...keys: string[]): Game =>
  keys.reduce((g, k) => press(g, k).game, game);

const cur = (game: Game) => getProgress(game.state, game.state.pz);

describe("press", () => {
  test("bad tile in Easy is illegal: message, shake, nothing logged", () => {
    const game = gameAt(0, "e");
    const r = press(game, "pi");
    expect(r.game.msg).toEqual({ t: "Illegal move. No miss counted.", c: "r" });
    expect(r.shake).toBe('[data-k="pi"]');
    expect(cur(r.game).log).toEqual([]);
  });

  test("the same key in Normal is a rule, not an illegal tile", () => {
    // Warm-up has a bad tile 'c'; in Normal 'c' is the Constant multiple rule
    const r = press(gameAt(0, "h"), "c");
    expect(r.shake).toBe("");
    expect(r.game.msg).toEqual({ t: "Constant multiple: not needed.", c: "x" });
    expect(cur(r.game).log).toEqual([{ k: "c", c: "x" }]);
  });

  test("green move logs and clears message", () => {
    const start = { ...gameAt(0, "e"), msg: { t: "old", c: "x" as const } };
    const r = press(start, "s");
    expect(cur(r.game)).toEqual({
      done: ["s"],
      log: [{ k: "s", c: "g", s: "s" }],
    });
    expect(r.game.msg).toEqual({ t: "", c: "" });
  });

  test("yellow and grey messages in Easy are capitalised and unlabelled", () => {
    const y = press(gameAt(0, "e"), "p");
    expect(y.game.msg).toEqual({ t: "Needed, but not yet.", c: "y" });
    expect(cur(y.game).log).toEqual([{ k: "p", c: "y" }]);
    const x = press(gameAt(0, "e"), "u");
    expect(x.game.msg).toEqual({ t: "Not needed.", c: "x" });
    expect(cur(x.game).log).toEqual([{ k: "u", c: "x" }]);
  });

  test("yellow and grey messages in Normal and Aleph carry the rule label", () => {
    for (const m of ["h", "a"] as const) {
      expect(press(gameAt(0, m), "p").game.msg).toEqual({
        t: "Power rule: needed, but not yet.",
        c: "y",
      });
      expect(press(gameAt(0, m), "u").game.msg).toEqual({
        t: "Substitution: not needed.",
        c: "x",
      });
    }
  });

  test("is a no-op when solved", () => {
    const solved = play(gameAt(0, "e"), "s", "p", "i");
    const r = press(solved, "u");
    expect(r.game).toBe(solved);
    expect(r.shake).toBe("");
  });

  test("does not mutate its input", () => {
    const game = play(gameAt(0, "e"), "s");
    const snapshot = structuredClone(game);
    press(game, "p");
    press(game, "u");
    press(game, "pi");
    expect(game).toEqual(snapshot);
  });
});

describe("undo", () => {
  test("undoing a green move removes it from done", () => {
    const r = undo(play(gameAt(0, "e"), "s", "p"));
    expect(cur(r.game)).toEqual({
      done: ["s"],
      log: [{ k: "s", c: "g", s: "s" }],
    });
    expect(r.game.msg).toEqual({ t: "", c: "" });
  });

  test("undoing a yellow move keeps done", () => {
    // Mixed bag: after the split, the power rule still needs the 6 pulled out
    const game = play(gameAt(1, "e"), "s", "p");
    expect(cur(game).log.at(-1)).toEqual({ k: "p", c: "y" });
    const r = undo(game);
    expect(cur(r.game)).toEqual({
      done: ["s"],
      log: [{ k: "s", c: "g", s: "s" }],
    });
    expect(r.game.msg).toEqual({ t: "", c: "" });
  });

  test("undo on an empty log leaves everything unchanged", () => {
    const game = { ...gameAt(0, "e"), msg: { t: "Kept", c: "r" as const } };
    const r = undo(game);
    expect(r.game).toBe(game);
    expect(r.game.msg).toEqual({ t: "Kept", c: "r" });
  });

  test("does not mutate its input", () => {
    const game = play(gameAt(0, "e"), "s", "p");
    const snapshot = structuredClone(game);
    undo(game);
    expect(game).toEqual(snapshot);
  });
});

describe("resetPuzzle", () => {
  test("clears only the current puzzle's current mode", () => {
    let game = play(gameAt(0, "e"), "s");
    game = play(setMode(game, "h").game, "s");
    game = play(selectPuzzle(game, 1).game, "s");
    game = selectPuzzle(game, 0).game;
    game = { ...game, msg: { t: "x", c: "x" } };
    const r = resetPuzzle(game);
    expect(getProgress(r.game.state, 0, "h")).toEqual({ done: [], log: [] });
    expect(getProgress(r.game.state, 0, "e").done).toEqual(["s"]);
    expect(getProgress(r.game.state, 1, "h").done).toEqual(["s"]);
    expect(r.game.msg).toEqual({ t: "", c: "" });
  });
});

describe("setMode and selectPuzzle", () => {
  test("clear the message and keep progress", () => {
    const game = press(gameAt(0, "e"), "u").game;
    expect(game.msg.t).not.toBe("");
    const m = setMode(game, "a");
    expect(m.game.state.mode).toBe("a");
    expect(m.game.msg).toEqual({ t: "", c: "" });
    expect(m.game.state.g).toEqual(game.state.g);
    const s = selectPuzzle(game, 5);
    expect(s.game.state.pz).toBe(5);
    expect(s.game.msg).toEqual({ t: "", c: "" });
    expect(s.game.state.g).toEqual(game.state.g);
    expect(game.state).toEqual(gameAt(0, "e", game.state.g).state);
  });
});

describe("enterCommand", () => {
  test("unknown move shakes #acbox", () => {
    const r = enterCommand(gameAt(0, "a"), "zzz");
    expect(r.game.msg).toEqual({ t: "Unknown move. No miss counted.", c: "r" });
    expect(r.shake).toBe("#acbox");
    expect(cur(r.game).log).toEqual([]);
  });

  test("blank input leaves the game unchanged", () => {
    const game = gameAt(0, "a");
    for (const v of ["", "   "]) {
      const r = enterCommand(game, v);
      expect(r.game).toBe(game);
      expect(r.shake).toBe("");
    }
  });

  test("a prefix plays the closest rule", () => {
    const r = enterCommand(gameAt(0, "a"), "spl");
    expect(cur(r.game)).toEqual({
      done: ["s"],
      log: [{ k: "s", c: "g", s: "s" }],
    });
  });
});

test("initialState is puzzle 0, Normal, empty", () => {
  expect(initialState()).toEqual({ pz: 0, mode: "h", g: {} });
});
