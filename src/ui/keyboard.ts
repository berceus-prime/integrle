import { closest } from "../core/autocomplete";
import {
  enterCommand,
  press,
  type ActionResult,
  type Game,
} from "../core/game";
import { isSolved } from "../core/judge";
import { R } from "../data/rules";
import type { RuleKey } from "../types";
import { $ } from "./dom";
import { suggest } from "./render";

export interface Deps {
  getGame: () => Game;
  commit: (result: ActionResult) => void;
}

// Wordle-style on-screen keyboard: letters, Enter and Backspace feed the Aleph input
const BS =
  '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M21 5H9l-6 7 6 7h12z"/><path d="m12 9 6 6m0-6-6 6"/></svg>';

export function setupKeyboard({ getGame, commit }: Deps): void {
  const cmd = () => $("cmd") as HTMLInputElement;

  function pick(r: RuleKey): void {
    cmd().value = "";
    commit(press(getGame(), r));
    suggest();
    cmd().focus();
  }

  function enter(): void {
    const c = cmd(),
      r = closest(c.value);
    if (r) pick(r);
    else if (c.value.trim()) commit(enterCommand(getGame(), c.value));
  }

  $("kb").innerHTML = ["qwertyuiop", "_asdfghjkl_", "<zxcvbnm>"]
    .map(
      (row) =>
        '<div class="kr">' +
        Array.from(row)
          .map((ch) =>
            ch == "_"
              ? '<span class="sp"></span>'
              : ch == "<"
                ? '<button class="w" data-kb="enter">Enter</button>'
                : ch == ">"
                  ? `<button class="w" data-kb="back" aria-label="Backspace">${BS}</button>`
                  : `<button data-kb="${ch}">${ch}</button>`,
          )
          .join("") +
        "</div>",
    )
    .join("");
  $("kb").addEventListener("mousedown", (e) => {
    e.preventDefault();
  });
  $("kb").onclick = (e) => {
    const b =
      e.target instanceof Element
        ? e.target.closest<HTMLElement>("[data-kb]")
        : null;
    const game = getGame();
    if (!b || isSolved(game.state, game.state.pz)) return;
    const c = cmd(),
      k = b.dataset.kb;
    if (k == "enter") enter();
    else {
      c.value = k == "back" ? c.value.slice(0, -1) : c.value + (k ?? "");
      suggest();
    }
  };
  if (matchMedia("(pointer:coarse)").matches)
    cmd().setAttribute("inputmode", "none");
  $("accept").addEventListener("mousedown", (e) => {
    e.preventDefault();
  });
  $("accept").onclick = () => {
    const r = closest(cmd().value);
    if (r) pick(r);
  };
  cmd().addEventListener("input", () => {
    const c = cmd();
    if (/^\s/.test(c.value)) c.value = c.value.trimStart();
    suggest();
  });
  cmd().addEventListener("scroll", () => {
    $("ghost").scrollLeft = cmd().scrollLeft;
  });
  cmd().addEventListener("keydown", (e) => {
    const c = cmd(),
      r = closest(c.value),
      atEnd = c.selectionStart == c.value.length;
    if (
      (e.key == "Tab" || (e.key == "ArrowRight" && atEnd)) &&
      r &&
      c.value != R[r][1]
    ) {
      e.preventDefault();
      c.value = R[r][1];
      suggest();
    } else if (e.key == "Enter") {
      e.preventDefault();
      enter();
    } else if (e.key == "Escape") {
      c.value = "";
      suggest();
    }
  });
}
