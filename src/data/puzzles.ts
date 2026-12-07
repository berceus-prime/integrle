import type { Puzzle } from "../types";
import { PuzzlesSchema } from "./schema";

export let P: readonly Puzzle[] = [];
export const setPuzzles = (ps: readonly Puzzle[]) => {
  P = ps;
};

// absolute URL so the SPA fallback can't answer a nested path with index.html
export async function loadPuzzles(url = "/puzzles.json"): Promise<Puzzle[]> {
  const res = await fetch(url);
  if (!res.ok)
    throw new Error(`${url}: ${String(res.status)} ${res.statusText}`);
  return PuzzlesSchema.parse(await res.json());
}
