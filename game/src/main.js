// Boot and the one loop: input updates pure state functions and repaints the scene.
//
// ?seed=N fixes the decorative random seed. ?shot=cover|start|letter|play|end (with &seed=N)
// stages that scene instead of running the loop, paints it twice, and sets
// window.__shotReady for deterministic screenshot capture. ?selftest=1 plays the full game
// through the real action functions and writes the result into #selftest and document.title.

import { createRandom, FIELD } from './config.js';
import {
  actOnHotspot,
  clearSelection,
  createState,
  restart,
  selectItem,
  submitGuess,
  toggleHints,
  toggleMute,
} from './state.js';
import { createAudio } from './audio.js';
import {
  ACTION_CLEAR,
  ACTION_HINTS,
  ACTION_MUTE,
  ACTION_RESTART,
  createInput,
} from './input.js';
import { createRenderer } from './render.js';
import { runSelfTest, stageShot } from './shots.js';

const params = new URLSearchParams(window.location.search);
const shot = params.get('shot');
const selftest = params.get('selftest') === '1';
const seedParam = Number.parseInt(params.get('seed') ?? '', 10);
const seed = Number.isInteger(seedParam) ? seedParam : Math.floor(Math.random() * 4294967296);
createRandom(seed);

const stage = document.getElementById('stage');
const state = createState();
const renderer = createRenderer();
const audio = createAudio();

/** Scale the fixed 1280x480 stage to the window, centered. */
function resize() {
  const scale = Math.min(window.innerWidth / FIELD.width, window.innerHeight / FIELD.height);
  stage.style.setProperty('--s', String(scale));
}
window.addEventListener('resize', resize);
resize();

/** Play the synthesized sound that matches what an action returned. */
function soundFor(result) {
  if (result === 'won') audio.fanfare(state.muted);
  else if (result === 'key-found') audio.keyJingle(state.muted);
  else if (result === 'drawer-open') audio.drawerOpen(state.muted);
  else if (result === 'cat-happy') audio.catHappy(state.muted);
  else if (result === 'found') audio.chime(state.muted);
  else if (result === 'clink') audio.clink(state.muted);
  else if (result === 'paper') audio.paper(state.muted);
  else if (result === 'greet') audio.meow(state.muted);
  else if (result === 'locked' || result === 'need-select' || result === 'no-clue' || result === 'wrong') {
    audio.knock(state.muted);
  } else {
    audio.blip(state.muted);
  }
}

function runShot(name) {
  document.body.classList.add('shot');
  stageShot(name, state);
  renderer.render(state);
  let painted = 0;
  function paint() {
    renderer.render(state);
    painted += 1;
    if (painted < 2) requestAnimationFrame(paint);
    else window.__shotReady = true;
  }
  requestAnimationFrame(paint);
}

function runSelftest() {
  document.body.classList.add('shot');
  const result = runSelfTest();
  const text = result.pass
    ? `SELFTEST:PASS ${result.total}/${result.total}`
    : `SELFTEST:FAIL ${result.total - result.failures.length}/${result.total} — ${result.failures.join('; ')}`;
  document.title = text;
  const box = document.getElementById('selftest');
  box.textContent = text;
  box.hidden = false;
  window.__shotReady = true;
}

function runGame() {
  const input = createInput(
    stage,
    (hotspotId) => {
      const result = actOnHotspot(state, hotspotId);
      if (result) {
        soundFor(result);
        renderer.render(state);
      }
    },
    (action) => {
      if (action.type === 'select') {
        const result = selectItem(state, action.id);
        if (result) {
          soundFor(result);
          renderer.render(state);
        }
      } else if (action.type === 'guess') {
        const result = submitGuess(state, action.id);
        if (result) {
          soundFor(result);
          renderer.render(state);
        }
      }
    },
  );

  function frame() {
    requestAnimationFrame(frame);
    for (const action of input.takeActions()) {
      if (action === ACTION_RESTART) {
        restart(state);
        audio.blip(state.muted);
      } else if (action === ACTION_MUTE) {
        toggleMute(state);
        audio.blip(state.muted);
      } else if (action === ACTION_HINTS) {
        toggleHints(state);
        audio.blip(state.muted);
      } else if (action === ACTION_CLEAR) {
        const cleared = clearSelection(state);
        if (cleared) audio.blip(state.muted);
      }
      renderer.render(state);
    }
  }

  renderer.render(state);
  requestAnimationFrame(frame);
}

if (selftest) runSelftest();
else if (shot) runShot(shot);
else runGame();
