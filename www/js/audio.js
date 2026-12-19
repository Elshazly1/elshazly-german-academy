let audioCtx = null;
let cachedGermanVoices = [];

export function getGermanVoices() {
  if (typeof window === "undefined" || !("speechSynthesis" in window)) return [];
  const all = window.speechSynthesis.getVoices() || [];
  const de = all.filter((v) => v.lang && v.lang.toLowerCase().startsWith("de"));
  cachedGermanVoices = de;
  return de;
}

// Best-effort voice gender label based strictly on OS voice metadata names (no guessing beyond clear tokens).
export function classifyGermanVoiceGender(voice) {
  const name = String(voice?.name || "").toLowerCase();
  if (/\b(female|woman|frau|anna|katja|hedda|marlene|vicki|petra|sarah|sabine|lisa|helena|elena|klara|amala|maja)\b/i.test(name)) {
    return "female";
  }
  if (/\b(male|man|herr|stefan|conrad|markus|hans|florian|killian|daniel|thomas|martin|lukas|bernd|peter)\b/i.test(name)) {
    return "male";
  }
  return "unknown";
}

export function getGermanVoicesGrouped() {
  const all = getGermanVoices();
  const male = [];
  const female = [];
  const unknown = [];
  all.forEach((v) => {
    const g = classifyGermanVoiceGender(v);
    if (g === "female") female.push(v);
    else if (g === "male") male.push(v);
    else unknown.push(v);
  });
  return { all, male, female, unknown };
}

if (typeof window !== "undefined" && "speechSynthesis" in window) {
  window.speechSynthesis.onvoiceschanged = () => {
    getGermanVoices();
  };
}

export function speakGerman(text, rate = 0.9, voiceURI = "", { onStart, onEnd } = {}) {
  if (typeof window === "undefined") return false;
  const safeRate = Math.max(0.45, Math.min(1.4, Number(rate) || 0.9));
  const nativeTTS = window.Capacitor?.Plugins?.TextToSpeech;
  if (nativeTTS && typeof nativeTTS.speak === "function") {
    try {
      if (typeof onStart === "function") onStart();
      nativeTTS.stop().catch(() => {}).finally(() => {
        nativeTTS.speak({ text: String(text), lang: "de-DE", rate: safeRate, pitch: 1.0, volume: 1.0, category: "ambient" })
          .then(() => { if (typeof onEnd === "function") onEnd(); })
          .catch(() => { if (typeof onEnd === "function") onEnd(); });
      });
      return true;
    } catch { if (typeof onEnd === "function") onEnd(); }
  }
  if (!("speechSynthesis" in window)) return false;
  try {
    window.speechSynthesis.cancel();
    const utt = new SpeechSynthesisUtterance(String(text));
    utt.lang = "de-DE";
    utt.rate = Math.max(0.45, Math.min(1.4, Number(rate) || 0.9));

    const voices = cachedGermanVoices.length ? cachedGermanVoices : getGermanVoices();
    if (voiceURI) {
      const picked = voices.find((v) => v.voiceURI === voiceURI);
      if (picked) utt.voice = picked;
    } else if (voices.length > 0) {
      utt.voice = voices.find((v) => v.lang === "de-DE") || voices[0];
    }

    if (typeof onStart === "function") utt.onstart = onStart;
    if (typeof onEnd === "function") { utt.onend = onEnd; utt.onerror = onEnd; }
    window.speechSynthesis.speak(utt);
    return true;
  } catch {
    return false;
  }
}

export function playSfx(type = "ok", enabled = true) {
  if (!enabled || typeof window === "undefined") return;
  try {
    if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    if (audioCtx.state === "suspended") audioCtx.resume();
    const now = audioCtx.currentTime;
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.connect(gain);
    gain.connect(audioCtx.destination);
    if (type === "ok") {
      osc.type = "triangle";
      osc.frequency.setValueAtTime(523.25, now);
      osc.frequency.setValueAtTime(659.25, now + 0.08);
      osc.frequency.setValueAtTime(783.99, now + 0.16);
      gain.gain.setValueAtTime(0.12, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.34);
      osc.start(now);
      osc.stop(now + 0.34);
    } else if (type === "win") {
      osc.type = "sine";
      [523.25, 659.25, 783.99, 1046.5].forEach((f, idx) => {
        osc.frequency.setValueAtTime(f, now + idx * 0.09);
      });
      gain.gain.setValueAtTime(0.14, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.48);
      osc.start(now);
      osc.stop(now + 0.48);
    } else {
      osc.type = "sawtooth";
      osc.frequency.setValueAtTime(220, now);
      osc.frequency.setValueAtTime(175, now + 0.12);
      gain.gain.setValueAtTime(0.08, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.28);
      osc.start(now);
      osc.stop(now + 0.28);
    }
  } catch {
    // Ignore audio errors on restricted devices
  }
}

export function isSpeechRecognitionSupported() {
  if (typeof window === "undefined") return false;
  return Boolean(window.SpeechRecognition || window.webkitSpeechRecognition);
}

