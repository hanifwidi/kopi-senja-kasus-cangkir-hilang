// The screenshot scenes behind ?shot=start|clue|play|end, and the ?selftest=1 check. Each
// scene plays the real action functions forward from a fresh state, so the frame is what a
// real game looks like at that moment and the same seed always gives the same frame.
//
//   start  opening scene, intro dialogue, empty bag
//   clue   after petting Oren twice: the heart shows and the hint is on screen
//   play   mid-game, richest frame: key and letter in the bag, drawer open with the letter
//          visible, all three rings bold, Pakde smiling, Oren awake with the heart
//   end    the case solved: the win panel over the scene

import { createState, openDrawer, openSugarJar, petCat, readLetter, restart, selectItem, toggleMute, clearSelection } from './state.js';

/** Set `state` to the named scene and return the dialogue the frame should show. */
export function stageShot(name, state) {
  restart(state);
  if (name === 'clue') {
    petCat(state);
    petCat(state);
    return;
  }
  if (name === 'play' || name === 'end') {
    petCat(state);
    petCat(state);
    openSugarJar(state);
    selectItem(state, 'key');
    openDrawer(state);
    if (name === 'end') readLetter(state);
  }
}

/**
 * Play the whole game through the real action functions and check the state after each
 * step. Returns { pass, total, failures } — about ten checks of the full puzzle chain.
 */
export function runSelfTest() {
  const failures = [];
  let total = 0;
  const check = (label, ok) => {
    total += 1;
    if (!ok) failures.push(label);
  };

  const state = createState();

  // 1. A fresh game: empty bag, intro dialogue, nothing solved.
  check('fresh: bag empty', !state.hasKey && !state.hasLetter);
  check('fresh: intro dialogue', state.dialogue.text.includes("Pakde's coffee cup is gone"));

  // 2. First pet: the greeting, no hint yet.
  petCat(state);
  check('cat: first pet greets', state.dialogue.text.startsWith('Meow~') && !state.catPetted);

  // 3. Second pet: the heart appears and the hint names the sugar jar.
  petCat(state);
  check('cat: second pet hints', state.catPetted && state.dialogue.text.includes('sugar jar'));

  // 4. The drawer is locked before the key is found.
  check('drawer: locked without key', openDrawer(state) === 'locked' && !state.drawerOpen);

  // 5. The sugar jar hides the Brass Key.
  check('jar: key found', openSugarJar(state) === 'found' && state.hasKey);

  // 6. The key must be selected before the drawer will open.
  check('drawer: needs key selected', openDrawer(state) === 'need-select' && !state.drawerOpen);

  // 7. Key selected, drawer opens, the Secret Letter joins the bag.
  selectItem(state, 'key');
  check('drawer: opens with key', openDrawer(state) === 'opened' && state.drawerOpen && state.hasLetter);

  // 8. Reading the letter solves the case.
  check('letter: case solved', readLetter(state) === 'won' && state.won);

  // 9. Restart returns to the opening scene.
  restart(state);
  check('restart: fresh again', !state.hasKey && !state.hasLetter && !state.won && state.dialogue.text.includes("Pakde's coffee cup is gone"));

  // 10. Mute flips, and Esc (clear selection) empties it.
  const muted = toggleMute(state);
  check('mute: flips', muted === true && toggleMute(state) === false);
  selectItem(state, 'key');
  clearSelection(state);
  check('select: clears', state.selected === null);

  return { pass: failures.length === 0, total, failures };
}
