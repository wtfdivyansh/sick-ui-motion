import { actions, glass, marker, sketch, studio, daily, general, web, organize, social, editing, utilities } from "./illustrated";
import { freshSets } from "./fresh";
import { iconSets, pixelIcons } from "./pixel/icons";

export const gallerySets = {
  general: { name: "General", icons: general },
  web: { name: "Web", icons: web },
  organize: { name: "Organize", icons: organize },
  social: { name: "Social", icons: social },
  editing: { name: "Editing", icons: editing },
  utilities: { name: "Utilities", icons: utilities },
  new: { name: "New", icons: { ...studio, ...daily } },
  studio: { name: "Studio", icons: studio },
  daily: { name: "Daily", icons: daily },
  sketch: { name: "Samples", icons: sketch },
  glass: { name: "Glass", icons: glass },
  marker: { name: "Mail", icons: marker },
  actions: { name: "Actions", icons: actions },
  pixel: { name: "Classics", icons: pixelIcons },
  ...iconSets,
  git: { name: "GitHub", icons: freshSets.git },
  developer: { name: "Developer", icons: freshSets.developer },
  aimore: { name: "More AI", icons: freshSets.aimore },
  workshop: { name: "Workshop", icons: freshSets.workshop },
  hardware: { name: "Hardware", icons: freshSets.hardware },
  data: { name: "Data", icons: freshSets.data },
  touch: { name: "Touch", icons: freshSets.touch },
  guard: { name: "Security", icons: freshSets.guard },
  libpack: { name: "Lib pack", icons: freshSets.libpack },
  loaders: { name: "Loaders", icons: freshSets.loaders },
};

// Keep the pixel subsets independently selectable without counting them twice.
export const galleryIcons: Record<string, { label: string }> = {
  ...general,
  ...web,
  ...studio,
  ...daily,
  ...sketch,
  ...glass,
  ...marker,
  ...actions,
  ...pixelIcons,
};
