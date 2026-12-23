// Independent layout streams keep gardens, masonry and trail furniture stable
// when a neighbouring district changes.
export function randomStream(seed) {
  return () => ((seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0) / 4294967296)
}
