// Screenshot scenes behind ?shot=cover|start|letter|play|end, and the ?selftest=1 suite.
// Every shot drives the real state functions forward from a fresh game so each screenshot
// matches live gameplay byte-for-byte.
//
//   cover   hero frame: SUNSET COFFEE sign, worried Pakde, happy Oren with milk bowl & heart,
//           Clue + Milk + Key in Detective Bag, intriguing mystery line (no letter spoiler)
//   start   opening frame with hotspot hints cleanly displayed and empty Detective Bag
//   letter  drawer unlocked with starbursts + wax-sealed Secret Letter & 3 deduction choices
//   play    drawer freshly unlocked with wax-sealed envelope peeking out
//   end     case solved: Pakde smiling happily, 3 stars Master Sleuth, all 4 clues in bag

import {
  clearSelection,
  createState,
  getProgress,
  inspectProp,
  inspectSaucer,
  openDrawer,
  openSugarJar,
  petCat,
  restart,
  selectItem,
  submitGuess,
  takeMilk,
  talkToPakde,
  toggleHints,
  toggleMute,
} from './state.js';

/** Stage `state` to the named screenshot scene. */
export function stageShot(name, state) {
  restart(state);
  if (name === 'start') {
    toggleHints(state);
    return;
  }
  if (name === 'cover') {
    inspectSaucer(state);
    takeMilk(state);
    selectItem(state, 'milk');
    petCat(state);
    openSugarJar(state);
    return;
  }
  if (name === 'play' || name === 'letter' || name === 'end') {
    inspectSaucer(state);
    takeMilk(state);
    selectItem(state, 'milk');
    petCat(state);
    openSugarJar(state);
    selectItem(state, 'key');
    openDrawer(state);
    if (name === 'letter') selectItem(state, 'letter');
    if (name === 'end') {
      selectItem(state, 'letter');
      submitGuess(state, 'neighbor');
    }
  }
}

/**
 * Play the entire game through the real action functions and verify every rule and edge case.
 * Returns { pass, total, failures }.
 */
export function runSelfTest() {
  const failures = [];
  let total = 0;
  const check = (label, ok) => {
    total += 1;
    if (!ok) failures.push(label);
  };

  const state = createState();

  // 1. Fresh state checks.
  check('fresh: bag empty', !state.hasClue && !state.hasMilk && !state.hasKey && !state.hasLetter);
  check('fresh: intro line', state.dialogue.text.includes("Pakde's lucky coffee cup vanished"));

  // 2. Empty inventory slots cannot be selected or opened.
  check('bag: empty milk ignored', selectItem(state, 'milk') === null && state.selected === null);
  check('bag: empty key ignored', selectItem(state, 'key') === null && state.selected === null);
  check('bag: empty letter ignored', selectItem(state, 'letter') === null && !state.readingLetter);

  // 3. Environmental props and NPC dialogue work cleanly.
  check('pakde: worried intro', talkToPakde(state) === 'talk' && state.dialogue.text.includes('Oren'));
  check('menu: gives milk hint', inspectProp(state, 'menu') === 'inspect' && state.dialogue.text.includes('warm milk'));
  check('saucer: collects cinnamon clue', inspectSaucer(state) === 'found' && state.hasClue);
  check('clue: examinable in bag', selectItem(state, 'clue') === 'inspect' && state.dialogue.text.includes('Cinnamon'));

  // 4. Sugar jar cannot be bypassed before feeding Oren.
  check('jar: gated before Oren', openSugarJar(state) === 'no-clue' && !state.hasKey);

  // 5. Oren wants warm milk before giving his clue.
  check('cat: hungry greet', petCat(state) === 'greet' && state.orenHungry && !state.catPetted);
  check('milk: picked up from counter', takeMilk(state) === 'clink' && state.hasMilk);
  check('cat: asks to select milk', petCat(state) === 'need-select' && !state.catPetted);
  check('milk: select sets holding', selectItem(state, 'milk') === 'select' && state.selected === 'milk');
  check('cat: warm milk earns clue', petCat(state) === 'cat-happy' && state.catPetted && state.milkGiven);

  // 6. Sugar jar -> Brass Key -> Wooden Drawer -> Secret Letter.
  check('drawer: locked without key', openDrawer(state) === 'locked' && !state.drawerOpen);
  check('jar: reveals brass key', openSugarJar(state) === 'key-found' && state.hasKey);
  check('drawer: needs key selected', openDrawer(state) === 'need-select' && !state.drawerOpen);
  check('key: select sets holding', selectItem(state, 'key') === 'select' && state.selected === 'key');
  check('drawer: opens with key', openDrawer(state) === 'drawer-open' && state.drawerOpen && state.hasLetter);

  // 7. Secret Letter opens deduction modal; wrong guesses do not softlock; right guess wins.
  check('letter: opens deduction modal', selectItem(state, 'letter') === 'paper' && state.readingLetter);
  check('deduction: wrong guess retries', submitGuess(state, 'oren') === 'wrong' && !state.won && state.readingLetter);
  check('deduction: correct guess wins', submitGuess(state, 'neighbor') === 'won' && state.won && !state.readingLetter);
  check('pakde: joyful after win', talkToPakde(state) === 'talk' && state.dialogue.text.includes('cracked it'));
  check('progress: tracks all 4 clues', getProgress(state).clues === 4);

  // 8. Restart, Hints, Mute, and Esc clear work reliably.
  restart(state);
  check('restart: clean reset', !state.hasClue && !state.hasMilk && !state.hasKey && !state.won);
  check('hints: toggles on and off', toggleHints(state) === true && toggleHints(state) === false);
  check('mute: toggles on and off', toggleMute(state) === true && toggleMute(state) === false);
  takeMilk(state);
  selectItem(state, 'milk');
  clearSelection(state);
  check('esc: clears selection', state.selected === null);

  return { pass: failures.length === 0, total, failures };
}
