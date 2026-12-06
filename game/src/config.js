// Every tuning number, color, suspect choice, and line of dialogue in one place.
// The playfield is a fixed 1280x480 logical area; the page scales it to the window, so no
// rule below depends on screen size. Decorative randomness is seeded for deterministic frames.

export const FIELD = { width: 1280, height: 480 };

/** A tiny deterministic generator (mulberry32) for decorative jitter. */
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

/** Primary interactive hotspots with keyboard shortcuts 1-5 (plus flavor spots). */
export const HOTSPOTS = [
  { id: 'cat', key: '1', label: 'Oren the Cat' },
  { id: 'milk', key: '2', label: 'Warm Milk' },
  { id: 'jar', key: '3', label: 'Sugar Jar' },
  { id: 'drawer', key: '4', label: 'Wooden Drawer' },
  { id: 'saucer', key: '5', label: 'Empty Saucer' },
];

export const ITEMS = {
  clue: { id: 'clue', name: 'Cinnamon Clue', short: 'Clue' },
  milk: { id: 'milk', name: 'Warm Milk', short: 'Milk' },
  key: { id: 'key', name: 'Brass Key', short: 'Key' },
  letter: { id: 'letter', name: 'Secret Letter', short: 'Letter' },
};

export const LETTER = {
  title: 'Wax-Sealed Letter',
  body: [
    'Dear Pakde — Forgive me! I borrowed your lucky coffee cup for tomorrow\'s Night Market Brewing Contest.',
    'Left a pinch of my stall\'s signature cinnamon on your saucer as a thank-you. Returning it right after the judges taste my brew!',
  ],
  signature: '— Your stall neighbor',
  question: 'Who borrowed Pakde\'s lucky cup?',
  choices: [
    { id: 'oren', label: 'Oren the Cat' },
    { id: 'neighbor', label: 'The Cinnamon Stall Neighbor' },
    { id: 'tourist', label: 'A Midnight Tourist' },
  ],
  answer: 'neighbor',
};

