// Screenshot scenes: ?shot=start|play|wave|end&seed=N builds a stable scene
// rendered by the game's own code, exactly what a player can reach in play.
import { createPlayer, createBullet, createShard } from './entities.js';
import { createSeededRandom, randomBetween } from './random.js';
export function buildScreenshotScene(state, shotName, seed) {
  const nextRandom = createSeededRandom(seed || 1);
  state.stars = makeStars(nextRandom);
  if (shotName === 'start') { state.mode = 'title'; return; }
  if (shotName === 'end') {
    state.mode = 'gameover'; state.score = 12800; state.best = 12800; state.wave = 4; state.lives = 0;
    state.player = createPlayer(); return;
  }
  state.mode = 'playing';
  state.player = createPlayer();
  state.player.x = shotName === 'wave' ? 620 : 430;
  state.score = shotName === 'wave' ? 7400 : 2350;
  state.wave = shotName === 'wave' ? 3 : 1;
  state.lives = shotName === 'wave' ? 2 : 3;
  state.best = 9800;
  const count = shotName === 'wave' ? 11 : 7;
  for (let i = 0; i < count; i++) {
    const kind = i % 5 === 3 ? 'comet' : i % 7 === 5 ? 'gem' : 'shard';
    const shard = createShard(randomBetween(nextRandom, 50, 910), 100, kind);
    shard.y = randomBetween(nextRandom, 70, 430);
    shard.spin = nextRandom() * 3;
    state.shards.push(shard);
  }
  for (let i = 0; i < 4; i++) state.bullets.push(createBullet(state.player.x + (i - 1.5) * 16, 380 - i * 62));
}
export function makeStars(nextRandom) {
  const stars = [];
  for (let i = 0; i < 130; i++) stars.push({ x: nextRandom() * 960, y: nextRandom() * 600, size: nextRandom() < 0.2 ? 3 : 2, speed: 8 + nextRandom() * 26, phase: nextRandom() * 6 });
  return stars;
}
