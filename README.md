# Integrle

A Wordle-style puzzle about integration: find the moves that solve the integral.
Each puzzle can be played in Easy, Normal or Aleph mode. It is a static web app
written in TypeScript and bundled with [Bun](https://bun.sh).

## Setup

```sh
bun install
```

## Scripts

| Command             | What it does                                   |
| ------------------- | ---------------------------------------------- |
| `bun run dev`       | Start the dev server with hot reload           |
| `bun run build`     | Build the static site into `dist/`             |
| `bun run test`      | Run the unit tests                             |
| `bun run typecheck` | Type-check with `tsc`                          |
| `bun run lint`      | Lint with ESLint                               |
| `bun run format`    | Format with Prettier (`format:check` to check) |

The build output in `dist/` is a self-contained static site (`index.html`,
hashed JS/CSS, and the KaTeX fonts in `dist/fonts/`, copied from
`node_modules/katex`) that can be served from any static host.

## Saves

Progress (current puzzle, mode, and every puzzle's moves in every mode) is kept
in the browser's `localStorage` under the key `integrle`.
