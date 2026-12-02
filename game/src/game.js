// Game state machine: title -> playing -> wave clear -> game over -> restart.
import { BULLET_COOLDOWN_SECONDS, BULLET_SPEED, PLAYER_SPEED, PLAYER_START_LIVES, RISK_BONUS_DISTANCE, SCORE_PER_GEM } from './config.js';
import { createPlayer, createBullet, movePlayer, updateBullets, updateShards, updateExplosions, circlesCollide, createExplosion } from './entities.js';
import { spawnNextShard, waveShardTotal, scoreForKind } from './waves.js';
import { playShootSound, playExplosionSound, playGemSound, playHurtSound } from './audio.js';
import { createSeededRandom } from './random.js';
export function createGameState() {
  return {
    mode: 'title', score: 0, best: 0, lives: PLAYER_START_LIVES, wave: 1,
    player: createPlayer(), bullets: [], shards: [], explosions: [], stars: [],
    spawnedInWave: 0, spawnTimer: 0, elapsed: 0, nextRandom: createSeededRandom(Date.now() % 100000),
  };
}
// Starting a run resets every counter so a restart is instant and clean.
export function startRun(state) {
  state.mode = 'playing'; state.score = 0; state.lives = PLAYER_START_LIVES; state.wave = 1;
  state.player = createPlayer(); state.bullets = []; state.shards = []; state.explosions = [];
  state.spawnedInWave = 0; state.spawnTimer = 0;
}
export function updateGame(state, input, deltaSeconds) {
  state.elapsed += deltaSeconds;
  if (state.mode !== 'playing') return;
  movePlayer(state.player, input, deltaSeconds, PLAYER_SPEED);
  if (input.fire && state.player.cooldown <= 0) {
    state.bullets.push(createBullet(state.player.x, state.player.y - 24));
    state.player.cooldown = BULLET_COOLDOWN_SECONDS; playShootSound();
  }
  state.spawnTimer -= deltaSeconds;
  if (state.spawnedInWave < waveShardTotal(state.wave) && state.spawnTimer <= 0) {
    state.shards.push(spawnNextShard(state, state.nextRandom));
    state.spawnedInWave += 1; state.spawnTimer = Math.max(0.28, 0.85 - state.wave * 0.07);
  }
  updateBullets(state.bullets, deltaSeconds, BULLET_SPEED);
  updateShards(state.shards, deltaSeconds, state.elapsed);
  resolveCollisions(state);
  state.bullets = state.bullets.filter((b) => b.alive);
  state.shards = state.shards.filter((s) => s.alive);
  state.explosions = updateExplosions(state.explosions, deltaSeconds);
  if (state.spawnedInWave >= waveShardTotal(state.wave) && state.shards.length === 0 && state.mode === 'playing') {
    state.wave += 1; state.spawnedInWave = 0; state.spawnTimer = 0.6;
  }
}
function resolveCollisions(state) {
  for (const shard of state.shards) {
    for (const bullet of state.bullets) {
      if (bullet.alive && shard.alive && circlesCollide(bullet, shard, bullet.radius, shard.radius)) {
        bullet.alive = false; shard.alive = false;
        let gained = scoreForKind(shard.kind);
        if (Math.abs(shard.y - state.player.y) < RISK_BONUS_DISTANCE) gained += 50; // close-range risk bonus
        state.score += gained;
        state.explosions.push(createExplosion(shard.x, shard.y, shard.kind === 'gem' ? '#5eff8a' : '#ff5d8f'));
        if (shard.kind === 'gem') playGemSound(); else playExplosionSound();
      }
    }
    if (shard.alive && shard.y > 560) { // a shard that lands costs a life
      shard.alive = false; damagePlayer(state);
    } else if (shard.alive && state.player.invulnerableSeconds <= 0 && circlesCollide(shard, state.player, shard.radius, 20)) {
      shard.alive = false; damagePlayer(state);
    }
  }
  state.best = Math.max(state.best, state.score);
  void SCORE_PER_GEM;
}
function damagePlayer(state) {
  state.lives -= 1; playHurtSound();
  state.explosions.push(createExplosion(state.player.x, state.player.y, '#37e6ff'));
  state.player.invulnerableSeconds = 1.6;
  if (state.lives <= 0) state.mode = 'gameover';
}
