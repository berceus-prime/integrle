import { buildShareText } from "../core/share";
import type { Puzzle } from "../types";
import { $ } from "./dom";

export function share(i: number, pz: Puzzle): void {
  const txt = buildShareText(i, pz);
  // native share sheet; where the viewer blocks it, quietly fall back to the clipboard
  const b = $("share"),
    flash = (t: string) => {
      b.textContent = t;
      setTimeout(() => {
        if (b.isConnected) b.textContent = "Share";
      }, 1500);
    };
  const copy = () => {
    try {
      navigator.clipboard.writeText(txt).then(
        () => {
          flash("Copied");
        },
        () => undefined,
      );
    } catch {
      // clipboard unavailable
    }
  };
  if ("share" in navigator)
    navigator.share({ text: txt }).catch((e: unknown) => {
      if (e && (e as { name?: unknown }).name != "AbortError") copy();
    });
  else copy();
}
