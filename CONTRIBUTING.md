# Contributing

Use Node.js 22 or later. Install dependencies with `npm ci` and run `npm run check` from the root. A complete checkout builds on its own.

## Artwork

- For a new icon, start with [the icon format](packages/icons/src/fresh/kind.ts) and a drawing in [fresh](packages/icons/src/fresh). Each icon has a label, vector shapes, a motion score, pixel art and a pixel act. Register new sets in `fresh/index.ts` and add the default colour to `own-names.ts`. If its slug has more than one word, spell it out in [icon-names.ts](scripts/icon-names.ts). That sets its name in the React package.
- For a loader, add an entry in [art](packages/loaders/src/art) and the matching name and settings in [gallery.ts](packages/loaders/src/gallery.ts). Check that the still pose is visible with motion blur turned off.
- Submit your own work. Keep company logos and third-party marks out of the icon and loader packages. They belong in the logo package, with a slug that ends in `logo`. Follow the [brand review process](brands/README.md#review-process) before adding any mark to the separate brand collection. Include provenance and required notices for any third-party code.
- Keep the first frame readable at small sizes in light and dark. Check reduced motion, keyboard focus for controls, and cleanup on unmount.

## Checks

```sh
npm run check
npm run check:publish -- heart breathe
npx tsx scripts/icons.mts check
```

The last command measures all ten icon styles. It uses Chrome. Set `CHROME` to your browser executable if it is outside the usual macOS location. To preview a small set, run `npx tsx scripts/icons.mts sheet sheet.png toy,glossy mic,bike --bg fff` and repeat with `--bg 171717`.

The build regenerates the shadcn files, catalogs and icon previews. Commit those alongside changes to the source. Never edit generated files by hand. Include the affected slugs, a brief description and the checks you ran in your pull request.

By contributing, you agree to release your original work under the [MIT license](LICENSE).
