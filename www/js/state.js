export const STORAGE_KEY = "elshazly_a1_v6_duolingo";
const LEGACY_KEYS = [
  "elshazly_a1_v5_state",
  "elshazly_a1_v4_state",
  "elshazly_a1_v3_state",
  "elshazly_a1_v2_state",
  "elshazly_a1_v1_state"
];

function todayStr() {
  return new Date().toISOString().slice(0, 10);
}

export function createDefaultState() {
  return {
    version: 6,
    currentView: "dashboard",
    activeUnitId: 1,
    activeSkill: "sprechen",
    activeGrammarId: "g1",
    speechRate: 0.9,
    preferredVoiceURI: "",
    sfxEnabled: true,
    matrixEnabled: true,
    completedUnits: [],
    xp: 0,
    coins: 50,
    hearts: 5,
    maxHearts: 5,
    awardedEvents: [],
    xpLog: [],
    unitMastery: {},
    reducedMotion: (typeof window !== "undefined" && window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches) || false,
    selectedTeacher: "male",
    secondsSpent: 0,
    dailyGoalMinutes: 25,
    streakDays: 1,
    lastActiveDate: todayStr(),
    heardWords: [],
    favVocab: [],
    wrongVocab: [],
    wrongQuestions: [],
    answeredQuiz: {},
    srs: {},
    tutorMistakes: [],
    hardSounds: {},
    pronAttempts: [],
    badges: [],
    dailyPlan: {
      date: todayStr(),
      vocab: 0,
      horen: 0,
      sprechen: 0,
      grammar: 0,
      quiz: 0
    },
    skills: {
      horen: { done: [], correct: 0, wrong: 0, weakNote: "الأرقام والمواعيد" },
      sprechen: { done: [], correct: 0, wrong: 0, weakNote: "مخارج CH, R, Ä, Ö, Ü" },
      lesen: { done: [], correct: 0, wrong: 0, weakNote: "فهم الإعلانات والرسائل" },
      schreiben: { done: [], correct: 0, wrong: 0, weakNote: "ترتيب الفعل والأحرف الكبيرة" }
    }
  };
}

export let state = createDefaultState();

function updateStreak(s) {
  const today = todayStr();
  if (!s.lastActiveDate) {
    s.lastActiveDate = today;
    s.streakDays = 1;
    return;
  }
  if (s.lastActiveDate === today) return;
  const last = new Date(s.lastActiveDate + "T00:00:00");
  const cur = new Date(today + "T00:00:00");
  const diffDays = Math.round((cur - last) / 86400000);
  if (diffDays === 1) s.streakDays = (s.streakDays || 0) + 1;
  else if (diffDays > 1) s.streakDays = 1;
  s.lastActiveDate = today;
}

function syncDailyPlan(s) {
  const today = todayStr();
  if (!s.dailyPlan || s.dailyPlan.date !== today) {
    s.dailyPlan = { date: today, vocab: 0, horen: 0, sprechen: 0, grammar: 0, quiz: 0 };
    s.hearts = s.maxHearts || 5;
  }
}

function mergeWithDefaults(parsed) {
  const base = createDefaultState();
  const merged = { ...base, ...parsed };
  merged.skills = {
    horen: { ...base.skills.horen, ...(parsed.skills?.horen || {}) },
    sprechen: { ...base.skills.sprechen, ...(parsed.skills?.sprechen || {}) },
    lesen: { ...base.skills.lesen, ...(parsed.skills?.lesen || {}) },
    schreiben: { ...base.skills.schreiben, ...(parsed.skills?.schreiben || {}) }
  };
  merged.completedUnits = Array.isArray(parsed.completedUnits) ? parsed.completedUnits : [];
  merged.awardedEvents = Array.isArray(parsed.awardedEvents) ? parsed.awardedEvents : [];
  merged.heardWords = Array.isArray(parsed.heardWords) ? parsed.heardWords : [];
  merged.favVocab = Array.isArray(parsed.favVocab) ? parsed.favVocab : [];
  merged.wrongVocab = Array.isArray(parsed.wrongVocab) ? parsed.wrongVocab : [];
  merged.wrongQuestions = Array.isArray(parsed.wrongQuestions) ? parsed.wrongQuestions : [];
  merged.tutorMistakes = Array.isArray(parsed.tutorMistakes) ? parsed.tutorMistakes : [];
  merged.pronAttempts = Array.isArray(parsed.pronAttempts) ? parsed.pronAttempts : [];
  merged.badges = Array.isArray(parsed.badges) ? parsed.badges : [];
  merged.hardSounds = parsed.hardSounds && typeof parsed.hardSounds === "object" ? parsed.hardSounds : {};
  merged.srs = parsed.srs && typeof parsed.srs === "object" ? parsed.srs : {};
  merged.answeredQuiz = parsed.answeredQuiz && typeof parsed.answeredQuiz === "object" ? parsed.answeredQuiz : {};
  merged.coins = typeof parsed.coins === "number" ? parsed.coins : 50;
  merged.hearts = typeof parsed.hearts === "number" ? parsed.hearts : 5;
  merged.version = 6;
  updateStreak(merged);
  syncDailyPlan(merged);
  return merged;
}

