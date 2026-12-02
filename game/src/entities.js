// Entities: the sentinel ship, its bolts, falling shards, comets and gems.
import { VIEW_WIDTH, VIEW_HEIGHT } from './config.js';
export function createPlayer() {
  return { x: VIEW_WIDTH / 2, y: VIEW_HEIGHT - 64, width: 46, height: 30, cooldown: 0, invulnerableSeconds: 0 };
}
export function movePlayer(player, input, deltaSeconds, speed) {
  if (input.left) player.x -= speed * deltaSeconds;
  if (input.right) player.x += speed * deltaSeconds;
  if (typeof input.pointerX === 'number') player.x += (input.pointerX - player.x) * Math.min(1, deltaSeconds * 10);
  player.x = Math.max(30, Math.min(VIEW_WIDTH - 30, player.x));
  player.cooldown = Math.max(0, player.cooldown - deltaSeconds);
  player.invulnerableSeconds = Math.max(0, player.invulnerableSeconds - deltaSeconds);
}
export function createBullet(x, y) { return { x, y, radius: 5, alive: true }; }
export function createShard(x, speed, kind) {
  return { x, y: -30, radius: kind === 'gem' ? 13 : 19, speed, kind, wobblePhase: x * 0.7, alive: true, spin: 0 };
}
export function updateBullets(bullets, deltaSeconds, bulletSpeed) {
  for (const b of bullets) { b.y -= bulletSpeed * deltaSeconds; if (b.y < -12) b.alive = false; }
}
export function updateShards(shards, deltaSeconds, elapsedSeconds) {
  for (const s of shards) {
    s.y += s.speed * deltaSeconds;
    s.x += Math.sin(elapsedSeconds * 2 + s.wobblePhase) * 22 * deltaSeconds;
    s.spin += deltaSeconds * 2.4;
    if (s.y > VIEW_HEIGHT + 40) s.alive = false;
  }
}
export function circlesCollide(a, b, radiusA, radiusB) {
  const dx = a.x - b.x; const dy = a.y - b.y;
  return dx * dx + dy * dy < (radiusA + radiusB) * (radiusA + radiusB);
}
export function createExplosion(x, y, color) { return { x, y, color, age: 0, life: 0.45 }; }
export function updateExplosions(explosions, deltaSeconds) {
  for (const e of explosions) e.age += deltaSeconds;
  return explosions.filter((e) => e.age < e.life);
}
