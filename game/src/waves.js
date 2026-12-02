// Wave director: each wave drops more, faster shards in readable patterns.
import { SHARD_BASE_SPEED, WAVE_SPEED_GROWTH, WAVE_SHARD_COUNT, COMET_SPEED_BONUS, VIEW_WIDTH } from './config.js';
import { createShard } from './entities.js';
import { randomBetween } from './random.js';
export function waveShardTotal(waveNumber) { return WAVE_SHARD_COUNT + (waveNumber - 1) * 4; }
export function waveFallSpeed(waveNumber) { return SHARD_BASE_SPEED + (waveNumber - 1) * WAVE_SPEED_GROWTH; }
export function spawnNextShard(state, nextRandom) {
  const roll = nextRandom();
  const x = randomBetween(nextRandom, 40, VIEW_WIDTH - 40);
  const base = waveFallSpeed(state.wave);
  if (roll < 0.12) return createShard(x, base + COMET_SPEED_BONUS, 'comet');
  if (roll < 0.2) return createShard(x, base * 0.8, 'gem');
  return createShard(x, base * randomBetween(nextRandom, 0.85, 1.2), 'shard');
}
export function scoreForKind(kind) {
  if (kind === 'comet') return 250;
  if (kind === 'gem') return 400;
  return 100;
}
export function describeWave(waveNumber) {
  if (waveNumber === 1) return 'WAVE 1 — THE FIRST FALL';
  if (waveNumber === 2) return 'WAVE 2 — CROSSWINDS';
  if (waveNumber === 3) return 'WAVE 3 — COMET RAIN';
  return `WAVE ${waveNumber} — THE SKY BREAKS`;
}
