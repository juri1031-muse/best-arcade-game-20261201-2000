// All drawing: starfield sky, sentinel ship, shards, HUD and screens.
import { COLORS, VIEW_WIDTH, VIEW_HEIGHT } from './config.js';
export function drawStarfield(ctx, stars, elapsedSeconds) {
  const grad = ctx.createLinearGradient(0, 0, 0, VIEW_HEIGHT);
  grad.addColorStop(0, COLORS.skyTop); grad.addColorStop(1, COLORS.skyBottom);
  ctx.fillStyle = grad; ctx.fillRect(0, 0, VIEW_WIDTH, VIEW_HEIGHT);
  for (const star of stars) {
    const twinkle = 0.55 + 0.45 * Math.sin(elapsedSeconds * 2 + star.phase);
    ctx.globalAlpha = twinkle; ctx.fillStyle = COLORS.star;
    ctx.fillRect(star.x, (star.y + elapsedSeconds * star.speed) % VIEW_HEIGHT, star.size, star.size);
  }
  ctx.globalAlpha = 1;
  ctx.fillStyle = COLORS.ground; ctx.fillRect(0, VIEW_HEIGHT - 26, VIEW_WIDTH, 26);
  ctx.fillStyle = COLORS.shield; ctx.fillRect(0, VIEW_HEIGHT - 30, VIEW_WIDTH, 4);
}
export function drawPlayerShip(ctx, player) {
  if (player.invulnerableSeconds > 0 && Math.floor(player.invulnerableSeconds * 12) % 2 === 0) return;
  ctx.save(); ctx.translate(player.x, player.y);
  ctx.fillStyle = COLORS.player;
  ctx.beginPath(); ctx.moveTo(0, -20); ctx.lineTo(24, 14); ctx.lineTo(8, 8); ctx.lineTo(-8, 8); ctx.lineTo(-24, 14); ctx.closePath(); ctx.fill();
  ctx.fillStyle = COLORS.playerCore; ctx.beginPath(); ctx.arc(0, -2, 6, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = COLORS.accent; ctx.fillRect(-3, 14, 6, 10 + Math.random() * 6);
  ctx.restore();
}
export function drawBullet(ctx, bullet) {
  ctx.fillStyle = COLORS.bullet; ctx.beginPath(); ctx.arc(bullet.x, bullet.y, bullet.radius, 0, Math.PI * 2); ctx.fill();
  ctx.fillRect(bullet.x - 2, bullet.y, 4, 14);
}
export function drawShard(ctx, shard) {
  ctx.save(); ctx.translate(shard.x, shard.y); ctx.rotate(shard.spin);
  if (shard.kind === 'gem') {
    ctx.fillStyle = COLORS.gem; ctx.beginPath();
    ctx.moveTo(0, -14); ctx.lineTo(11, 0); ctx.lineTo(0, 14); ctx.lineTo(-11, 0); ctx.closePath(); ctx.fill();
  } else if (shard.kind === 'comet') {
    ctx.fillStyle = COLORS.comet; ctx.beginPath(); ctx.arc(0, 0, 13, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = COLORS.accent; ctx.fillRect(-3, -34, 6, 22);
  } else {
    ctx.fillStyle = COLORS.shard; ctx.beginPath();
    for (let i = 0; i < 6; i++) { const a = (i / 6) * Math.PI * 2; const r = i % 2 === 0 ? 20 : 11; ctx.lineTo(Math.cos(a) * r, Math.sin(a) * r); }
    ctx.closePath(); ctx.fill();
    ctx.fillStyle = '#ffffff'; ctx.beginPath(); ctx.arc(0, 0, 5, 0, Math.PI * 2); ctx.fill();
  }
  ctx.restore();
}
export function drawExplosion(ctx, explosion) {
  const t = explosion.age / explosion.life;
  ctx.globalAlpha = 1 - t; ctx.strokeStyle = explosion.color; ctx.lineWidth = 4;
  ctx.beginPath(); ctx.arc(explosion.x, explosion.y, 8 + t * 42, 0, Math.PI * 2); ctx.stroke();
  ctx.globalAlpha = 1;
}
export function drawHud(ctx, state) {
  ctx.fillStyle = 'rgba(5,6,26,0.72)'; ctx.fillRect(0, 0, VIEW_WIDTH, 54);
  ctx.fillStyle = COLORS.accent; ctx.font = 'bold 26px monospace'; ctx.textAlign = 'center';
  ctx.fillText(`SCORE ${String(state.score).padStart(6, '0')}`, VIEW_WIDTH / 2, 37);
  ctx.fillStyle = COLORS.text; ctx.font = 'bold 19px monospace'; ctx.textAlign = 'left';
  ctx.fillText(`WAVE ${state.wave}`, 18, 37);
  ctx.textAlign = 'right';
  ctx.fillText(`LIVES ${'♥'.repeat(Math.max(0, state.lives))}`, VIEW_WIDTH - 18, 37);
  ctx.textAlign = 'left'; ctx.font = '15px monospace'; ctx.fillStyle = '#b9c2ff';
  ctx.fillText(`BEST ${String(state.best).padStart(6, '0')}`, 18, 76);
}
export function drawCenteredTitle(ctx, title, subtitle, footer) {
  ctx.textAlign = 'center';
  ctx.fillStyle = COLORS.accent; ctx.font = 'bold 64px monospace';
  ctx.fillText(title, VIEW_WIDTH / 2, 218);
  ctx.fillStyle = COLORS.text; ctx.font = '24px monospace';
  ctx.fillText(subtitle, VIEW_WIDTH / 2, 268);
  ctx.font = '20px monospace'; ctx.fillStyle = '#b9c2ff';
  ctx.fillText(footer, VIEW_WIDTH / 2, 452);
  ctx.textAlign = 'left';
}
