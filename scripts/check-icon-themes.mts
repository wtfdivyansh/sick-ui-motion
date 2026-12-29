// Run with npx tsx scripts/check-icon-themes.mts
import assert from "node:assert/strict";
import { styleNames } from "../packages/icons/src/illustrated/styles";
import { colourOf, quickThemes, themeTones } from "../packages/icons/src/own";
import { exportIcon, itemName, parseItem, type IconExport } from "../packages/icons/src/pixel/export";
import { additionalPalettes, presetFor } from "../packages/icons/src/pixel/palettes";

const pale = {
  Blue: "#bad4ff", Violet: "#d1befb", Pink: "#f7b6d6", Orange: "#fdc7a2",
  Green: "#a7e8bf", Slate: "#c1c7d1", Ink: "#abacaf",
};
const glossy = {
  Blue: "#8fb9ff", Violet: "#b495f9", Pink: "#f388bd", Orange: "#fba468",
  Green: "#6fd996", Slate: "#9aa5b4", Ink: "#77787c",
};
assert.ok(additionalPalettes.every((key) => !presetFor(key)));
let checked = 0;
for (const style of styleNames) {
  for (const theme of quickThemes) {
    // The heart belongs to the pink family in Mixed.
    const hue = theme === "Mixed" ? "Pink" : theme;
    for (const dark of [false, true]) {
      for (const outlined of [false, true]) {
        const palette = colourOf("heart", theme, style, dark, outlined);
        const expected = themeTones[hue][dark && outlined && style !== "sticker" ? "dark" : "light"];
        const label = `${style} / ${theme} / ${dark ? "dark" : "light"} / ${outlined ? "outline" : "filled"}`;
        assert.equal(presetFor(palette)?.tone, expected, label);
        assert.equal(presetFor(palette)?.line, outlined, label);
        if (!outlined) assert.equal(palette, colourOf("heart", theme, style), label);
        // Manually entering a swatch's hex keeps the custom colour rendering.
        assert.equal(colourOf("heart", expected, style, dark, outlined), expected, label);
        for (const format of ["svg", "html", "react"] as const) {
          for (const animated of [false, true]) {
            const icon: IconExport = { style, name: "heart", palette, size: 64, format, animated, outlined };
            const source = exportIcon(icon);
            const installed = parseItem(itemName(icon) + ".json");
            assert.ok(installed, label);
            assert.equal(exportIcon(installed), source, label);
            if (outlined) assert.ok(source.includes(expected), label);
            if (!outlined && style === "glossy") {
              assert.ok(source.includes(expected), label);
              assert.ok(source.includes(glossy[hue]), label);
              assert.match(source, /linearGradient/, label);
              if (format === "react") assert.match(source, /const id = useId\(\)/, label);
            }
            if (!outlined && style === "twotone") assert.ok(source.includes(pale[hue]), label);
            checked++;
          }
        }
      }
    }
  }
}
console.log(`Checked ${checked} exports across ${quickThemes.length} themes and ${styleNames.length} styles.`);
