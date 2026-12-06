// Every tuning number, colour and line of dialogue in one place. The playfield is a fixed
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

/** The three hotspots, in keyboard order: 1 sugar jar, 2 locked drawer, 3 Oren the cat. */
export const HOTSPOTS = [
  { id: 'jar', key: '1', label: 'Sugar Jar', cx: 752, cy: 268, rx: 50, ry: 40 },
  { id: 'drawer', key: '2', label: 'Wooden Drawer', cx: 710, cy: 355, rx: 86, ry: 46 },
  { id: 'cat', key: '3', label: 'Oren the Cat', cx: 215, cy: 408, rx: 64, ry: 50 },
];

export const ITEMS = {
  key: { id: 'key', name: 'Brass Key', short: 'Key' },
  letter: { id: 'letter', name: 'Secret Letter', short: 'Letter' },
};

/** Every dialogue line the game can show: one line visible at a time. */
export const LINES = {
  intro: {
    speaker: 'Raka',
    text: "Pakde's coffee cup is gone! The market closes soon — I have to find it.",
  },
  catGreet: {
    speaker: 'Oren',
    text: 'Meow~ Oren winks at me, as if to say: "I know something."',
  },
  catHint: {
    speaker: 'Oren',
    text: 'Oren stares hard at the sugar jar... as if to say: "Over there, Detective!"',
  },
  catRepeat: {
    speaker: 'Oren',
    text: 'Oren meows softly. I think he has already told me everything.',
  },
  jarFound: {
    speaker: 'Raka',
    text: 'Inside the sugar jar is a brass key! Who hid it in here?',
  },
  jarRepeat: {
    speaker: 'Raka',
    text: 'The sugar jar is empty now. Nothing else is hidden here.',
  },
  drawerLocked: {
    speaker: 'Raka',
    text: 'This drawer is locked tight. There must be a key around here...',
  },
  drawerNeedSelect: {
    speaker: 'Raka',
    text: 'The key is in my bag. Select the Brass Key first, then click this drawer.',
  },
  drawerOpen: {
    speaker: 'Raka',
    text: 'The key fits! Inside the drawer is a secret letter!',
  },
  drawerRepeat: {
    speaker: 'Raka',
    text: 'The drawer is already open. The letter is waiting to be read.',
  },
  letterRead: {
    speaker: 'Raka',
    text: 'The letter says: "I borrowed the cup for tomorrow\'s brewing contest..." — Case solved!',
  },
  pakdeThanks: {
    speaker: 'Pakde',
    text: 'Wow, Detective Raka is amazing! The cup is found, and the market is saved!',
  },
};

export const WIN = {
  stars: '★ ★ ★',
  title: 'CASE SOLVED!',
  text: "Turns out Pakde's coffee cup was borrowed by the neighbour next door for tomorrow's brewing contest. Oren knew all along — he really is a true detective.",
  prompt: 'Press R to play again',
};
