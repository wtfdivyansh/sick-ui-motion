import type { Material } from "./types";

/** Seven tones for each material: deep line, lit line, shadow, base, light, bright, spark. */
export type Ramps = Record<Material, string[]>;
export type Palette = { name: string; ramps: Ramps };

const split = (ramps: Record<Material, string>) =>
  Object.fromEntries(Object.entries(ramps).map(([material, tones]) => [material, tones.split(" ")])) as Ramps;

const natural = split({
  ruby: "#4b1140 #a81c45 #b11d40 #de2f45 #f9584f #ff9a7d #fff1dd",
  gold: "#7a2a12 #c26a0e #d27a10 #f7b521 #ffd94a #fff08c #fffce6",
  copper: "#4f1a34 #a34a30 #b9532f #df7a3f #f6a35c #ffd097 #fff5dd",
  clay: "#371530 #6d2c34 #7d3533 #a9523b #cf7b4d #eeb07a #ffe4bd",
  bone: "#59233a #a8685c #c98f79 #ecc4a2 #fbe0c2 #fff3e0 #ffffff",
  steel: "#39406f #6679ab #7e90bb #a7b7d4 #cfdcec #eef5fa #ffffff",
  paper: "#4a4f8a #8d97c6 #b9c3e2 #dbe2f2 #eef2fb #ffffff #ffffff",
  gem: "#43258a #3f78f4 #3d49dc #14d3ea #8ff3e0 #d6fff5 #ffffff",
  sapphire: "#2a1a6e #2f55d6 #2c39b8 #2f66e4 #4d92f7 #93c8ff #ecf7ff",
  amethyst: "#2b165e #6036c8 #5a2cb2 #8a48e2 #b27bf5 #dbb5ff #fbf1ff",
  leaf: "#1d3a86 #2b7f74 #277a62 #3fa553 #86cf43 #d3f266 #fbffd4",
  land: "#1d3a86 #2b7f74 #277a62 #3fa553 #86cf43 #d3f266 #fbffd4",
  trim: "#7a2a12 #c26a0e #d27a10 #f7b521 #ffd94a #fff08c #fffce6",
  pink: "#4a1550 #ab3c80 #b83f86 #e868a4 #fa9ac0 #ffc8d8 #fff3f5",
  coal: "#191728 #2a2839 #393646 #4c4857 #625e6b #817d88 #aaa6b1",
});

const sunset = split({
  ruby: "#681939 #b62b40 #cf3540 #f55443 #ff7659 #ffb581 #fff1cc",
  gold: "#853229 #ce591d #e37122 #ff962d #ffb944 #ffdc7a #fff9d6",
  copper: "#672041 #b43745 #d34944 #f66d41 #ff9259 #ffc488 #fff3d9",
  clay: "#421c44 #803048 #9a3b46 #bd5451 #da7164 #f6a27d #ffdfba",
  bone: "#7a304a #cc6064 #eb8163 #ffa67c #ffc39b #ffdfbf #fff6dc",
  steel: "#49315e #8d6089 #af7b9c #d99caa #f1bfba #ffdfc9 #fff8e8",
  paper: "#70425b #b77776 #e4a193 #ffcfad #ffe7c8 #fff6dd #fffdf5",
  gem: "#543070 #a24292 #c05aa2 #ed88b1 #ffacc5 #ffd1cd #fff8e0",
  sapphire: "#37205e #61409d #7646b3 #9656d0 #b67bea #e3adf6 #fff0ff",
  amethyst: "#551851 #a02468 #b52d75 #db4484 #ff6c9d #ffaab3 #fff0e9",
  leaf: "#733443 #bd5f2d #d78426 #f5ae29 #ffcf55 #ffe895 #fffce0",
  land: "#56244b #973d57 #b4504f #dc6b4d #fb9056 #ffbe75 #ffeed1",
  trim: "#8b4123 #d57921 #efa337 #ffc74e #ffdf7d #fff2b2 #fffce2",
  pink: "#762044 #c3395b #d84b62 #f66c7c #ff9190 #ffbfa7 #fff2dd",
  coal: "#251730 #432140 #54284e #733861 #8e507a #b67791 #efbcb3",
});

