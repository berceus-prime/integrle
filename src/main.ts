import { z } from "zod";
import {
  press,
  resetPuzzle,
  undo,
  type ActionResult,
  type Game,
} from "./core/game";
import { getBrowserStorage, loadState, saveState } from "./core/storage";
import { P, loadPuzzles, setPuzzles } from "./data/puzzles";
import { $ } from "./ui/dom";
import { setupKeyboard } from "./ui/keyboard";
import { setupMenu } from "./ui/menu";
import { render } from "./ui/render";
import { share } from "./ui/share";

function start(): void {
  const store = getBrowserStorage();
  let game: Game = { state: loadState(store), msg: { t: "", c: "" } };

  const getGame = () => game;
  function commit(result: ActionResult): void {
    game = result.game;
    saveState(store, game.state);
    render(game, result.shake);
  }

  setupKeyboard({ getGame, commit });
  setupMenu({ getGame, commit });

  $("keys").onclick = (e) => {
    const b =
      e.target instanceof Element
        ? e.target.closest<HTMLElement>("[data-k]")
        : null;
    if (b) commit(press(game, b.dataset.k ?? ""));
  };
  $("del").onclick = () => {
    commit(undo(game));
  };
  $("ans").onclick = (e) => {
    const t = e.target instanceof Element ? e.target : null;
    if (t?.closest("#share")) {
      const pz = P[game.state.pz];
      if (pz) share(game.state.pz, pz);
    } else if (t?.closest("#reset2")) commit(resetPuzzle(game));
  };
  $("reset").onclick = () => {
    commit(resetPuzzle(game));
  };
  document.addEventListener("keydown", (e) => {
    if (
      (e.target instanceof Element && e.target.closest("input,textarea")) ||
      $("side").classList.contains("on")
    )
      return;
    if (e.key == "Backspace") {
      e.preventDefault();
      commit(undo(game));
    }
  });

  render(game, "");
}

try {
  setPuzzles(await loadPuzzles());
} catch (e) {
  console.error(e instanceof z.ZodError ? z.prettifyError(e) : e);
  $("main").textContent = "Couldn't load puzzles.";
}
// state loading checks puzzle indices against P, so it must wait for the data
if (P.length) start();
