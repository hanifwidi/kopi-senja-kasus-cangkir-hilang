// Keyboard and pointer input. Mouse clicks and keyboard shortcuts call the same state
// actions: 1-5 trigger primary hotspots, K/L/C/W access bag items (or click slots),
// H toggles hotspot hints, R restarts, M mutes, Esc closes the letter or cancels selection.

export const ACTION_RESTART = 'restart';
export const ACTION_MUTE = 'mute';
export const ACTION_CLEAR = 'clear';
export const ACTION_HINTS = 'hints';

const HOTSPOT_KEYS = new Map([
  ['Digit1', 'cat'],
  ['Digit2', 'milk'],
  ['Digit3', 'jar'],
  ['Digit4', 'drawer'],
  ['Digit5', 'saucer'],
  ['Numpad1', 'cat'],
  ['Numpad2', 'milk'],
  ['Numpad3', 'jar'],
  ['Numpad4', 'drawer'],
  ['Numpad5', 'saucer'],
]);

export function createInput(stage, onHotspot, onAction) {
  const queue = [];

  window.addEventListener('keydown', (event) => {
    if (event.repeat) return;
    if (HOTSPOT_KEYS.has(event.code)) {
      onHotspot(HOTSPOT_KEYS.get(event.code));
      event.preventDefault();
    } else if (event.code === 'KeyW') {
      onAction({ type: 'select', id: 'milk' });
      event.preventDefault();
    } else if (event.code === 'KeyK') {
      onAction({ type: 'select', id: 'key' });
      event.preventDefault();
    } else if (event.code === 'KeyL') {
      onAction({ type: 'select', id: 'letter' });
      event.preventDefault();
    } else if (event.code === 'KeyH') {
      queue.push(ACTION_HINTS);
      event.preventDefault();
    } else if (event.code === 'KeyR') {
      queue.push(ACTION_RESTART);
      event.preventDefault();
    } else if (event.code === 'KeyM') {
      queue.push(ACTION_MUTE);
      event.preventDefault();
    } else if (event.code === 'Escape') {
      queue.push(ACTION_CLEAR);
      event.preventDefault();
    }
  });

  // Pointer clicks on the stage: deduction choices, close modal, hints toggle, sound toggle,
  // inventory slots, scene hotspots, and play-again button.
  stage.addEventListener('pointerdown', (event) => {
    const guessBtn = event.target.closest('[data-guess]');
    if (guessBtn) {
      onAction({ type: 'guess', id: guessBtn.dataset.guess });
      return;
    }
    if (event.target.closest('[data-close-letter]')) {
      queue.push(ACTION_CLEAR);
      return;
    }
    if (event.target.closest('[data-hints]')) {
      queue.push(ACTION_HINTS);
      return;
    }
    if (event.target.closest('[data-mute]')) {
      queue.push(ACTION_MUTE);
      return;
    }
    if (event.target.closest('[data-restart]')) {
      queue.push(ACTION_RESTART);
      return;
    }
    const slot = event.target.closest('[data-item]');
    if (slot) {
      onAction({ type: 'select', id: slot.dataset.item });
      return;
    }
    const hotspot = event.target.closest('[data-hotspot]');
    if (hotspot) {
      onHotspot(hotspot.dataset.hotspot);
    }
  });

  return {
    /** The queued one-shot actions since the last call. */
    takeActions() {
      return queue.splice(0, queue.length);
    },
  };
}
