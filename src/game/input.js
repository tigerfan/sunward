// Keyboard + pointer input. Gameplay state lives in main; one-shot actions are
// forwarded to handlers so main can decide based on title/pause state.

export function createInput(canvas, handlers = {}) {
  const down = new Set();
  let dragging = false;
  let lastX = 0;
  let lastY = 0;
  let pointerId = null;
  let accumulatedLookX = 0;
  let accumulatedLookY = 0;
  let wheelDelta = 0;
  let touchSteer = 0; // -1..1 from touch zones
  let touchThrottle = 0;
  let usingTouch = false;

  const preventCodes = new Set([
    'ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'Space',
  ]);

  function isTypingTarget(e) {
    const t = e.target;
    if (!t || !t.tagName) return false;
    const tag = t.tagName.toUpperCase();
    return tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT' || t.isContentEditable;
  }

  function onKeyDown(e) {
    if (isTypingTarget(e)) return;
    const code = e.code;
    const tag = (e.target && e.target.tagName ? e.target.tagName.toUpperCase() : '');
    const interactive = tag === 'BUTTON' || tag === 'A' || tag === 'SELECT' || tag === 'INPUT';
    if (preventCodes.has(code) && !interactive) e.preventDefault();
    if (e.repeat) return;
    down.add(code);
    handlers.onKeyDown?.(code, e);
  }

  function onKeyUp(e) {
    down.delete(e.code);
  }

  function clearKeys() {
    down.clear();
  }

  function onPointerDown(e) {
    if (e.button !== undefined && e.button !== 0 && e.pointerType === 'mouse') return;
    if (dragging) return;
    dragging = true;
    pointerId = e.pointerId;
    lastX = e.clientX;
    lastY = e.clientY;
    if (e.pointerType === 'touch') usingTouch = true;
    try { canvas.setPointerCapture(e.pointerId); } catch { /* ignore */ }
    canvas.classList.add('is-dragging');
    handlers.onDragStart?.();
  }

  function onPointerMove(e) {
    if (!dragging || e.pointerId !== pointerId) return;
    const dx = e.clientX - lastX;
    const dy = e.clientY - lastY;
    lastX = e.clientX;
    lastY = e.clientY;
    accumulatedLookX += dx;
    accumulatedLookY += dy;
    handlers.onLook?.(dx, dy);
  }

  function endDrag(e) {
    if (!dragging || (e && e.pointerId !== pointerId)) return;
    dragging = false;
    pointerId = null;
    canvas.classList.remove('is-dragging');
    handlers.onDragEnd?.();
  }

  function onWheel(e) {
    e.preventDefault();
    wheelDelta += e.deltaY;
    handlers.onZoom?.(e.deltaY);
  }

  function onContextMenu(e) { e.preventDefault(); }

  window.addEventListener('keydown', onKeyDown, { passive: false });
  window.addEventListener('keyup', onKeyUp);
  window.addEventListener('blur', clearKeys);
  canvas.addEventListener('pointerdown', onPointerDown);
  window.addEventListener('pointermove', onPointerMove);
  window.addEventListener('pointerup', endDrag);
  window.addEventListener('pointercancel', endDrag);
  canvas.addEventListener('wheel', onWheel, { passive: false });
  canvas.addEventListener('contextmenu', onContextMenu);

  function hold(...codes) {
    for (const c of codes) if (down.has(c)) return true;
    return false;
  }

  return {
    isDown: (code) => down.has(code),
    get throttle() { return (hold('KeyW', 'ArrowUp') || touchThrottle > 0.2) ? 1 : 0; },
    get brake() { return (hold('KeyS', 'ArrowDown') || touchThrottle < -0.2) ? 1 : 0; },
    get steer() {
      let s = 0;
      if (hold('KeyA', 'ArrowLeft')) s -= 1;
      if (hold('KeyD', 'ArrowRight')) s += 1;
      return s + touchSteer;
    },
    get boost() { return hold('ShiftLeft', 'ShiftRight'); },
    get touchActive() { return usingTouch; },
    setTouchControl({ steer = 0, throttle = 0 }) { touchSteer = steer; touchThrottle = throttle; },
    consumeLook() {
      const r = { x: accumulatedLookX, y: accumulatedLookY };
      accumulatedLookX = 0;
      accumulatedLookY = 0;
      return r;
    },
    consumeWheel() {
      const d = wheelDelta;
      wheelDelta = 0;
      return d;
    },
    clearKeys,
    dispose() {
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('keyup', onKeyUp);
      window.removeEventListener('blur', clearKeys);
      canvas.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerup', endDrag);
      window.removeEventListener('pointercancel', endDrag);
      canvas.removeEventListener('wheel', onWheel);
      canvas.removeEventListener('contextmenu', onContextMenu);
    },
  };
}
