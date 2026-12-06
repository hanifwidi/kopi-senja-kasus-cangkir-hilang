// The game's state and every rule that changes it. Each action is a plain function on the
// state: the click handlers, the keyboard shortcuts, the screenshot staging and the self-test
// all play through these same functions, so a staged frame is what a real game looks like.

import { LINES } from './config.js';

/** A fresh game: opening scene, intro dialogue, empty bag. */
export function createState() {
  return {
    catGreeted: false,
    catPetted: false,
    hasKey: false,
    drawerOpen: false,
    hasLetter: false,
    won: false,
    selected: null,
    muted: false,
    dialogue: LINES.intro,
  };
}

/** Start over from the opening scene. */
export function restart(state) {
  const fresh = createState();
  fresh.muted = state.muted;
  Object.assign(state, fresh);
}

/**
 * Use or toggle an inventory item. Empty slots are ignored. Clicking the Secret Letter reads
 * it directly and solves the case; clicking the Brass Key selects or deselects it with a hint.
 */
export function selectItem(state, id) {
  if (id === 'letter') {
    if (!state.hasLetter) return null;
    return readLetter(state);
  }
  if (id === 'key') {
    if (!state.hasKey) return null;
    state.selected = state.selected === 'key' ? null : 'key';
    state.dialogue = state.selected === 'key' ? LINES.keySelected : LINES.keyDeselected;
    return 'select';
  }
  return null;
}

/** Clear the selected inventory item. */
export function clearSelection(state) {
  state.selected = null;
}

/** Flip the mute flag; the audio module reads it. */
export function toggleMute(state) {
  state.muted = !state.muted;
  return state.muted;
}

/**
 * Pet Oren. First pet: a greeting hinting to pet him again. Second pet: the heart appears and
 * Oren points toward the sugar jar. Later pets: a short repeat line.
 */
export function petCat(state) {
  if (!state.catGreeted) {
    state.catGreeted = true;
    state.dialogue = LINES.catGreet;
    return 'greet';
  }
  if (!state.catPetted) {
    state.catPetted = true;
    state.dialogue = LINES.catHint;
    return 'hint';
  }
  state.dialogue = LINES.catRepeat;
  return 'repeat';
}

/** Look inside the sugar jar: Raka only digs in after Oren points him there. */
export function openSugarJar(state) {
  if (state.hasKey) {
    state.dialogue = LINES.jarRepeat;
    return 'repeat';
  }
  if (!state.catPetted) {
    state.dialogue = LINES.jarNoClue;
    return 'no-clue';
  }
  state.hasKey = true;
  state.dialogue = LINES.jarFound;
  return 'found';
}

/**
 * Try the locked wooden drawer. Without the key it stays shut; with the key in the bag but
 * not selected, Raka is reminded to pick it first; with the key selected it opens, the
 * Secret Letter inside joins the bag, and gold starbursts mark the moment. Clicking an
 * already-open drawer reads the letter instead.
 */
export function openDrawer(state) {
  if (state.drawerOpen) {
    if (!state.won) return readLetter(state);
    state.dialogue = LINES.drawerRepeat;
    return 'repeat';
  }
  if (!state.hasKey) {
    state.dialogue = LINES.drawerLocked;
    return 'locked';
  }
  if (state.selected !== 'key') {
    state.dialogue = LINES.drawerNeedSelect;
    return 'need-select';
  }
  state.drawerOpen = true;
  state.hasLetter = true;
  state.selected = null;
  state.dialogue = LINES.drawerOpen;
  return 'opened';
}

/** Read the Secret Letter: the case is solved. */
export function readLetter(state) {
  if (!state.hasLetter || state.won) return 'repeat';
  state.won = true;
  state.selected = null;
  state.dialogue = LINES.letterRead;
  return 'won';
}

/** Talk to Pakde behind the counter. */
export function talkToPakde(state) {
  state.dialogue = state.won ? LINES.pakdeThanks : LINES.pakde;
  return 'talk';
}

/** Inspect the empty saucer where Pakde's cup used to be. */
export function inspectSaucer(state) {
  state.dialogue = LINES.saucer;
  return 'inspect';
}

/** Route a hotspot id to its action. */
export function actOnHotspot(state, id) {
  if (id === 'jar') return openSugarJar(state);
  if (id === 'drawer') return openDrawer(state);
  if (id === 'cat') return petCat(state);
  if (id === 'pakde') return talkToPakde(state);
  if (id === 'saucer') return inspectSaucer(state);
  return null;
}
