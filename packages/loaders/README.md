# Sick UI Loaders

Canvas loading indicators for React. [Catalog](https://github.com/wtfdivyansh/sick-ui-motion/blob/main/packages/loaders/CATALOG.md) · [GitHub](https://github.com/wtfdivyansh/sick-ui-motion)

```sh
npm install sickui-loaders
```

```tsx
import { BreatheLoader } from "sickui-loaders"

export function Loading() {
  return <BreatheLoader size={32} duration={1800} colors={["currentColor", "#757575"]} />
}
```

Import as many as you like from `sickui-loaders`. They share one small drawing engine. For a single file, use `sickui-loaders/breathe`. The types `Loader` and `LoaderProps` are exported too.

Each loader accepts a `ref`, canvas props, size in pixels, colours and duration in milliseconds. Other options depend on the artwork. The canvas pauses off screen.

## Export from the repository

```sh
npm run export -- loader square-ripple --size 72 --palette midnight --out ripple.html
```

Choose `.tsx` for a React component or `.html` for a standalone canvas with a module script. Sizes range from 8 to 512 pixels. Pick a [palette](src/colours.ts) with `--palette` or leave it out to follow the surrounding text. Use `--duration` to change the timing. When placing multiple copies of an HTML export on one page, give each canvas and its corresponding script a matching unique ID.

MIT licensed.
