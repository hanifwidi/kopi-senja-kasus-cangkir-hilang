// All sound is synthesized with WebAudio — no audio files, no network requests.
// Distinct sound effects for clicks, ceramic clinks, brass key jingles, wooden drawer slides,
// cat meows/purrs, paper rustles, knocks, and a four-note victory fanfare.

export function createAudio() {
  let context = null;

  function ensure() {
    if (context) return context;
    try {
      const Ctor = window.AudioContext || window.webkitAudioContext;
      if (!Ctor) return null;
      context = new Ctor();
    } catch {
      return null;
    }
    return context;
  }

  function tone({ freq, freqEnd, type, seconds, gain, when = 0 }) {
    const ctx = ensure();
    if (!ctx) return;
    try {
      const start = ctx.currentTime + when;
      const osc = ctx.createOscillator();
      const amp = ctx.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(freq, start);
      if (freqEnd) osc.frequency.exponentialRampToValueAtTime(freqEnd, start + seconds);
      amp.gain.setValueAtTime(0.0001, start);
      amp.gain.exponentialRampToValueAtTime(gain, start + 0.015);
      amp.gain.exponentialRampToValueAtTime(0.0001, start + seconds);
      osc.connect(amp).connect(ctx.destination);
      osc.start(start);
      osc.stop(start + seconds + 0.05);
    } catch {
      // Sound is garnish: a failure here must never break the game.
    }
  }

  return {
    /** Short blip for general taps and UI toggles. */
    blip(muted) {
      if (muted) return;
      tone({ freq: 620, type: 'triangle', seconds: 0.06, gain: 0.045 });
    },
    /** Crisp ceramic clink for the milk pitcher and coffee cup. */
    clink(muted) {
      if (muted) return;
      tone({ freq: 1180, freqEnd: 1020, type: 'sine', seconds: 0.14, gain: 0.06 });
      tone({ freq: 1760, freqEnd: 1560, type: 'sine', seconds: 0.1, gain: 0.03, when: 0.04 });
    },
    /** Metallic double jingle when finding the Brass Key. */
    keyJingle(muted) {
      if (muted) return;
      tone({ freq: 1320, type: 'sine', seconds: 0.12, gain: 0.06 });
      tone({ freq: 1680, type: 'sine', seconds: 0.14, gain: 0.055, when: 0.07 });
      tone({ freq: 2093, type: 'sine', seconds: 0.18, gain: 0.045, when: 0.14 });
    },
    /** Low wooden slide + bright unlock chime for the drawer. */
    drawerOpen(muted) {
      if (muted) return;
      tone({ freq: 140, freqEnd: 220, type: 'triangle', seconds: 0.18, gain: 0.08 });
      tone({ freq: 587.33, type: 'sine', seconds: 0.2, gain: 0.065, when: 0.12 });
      tone({ freq: 880, type: 'sine', seconds: 0.28, gain: 0.065, when: 0.22 });
    },
    /** Two-note chime for discoveries. */
    chime(muted) {
      if (muted) return;
      tone({ freq: 523.25, type: 'sine', seconds: 0.2, gain: 0.075 });
      tone({ freq: 783.99, type: 'sine', seconds: 0.3, gain: 0.075, when: 0.11 });
    },
    /** Soft paper-crisp double tone when opening the wax-sealed letter. */
    paper(muted) {
      if (muted) return;
      tone({ freq: 420, freqEnd: 560, type: 'triangle', seconds: 0.09, gain: 0.05 });
      tone({ freq: 640, freqEnd: 520, type: 'sine', seconds: 0.12, gain: 0.04, when: 0.08 });
    },
    /** Soft sliding meow for Oren. */
    meow(muted) {
      if (muted) return;
      tone({ freq: 740, freqEnd: 430, type: 'sine', seconds: 0.3, gain: 0.07 });
      tone({ freq: 1480, freqEnd: 860, type: 'triangle', seconds: 0.26, gain: 0.02 });
    },
    /** Happy purr-meow + sparkle when Oren gets his warm milk. */
    catHappy(muted) {
      if (muted) return;
      tone({ freq: 660, freqEnd: 880, type: 'sine', seconds: 0.22, gain: 0.065 });
      tone({ freq: 880, freqEnd: 1046.5, type: 'sine', seconds: 0.28, gain: 0.06, when: 0.16 });
    },
    /** Low wooden knock for locked/wrong actions. */
    knock(muted) {
      if (muted) return;
      tone({ freq: 185, freqEnd: 92, type: 'triangle', seconds: 0.12, gain: 0.09 });
    },
    /** Celebratory four-note detective fanfare when the case is solved. */
    fanfare(muted) {
      if (muted) return;
      tone({ freq: 523.25, type: 'sine', seconds: 0.16, gain: 0.07, when: 0 });
      tone({ freq: 659.25, type: 'sine', seconds: 0.16, gain: 0.07, when: 0.11 });
      tone({ freq: 783.99, type: 'sine', seconds: 0.18, gain: 0.075, when: 0.22 });
      tone({ freq: 1046.5, type: 'sine', seconds: 0.42, gain: 0.085, when: 0.34 });
    },
  };
}
