import { group, line, path, type Drawing } from "./drawing";
import type { Inks } from "./ink";
import { box, bust, burst, dot, form, heart, pearl, tube } from "./parts";

function bubbles({ green, violet }: Inks) {
  return [
    form(violet, "M33 20H50Q60 20 60 30V41Q60 51 52 51L53.4 56.4Q53.6 59 51 58L40.5 51H33Q24 51 24 41V30Q24 20 33 20Z", "M50 24.6Q55 25 55.4 30"),
    group(
      "translate(0)",
      form(green, "M16 5H37Q49 5 49 17V25Q49 37 37 37H25L14.4 44.4Q11.6 46 12 42.8L12.8 36.6Q4 34.4 4 25V17Q4 5 16 5Z", "M9.4 19Q9.4 10.4 18 10.2H27"),
      ...[16, 26.5, 37].map((x) => dot(x, 21, 3.4, green.line))
    ),
  ];
}

function headphones({ slate, violet, rose }: Inks) {
  const cup = (side: number) => {
    const x = 32 + 20 * side;
    return group("translate(0)", box(slate, side < 0 ? 17 : 38, 33, 9, 22, 4), box(violet, x - 7.6, 30, 15.2, 28, 7), dot(x, 44, 3.2, rose.light));
  };
  return [tube(slate, "M11 36C9 -1 55 -1 53 36", 9), line("M20.5 13.6Q26 9 33 9", slate.light, 1.8), cup(-1), cup(1)];
}

function protectedShield({ green, paper }: Inks) {
  return [
    group(
      "translate(0)",
      form(green, "M32 4.6Q42 11.6 53 12.4Q56 12.6 56 16V30Q56 50 34 59Q32 59.8 30 59Q8 50 8 30V16Q8 12.6 11 12.4Q22 11.6 32 4.6Z", "M13.6 29V18.6Q21 17.6 28 14"),
      path("M32 9.6V54.6Q51 46.6 51 30V17Q41 16 32 9.6Z", green.shade),
      line("M20 32L28.6 40.6L45 23.4", paper.shine, 6.4)
    ),
  ];
}

function favourite({ red, rose, gold }: Inks) {
  return [
    group("translate(0)", heart(red), group("translate(32 33) scale(.46) translate(-32 -32)", heart(rose))),
    burst(52, 47, 11, gold),
  ];
}

/** The sign for a passkey everywhere else is a person beside a key. */
function passkey({ blue, gold }: Inks) {
  return [
    bust(blue, 24, 32, 0.98),
    group("translate(47 34)", tube(gold, "M0 6V22M0 13H6M0 20.4H5", 7.8), pearl(0, 0, 9.6, gold), dot(0, -1.4, 3, gold.line)),
  ];
}

export const glass = {
  bubbles: { label: "Messages", draw: bubbles },
  headphones: { label: "Headphones", draw: headphones },
  protected: { label: "Protected", draw: protectedShield },
  favourite: { label: "Favourite", draw: favourite },
  passkey: { label: "Passkey", draw: passkey },
} satisfies Record<string, Drawing>;
