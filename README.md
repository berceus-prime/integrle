# Integrle

A Wordle-style puzzle about integration: find the moves that solve the integral.
Each puzzle can be played in Easy, Normal or Aleph mode. It is a static web app
written in TypeScript and bundled with [Bun](https://bun.sh).

## Setup

```sh
bun install
```

## Scripts

| Command             | What it does                                    |
| ------------------- | ----------------------------------------------- |
| `bun run dev`       | Start the dev server (`dev.ts`) with hot reload |
| `bun run build`     | Build the static site into `dist/`              |
| `bun run test`      | Run the unit tests                              |
| `bun run typecheck` | Type-check with `tsc`                           |
| `bun run lint`      | Lint with ESLint                                |
| `bun run format`    | Format with Prettier (`format:check` to check)  |

The build output in `dist/` is a self-contained static site (`index.html`,
hashed JS/CSS, the KaTeX fonts in `dist/fonts/`, copied from
`node_modules/katex`, and everything in `public/`) that can be served from any
static host.

## Puzzles

Puzzles live in `public/puzzles.json`, which the page fetches at startup rather
than bundling. It is validated against the zod schema in `src/data/schema.ts`
(field types, unique ids, every step has a non-bad tile, known and acyclic
dependencies, `set` keys that are segment indices); if loading or validation
fails, the page says so and the console lists each issue with its path. The
tests validate the same file.

## Saves

Progress (current puzzle, mode, and every puzzle's moves in every mode) is kept
in the browser's `localStorage` under the key `integrle`.
