import katex from "katex";
import { esc } from "./dom";

export const tx = (s: string, d?: boolean | number): string => {
  if (!s) return "";
  try {
    return katex.renderToString(s, { throwOnError: false, displayMode: !!d });
  } catch {
    return esc(s);
  }
};
