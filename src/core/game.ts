import { P } from "../data/puzzles";
import { R } from "../data/rules";
import type { GameState, Message, Mode, Progress, RuleKey } from "../types";
import { closest } from "./autocomplete";
import { getProgress, isSolved, judge, tile } from "./judge";

export interface Game {
  state: GameState;
  msg: Message;
}

export interface ActionResult {
  game: Game;
  shake: string;
}

const noMsg = (): Message => ({ t: "", c: "" });

export const initialState = (): GameState => ({ pz: 0, mode: "h", g: {} });

const withProgress = (
  state: GameState,
  i: number,
  mode: Mode,
  progress: Progress,
): GameState => ({
  ...state,
  g: { ...state.g, [i]: { ...state.g[i], [mode]: progress } },
});

export function press(game: Game, k: string): ActionResult {
  const { state } = game;
  const i = state.pz,
    pz = P[i],
    nm = state.mode != "e",
    cur = getProgress(state, i);
  if (!pz || isSolved(state, i)) return { game, shake: "" };
  const t = nm ? null : tile(pz, k);
  if (t?.bad)
    return {
      game: { state, msg: { t: "Illegal move. No miss counted.", c: "r" } },
      shake: `[data-k="${k}"]`,
    };
  const j = judge(pz, k, cur.done, nm),
    label = nm ? R[k as RuleKey][0] + ": " : "";
  let next: Progress, msg: Message;
  if (j.st) {
    next = {
      done: [...cur.done, j.st.id],
      log: [...cur.log, { k, c: "g", s: j.st.id }],
    };
    msg = noMsg();
  } else if (j.c == "y") {
    next = { done: cur.done, log: [...cur.log, { k, c: "y" }] };
    msg = { t: label + "needed, but not yet.", c: "y" };
  } else {
    next = { done: cur.done, log: [...cur.log, { k, c: "x" }] };
    msg = { t: label + "not needed.", c: "x" };
  }
  if (!nm && msg.t) msg.t = msg.t.charAt(0).toUpperCase() + msg.t.slice(1);
  return {
    game: { state: withProgress(state, i, state.mode, next), msg },
    shake: "",
  };
}

export function undo(game: Game): ActionResult {
  const { state } = game;
  const cur = getProgress(state, state.pz),
    l = cur.log.at(-1);
  if (!l) return { game, shake: "" };
  const next: Progress = {
    done: l.s ? cur.done.filter((d) => d != l.s) : cur.done,
    log: cur.log.slice(0, -1),
  };
  return {
    game: {
      state: withProgress(state, state.pz, state.mode, next),
      msg: noMsg(),
    },
    shake: "",
  };
}

export const resetPuzzle = (game: Game): ActionResult => ({
  game: {
    state: withProgress(game.state, game.state.pz, game.state.mode, {
      done: [],
      log: [],
    }),
    msg: noMsg(),
  },
  shake: "",
});

export const setMode = (game: Game, mode: Mode): ActionResult => ({
  game: { state: { ...game.state, mode }, msg: noMsg() },
  shake: "",
});

export const selectPuzzle = (game: Game, i: number): ActionResult => ({
  game: { state: { ...game.state, pz: i }, msg: noMsg() },
  shake: "",
});

export function enterCommand(game: Game, value: string): ActionResult {
  const r = closest(value);
  if (r) return press(game, r);
  if (value.trim())
    return {
      game: {
        state: game.state,
        msg: { t: "Unknown move. No miss counted.", c: "r" },
      },
      shake: "#acbox",
    };
  return { game, shake: "" };
}