const grove = split({
  ruby: "#59272f #ac4536 #cc5731 #ec763b #fa9948 #ffca76 #fff3cd",
  gold: "#695122 #b48a20 #cb9d1e #e7c238 #f8dc60 #ffef9b #fffbe1",
  copper: "#512f21 #956032 #b77937 #d19544 #e5b267 #f7d495 #fff5d5",
  clay: "#372725 #65402f #795137 #9c6e48 #bc9265 #ddbb85 #fbe7b8",
  bone: "#385039 #799147 #94ac53 #b9d675 #d8eb9b #edf6c2 #ffffe0",
  steel: "#23474b #487970 #659884 #8db79c #b5d4b7 #d7ebd0 #f6ffea",
  paper: "#395339 #7c9864 #a7bb84 #d9e2ab #eff2ca #fff9e4 #fffff6",
  gem: "#164044 #208074 #2c9884 #49c5a0 #86dfb2 #bff5ca #f5ffe1",
  sapphire: "#143c3b #14675c #198070 #20a183 #49c79a #90e7b4 #e1ffe1",
  amethyst: "#323c54 #536098 #6877ac #8595c5 #a5b5df #d0daf0 #f6fbfc",
  leaf: "#1f402e #3f7434 #548d38 #71b343 #9bd458 #ceef86 #f4ffce",
  land: "#21452d #497c3b #5e923b #81b74b #a3d665 #d3ef91 #fbffd7",
  trim: "#644723 #b27c29 #cb962c #edb73f #ffda62 #fff09f #fffce1",
  pink: "#662831 #b94851 #d7615e #ef8272 #ffa58c #ffd0ab #fff6e6",
  coal: "#122723 #213e33 #2d5243 #406754 #5d8368 #89ab84 #c8dcb4",
});

const candy = split({
  ruby: "#7e2157 #c33b81 #db4b92 #f565a8 #ff91c9 #ffc3e1 #fff1f8",
  gold: "#954469 #d46589 #e87b98 #ff98aa #ffb9bb #ffded1 #fff5ed",
  copper: "#773481 #b251bc #cf63ce #ea8ee0 #ffafe8 #ffd2ec #fff4fb",
  clay: "#4a2b71 #803e9a #9851a3 #b26cbb #cf91d6 #eab6e7 #ffe9fc",
  bone: "#603483 #a65aba #c782d9 #e49bee #f7c0f9 #ffe0f9 #fff8fe",
  steel: "#453c8c #7766bd #9083d7 #b6aaf3 #d9c9ff #f1e7ff #fffcff",
  paper: "#66448c #a37dcc #c8a6e7 #e6cafa #fce5ff #fff1fa #ffffff",
  gem: "#314b94 #367fbe #429dd5 #55cced #8aebf5 #c3fffc #f6ffff",
  sapphire: "#3e3091 #5c55cc #6b70ea #808fff #a3b3ff #cdd9ff #f2f7ff",
  amethyst: "#5a258f #8a4ad8 #a263ed #c080fc #daa3ff #edcdff #fdf6ff",
  leaf: "#205575 #2e9698 #42b5a2 #58dabc #91f7d8 #c8ffe8 #f4fffe",
  land: "#2a577c #388f9a #4cb2a1 #6adcc0 #a5f5d0 #d3ffe6 #f7fffe",
  trim: "#8e4a53 #db805a #f19b66 #ffbd7d #ffda96 #fff1bf #fffbeb",
  pink: "#74237a #b844ae #cd52bd #f475d4 #ff9ee1 #ffc9ed #fff3fd",
  coal: "#282048 #43336b #544282 #6b559c #8873bb #ae9bdd #e8d7ff",
});

// Keep each material's usual hue. Interpolate the in-between tones from its outline, base and lit face.
export function mix(a: string, b: string, amount: number) {
  const channel = (hex: string, start: number) => parseInt(hex.slice(start, start + 2), 16);
  return "#" + [1, 3, 5].map((start) => {
    const from = channel(a, start);
    return Math.round(from + (channel(b, start) - from) * amount).toString(16).padStart(2, "0");
  }).join("");
}

