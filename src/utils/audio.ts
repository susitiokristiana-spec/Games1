// Cheerful Web Audio API sound effects + soft marimba background melody
// Zero external URLs so audio always works smoothly in classrooms and offline sandboxes.

let audioCtx: AudioContext | null = null;
let bgTimer: number | null = null;
let bgEnabled = false;
let stepIndex = 0;

function ensureContext(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  const Ctx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
  if (!Ctx) return null;
  if (!audioCtx) {
    audioCtx = new Ctx();
  }
  if (audioCtx.state === 'suspended') {
    audioCtx.resume().catch(() => {});
  }
  return audioCtx;
}

function playTone(
  freq: number,
  duration: number,
  options: {
    type?: OscillatorType;
    volume?: number;
    delay?: number;
    endFreq?: number;
  } = {}
) {
  const ctx = ensureContext();
  if (!ctx) return;

  const { type = 'sine', volume = 0.14, delay = 0, endFreq } = options;
  const start = ctx.currentTime + delay;

  const osc = ctx.createOscillator();
  const gain = ctx.createGain();

  osc.type = type;
  osc.frequency.setValueAtTime(freq, start);
  if (endFreq !== undefined) {
    osc.frequency.exponentialRampToValueAtTime(Math.max(40, endFreq), start + duration);
  }

  gain.gain.setValueAtTime(0.0001, start);
  gain.gain.linearRampToValueAtTime(volume, start + 0.015);
  gain.gain.exponentialRampToValueAtTime(0.0001, start + duration);

  osc.connect(gain);
  gain.connect(ctx.destination);

  osc.start(start);
  osc.stop(start + duration + 0.02);
}

export function playPop() {
  playTone(520, 0.09, { type: 'triangle', volume: 0.1, endFreq: 720 });
}

export function playTilePlace() {
  playTone(440, 0.08, { type: 'sine', volume: 0.12, endFreq: 660 });
}

export function playCorrect() {
  // Happy ascending C-E-G-C chime
  playTone(523.25, 0.16, { type: 'triangle', volume: 0.15, delay: 0 });
  playTone(659.25, 0.16, { type: 'triangle', volume: 0.15, delay: 0.09 });
  playTone(783.99, 0.18, { type: 'triangle', volume: 0.15, delay: 0.18 });
  playTone(1046.5, 0.36, { type: 'sine', volume: 0.16, delay: 0.27 });
}

export function playWrong() {
  // Soft warm encouraging boop (never harsh for young children)
  playTone(290, 0.16, { type: 'sine', volume: 0.11, delay: 0, endFreq: 250 });
  playTone(230, 0.22, { type: 'sine', volume: 0.1, delay: 0.14, endFreq: 200 });
}

export function playFanfare() {
  const notes = [523.25, 659.25, 783.99, 659.25, 1046.5];
  const delays = [0, 0.11, 0.22, 0.34, 0.45];
  notes.forEach((n, i) => {
    playTone(n, i === notes.length - 1 ? 0.55 : 0.16, {
      type: 'triangle',
      volume: 0.14,
      delay: delays[i],
    });
  });
}

// Gentle sunny marimba / pentatonic melody inspired by Indonesian nursery songs
const MELODY_HZ = [
  523.25, 587.33, 659.25, 0,
  783.99, 659.25, 587.33, 0,
  659.25, 783.99, 880.0, 0,
  783.99, 659.25, 523.25, 0,
  587.33, 659.25, 783.99, 0,
  659.25, 587.33, 523.25, 0,
  392.0, 523.25, 659.25, 0,
  523.25, 0, 523.25, 0,
];

const BASS_HZ = [
  261.63, 0, 0, 0,
  329.63, 0, 0, 0,
  293.66, 0, 0, 0,
  392.0, 0, 0, 0,
];

export function setBackgroundMusic(enabled: boolean) {
  bgEnabled = enabled;
  if (bgTimer !== null) {
    window.clearInterval(bgTimer);
    bgTimer = null;
  }
  if (!enabled) return;

  ensureContext();
  bgTimer = window.setInterval(() => {
    if (!bgEnabled) return;
    const note = MELODY_HZ[stepIndex % MELODY_HZ.length];
    const bass = BASS_HZ[stepIndex % BASS_HZ.length];
    if (note > 0) {
      playTone(note, 0.24, { type: 'sine', volume: 0.032 });
    }
    if (bass > 0) {
      playTone(bass, 0.42, { type: 'triangle', volume: 0.022 });
    }
    stepIndex++;
  }, 340);
}

export function isBackgroundMusicOn(): boolean {
  return bgEnabled;
}

// Read Indonesian text aloud using Web Speech API (friendly for 5-6 year olds!)
export function speakIndonesian(text: string) {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
  try {
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = 'id-ID';
    utterance.rate = 0.88;
    utterance.pitch = 1.12;
    const voices = window.speechSynthesis.getVoices();
    const idVoice = voices.find((v) => v.lang.toLowerCase().startsWith('id'));
    if (idVoice) {
      utterance.voice = idVoice;
    }
    window.speechSynthesis.speak(utterance);
  } catch {
    // Gracefully ignore if speech synthesis is blocked
  }
}

export function stopSpeaking() {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
  try {
    window.speechSynthesis.cancel();
  } catch {
    // Ignore
  }
}
