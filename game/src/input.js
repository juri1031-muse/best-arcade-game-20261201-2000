// Keyboard and mouse input: arrows / A-D move, Space or click fires.
export function createInputState() {
  return { left: false, right: false, fire: false, startPressed: false };
}
export function bindKeyboardInput(input, onStart) {
  const setKey = (code, down) => {
    if (code === 'ArrowLeft' || code === 'KeyA') input.left = down;
    if (code === 'ArrowRight' || code === 'KeyD') input.right = down;
    if (code === 'Space') { input.fire = down; if (down) onStart(); }
    if (code === 'Enter' && down) onStart();
  };
  window.addEventListener('keydown', (event) => { setKey(event.code, true); if (event.code === 'Space') event.preventDefault(); });
  window.addEventListener('keyup', (event) => setKey(event.code, false));
}
export function bindPointerInput(input, canvas, onStart) {
  canvas.addEventListener('pointermove', (event) => {
    const rect = canvas.getBoundingClientRect();
    input.pointerX = ((event.clientX - rect.left) / rect.width) * canvas.width;
  });
  canvas.addEventListener('pointerdown', () => { input.fire = true; onStart(); });
  window.addEventListener('pointerup', () => { input.fire = false; });
}
