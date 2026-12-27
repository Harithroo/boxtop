// Box space: every builder item takes a number of spaces, every box size has so many inside. Both are set in the admin.
export const spacesText = (n: number) => `${n} ${n === 1 ? "space" : "spaces"}`;

/** Total spaces taken by a list of item ids, where an id appears once per piece. */
export const usedSpaces = (ids: number[], spacesOf: (id: number) => number) => ids.reduce((n, id) => n + spacesOf(id), 0);

/** The smallest size that holds this much, or the biggest there is. */
export function sizeFor<S extends { capacity: number }>(sizes: S[], used: number): S | undefined {
  const up = [...sizes].sort((a, b) => a.capacity - b.capacity);
  return up.find((s) => s.capacity >= used) ?? up.at(-1);
}
