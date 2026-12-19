import { state, saveState } from "./state.js";

export const GERMAN_CHEERS = [
  "Sehr gut! 🎉",
  "Ausgezeichnet! ⭐",
  "Prima! 👏",
  "Wunderbar! ✨",
  "Perfekt! 💪",
  "Super gemacht! 🚀",
  "Genau richtig! ✅"
];

export function randomGermanCheer() {
  return GERMAN_CHEERS[Math.floor(Math.random() * GERMAN_CHEERS.length)];
}

export const LEVELS = [
  { level: 1, name: "Anfänger (مبتدئ)", minXp: 0 },
  { level: 2, name: "A1 Starter", minXp: 120 },
  { level: 3, name: "A1 Entdecker (مستكشف)", minXp: 300 },
  { level: 4, name: "A1 Sprecher (متحدث)", minXp: 550 },
  { level: 5, name: "A1 Profi", minXp: 900 },
  { level: 6, name: "A1 Meister (متقن)", minXp: 1400 }
];

export function getLevelInfo(xp = 0) {
  let current = LEVELS[0];
  let next = LEVELS[1];
  for (let i = 0; i < LEVELS.length; i++) {
    if (xp >= LEVELS[i].minXp) {
      current = LEVELS[i];
      next = LEVELS[i + 1] || null;
    }
  }
  const pct = next
    ? Math.min(100, Math.round(((xp - current.minXp) / (next.minXp - current.minXp)) * 100))
    : 100;
  return { current, next, pct };
}

export const BADGE_DEFS = [
  {
    id: "first_step",
    icon: "🌱",
    title: "الخطوة الأولى",
    desc: "إكمال أول درس أو تمرين",
    check: (s) => s.xp >= 10
  },
  {
    id: "voice_hero",
    icon: "🎙️",
    title: "بطل النطق",
    desc: "إنجاز 3 تمارين تحدث/نطق",
    check: (s) => (s.skills?.sprechen?.done?.length || 0) >= 3
  },
  {
    id: "ears_sharp",
    icon: "🎧",
    title: "أذن ألمانية",
    desc: "إنجاز 3 تدريبات استماع",
    check: (s) => (s.skills?.horen?.done?.length || 0) >= 3
  },
  {
    id: "streak_3",
    icon: "🔥",
    title: "شعلة الاستمرار",
    desc: "سلسلة تعلم 3 أيام متتالية",
    check: (s) => (s.streakDays || 0) >= 3
  },
  {
    id: "coin_hunter",
    icon: "🪙",
    title: "جامع العملات",
    desc: "جمع 150 عملة أو أكثر",
    check: (s) => (s.coins || 0) >= 150
  },
  {
    id: "unit_master",
    icon: "🏆",
    title: "قاهر الوحدات",
    desc: "إكمال 3 وحدات في المنهج",
    check: (s) => (s.completedUnits?.length || 0) >= 3
  },
  {
    id: "xp_500",
    icon: "⭐",
    title: "نجم A1",
    desc: "الوصول إلى 500 نقطة XP",
    check: (s) => (s.xp || 0) >= 500
  }
];

export function checkAndUnlockBadges() {
  const newlyUnlocked = [];
  for (const b of BADGE_DEFS) {
    if (!state.badges.includes(b.id) && b.check(state)) {
      state.badges.push(b.id);
      newlyUnlocked.push(b);
    }
  }
  if (newlyUnlocked.length > 0) saveState();
  return newlyUnlocked;
}

/**
 * Weighted CEFR A1 Readiness Score.
 * Prioritizes Sprechen (35%) and Hören (30%) over Lesen (20%) and Schreiben (15%).
 */
export function computeCefrReadiness(s, masteredVocabCount = 0, totalVocab = 184) {
  const skillPct = (key) => {
    const sk = s.skills?.[key];
    if (!sk) return 0;
    const total = (sk.correct || 0) + (sk.wrong || 0);
    if (total === 0) return 0;
    const acc = sk.correct / total;
    const volume = Math.min(1, (sk.done?.length || 0) / 5);
    return Math.round(acc * volume * 100);
  };
  const h = skillPct("horen");
  const sp = skillPct("sprechen");
  const l = skillPct("lesen");
  const sc = skillPct("schreiben");
  const vocabRatio = totalVocab > 0 ? Math.min(100, Math.round((masteredVocabCount / totalVocab) * 100)) : 0;

  const overall = Math.round(sp * 0.35 + h * 0.30 + l * 0.20 + sc * 0.15);
  let cefrLabel = "Pre-A1 (بداية التأسيس)";
  if (overall >= 80 && vocabRatio >= 40) cefrLabel = "A1 Ready (جاهز لاختبار Goethe A1)";
  else if (overall >= 55) cefrLabel = "A1.3 (متقدم في A1)";
  else if (overall >= 30) cefrLabel = "A1.2 (تقدم جيد)";
  else if (overall >= 10) cefrLabel = "A1.1 (قيد البناء)";

  return { overall, h, sp, l, sc, vocabRatio, cefrLabel };
}

export const DAILY_TARGETS = [
  { key: "vocab", label: "مراجعة كلمات", mins: 5, target: 5, icon: "🃏", actionView: "vocab" },
  { key: "horen", label: "تدريب استماع", mins: 5, target: 2, icon: "🎧", actionView: "skills", skill: "horen" },
  { key: "sprechen", label: "نطق ومحادثة (أولوية)", mins: 10, target: 2, icon: "🎙️", actionView: "pronunciation" },
  { key: "grammar", label: "مراجعة قواعد", mins: 5, target: 1, icon: "📐", actionView: "grammar" },
  { key: "quiz", label: "اختبار تفاعلي شامل", mins: 5, target: 1, icon: "🎮", actionView: "duolingo" }
];
