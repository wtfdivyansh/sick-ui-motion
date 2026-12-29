/** When a copied icon plays: at once in a file of its own, and on a page when it is pointed at, or when the button, link or
    label it is in is pointed at or reached with the keyboard. The icon itself takes no focus, so it adds no stop for Tab. */
export const plays =
  ":is(:root,:hover,:active,:is(a,button,summary,label,[role=button],[role=tab],[role^=menuitem],[role=option]):is(:hover,:focus-visible) *)";
