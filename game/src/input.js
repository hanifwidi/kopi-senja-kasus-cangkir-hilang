// Keyboard and pointer input. Hotspot clicks and the 1/2/3 keys call the same handler, so
// keyboard and mouse play the identical game. K selects the Brass Key, L reads the Secret
// Letter, R restarts, M mutes, Esc clears the selected inventory item. One-shot key presses
// are queued as a small list the loop takes once, so a press between two frames is never lost
// and never counted twice.

export const ACTION_RESTART = 'restart';
export const ACTION_MUTE = 'mute';
export const ACTION_CLEAR = 'clear';

const HOTSPOT_KEYS = new Map([
  ['Digit1', 'cat'],
  ['Digit2', 'jar'],
  ['Digit3', 'drawer'],
  ['Numpad1', 'cat'],
  ['Numpad2', 'jar'],
  ['Numpad3', 'drawer'],
]);

export function createInput(stage, onHotspot, onAction) {
  const queue = [];

  window.addEventListener('keydown', (event) => {
    if (event.repeat) return;
    if (HOTSPOT_KEYS.has(event.code)) {
      onHotspot(HOTSPOT_KEYS.get(event.code));
      event.preventDefault();
    } else if (event.code === 'KeyK') {
      onAction({ type: 'select', id: 'key' });
      event.preventDefault();
    } else if (event.code === 'KeyL') {
      onAction({ type: 'select', id: 'letter' });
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

  // Clicks anywhere on the stage: a hotspot group (or anything inside it) fires its action;
  // an inventory slot selects/uses that item; the win panel's button restarts.
  stage.addEventListener('pointerdown', (event) => {
    const hotspot = event.target.closest('[data-hotspot]');
    if (hotspot) {
      onHotspot(hotspot.dataset.hotspot);
      return;
    }
    const slot = event.target.closest('[data-item]');
    if (slot) {
      onAction({ type: 'select', id: slot.dataset.item });
      return;
    }
    if (event.target.closest('[data-restart]')) {
      queue.push(ACTION_RESTART);
    }
  });

  return {
    /** The queued one-shot actions since the last call. */
    takeActions() {
      return queue.splice(0, queue.length);
    },
  };
}
