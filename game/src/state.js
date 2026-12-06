// The game's state and every rule that changes it. Every click handler, keyboard shortcut,
// screenshot scene, and self-test calls these exact functions so staged shots match live play.

import { LETTER, LINES } from './config.js';

/** A fresh game: worried Pakde, empty bag, intro line. */
export function createState() {
  return {
    hasClue: false,
    orenHungry: false,
    catGreeted: false,
    hasMilk: false,
    milkGiven: false,
    catPetted: false,
    hasKey: false,
    drawerOpen: false,
    hasLetter: false,
    readingLetter: false,
    wrongGuesses: 0,
    guessFeedback: '',
    moves: 0,
    won: false,
    showHints: false,
    selected: null,
    muted: false,
    dialogue: LINES.intro,
  };
}

/** Start over from the opening scene, preserving mute preference. */
export function restart(state) {
  const fresh = createState();
  fresh.muted = state.muted;
  Object.assign(state, fresh);
}

/** Toggle the hotspot-hint overlay (H key or Hints button). */
export function toggleHints(state) {
  state.showHints = !state.showHints;
  return state.showHints;
}

/** Clear any active inventory selection or close the letter modal. */
export function clearSelection(state) {
  if (state.readingLetter) {
    state.readingLetter = false;
    state.guessFeedback = '';
    return 'closed';
  }
  if (state.selected) {
    state.selected = null;
    state.dialogue = LINES.itemDeselected;
    return 'cleared';
  }
  return null;
}

/** Flip the mute flag; the audio module reads it. */
export function toggleMute(state) {
  state.muted = !state.muted;
  return state.muted;
}

/**
 * Use, examine, or toggle an inventory item. Empty slots are ignored.
 * Clue examines evidence; Milk and Key toggle selection (while active); Letter opens deduction.
 */
export function selectItem(state, id) {
  if (id === 'clue') {
    if (!state.hasClue) return null;
    state.selected = null;
    state.dialogue = LINES.clueExamine;
    return 'inspect';
  }
  if (id === 'milk') {
    if (!state.hasMilk) return null;
    if (state.milkGiven) {
      state.selected = null;
      state.dialogue = LINES.milkUsed;
      return 'repeat';
    }
    state.selected = state.selected === 'milk' ? null : 'milk';
    state.dialogue = state.selected === 'milk' ? LINES.milkSelected : LINES.itemDeselected;
    return 'select';
  }
  if (id === 'key') {
    if (!state.hasKey) return null;
    if (state.drawerOpen) {
      state.selected = null;
      state.dialogue = LINES.keyUsed;
      return 'repeat';
    }
    state.selected = state.selected === 'key' ? null : 'key';
    state.dialogue = state.selected === 'key' ? LINES.keySelected : LINES.itemDeselected;
    return 'select';
  }
  if (id === 'letter') {
    if (!state.hasLetter) return null;
    if (state.won) {
      state.dialogue = LINES.letterSolved;
      return 'repeat';
    }
    state.selected = null;
    state.readingLetter = true;
    state.guessFeedback = '';
    state.dialogue = LINES.letterOpened;
    return 'paper';
  }
  return null;
}

/** Inspect the empty saucer: collects the Cinnamon Clue on first look. */
export function inspectSaucer(state) {
  state.moves += 1;
  if (!state.hasClue) {
    state.hasClue = true;
    state.dialogue = LINES.saucerFound;
    return 'found';
  }
  state.dialogue = LINES.saucerRepeat;
  return 'inspect';
}

/** Take the Warm Milk pitcher from the counter. */
export function takeMilk(state) {
  state.moves += 1;
  if (!state.hasMilk) {
    state.hasMilk = true;
    state.dialogue = LINES.milkTaken;
    return 'clink';
  }
  state.dialogue = LINES.milkEmpty;
  return 'repeat';
}

/**
 * Interact with Oren the Cat. Without warm milk he stays hungry and hints at the counter;
 * offering selected Warm Milk feeds him, triggers the heart + happy eyes, and reveals the Sugar Jar lead.
 */
export function petCat(state) {
  state.moves += 1;
  if (state.catPetted) {
    state.dialogue = LINES.catRepeat;
    return 'repeat';
  }
  if (state.selected === 'milk' && state.hasMilk && !state.milkGiven) {
    state.milkGiven = true;
    state.catPetted = true;
    state.selected = null;
    state.dialogue = LINES.catFed;
    return 'cat-happy';
  }
  state.orenHungry = true;
  if (state.hasMilk && !state.milkGiven) {
    state.dialogue = LINES.catNeedSelectMilk;
    return 'need-select';
  }
  if (!state.catGreeted) {
    state.catGreeted = true;
    state.dialogue = LINES.catGreet;
    return 'greet';
  }
  state.dialogue = LINES.catStillHungry;
  return 'greet';
}

