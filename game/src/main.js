// Entry point: wires canvas, input, the state machine and the render loop.
import { VIEW_WIDTH, VIEW_HEIGHT } from './config.js';
import { createInputState, bindKeyboardInput, bindPointerInput } from './input.js';
import { createGameState, startRun, updateGame } from './game.js';
import { drawStarfield, drawPlayerShip, drawBullet, drawShard, drawExplosion, drawHud, drawCenteredTitle } from './render.js';
import { buildScreenshotScene, makeStars } from './shots.js';
import { describeWave } from './waves.js';
import { createSeededRandom } from './random.js';
const canvas = document.getElementById('game-canvas');
const ctx = canvas.getContext('2d');
canvas.width = VIEW_WIDTH; canvas.height = VIEW_HEIGHT;
const input = createInputState();
const state = createGameState();
state.stars = makeStars(createSeededRandom(7));
const params = new URLSearchParams(window.location.search);
if (params.get('shot')) buildScreenshotScene(state, params.get('shot'), Number(params.get('seed') || 1));
function tryStart() { if (state.mode === 'title' || state.mode === 'gameover') startRun(state); }
bindKeyboardInput(input, tryStart);
bindPointerInput(input, canvas, tryStart);
canvas.addEventListener('click', tryStart);
function renderFrame() {
  drawStarfield(ctx, state.stars, state.elapsed);
  for (const shard of state.shards) drawShard(ctx, shard);
  for (const bullet of state.bullets) drawBullet(ctx, bullet);
  for (const explosion of state.explosions) drawExplosion(ctx, explosion);
  if (state.mode !== 'title') drawPlayerShip(ctx, state.player);
  drawHud(ctx, state);
  if (state.mode === 'title') {
    drawCenteredTitle(ctx, 'STARFALL SENTINEL', 'Blast the falling star-shards. Guard the shield line!', 'CLICK or press SPACE to launch — move with ← → / A D, fire with SPACE');
    ctx.textAlign = 'center'; ctx.fillStyle = '#5eff8a'; ctx.font = '19px monospace';
    ctx.fillText('Pink shards 100 · Comets 250 · Green gems 400 · Close-range bonus +50', VIEW_WIDTH / 2, 330);
    ctx.fillText(describeWave(1), VIEW_WIDTH / 2, 366); ctx.textAlign = 'left';
  }
  if (state.mode === 'gameover') {
    ctx.fillStyle = 'rgba(5,6,26,0.66)'; ctx.fillRect(0, 120, VIEW_WIDTH, 300);
    drawCenteredTitle(ctx, 'GAME OVER', `FINAL SCORE ${state.score}`, `You reached ${describeWave(state.wave)} — CLICK or press SPACE to play again`);
  }
}
let lastTime = performance.now();
function loop(now) {
  const deltaSeconds = Math.min(0.05, (now - lastTime) / 1000); lastTime = now;
  if (!params.get('shot')) updateGame(state, input, deltaSeconds);
  else state.elapsed += deltaSeconds;
  renderFrame();
  requestAnimationFrame(loop);
}
requestAnimationFrame(loop);
