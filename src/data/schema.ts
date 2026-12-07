import { z } from "zod";
import type { Puzzle, Step, Tile } from "../types";
import { RULE_KEYS } from "./rules";

export const TileSchema: z.ZodType<Tile> = z.strictObject({
  id: z.string(),
  r: z.enum(RULE_KEYS),
  t: z.string(),
  bad: z.string().optional(),
});

export const StepSchema: z.ZodType<Step> = z.strictObject({
  id: z.string(),
  d: z.array(z.string()),
  set: z.record(z.string().regex(/^\d+$/), z.string()),
  why: z.string(),
});

// steps in an order where every dependency comes first, or null on a cycle
export function dependencyOrder(steps: readonly Step[]): Step[] | null {
  const out: Step[] = [];
  const done = new Set<string>();
  while (out.length < steps.length) {
    const next = steps.find(
      (s) => !done.has(s.id) && s.d.every((d) => done.has(d)),
    );
    if (!next) return null;
    out.push(next);
    done.add(next.id);
  }
  return out;
}

export const PuzzleSchema: z.ZodType<Puzzle> = z
  .strictObject({
    name: z.string(),
    src: z.string(),
    q: z.string(),
    segs: z.array(z.string()).min(1),
    ans: z.string(),
    tiles: z.array(TileSchema),
    steps: z.array(StepSchema).min(1),
  })
  .superRefine((pz, ctx) => {
    const issue = (message: string, path: PropertyKey[]) => {
      ctx.addIssue({ code: "custom", message, path });
    };
    const tiles = new Map<string, Tile>();
    pz.tiles.forEach((t, i) => {
      if (tiles.has(t.id))
        issue(`duplicate tile id "${t.id}"`, ["tiles", i, "id"]);
      tiles.set(t.id, t);
    });
    const stepIds = new Set<string>();
    pz.steps.forEach((s, i) => {
      if (stepIds.has(s.id))
        issue(`duplicate step id "${s.id}"`, ["steps", i, "id"]);
      stepIds.add(s.id);
      const t = tiles.get(s.id);
      if (!t) issue(`step "${s.id}" has no tile`, ["steps", i, "id"]);
      else if (t.bad !== undefined)
        issue(`step "${s.id}" uses a bad tile`, ["steps", i, "id"]);
      for (const k of Object.keys(s.set))
        if (Number(k) >= pz.segs.length)
          issue(`set key ${k} is not a segment index`, ["steps", i, "set", k]);
    });
    // the cycle check needs unique step ids and known dependencies
    let ordered = stepIds.size == pz.steps.length;
    for (const [i, s] of pz.steps.entries())
      for (const [j, d] of s.d.entries())
        if (!stepIds.has(d)) {
          ordered = false;
          issue(`unknown dependency "${d}"`, ["steps", i, "d", j]);
        }
    if (ordered && !dependencyOrder(pz.steps))
      issue("dependency cycle", ["steps"]);
  });

export const PuzzlesSchema = z.array(PuzzleSchema).min(1);