function theme(colours: Record<Exclude<Material, "land" | "trim">, string>) {
  const materials = { ...colours, land: colours.leaf, trim: colours.gold };
  return Object.fromEntries(Object.entries(materials).map(([material, stops]) => {
    const [line, base, light] = stops.split(" ");
    const spark = material === "coal" ? "#bfc2d2" : "#ffffff";
    return [material, [line, mix(line, base, 0.53), mix(line, base, 0.71), base, light, mix(light, spark, 0.53), spark]];
  })) as Ramps;
}

const vivid = theme({
  ruby: "#8f1026 #ec1636 #ff3941",
  gold: "#a24c06 #ffb000 #ffda16",
  copper: "#943310 #fa6710 #ff9129",
  clay: "#582513 #aa5424 #db8039",
  bone: "#a8542a #ffbe83 #ffe2ad",
  steel: "#354879 #92a7ce #c4d6f2",
  paper: "#515f9e #dfeaff #f2f8ff",
  gem: "#065785 #00c4ea #34f5ff",
  sapphire: "#002e99 #005cff #268aff",
  amethyst: "#461492 #7926ed #a359ff",
  leaf: "#03532e #02af45 #41df54",
  pink: "#900d56 #fb398d #ff74b2",
  coal: "#0d1326 #353e58 #556587",
});

const pastel = theme({
  ruby: "#ae535f #fc8a8d #ffa9a8",
  gold: "#af7532 #ffd476 #ffe79e",
  copper: "#ac5e3d #ffa878 #ffc79f",
  clay: "#804e4c #c38d78 #e0b19a",
  bone: "#b47a62 #ffd5b2 #ffead4",
  steel: "#66749a #b7c9e6 #d9e6fa",
  paper: "#8087ad #e5e9f9 #faf8ff",
  gem: "#408998 #87dce5 #adf3ef",
  sapphire: "#496fab #81b6fa #a8d2ff",
  amethyst: "#7959ab #bb9bf7 #d1baff",
  leaf: "#447f68 #8bd6aa #b2efbf",
  pink: "#a95581 #f59ac2 #ffbfd9",
  coal: "#3e415b #646b85 #8c93ac",
});

const retro = theme({
  ruby: "#67202a #d84333 #f56745",
  gold: "#814614 #e7a120 #ffc746",
  copper: "#803721 #dc6e28 #f69947",
  clay: "#462729 #995139 #c97c4d",
  bone: "#814728 #eeb875 #ffdb9f",
  steel: "#324458 #759398 #a3bcbb",
  paper: "#635340 #edd6a9 #fff0cb",
  gem: "#134557 #2ba4a1 #73cec1",
  sapphire: "#1a3653 #28669d #488fc5",
  amethyst: "#482553 #8f568f #bb83b3",
  leaf: "#254a3e #449269 #80bc76",
  pink: "#762441 #d86678 #f59191",
  coal: "#221c26 #463b40 #665454",
});

const earth = theme({
  ruby: "#65372f #b95644 #da7961",
  gold: "#74501b #d2a13a #eaba59",
  copper: "#713b22 #ca7339 #e09355",
  clay: "#412c24 #905c3c #b7835d",
  bone: "#866146 #d7af80 #eaca9e",
  steel: "#364848 #869794 #b5c1b8",
  paper: "#776752 #ded4bb #f0ead7",
  gem: "#255151 #439592 #79bcb1",
  sapphire: "#243e54 #496f93 #719bbc",
  amethyst: "#523958 #906789 #ac85a9",
  leaf: "#374521 #748c41 #9ab461",
  pink: "#723b47 #c47076 #e69896",
  coal: "#25211e #49433c #6f675b",
});

const jewel = theme({
  ruby: "#640d31 #bf113e #e93854",
  gold: "#743406 #d69110 #ffc339",
  copper: "#722323 #cd5027 #ee8038",
  clay: "#411e2b #903e32 #bd6542",
  bone: "#774030 #e2ac81 #ffdbac",
  steel: "#293858 #7c91b1 #aec3dd",
  paper: "#434375 #cdd9f1 #eef3ff",
  gem: "#043f61 #009eae #28d9d2",
  sapphire: "#16226b #1c45ba #306cf4",
  amethyst: "#3a0f6a #7625b3 #a34be5",
  leaf: "#064235 #00865c #17bb79",
  pink: "#770e45 #c82570 #f65192",
  coal: "#110f24 #292641 #4a4667",
});

