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

/** Pick up (or put down) an inventory item. */
export function selectItem(state, id) {
  state.selected = state.selected === id ? null : id;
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
 * Pet Oren. First pet: a greeting. Second pet: the heart appears and Oren gives the hint.
 * Later pets: a short repeat line.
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

/** Look inside the sugar jar: the Brass Key is hidden in the sugar. */
export function openSugarJar(state) {
  if (state.hasKey) {
    state.dialogue = LINES.jarRepeat;
    return 'repeat';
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
  state.dialogue = LINES.letterRead;
  return 'won';
}

/** Route a hotspot id to its action. */
export function actOnHotspot(state, id) {
  if (id === 'jar') return openSugarJar(state);
  if (id === 'drawer') return openDrawer(state);
  if (id === 'cat') return petCat(state);
  return null;
}
