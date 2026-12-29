# Sick UI Icons

Animated SVG icons for React. [Catalog](https://github.com/wtfdivyansh/sick-ui-motion/blob/main/packages/icons/CATALOG.md) · [Install](https://github.com/wtfdivyansh/sick-ui-motion#install-a-react-package)

```tsx
import { GlossyHeart } from "@sickui/icons/heart"

export function Favourite() {
  return <button aria-label="Favourite"><GlossyHeart size={24} aria-hidden /></button>
}
```

The components accept `size` in pixels and SVG props. Each one ships with its own styles and animation.

## Export from the repository

```sh
npm run export -- icon heart --style toy --size 64 --palette '#326bdf' --out heart.svg
```

- Choose `extra`, `premium`, `sticker`, `twotone`, `jelly`, `toy`, `glossy`, `sketch`, `scribble` or `pixel` for `--style`.
- Choose a [palette](src/pixel/palettes.ts) or six-digit hex colour. Sizes range from 8 to 128 pixels.
- Add `--still` to remove motion. Use `--outline` for line art in vector styles.
- Save as `.tsx`, `.svg` or `.html`. Inline an SVG in the page to let a button trigger its animation.

MIT licensed.