const classic = theme({
  ruby: "#802127 #de302b #f4493d",
  gold: "#975409 #ffbe0d #ffda32",
  copper: "#913709 #eb761b #ff992e",
  clay: "#542d1e #97512e #c17846",
  bone: "#905437 #efbc8b #ffdeb6",
  steel: "#3f4a5b #a3afbf #cad4e0",
  paper: "#566071 #e5e9ef #f9fbff",
  gem: "#166084 #20b9ea #65dafc",
  sapphire: "#153e91 #2059dc #377ef6",
  amethyst: "#552083 #8439c7 #a45bdf",
  leaf: "#165d30 #23a449 #4ac95f",
  pink: "#992e5c #ee6299 #ff8eb9",
  coal: "#181c22 #3d434d #575e68",
});

const fresh = theme({
  ruby: "#aa2839 #ff5140 #ff7862",
  gold: "#ab6410 #ffd31a #ffea4a",
  copper: "#a94410 #ff8023 #ffab42",
  clay: "#67351d #b56132 #d99051",
  bone: "#b0682d #ffcf83 #ffe9b0",
  steel: "#3e6374 #9fcad0 #c5e6eb",
  paper: "#538898 #dbf4f1 #f0fffa",
  gem: "#007278 #00d6cd #63faeb",
  sapphire: "#0b569c #0899f4 #3cc4ff",
  amethyst: "#6032ac #9744f1 #bf7eff",
  leaf: "#11723d #33c95f #82ec6c",
  pink: "#af3066 #ff618b #ff89ae",
  coal: "#142e3d #314d5f #526e80",
});

const soft = theme({
  ruby: "#bf5354 #ed6860 #f88b78",
  gold: "#cb892d #f6bb4a #ffda78",
  copper: "#bc6139 #ec8a4a #ffab6d",
  clay: "#87504a #b16d53 #d1956e",
  bone: "#ba805f #f2c49b #ffe0be",
  steel: "#7382a2 #a4b3cf #cdd8ec",
  paper: "#9199b3 #e1e5f2 #f7f7fa",
  gem: "#3795aa #5fc6d5 #95e6ea",
  sapphire: "#466dba #699bf0 #88bcff",
  amethyst: "#8853bd #aa7ae3 #c39af3",
  leaf: "#398455 #65b86b #94d88a",
  pink: "#bb537a #ed7da2 #ffa0c2",
  coal: "#413f51 #646277 #868397",
});

const muted = theme({
  ruby: "#73444b #b9626c #d48789",
  gold: "#826537 #cda653 #e5c47f",
  copper: "#885340 #c67e5b #dca180",
  clay: "#58403d #896563 #aa8480",
  bone: "#8b6b5c #cfac95 #e2cbbb",
  steel: "#445060 #8792a3 #b2bece",
  paper: "#637181 #d1d8df #ebedef",
  gem: "#305766 #5898a8 #87bfc5",
  sapphire: "#354a76 #5875a8 #809cc8",
  amethyst: "#58456f #846aa1 #a593bb",
  leaf: "#32554d #63987d #91bda1",
  pink: "#834a68 #b77293 #d49eb3",
  coal: "#1c2434 #374254 #536071",
});

const comic = theme({
  ruby: "#320f30 #ea2425 #ff5147",
  gold: "#4b2417 #ffbf00 #fff033",
  copper: "#431c1a #ff701a #ffa124",
  clay: "#281226 #ae5022 #e28232",
  bone: "#441728 #ffb265 #ffda92",
  steel: "#131932 #8c9abe #c6d8fa",
  paper: "#18224f #dce7ff #ffffff",
  gem: "#062447 #17c3f1 #69edff",
  sapphire: "#0a154b #1851ec #3399ff",
  amethyst: "#240849 #8236cf #bf6bff",
  leaf: "#062f32 #26b43d #89e531",
  pink: "#3c103a #fa3981 #ff87af",
  coal: "#0a0b18 #2d2e43 #4e5376",
});

