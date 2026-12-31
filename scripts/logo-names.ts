import { logos } from "../packages/icons/src/gallery";

/** The file of a logo: githublogo is github. */
export const logoSlug = (id: string) => id.replace(/logo$/, "");

/** The name of a mark as its owner writes it. */
export const logoTitle = (id: string) => logos[id].label.replace(/ (logo|editor)$/, "");

/** The name of a logo in the React package: "Next.js" is NextJsLogo. */
export const logoName = (id: string) =>
  logoTitle(id).replace(/\/ui$/, "").split(/[^A-Za-z0-9]+/).filter(Boolean).map((word) => word[0].toUpperCase() + word.slice(1)).join("") + "Logo";
