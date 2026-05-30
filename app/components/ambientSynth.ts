/**
 * 🎼 Built-in ambient pad synthesizer (Web Audio API).
 *
 * Generates a calming, slow-evolving chord pad with gentle LFO movement —
 * perfect background ambience for a wellness / BMI app.
 *
 * Used as a fallback when no /audio/wellness.mp3 file is present.
 * Zero external dependencies, zero downloads required.
 */

export interface AmbientHandle {
  stop: () => Promise<void>;
  setVolume: (v: number) => void;
}

// Soothing C major 9 chord (low octave) — warm, open, wellness-friendly.
const CHORD_FREQS = [
  130.81, // C3
  196.0,  // G3
  261.63, // C4
  329.63, // E4
  392.0,  // G4
  493.88, // B4
];

export function startAmbient(initialVolume: number): AmbientHandle {
  // Lazily create / resume context (browser autoplay policy requires a user gesture,
  // which is satisfied by the click that calls this function).
  const Ctx =
    (window.AudioContext ||
      (window as unknown as { webkitAudioContext: typeof AudioContext })
        .webkitAudioContext);
  const ctx = new Ctx();

  // Master gain (used for volume + fade in/out)
  const master = ctx.createGain();
  master.gain.value = 0;
  master.connect(ctx.destination);

  // Soft low-pass filter to keep it warm (no harsh highs)
  const lowpass = ctx.createBiquadFilter();
  lowpass.type = 'lowpass';
  lowpass.frequency.value = 1800;
  lowpass.Q.value = 0.4;
  lowpass.connect(master);

  // Subtle stereo movement via slow LFO on a panner
  const panner = ctx.createStereoPanner();
  panner.pan.value = 0;
  panner.connect(lowpass);

  const lfo = ctx.createOscillator();
  const lfoGain = ctx.createGain();
  lfo.frequency.value = 0.07; // very slow drift
  lfoGain.gain.value = 0.35;
  lfo.connect(lfoGain).connect(panner.pan);
  lfo.start();

  // Build the chord — two detuned sine oscillators per note for richness
  const oscillators: OscillatorNode[] = [];
  CHORD_FREQS.forEach((freq, i) => {
    [0, +3].forEach((detune) => {
      const osc = ctx.createOscillator();
      osc.type = i < 2 ? 'sine' : 'triangle'; // bass = pure sine, upper = triangle
      osc.frequency.value = freq;
      osc.detune.value = detune;

      const noteGain = ctx.createGain();
      // Quieter for higher notes so it stays mellow
      noteGain.gain.value = 0.12 / (i * 0.4 + 1);

      // Slow amplitude LFO so each note breathes independently
      const ampLfo = ctx.createOscillator();
      const ampLfoGain = ctx.createGain();
      ampLfo.frequency.value = 0.05 + i * 0.013;
      ampLfoGain.gain.value = noteGain.gain.value * 0.35;
      ampLfo.connect(ampLfoGain).connect(noteGain.gain);
      ampLfo.start();

      osc.connect(noteGain).connect(panner);
      osc.start();
      oscillators.push(osc, ampLfo);
    });
  });

  // Fade in
  const now = ctx.currentTime;
  master.gain.cancelScheduledValues(now);
  master.gain.setValueAtTime(0, now);
  master.gain.linearRampToValueAtTime(initialVolume, now + 1.2);

  return {
    setVolume(v: number) {
      const t = ctx.currentTime;
      master.gain.cancelScheduledValues(t);
      master.gain.linearRampToValueAtTime(v, t + 0.15);
    },
    async stop() {
      const t = ctx.currentTime;
      master.gain.cancelScheduledValues(t);
      master.gain.linearRampToValueAtTime(0, t + 0.4);
      await new Promise((r) => setTimeout(r, 450));
      oscillators.forEach((o) => {
        try { o.stop(); } catch { /* already stopped */ }
      });
      lfo.stop();
      await ctx.close();
    },
  };
}
