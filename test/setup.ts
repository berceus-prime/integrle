import { setPuzzles } from "../src/data/puzzles";
import { PuzzlesSchema } from "../src/data/schema";

setPuzzles(PuzzlesSchema.parse(await Bun.file("public/puzzles.json").json()));
