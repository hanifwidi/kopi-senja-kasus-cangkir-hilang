// Boot and the one loop: input is read every frame and the page is repainted whenever the
// state changes. The scene itself is painted by CSS (the rings pulse, the steam rises), so
// the loop only has to wire clicks and keys to the real action functions.
//
// ?seed=N fixes the decorative random seed. ?shot=cover|start|clue|play|end (with &seed=N)
// stages that scene instead of running the loop, paints it twice and sets
// window.__shotReady for a screenshot. ?selftest=1 plays the whole game through the real
// action functions and writes the result into #selftest and the document title.

import { createRandom, FIELD } from './config.js';
import {
  actOnHotspot,
  clearSelection,
  createState,
  restart,
  selectItem,
  toggleMute,
} from './state.js';
import { createAudio } from './audio.js';
import { ACTION_CLEAR, ACTION_MUTE, ACTION_RESTART, createInput } from './input.js';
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

/** Play the sound that fits what an action returned. */
function soundFor(result) {
  if (result === 'found' || result === 'opened' || result === 'won') audio.chime(state.muted);
  else if (result === 'hint' || result === 'greet') audio.meow(state.muted);
  else if (result === 'locked' || result === 'need-select' || result === 'no-clue') audio.knock(state.muted);
  else audio.blip(state.muted);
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
      } else if (action === ACTION_CLEAR) {
        clearSelection(state);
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