/** Every dialogue line the game can show: one line visible at a time. */
export const LINES = {
  intro: {
    speaker: 'Raka',
    text: "Pakde's lucky coffee cup vanished! The night market closes soon — time to investigate.",
  },
  pakdeStart: {
    speaker: 'Pakde',
    text: 'My lucky cup vanished right off that saucer! Ask Oren — he sees everything, though he is stubborn when hungry.',
  },
  pakdeHungryHint: {
    speaker: 'Pakde',
    text: "Oren's tummy is rumbling? Grab that warm milk pitcher on the counter — it's his favorite!",
  },
  pakdeHasMilk: {
    speaker: 'Pakde',
    text: "Bring that warm milk over to Oren. Once he's happy, he'll share what he saw!",
  },
  pakdeAfterCat: {
    speaker: 'Pakde',
    text: 'Oren pointed at the sugar jar? Ha! Take a look inside — something shiny might be hiding there.',
  },
  pakdeAfterDrawer: {
    speaker: 'Pakde',
    text: 'A wax-sealed letter in my drawer? Open it up, Detective — what does it say?',
  },
  pakdeThanks: {
    speaker: 'Pakde',
    text: 'You cracked it, Detective Raka! Knowing my lucky cup is safe makes my whole evening.',
  },
  saucerFound: {
    speaker: 'Raka',
    text: "Still warm... and dusted with cinnamon! Odd — Pakde doesn't sell cinnamon coffee. Bagged as a clue!",
  },
  saucerRepeat: {
    speaker: 'Raka',
    text: 'A warm saucer ring and cinnamon dust. Whoever borrowed the cup left their signature behind.',
  },
  menuNoClue: {
    speaker: 'Raka',
    text: "Menu: Kopi Tubruk, Kopi Susu, Teh Melati. Plus a yellow sticky note: \"Treat Oren to warm milk!\"",
  },
  menuWithClue: {
    speaker: 'Raka',
    text: "Kopi Tubruk, Kopi Susu, Teh Melati — no cinnamon here! And a sticky note: \"Treat Oren to warm milk!\"",
  },
  cupInspect: {
    speaker: 'Raka',
    text: 'Freshly brewed Kopi Tubruk. Rich roasted aroma — definitely no cinnamon in Pakde\'s pot.',
  },
  lanternInspect: {
    speaker: 'Raka',
    text: 'Warm red lanterns glowing over the night market. Cozy evening for a little detective work.',
  },
  milkTaken: {
    speaker: 'Raka',
    text: 'Picked up the Warm Milk pitcher! Oren is going to love this.',
  },
  milkEmpty: {
    speaker: 'Raka',
    text: 'The milk pitcher spot is empty — Oren drank every last drop!',
  },
  catGreet: {
    speaker: 'Raka',
    text: 'Meow~ Oren winks like he knows a secret, then his tummy rumbles loudly. Maybe some warm milk on the counter?',
  },
  catStillHungry: {
    speaker: 'Raka',
    text: 'Oren glances longingly at the warm milk pitcher on the counter. Feed him first!',
  },
  catNeedSelectMilk: {
    speaker: 'Raka',
    text: 'Oren sniffs toward my bag! Select Warm Milk first, then click Oren to pour him a bowl.',
  },
  catFed: {
    speaker: 'Raka',
    text: 'Purrrr~ Oren laps up the warm milk, beams happily, and taps his paw straight at the Sugar Jar!',
  },
  catRepeat: {
    speaker: 'Raka',
    text: 'Oren purrs beside his milk bowl. He already gave me his big lead: the Sugar Jar.',
  },
  jarNoClue: {
    speaker: 'Raka',
    text: "Just an ordinary sugar jar. Why dig through Pakde's sugar without a lead? Maybe Oren saw something.",
  },
  jarFound: {
    speaker: 'Raka',
    text: 'Inside the sugar jar is a brass key! Who hid it in here?',
  },
  jarRepeat: {
    speaker: 'Raka',
    text: 'Only sparkling sugar left in the jar. Nothing else is hidden here.',
  },
  drawerLocked: {
    speaker: 'Raka',
    text: 'Locked tight with a brass keyhole. There must be a matching key around the stall...',
  },
  drawerNeedSelect: {
    speaker: 'Raka',
    text: 'I have the Brass Key in my bag! Select Key (or press K), then click the Wooden Drawer.',
  },
  drawerOpen: {
    speaker: 'Raka',
    text: 'Click! The key fits! Inside is a wax-sealed letter — click Letter (or press L) to read it!',
  },
  drawerRepeat: {
    speaker: 'Raka',
    text: 'The wooden drawer is open. The secret letter inside solved the whole case!',
  },
  clueExamine: {
    speaker: 'Raka',
    text: "Cinnamon dust from the empty saucer. Pakde doesn't sell cinnamon — must belong to the culprit!",
  },
  milkSelected: {
    speaker: 'Raka',
    text: 'Holding Warm Milk — click Oren the Cat to pour him a bowl.',
  },
  milkUsed: {
    speaker: 'Raka',
    text: 'Oren already enjoyed that warm milk — happy cat, helpful detective!',
  },
  keySelected: {
    speaker: 'Raka',
    text: 'Holding Brass Key — click the Wooden Drawer to unlock it.',
  },
  keyUsed: {
    speaker: 'Raka',
    text: "That brass key already unlocked Pakde's wooden drawer.",
  },
  itemDeselected: {
    speaker: 'Raka',
    text: 'Put the item back in my Detective Bag.',
  },
  letterOpened: {
    speaker: 'Raka',
    text: 'Aha! Read the letter carefully and pick who borrowed Pakde\'s lucky cup.',
  },
  guessOren: {
    speaker: 'Raka',
    text: 'Cute guess, but Oren cannot write letters or brew cinnamon coffee! Check the note again.',
  },
  guessTourist: {
    speaker: 'Raka',
    text: 'A passing tourist would not sign off as "Your stall neighbor"! Look closely at the letter.',
  },
  letterSolved: {
    speaker: 'Raka',
    text: 'Elementary! The cinnamon stall neighbor borrowed the lucky cup for tomorrow\'s brewing contest!',
  },
  rakaHintSaucer: {
    speaker: 'Raka',
    text: 'Detective rule #1: inspect the crime scene! Start with that empty saucer marked "?".',
  },
  rakaHintMilk: {
    speaker: 'Raka',
    text: "I've bagged the cinnamon clue. Next, grab the warm milk on the counter to win Oren over!",
  },
  rakaHintFeed: {
    speaker: 'Raka',
    text: 'Warm milk is in my bag — select Milk, then click Oren the Cat!',
  },
  rakaHintJar: {
    speaker: 'Raka',
    text: 'Oren pointed straight at the Sugar Jar. Time to take a closer look inside!',
  },
  rakaHintDrawer: {
    speaker: 'Raka',
    text: 'I have the Brass Key! Select Key (or press K), then unlock the Wooden Drawer.',
  },
  rakaHintLetter: {
    speaker: 'Raka',
    text: 'The wax-sealed letter is in my bag! Click Letter (or press L) to crack the case.',
  },
  rakaDone: {
    speaker: 'Raka',
    text: 'Another night-market mystery solved cleanly. Couldn\'t have done it without Oren!',
  },
};

export const WIN = {
  title: 'CASE SOLVED!',
  text: "The cinnamon stall neighbor borrowed Pakde's lucky cup for tomorrow's Night Market Brewing Contest — and left cinnamon dust behind! Oren knew all along.",
  prompt: 'Play again (R)',
};
