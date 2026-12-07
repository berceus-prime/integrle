import type { Puzzle } from "../types";

export const P: Puzzle[] = [
  {
    name: "Warm-up",
    src: "slide 9",
    q: "\\int\\left(x^3-\\frac{1}{x}\\right)dx",
    segs: ["\\int\\left(x^3-\\frac{1}{x}\\right)dx", ""],
    ans: "\\frac{x^4}{4}-\\ln|x|+C",
    tiles: [
      {
        id: "s",
        r: "s",
        t: "",
      },
      {
        id: "p",
        r: "p",
        t: "x^3",
      },
      {
        id: "i",
        r: "i",
        t: "\\tfrac1x",
      },
      {
        id: "pi",
        r: "p",
        t: "x^{-1}",
        bad: "The power rule breaks at n = −1 (you would divide by zero). That is exactly what the 1/x rule is for.",
      },
      {
        id: "u",
        r: "u",
        t: "u=x^3",
      },
      {
        id: "c",
        r: "c",
        t: "x^3",
        bad: "There is no constant factor in front of x³ to pull out.",
      },
    ],
    steps: [
      {
        id: "s",
        d: [],
        set: {
          "0": "\\int x^3\\,dx",
          "1": "-\\int\\frac{1}{x}\\,dx",
        },
        why: "Split first: each term can now be integrated on its own.",
      },
      {
        id: "p",
        d: ["s"],
        set: {
          "0": "\\frac{x^4}{4}",
        },
        why: "Raise the power by one and divide by the new power.",
      },
      {
        id: "i",
        d: ["s"],
        set: {
          "1": "-\\ln|x|",
        },
        why: "∫ 1/x dx = ln|x|, the one power the power rule can’t handle.",
      },
    ],
  },
  {
    name: "Mixed bag",
    src: "slides 14–16",
    q: "\\int\\left(6x^2+\\frac{4}{x}-5\\right)dx",
    segs: ["\\int\\left(6x^2+\\frac{4}{x}-5\\right)dx", "", ""],
    ans: "2x^3+4\\ln|x|-5x+C",
    tiles: [
      {
        id: "s",
        r: "s",
        t: "",
      },
      {
        id: "c1",
        r: "c",
        t: "6x^2",
      },
      {
        id: "p",
        r: "p",
        t: "x^2",
      },
      {
        id: "c2",
        r: "c",
        t: "\\tfrac4x",
      },
      {
        id: "i",
        r: "i",
        t: "\\tfrac1x",
      },
      {
        id: "k",
        r: "k",
        t: "5",
      },
      {
        id: "pi",
        r: "p",
        t: "x^{-1}",
        bad: "The power rule fails at n = −1. Use the 1/x rule instead.",
      },
      {
        id: "u",
        r: "u",
        t: "u=6x^2",
      },
    ],
    steps: [
      {
        id: "s",
        d: [],
        set: {
          "0": "\\int 6x^2\\,dx",
          "1": "+\\int\\frac{4}{x}\\,dx",
          "2": "-\\int 5\\,dx",
        },
        why: "Split the sum into three separate integrals.",
      },
      {
        id: "c1",
        d: ["s"],
        set: {
          "0": "6\\int x^2\\,dx",
        },
        why: "Pull the 6 outside the integral.",
      },
      {
        id: "p",
        d: ["c1"],
        set: {
          "0": "2x^3",
        },
        why: "6 · x³/3 = 2x³.",
      },
      {
        id: "c2",
        d: ["s"],
        set: {
          "1": "+4\\int\\frac{1}{x}\\,dx",
        },
        why: "Pull the 4 outside the integral.",
      },
      {
        id: "i",
        d: ["c2"],
        set: {
          "1": "+4\\ln|x|",
        },
        why: "∫ 1/x dx = ln|x|.",
      },
      {
        id: "k",
        d: ["s"],
        set: {
          "2": "-5x",
        },
        why: "The integral of a constant k is kx.",
      },
    ],
  },
  {
    name: "Roots and powers",
    src: "slides 9, 16",
    q: "\\int\\left(4\\sqrt{x}-\\frac{3}{x^2}\\right)dx",
    segs: ["\\int\\left(4\\sqrt{x}-\\frac{3}{x^2}\\right)dx", ""],
    ans: "\\frac{8}{3}x^{3/2}+\\frac{3}{x}+C",
    tiles: [
      {
        id: "s",
        r: "s",
        t: "",
      },
      {
        id: "c1",
        r: "c",
        t: "4\\sqrt x",
      },
      {
        id: "p1",
        r: "p",
        t: "x^{1/2}",
      },
      {
        id: "c2",
        r: "c",
        t: "\\tfrac{3}{x^2}",
      },
      {
        id: "p2",
        r: "p",
        t: "x^{-2}",
      },
      {
        id: "i",
        r: "i",
        t: "\\tfrac{1}{x^2}",
        bad: "The 1/x rule only covers x⁻¹. Write 1/x² as x⁻² and use the power rule.",
      },
      {
        id: "l",
        r: "l",
        t: "\\sqrt x",
      },
    ],
    steps: [
      {
        id: "s",
        d: [],
        set: {
          "0": "\\int 4x^{1/2}\\,dx",
          "1": "-\\int 3x^{-2}\\,dx",
        },
        why: "Split, and write roots and fractions as powers.",
      },
      {
        id: "c1",
        d: ["s"],
        set: {
          "0": "4\\int x^{1/2}\\,dx",
        },
        why: "Pull the 4 out.",
      },
      {
        id: "p1",
        d: ["c1"],
        set: {
          "0": "\\frac{8}{3}x^{3/2}",
        },
        why: "4 · x^(3/2) ÷ (3/2) = (8/3)x^(3/2).",
      },
      {
        id: "c2",
        d: ["s"],
        set: {
          "1": "-3\\int x^{-2}\\,dx",
        },
        why: "Pull the 3 out.",
      },
      {
        id: "p2",
        d: ["c2"],
        set: {
          "1": "+\\frac{3}{x}",
        },
        why: "−3 · x⁻¹ ÷ (−1) = +3/x. Watch the sign flip.",
      },
    ],
  },
  {
    name: "Inside out",
    src: "slide 25",
    q: "\\int\\left((3x+1)^5+\\frac{1}{2x-7}\\right)dx",
    segs: ["\\int\\left((3x+1)^5+\\frac{1}{2x-7}\\right)dx", ""],
    ans: "\\frac{(3x+1)^6}{18}+\\frac12\\ln|2x-7|+C",
    tiles: [
      {
        id: "s",
        r: "s",
        t: "",
      },
      {
        id: "l1",
        r: "l",
        t: "(3x+1)^5",
      },
      {
        id: "p",
        r: "p",
        t: "t^5",
      },
      {
        id: "l2",
        r: "l",
        t: "\\tfrac{1}{2x-7}",
      },
      {
        id: "i",
        r: "i",
        t: "\\tfrac1t",
      },
      {
        id: "u",
        r: "u",
        t: "u=3x+1",
      },
      {
        id: "pp",
        r: "p",
        t: "(3x+1)^5",
      },
    ],
    steps: [
      {
        id: "s",
        d: [],
        set: {
          "0": "\\int(3x+1)^5\\,dx",
          "1": "+\\int\\frac{dx}{2x-7}",
        },
        why: "Split into two integrals.",
      },
      {
        id: "l1",
        d: ["s"],
        set: {
          "0": "\\frac13\\Big[\\int t^5\\,dt\\Big]_{t=3x+1}",
        },
        why: "Linear inner function: integrate the outside, then divide by a = 3.",
      },
      {
        id: "p",
        d: ["l1"],
        set: {
          "0": "\\frac{(3x+1)^6}{18}",
        },
        why: "(1/3) · t⁶/6 with t = 3x + 1.",
      },
      {
        id: "l2",
        d: ["s"],
        set: {
          "1": "+\\frac12\\Big[\\int\\frac{dt}{t}\\Big]_{t=2x-7}",
        },
        why: "Inner function 2x − 7 is linear: divide by a = 2.",
      },
      {
        id: "i",
        d: ["l2"],
        set: {
          "1": "+\\frac12\\ln|2x-7|",
        },
        why: "∫ 1/t dt = ln|t|.",
      },
    ],
  },
  {
    name: "Spot the f′/f",
    src: "slide 28",
    q: "\\int\\frac{6x^2}{x^3+2}\\,dx",
    segs: ["\\int\\frac{6x^2}{x^3+2}\\,dx"],
    ans: "2\\ln|x^3+2|+C",
    tiles: [
      {
        id: "c",
        r: "c",
        t: "\\tfrac{6x^2}{x^3+2}",
      },
      {
        id: "f",
        r: "f",
        t: "\\tfrac{3x^2}{x^3+2}",
      },
      {
        id: "u",
        r: "u",
        t: "u=x^3+2",
      },
      {
        id: "b",
        r: "b",
        t: "u=6x^2",
      },
      {
        id: "i",
        r: "i",
        t: "\\tfrac{1}{x^3+2}",
        bad: "The 1/x rule needs a plain x in the denominator. x³ + 2 needs f′/f.",
      },
      {
        id: "l",
        r: "l",
        t: "x^3+2",
        bad: "x³ + 2 isn’t linear (ax + b), so the shortcut doesn’t apply.",
      },
    ],
    steps: [
      {
        id: "c",
        d: [],
        set: {
          "0": "2\\int\\frac{3x^2}{x^3+2}\\,dx",
        },
        why: "Write 6x² = 2 · 3x² and pull the 2 out, so the top is exactly the derivative of the bottom.",
      },
      {
        id: "f",
        d: ["c"],
        set: {
          "0": "2\\ln|x^3+2|",
        },
        why: "∫ f′/f dx = ln|f| with f = x³ + 2.",
      },
    ],
  },
  {
    name: "By parts",
    src: "slide 22",
    q: "\\int x\\ln x\\,dx",
    segs: ["\\int x\\ln x\\,dx", ""],
    ans: "\\frac{x^2}{2}\\ln x-\\frac{x^2}{4}+C",
    tiles: [
      {
        id: "b1",
        r: "b",
        t: "u=\\ln x,\\ dv=x\\,dx",
      },
      {
        id: "c",
        r: "c",
        t: "\\tfrac{x}{2}",
      },
      {
        id: "p",
        r: "p",
        t: "x",
      },
      {
        id: "b2",
        r: "b",
        t: "u=x,\\ dv=\\ln x\\,dx",
      },
      {
        id: "s2",
        r: "u",
        t: "u=\\ln x",
      },
      {
        id: "i",
        r: "i",
        t: "\\ln x",
        bad: "ln x is what the 1/x rule produces, not something it integrates.",
      },
    ],
    steps: [
      {
        id: "b1",
        d: [],
        set: {
          "0": "\\frac{x^2}{2}\\ln x",
          "1": "-\\int\\frac{x}{2}\\,dx",
        },
        why: "u = ln x simplifies when differentiated; dv = x dx is easy to integrate.",
      },
      {
        id: "c",
        d: ["b1"],
        set: {
          "1": "-\\frac12\\int x\\,dx",
        },
        why: "Pull the ½ out.",
      },
      {
        id: "p",
        d: ["c"],
        set: {
          "1": "-\\frac{x^2}{4}",
        },
        why: "½ · x²/2 = x²/4.",
      },
    ],
  },
  {
    name: "Exponential",
    src: "slides 8, 11, 14",
    q: "\\int\\left(2^x+\\frac{1}{\\sin^2x}\\right)dx",
    segs: ["\\int\\left(2^x+\\frac{1}{\\sin^2x}\\right)dx", ""],
    ans: "\\frac{2^x}{\\ln 2}-\\mathrm{ctg}\\,x+C",
    tiles: [
      {
        id: "s",
        r: "s",
        t: "",
      },
      {
        id: "e",
        r: "e",
        t: "2^x",
      },
      {
        id: "t",
        r: "t",
        t: "\\tfrac{1}{\\sin^2x}",
      },
      {
        id: "p",
        r: "p",
        t: "2^x",
        bad: "The power rule is for xⁿ, a variable base. In 2ˣ the variable is in the exponent.",
      },
      {
        id: "u",
        r: "u",
        t: "u=\\sin x",
      },
    ],
    steps: [
      {
        id: "s",
        d: [],
        set: {
          "0": "\\int 2^x\\,dx",
          "1": "+\\int\\frac{dx}{\\sin^2x}",
        },
        why: "Split into two table integrals.",
      },
      {
        id: "e",
        d: ["s"],
        set: {
          "0": "\\frac{2^x}{\\ln 2}",
        },
        why: "∫ aˣ dx = aˣ / ln a.",
      },
      {
        id: "t",
        d: ["s"],
        set: {
          "1": "-\\mathrm{ctg}\\,x",
        },
        why: "(ctg x)′ = −1/sin² x, so the integral is −ctg x.",
      },
    ],
  },
  {
    name: "Table work",
    src: "slides 11–15",
    q: "\\int\\left(3\\sin x+\\frac{2}{\\cos^2x}-\\frac{1}{\\sqrt{1-x^2}}\\right)dx",
    segs: [
      "\\int\\left(3\\sin x+\\frac{2}{\\cos^2x}-\\frac{1}{\\sqrt{1-x^2}}\\right)dx",
      "",
      "",
    ],
    ans: "-3\\cos x+2\\,\\mathrm{tg}\\,x-\\arcsin x+C",
    tiles: [
      {
        id: "s",
        r: "s",
        t: "",
      },
      {
        id: "c1",
        r: "c",
        t: "3\\sin x",
      },
      {
        id: "t1",
        r: "t",
        t: "\\sin x",
      },
      {
        id: "c2",
        r: "c",
        t: "\\tfrac{2}{\\cos^2x}",
      },
      {
        id: "t2",
        r: "t",
        t: "\\tfrac{1}{\\cos^2x}",
      },
      {
        id: "a",
        r: "a",
        t: "\\tfrac{1}{\\sqrt{1-x^2}}",
      },
      {
        id: "p",
        r: "p",
        t: "(1-x^2)^{-1/2}",
        bad: "The inner function 1 − x² isn’t linear, so the power rule can’t reach it. It’s a table integral: arcsin x.",
      },
      {
        id: "u",
        r: "u",
        t: "u=\\cos x",
      },
    ],
    steps: [
      {
        id: "s",
        d: [],
        set: {
          "0": "\\int3\\sin x\\,dx",
          "1": "+\\int\\frac{2}{\\cos^2x}dx",
          "2": "-\\int\\frac{dx}{\\sqrt{1-x^2}}",
        },
        why: "Split into three integrals.",
      },
      {
        id: "c1",
        d: ["s"],
        set: {
          "0": "3\\int\\sin x\\,dx",
        },
        why: "Pull the 3 out.",
      },
      {
        id: "t1",
        d: ["c1"],
        set: {
          "0": "-3\\cos x",
        },
        why: "∫ sin x dx = −cos x.",
      },
      {
        id: "c2",
        d: ["s"],
        set: {
          "1": "+2\\int\\frac{dx}{\\cos^2x}",
        },
        why: "Pull the 2 out.",
      },
      {
        id: "t2",
        d: ["c2"],
        set: {
          "1": "+2\\,\\mathrm{tg}\\,x",
        },
        why: "(tg x)′ = 1/cos² x.",
      },
      {
        id: "a",
        d: ["s"],
        set: {
          "2": "-\\arcsin x",
        },
        why: "(arcsin x)′ = 1/√(1 − x²).",
      },
    ],
  },
  {
    name: "Simplify first",
    src: "slide 16",
    q: "\\int\\frac{2x^2-\\sqrt[3]{x}-3x}{x}\\,dx",
    segs: ["\\int\\frac{2x^2-\\sqrt[3]{x}-3x}{x}\\,dx", "", ""],
    ans: "x^2-3\\sqrt[3]{x}-3x+C",
    tiles: [
      {
        id: "w",
        r: "w",
        t: "",
      },
      {
        id: "s",
        r: "s",
        t: "",
      },
      {
        id: "c1",
        r: "c",
        t: "2x",
      },
      {
        id: "p1",
        r: "p",
        t: "x",
      },
      {
        id: "p2",
        r: "p",
        t: "x^{-2/3}",
      },
      {
        id: "k",
        r: "k",
        t: "3",
      },
      {
        id: "f",
        r: "f",
        t: "\\tfrac{\\cdots}{x}",
      },
      {
        id: "b",
        r: "b",
        t: "u=\\tfrac1x",
      },
    ],
    steps: [
      {
        id: "w",
        d: [],
        set: {
          "0": "\\int\\left(2x-x^{-2/3}-3\\right)dx",
        },
        why: "Divide each term by x: 2x²/x = 2x, ∛x/x = x^(−2/3), 3x/x = 3.",
      },
      {
        id: "s",
        d: ["w"],
        set: {
          "0": "\\int2x\\,dx",
          "1": "-\\int x^{-2/3}\\,dx",
          "2": "-\\int3\\,dx",
        },
        why: "Now the sum splits cleanly.",
      },
      {
        id: "c1",
        d: ["s"],
        set: {
          "0": "2\\int x\\,dx",
        },
        why: "Pull the 2 out.",
      },
      {
        id: "p1",
        d: ["c1"],
        set: {
          "0": "x^2",
        },
        why: "2 · x²/2 = x².",
      },
      {
        id: "p2",
        d: ["s"],
        set: {
          "1": "-3\\sqrt[3]{x}",
        },
        why: "x^(1/3) ÷ (1/3) = 3∛x.",
      },
      {
        id: "k",
        d: ["s"],
        set: {
          "2": "-3x",
        },
        why: "∫ 3 dx = 3x.",
      },
    ],
  },
  {
    name: "Divide it out",
    src: "slide 17",
    q: "\\int\\frac{x^3+x+1}{1+x^2}\\,dx",
    segs: ["\\int\\frac{x^3+x+1}{1+x^2}\\,dx", ""],
    ans: "\\frac{x^2}{2}+\\mathrm{arctg}\\,x+C",
    tiles: [
      {
        id: "w",
        r: "w",
        t: "",
      },
      {
        id: "s",
        r: "s",
        t: "",
      },
      {
        id: "p",
        r: "p",
        t: "x",
      },
      {
        id: "a",
        r: "a",
        t: "\\tfrac{1}{1+x^2}",
      },
      {
        id: "f",
        r: "f",
        t: "\\tfrac{x^3+x+1}{1+x^2}",
      },
      {
        id: "l",
        r: "l",
        t: "1+x^2",
        bad: "1 + x² isn’t linear (ax + b).",
      },
    ],
    steps: [
      {
        id: "w",
        d: [],
        set: {
          "0": "\\int\\left(x+\\frac{1}{1+x^2}\\right)dx",
        },
        why: "x³ + x = x(1 + x²), so the fraction becomes x + 1/(1 + x²).",
      },
      {
        id: "s",
        d: ["w"],
        set: {
          "0": "\\int x\\,dx",
          "1": "+\\int\\frac{dx}{1+x^2}",
        },
        why: "Split into two integrals.",
      },
      {
        id: "p",
        d: ["s"],
        set: {
          "0": "\\frac{x^2}{2}",
        },
        why: "Power rule with n = 1.",
      },
      {
        id: "a",
        d: ["s"],
        set: {
          "1": "+\\mathrm{arctg}\\,x",
        },
        why: "(arctg x)′ = 1/(1 + x²).",
      },
    ],
  },
  {
    name: "Parts, two kinds",
    src: "slides 19–23",
    q: "\\int\\left(xe^x+\\ln x\\right)dx",
    segs: ["\\int\\left(xe^x+\\ln x\\right)dx", ""],
    ans: "xe^x-e^x+x\\ln x-x+C",
    tiles: [
      {
        id: "s",
        r: "s",
        t: "",
      },
      {
        id: "b1",
        r: "b",
        t: "u=x,\\ dv=e^x dx",
      },
      {
        id: "e",
        r: "e",
        t: "e^x",
      },
      {
        id: "b2",
        r: "b",
        t: "u=\\ln x,\\ dv=1\\,dx",
      },
      {
        id: "k",
        r: "k",
        t: "1",
      },
      {
        id: "b3",
        r: "b",
        t: "u=e^x,\\ dv=x\\,dx",
      },
      {
        id: "i",
        r: "i",
        t: "\\ln x",
        bad: "ln x is what the 1/x rule produces, not something it integrates.",
      },
    ],
    steps: [
      {
        id: "s",
        d: [],
        set: {
          "0": "\\int xe^x\\,dx",
          "1": "+\\int\\ln x\\,dx",
        },
        why: "Split into two integrals.",
      },
      {
        id: "b1",
        d: ["s"],
        set: {
          "0": "xe^x-\\int e^x\\,dx",
        },
        why: "Polynomial × exponential: let u = x so it disappears when differentiated.",
      },
      {
        id: "e",
        d: ["b1"],
        set: {
          "0": "xe^x-e^x",
        },
        why: "∫ eˣ dx = eˣ.",
      },
      {
        id: "b2",
        d: ["s"],
        set: {
          "1": "+x\\ln x-\\int1\\,dx",
        },
        why: "Write ln x as 1 · ln x: u = ln x, dv = 1 dx.",
      },
      {
        id: "k",
        d: ["b2"],
        set: {
          "1": "+x\\ln x-x",
        },
        why: "∫ 1 dx = x.",
      },
    ],
  },
  {
    name: "Shortcut forms",
    src: "slides 27–28",
    q: "\\int\\left(\\frac{\\ln^2x}{x}+\\frac{x}{1+x^2}\\right)dx",
    segs: ["\\int\\left(\\frac{\\ln^2x}{x}+\\frac{x}{1+x^2}\\right)dx", ""],
    ans: "\\frac{\\ln^3x}{3}+\\frac12\\ln(1+x^2)+C",
    tiles: [
      {
        id: "s",
        r: "s",
        t: "",
      },
      {
        id: "h",
        r: "h",
        t: "\\ln^2x\\cdot\\tfrac1x",
      },
      {
        id: "c",
        r: "c",
        t: "\\tfrac{x}{1+x^2}",
      },
      {
        id: "f",
        r: "f",
        t: "\\tfrac{2x}{1+x^2}",
      },
      {
        id: "u",
        r: "u",
        t: "u=\\ln x",
      },
      {
        id: "a",
        r: "a",
        t: "\\tfrac{x}{1+x^2}",
        bad: "There’s an x on top, so this isn’t the arctg table integral.",
      },
    ],
    steps: [
      {
        id: "s",
        d: [],
        set: {
          "0": "\\int\\ln^2x\\cdot\\frac1x\\,dx",
          "1": "+\\int\\frac{x}{1+x^2}dx",
        },
        why: "Split into two integrals.",
      },
      {
        id: "h",
        d: ["s"],
        set: {
          "0": "\\frac{\\ln^3x}{3}",
        },
        why: "f = ln x and f′ = 1/x, so ∫ f² f′ dx = f³/3.",
      },
      {
        id: "c",
        d: ["s"],
        set: {
          "1": "+\\frac12\\int\\frac{2x}{1+x^2}dx",
        },
        why: "Multiply and divide by 2 so the top is exactly (1 + x²)′.",
      },
      {
        id: "f",
        d: ["c"],
        set: {
          "1": "+\\frac12\\ln(1+x^2)",
        },
        why: "∫ f′/f dx = ln|f|, and 1 + x² is always positive.",
      },
    ],
  },
  {
    name: "Linear arc",
    src: "slide 26",
    q: "\\int\\frac{1}{9+25x^2}\\,dx",
    segs: ["\\int\\frac{1}{9+25x^2}\\,dx"],
    ans: "\\frac{1}{15}\\,\\mathrm{arctg}\\,\\frac{5x}{3}+C",
    tiles: [
      {
        id: "w",
        r: "w",
        t: "",
      },
      {
        id: "c",
        r: "c",
        t: "\\tfrac19",
      },
      {
        id: "l",
        r: "l",
        t: "\\tfrac53x",
      },
      {
        id: "a",
        r: "a",
        t: "\\tfrac{1}{1+t^2}",
      },
      {
        id: "f",
        r: "f",
        t: "\\tfrac{1}{9+25x^2}",
      },
      {
        id: "u",
        r: "u",
        t: "u=9+25x^2",
      },
    ],
    steps: [
      {
        id: "w",
        d: [],
        set: {
          "0": "\\int\\frac19\\cdot\\frac{1}{1+\\left(\\frac53x\\right)^2}dx",
        },
        why: "Factor 9 out of the denominator: 9 + 25x² = 9(1 + (5x/3)²).",
      },
      {
        id: "c",
        d: ["w"],
        set: {
          "0": "\\frac19\\int\\frac{dx}{1+\\left(\\frac53x\\right)^2}",
        },
        why: "Pull the 1/9 out.",
      },
      {
        id: "l",
        d: ["c"],
        set: {
          "0": "\\frac19\\cdot\\frac35\\Big[\\int\\frac{dt}{1+t^2}\\Big]_{t=\\frac53x}",
        },
        why: "Linear inner 5x/3: divide by a = 5/3.",
      },
      {
        id: "a",
        d: ["l"],
        set: {
          "0": "\\frac{1}{15}\\,\\mathrm{arctg}\\,\\frac{5x}{3}",
        },
        why: "(1/9) · (3/5) = 1/15, and ∫ 1/(1 + t²) dt = arctg t.",
      },
    ],
  },
  {
    name: "Tangent trap",
    src: "challenge · slides 11, 27",
    q: "\\int\\left(\\mathrm{tg}^2x+\\frac{\\cos x}{\\sin^3x}\\right)dx",
    segs: [
      "\\int\\left(\\mathrm{tg}^2x+\\frac{\\cos x}{\\sin^3x}\\right)dx",
      "",
      "",
    ],
    ans: "\\mathrm{tg}\\,x-x-\\frac{1}{2\\sin^2x}+C",
    tiles: [
      {
        id: "s",
        r: "s",
        t: "",
      },
      {
        id: "w",
        r: "w",
        t: "\\mathrm{tg}^2x",
      },
      {
        id: "s2",
        r: "s",
        t: "\\tfrac{1}{\\cos^2x}-1",
      },
      {
        id: "t",
        r: "t",
        t: "\\tfrac{1}{\\cos^2x}",
      },
      {
        id: "k",
        r: "k",
        t: "1",
      },
      {
        id: "h",
        r: "h",
        t: "\\sin^{-3}x\\cdot\\cos x",
      },
      {
        id: "p",
        r: "p",
        t: "\\mathrm{tg}^2x",
        bad: "The power rule is for xⁿ. (tg x)² would need its derivative 1/cos² x beside it, and it isn’t there.",
      },
      {
        id: "u",
        r: "u",
        t: "u=\\sin x",
      },
    ],
    steps: [
      {
        id: "s",
        d: [],
        set: {
          "0": "\\int\\mathrm{tg}^2x\\,dx",
          "2": "+\\int\\frac{\\cos x}{\\sin^3x}dx",
        },
        why: "Split into two integrals.",
      },
      {
        id: "w",
        d: ["s"],
        set: {
          "0": "\\int\\left(\\frac{1}{\\cos^2x}-1\\right)dx",
        },
        why: "tg² x = sin² x / cos² x = (1 − cos² x)/cos² x = 1/cos² x − 1.",
      },
      {
        id: "s2",
        d: ["w"],
        set: {
          "0": "\\int\\frac{dx}{\\cos^2x}",
          "1": "-\\int1\\,dx",
        },
        why: "Split the rewritten integrand.",
      },
      {
        id: "t",
        d: ["s2"],
        set: {
          "0": "\\mathrm{tg}\\,x",
        },
        why: "(tg x)′ = 1/cos² x.",
      },
      {
        id: "k",
        d: ["s2"],
        set: {
          "1": "-x",
        },
        why: "∫ 1 dx = x.",
      },
      {
        id: "h",
        d: ["s"],
        set: {
          "2": "-\\frac{1}{2\\sin^2x}",
        },
        why: "Read it as (sin x)⁻³ · cos x: f = sin x, f′ = cos x, α = −3, so the result is f⁻²/(−2).",
      },
    ],
  },
  {
    name: "Root trap",
    src: "challenge · slides 19, 25",
    q: "\\int\\frac{x}{\\sqrt{x+1}}\\,dx",
    segs: ["\\int\\frac{x}{\\sqrt{x+1}}\\,dx", ""],
    ans: "2x\\sqrt{x+1}-\\frac43(x+1)^{3/2}+C",
    tiles: [
      {
        id: "b",
        r: "b",
        t: "u=x,\\ dv=\\tfrac{dx}{\\sqrt{x+1}}",
      },
      {
        id: "c",
        r: "c",
        t: "2\\sqrt{x+1}",
      },
      {
        id: "l",
        r: "l",
        t: "(x+1)^{1/2}",
      },
      {
        id: "p",
        r: "p",
        t: "t^{1/2}",
      },
      {
        id: "w",
        r: "w",
        t: "",
      },
      {
        id: "u",
        r: "u",
        t: "u=x+1",
      },
      {
        id: "b2",
        r: "b",
        t: "u=\\tfrac{1}{\\sqrt{x+1}},\\ dv=x\\,dx",
      },
      {
        id: "f",
        r: "f",
        t: "\\tfrac{x}{\\sqrt{x+1}}",
        bad: "The top isn’t the derivative of the bottom, so f′/f doesn’t apply.",
      },
    ],
    steps: [
      {
        id: "b",
        d: [],
        set: {
          "0": "2x\\sqrt{x+1}",
          "1": "-\\int2\\sqrt{x+1}\\,dx",
        },
        why: "u = x disappears when differentiated, and dv = (x + 1)^(−1/2) dx integrates to v = 2√(x + 1) by linear inner.",
      },
      {
        id: "c",
        d: ["b"],
        set: {
          "1": "-2\\int(x+1)^{1/2}dx",
        },
        why: "Pull the 2 out.",
      },
      {
        id: "l",
        d: ["c"],
        set: {
          "1": "-2\\Big[\\int t^{1/2}\\,dt\\Big]_{t=x+1}",
        },
        why: "Inner function x + 1 is linear with a = 1.",
      },
      {
        id: "p",
        d: ["l"],
        set: {
          "1": "-\\frac43(x+1)^{3/2}",
        },
        why: "2 · t^(3/2) ÷ (3/2) = (4/3)t^(3/2). This equals (2/3)√(x+1)(x − 2) if you simplify.",
      },
    ],
  },
  {
    name: "Arctg by parts",
    src: "challenge · slides 12, 17, 19",
    q: "\\int x\\,\\mathrm{arctg}\\,x\\,dx",
    segs: ["\\int x\\,\\mathrm{arctg}\\,x\\,dx", "", ""],
    ans: "\\frac{x^2+1}{2}\\,\\mathrm{arctg}\\,x-\\frac{x}{2}+C",
    tiles: [
      {
        id: "b",
        r: "b",
        t: "u=\\mathrm{arctg}\\,x,\\ dv=x\\,dx",
      },
      {
        id: "c",
        r: "c",
        t: "\\tfrac{x^2}{2(1+x^2)}",
      },
      {
        id: "w",
        r: "w",
        t: "\\tfrac{x^2}{1+x^2}",
      },
      {
        id: "s",
        r: "s",
        t: "1-\\tfrac{1}{1+x^2}",
      },
      {
        id: "k",
        r: "k",
        t: "1",
      },
      {
        id: "a",
        r: "a",
        t: "\\tfrac{1}{1+x^2}",
      },
      {
        id: "b2",
        r: "b",
        t: "u=x,\\ dv=\\mathrm{arctg}\\,x\\,dx",
      },
      {
        id: "f",
        r: "f",
        t: "\\tfrac{x^2}{1+x^2}",
      },
      {
        id: "a2",
        r: "a",
        t: "\\tfrac{x^2}{1+x^2}",
        bad: "That isn’t the table form 1/(1 + x²). Rewrite first.",
      },
    ],
    steps: [
      {
        id: "b",
        d: [],
        set: {
          "0": "\\frac{x^2}{2}\\,\\mathrm{arctg}\\,x",
          "1": "-\\int\\frac{x^2}{2(1+x^2)}dx",
        },
        why: "arctg x has no table integral but a simple derivative, 1/(1 + x²), so it must be u.",
      },
      {
        id: "c",
        d: ["b"],
        set: {
          "1": "-\\frac12\\int\\frac{x^2}{1+x^2}dx",
        },
        why: "Pull the ½ out.",
      },
      {
        id: "w",
        d: ["c"],
        set: {
          "1": "-\\frac12\\int\\left(1-\\frac{1}{1+x^2}\\right)dx",
        },
        why: "x²/(1 + x²) = (1 + x² − 1)/(1 + x²) = 1 − 1/(1 + x²).",
      },
      {
        id: "s",
        d: ["w"],
        set: {
          "1": "-\\frac12\\int1\\,dx",
          "2": "+\\frac12\\int\\frac{dx}{1+x^2}",
        },
        why: "Split into two integrals.",
      },
      {
        id: "k",
        d: ["s"],
        set: {
          "1": "-\\frac{x}{2}",
        },
        why: "∫ 1 dx = x.",
      },
      {
        id: "a",
        d: ["s"],
        set: {
          "2": "+\\frac12\\,\\mathrm{arctg}\\,x",
        },
        why: "∫ 1/(1 + x²) dx = arctg x. Combined with the first term: (x² + 1)/2 · arctg x.",
      },
    ],
  },
  {
    name: "Exponential fraction",
    src: "challenge · slides 17, 28",
    q: "\\int\\frac{e^{2x}}{e^x+1}\\,dx",
    segs: ["\\int\\frac{e^{2x}}{e^x+1}\\,dx", ""],
    ans: "e^x-\\ln\\left(e^x+1\\right)+C",
    tiles: [
      {
        id: "w",
        r: "w",
        t: "",
      },
      {
        id: "s",
        r: "s",
        t: "e^x-\\tfrac{e^x}{e^x+1}",
      },
      {
        id: "e",
        r: "e",
        t: "e^x",
      },
      {
        id: "f",
        r: "f",
        t: "\\tfrac{e^x}{e^x+1}",
      },
      {
        id: "u",
        r: "u",
        t: "u=e^x",
      },
      {
        id: "f2",
        r: "f",
        t: "\\tfrac{e^{2x}}{e^x+1}",
      },
      {
        id: "e2",
        r: "e",
        t: "\\tfrac{e^{2x}}{e^x+1}",
        bad: "The table gives ∫ eˣ dx, not quotients. Rewrite first.",
      },
      {
        id: "b",
        r: "b",
        t: "u=e^x,\\ dv=\\tfrac{e^x}{e^x+1}dx",
      },
    ],
    steps: [
      {
        id: "w",
        d: [],
        set: {
          "0": "\\int\\left(e^x-\\frac{e^x}{e^x+1}\\right)dx",
        },
        why: "e^{2x} = eˣ(eˣ + 1) − eˣ, so the fraction equals eˣ − eˣ/(eˣ + 1).",
      },
      {
        id: "s",
        d: ["w"],
        set: {
          "0": "\\int e^x\\,dx",
          "1": "-\\int\\frac{e^x}{e^x+1}dx",
        },
        why: "Split into two integrals.",
      },
      {
        id: "e",
        d: ["s"],
        set: {
          "0": "e^x",
        },
        why: "∫ eˣ dx = eˣ.",
      },
      {
        id: "f",
        d: ["s"],
        set: {
          "1": "-\\ln\\left(e^x+1\\right)",
        },
        why: "The top is exactly (eˣ + 1)′, and eˣ + 1 > 0, so no absolute value is needed.",
      },
    ],
  },
];
