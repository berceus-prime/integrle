import { closest } from "../core/autocomplete";
import type { Game } from "../core/game";
import {
  bestColors,
  currentSegments,
  getProgress,
  isSolved,
  tile,
} from "../core/judge";
import { P } from "../data/puzzles";
import { R, RULE_KEYS } from "../data/rules";
import type { Puzzle, RuleKey, Tile } from "../types";
import { $, esc } from "./dom";
import { tx } from "./tex";

const tileOf = (pz: Puzzle, id: string): Tile => {
  const t = tile(pz, id);
  if (!t) throw new Error(`No tile ${id}`);
  return t;
};

const keyLabel = (pz: Puzzle, k: string, nm: boolean): Pick<Tile, "r" | "t"> =>
  nm ? { r: k as RuleKey, t: "" } : tileOf(pz, k);

export function suggest(): void {
  const v = ($("cmd") as HTMLInputElement).value,
    r = closest(v);
  $("ghost").innerHTML = r
    ? `<span class="ty">${esc(v)}</span>${esc(R[r][1].slice(v.length))}`
    : "";
  $("ghost").scrollLeft = $("cmd").scrollLeft;
  $("acst").textContent = r ? "Suggestion: " + R[r][1] : "";
  ($("accept") as HTMLButtonElement).disabled = !r;
}

function renderMenu(game: Game): void {
  const { state } = game;
  const i = state.pz,
    m = state.mode;
  $("tri").dataset.m = m;
  $("tri")
    .querySelectorAll<HTMLElement>("[data-m]")
    .forEach((b) => {
      b.setAttribute("aria-checked", String(b.dataset.m == m));
      b.tabIndex = b.dataset.m == m ? 0 : -1;
    });
  $("days").innerHTML = P.map(
    (p, j) =>
      `<button data-d="${String(j)}" aria-current="${String(j == i)}" class="${isSolved(state, j) ? "won" : ""}"><span class="n">${String(j + 1)}</span><span class="nm">${esc(p.name)}</span><small>${isSolved(state, j) ? "solved" : esc(p.src.startsWith("challenge") ? "challenge" : "")}</small></button>`,
  ).join("");
}

function renderBoard(game: Game, pz: Puzzle): void {
  const { state } = game;
  const i = state.pz,
    m = state.mode,
    nm = m != "e",
    cur = getProgress(state, i);
  ($("del") as HTMLButtonElement).disabled = (
    $("reset") as HTMLButtonElement
  ).disabled = !cur.log.length;
  $("hint").textContent =
    "Pick the next move. Wrong picks count as misses. Undo takes back your last move." +
    (m == "e"
      ? " Easy mode: each move shows the part of the integral it acts on."
      : m == "a"
        ? " Aleph mode: type the move’s name. Enter picks the highlighted suggestion; arrow keys move between them."
        : "");
  $("q").innerHTML = tx(
    currentSegments(pz, cur.done).join(" ") + (isSolved(state, i) ? "+C" : ""),
    1,
  );
  $("trail").innerHTML = cur.log.length
    ? cur.log
        .map((l) => {
          const t = keyLabel(pz, l.k, nm);
          return `<span class="chip ${l.c}">${R[t.r][1]} ${tx(t.t)}</span>`;
        })
        .join("")
    : "";
  $("trail").scrollLeft = $("trail").scrollWidth;
}

function renderPad(game: Game, pz: Puzzle): void {
  const { state, msg } = game;
  const i = state.pz,
    m = state.mode,
    nm = m != "e",
    cur = getProgress(state, i);
  const best = bestColors(cur);
  const fin = isSolved(state, i);
  $("pad").hidden = fin;
  $("main").classList.toggle("solo", fin);
  $("keys").hidden = m == "a";
  $("acbox").hidden = m != "a";
  $("kb").hidden = m != "a" || fin;
  document.body.classList.toggle("alephkb", m == "a" && !fin);
  $("keys").className = "keys" + (nm ? " hard" : "");
  $("keys").innerHTML =
    m == "a"
      ? ""
      : nm
        ? RULE_KEYS.map(
            (r) =>
              `<button class="k" data-k="${r}" title="${R[r][0]}" aria-label="${R[r][0]}"><b>${R[r][1]}</b></button>`,
          ).join("")
        : pz.tiles
            .map(
              (t) =>
                `<button class="k ${best[t.id] ?? ""}" data-k="${t.id}"><b>${R[t.r][0]}</b><span class="t">${t.t ? tx(t.t) : "whole integrand"}</span></button>`,
            )
            .join("");
  ($("cmd") as HTMLInputElement).disabled = isSolved(state, i);
  if (m == "a") suggest();
  $("msg").className = "msg " + msg.c;
  $("msg").textContent = msg.t;
  $("msg").hidden = !msg.t;
}

function renderSolution(game: Game, pz: Puzzle): void {
  $("ans").innerHTML = isSolved(game.state, game.state.pz)
    ? `<div class="ans"><div class="ah"><h3>Solution</h3><span class="abtn"><button id="share">Share</button><button class="ib rs" id="reset2" aria-label="Reset puzzle" title="Reset"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 12a9 9 0 1 0 3-6.7L3 8"/><path d="M3 3v5h5"/></svg></button></span></div><div class="orig">${tx(pz.q, 1)}</div><ol class="simple">${pz.steps
        .map((s) => {
          const t = tileOf(pz, s.id);
          return `<li><b>${R[t.r][0]}</b>${t.t ? " " + tx(t.t) : ""}: ${esc(s.why)}</li>`;
        })
        .join("")}</ol><div class="final">${tx("=" + pz.ans, 1)}</div></div>`
    : "";
}

export function render(game: Game, shake: string): void {
  const pz = P[game.state.pz];
  if (!pz) throw new Error(`No puzzle ${String(game.state.pz)}`);
  renderMenu(game);
  renderBoard(game, pz);
  renderPad(game, pz);
  renderSolution(game, pz);
  if (shake) {
    const el = document.querySelector<HTMLElement>(shake);
    if (el) {
      el.classList.remove("shake");
      // eslint-disable-next-line @typescript-eslint/no-meaningless-void-operator -- forces a reflow so the shake restarts
      void el.offsetWidth;
      el.classList.add("shake");
    }
  }
}
