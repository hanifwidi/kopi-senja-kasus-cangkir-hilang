// The screenshot scenes behind ?shot=cover|start|clue|play|end, and the ?selftest=1 check.
// Each scene plays the real action functions forward from a fresh state, so the frame is what
// a real game looks like at that moment and the same seed always gives the same frame.
//
//   cover  mid-investigation hook: Oren has the heart, Brass Key is in the bag, Wooden Drawer
//          is still locked and glowing — intriguing without spoiling the secret letter
//   start  opening scene, intro dialogue, empty bag
//   clue   after petting Oren twice: the heart shows and the hint points to the sugar jar
//   play   drawer unlocked with the secret letter peeking out and gold starbursts
//   end    the case solved: the win panel over the scene

import {
  clearSelection,
  createState,
  inspectSaucer,
  openDrawer,
  openSugarJar,
  petCat,
  restart,
  selectItem,
  talkToPakde,
  toggleMute,
} from './state.js';

/** Set `state` to the named scene. */
export function stageShot(name, state) {
  restart(state);
  if (name === 'clue') {
    petCat(state);
    petCat(state);
    return;
  }
  if (name === 'cover') {
    petCat(state);
    petCat(state);
    openSugarJar(state);
    return;
  }
  if (name === 'play' || name === 'end') {
    petCat(state);
    petCat(state);
    openSugarJar(state);
    selectItem(state, 'key');
    openDrawer(state);
    if (name === 'end') selectItem(state, 'letter');
  }
}

/**
 * Play the whole game through the real action functions and check the state after each
 * step. Returns { pass, total, failures } — full coverage of the puzzle chain and edge cases.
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
  check('fresh: intro dialogue', state.dialogue.text.includes("Pakde's lucky coffee cup is gone"));

  // 2. Clicking empty inventory slots does nothing.
  check('bag: empty key ignored', selectItem(state, 'key') === null && state.selected === null);
  check('bag: empty letter ignored', selectItem(state, 'letter') === null && !state.won);

  // 3. Talking to Pakde and inspecting the saucer give helpful feedback.
  check('pakde: points to Oren', talkToPakde(state) === 'talk' && state.dialogue.text.includes('Oren'));
  check('saucer: warm ring clue', inspectSaucer(state) === 'inspect' && state.dialogue.text.includes('saucer'));

  // 4. Sugar jar cannot be bypassed before Oren gives the clue.
  check('jar: gated before Oren clue', openSugarJar(state) === 'no-clue' && !state.hasKey);

  // 5. First pet: greeting hinting to pet again, no heart yet.
  petCat(state);
  check('cat: first pet greets', state.dialogue.text.startsWith('Meow~') && !state.catPetted);

  // 6. Second pet: the heart appears and the hint names the sugar jar.
  petCat(state);
  check('cat: second pet hints', state.catPetted && state.dialogue.text.includes('sugar jar'));

  // 7. The drawer is locked before the key is found.
  check('drawer: locked without key', openDrawer(state) === 'locked' && !state.drawerOpen);

  // 8. The sugar jar hides the Brass Key once Oren points there.
  check('jar: key found', openSugarJar(state) === 'found' && state.hasKey);

  // 9. The key must be selected before the drawer will open.
  check('drawer: needs key selected', openDrawer(state) === 'need-select' && !state.drawerOpen);

  // 10. Key selected, drawer opens, the Secret Letter joins the bag.
  selectItem(state, 'key');
  check('drawer: opens with key', openDrawer(state) === 'opened' && state.drawerOpen && state.hasLetter);

  // 11. Clicking the Secret Letter in the bag solves the case.
  check('letter: bag click solves case', selectItem(state, 'letter') === 'won' && state.won);

  // 12. Restart returns to the opening scene.
  restart(state);
  check('restart: fresh again', !state.hasKey && !state.hasLetter && !state.won && state.dialogue.text.includes("Pakde's lucky coffee cup is gone"));

  // 13. Mute flips, and Esc (clear selection) empties it.
  const muted = toggleMute(state);
  check('mute: flips', muted === true && toggleMute(state) === false);
  petCat(state);
  petCat(state);
  openSugarJar(state);
  selectItem(state, 'key');
  clearSelection(state);
  check('select: clears', state.selected === null);

  return { pass: failures.length === 0, total, failures };
}
