# Sick UI Motion

**898 animated icons and 148 logos in ten styles, and 258 canvas loaders.** Copy one component into your project, install a React package, or export the artwork as SVG or HTML. The icons and loaders are MIT licensed. The logos belong to their owners.

<p>
  <img src="assets/extra.svg" width="8%" alt="Camera, extra premium" />
  <img src="assets/premium.svg" width="8%" alt="Microphone, premium" />
  <img src="assets/sticker.svg" width="8%" alt="Heart, sticker" />
  <img src="assets/twotone.svg" width="8%" alt="Pencil, two tone" />
  <img src="assets/jelly.svg" width="8%" alt="Bike, jelly" />
  <img src="assets/toy.svg" width="8%" alt="Lamp, toy" />
  <img src="assets/glossy.svg" width="8%" alt="Bell, glossy" />
  <img src="assets/sketch.svg" width="8%" alt="Clock, sketch" />
  <img src="assets/scribble.svg" width="8%" alt="Mail, scribble" />
  <img src="assets/pixel.svg" width="8%" alt="Star, pixel" />
</p>

[Browse all icons](packages/icons/CATALOG.md) · [Browse all logos](packages/logos/CATALOG.md) · [Browse all loaders](packages/loaders/CATALOG.md) · [React example](examples/save-button.tsx) · [Sick UI](https://sickui.com)

The [logos](packages/logos/README.md) are trademarks of their owners, so they come in a package of their own with [separate terms](packages/logos/LICENSE). For nine marks we also keep [reviewed artwork](brands/README.md) with full credits.

![Ten animated loaders including rings, ripples, comets and a pulse](assets/loaders.gif)

## Install one component

In a React project set up for shadcn, run either command. Each adds one editable TSX file under your UI alias. The components use React and browser APIs. They need no account, stylesheets or animation library.

```sh
npx shadcn@4.23.0 add https://raw.githubusercontent.com/wtfdivyansh/sick-ui-motion/main/registry/icons/heart.json
npx shadcn@4.23.0 add https://raw.githubusercontent.com/wtfdivyansh/sick-ui-motion/main/registry/loaders/breathe.json
```

```tsx
import { GlossyHeart } from "@/components/ui/icons/icon-heart"
import { BreatheLoader } from "@/components/ui/loaders/loader-breathe"
```

Use any slug in the catalogs above in place of `heart` or `breathe`. Change `main` to `v0.1.0` for a pinned version.

### Shorter commands

Add the registry to your `components.json` once.

```json
{
  "registries": {
    "@sickui": "https://raw.githubusercontent.com/wtfdivyansh/sick-ui-motion/main/registry/{name}.json"
  }
}
```

```sh
npx shadcn@4.23.0 add @sickui/icons/heart @sickui/loaders/breathe
```

## Install a React package

```sh
npm install sickui-icons
npm install sickui-logos
npm install sickui-loaders
```

Take any of them. They include TypeScript declarations and support React 18 and later.

### Icons

Pick a style in the import path. Take as many icons from it as you like. Every style has the same names, so you change style by changing one word.

```tsx
import { HeartIcon, BellIcon, ArrowUpRightIcon } from "sickui-icons/sticker"

<HeartIcon size={24} aria-hidden />
```

| Import | Style |
| --- | --- |
| `sickui-icons` | Glossy, the default |
| `sickui-icons/extra` | Extra premium |
| `sickui-icons/premium` | Premium |
| `sickui-icons/sticker` | Sticker |
| `sickui-icons/twotone` | Two tone |
| `sickui-icons/jelly` | Jelly |
| `sickui-icons/toy` | Toy |
| `sickui-icons/glossy` | Glossy |
| `sickui-icons/sketch` | Sketch |
| `sickui-icons/scribble` | Scribble |
| `sickui-icons/pixel` | Pixel |

Rename an icon to use two styles of it together.

```tsx
import { HeartIcon } from "sickui-icons/glossy"
import { HeartIcon as PixelHeart } from "sickui-icons/pixel"
```

### Logos

```tsx
import { GitHubLogo, FigmaLogo } from "sickui-logos"

<GitHubLogo size={24} aria-hidden />
```

They have the same ten styles, as in `sickui-logos/pixel`. Read the owner's brand rules before you use a logo: some don't allow changes, effects or animation.

### Loaders

```tsx
import { BreatheLoader, AtomLoader } from "sickui-loaders"

<BreatheLoader size={20} aria-hidden />
```

### One file at a time

Bundlers leave out whatever you don't import. If your development server is slow to open a whole style, import from the file of a single item. The slugs are in the [icon](packages/icons/CATALOG.md) and [loader](packages/loaders/CATALOG.md) catalogs.

```tsx
import { HeartIcon } from "sickui-icons/sticker/heart"
import { BreatheLoader } from "sickui-loaders/breathe"
```

## Export custom artwork

Clone this repository with Node.js 22 or later and run `npm ci`. You can export straight from the source without building the packages.

```sh
npm run export -- icon heart --style jelly --size 48 --out heart.svg
npm run export -- icon pencil --style sketch --outline --out pencil.tsx
npm run export -- icon mail --style pixel --still --out mail.html
npm run export -- loader breathe --duration 1800 --palette midnight --out breathe.tsx
npm run export -- loader square-ripple --size 72 --out ripple.html
```

The output extension selects the format. The exporter refuses to overwrite existing files. See [icon options](packages/icons) and [loader options](packages/loaders). For trusted local build scripts, [the export functions](scripts/artwork.ts) expose the full set of settings.

## Accessibility

Icons play on hover or when their parent control receives keyboard focus. Loaders stop travelling when reduced motion is requested. Add `aria-hidden` to decorative artwork. Give meaningful icons an accessible label and announce important loading states in text.

## Development

Run `npm ci` and `npm run check` to generate the registry, build both packages and run the checks. The [contribution guide](CONTRIBUTING.md) explains where to edit artwork. The machine-readable catalogs are [icons.json](registry/icons.json) and [loaders.json](registry/loaders.json).

## License

[MIT](LICENSE). Keep the copyright and permission notice with copies or substantial portions. This license covers original Sick UI work. For third-party marks, see the [artwork licenses](brands/AVAILABLE.md). [Third-party notices](THIRD_PARTY_NOTICES.md).