/** Look inside the sugar jar: Raka only finds the Brass Key after Oren points him there. */
export function openSugarJar(state) {
  state.moves += 1;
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
  return 'key-found';
}

/**
 * Try the locked wooden drawer. Requires Brass Key selected in bag to unlock and reveal
 * the Secret Letter; clicking an open drawer opens the letter modal.
 */
export function openDrawer(state) {
  state.moves += 1;
  if (state.drawerOpen) {
    if (!state.won) return selectItem(state, 'letter');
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
  return 'drawer-open';
}

/** Submit a suspect guess in the final Secret Letter deduction modal. */
export function submitGuess(state, guessId) {
  if (!state.hasLetter || state.won) return 'repeat';
  state.moves += 1;
  if (guessId === LETTER.answer) {
    state.readingLetter = false;
    state.won = true;
    state.selected = null;
    state.guessFeedback = '';
    state.dialogue = LINES.letterSolved;
    return 'won';
  }
  state.wrongGuesses += 1;
  const line = guessId === 'oren' ? LINES.guessOren : LINES.guessTourist;
  state.dialogue = line;
  state.guessFeedback = line.text;
  return 'wrong';
}

/** Talk to Pakde behind the counter: context-aware hint at every stage. */
export function talkToPakde(state) {
  state.moves += 1;
  if (state.won) state.dialogue = LINES.pakdeThanks;
  else if (state.drawerOpen) state.dialogue = LINES.pakdeAfterDrawer;
  else if (state.catPetted) state.dialogue = LINES.pakdeAfterCat;
  else if (state.hasMilk) state.dialogue = LINES.pakdeHasMilk;
  else if (state.orenHungry) state.dialogue = LINES.pakdeHungryHint;
  else state.dialogue = LINES.pakdeStart;
  return 'talk';
}

/** Inspect the menu board, steaming coffee cup, red lanterns, or ask Raka for a lead. */
export function inspectProp(state, id) {
  state.moves += 1;
  if (id === 'menu') {
    state.dialogue = state.hasClue ? LINES.menuWithClue : LINES.menuNoClue;
    return 'inspect';
  }
  if (id === 'cup') {
    state.dialogue = LINES.cupInspect;
    return 'clink';
  }
  if (id === 'lantern') {
    state.dialogue = LINES.lanternInspect;
    return 'inspect';
  }
  if (id === 'raka') {
    if (state.won) state.dialogue = LINES.rakaDone;
    else if (state.hasLetter) state.dialogue = LINES.rakaHintLetter;
    else if (state.hasKey) state.dialogue = LINES.rakaHintDrawer;
    else if (state.catPetted) state.dialogue = LINES.rakaHintJar;
    else if (state.hasMilk) state.dialogue = LINES.rakaHintFeed;
    else if (state.hasClue) state.dialogue = LINES.rakaHintMilk;
    else state.dialogue = LINES.rakaHintSaucer;
    return 'talk';
  }
  return null;
}

/** Count collected evidence items (0-4) and compute the final detective rating. */
export function getProgress(state) {
  const clues =
    Number(state.hasClue) +
    Number(state.hasMilk) +
    Number(state.hasKey) +
    Number(state.hasLetter);
  const perfect = state.won && state.hasClue && state.wrongGuesses === 0;
  const stars = perfect ? '★ ★ ★' : state.wrongGuesses <= 1 ? '★ ★ ☆' : '★ ☆ ☆';
  const rank = perfect ? 'Master Sleuth' : 'Night Market Detective';
  return { clues, total: 4, stars, rank };
}

/** Route any scene hotspot id to its handler. */
export function actOnHotspot(state, id) {
  if (state.readingLetter) return null;
  if (id === 'saucer') return inspectSaucer(state);
  if (id === 'milk') return takeMilk(state);
  if (id === 'cat') return petCat(state);
  if (id === 'jar') return openSugarJar(state);
  if (id === 'drawer') return openDrawer(state);
  if (id === 'pakde') return talkToPakde(state);
  if (id === 'menu' || id === 'cup' || id === 'lantern' || id === 'raka') {
    return inspectProp(state, id);
  }
  return null;
}