// Ten steps, dark to light. Each material takes its own slice so parts stay apart.
const SLICE = {
  mid: [0, 2, 3, 4, 5, 7, 9],
  light: [1, 3, 5, 7, 8, 9, 9],
  glass: [1, 3, 4, 5, 7, 9, 9],
  dark: [0, 1, 1, 2, 3, 5, 8],
};
const KIND: Record<Material, keyof typeof SLICE> = {
  ruby: "mid",
  gold: "mid",
  copper: "mid",
  sapphire: "mid",
  leaf: "mid",
  amethyst: "mid",
  pink: "mid",
  land: "dark",
  trim: "light",
  clay: "dark",
  coal: "dark",
  bone: "light",
  steel: "light",
  paper: "light",
  gem: "glass",
};
const mono = (ramp: string[]) =>
  Object.fromEntries(Object.entries(KIND).map(([material, slice]) => [material, SLICE[slice].map((i) => ramp[i])])) as Ramps;

/** Filled artwork uses the light swatch as its edge. Only the pen changes with the canvas. */
export const themeTones = {
  Blue:   { light: "#5393ff", dark: "#7db0ff" },
  Violet: { light: "#8b5cf6", dark: "#af98ff" },
  Pink:   { light: "#ec4899", dark: "#ff86bf" },
  Orange: { light: "#f97316", dark: "#ff9f5c" },
  Green:  { light: "#22c55e", dark: "#4fd98a" },
  Slate:  { light: "#64748b", dark: "#a3b3ca" },
  Ink:    { light: "#2e3036", dark: "#e6e9ef" },
} as const satisfies Record<string, Record<"light" | "dark", Tone>>;

type PresetKey = `${Lowercase<keyof typeof themeTones>}${"" | "line" | "light"}`;
type Preset = Palette & { tone: Tone; line: boolean };
export function presetKey(name: keyof typeof themeTones, outlined: boolean, dark: boolean): PresetKey {
  return `${name.toLowerCase()}${!outlined ? "" : dark ? "light" : "line"}` as PresetKey;
}

// Keep the preset separate from a manually entered hex in previews and install links.
// A face runs from 35% white to 23%, with a lighter inset for secondary shapes.
const presets = {} as Record<PresetKey, Preset>;
for (const name of Object.keys(themeTones) as (keyof typeof themeTones)[]) {
  const { light, dark } = themeTones[name];
  const steps = name === "Ink"
    ? [light, "#393b41", "#484a50", "#5e6065", "#696b70", "#77787c", "#929397", "#b3b4b6", "#e6e7e9", "#ffffff"]
    : [0, 0.05, 0.12, 0.23, 0.28, 0.35, 0.48, 0.64, 0.88, 1].map((t) => mix(light, "#ffffff", t));
  presets[presetKey(name, false, false)] = { name, tone: light, line: false, ramps: mono(steps) };
  for (const onDark of [false, true]) {
    const tone = onDark ? dark : light;
    presets[presetKey(name, true, onDark)] = {
      name: `${name} ${onDark ? "light " : ""}line`, tone, line: true, ramps: mono(Array(10).fill(tone)),
    };
  }
}

export const presetFor = (key: string): Preset | undefined => Object.hasOwn(presets, key) ? presets[key as PresetKey] : undefined;

/** Smoked glass over ink. Which part is which depends on the icon, so `apart` deals these out by size. */
const GRAPHITE = {
  light: ["#6b6b70", "#8e8e93", "#b4b4b9", "#cfcfd3", "#e0e0e3", "#f0f0f2", "#ffffff"],
  mid: ["#2f2f32", "#4a4a4e", "#636368", "#818187", "#9d9da3", "#c0c0c5", "#f6f6f7"],
  dark: ["#0f0f10", "#1f1f21", "#28282a", "#38383b", "#515155", "#77777c", "#e4e4e6"],
};
/** Which of the three a ramp of the graphite theme is. */
export const graphiteShade = (ramp: string[]) => (Object.keys(GRAPHITE) as (keyof typeof GRAPHITE)[]).find((shade) => GRAPHITE[shade] === ramp) ?? "dark";
const graphite = (light: readonly Material[], mid: readonly Material[]) =>
  Object.fromEntries((Object.keys(KIND) as Material[]).map((key) => [key, light.includes(key) ? GRAPHITE.light : mid.includes(key) ? GRAPHITE.mid : GRAPHITE.dark])) as Ramps;

