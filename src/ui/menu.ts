import { selectPuzzle, setMode } from "../core/game";
import type { Mode } from "../types";
import { $ } from "./dom";
import type { Deps } from "./keyboard";

export function setupMenu({ getGame, commit }: Deps): void {
  const changeMode = (m: Mode) => {
    ($("cmd") as HTMLInputElement).value = "";
    commit(setMode(getGame(), m));
  };
  $("tri").onclick = (e) => {
    const b =
      e.target instanceof Element
        ? e.target.closest<HTMLElement>("[data-m]")
        : null;
    if (b) changeMode(b.dataset.m as Mode);
  };
  $("tri").addEventListener("keydown", (e) => {
    const o: Mode[] = ["e", "h", "a"],
      d = (
        { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 } as Partial<
          Record<string, number>
        >
      )[e.key];
    if (d) {
      e.preventDefault();
      changeMode(o[(o.indexOf(getGame().state.mode) + d + 3) % 3] ?? "h");
      $("tri").querySelector<HTMLElement>("[aria-checked=true]")?.focus();
    }
  });
  const openSide = (on: boolean) => {
    $("side").classList.toggle("on", on);
    $("scrim").classList.toggle("on", on);
    $("side").inert = !on;
    $("menu").setAttribute("aria-expanded", String(on));
    if (on)
      setTimeout(() => {
        $("close").focus();
      }, 50);
    else {
      $("menu").focus();
      if (getGame().state.mode == "a") $("cmd").focus();
    }
  };
  $("menu").onclick = () => {
    openSide(true);
  };
  $("close").onclick = () => {
    openSide(false);
  };
  $("scrim").onclick = () => {
    openSide(false);
  };
  document.addEventListener("keydown", (e) => {
    if (e.key == "Escape" && $("side").classList.contains("on"))
      openSide(false);
  });
  $("days").onclick = (e) => {
    const b =
      e.target instanceof Element
        ? e.target.closest<HTMLElement>("[data-d]")
        : null;
    if (b) {
      commit(selectPuzzle(getGame(), Number(b.dataset.d)));
      openSide(false);
    }
  };
}
