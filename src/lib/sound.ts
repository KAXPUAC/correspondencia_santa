"use client";

let audioCtx: AudioContext | null = null;
let musicTimer: ReturnType<typeof setInterval> | null = null;
let musicStep = 0;

function getAudioContext(): AudioContext | null {
  if (typeof window === "undefined") return null;
  if (!audioCtx) {
    const Ctx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext })
        .webkitAudioContext;
    if (!Ctx) return null;
    audioCtx = new Ctx();
  }
  if (audioCtx.state === "suspended") {
    void audioCtx.resume();
  }
  return audioCtx;
}

/**
 * Toque sutil tipo sello/papel al interactuar con estampillas o voltear la postal.
 */
export function playPaperTap(enabled: boolean) {
  if (!enabled) return;
  const ctx = getAudioContext();
  if (!ctx) return;

  const now = ctx.currentTime;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();

  osc.type = "triangle";
  osc.frequency.setValueAtTime(340, now);
  osc.frequency.exponentialRampToValueAtTime(140, now + 0.055);

  gain.gain.setValueAtTime(0.06, now);
  gain.gain.exponentialRampToValueAtTime(0.001, now + 0.06);

  osc.connect(gain);
  gain.connect(ctx.destination);

  osc.start(now);
  osc.stop(now + 0.065);
}

/**
 * Clic sutil de máquina de escribir vintage al teclear, con variación orgánica.
 */
export function playTypewriterKey(enabled: boolean, isReturn = false) {
  if (!enabled) return;
  const ctx = getAudioContext();
  if (!ctx) return;

  const now = ctx.currentTime;

  if (isReturn) {
    // Timbre suave de retorno de carro al presionar Enter
    const bell = ctx.createOscillator();
    const bellGain = ctx.createGain();
    bell.type = "sine";
    bell.frequency.setValueAtTime(1760, now);
    bellGain.gain.setValueAtTime(0.001, now);
    bellGain.gain.linearRampToValueAtTime(0.045, now + 0.008);
    bellGain.gain.exponentialRampToValueAtTime(0.0005, now + 0.35);
    bell.connect(bellGain);
    bellGain.connect(ctx.destination);
    bell.start(now);
    bell.stop(now + 0.36);
    return;
  }

  // Pequeño pulso mecánico con ligera variación aleatoria de frecuencia
  const jitter = 0.88 + Math.random() * 0.24;
  const osc = ctx.createOscillator();
  const filter = ctx.createBiquadFilter();
  const gain = ctx.createGain();

  osc.type = "triangle";
  osc.frequency.setValueAtTime(520 * jitter, now);
  osc.frequency.exponentialRampToValueAtTime(160 * jitter, now + 0.025);

  filter.type = "bandpass";
  filter.frequency.setValueAtTime(1200 * jitter, now);
  filter.Q.setValueAtTime(1.4, now);

  gain.gain.setValueAtTime(0.045, now);
  gain.gain.exponentialRampToValueAtTime(0.001, now + 0.028);

  osc.connect(filter);
  filter.connect(gain);
  gain.connect(ctx.destination);

  osc.start(now);
  osc.stop(now + 0.032);
}

/**
 * Sonido cálido de sello de lacre al enviar la carta al Polo Norte.
 */
export function playWaxStamp(enabled: boolean) {
  if (!enabled) return;
  const ctx = getAudioContext();
  if (!ctx) return;

  const now = ctx.currentTime;

  const thudOsc = ctx.createOscillator();
  const thudGain = ctx.createGain();
  thudOsc.type = "sine";
  thudOsc.frequency.setValueAtTime(145, now);
  thudOsc.frequency.exponentialRampToValueAtTime(48, now + 0.14);

  thudGain.gain.setValueAtTime(0.18, now);
  thudGain.gain.exponentialRampToValueAtTime(0.001, now + 0.16);

  thudOsc.connect(thudGain);
  thudGain.connect(ctx.destination);
  thudOsc.start(now);
  thudOsc.stop(now + 0.17);
}

/**
 * Acorde suave de campanillas navideñas cuando llega la postal de Santa.
 */
export function playSleighChime(enabled: boolean) {
  if (!enabled) return;
  const ctx = getAudioContext();
  if (!ctx) return;

  const now = ctx.currentTime;
  const notes = [1046.5, 1318.5, 1567.98, 2093.0];

  notes.forEach((freq, idx) => {
    const start = now + idx * 0.065;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = "sine";
    osc.frequency.setValueAtTime(freq, start);

    gain.gain.setValueAtTime(0.001, start);
    gain.gain.linearRampToValueAtTime(0.055, start + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.0008, start + 0.55);

    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(start);
    osc.stop(start + 0.58);
  });
}

