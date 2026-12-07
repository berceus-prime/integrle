import { describe, expect, test } from "bun:test";
import { buildShareText, plainTex } from "../src/core/share";
import { P } from "../src/data/puzzles";

describe("plainTex", () => {
  test("explicit conversions", () => {
    expect(plainTex("\\tfrac1x")).toBe("1/x");
    expect(plainTex("\\frac{x^4}{4}")).toBe("(x^4)/4");
    expect(plainTex("\\sqrt[3]{x}")).toBe("∛(x)");
    expect(plainTex("\\mathrm{arctg}")).toBe("arctg");
  });
});

// records the current behaviour of the share text for every puzzle
P.forEach((pz, i) => {
  test(`share text snapshot: ${String(i + 1)} ${pz.name}`, () => {
    expect(plainTex(pz.q)).toMatchSnapshot();
    expect(plainTex(pz.ans)).toMatchSnapshot();
    expect(buildShareText(i, pz)).toMatchSnapshot();
  });
});
