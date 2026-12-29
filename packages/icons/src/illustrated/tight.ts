/** The same path in fewer letters: every step measured from the point before it, which is far shorter for the many small
    steps of a shape that bends. Nothing is rounded. A path with a command it does not know comes back as it was. */
export function tight(d: string) {
  if (/[^MLCZ\d\s.,-]/.test(d)) return d;
  let out = "", x = 0, y = 0, startX = 0, startY = 0;
  const put = (thousandths: number) => {
    const text = String(thousandths / 1000).replace(/^(-?)0\./, "$1.");
    out += (/\d$/.test(out) && text[0] !== "-" ? " " : "") + text;
  };
  for (const [, kind, rest] of d.matchAll(/([MLCZ])([^MLCZ]*)/g)) {
    if (kind === "Z") {
      out += "z";
      [x, y] = [startX, startY];
      continue;
    }
    const at = (rest.match(/-?(?:\d+\.?\d*|\.\d+)/g) ?? []).map((n) => Math.round(Number(n) * 1000));
    const size = kind === "C" ? 6 : 2;
    if (!at.length || at.length % size) return d;
    if (kind === "M") {
      if (at.length > 2) return d;
      out += "M";
      at.forEach(put);
      [x, y] = [startX, startY] = at;
      continue;
    }
    const letter = kind.toLowerCase();
    // one letter is enough for a whole run of the same step
    if (!new RegExp(`${letter}[^a-zA-Z]*$`).test(out)) out += letter;
    for (let i = 0; i < at.length; i += size) {
      for (let j = 0; j < size; j += 2) {
        put(at[i + j] - x);
        put(at[i + j + 1] - y);
      }
      [x, y] = [at[i + size - 2], at[i + size - 1]];
    }
  }
  return out;
}

const STEP: Record<string, number> = { M: 2, L: 2, H: 1, V: 1, Q: 4, T: 2, C: 6, S: 4, A: 7 };
const digits = (thousandths: number) => String(thousandths / 1000).replace(/^(-?)0\./, "$1.");

/** A path that stays as it is, in as few letters as it can have. Any command will do, and each is written from the corner of
    the page or from the last point, whichever is shorter. Not for the steps of a bend: those all have to be spelled the same. */
export function short(d: string) {
  if (/[^MLHVQTCSAZ\d\s.,-]/i.test(d)) return d;
  let out = "", last = "", x = 0, y = 0, startX = 0, startY = 0;
  const add = (letter: string, numbers: number[]) => {
    // a line that follows a move is meant without saying so, and so is more of the same
    let text = letter === last || (letter === "L" && last === "M") || (letter === "l" && last === "m") ? "" : letter;
    for (const n of numbers) {
      const next = digits(n), before = text || out;
      text += (/[\d.]$/.test(before) && next[0] !== "-" && !(next[0] === "." && /\.\d+$/.test(before)) ? " " : "") + next;
    }
    return text;
  };
  for (const [, given, rest] of d.matchAll(/([a-z])([^a-z]*)/gi)) {
    let kind = given.toUpperCase();
    const own = given !== kind, n = (rest.match(/-?(?:\d+\.?\d*|\.\d+)/g) ?? []).map(Number);
    if (kind === "Z") {
      out += last = "z";
      [x, y] = [startX, startY];
      continue;
    }
    const step = STEP[kind];
    if (!n.length || n.length % step) return d;
    for (let i = 0; i < n.length; i += step) {
      const at = n.slice(i, i + step), arc = kind === "A" ? at.splice(0, 5) : [];
      // the two marks of an arc can be glued together, and then this is not what it seems
      if (arc.length && ![arc[3], arc[4]].every((flag) => flag === 0 || flag === 1)) return d;
      const sideways = (j: number) => (kind === "H" || (kind !== "V" && j % 2 === 0) ? x : y);
      const spots = at.map((v, j) => Math.round(v * 1000) + (own ? sideways(j) : 0)), first = arc.map((v) => Math.round(v * 1000));
      const [toX, toY] = kind === "H" ? [spots[0], y] : kind === "V" ? [x, spots[0]] : spots.slice(-2);
      let absolute = spots, letter = kind;
      if (kind === "L" && toY === y) [letter, absolute] = ["H", [toX]];
      else if (kind === "L" && toX === x) [letter, absolute] = ["V", [toY]];
      const relative = absolute.map((v, j) => v - (letter === "H" ? x : letter === "V" ? y : j % 2 ? y : x));
      const a = add(letter, [...first, ...absolute]), b = add(letter.toLowerCase(), [...first, ...relative]);
      const small = b.length <= a.length;
      out += small ? b : a;
      last = small ? letter.toLowerCase() : letter;
      [x, y] = [toX, toY];
      if (kind === "M") {
        [startX, startY] = [x, y];
        kind = "L";
      }
    }
  }
  return out.length < d.length ? out : d;
}
