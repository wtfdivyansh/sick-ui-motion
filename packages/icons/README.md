# Sick UI Icons

Animated SVG icons for React. [Catalog](https://github.com/wtfdivyansh/sick-ui-motion/blob/main/packages/icons/CATALOG.md) · [GitHub](https://github.com/wtfdivyansh/sick-ui-motion)

```sh
npm install sickui-icons
```

```tsx
import { HeartIcon, BellIcon } from "sickui-icons/sticker"

export function Favourite() {
  return <button aria-label="Favourite"><HeartIcon size={24} aria-hidden /></button>
}
```

There are ten styles: `extra`, `premium`, `sticker`, `twotone`, `jelly`, `toy`, `glossy`, `sketch`, `scribble` and `pixel`. Each has the same 898 names, so you change style by changing the path. `sickui-icons` on its own is Glossy. For a single file, use `sickui-icons/sticker/heart`.

The components accept `size` in pixels or any CSS length, a `ref`, and SVG props. They work in server components. Each one ships with its own styles and animation. The types `Icon` and `IconProps` are exported too.

## Export from the repository

```sh
npm run export -- icon heart --style toy --size 64 --palette '#326bdf' --out heart.svg
```

- Choose `extra`, `premium`, `sticker`, `twotone`, `jelly`, `toy`, `glossy`, `sketch`, `scribble` or `pixel` for `--style`.
- Choose a [palette](src/pixel/palettes.ts) or six-digit hex colour. Sizes range from 8 to 128 pixels.
- Add `--still` to remove motion. Use `--outline` for line art in vector styles.
- Save as `.tsx`, `.svg` or `.html`. Inline an SVG in the page to let a button trigger its animation.

MIT licensed.
