# Brand artwork

[Browse the nine available marks](AVAILABLE.md) · [Review all 150 entries](REVIEW.md)

This collection has 72 animated variants. Android robot, Angular, Git, HTML5, JavaScript, Prettier and Storybook each have ten styles. CSS and Redux keep the original shapes and colours. The CSS mark scales and the Redux mark rotates.

The files are free to download here. Each mark has its own terms. The Sick UI Motion npm packages and their registries stay separate from this collection.

## Use a mark

- For React, copy a file from [art](art) into your project. Each component needs only React. Inline components animate on hover and when a parent button or link receives keyboard focus. They respect reduced motion.
- For an image, download the matching file from [svg](svg). Use the React version when you need multiple inline copies of the same mark.
- For shadcn, use the corresponding local [registry item](registry) from a checkout of this repository. Run the command in your initialized app, adjusting the path to the checkout.

```sh
npx shadcn@4.23.0 add ../sick-ui-motion/brands/registry/html5/glossy.json
```

With the default UI alias, the component is available as follows.

```tsx
import { GlossyHTML5Logo } from "@/components/ui/brands/brand-html5-glossy"

export function Technology() {
  return <GlossyHTML5Logo size={40} />
}
```

## Credit and use

The [artwork index](AVAILABLE.md) links to each source and license. The [Sick UI MIT license](../LICENSE) covers our animation and React code. Each file carries the upstream credit and terms in the source and SVG metadata. Preserve those notices when copying or optimizing files.

- For CC BY artwork, give users a credit with the artist, source, license link and a description of changes. Include any further edits you make. Metadata can disappear during a build, so provide the credit alongside the work or in a visible credits section.
- For the Android robot, include the credit from [Google's brand guidelines](https://developer.android.com/distribute/marketing-tools/brand-guidelines) with the creative. The wording is in the [review](REVIEW.md) and each Android file.
- Keep the [upstream MIT notices](licenses) with copies of the JavaScript, Prettier and Storybook artwork.
- Check brand guidelines for your use, including the [Git trademark policy](https://git-scm.com/about/trademark). Use marks to identify the respective products. This collection grants no trademark rights and implies no endorsement.

## Review process

The [catalog](catalog.json) records the decision for each mark. As of December 29, 2026, nine are included. The [logo package](../packages/logos/README.md) has all 150 marks, including those below that are not in this collection. Here we held back 45 marked **restricted** because the guidance raised concerns about these adaptations or their distribution. For 96 marked **unverified**, we could not confirm permission for both. Both groups have reference entries only. Some references point to general brand resources while we look for artwork-specific terms.

Before adding files, record the source, artist, applicable terms, attribution and permitted styles. Check the specific artwork separately from a project's software license. Add the React source in `art/`, then run `npm run generate:brands` and `npm run check:publish -- brands` from the repository root. The checks compare the files with the catalog and verify the embedded notices. They cannot establish permission.
