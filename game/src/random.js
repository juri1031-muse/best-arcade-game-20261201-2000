// Deterministic seeded random generator so screenshot scenes are stable.
export function createSeededRandom(seed) {
  let state = (seed * 2654435761) >>> 0;
  return function nextRandom() {
    state = (state * 1664525 + 1013904223) >>> 0;
    return state / 4294967296;
  };
}
export function randomBetween(nextRandom, min, max) {
  return min + nextRandom() * (max - min);
}
export function randomPick(nextRandom, items) {
  return items[Math.floor(nextRandom() * items.length) % items.length];
}