export function isInsecureLocalFile() {
  if (typeof window === "undefined") return false;
  return window.location.protocol === "file:" || window.location.protocol === "content:";
}

export function startGermanRecognition({ onResult, onError, onEnd }) {
  if (isInsecureLocalFile()) {
    onError?.("insecure_protocol");
    return null;
  }
  const SR = typeof window !== "undefined" ? (window.SpeechRecognition || window.webkitSpeechRecognition) : null;
  if (!SR) {
    onError?.("unsupported");
    return null;
  }
  const rec = new SR();
  rec.lang = "de-DE";
  rec.interimResults = false;
  rec.maxAlternatives = 1;
  rec.onresult = (e) => {
    const transcript = e.results?.[0]?.[0]?.transcript || "";
    const confidence = e.results?.[0]?.[0]?.confidence;
    onResult?.(transcript, confidence);
  };
  rec.onerror = (e) => onError?.(e?.error || "mic_error");
  rec.onend = () => onEnd?.();
  try {
    rec.start();
    return rec;
  } catch {
    onError?.("mic_error");
    return null;
  }
}

/**
 * Records raw microphone audio via MediaRecorder so the learner can play back
 * their own voice and compare it directly against the German TTS model.
 */
export async function recordLearnerAudio(durationMs = 4000) {
  if (isInsecureLocalFile()) throw new Error("insecure_protocol");
  if (typeof navigator === "undefined" || !navigator.mediaDevices?.getUserMedia || typeof MediaRecorder === "undefined") {
    throw new Error("recorder_unsupported");
  }
  const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
  const chunks = [];
  const recorder = new MediaRecorder(stream);
  return new Promise((resolve, reject) => {
    recorder.ondataavailable = (ev) => {
      if (ev.data && ev.data.size > 0) chunks.push(ev.data);
    };
    recorder.onerror = () => {
      stream.getTracks().forEach((t) => t.stop());
      reject(new Error("recorder_error"));
    };
    recorder.onstop = () => {
      stream.getTracks().forEach((t) => t.stop());
      const blob = new Blob(chunks, { type: recorder.mimeType || "audio/webm" });
      resolve(URL.createObjectURL(blob));
    };
    recorder.start();
    setTimeout(() => {
      if (recorder.state !== "inactive") recorder.stop();
    }, durationMs);
  });
}

/**
 * Honest word-level alignment between target German text and recognized transcript.
 * Measures transcript match & highlights words to retry (NOT human accent scoring).
 */
export function evaluateTranscriptMatch(targetDe, spokenDe) {
  const norm = (s) => String(s || "")
    .toLowerCase()
    .replace(/[.,!?„“"'():;—-]/g, "")
    .replace(/\s+/g, " ")
    .trim();
  const targetTokens = String(targetDe || "").trim().split(/\s+/).filter(Boolean);
  const spokenNormTokens = norm(spokenDe).split(" ").filter(Boolean);

  const wordResults = targetTokens.map((raw) => {
    const clean = norm(raw);
    const matched = spokenNormTokens.includes(clean);
    return { raw, clean, matched };
  });

  const matchedCount = wordResults.filter((w) => w.matched).length;
  const totalCount = Math.max(1, wordResults.length);
  const matchPct = Math.round((matchedCount / totalCount) * 100);
  const missedWords = wordResults.filter((w) => !w.matched).map((w) => w.raw);

  return { wordResults, matchedCount, totalCount, matchPct, missedWords };
}

/**
 * Live Web Audio API microphone waveform visualizer.
 * Drives real bar heights from actual microphone input frequency/amplitude.
 */
export async function startLiveWaveform(containerEl, onStopReady) {
  if (isInsecureLocalFile()) throw new Error("insecure_protocol");
  if (typeof navigator === "undefined" || !navigator.mediaDevices?.getUserMedia) {
    throw new Error("waveform_unsupported");
  }
  const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
  const ctx = new (window.AudioContext || window.webkitAudioContext)();
  const source = ctx.createMediaStreamSource(stream);
  const analyser = ctx.createAnalyser();
  analyser.fftSize = 64;
  source.connect(analyser);

  const data = new Uint8Array(analyser.frequencyBinCount);
  const bars = containerEl ? Array.from(containerEl.querySelectorAll(".wave-bar")) : [];
  let active = true;

  function tick() {
    if (!active) return;
    analyser.getByteFrequencyData(data);
    bars.forEach((bar, idx) => {
      const val = data[idx % data.length] || 0;
      const pct = Math.max(14, Math.min(100, Math.round((val / 255) * 100)));
      bar.style.height = `${pct}%`;
    });
    requestAnimationFrame(tick);
  }
  requestAnimationFrame(tick);

  const stop = () => {
    active = false;
    stream.getTracks().forEach((t) => t.stop());
    ctx.close().catch(() => {});
    bars.forEach((bar) => { bar.style.height = "18%"; });
  };
  onStopReady?.(stop);
  return stop;
}
