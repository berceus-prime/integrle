import { describe, expect, test } from "bun:test";
import { closest, fold } from "../src/core/autocomplete";

describe("fold", () => {
  test("lowercases and normalises apostrophes", () => {
    expect(fold("ABC")).toBe("abc");
    expect(fold("f′/f f’/f f`/f")).toBe("f'/f f'/f f'/f");
  });
});

describe("closest", () => {
  test("is case-insensitive", () => {
    expect(closest("POW")).toBe("p");
    expect(closest("pArTs")).toBe("b");
  });

  test("the shortest matching label wins", () => {
    // "Sub" (u) and "Split" (s) both start with "s"
    expect(closest("s")).toBe("u");
    expect(closest("sp")).toBe("s");
  });

  test("ties keep R order", () => {
    // "Power" (p) and "Parts" (b) are both 5 letters; p comes first in R
    expect(closest("p")).toBe("p");
    expect(closest("pa")).toBe("b");
    // different lengths: "Rewrite" beats "Reciprocal"
    expect(closest("r")).toBe("w");
  });

  test("empty or whitespace input gives null", () => {
    expect(closest("")).toBeNull();
    expect(closest("   ")).toBeNull();
  });

  test("no match gives null", () => {
    expect(closest("zzz")).toBeNull();
    expect(closest("power rule")).toBeNull();
  });
});
