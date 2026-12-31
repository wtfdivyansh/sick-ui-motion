# Sick UI Logos

150 animated company, AI, web3 and developer logos for React, in ten styles. [Catalog](https://github.com/wtfdivyansh/sick-ui-motion/blob/main/packages/logos/CATALOG.md) · [GitHub](https://github.com/wtfdivyansh/sick-ui-motion)

```sh
npm install sickui-logos
```

```tsx
import { GitHubLogo, FigmaLogo } from "sickui-logos"

export function Links() {
  return <a href="https://github.com" aria-label="GitHub"><GitHubLogo size={24} aria-hidden /></a>
}
```

`sickui-logos` on its own is Glossy, which stays closest to the original marks. The other styles are `extra`, `premium`, `sticker`, `twotone`, `jelly`, `toy`, `sketch`, `scribble` and `pixel`. Each has the same names, so you change style by changing the path. For a single file, use `sickui-logos/glossy/github`.

The components accept `size` in pixels or any CSS length, a `ref`, and SVG props. They work in server components.

## Trademarks

**The logos are trademarks of their owners.** They are here to identify the products they belong to. Sick UI isn't affiliated with or endorsed by any of them.

The MIT license covers our code and animation. It doesn't cover the marks. Some owners don't allow changes to colour or shape, effects or animation, so read their brand rules before you use a logo. The [brand review](https://github.com/wtfdivyansh/sick-ui-motion/blob/main/brands/REVIEW.md) links to a reference for each one.

If you own a mark and want it changed or removed, [open an issue](https://github.com/wtfdivyansh/sick-ui-motion/issues).
