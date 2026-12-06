// Drawing only: the game's state in, the page updated. The painted scene lives in
// index.html as inline SVG; this module toggles its dynamic pieces (the heart, the drawer,
// the starbursts, completed rings), the dialogue line, the bag slots and the win panel.

import { WIN } from './config.js';

export function createRenderer() {
  const heart = document.getElementById('heart');
  const drawer = document.getElementById('drawer');
  const ringCat = document.querySelector('.ring[data-hotspot="cat"]');
  const ringJar = document.querySelector('.ring[data-hotspot="jar"]');
  const ringDrawer = document.querySelector('.ring[data-hotspot="drawer"]');
  const speaker = document.getElementById('speaker');
  const line = document.getElementById('line');
  const slotKey = document.getElementById('slot-key');
  const slotLetter = document.getElementById('slot-letter');
  const winPanel = document.getElementById('win-panel');
  const winText = document.getElementById('win-text');
  const soundState = document.getElementById('sound-state');
  const status = document.getElementById('status');

  function setSlot(slot, filled, selected) {
    slot.classList.toggle('filled', filled);
    slot.classList.toggle('empty', !filled);
    slot.classList.toggle('selected', filled && selected);
  }

  /** Paint one frame of state. */
  function render(state) {
    heart.classList.toggle('show', state.catPetted);
    drawer.classList.toggle('open', state.drawerOpen);
    ringCat?.classList.toggle('done', state.catPetted);
    ringJar?.classList.toggle('done', state.hasKey);
    ringDrawer?.classList.toggle('done', state.won);
    speaker.textContent = state.dialogue.speaker;
    line.textContent = state.dialogue.text;
    setSlot(slotKey, state.hasKey, state.selected === 'key');
    setSlot(slotLetter, state.hasLetter, state.selected === 'letter');
    soundState.textContent = state.muted ? 'Sound: off' : 'Sound: on';
    if (state.won) {
      winText.textContent = WIN.text;
      winPanel.hidden = false;
    } else {
      winPanel.hidden = true;
    }
    status.textContent = `${state.dialogue.speaker}: ${state.dialogue.text}`;
  }

  return { render };
}
