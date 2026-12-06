// All sound is synthesised with WebAudio — no audio files, no network. A short blip for
// clicks, a two-note chime for a find, and a soft sliding tone for Oren's meow. The context
// is created lazily on the first sound (browsers require a user gesture), and every call is
// guarded so a headless or muted run never throws.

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
      amp.gain.exponentialRampToValueAtTime(gain, start + 0.02);
      amp.gain.exponentialRampToValueAtTime(0.0001, start + seconds);
      osc.connect(amp).connect(ctx.destination);
      osc.start(start);
      osc.stop(start + seconds + 0.05);
    } catch {
      // Sound is garnish: a failure here must never break the game.
    }
  }

  return {
    /** Short blip for any click. */
    blip(muted) {
      if (muted) return;
      tone({ freq: 660, type: 'square', seconds: 0.07, gain: 0.04 });
    },
    /** Two-note chime when something is found. */
    chime(muted) {
      if (muted) return;
      tone({ freq: 523.25, type: 'sine', seconds: 0.22, gain: 0.08 });
      tone({ freq: 783.99, type: 'sine', seconds: 0.34, gain: 0.08, when: 0.12 });
    },
    /** A soft meow-like slide for Oren. */
    meow(muted) {
      if (muted) return;
      tone({ freq: 740, freqEnd: 420, type: 'sine', seconds: 0.32, gain: 0.07 });
      tone({ freq: 1480, freqEnd: 840, type: 'triangle', seconds: 0.3, gain: 0.02 });
    },
    /** A low wooden knock for the locked drawer. */
    knock(muted) {
      if (muted) return;
      tone({ freq: 180, freqEnd: 90, type: 'triangle', seconds: 0.12, gain: 0.09 });
    },
  };
}