// Melodía navideña estilo caja de música ("Jingle Bells" suave en Do mayor)
// null representa un silencio/pausa entre frases
const HOLIDAY_MELODY: Array<{ freq: number | null; bass?: number | null; dur: number }> = [
  { freq: 659.25, bass: 261.63, dur: 0.45 }, // E5
  { freq: 659.25, dur: 0.45 }, // E5
  { freq: 659.25, dur: 0.85 }, // E5
  { freq: 659.25, bass: 261.63, dur: 0.45 }, // E5
  { freq: 659.25, dur: 0.45 }, // E5
  { freq: 659.25, dur: 0.85 }, // E5
  { freq: 659.25, bass: 261.63, dur: 0.45 }, // E5
  { freq: 783.99, dur: 0.45 }, // G5
  { freq: 523.25, dur: 0.55 }, // C5
  { freq: 587.33, dur: 0.35 }, // D5
  { freq: 659.25, bass: 261.63, dur: 1.15 }, // E5

  { freq: 698.46, bass: 174.61, dur: 0.45 }, // F5
  { freq: 698.46, dur: 0.45 }, // F5
  { freq: 698.46, dur: 0.55 }, // F5
  { freq: 698.46, dur: 0.35 }, // F5
  { freq: 698.46, bass: 261.63, dur: 0.45 }, // F5
  { freq: 659.25, dur: 0.45 }, // E5
  { freq: 659.25, dur: 0.45 }, // E5
  { freq: 659.25, dur: 0.35 }, // E5
  { freq: 659.25, bass: 196.0, dur: 0.45 }, // E5
  { freq: 587.33, dur: 0.45 }, // D5
  { freq: 587.33, dur: 0.45 }, // D5
  { freq: 659.25, dur: 0.45 }, // E5
  { freq: 587.33, bass: 196.0, dur: 0.75 }, // D5
  { freq: 783.99, dur: 0.95 }, // G5

  { freq: 659.25, bass: 261.63, dur: 0.45 }, // E5
  { freq: 659.25, dur: 0.45 }, // E5
  { freq: 659.25, dur: 0.85 }, // E5
  { freq: 659.25, bass: 261.63, dur: 0.45 }, // E5
  { freq: 659.25, dur: 0.45 }, // E5
  { freq: 659.25, dur: 0.85 }, // E5
  { freq: 659.25, bass: 261.63, dur: 0.45 }, // E5
  { freq: 783.99, dur: 0.45 }, // G5
  { freq: 523.25, dur: 0.55 }, // C5
  { freq: 587.33, dur: 0.35 }, // D5
  { freq: 659.25, bass: 261.63, dur: 1.15 }, // E5

  { freq: 698.46, bass: 174.61, dur: 0.45 }, // F5
  { freq: 698.46, dur: 0.45 }, // F5
  { freq: 698.46, dur: 0.55 }, // F5
  { freq: 698.46, dur: 0.35 }, // F5
  { freq: 698.46, bass: 261.63, dur: 0.45 }, // F5
  { freq: 659.25, dur: 0.45 }, // E5
  { freq: 659.25, dur: 0.45 }, // E5
  { freq: 659.25, dur: 0.35 }, // E5
  { freq: 783.99, bass: 196.0, dur: 0.45 }, // G5
  { freq: 783.99, dur: 0.45 }, // G5
  { freq: 698.46, dur: 0.45 }, // F5
  { freq: 587.33, dur: 0.45 }, // D5
  { freq: 523.25, bass: 261.63, dur: 1.4 }, // C5
  { freq: null, dur: 1.0 },
];

function playMusicBoxNote(
  ctx: AudioContext,
  freq: number,
  duration: number,
  volume = 0.032
) {
  const now = ctx.currentTime;
  const filter = ctx.createBiquadFilter();
  filter.type = "lowpass";
  filter.frequency.setValueAtTime(2200, now);

  const osc = ctx.createOscillator();
  const harmonic = ctx.createOscillator();
  const gain = ctx.createGain();
  const harmGain = ctx.createGain();

  osc.type = "sine";
  osc.frequency.setValueAtTime(freq, now);

  harmonic.type = "triangle";
  harmonic.frequency.setValueAtTime(freq * 2, now);

  gain.gain.setValueAtTime(0.0005, now);
  gain.gain.linearRampToValueAtTime(volume, now + 0.018);
  gain.gain.exponentialRampToValueAtTime(0.0004, now + duration);

  harmGain.gain.setValueAtTime(0.0002, now);
  harmGain.gain.linearRampToValueAtTime(volume * 0.18, now + 0.012);
  harmGain.gain.exponentialRampToValueAtTime(0.0002, now + duration * 0.55);

  osc.connect(gain);
  harmonic.connect(harmGain);
  gain.connect(filter);
  harmGain.connect(filter);
  filter.connect(ctx.destination);

  osc.start(now);
  harmonic.start(now);
  osc.stop(now + duration + 0.05);
  harmonic.stop(now + duration + 0.05);
}

/**
 * Inicia la música navideña ambiental estilo caja de música.
 */
export function startBackgroundMusic() {
  if (musicTimer !== null) return;
  const ctx = getAudioContext();
  if (!ctx) return;

  const scheduleNext = () => {
    const activeCtx = getAudioContext();
    if (!activeCtx || musicTimer === null) return;

    const note = HOLIDAY_MELODY[musicStep % HOLIDAY_MELODY.length];
    if (note.freq) {
      playMusicBoxNote(activeCtx, note.freq, Math.max(0.7, note.dur * 1.4), 0.03);
    }
    if (note.bass) {
      playMusicBoxNote(activeCtx, note.bass, 1.3, 0.014);
    }

    musicStep = (musicStep + 1) % HOLIDAY_MELODY.length;
    musicTimer = setTimeout(scheduleNext, note.dur * 1000) as unknown as ReturnType<
      typeof setInterval
    >;
  };

  // Marca activa antes de programar
  musicTimer = setTimeout(scheduleNext, 120) as unknown as ReturnType<
    typeof setInterval
  >;
}

/**
 * Detiene la música navideña ambiental.
 */
export function stopBackgroundMusic() {
  if (musicTimer !== null) {
    clearTimeout(musicTimer as unknown as ReturnType<typeof setTimeout>);
    musicTimer = null;
  }
}