export function loadState() {
  try {
    let raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      for (const lk of LEGACY_KEYS) {
        const legacyRaw = localStorage.getItem(lk);
        if (legacyRaw) {
          raw = legacyRaw;
          break;
        }
      }
    }
    if (raw) {
      const parsed = JSON.parse(raw);
      if (parsed && typeof parsed === "object") {
        state = mergeWithDefaults(parsed);
        saveState();
        return state;
      }
    }
  } catch (e) {
    console.warn("State load fallback:", e);
  }
  state = createDefaultState();
  return state;
}

export function saveState() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch (e) {
    console.warn("Storage quota warning:", e);
  }
}

export function awardXpOnce(eventKey, amount, coinBonus = 0) {
  if (!eventKey || state.awardedEvents.includes(eventKey)) return false;
  state.awardedEvents.push(eventKey);
  state.xp += amount;
  state.coins = (state.coins || 0) + (coinBonus || Math.max(2, Math.round(amount / 2)));
  saveState();
  return true;
}

export function awardRepeatable(amount, coins = 5) {
  state.xp += amount;
  state.coins = (state.coins || 0) + coins;
  saveState();
}

export function loseHeart() {
  if (state.hearts > 0) {
    state.hearts -= 1;
    saveState();
  }
  return state.hearts;
}

export function restoreHearts(amount = 5) {
  state.hearts = Math.min(state.maxHearts || 5, (state.hearts || 0) + amount);
  saveState();
  return state.hearts;
}

export function bumpDaily(bucket, inc = 1) {
  syncDailyPlan(state);
  if (bucket in state.dailyPlan) {
    state.dailyPlan[bucket] += inc;
    saveState();
  }
}

export function recordHardSound(soundId, title) {
  if (!soundId) return;
  if (!state.hardSounds[soundId]) {
    state.hardSounds[soundId] = { title: title || soundId, misses: 0, lastAt: Date.now() };
  }
  state.hardSounds[soundId].misses += 1;
  state.hardSounds[soundId].lastAt = Date.now();
  saveState();
}

export function resetAllState() {
  localStorage.removeItem(STORAGE_KEY);
  state = createDefaultState();
  saveState();
  return state;
}

export function recordXpTransaction(amount, reason = "learning") {
  if (!Number.isFinite(amount) || amount <= 0) return;
  if (!Array.isArray(state.xpLog)) state.xpLog = [];
  state.xpLog.push({ amount, reason: String(reason), ts: Date.now() });
  if (state.xpLog.length > 100) state.xpLog = state.xpLog.slice(-100);
  saveState();
}

export function validateBackupPayload(data) {
  const errors = [];
  if (!data || typeof data !== "object" || Array.isArray(data)) {
    return { valid: false, errors: ["البيانات ليست كائن JSON صالحاً."] };
  }
  if (data.xp !== undefined && (typeof data.xp !== "number" || data.xp < 0)) {
    errors.push("قيمة XP غير صالحة.");
  }
  if (data.completedUnits !== undefined && !Array.isArray(data.completedUnits)) {
    errors.push("completedUnits يجب أن تكون مصفوفة.");
  }
  if (data.srs !== undefined && (typeof data.srs !== "object" || data.srs === null)) {
    errors.push("بيانات المراجعة المتباعدة (srs) غير صالحة.");
  }
  return { valid: errors.length === 0, errors };
}

export function importStateData(data) {
  const check = validateBackupPayload(data);
  if (!check.valid) throw new Error("Invalid backup schema: " + check.errors.join(" "));
  state = mergeWithDefaults(data);
  saveState();
  return state;
}
