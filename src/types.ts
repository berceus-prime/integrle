export type RuleKey =
  | "k"
  | "p"
  | "i"
  | "e"
  | "t"
  | "a"
  | "c"
  | "s"
  | "w"
  | "l"
  | "u"
  | "h"
  | "f"
  | "b";
export type Mode = "e" | "h" | "a";
export type Color = "g" | "y" | "x";
export type MsgColor = Color | "r" | "";

export interface Tile {
  id: string;
  r: RuleKey;
  t: string;
  bad?: string;
}

export interface Step {
  id: string;
  d: string[];
  set: Record<number, string>;
  why: string;
}

export interface Puzzle {
  name: string;
  src: string;
  q: string;
  segs: string[];
  ans: string;
  tiles: Tile[];
  steps: Step[];
}

export interface LogEntry {
  k: string;
  c: Color;
  s?: string;
}

export interface Progress {
  done: string[];
  log: LogEntry[];
}

export interface GameState {
  pz: number;
  mode: Mode;
  g: Record<number, Partial<Record<Mode, Progress>>>;
}

export interface Message {
  t: string;
  c: MsgColor;
}