export const palettes = {
  natural: { name: "Natural", ramps: natural },
  ...presets,
  graphite: { name: "Graphite", ramps: graphite(["sapphire", "amethyst", "leaf", "paper", "bone", "steel", "gem"], ["copper", "clay"]) },
  vivid: { name: "Vivid", ramps: vivid },
  pastel: { name: "Pastel", ramps: pastel },
  retro: { name: "Retro", ramps: retro },
  earth: { name: "Earth", ramps: earth },
  jewel: { name: "Jewel", ramps: jewel },
  classic: { name: "Classic", ramps: classic },
  fresh: { name: "Fresh", ramps: fresh },
  soft: { name: "Soft", ramps: soft },
  muted: { name: "Muted", ramps: muted },
  comic: { name: "Comic", ramps: comic },
  sunset: { name: "Sunset", ramps: sunset },
  grove: { name: "Grove", ramps: grove },
  candy: { name: "Candy", ramps: candy },
  tape: {
    name: "Tape",
    ramps: (() => {
      const ln = "#66524e",
        taupe = [ln, ln, "#877069", "#a58e80", "#b8a293", "#d6bfae", "#ffffff"];
      const pink = [ln, ln, "#b98a8a", "#dbb0ad", "#efc3b8", "#fdd9c4", "#ffffff"],
        white = [ln, ln, "#d3aeac", "#eed6ca", "#fff6f0", "#ffffff", "#ffffff"];
      const dark = [ln, ln, "#77605b", "#877069", "#9c857a", "#b8a293", "#ffffff"],
        cd = [ln, ln, "#dda0c4", "#a8cfdb", "#f7dfa0", "#fdd9c4", "#ffffff"];
      return {
        ruby: [ln, ln, "#c9696c", "#ec8482", "#f7a49a", "#fdd3ba", "#ffffff"],
        gold: taupe,
        copper: taupe,
        sapphire: taupe,
        leaf: taupe,
        amethyst: taupe,
        pink: [ln, ln, "#c9696c", "#ec8482", "#f7a49a", "#fdd3ba", "#ffffff"],
        land: white,
        trim: white,
        clay: dark,
        coal: [ln, ln, ln, ln, ln, ln, ln],
        bone: white,
        steel: pink,
        paper: white,
        gem: cd,
      };
    })(),
  },
  pocket: {
    name: "Pocket",
    ramps: mono(["#1c3b34", "#1c3b34", "#3f7257", "#3f7257", "#8fb84f", "#8fb84f", "#8fb84f", "#d9ec9a", "#d9ec9a", "#d9ec9a"]),
  },
  frost: {
    name: "Frost",
    ramps: mono(["#2e1f7a", "#3a2f9e", "#3b47cc", "#3f62ee", "#4a8cf8", "#64b7fa", "#8dd6fb", "#b9ecfd", "#def8ff", "#ffffff"]),
  },
  glass: {
    name: "Mono glass",
    ramps: mono(["#1a1a1d", "#2b2b2f", "#434349", "#5e5e65", "#84848c", "#a8a8b0", "#c8c8cf", "#e2e2e7", "#f3f3f6", "#ffffff"]),
  },
  silver: {
    name: "Mono",
    ramps: mono(["#2b2c36", "#3f414d", "#585b68", "#727583", "#8e919e", "#abaeb9", "#c4c7d0", "#dcdee4", "#eff0f4", "#ffffff"]),
  },
} satisfies Record<string, Palette>;

export type PaletteName = keyof typeof palettes;
export const paletteNames = Object.keys(palettes) as PaletteName[];
// The quick themes already have a single adaptive entry in each menu.
export const additionalPalettes = paletteNames.filter((key) => !presetFor(key));

export type Tone = `#${string}`;
export type PaletteChoice = PaletteName | Tone;
export const defaultTone: Tone = "#9765ef";

export function isTone(value: string): value is Tone {
  return /^#[a-fA-F0-9]{6}$/.test(value);
}

