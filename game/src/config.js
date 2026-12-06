// Every tuning number, color and line of dialogue in one place. The playfield is a fixed
// 1280x480 logical area; the page scales it to the window, so no rule below depends on the
// screen size. Randomness (cloud drift, light twinkle) is seeded, so the same seed always
// paints the same frame.

export const FIELD = { width: 1280, height: 480 };

/** A tiny deterministic generator (mulberry32) for the few decorative jitters. */
export function createRandom(seed) {
  let a = seed >>> 0;
  return function next() {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export const PALETTE = {
  skyTop: '#241d4f',
  skyMid: '#5b3a7a',
  skyLow: '#c65f6e',
  horizon: '#f08a4b',
  sun: '#ffb347',
  roof: '#2a2140',
  windowLit: '#ffd27a',
  ground: '#3a2b3f',
  groundDeep: '#241a2e',
  awningA: '#e8703a',
  awningB: '#ffe8c9',
  wood: '#8a5a38',
  woodDeep: '#6b4226',
  woodDark: '#5d3a22',
  gold: '#ffd34d',
  goldDeep: '#b8860b',
  cream: '#fff3e0',
  ink: '#2b2118',
  panel: 'rgba(24, 16, 32, 0.88)',
  text: '#fff6e8',
  muted: '#d9c8b8',
  pink: '#ff5d8f',
};

export const FONT = 'system-ui, -apple-system, "Segoe UI", sans-serif';

/** The three primary puzzle hotspots, in keyboard order: 1 Oren, 2 Sugar Jar, 3 Wooden Drawer. */
export const HOTSPOTS = [
  { id: 'cat', key: '1', label: 'Oren the Cat', cx: 215, cy: 318, rx: 54, ry: 42 },
  { id: 'jar', key: '2', label: 'Sugar Jar', cx: 830, cy: 208, rx: 42, ry: 34 },
  { id: 'drawer', key: '3', label: 'Wooden Drawer', cx: 710, cy: 277, rx: 74, ry: 38 },
];

export const ITEMS = {
  key: { id: 'key', name: 'Brass Key', short: 'Key' },
  letter: { id: 'letter', name: 'Secret Letter', short: 'Letter' },
};

/** Every dialogue line the game can show: one line visible at a time. */
export const LINES = {
  intro: {
    speaker: 'Raka',
    text: "Pakde's lucky coffee cup is gone! The market closes soon — I have to find it.",
  },
  pakde: {
    speaker: 'Pakde',
    text: 'My lucky cup vanished right off that saucer! Try asking Oren — that cat sees everything.',
  },
  pakdeThanks: {
    speaker: 'Pakde',
    text: 'You solved it, Detective Raka! Knowing my lucky cup is safe makes my whole evening.',
  },
  saucer: {
    speaker: 'Raka',
    text: 'Still a warm coffee ring on the saucer. Whoever took the cup was just here!',
  },
  catGreet: {
    speaker: 'Raka',
    text: 'Meow~ Oren purrs and winks at me. One more pet might get him to share his secret...',
  },
  catHint: {
    speaker: 'Raka',
    text: 'Oren stares hard at the sugar jar, as if to say: "Over there, Detective!"',
  },
  catRepeat: {
    speaker: 'Raka',
    text: 'Oren curls up and purrs softly. He has already given me his clue.',
  },
  jarNoClue: {
    speaker: 'Raka',
    text: "Just an ordinary sugar jar. Why would I dig through Pakde's sugar without a clue?",
  },
  jarFound: {
    speaker: 'Raka',
    text: 'Inside the sugar jar is a brass key! Who hid it in here?',
  },
  jarRepeat: {
    speaker: 'Raka',
    text: 'Only sugar left in the jar. Nothing else is hidden here.',
  },
  keySelected: {
    speaker: 'Raka',
    text: 'Brass Key selected — now click the Wooden Drawer to unlock it.',
  },
  keyDeselected: {
    speaker: 'Raka',
    text: 'Put the Brass Key back in my bag.',
  },
  drawerLocked: {
    speaker: 'Raka',
    text: 'This drawer is locked tight. There must be a key around here...',
  },
  drawerNeedSelect: {
    speaker: 'Raka',
    text: 'The key is in my bag. Click the Brass Key (or press K), then try the drawer again.',
  },
  drawerOpen: {
    speaker: 'Raka',
    text: 'The key fits! Inside the drawer is a secret letter — click it to read!',
  },
  drawerRepeat: {
    speaker: 'Raka',
    text: 'The drawer is already open. The secret letter has been read.',
  },
  letterRead: {
    speaker: 'Raka',
    text: 'The letter says: "I borrowed your lucky cup for tomorrow\'s brewing contest..." — Case solved!',
  },
};

export const WIN = {
  stars: '★ ★ ★',
  title: 'CASE SOLVED!',
  text: "Turns out the stall owner next door borrowed Pakde's lucky cup for tomorrow's brewing contest. Oren knew all along — he's the real detective here!",
  prompt: 'Press R to play again',
};
