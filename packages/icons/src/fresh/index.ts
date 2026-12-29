import type { Drawing } from "../illustrated/drawing";
import type { Score } from "../illustrated/score";
import type { Act } from "../pixel/act";
import type { Sprite } from "../pixel/art/kit";
import type { Fresh, FreshSet } from "./kind";
import { gitOne } from "./git-one";
import { gitTwo } from "./git-two";
import { gitThree } from "./git-three";
import { toolsOne } from "./tools-one";
import { toolsTwo } from "./tools-two";
import { hardwareOne } from "./hardware-one";
import { hardwareTwo } from "./hardware-two";
import { devOne } from "./dev-one";
import { devTwo } from "./dev-two";
import { infraOne } from "./infra-one";
import { infraTwo } from "./infra-two";
import { editorOne } from "./editor-one";
import { aiOne } from "./ai-one";
import { aiTwo } from "./ai-two";
import { aiThree } from "./ai-three";
import { aiFour } from "./ai-four";
import { aiFive } from "./ai-five";
import { dataOne } from "./data-one";
import { touchOne } from "./touch-one";
import { guardOne } from "./guard-one";
import { libOne } from "./lib-one";
import { libTwo } from "./lib-two";
import { libThree } from "./lib-three";
import { libFour } from "./lib-four";
import { loaders } from "./loaders";

const sets = { loaders, git: { ...gitOne, ...gitTwo, ...gitThree }, workshop: { ...toolsOne, ...toolsTwo }, hardware: { ...hardwareOne, ...hardwareTwo }, developer: { ...devOne, ...devTwo, ...infraOne, ...infraTwo, ...editorOne }, aimore: { ...aiOne, ...aiTwo, ...aiThree, ...aiFour, ...aiFive }, data: { ...dataOne }, touch: { ...touchOne }, guard: { ...guardOne }, libpack: { ...libOne, ...libTwo, ...libThree, ...libFour } };

const each = <T,>(set: FreshSet, make: (icon: Fresh) => T) => Object.fromEntries(Object.entries(set).map(([name, icon]) => [name, make(icon)])) as Record<string, T>;
const all: FreshSet = Object.assign({}, ...Object.values(sets));

/** By subject, for the gallery. */
export const freshSets = Object.fromEntries(Object.entries(sets).map(([name, set]) => [name, each(set as FreshSet, ({ label, draw }): Drawing => ({ label, gesture: "nod", draw }))])) as Record<keyof typeof sets, Record<string, Drawing>>;
export const freshDrawings: Record<string, Drawing> = Object.assign({}, ...Object.values(freshSets));
export const freshScores: Record<string, Score> = each(all, ({ score }) => score);
export const freshSprites: Record<string, Sprite> = each(all, ({ art }) => ({ parts: art, play: [] }));
export const freshActs: Record<string, Act> = each(all, ({ act }) => act);