// Keep the chosen colour as a stop in the ramp. Near the ends of the
// luminance range, make room for a visible outline or a highlight.
/** A colour as how light, how strong and which hue, the way the eye sees them (OKLCH). */
function seen(hex: string): [light: number, strong: number, hue: number] {
  const [r, g, b] = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255).map((c) => (c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4));
  const l = Math.cbrt(0.4122214708 * r + 0.5363325363 * g + 0.0514459929 * b);
  const m = Math.cbrt(0.2119034982 * r + 0.6806995451 * g + 0.1073969566 * b);
  const s = Math.cbrt(0.0883024619 * r + 0.2817188376 * g + 0.6299787005 * b);
  const a = 1.9779984951 * l - 2.428592205 * m + 0.4505937099 * s, y = 0.0259040371 * l + 0.7827717662 * m - 0.808675766 * s;
  return [0.2104542553 * l + 0.793617785 * m - 0.0040720468 * s, Math.hypot(a, y), Math.atan2(y, a)];
}

/** The nearest colour a screen can show: it gives up strength before it changes how light it is. */
function shown(light: number, strong: number, hue: number): string {
  const at = (c: number) => {
    const a = c * Math.cos(hue), y = c * Math.sin(hue);
    const l = (light + 0.3963377774 * a + 0.2158037573 * y) ** 3, m = (light - 0.1055613458 * a - 0.0638541728 * y) ** 3, s = (light - 0.0894841775 * a - 1.291485548 * y) ** 3;
    return [4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s, -1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s, -0.0041960863 * l - 0.7034186147 * m + 1.707614701 * s];
  };
  let c = strong;
  while (c > 0.002 && at(c).some((v) => v < -0.001 || v > 1.001)) c *= 0.94;
  const hex = at(c <= 0.002 ? 0 : c).map((v) => Math.min(1, Math.max(0, v))).map((v) => Math.round(255 * (v <= 0.0031308 ? 12.92 * v : 1.055 * v ** (1 / 2.4) - 0.055)));
  return "#" + hex.map((v) => v.toString(16).padStart(2, "0")).join("");
}

/** How far a coloured material sits from the chosen tone, so two of them side by side still read as two. */
const STEP: Partial<Record<Material, number>> = { gold: 0.03, gem: 0.07, pink: 0.05, copper: -0.05, amethyst: -0.03 };
const toned = new Map<Tone, Palette>();

/** Several colours that become one still have to read as several where they meet. The widest keeps the chosen colour, the
    next goes darker and the one after lighter. On a dark body they all go lighter. */
const APART = { deep: [0, -0.15, 0.12, -0.07, 0.06], light: [0, 0.17, -0.1, 0.09], onDark: [0.05, 0.14, 0.24, 0.1] };

/** Graphite with nothing pale in it. */
export const INK_ONLY = "graphite//" as PaletteChoice;
export const isGraphite = (choice: PaletteChoice) => choice.startsWith("graphite");
/** What is pale by nature stays pale and coal stays dark. The colours take turns, starting with whichever the icon has less of. */
function dealt(spread: Iterable<[Material, number]>): PaletteChoice {
  const sizes = [...spread].filter(([, size]) => size > 0).sort((a, b) => b[1] - a[1]);
  if (!sizes.length) return "graphite";
  const all = sizes.reduce((sum, [, size]) => sum + size, 0), share = (kind: keyof typeof SLICE) => sizes.reduce((sum, [material, size]) => sum + (KIND[material] === kind ? size : 0), 0) / all;
  const light = sizes.map(([material]) => material).filter((material) => KIND[material] === "light"), mid: Material[] = [];
  const coloured = sizes.map(([material]) => material).filter((material) => KIND[material] === "mid" || KIND[material] === "glass");
  const turns = share("light") > 0.25 ? [null, mid] : share("dark") > 0.25 ? [light, mid] : [light, null, mid];
  coloured.forEach((material, i) => turns[i % turns.length]?.push(material));
  if (!light.length && !mid.length) light.push(sizes[0][0]);
  return `graphite/${light.join("-")}/${mid.join("-")}` as PaletteChoice;
}

/** The chosen colour with the materials of one icon in it, the widest first. Other palettes stay as they are. */
export function apart(choice: PaletteChoice, spread: Iterable<[Material, number]>): PaletteChoice {
  if (choice === "graphite") return dealt(spread);
  const custom = isTone(choice);
  if (!custom && presetFor(choice)?.line !== false) return choice;
  const sizes = [...spread].filter(([, size]) => size > 0).sort((a, b) => b[1] - a[1]);
  const coloured = sizes.map(([material]) => material).filter((material) => KIND[material] === "mid" || KIND[material] === "glass").slice(0, 5);
  if (!custom) {
    // Give adjacent colours different tints, starting with the largest face.
    return coloured.length > 1 ? `${choice}/${coloured.join("-")}` as PaletteChoice : choice;
  }
  const dark = sizes[0] && KIND[sizes[0][0]] === "dark" && coloured.length > 0;
  return coloured.length < 2 && !dark ? choice : `${choice}/${dark ? "dark-" : ""}${coloured.join("-")}`;
}

