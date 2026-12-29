# Sick UI Loaders

Canvas loading indicators for React. [Catalog](https://github.com/wtfdivyansh/sick-ui-motion/blob/main/packages/loaders/CATALOG.md) · [Install](https://github.com/wtfdivyansh/sick-ui-motion#install-a-react-package)

```tsx
import { BreatheLoader } from "@sickui/loaders/breathe"

export function Loading() {
  return <BreatheLoader size={32} duration={1800} colors={["currentColor", "#757575"]} />
}
```

Each loader accepts canvas props, size in pixels, colours and duration in milliseconds. Other options depend on the artwork. The canvas pauses off screen.

## Export from the repository

```sh
npm run export -- loader square-ripple --size 72 --palette midnight --out ripple.html
```

Choose `.tsx` for a React component or `.html` for a standalone canvas with a module script. Sizes range from 8 to 512 pixels. Pick a [palette](src/colours.ts) with `--palette` or leave it out to follow the surrounding text. Use `--duration` to change the timing. When placing multiple copies of an HTML export on one page, give each canvas and its corresponding script a matching unique ID.

MIT licensed.
