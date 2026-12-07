import { P } from "../data/puzzles";
import type { GameState, Mode } from "../types";
import { initialState } from "./game";

export const STORAGE_KEY = "integrle";

const MODES: readonly string[] = ["e", "h", "a"];
const COLORS: readonly string[] = ["g", "y", "x"];

const isObj = (v: unknown): v is Record<string, unknown> =>
  typeof v == "object" && v !== null && !Array.isArray(v);

const isPzIndex = (v: unknown): v is number =>
  Number.isInteger(v) && (v as number) >= 0 && (v as number) < P.length;

const isLogEntry = (v: unknown): boolean =>
  isObj(v) &&
  typeof v.k == "string" &&
  typeof v.c == "string" &&
  COLORS.includes(v.c) &&
  (v.s === undefined || typeof v.s == "string");

const isProgress = (v: unknown): boolean =>
  isObj(v) &&
  Array.isArray(v.done) &&
  v.done.every((d) => typeof d == "string") &&
  Array.isArray(v.log) &&
  v.log.every(isLogEntry);

const isG = (v: unknown): v is GameState["g"] =>
  isObj(v) &&
  Object.entries(v).every(
    ([i, byMode]) =>
      /^\d+$/.test(i) &&
      isPzIndex(Number(i)) &&
      isObj(byMode) &&
      Object.entries(byMode).every(
        ([m, prog]) => MODES.includes(m) && isProgress(prog),
      ),
  );

export function loadState(store: Pick<Storage, "getItem"> | null): GameState {
  if (!store) return initialState();
  try {
    const raw = store.getItem(STORAGE_KEY);
    if (raw === null) return initialState();
    const d: unknown = JSON.parse(raw);
    if (
      !isObj(d) ||
      d.v !== 1 ||
      !isPzIndex(d.pz) ||
      typeof d.mode != "string" ||
      !MODES.includes(d.mode) ||
      !isG(d.g)
    )
      return initialState();
    return { pz: d.pz, mode: d.mode as Mode, g: d.g };
  } catch {
    return initialState();
  }
}

export function saveState(
  store: Pick<Storage, "setItem"> | null,
  state: GameState,
): void {
  try {
    store?.setItem(
      STORAGE_KEY,
      JSON.stringify({ v: 1, pz: state.pz, mode: state.mode, g: state.g }),
    );
  } catch {
    // ignore: quota exceeded, storage disabled, …
  }
}

export function getBrowserStorage(): Storage | null {
  try {
    return localStorage;
  } catch {
    return null;
  }
}
