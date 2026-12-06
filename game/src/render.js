// Drawing only: takes the current state and updates the inline SVG scene, bottom HUD,
// hotspot hints, Secret Letter deduction modal, and Case Solved panel.

import { ITEMS, WIN } from './config.js';
import { getProgress } from './state.js';

export function createRenderer() {
  const pakde = document.getElementById('pakde');
  const milkPitcher = document.getElementById('milk-pitcher');
  const saucer = document.getElementById('saucer');
  const jar = document.getElementById('jar');
  const oren = document.getElementById('oren');
  const heart = document.getElementById('heart');
  const orenBowl = document.getElementById('oren-bowl');
  const drawer = document.getElementById('drawer');

  const sparkSaucer = document.getElementById('spark-saucer');
  const sparkMilk = document.getElementById('spark-milk');
  const sparkCat = document.getElementById('spark-cat');
  const sparkJar = document.getElementById('spark-jar');
  const sparkDrawer = document.getElementById('spark-drawer');

  const hintCat = document.getElementById('hint-cat');
  const hintMilk = document.getElementById('hint-milk');
  const hintJar = document.getElementById('hint-jar');
  const hintDrawer = document.getElementById('hint-drawer');
  const hintSaucer = document.getElementById('hint-saucer');

  const speaker = document.getElementById('speaker');
  const line = document.getElementById('line');
  const holdingTag = document.getElementById('holding-tag');

  const slotClue = document.getElementById('slot-clue');
  const slotMilk = document.getElementById('slot-milk');
  const slotKey = document.getElementById('slot-key');
  const slotLetter = document.getElementById('slot-letter');

  const hintsBtn = document.getElementById('btn-hints');
  const soundBtn = document.getElementById('sound-state');

  const letterModal = document.getElementById('letter-modal');
  const letterFeedback = document.getElementById('letter-feedback');

  const winPanel = document.getElementById('win-panel');
  const winStars = document.getElementById('win-stars');
  const winRank = document.getElementById('win-rank');
  const winText = document.getElementById('win-text');
  const status = document.getElementById('status');

  function setSlot(slot, filled, selected, used) {
    slot.classList.toggle('filled', filled);
    slot.classList.toggle('empty', !filled);
    slot.classList.toggle('selected', filled && selected && !used);
    slot.classList.toggle('used', filled && used);
  }

  function setHidden(el, hide) {
    if (el) el.classList.toggle('hide', hide);
  }

  /** Paint one frame of state. */
  function render(state) {
    document.body.classList.toggle('show-hints', state.showHints);
    document.body.classList.toggle('holding-item', Boolean(state.selected));

    pakde.classList.toggle('happy', state.won);
    milkPitcher.classList.toggle('taken', state.hasMilk);
    saucer.classList.toggle('inspected', state.hasClue);
    saucer.classList.toggle('solved', state.won);
    jar.classList.toggle('opened', state.hasKey);
    oren.classList.toggle('happy', state.catPetted);
    heart.classList.toggle('show', state.catPetted);
    orenBowl.classList.toggle('show', state.milkGiven);
    drawer.classList.toggle('open', state.drawerOpen);

    // Subtle glints guide the player toward active leads without cluttering completed spots.
    setHidden(sparkSaucer, state.hasClue || state.won);
    setHidden(sparkMilk, state.hasMilk || state.won);
    setHidden(sparkCat, state.catPetted || state.won);
    setHidden(sparkJar, !state.catPetted || state.hasKey || state.won);
    setHidden(sparkDrawer, !state.hasKey || state.drawerOpen || state.won);

    // Hint-mode rings also dim out when a hotspot's role is finished.
    hintSaucer?.classList.toggle('done', state.hasClue);
    hintMilk?.classList.toggle('done', state.hasMilk);
    hintCat?.classList.toggle('done', state.catPetted);
    hintJar?.classList.toggle('done', state.hasKey);
    hintDrawer?.classList.toggle('done', state.won);

    speaker.textContent = state.dialogue.speaker;
    line.textContent = state.dialogue.text;

    if (state.selected && ITEMS[state.selected]) {
      holdingTag.textContent = `Using: ${ITEMS[state.selected].name} (click target or Esc)`;
      holdingTag.hidden = false;
    } else {
      holdingTag.hidden = true;
    }

    setSlot(slotClue, state.hasClue, false, false);
    setSlot(slotMilk, state.hasMilk, state.selected === 'milk', state.milkGiven);
    setSlot(slotKey, state.hasKey, state.selected === 'key', state.drawerOpen);
    setSlot(slotLetter, state.hasLetter, false, state.won);

    hintsBtn.textContent = state.showHints ? 'Hints: ON (H)' : 'Hints (H)';
    hintsBtn.classList.toggle('active', state.showHints);
    soundBtn.textContent = state.muted ? 'Sound: off (M)' : 'Sound: on (M)';

    letterModal.hidden = !state.readingLetter;
    letterFeedback.textContent = state.guessFeedback;
    letterFeedback.hidden = !state.guessFeedback;

    if (state.won) {
      const progress = getProgress(state);
      winStars.textContent = progress.stars;
      winRank.textContent = `${progress.rank} • ${progress.clues}/${progress.total} Clues • ${state.moves} Actions`;
      winText.textContent = WIN.text;
      winPanel.hidden = false;
    } else {
      winPanel.hidden = true;
    }

    status.textContent = `${state.dialogue.speaker}: ${state.dialogue.text}`;
  }

  return { render };
}
