import type { Shape } from "./drawing";

/* Arrows that go round. The head is two short strokes of the same pen, not a filled triangle: that leaves the middle
   free for what the loop is about, and nothing runs together once a sticker or an outline makes it all wider. */

/** Round to the right, centred on 32 33. */
export const AROUND = "M53 33A21 21 0 1 1 46.8 18.1L52 23.2M52 11.5V23.2H40.3";
/** The same one going back. */
export const BACK = "M11 33A21 21 0 1 0 17.2 18.1L12 23.2M12 11.5V23.2H23.7";
/** Half of a loop. Its other half is this one turned by 180 degrees around 32 32. */
export const HALF = "M11 29A21.5 21.5 0 0 1 47 17L52.5 22.5M52.5 10.8V22.5H40.8";

/** For a loop with something in the middle: a sticker of it has no holes. */
export const whole = (loop: Shape): Shape => (loop.children ? { ...loop, children: loop.children.map(whole) } : { ...loop, whole: true });