/** Every shade of an icon taken from one colour. Paper and hardware become a pale and a deep tint of it. */
export function paletteFor(choice: PaletteChoice): Palette {
  if (choice.startsWith("graphite/")) {
    const [, light, mid] = choice.split("/").map((list) => list.split("-") as Material[]);
    return { name: "Graphite", ramps: graphite(light, mid) };
  }
  if (!choice.startsWith("#")) {
    const [name, order] = choice.split("/");
    const palette = palettes[name as PaletteName];
    if (!order) return palette;
    const ramps = { ...palette.ramps };
    const shades = [ramps.sapphire, ramps.gem, ramps.coal, ramps.paper];
    order.split("-").forEach((key, i) => {
      ramps[key as Material] = shades[i % shades.length];
    });
    return { name: palette.name, ramps };
  }
  const known = toned.get(choice as Tone);
  if (known) return known;
  const [light, strong, hue] = seen(choice.slice(0, 7));
  const list = choice.slice(8).split("-");
  const steps = list[0] === "dark" ? APART.onDark : light > 0.48 ? APART.deep : APART.light;
  const order = list.filter((name) => name !== "dark");
  const ramp = (steps: [light: number, share: number][]) => steps.map(([l, share]) => shown(l, strong * share, hue));
  const pale = ramp([[0.4, 0.6], [0.62, 0.75], [0.83, 0.4], [0.9, 0.24], [0.955, 0.11], [0.985, 0.04], [1, 0]]);
  const deep = ramp([[0.24, 0.35], [0.34, 0.45], [0.39, 0.5], [0.47, 0.55], [0.56, 0.6], [0.73, 0.45], [0.93, 0.08]]);
  const body = (step: number) => {
    // a darker shade stops where it would be lost on a dark page
    const l = Math.min(0.93, Math.max(0.3, step < 0 ? Math.max(Math.min(light, 0.53), light + step) : light + step)), up = (share: number) => l + (0.985 - l) * share;
    const steps = ramp([[l * 0.44, 0.6], [l * 0.7, 0.92], [l * 0.8, 1], [l * 0.91, 1.04], [l, 1], [up(0.42), 0.68], [up(0.93), 0.12]]);
    return step ? steps : steps.with(4, choice.slice(0, 7));
  };
  const ramps = Object.fromEntries(
    (Object.keys(KIND) as Material[]).map((key) => [key, KIND[key] === "light" ? pale : KIND[key] === "dark" ? deep : body(order.includes(key) ? (steps[order.indexOf(key)] ?? 0) : (STEP[key] ?? 0) * (light > 0.72 ? -0.7 : 1))])
  ) as Ramps;
  const palette = { name: "Custom", ramps };
  if (toned.size > 400) toned.clear();
  toned.set(choice as Tone, palette);
  return palette;
}

/** The pale and the full tint of one colour. Both show up on a light page and on a dark one. */
export function twoTones(choice: PaletteChoice, material: Material): [pale: string, full: string] {
  const preset = presetFor(choice);
  if (preset) return [mix(preset.tone, "#ffffff", 0.6), preset.tone];
  if (isGraphite(choice)) return ["#c9c9ce", "#47474b"];
  if (choice === "glass") return ["#b4b4bc", "#3d3d43"];
  const [light, strong, hue] = seen(choice.startsWith("#") ? choice.slice(0, 7) : palettes[choice as PaletteName].ramps[material][3]);
  // the pale one is half as bright again as nothing on a white page, so its edge can be seen, and the full one stays clear of it
  const full = Math.min(0.77, Math.max(0.5, light));
  return [shown(Math.min(0.86, Math.max(0.84, full + 0.16)), Math.min(0.13, strong * 0.7), hue), shown(full, strong, hue)];
}
