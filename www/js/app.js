import { UNITS_META, LESSONS_DATA, SOUNDBOARD_ITEMS } from "../data/units.js";
import { VOCAB_DB } from "../data/vocab.js";
import { initAvatarSystem, setAvatarState, setMascotState } from "./avatar.js";
import { GRAMMAR_TOPICS } from "../data/grammar.js";
import { SKILLS_META, HOREN_EXERCISES, SPRECHEN_EXERCISES, LESEN_TEXTS, SCHREIBEN_TASKS } from "../data/skills.js";
import { TUTOR_SCENARIOS, EXAM_BANK } from "../data/exams.js";
import { PHONETICS_GUIDE, detectHardSoundsInWords } from "../data/phonetics.js";
import {
  state, loadState, saveState, awardXpOnce, awardRepeatable,
  loseHeart, restoreHearts, bumpDaily, recordHardSound,
  resetAllState, importStateData
} from "./state.js";
import { recordSrsReview, getDueVocab, getMasteredVocabCount } from "./srs.js";
import {
  getGermanVoices, getGermanVoicesGrouped, speakGerman, playSfx, isSpeechRecognitionSupported,
  startGermanRecognition, recordLearnerAudio, evaluateTranscriptMatch, startLiveWaveform
} from "./audio.js";
import {
  randomGermanCheer, getLevelInfo, BADGE_DEFS,
  checkAndUnlockBadges, computeCefrReadiness, DAILY_TARGETS
} from "./gamification.js";
import { buildAdaptiveSession } from "./quiz_engine.js";
import { initMatrixRain } from "./matrix.js";

const WORD_EMOJI = {
  "Mann": "👨",
  "Frau": "👩",
  "Kind": "🧒",
  "Vater": "👨‍👧",
  "Mutter": "👩‍👦",
  "Bruder": "👦",
  "Schwester": "👧",
  "Eltern": "👨‍👩‍👧‍👦",
  "Sohn": "👦",
  "Tochter": "👧",
  "Opa": "👴",
  "Oma": "👵",
  "Freund": "🤝",
  "Freundin": "👭",
  "Nachbar": "🧑‍🤝‍🧑",
  "Baby": "👶",
  "Haus": "🏠",
  "Wohnung": "🏢",
  "Zimmer": "🚪",
  "Tisch": "🪵",
  "Stuhl": "🪑",
  "Küche": "🍳",
  "Bad": "🛁",
  "Bett": "🛏️",
  "Sofa": "🛋️",
  "Schrank": "🗄️",
  "Fenster": "🪟",
  "Tür": "🚪",
  "Lampe": "💡",
  "Schlüssel": "🔑",
  "Miete": "🧾",
  "Apfel": "🍎",
  "Brot": "🍞",
  "Wasser": "💧",
  "Kaffee": "☕",
  "Milch": "🥛",
  "Tee": "🍵",
  "Saft": "🧃",
  "Reis": "🍚",
  "Fleisch": "🥩",
  "Fisch": "🐟",
  "Käse": "🧀",
  "Ei": "🥚",
  "Banane": "🍌",
  "Tomate": "🍅",
  "Kartoffel": "🥔",
  "Salz": "🧂",
  "Zucker": "🍬",
  "Frühstück": "🥞",
  "Bahnhof": "🚉",
  "Zug": "🚆",
  "Straße": "🛣️",
  "Stadt": "🏙️",
  "Bus": "🚌",
  "Auto": "🚗",
  "Fahrrad": "🚲",
  "Flughafen": "🛫",
  "Flugzeug": "✈️",
  "Fahrkarte": "🎫",
  "Haltestelle": "🚏",
  "Bank": "🏦",
  "Apotheke": "💊",
  "Krankenhaus": "🏥",
  "Hotel": "🏨",
  "Reise": "🧳",
  "Pass": "🛂",
  "Buch": "📘",
  "Arzt": "🩺",
  "Arbeit": "💼",
  "Schule": "🏫",
  "Universität": "🎓",
  "Kurs": "📚",
  "Lehrer": "👨‍🏫",
  "Student": "🧑‍🎓",
  "Prüfung": "📝",
  "Heft": "📓",
  "Stift": "✏️",
  "Büro": "🖥️",
  "Firma": "🏭",
  "Kollege": "👔",
  "Computer": "💻",
  "Supermarkt": "🛒",
  "Geschäft": "🏪",
  "Tasche": "👜",
  "Geld": "💶",
  "Rechnung": "🧾",
  "Hemd": "👕",
  "Hose": "👖",
  "Jacke": "🧥",
  "Schuh": "👟",
  "Kleid": "👗",
  "Zahl": "🔢",
  "null": "0️⃣",
  "eins": "1️⃣",
  "zehn": "🔟",
  "zwanzig": "2️⃣0️⃣",
  "hundert": "💯",
  "Euro": "💶",
  "Preis": "🏷️",
  "Tag": "🌞",
  "Woche": "📅",
  "Monat": "🗓️",
  "Jahr": "🎊",
  "Uhr": "⏰",
  "Minute": "⏱️",
  "Stunde": "⌛",
  "Wochenende": "🌴",
  "Termin": "📌",
  "heute": "📍",
  "morgen": "🌅",
  "gestern": "⏪",
  "Kopf": "🗣️",
  "Hand": "✋",
  "Auge": "👁️",
  "Bauch": "🫃",
  "Fieber": "🤒",
  "Medizin": "💊",
  "Wetter": "⛅",
  "Sonne": "☀️",
  "Regen": "🌧️",
  "Sommer": "🏖️",
  "Winter": "❄️",
  "Hobby": "🎨",
  "Musik": "🎵",
  "Sport": "🏅",
  "Fußball": "⚽",
  "Pause": "☕",
  "Handy": "📱",
  "Wie geht’s?": "🙂",
  "Alles klar!": "👌",
  "Kein Problem!": "🤗",
  "Entschuldigung!": "🙏",
  "Ich habe keine Ahnung.": "🤷",
  "Bis später!": "👋",
  "Guten Appetit!": "🍽️",
  "Gute Nacht!": "🌙",
  "Guten Morgen": "🌅",
  "Guten Tag": "☀️",
  "Guten Abend": "🌆",
  "Auf Wiedersehen": "👋",
  "Tschüss": "✌️",
  "Bitte": "🙏",
  "Danke": "💐",
  "Name": "🪪",
  "Vorname": "🏷️",
  "Familienname": "👨‍👩‍👧",
  "Land": "🌍",
  "Sprache": "🗣️",
  "lernen": "📖",
  "wohnen": "🏡",
  "sprechen": "🗣️",
  "kaufen": "🛍️",
  "machen": "🛠️",
  "gehen": "🚶",
  "kommen": "🏃",
  "fahren": "🚗",
  "essen": "🍴",
  "trinken": "🥤",
  "lesen": "📚",
  "schreiben": "✍️",
  "hören": "👂",
  "sehen": "👀",
  "arbeiten": "💼",
  "schlafen": "😴",
  "suchen": "🔍",
  "finden": "💡",
  "helfen": "🤝",
  "verstehen": "🧠",
  "bezahlen": "💳",
  "aufstehen": "⏰",
  "einkaufen": "🛒",
  "anrufen": "📞",
  "groß": "🐘",
  "klein": "🐜",
  "gut": "👍",
  "schlecht": "👎",
  "neu": "✨",
  "alt": "🏛️",
  "teuer": "💎",
  "billig": "🪙",
  "schnell": "⚡",
  "langsam": "🐢",
  "einfach": "🟢",
  "schwer": "🏋️",
  "Montag": "1️⃣",
  "Dienstag": "2️⃣",
  "Mittwoch": "3️⃣",
  "Donnerstag": "4️⃣",
  "Freitag": "🕌",
  "Samstag": "6️⃣",
  "Sonntag": "7️⃣",
  "Frühling": "🌸",
  "Herbst": "🍂",
  "rot": "🔴",
  "blau": "🔵",
  "grün": "🟢",
  "gelb": "🟡",
  "schwarz": "⚫",
  "weiß": "⚪",
  "braun": "🟤",
  "orange": "🟠",
  "grau": "🩶",
  "Restaurant": "🍽️",
  "Kino": "🎬",
  "Museum": "🏛️",
  "Park": "🌳",
  "Post": "📮",
  "Bäckerei": "🥐",
  "Markt": "🧺",
  "Brücke": "🌉",
  "Polizei": "🚓",
  "links": "⬅️",
  "rechts": "➡️",
  "geradeaus": "⬆️",
  "Ingenieur": "👷",
  "Kellner": "🧑‍🍳",
  "Verkäufer": "🧑‍💼",
  "Koch": "👨‍🍳",
  "Fahrer": "🚕",
  "Polizist": "👮",
  "Hähnchen": "🍗",
  "Salat": "🥗",
  "Suppe": "🍲",
  "Pizza": "🍕",
  "Kuchen": "🍰",
  "Obst": "🍇",
  "Gemüse": "🥦",
  "Schokolade": "🍫",
  "Nudeln": "🍝",
  "Brille": "👓",
  "Regenschirm": "☂️",
  "Zeitung": "📰",
  "Brief": "✉️",
  "Geschenk": "🎁",
  "Blume": "🌷",
  "Foto": "📸",
  "Gitarre": "🎸",
  "Seife": "🧼",
  "Handtuch": "🧻",
  "fragen": "❓",
  "antworten": "💬",
  "warten": "⏳",
  "öffnen": "🔓",
  "schließen": "🔒",
  "kochen": "🍳",
  "tanzen": "💃",
  "schwimmen": "🏊",
  "singen": "🎤",
  "lachen": "😂",
  "weinen": "😢",
  "warm": "🌤️",
  "kalt": "🧊",
  "heiß": "🔥",
  "müde": "🥱",
  "glücklich": "😄",
  "traurig": "😔",
  "gesund": "💚",
  "krank": "🤒",
  "lecker": "😋",
  "wichtig": "⭐",
  "lustig": "🤣",
  "freundlich": "😊",
  "ruhig": "🤫",
  "laut": "📢",
  "Januar": "❄️",
  "Februar": "🌨️",
  "März": "🌱",
  "April": "🌦️",
  "Mai": "🌼",
  "Juni": "☀️",
  "Juli": "🏖️",
  "August": "🍉",
  "September": "🍂",
  "Oktober": "🎃",
  "November": "🌧️",
  "Dezember": "🎄",
  "Hund": "🐕",
  "Katze": "🐈",
  "Vogel": "🐦",
  "Pferd": "🐎",
  "Kuh": "🐄",
  "Schaf": "🐑",
  "Löwe": "🦁",
  "Elefant": "🐘",
  "Maus": "🐭",
  "Bär": "🐻",
  "Baum": "🌳",
  "Berg": "⛰️",
  "Meer": "🌊",
  "Fluss": "🏞️",
  "See": "💧",
  "Wald": "🌲",
  "Strand": "🏖️",
  "Wüste": "🏜️",
  "Himmel": "🌌",
  "Stern": "⭐",
  "Mond": "🌙",
  "Wolke": "☁️",
  "Ohr": "👂",
  "Nase": "👃",
  "Mund": "👄",
  "Zahn": "🦷",
  "Rücken": "🧍",
  "Arm": "💪",
  "Bein": "🦵",
  "Fuß": "🦶",
  "Finger": "☝️",
  "Herz": "❤️",
  "Hals": "🧣",
  "Gabel": "🍴",
  "Messer": "🔪",
  "Löffel": "🥄",
  "Teller": "🍽️",
  "Tasse": "☕",
  "Glas": "🥛",
  "Topf": "🍲",
  "Pfanne": "🍳",
  "Kühlschrank": "🧊",
  "Herd": "🔥",
  "Spiegel": "🪞",
  "Teppich": "🧶",
  "Kissen": "🛏️",
  "Decke": "🛋️",
  "Waschmaschine": "🧺",
  "Mütze": "🧢",
  "Schal": "🧣",
  "Handschuh": "🧤",
  "Gürtel": "🪢",
  "Socke": "🧦",
  "Pullover": "🧶",
  "Mantel": "🧥",
  "T-Shirt": "👕",
  "Rock": "👗",
  "Ring": "💍",
  "bringen": "📦",
  "nehmen": "🤲",
  "geben": "🎁",
  "bekommen": "📬",
  "bleiben": "🏠",
  "vergessen": "🤷",
  "erklären": "🧑‍🏫",
  "besuchen": "🚪",
  "treffen": "🤝",
  "einladen": "💌",
  "beginnen": "▶️",
  "enden": "⏹️",
  "feiern": "🎉",
  "reisen": "🧳",
  "fliegen": "✈️",
  "wandern": "🥾",
  "reparieren": "🔧",
  "putzen": "🧹",
  "waschen": "🫧",
  "aufräumen": "🗂️",
  "schön": "😍",
  "hässlich": "😖",
  "hell": "💡",
  "dunkel": "🌑",
  "sauber": "✨",
  "schmutzig": "🧽",
  "voll": "🥤",
  "leer": "🫙",
  "offen": "🔓",
  "geschlossen": "🔒",
  "jung": "🧒",
  "stark": "💪",
  "schwach": "😮‍💨",
  "richtig": "✅",
  "falsch": "❌",
  "pünktlich": "⏰"
};

function getEmoji(de) {
  return WORD_EMOJI[de] || "🇩🇪";
}

function showToast(msg) {
  const el = document.getElementById("toast");
  if (!el) return;
  el.textContent = msg;
  el.classList.remove("hidden");
  clearTimeout(window._toastTimer);
  window._toastTimer = setTimeout(() => el.classList.add("hidden"), 2600);
}

function celebrate(big = false) {
  if (typeof window.confetti === "function") {
    window.confetti({
      particleCount: big ? 90 : 35,
      spread: big ? 75 : 50,
      origin: { y: 0.65 }
    });
  }
}

function speakWord(text, rateOverride) {
  const rate = rateOverride || state.speechRate || 0.9;
  const fallbackMs = Math.min(5000, Math.max(1800, String(text || "").length * 105));
  const ok = speakGerman(text, rate, state.preferredVoiceURI || "", {
    onStart: () => setAvatarState("speaking"),
    onEnd: () => setAvatarState("idle")
  });
  if (ok) {
    setAvatarState("speaking", { autoResetMs: fallbackMs });
  } else {
    setAvatarState("idle");
    showToast("النطق الصوتي غير متوفر في هذا المتصفح.");
  }
  return ok;
}

function syncTopBar() {
  const set = (id, v) => { const el = document.getElementById(id); if (el) el.textContent = v; };
  set("top-streak", state.streakDays || 1);
  set("top-coins", state.coins || 0);
  set("top-hearts", state.hearts ?? 5);
  set("top-xp", state.xp || 0);
  const unlocked = checkAndUnlockBadges();
  if (unlocked.length > 0) {
    playSfx("win", state.sfxEnabled);
    celebrate(true);
    showToast(`🏅 شارة جديدة: ${unlocked[0].title}!`);
  }
}

function recordSkillAttempt(skillKey, itemId, isCorrect, weakLabel) {
  const s = state.skills[skillKey];
  if (!s) return;
  if (isCorrect) {
    s.correct += 1;
    if (!s.done.includes(itemId)) s.done.push(itemId);
    awardXpOnce(`skill_${skillKey}_${itemId}`, 15, 8);
    bumpDaily(skillKey === "horen" ? "horen" : skillKey === "sprechen" ? "sprechen" : "quiz", 1);
  } else {
    s.wrong += 1;
    if (weakLabel) s.weakNote = weakLabel;
  }
  saveState();
  syncTopBar();
}

// --- NAVIGATION ---
let examTimerId = null;
function stopExamTimer() {
  if (examTimerId) {
    clearInterval(examTimerId);
    examTimerId = null;
  }
}

export function switchView(viewName) {
  if (viewName !== "exams") stopExamTimer();
  state.currentView = viewName;
  saveState();
  const views = ["dashboard", "duolingo", "pronunciation", "units", "lesson", "skills", "vocab", "grammar", "tutor", "exams"];
  views.forEach((v) => {
    const el = document.getElementById(`view-${v}`);
    if (el) el.classList.toggle("hidden", v !== viewName);
  });
  document.querySelectorAll(".nav-btn").forEach((btn) => {
    const active = btn.dataset.view === viewName;
    btn.className = active
      ? "nav-btn shrink-0 px-3 py-1.5 rounded-xl text-xs font-extrabold transition bg-emerald-500 text-white shadow-sm"
      : "nav-btn shrink-0 px-3 py-1.5 rounded-xl text-xs font-extrabold transition text-slate-700 hover:bg-emerald-50";
  });
  document.querySelectorAll(".m-nav-btn").forEach((btn) => {
    const active = btn.dataset.view === viewName;
    btn.className = active
      ? "m-nav-btn flex flex-col items-center justify-center py-1.5 rounded-xl text-[10px] font-black text-emerald-700 bg-emerald-50"
      : "m-nav-btn flex flex-col items-center justify-center py-1.5 rounded-xl text-[10px] font-bold text-slate-500";
  });

  syncTopBar();
  if (viewName === "dashboard") renderDashboard();
  if (viewName === "duolingo") renderDuolingoView();
  if (viewName === "pronunciation") renderPronunciationView();
  if (viewName === "units") renderUnits();
  if (viewName === "lesson") renderLesson(state.activeUnitId);
  if (viewName === "skills") renderSkillsHub(state.activeSkill || "sprechen");
  if (viewName === "vocab") renderVocabView();
  if (viewName === "grammar") renderGrammarView();
  if (viewName === "tutor") renderTutorView();
  if (viewName === "exams") renderExamsView();
  window.scrollTo({ top: 0, behavior: "smooth" });
}

// --- DASHBOARD ---
function renderDashboard() {
  const mastered = getMasteredVocabCount(state.srs);
  const lvl = getLevelInfo(state.xp || 0);
  const cefr = computeCefrReadiness(state, mastered, VOCAB_DB.length);

  document.getElementById("dash-level-badge").textContent = `${lvl.current.level} • ${lvl.current.name}`;
  document.getElementById("dash-cefr-label").textContent = cefr.cefrLabel;
  document.getElementById("dash-level-pct").textContent = `${lvl.pct}%`;
  document.getElementById("dash-level-bar").style.width = `${lvl.pct}%`;
  document.getElementById("dash-level-next").textContent = lvl.next
    ? `تبقى ${lvl.next.minXp - state.xp} XP للوصول إلى ${lvl.next.name}`
    : "وصلت إلى أعلى مستوى في A1! مستعد لـ A2 🚀";

  document.getElementById("stat-words").textContent = `${mastered} / ${VOCAB_DB.length}`;
  document.getElementById("stat-units-done").textContent = `${state.completedUnits.length} / ${UNITS_META.length}`;
  document.getElementById("stat-cefr-pct").textContent = `${cefr.overall}%`;

  const hardEntries = Object.entries(state.hardSounds || {}).sort((a, b) => b[1].misses - a[1].misses);
  document.getElementById("stat-hard-sounds").textContent = hardEntries.length > 0
    ? hardEntries.slice(0, 2).map(([, v]) => v.title.split(" ")[0]).join("، ")
    : "ممتاز! لا يوجد";

  // Mascot contextual tip
  const bubble = document.getElementById("mascot-bubble");
  if (hardEntries.length > 0) {
    bubble.textContent = `«ركز اليوم على صوت ${hardEntries[0][1].title} في مختبر النطق!»`;
  } else if (state.xp < 50) {
    bubble.textContent = `«Hallo! ابدأ بتحدي اليوم لكسب +50 XP وشارتك الأولى!»`;
  } else {
    bubble.textContent = `«${randomGermanCheer()} استمر على سلسلة ${state.streakDays} أيام!»`;
  }

  // Daily 20-30 min journey
  const dpList = document.getElementById("daily-plan-list");
  dpList.innerHTML = "";
  let doneTasks = 0;
  DAILY_TARGETS.forEach((t) => {
    const cur = state.dailyPlan?.[t.key] || 0;
    const isDone = cur >= t.target;
    if (isDone) doneTasks++;
    const row = document.createElement("div");
    row.className = `flex items-center justify-between gap-3 p-3 rounded-2xl border-2 transition ${isDone ? "bg-emerald-50 border-emerald-300" : "bg-slate-50 border-slate-200"}`;
    row.innerHTML = `
      <div class="flex items-center gap-2.5 min-w-0">
        <span class="text-xl shrink-0">${t.icon}</span>
        <div class="min-w-0">
          <div class="text-xs sm:text-sm font-extrabold text-slate-900 truncate">${t.label} <span class="text-[11px] text-slate-500">(${t.mins} د)</span></div>
          <div class="text-[11px] font-bold ${isDone ? "text-emerald-700" : "text-slate-500"}">${Math.min(cur, t.target)} / ${t.target} ${isDone ? "✓ مكتمل" : ""}</div>
        </div>
      </div>
      <button class="shrink-0 px-3 py-1.5 rounded-xl text-xs font-extrabold ${isDone ? "bg-emerald-200 text-emerald-900" : "bg-emerald-500 hover:bg-emerald-600 text-white"}">${isDone ? "مراجعة" : "ابدأ"}</button>
    `;
    row.querySelector("button").addEventListener("click", () => {
      if (t.skill) state.activeSkill = t.skill;
      switchView(t.actionView);
    });
    dpList.appendChild(row);
  });
  document.getElementById("daily-total-label").textContent = `${doneTasks} / ${DAILY_TARGETS.length} مهام`;

  // 4 skills cards
  const grid = document.getElementById("dash-skills-grid");
  grid.innerHTML = "";
  const skillMap = [
    { key: "sprechen", pct: cefr.sp, color: "bg-rose-500", weight: "35%" },
    { key: "horen", pct: cefr.h, color: "bg-sky-500", weight: "30%" },
    { key: "lesen", pct: cefr.l, color: "bg-amber-500", weight: "20%" },
    { key: "schreiben", pct: cefr.sc, color: "bg-emerald-500", weight: "15%" }
  ];
  skillMap.forEach((item) => {
    const meta = SKILLS_META[item.key];
    const card = document.createElement("button");
    card.className = "text-right bg-slate-50 hover:bg-white rounded-2xl p-4 border-2 border-slate-200 hover:border-emerald-400 transition space-y-2";
    card.innerHTML = `
      <div class="flex items-center justify-between">
        <span class="font-extrabold text-sm text-slate-900">${meta.icon} ${meta.name}</span>
        <span class="text-[11px] font-bold text-slate-500">وزن ${item.weight}</span>
      </div>
      <div class="flex items-baseline justify-between">
        <span class="text-xs font-bold de-text text-slate-600">${meta.deName}</span>
        <span class="text-sm font-black text-slate-900">${item.pct}%</span>
      </div>
      <div class="w-full h-2.5 bg-slate-200 rounded-full overflow-hidden">
        <div class="${item.color} h-full rounded-full transition-all" style="width:${item.pct}%"></div>
      </div>
    `;
    card.addEventListener("click", () => {
      if (item.key === "sprechen") switchView("pronunciation");
      else { state.activeSkill = item.key; switchView("skills"); }
    });
    grid.appendChild(card);
  });

  // Badges grid
  const bGrid = document.getElementById("dash-badges-grid");
  bGrid.innerHTML = "";
  BADGE_DEFS.forEach((b) => {
    const unlocked = state.badges.includes(b.id);
    const el = document.createElement("div");
    el.className = `rounded-2xl p-3 text-center border-2 space-y-1 transition ${unlocked ? "bg-amber-50 border-amber-300 shadow-sm" : "bg-slate-50 border-slate-200 opacity-50 grayscale"}`;
    el.innerHTML = `
      <div class="text-2xl">${b.icon}</div>
      <div class="text-xs font-black text-slate-900">${b.title}</div>
      <div class="text-[10px] font-semibold text-slate-600 leading-tight">${b.desc}</div>
    `;
    bGrid.appendChild(el);
  });
}

// --- DUOLINGO INTERACTIVE QUIZ ARENA ---
let duoSession = [];
let duoIdx = 0;
let duoCorrectCount = 0;
let duoLocked = false;

function startNewDuoSession() {
  duoSession = buildAdaptiveSession({
    vocabDb: VOCAB_DB,
    examBank: EXAM_BANK,
    wrongVocabIds: state.wrongVocab,
    wrongQuestionIds: state.wrongQuestions,
    count: 8
  });
  duoIdx = 0;
  duoCorrectCount = 0;
  duoLocked = false;
  renderDuoQuestion();
}

function renderDuolingoView() {
  if (duoSession.length === 0) startNewDuoSession();
  else renderDuoQuestion();
}

function showDuoFeedback(isCorrect, explanation, qObj) {
  duoLocked = true;
  const fbBar = document.getElementById("duo-feedback-bar");
  const fbTitle = document.getElementById("duo-fb-title");
  const fbText = document.getElementById("duo-fb-text");
  fbBar.classList.remove("hidden");

  if (isCorrect) {
    duoCorrectCount++;
    awardRepeatable(15, 8);
    playSfx("ok", state.sfxEnabled);
    celebrate(false);
    fbBar.className = "rounded-2xl p-4 bg-emerald-100 border-2 border-emerald-400 text-emerald-950 anim-pop";
    fbTitle.textContent = `${randomGermanCheer()} (+15 XP • +8 🪙)`;
    fbText.textContent = explanation;
    if (qObj.vocabId) state.wrongVocab = state.wrongVocab.filter((id) => id !== qObj.vocabId);
    if (qObj.examId) state.wrongQuestions = state.wrongQuestions.filter((id) => id !== qObj.examId);
  } else {
    loseHeart();
    playSfx("err", state.sfxEnabled);
    const stage = document.getElementById("duo-question-stage");
    stage.classList.remove("anim-shake");
    void stage.offsetWidth;
    stage.classList.add("anim-shake");
    fbBar.className = "rounded-2xl p-4 bg-rose-100 border-2 border-rose-400 text-rose-950";
    fbTitle.textContent = "ليست صحيحة تماماً — راجع الإجابة:";
    fbText.textContent = explanation;
    if (qObj.vocabId && !state.wrongVocab.includes(qObj.vocabId)) state.wrongVocab.push(qObj.vocabId);
    if (qObj.examId && !state.wrongQuestions.includes(qObj.examId)) state.wrongQuestions.push(qObj.examId);
  }
  saveState();
  syncTopBar();
  document.getElementById("duo-hearts").textContent = state.hearts;
  const refillBtn = document.getElementById("duo-refill-hearts-btn");
  if (refillBtn) refillBtn.classList.toggle("hidden", state.hearts > 0);
}

function renderDuoQuestion() {
  const stage = document.getElementById("duo-question-stage");
  const fbBar = document.getElementById("duo-feedback-bar");
  const pctBar = document.getElementById("duo-progress-bar");
  fbBar.classList.add("hidden");
  duoLocked = false;
  document.getElementById("duo-hearts").textContent = state.hearts;

  const pct = duoSession.length > 0 ? Math.round((duoIdx / duoSession.length) * 100) : 0;
  pctBar.style.width = `${pct}%`;

  if (duoIdx >= duoSession.length) {
    pctBar.style.width = "100%";
    bumpDaily("quiz", 1);
    awardRepeatable(30, 20);
    playSfx("win", state.sfxEnabled);
    celebrate(true);
    syncTopBar();
    stage.innerHTML = `
      <div class="text-center space-y-4 py-6 anim-pop">
        <div class="text-5xl">🎉</div>
        <h3 class="text-2xl font-black text-emerald-700">Wunderbar! أنهيت الجلسة</h3>
        <p class="text-sm font-bold text-slate-700">نتيجتك: <span class="text-emerald-700 text-lg">${duoCorrectCount} / ${duoSession.length}</span> (+30 XP مكافأة • +20 🪙)</p>
        <div class="flex flex-wrap justify-center gap-2.5 pt-2">
          <button id="duo-play-again" class="btn-3d btn-3d-green px-6 py-3 rounded-2xl text-sm font-black">جلسة جديدة</button>
          <button id="duo-go-pron" class="btn-3d bg-rose-500 text-white px-5 py-3 rounded-2xl text-sm font-black">🎙️ تمرن على النطق</button>
        </div>
      </div>
    `;
    stage.querySelector("#duo-play-again").addEventListener("click", startNewDuoSession);
    stage.querySelector("#duo-go-pron").addEventListener("click", () => switchView("pronunciation"));
    return;
  }

  const q = duoSession[duoIdx];
  stage.className = "min-h-[280px] flex flex-col justify-center space-y-4 anim-pop";

  if (q.kind === "article") {
    stage.innerHTML = `
      <div class="text-center space-y-2">
        <span class="px-3 py-1 rounded-full bg-sky-100 text-sky-800 text-xs font-extrabold">أداة التعريف</span>
        <h3 class="text-lg font-black text-slate-900">${q.prompt}</h3>
        <div class="text-5xl pt-1">${getEmoji(q.deWord)}</div>
        <div class="text-3xl font-black de-text text-slate-900">${q.deWord}</div>
        <div class="text-xs font-bold text-slate-500">(${q.arHint})</div>
        <button id="duo-spk-btn" class="mt-1 px-4 py-1.5 rounded-full bg-slate-100 hover:bg-slate-200 text-xs font-bold">🔊 استمع</button>
      </div>
      <div class="grid grid-cols-3 gap-3 pt-2">
        <button data-art="der" class="duo-art-btn btn-3d btn-3d-blue py-4 rounded-2xl text-xl font-black de-text">DER</button>
        <button data-art="die" class="duo-art-btn btn-3d btn-3d-red py-4 rounded-2xl text-xl font-black de-text">DIE</button>
        <button data-art="das" class="duo-art-btn btn-3d btn-3d-green py-4 rounded-2xl text-xl font-black de-text">DAS</button>
      </div>
    `;
    stage.querySelector("#duo-spk-btn").addEventListener("click", () => speakWord(q.deWord));
    stage.querySelectorAll(".duo-art-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        if (duoLocked) return;
        const ok = btn.dataset.art === q.correct;
        speakWord(q.speakText);
        showDuoFeedback(ok, q.why, q);
      });
    });
  } else if (q.kind === "listen_mcq" || q.kind === "translate" || q.kind === "mcq") {
    stage.innerHTML = `
      <div class="space-y-2 text-center">
        <span class="px-3 py-1 rounded-full bg-emerald-100 text-emerald-800 text-xs font-extrabold">${q.kind === "listen_mcq" ? "🎧 استمع واختر" : q.kind === "translate" ? "🌐 ترجم" : "📝 قواعد A1"}</span>
        <h3 class="text-lg font-black text-slate-900">${q.prompt}</h3>
        ${q.speakText ? `<div class="flex justify-center gap-2 pt-1">
          <button id="duo-spk-btn" class="btn-3d bg-sky-500 hover:bg-sky-600 text-white px-5 py-2.5 rounded-2xl text-sm font-black">🔊 استمع</button>
          <button id="duo-spk-slow" class="btn-3d bg-slate-100 hover:bg-slate-200 text-slate-800 px-3 py-2.5 rounded-2xl text-xs font-bold">🐢 بطيء</button>
        </div>` : ""}
      </div>
      <div class="grid grid-cols-2 gap-3 pt-2" id="duo-opts-grid"></div>
    `;
    const spk = stage.querySelector("#duo-spk-btn");
    const slow = stage.querySelector("#duo-spk-slow");
    if (spk) spk.addEventListener("click", () => speakWord(q.speakText, 0.92));
    if (slow) slow.addEventListener("click", () => speakWord(q.speakText, 0.58));
    if (q.kind === "listen_mcq") setTimeout(() => speakWord(q.speakText, 0.88), 250);

    const grid = stage.querySelector("#duo-opts-grid");
    q.options.forEach((opt, i) => {
      const btn = document.createElement("button");
      const rawWord = opt.replace(/^(der|die|das)\s+/i, "").trim();
      btn.className = "duo-option flex flex-col items-center justify-center gap-1.5 text-center min-h-[82px]";
      btn.innerHTML = `${q.kind === "translate" ? `<span class="text-2xl">${getEmoji(rawWord)}</span>` : ""}<span class="text-sm sm:text-base ${q.kind === "translate" ? "de-text" : ""}">${opt}</span>`;
      btn.addEventListener("click", () => {
        if (duoLocked) return;
        const ok = i === q.correct;
        btn.classList.add(ok ? "correct" : "wrong");
        if (!ok) grid.children[q.correct]?.classList.add("correct");
        showDuoFeedback(ok, q.why, q);
      });
      grid.appendChild(btn);
    });
  } else if (q.kind === "listen_type" || q.kind === "fill") {
    stage.innerHTML = `
      <div class="text-center space-y-2">
        <span class="px-3 py-1 rounded-full bg-indigo-100 text-indigo-800 text-xs font-extrabold">${q.kind === "listen_type" ? "⌨️ استمع واكتب" : "✏️ أكمل الفراغ"}</span>
        <h3 class="text-lg font-black text-slate-900">${q.prompt}</h3>
        ${q.arHint ? `<p class="text-xs font-bold text-slate-500">${q.arHint}</p>` : ""}
        ${q.speakText ? `<div class="flex justify-center gap-2">
          <button id="duo-spk-btn" class="btn-3d bg-sky-500 text-white px-5 py-2.5 rounded-2xl text-sm font-black">🔊 استمع</button>
          <button id="duo-spk-slow" class="btn-3d bg-slate-100 text-slate-800 px-3 py-2.5 rounded-2xl text-xs font-bold">🐢 بطيء</button>
        </div>` : ""}
      </div>
      <div class="space-y-3 pt-2">
        <input id="duo-type-inp" type="text" dir="ltr" placeholder="اكتب الإجابة بالألمانية..." class="w-full px-4 py-3.5 rounded-2xl border-2 border-slate-300 focus:border-sky-500 focus:outline-none text-base font-bold de-block bg-slate-50" />
        <button id="duo-check-inp" class="w-full btn-3d btn-3d-green py-3 rounded-2xl font-black text-sm">تحقق من الإجابة</button>
      </div>
    `;
    const spk = stage.querySelector("#duo-spk-btn");
    const slow = stage.querySelector("#duo-spk-slow");
    if (spk) spk.addEventListener("click", () => speakWord(q.speakText, 0.9));
    if (slow) slow.addEventListener("click", () => speakWord(q.speakText, 0.58));
    if (q.kind === "listen_type") setTimeout(() => speakWord(q.speakText, 0.85), 250);

    const check = () => {
      if (duoLocked) return;
      const val = stage.querySelector("#duo-type-inp").value.trim().toLowerCase();
      const target = q.answer.trim().toLowerCase();
      const ok = val === target;
      showDuoFeedback(ok, q.why, q);
    };
    stage.querySelector("#duo-check-inp").addEventListener("click", check);
    stage.querySelector("#duo-type-inp").addEventListener("keydown", (e) => { if (e.key === "Enter") check(); });
  } else if (q.kind === "order") {
    let picked = [];
    stage.innerHTML = `
      <div class="text-center space-y-2">
        <span class="px-3 py-1 rounded-full bg-amber-100 text-amber-800 text-xs font-extrabold">🧩 رتب الجملة</span>
        <h3 class="text-base sm:text-lg font-black text-slate-900">${q.prompt}</h3>
      </div>
      <div id="duo-order-answer" dir="ltr" class="min-h-[60px] p-3 rounded-2xl bg-slate-50 border-2 border-dashed border-slate-300 flex flex-wrap gap-2 items-center"></div>
      <div id="duo-order-bank" dir="ltr" class="flex flex-wrap justify-center gap-2"></div>
      <div class="flex gap-2">
        <button id="duo-order-clear" class="px-4 py-3 rounded-2xl bg-slate-100 text-slate-700 font-bold text-xs">مسح</button>
        <button id="duo-order-check" class="flex-1 btn-3d btn-3d-green py-3 rounded-2xl font-black text-sm">تحقق من الترتيب</button>
      </div>
    `;
    const ansEl = stage.querySelector("#duo-order-answer");
    const bankEl = stage.querySelector("#duo-order-bank");
    const renderBank = () => {
      ansEl.innerHTML = picked.map((w) => `<span class="px-3 py-1.5 rounded-xl bg-sky-100 border border-sky-300 text-sky-900 text-sm font-bold de-text">${w}</span>`).join("");
      bankEl.innerHTML = "";
      q.words.forEach((w, wi) => {
        const used = picked.filter((x) => x === w).length >= q.words.filter((x) => x === w).length;
        const b = document.createElement("button");
        b.className = `px-3.5 py-2 rounded-xl border-2 text-sm font-bold de-text transition ${used ? "opacity-30 bg-slate-100 border-slate-200" : "bg-white border-slate-300 hover:border-sky-400"}`;
        b.textContent = w;
        b.disabled = used;
        b.addEventListener("click", () => { picked.push(w); renderBank(); });
        bankEl.appendChild(b);
      });
    };
    renderBank();
    stage.querySelector("#duo-order-clear").addEventListener("click", () => { picked = []; renderBank(); });
    stage.querySelector("#duo-order-check").addEventListener("click", () => {
      if (duoLocked) return;
      const built = picked.join(" ").replace(/\s+/g, " ").trim().toLowerCase();
      const target = q.correctSentence.replace(/\s+/g, " ").trim().toLowerCase();
      const ok = built === target;
      if (ok && q.speakText) speakWord(q.speakText);
      showDuoFeedback(ok, `الجملة الصحيحة: «${q.correctSentence}» — ${q.why}`, q);
    });
  } else if (q.kind === "match") {
    let selDe = null;
    let matchedIds = new Set();
    const deList = [...q.pairs].sort(() => Math.random() - 0.5);
    const arList = [...q.pairs].sort(() => Math.random() - 0.5);
    stage.innerHTML = `
      <div class="text-center space-y-1">
        <span class="px-3 py-1 rounded-full bg-purple-100 text-purple-800 text-xs font-extrabold">🔗 وصّل الأزواج</span>
        <h3 class="text-lg font-black text-slate-900">${q.prompt}</h3>
      </div>
      <div class="grid grid-cols-2 gap-3 pt-2">
        <div id="duo-match-de" class="space-y-2"></div>
        <div id="duo-match-ar" class="space-y-2"></div>
      </div>
    `;
    const deWrap = stage.querySelector("#duo-match-de");
    const arWrap = stage.querySelector("#duo-match-ar");
    const draw = () => {
      deWrap.innerHTML = "";
      arWrap.innerHTML = "";
      deList.forEach((p) => {
        const done = matchedIds.has(p.id);
        const b = document.createElement("button");
        b.className = `w-full duo-option text-sm de-text ${done ? "correct opacity-60" : selDe === p.id ? "selected" : ""}`;
        b.textContent = p.de;
        b.disabled = done;
        b.addEventListener("click", () => { selDe = p.id; speakWord(p.de); draw(); });
        deWrap.appendChild(b);
      });
      arList.forEach((p) => {
        const done = matchedIds.has(p.id);
        const b = document.createElement("button");
        b.className = `w-full duo-option text-sm ${done ? "correct opacity-60" : ""}`;
        b.textContent = p.ar;
        b.disabled = done;
        b.addEventListener("click", () => {
          if (!selDe || duoLocked) return;
          if (selDe === p.id) {
            matchedIds.add(p.id);
            selDe = null;
            playSfx("ok", state.sfxEnabled);
            draw();
            if (matchedIds.size === q.pairs.length) showDuoFeedback(true, q.why, q);
          } else {
            playSfx("err", state.sfxEnabled);
            b.classList.add("wrong");
            setTimeout(() => b.classList.remove("wrong"), 380);
          }
        });
        arWrap.appendChild(b);
      });
    };
    draw();
  }
}

// --- PRONUNCIATION & PHONETICS LAB (LIVE WAVEFORM + RECORDING + PHONEME DIAGNOSIS) ---
function populateGermanVoices() {
  const sel = document.getElementById("pron-voice-select");
  if (!sel) return;
  const { all, female, male, unknown } = getGermanVoicesGrouped();
  sel.innerHTML = "";
  if (all.length === 0) {
    sel.innerHTML = `<option value="">صوت ألماني افتراضي (حسب الجهاز)</option>`;
    return;
  }
  const addGroup = (label, list) => {
    if (!list.length) return;
    const og = document.createElement("optgroup");
    og.label = label;
    list.forEach((v) => {
      const opt = document.createElement("option");
      opt.value = v.voiceURI;
      opt.textContent = `${v.name} (${v.lang})`;
      if (v.voiceURI === state.preferredVoiceURI) opt.selected = true;
      og.appendChild(opt);
    });
    sel.appendChild(og);
  };
  addGroup("👩 أصوات نسائية (حسب اسم الصوت)", female);
  addGroup("👨 أصوات رجالية (حسب اسم الصوت)", male);
  addGroup("🗣️ أصوات ألمانية أخرى متاحة", unknown);
}

function renderPronunciationView() {
  populateGermanVoices();
  const grid = document.getElementById("phonetics-cards-grid");
  grid.innerHTML = "";

  PHONETICS_GUIDE.forEach((ph) => {
    const card = document.createElement("div");
    card.className = "bg-white rounded-3xl p-5 border-2 border-slate-100 shadow-sm space-y-3.5";
    const barsHtml = Array.from({ length: 14 }, () => `<div class="wave-bar w-1.5 rounded-full bg-gradient-to-t from-emerald-500 to-purple-500 transition-all duration-75" style="height:18%"></div>`).join("");
    const exHtml = ph.examples.map((ex) => `
      <button class="ph-ex-btn text-right px-2.5 py-2 rounded-xl bg-slate-50 hover:bg-emerald-50 border border-slate-200 transition" data-word="${ex.de}">
        <div class="de-text font-black text-sm text-slate-900">🔊 ${ex.de}</div>
        <div class="text-[11px] font-bold text-emerald-700">${ex.ar}</div>
        <div class="text-[10px] text-slate-500">${ex.pron} • ${ex.type}</div>
      </button>
    `).join("");

    card.innerHTML = `
      <div class="flex items-start justify-between gap-2">
        <div>
          <span class="px-2.5 py-1 rounded-full bg-rose-100 text-rose-800 text-xs font-black de-text">${ph.symbol}</span>
          <h3 class="font-black text-slate-900 text-base mt-1.5">${ph.title}</h3>
        </div>
        <span class="text-[10px] font-extrabold bg-amber-50 text-amber-800 border border-amber-200 px-2 py-1 rounded-full shrink-0">${ph.difficulty}</span>
      </div>

      <div class="bg-sky-50 border border-sky-200 rounded-2xl p-3 text-xs text-sky-950 space-y-1">
        <div><strong>👄 وضع الفم واللسان:</strong> ${ph.mouthCue}</div>
        <div class="text-slate-700"><strong>💡 للمتحدث العربي:</strong> ${ph.arabicTip}</div>
      </div>

      <div class="grid grid-cols-2 gap-2">${exHtml}</div>

      <div class="bg-slate-50 border border-slate-200 rounded-2xl p-3 space-y-2.5">
        <div class="flex flex-wrap items-center justify-between gap-2">
          <div class="de-block text-sm font-black text-slate-900">${ph.practiceSentence}</div>
          <div class="flex gap-1.5"><button class="ph-listen-sent px-3 py-1 rounded-xl bg-teal-600 text-white text-xs font-bold hover:bg-teal-700">🔊 استمع</button><button class="ph-listen-slow px-2.5 py-1 rounded-xl bg-slate-200 text-slate-800 text-xs font-bold hover:bg-slate-300">🐢 بطيء</button></div>
        </div>
        <div class="text-[11px] text-slate-500">${ph.practiceAr}</div>

        <!-- LIVE AUDIO WAVEFORM -->
        <div class="wave-box h-10 bg-white border border-slate-200 rounded-xl px-3 flex items-center justify-center gap-1">${barsHtml}</div>

        <div class="flex flex-wrap gap-2">
          <button class="ph-rec-btn flex-1 btn-3d bg-purple-600 hover:bg-purple-700 text-white py-2.5 rounded-xl text-xs font-black">🎙️ انطق وحلّل الكلمات</button>
          <button class="ph-raw-rec px-3 py-2.5 rounded-xl bg-slate-200 hover:bg-slate-300 text-slate-800 text-xs font-bold">⏺ سجّل صوتك وقارن</button>
        </div>

        <div class="ph-audio-wrap hidden space-y-1">
          <div class="text-[11px] font-bold text-slate-600">🎧 استمع لتسجيلك ثم قارنه بالنموذج:</div>
          <audio class="ph-audio-player w-full h-8" controls></audio>
        </div>
        <div class="ph-eval hidden rounded-xl p-3 border text-xs space-y-1.5"></div>
      </div>
    `;

    card.querySelectorAll(".ph-ex-btn").forEach((b) => {
      b.addEventListener("click", () => speakWord(b.dataset.word));
    });
    card.querySelector(".ph-listen-sent").addEventListener("click", () => speakWord(ph.practiceSentence, 0.92));
    card.querySelector(".ph-listen-slow").addEventListener("click", () => speakWord(ph.practiceSentence, 0.56));

    const waveBox = card.querySelector(".wave-box");
    const evalBox = card.querySelector(".ph-eval");
    const audioWrap = card.querySelector(".ph-audio-wrap");
    const audioPlayer = card.querySelector(".ph-audio-player");

    // Phase 6: add privacy delete button for learner recording
    if (audioWrap && !audioWrap.querySelector(".ph-del-rec")) {
      const delBtn = document.createElement("button");
      delBtn.type = "button";
      delBtn.className = "ph-del-rec mt-1.5 px-2.5 py-1 rounded-lg bg-rose-50 border border-rose-200 text-rose-700 text-[11px] font-bold hover:bg-rose-100";
      delBtn.textContent = "🗑️ حذف التسجيل";
      delBtn.addEventListener("click", () => {
        if (audioPlayer.src && audioPlayer.src.startsWith("blob:")) {
          try { URL.revokeObjectURL(audioPlayer.src); } catch {}
        }
        audioPlayer.removeAttribute("src");
        audioPlayer.load();
        audioWrap.classList.add("hidden");
        evalBox.className = "ph-eval rounded-xl p-3 border border-slate-200 bg-slate-50 text-slate-700 text-xs";
        evalBox.textContent = "تم حذف التسجيل من ذاكرة الجلسة. يمكنك المحاولة مجدداً.";
      });
      audioWrap.appendChild(delBtn);
    }

    card.querySelector(".ph-raw-rec").addEventListener("click", async () => {
      evalBox.classList.remove("hidden");
      evalBox.className = "ph-eval rounded-xl p-3 border border-purple-200 bg-purple-50 text-purple-900 text-xs";
      evalBox.textContent = "⏺ جارٍ تسجيل صوتك لمدة 4 ثوانٍ... تحدّث الآن!";
      setAvatarState("listening", { autoResetMs: 4500, caption: "«أنا أستمع لك الآن... انطق الجملة بوضوح!»" });
      let stopWave = null;
      try {
        stopWave = await startLiveWaveform(waveBox);
        if (audioPlayer.src && audioPlayer.src.startsWith("blob:")) {
          try { URL.revokeObjectURL(audioPlayer.src); } catch {}
        }
        const url = await recordLearnerAudio(4000);
        audioPlayer.src = url;
        audioWrap.classList.remove("hidden");
        setAvatarState("happy", { autoResetMs: 2200 });
        evalBox.textContent = "✓ تم التسجيل! شغّل تسجيلك بالأعلى وقارنه بزر «استمع للجملة». (تسجيل واستماع ذاتي — لا يولّد درجة نطق وهمية).";
      } catch (err) {
        setAvatarState("idle");
        evalBox.className = "ph-eval rounded-xl p-3 border border-rose-200 bg-rose-50 text-rose-800 text-xs";
        evalBox.textContent = err?.message === "insecure_protocol"
          ? "الميكروفون محظور محلياً (file://). ارفع التطبيق على رابط HTTPS مثل Netlify Drop لتفعيل التسجيل."
          : "تعذر تشغيل مسجل الصوت في هذا المتصفح أو لم يُمنح إذن الميكروفون.";
      } finally {
        if (stopWave) stopWave();
      }
    });

    card.querySelector(".ph-rec-btn").addEventListener("click", async () => {
      evalBox.classList.remove("hidden");
      evalBox.className = "ph-eval rounded-xl p-3 border border-purple-200 bg-purple-50 text-purple-900 text-xs";
      evalBox.textContent = "🎙️ جارٍ الاستماع وتحليل الكلمات... انطق الجملة الآن بالألمانية.";
      setAvatarState("listening", { autoResetMs: 8000, caption: "«أستمع لنطقك...»" });
      let stopWave = null;
      try {
        stopWave = await startLiveWaveform(waveBox);
      } catch {
        // Proceed with recognition even if waveform stream isn't allowed
      }
      startGermanRecognition({
        onResult: (spoken) => {
          const ev = evaluateTranscriptMatch(ph.practiceSentence, spoken);
          const badges = ev.wordResults.map((w) => `<span class="de-text px-2 py-0.5 rounded-md font-bold ${w.matched ? "bg-emerald-100 text-emerald-900" : "bg-rose-100 text-rose-800"}">${w.raw}</span>`).join(" ");
          const hardHits = detectHardSoundsInWords(ev.missedWords);

          if (ev.missedWords.length === 0) {
            recordSkillAttempt("sprechen", ph.id, true);
            playSfx("ok", state.sfxEnabled);
            celebrate(false);
            evalBox.className = "ph-eval rounded-xl p-3 border border-emerald-300 bg-emerald-50 text-emerald-900 text-xs space-y-2";
            evalBox.innerHTML = `
              <div class="font-black">✓ ${randomGermanCheer()} مطابقة نصية: ${ev.matchPct}%</div>
              <div class="flex flex-wrap gap-1">${badges}</div>
              <div class="text-[10px] text-emerald-800">(مقياس مطابقة النص عبر المتصفح، وليس تقييماً بشرياً لجودة اللكنة).</div>
            `;
          } else {
            recordSkillAttempt("sprechen", ph.id, false, ph.symbol);
            hardHits.forEach((h) => recordHardSound(h.id, h.title));
            if (hardHits.length === 0) recordHardSound(ph.id, ph.title);
            playSfx("err", state.sfxEnabled);
            evalBox.className = "ph-eval rounded-xl p-3 border border-amber-300 bg-amber-50 text-amber-950 text-xs space-y-2";
            evalBox.innerHTML = `
              <div class="font-black">مطابقة النص: ${ev.matchPct}% — النص المتعرف عليه: <span class="de-text">${spoken}</span></div>
              <div class="flex flex-wrap gap-1">${badges}</div>
              ${hardHits.length > 0 ? `<div class="text-[11px] text-rose-800">🎯 أصوات تحتاج تركيزاً في الكلمات المفقودة: <strong>${hardHits.map((h) => h.symbol).join(", ")}</strong></div>` : ""}
            `;
          }
        },
        onError: (err) => {
          evalBox.className = "ph-eval rounded-xl p-3 border border-rose-200 bg-rose-50 text-rose-800 text-xs";
          evalBox.textContent = err === "insecure_protocol"
            ? "الميكروفون محظور عند فتح الملف مباشرة (file://). ارفع المجلد على HTTPS (Netlify Drop) لتفعيل الميكروفون."
            : err === "unsupported"
              ? "خدمة التعرف على الكلام غير مدعومة في هذا المتصفح. يمكنك استخدام زر «⏺ سجّل صوتك وقارن»."
              : "تعذر الوصول للميكروفون أو لم يُلتقط صوت. تأكد من منح الإذن في المتصفح.";
        },
        onEnd: () => { if (stopWave) stopWave(); }
      });
    });

    grid.appendChild(card);
  });
}

// --- UNITS MAP & LESSONS ---
function renderUnits() {
  const wrap = document.getElementById("units-grid");
  wrap.innerHTML = "";
  const stages = [
    { key: "A1.1", label: "المرحلة الأولى (A1.1) — الأساسيات والتعارف", range: [1, 6], tone: "border-emerald-300 bg-emerald-50/70" },
    { key: "A1.2", label: "المرحلة الثانية (A1.2) — الحياة اليومية", range: [7, 12], tone: "border-sky-300 bg-sky-50/70" },
    { key: "A1.3", label: "المرحلة الثالثة (A1.3) — التمكن والاستعداد", range: [13, 18], tone: "border-amber-300 bg-amber-50/70" }
  ];
  stages.forEach((st) => {
    const units = UNITS_META.filter((u) => u.id >= st.range[0] && u.id <= st.range[1]);
    const block = document.createElement("div");
    block.className = `rounded-3xl border-2 p-4 sm:p-5 space-y-3 ${st.tone}`;
    block.innerHTML = `<h3 class="font-black text-slate-900 text-base">${st.label}</h3><div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 u-list"></div>`;
    const list = block.querySelector(".u-list");
    units.forEach((u) => {
      const done = state.completedUnits.includes(u.id);
      const card = document.createElement("button");
      card.className = `text-right rounded-2xl p-4 border-2 transition space-y-1.5 ${done ? "bg-emerald-50 border-emerald-400" : "bg-white border-slate-200 hover:border-emerald-500"}`;
      card.innerHTML = `
        <div class="flex items-center justify-between">
          <span class="text-xs font-black text-emerald-700">وحدة ${u.id}</span>
          ${done ? '<span class="text-[11px] font-black bg-emerald-200 text-emerald-900 px-2 py-0.5 rounded-full">✓ مكتملة</span>' : ""}
        </div>
        <div class="font-extrabold text-sm text-slate-900">${u.title}</div>
        <div class="text-[11px] text-slate-500">${u.goal}</div>
      `;
      card.addEventListener("click", () => { state.activeUnitId = u.id; switchView("lesson"); });
      list.appendChild(card);
    });
    wrap.appendChild(block);
  });
}

function renderLesson(unitId) {
  const meta = UNITS_META.find((u) => u.id === unitId) || UNITS_META[0];
  const lesson = LESSONS_DATA[meta.id];
  const sel = document.getElementById("lesson-unit-select");
  sel.innerHTML = UNITS_META.map((u) => `<option value="${u.id}" ${u.id === meta.id ? "selected" : ""}>${u.id}. ${u.title}</option>`).join("");
  document.getElementById("btn-prev-unit-top").disabled = meta.id <= 1;
  document.getElementById("btn-next-unit-top").disabled = meta.id >= UNITS_META.length;

  const container = document.getElementById("lesson-container");
  container.innerHTML = `
    <div class="bg-white rounded-3xl p-5 border-2 border-slate-100 shadow-sm space-y-2">
      <span class="px-2.5 py-1 rounded-full bg-emerald-100 text-emerald-800 text-xs font-black">الوحدة ${meta.id} • ${meta.level}</span>
      <h2 class="text-xl font-black text-slate-900">${meta.title}</h2>
      <p class="text-sm text-slate-600">${meta.goal}</p>
    </div>
  `;

  if (meta.id === 1 && SOUNDBOARD_ITEMS.length > 0) {
    const sb = document.createElement("div");
    sb.className = "bg-white rounded-3xl p-5 border-2 border-slate-100 shadow-sm space-y-3";
    sb.innerHTML = `<h3 class="font-black text-slate-900 text-base">🎹 لوحة الأصوات الأساسية (Soundboard)</h3><div class="grid grid-cols-2 sm:grid-cols-4 gap-2 sb-grid"></div>`;
    const g = sb.querySelector(".sb-grid");
    SOUNDBOARD_ITEMS.forEach((it) => {
      const b = document.createElement("button");
      b.className = "p-3 rounded-2xl border-2 border-slate-200 bg-slate-50 hover:border-emerald-400 text-center space-y-1 transition";
      b.innerHTML = `<div class="de-text font-black text-base text-teal-800">${it.key}</div><div class="text-xs font-bold text-slate-700">🔊 ${it.example}</div><div class="text-[10px] text-slate-500">${it.tip}</div>`;
      b.addEventListener("click", () => speakWord(it.example));
      g.appendChild(b);
    });
    container.appendChild(sb);
  }

  if (lesson?.cards) {
    const cw = document.createElement("div");
    cw.className = "bg-white rounded-3xl p-5 border-2 border-slate-100 shadow-sm space-y-3";
    cw.innerHTML = `<h3 class="font-black text-slate-900 text-base">📘 بطاقات الشرح التفاعلي</h3><div class="grid grid-cols-1 sm:grid-cols-2 gap-3 c-grid"></div>`;
    const cg = cw.querySelector(".c-grid");
    lesson.cards.forEach((c) => {
      const el = document.createElement("div");
      el.className = "p-4 rounded-2xl bg-slate-50 border-2 border-slate-200 space-y-1.5";
      el.innerHTML = `
        <div class="flex items-center justify-between gap-2">
          <span class="de-text font-black text-lg text-slate-900">${c.de}</span>
          <div class="flex gap-1 shrink-0"><button class="l-spk px-2.5 py-1 rounded-xl bg-emerald-50 border border-emerald-200 text-xs font-bold hover:bg-emerald-100">🔊</button><button class="l-spk-slow px-2 py-1 rounded-xl bg-white border border-slate-300 text-xs hover:bg-slate-100">🐢</button></div>
        </div>
        <div class="text-xs font-bold text-emerald-700">${c.ar}</div>
        ${c.eg ? `<div class="text-[11px] font-bold text-amber-800">🇪🇬 بالمصري: ${c.eg}</div>` : ""}
        ${c.note ? `<div class="text-[11px] text-slate-500">${c.note}</div>` : ""}
      `;
      el.querySelector(".l-spk").addEventListener("click", () => speakWord(c.de, 0.9));
      el.querySelector(".l-spk-slow").addEventListener("click", () => speakWord(c.de, 0.56));
      cg.appendChild(el);
    });
    container.appendChild(cw);
  }

  if (lesson?.quiz?.length) {
    const qw = document.createElement("div");
    qw.className = "bg-white rounded-3xl p-5 border-2 border-slate-100 shadow-sm space-y-4";
    qw.innerHTML = `<h3 class="font-black text-slate-900 text-base">🎯 تدريبات الوحدة (${lesson.quiz.length} أسئلة)</h3><div class="space-y-3 q-list"></div>`;
    const ql = qw.querySelector(".q-list");
    lesson.quiz.forEach((q, qi) => {
      const qEl = document.createElement("div");
      qEl.className = "p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-2";
      qEl.innerHTML = `<p class="text-sm font-extrabold text-slate-900">${qi + 1}. ${q.q}</p><div class="grid grid-cols-1 sm:grid-cols-3 gap-2 opts"></div><p class="fb hidden text-xs font-bold"></p>`;
      const opts = qEl.querySelector(".opts");
      const fb = qEl.querySelector(".fb");
      (q.options || []).forEach((opt, oi) => {
        const b = document.createElement("button");
        b.className = "duo-option text-xs text-right";
        b.textContent = opt;
        b.addEventListener("click", () => {
          fb.classList.remove("hidden");
          if (oi === q.correct) {
            b.classList.add("correct");
            fb.className = "fb text-xs font-bold text-emerald-700";
            fb.textContent = `✓ ${randomGermanCheer()} ${q.why || ""}`;
            awardXpOnce(`lesson_${meta.id}_q_${qi}`, 10, 5);
            playSfx("ok", state.sfxEnabled);
            syncTopBar();
          } else {
            b.classList.add("wrong");
            fb.className = "fb text-xs font-bold text-rose-700";
            fb.textContent = `✗ حاول مجدداً. ${q.why || ""}`;
            playSfx("err", state.sfxEnabled);
          }
        });
        opts.appendChild(b);
      });
      ql.appendChild(qEl);
    });
    container.appendChild(qw);
  }

  // Phase 7: Integrated 4-Skill Blueprint Template (pilot: A1.1 Unit 2)
  if (lesson.blueprint) {
    const bp = lesson.blueprint;
    const bpWrap = document.createElement("div");
    bpWrap.className = "space-y-4 mt-2";

    // Avatar Intro + Objectives
    const introCard = document.createElement("div");
    introCard.className = "bg-gradient-to-l from-emerald-50 to-sky-50 border-2 border-emerald-200 rounded-2xl p-4 space-y-2";
    introCard.innerHTML = `
      <div class="flex items-start gap-3">
        <img src="./assets/avatars/teacher_male/explaining.jpg" alt="المعلم يشرح" class="w-14 h-14 rounded-full object-cover border-2 border-white shadow shrink-0" />
        <div class="space-y-1">
          <div class="text-xs font-black text-emerald-800">🎓 نموذج A1.1 المتكامل — مقدمة المعلم</div>
          <p class="text-xs sm:text-sm font-bold text-slate-800 leading-relaxed">${bp.avatarIntro}</p>
        </div>
      </div>
      <div class="pt-2 border-t border-emerald-200/70">
        <div class="text-[11px] font-black text-slate-700 mb-1">أهداف الدرس القابلة للقياس:</div>
        <ul class="space-y-1 text-xs font-semibold text-slate-700 list-disc pr-4">
          ${bp.objectives.map((o) => `<li>${o}</li>`).join("")}
        </ul>
      </div>
    `;
    bpWrap.appendChild(introCard);

    // Real-life Dialogue (every line speakable normal + slow)
    const dlgCard = document.createElement("div");
    dlgCard.className = "bg-white border-2 border-slate-100 rounded-2xl p-4 space-y-2";
    dlgCard.innerHTML = `<div class="text-sm font-black text-slate-900">💬 حوار واقعي (استمع وكرّر)</div>`;
    bp.dialogue.forEach((line) => {
      const row = document.createElement("div");
      row.className = `flex items-start justify-between gap-2 p-2.5 rounded-xl border ${line.spk === "A" ? "bg-sky-50/70 border-sky-100" : "bg-emerald-50/70 border-emerald-100"}`;
      row.innerHTML = `
        <div class="min-w-0">
          <div class="text-xs de-block font-extrabold text-slate-900"><span class="text-[10px] font-black px-1.5 py-0.5 rounded bg-white border border-slate-200 ml-1">${line.spk}</span>${line.de}</div>
          <div class="text-[11px] text-slate-600 mt-0.5">${line.ar}</div>
        </div>
        <div class="flex gap-1 shrink-0">
          <button class="dlg-play px-2 py-1 rounded-lg bg-white border border-emerald-200 text-xs font-bold hover:bg-emerald-100" title="نطق عادي">🔊</button>
          <button class="dlg-slow px-1.5 py-1 rounded-lg bg-white border border-slate-200 text-xs hover:bg-slate-100" title="نطق بطيء">🐢</button>
        </div>
      `;
      row.querySelector(".dlg-play").addEventListener("click", () => speakWord(line.de, 0.92));
      row.querySelector(".dlg-slow").addEventListener("click", () => speakWord(line.de, 0.56));
      dlgCard.appendChild(row);
    });
    bpWrap.appendChild(dlgCard);

    // Grammar Focus
    const gCard = document.createElement("div");
    gCard.className = "bg-amber-50/70 border-2 border-amber-200 rounded-2xl p-4 space-y-1.5";
    gCard.innerHTML = `
      <div class="text-sm font-black text-amber-900">📐 قاعدة مركّزة: ${bp.grammarFocus.title}</div>
      <p class="text-xs font-semibold text-slate-800 leading-relaxed">${bp.grammarFocus.rule}</p>
      <div class="text-[11px] font-bold text-rose-800 bg-rose-50 border border-rose-200 rounded-xl px-2.5 py-1.5">⚠️ ${bp.grammarFocus.mistake}</div>
    `;
    bpWrap.appendChild(gCard);

    // 4-Skill Mini Tasks: Hören + Sprechen + Lesen + Schreiben
    const hCard = document.createElement("div");
    hCard.className = "bg-white border-2 border-sky-200 rounded-2xl p-4 space-y-2";
    hCard.innerHTML = `
      <div class="flex items-center justify-between gap-2">
        <div class="text-sm font-black text-sky-900">🎧 تدريب الاستماع (Hören)</div>
        <div class="flex gap-1">
          <button class="bp-h-play px-2.5 py-1 rounded-lg bg-sky-100 text-sky-900 text-xs font-extrabold">🔊 اسمع</button>
          <button class="bp-h-slow px-2 py-1 rounded-lg bg-slate-100 text-xs font-bold">🐢 بطيء</button>
        </div>
      </div>
      <div class="text-xs font-bold text-slate-700">${bp.listeningTask.prompt}</div>
      <div class="bp-h-opts grid sm:grid-cols-3 gap-2"></div>
      <div class="bp-h-fb hidden text-xs font-bold"></div>
    `;
    hCard.querySelector(".bp-h-play").addEventListener("click", () => speakWord(bp.listeningTask.audioDe, 0.92));
    hCard.querySelector(".bp-h-slow").addEventListener("click", () => speakWord(bp.listeningTask.audioDe, 0.56));
    const hOpts = hCard.querySelector(".bp-h-opts");
    const hFb = hCard.querySelector(".bp-h-fb");
    bp.listeningTask.options.forEach((opt, oi) => {
      const b = document.createElement("button");
      b.className = "duo-option text-xs text-center";
      b.textContent = opt;
      b.addEventListener("click", () => {
        hFb.classList.remove("hidden");
        if (oi === bp.listeningTask.correct) {
          b.classList.add("correct");
          hFb.className = "bp-h-fb text-xs font-bold text-emerald-700";
          hFb.textContent = `✓ أحسنت! ${bp.listeningTask.why}`;
          awardXpOnce(`bp_${meta.id}_horen`, 10, 5);
          playSfx("ok", state.sfxEnabled);
          syncTopBar();
        } else {
          b.classList.add("wrong");
          hFb.className = "bp-h-fb text-xs font-bold text-rose-700";
          hFb.textContent = `✗ حاول مرة أخرى بعد إعادة الاستماع.`;
          playSfx("err", state.sfxEnabled);
        }
      });
      hOpts.appendChild(b);
    });
    bpWrap.appendChild(hCard);

    // Sprechen shadow card
    const sCard = document.createElement("div");
    sCard.className = "bg-white border-2 border-purple-200 rounded-2xl p-4 space-y-2";
    sCard.innerHTML = `
      <div class="text-sm font-black text-purple-900">🎙️ تدريب التحدث والترديد (Sprechen)</div>
      <div class="text-sm de-block font-black text-slate-900 bg-purple-50 border border-purple-100 rounded-xl px-3 py-2">${bp.speakingTask.targetDe}</div>
      <div class="text-[11px] font-semibold text-slate-700">💡 ${bp.speakingTask.tipAr}</div>
      <div class="flex flex-wrap gap-2">
        <button class="bp-s-play px-3 py-1.5 rounded-xl bg-purple-600 text-white text-xs font-extrabold">🔊 اسمع النموذج</button>
        <button class="bp-s-slow px-3 py-1.5 rounded-xl bg-purple-100 text-purple-900 text-xs font-extrabold">🐢 ببطء</button>
        <button class="bp-s-lab px-3 py-1.5 rounded-xl bg-slate-100 text-slate-800 text-xs font-bold">فتح مختبر النطق للتسجيل</button>
      </div>
    `;
    sCard.querySelector(".bp-s-play").addEventListener("click", () => speakWord(bp.speakingTask.targetDe, 0.92));
    sCard.querySelector(".bp-s-slow").addEventListener("click", () => speakWord(bp.speakingTask.targetDe, 0.56));
    sCard.querySelector(".bp-s-lab").addEventListener("click", () => switchView("pronunciation"));
    bpWrap.appendChild(sCard);

    // Lesen reading comprehension
    const rCard = document.createElement("div");
    rCard.className = "bg-white border-2 border-emerald-200 rounded-2xl p-4 space-y-2";
    rCard.innerHTML = `
      <div class="flex items-center justify-between gap-2">
        <div class="text-sm font-black text-emerald-900">📖 تدريب القراءة (Lesen)</div>
        <button class="bp-r-play px-2.5 py-1 rounded-lg bg-emerald-100 text-emerald-900 text-xs font-extrabold">🔊 اقرأ النص</button>
      </div>
      <div class="text-xs de-block font-semibold text-slate-900 bg-slate-50 border border-slate-200 rounded-xl p-2.5 leading-relaxed">${bp.readingTask.textDe}</div>
      <div class="text-[11px] text-slate-600">${bp.readingTask.textAr}</div>
      <div class="text-xs font-extrabold text-slate-800">${bp.readingTask.question}</div>
      <div class="bp-r-opts grid sm:grid-cols-3 gap-2"></div>
      <div class="bp-r-fb hidden text-xs font-bold"></div>
    `;
    rCard.querySelector(".bp-r-play").addEventListener("click", () => speakWord(bp.readingTask.textDe, 0.88));
    const rOpts = rCard.querySelector(".bp-r-opts");
    const rFb = rCard.querySelector(".bp-r-fb");
    bp.readingTask.options.forEach((opt, oi) => {
      const b = document.createElement("button");
      b.className = "duo-option text-xs text-center";
      b.textContent = opt;
      b.addEventListener("click", () => {
        rFb.classList.remove("hidden");
        if (oi === bp.readingTask.correct) {
          b.classList.add("correct");
          rFb.className = "bp-r-fb text-xs font-bold text-emerald-700";
          rFb.textContent = `✓ ممتاز! ${bp.readingTask.why}`;
          awardXpOnce(`bp_${meta.id}_lesen`, 10, 5);
          playSfx("ok", state.sfxEnabled);
          syncTopBar();
        } else {
          b.classList.add("wrong");
          rFb.className = "bp-r-fb text-xs font-bold text-rose-700";
          rFb.textContent = "✗ ارجع للنص الألماني وجرب مرة أخرى.";
          playSfx("err", state.sfxEnabled);
        }
      });
      rOpts.appendChild(b);
    });
    bpWrap.appendChild(rCard);

    // Schreiben guided writing
    const wCard = document.createElement("div");
    wCard.className = "bg-white border-2 border-indigo-200 rounded-2xl p-4 space-y-2";
    wCard.innerHTML = `
      <div class="text-sm font-black text-indigo-900">✍️ تدريب الكتابة الموجّهة (Schreiben)</div>
      <div class="text-xs font-bold text-slate-700">${bp.writingTask.prompt}</div>
      <textarea class="bp-w-input w-full rounded-xl border-2 border-slate-200 p-2.5 text-xs de-block focus:border-indigo-400 outline-none" rows="2" placeholder="Hallo! Ich heiße ..."></textarea>
      <div class="flex flex-wrap gap-2">
        <button class="bp-w-check px-3 py-1.5 rounded-xl bg-indigo-600 text-white text-xs font-extrabold">تحقق من العناصر</button>
        <button class="bp-w-model px-3 py-1.5 rounded-xl bg-slate-100 text-slate-800 text-xs font-bold">🔊 استمع للنموذج</button>
      </div>
      <div class="bp-w-fb hidden text-xs space-y-1"></div>
    `;
    wCard.querySelector(".bp-w-model").addEventListener("click", () => speakWord(bp.writingTask.modelDe, 0.88));
    wCard.querySelector(".bp-w-check").addEventListener("click", () => {
      const txt = wCard.querySelector(".bp-w-input").value.trim().toLowerCase();
      const fb = wCard.querySelector(".bp-w-fb");
      fb.classList.remove("hidden");
      let hits = 0;
      const rows = bp.writingTask.checks.map((c) => {
        const ok = new RegExp(c.rx, "i").test(txt);
        if (ok) hits++;
        return `<div class="${ok ? "text-emerald-700" : "text-rose-700"} font-bold">${ok ? "✓" : "✗"} ${c.label}</div>`;
      }).join("");
      fb.innerHTML = `${rows}<div class="text-[11px] text-slate-600 pt-1">النموذج: <span class="de-text font-bold">${bp.writingTask.modelDe}</span></div>`;
      if (hits === bp.writingTask.checks.length) {
        awardXpOnce(`bp_${meta.id}_schreiben`, 15, 5);
        playSfx("ok", state.sfxEnabled);
        celebrate(false);
        syncTopBar();
      }
    });
    bpWrap.appendChild(wCard);

    // Revision tips
    const revCard = document.createElement("div");
    revCard.className = "bg-slate-50 border border-slate-200 rounded-2xl p-3.5";
    revCard.innerHTML = `
      <div class="text-xs font-black text-slate-800 mb-1">🔁 قائمة المراجعة الذكية</div>
      <ul class="space-y-1 text-[11px] font-semibold text-slate-700 list-disc pr-4">
        ${bp.revisionTips.map((t) => `<li>${t}</li>`).join("")}
      </ul>
    `;
    bpWrap.appendChild(revCard);

    container.appendChild(bpWrap);
  }
}

// --- 4 SKILLS HUB ---
function renderSkillStatsBar(key) {
  const s = state.skills[key];
  const total = s.correct + s.wrong;
  const pct = total > 0 ? Math.round((s.correct / total) * 100) : 0;
  document.getElementById("skill-stats-bar").innerHTML = `
    <div class="bg-slate-50 rounded-xl p-2.5 text-center"><div class="text-[11px] text-slate-500">المُنجز</div><div class="text-base font-black text-slate-900">${s.done.length}</div></div>
    <div class="bg-emerald-50 rounded-xl p-2.5 text-center"><div class="text-[11px] text-emerald-700">دقة الإجابات</div><div class="text-base font-black text-emerald-800">${pct}%</div></div>
    <div class="bg-slate-50 rounded-xl p-2.5 text-center"><div class="text-[11px] text-slate-500">إجابات صحيحة</div><div class="text-base font-black text-teal-700">${s.correct}</div></div>
    <div class="bg-amber-50 rounded-xl p-2.5 text-center"><div class="text-[11px] text-amber-700">نقطة للتركيز</div><div class="text-xs font-bold text-amber-900 truncate">${s.weakNote}</div></div>
  `;
}

function renderSkillsHub(skillKey) {
  state.activeSkill = skillKey;
  document.querySelectorAll(".skill-tab").forEach((tab) => {
    const active = tab.dataset.skill === skillKey;
    tab.className = active
      ? "skill-tab px-3 py-1.5 rounded-lg text-xs font-extrabold bg-white text-emerald-800 shadow-sm"
      : "skill-tab px-3 py-1.5 rounded-lg text-xs font-bold text-slate-600 hover:text-slate-900";
  });
  renderSkillStatsBar(skillKey);
  const ws = document.getElementById("skill-workspace");
  ws.innerHTML = "";
  if (skillKey === "horen") renderHoren(ws);
  if (skillKey === "sprechen") renderSprechen(ws);
  if (skillKey === "lesen") renderLesen(ws);
  if (skillKey === "schreiben") renderSchreiben(ws);
}

function renderHoren(ws) {
  HOREN_EXERCISES.forEach((ex, idx) => {
    const card = document.createElement("div");
    card.className = "bg-white rounded-2xl p-5 border-2 border-slate-100 shadow-sm space-y-3";
    card.innerHTML = `
      <div class="flex flex-wrap items-center justify-between gap-2">
        <span class="text-xs font-extrabold bg-sky-100 text-sky-800 px-2.5 py-1 rounded-full">استماع ${idx + 1} — ${ex.type}</span>
        <div class="flex gap-1.5">
          <button class="p-norm px-3 py-1.5 rounded-xl bg-teal-600 text-white text-xs font-bold">▶ عادي</button>
          <button class="p-slow px-3 py-1.5 rounded-xl bg-slate-100 text-slate-800 text-xs font-bold">🐢 بطيء</button>
        </div>
      </div>
      <div class="flex gap-3 text-xs font-bold">
        <button class="t-de text-teal-700 underline">النص الألماني</button>
        <button class="t-ar text-slate-600 underline">الترجمة</button>
      </div>
      <div class="de-s hidden de-block bg-slate-50 p-3 rounded-xl text-sm font-bold">${ex.audioText}</div>
      <div class="ar-s hidden bg-amber-50 p-3 rounded-xl text-xs text-amber-900">${ex.arTrans}</div>
      <p class="font-extrabold text-sm text-slate-900">${ex.question}</p>
      <div class="grid grid-cols-1 sm:grid-cols-3 gap-2 opts"></div>
      <p class="fb hidden text-xs font-bold"></p>
    `;
    card.querySelector(".p-norm").addEventListener("click", () => speakWord(ex.audioText, 0.95));
    card.querySelector(".p-slow").addEventListener("click", () => speakWord(ex.audioText, 0.6));
    card.querySelector(".t-de").addEventListener("click", () => card.querySelector(".de-s").classList.toggle("hidden"));
    card.querySelector(".t-ar").addEventListener("click", () => card.querySelector(".ar-s").classList.toggle("hidden"));
    const opts = card.querySelector(".opts");
    const fb = card.querySelector(".fb");
    ex.options.forEach((opt, i) => {
      const b = document.createElement("button");
      b.className = "duo-option text-xs text-right";
      b.textContent = opt;
      b.addEventListener("click", () => {
        fb.classList.remove("hidden");
        const ok = i === ex.correct;
        b.classList.add(ok ? "correct" : "wrong");
        fb.className = `fb text-xs font-bold ${ok ? "text-emerald-700" : "text-rose-700"}`;
        fb.textContent = ok ? `✓ ${randomGermanCheer()} ${ex.why}` : "✗ أعد الاستماع ببطء وحاول مجدداً.";
        playSfx(ok ? "ok" : "err", state.sfxEnabled);
        recordSkillAttempt("horen", ex.id, ok, ex.type);
      });
      opts.appendChild(b);
    });
    ws.appendChild(card);
  });
}

function renderSprechen(ws) {
  ws.innerHTML = `<div class="bg-rose-50 border border-rose-200 rounded-2xl p-3 text-xs font-bold text-rose-900 flex items-center justify-between gap-2">
    <span>للتدريب المتعمق على مخارج الحروف مع راسم الموجات الصوتي وتسجيل صوتك، افتح مختبر النطق!</span>
    <button id="skills-open-pron-lab" class="shrink-0 px-3 py-1.5 rounded-xl bg-rose-600 text-white font-black">مختبر النطق ←</button>
  </div>`;
  ws.querySelector("#skills-open-pron-lab").addEventListener("click", () => switchView("pronunciation"));
  SPRECHEN_EXERCISES.forEach((ex, idx) => {
    const card = document.createElement("div");
    card.className = "bg-white rounded-2xl p-5 border-2 border-slate-100 shadow-sm space-y-2.5";
    card.innerHTML = `
      <div class="flex flex-wrap items-center justify-between gap-2">
        <span class="text-xs font-extrabold bg-rose-100 text-rose-800 px-2.5 py-1 rounded-full">تمرين ${idx + 1} — <span class="de-text">${ex.soundFocus}</span></span>
        <button class="sp-listen px-3 py-1.5 rounded-xl bg-teal-50 text-teal-800 text-xs font-bold">🔊 استمع</button>
      </div>
      <div class="de-block text-lg font-black text-slate-900">${ex.targetDe}</div>
      <div class="text-xs font-bold text-indigo-700">${ex.pronAr || ""} • ${ex.arMeaning}</div>
      <div class="text-[11px] text-slate-500">💡 ${ex.tip}</div>
      <div class="flex gap-2">
        <button class="sp-done px-3 py-1.5 rounded-xl bg-emerald-600 text-white text-xs font-bold">✓ كررتُ الجملة</button>
      </div>
    `;
    card.querySelector(".sp-listen").addEventListener("click", () => speakWord(ex.targetDe));
    card.querySelector(".sp-done").addEventListener("click", () => {
      recordSkillAttempt("sprechen", ex.id, true);
      showToast(`${randomGermanCheer()} تم تسجيل التدريب.`);
    });
    ws.appendChild(card);
  });
}

function renderLesen(ws) {
  LESEN_TEXTS.forEach((txt, idx) => {
    const card = document.createElement("div");
    card.className = "bg-white rounded-2xl p-5 border-2 border-slate-100 shadow-sm space-y-3";
    const wordsHtml = txt.textDe.split(" ").map((w) => `<span class="word-chip" data-word="${w}">${w}</span>`).join(" ");
    card.innerHTML = `
      <div class="flex items-center justify-between gap-2">
        <h3 class="font-black text-slate-900 text-base">${idx + 1}. ${txt.title}</h3>
        <button class="l-read px-3 py-1.5 rounded-xl bg-teal-50 text-teal-800 text-xs font-bold">🔊 استمع للنص</button>
      </div>
      <div class="de-block bg-slate-50 p-4 rounded-xl text-base leading-loose font-medium text-slate-900">${wordsHtml}</div>
      <div class="l-mean hidden bg-emerald-50 border border-emerald-200 rounded-xl px-3 py-2 text-xs font-bold text-emerald-900"></div>
      <button class="l-ar-btn text-xs font-bold text-slate-600 underline">إظهار / إخفاء الترجمة</button>
      <div class="l-ar hidden bg-slate-50 p-3 rounded-xl text-xs text-slate-700">${txt.textAr}</div>
      <p class="font-extrabold text-sm text-slate-900">${txt.question}</p>
      <div class="flex flex-wrap gap-2 opts"></div>
      <p class="fb hidden text-xs font-bold"></p>
    `;
    card.querySelector(".l-read").addEventListener("click", () => speakWord(txt.textDe));
    card.querySelector(".l-ar-btn").addEventListener("click", () => card.querySelector(".l-ar").classList.toggle("hidden"));
    const mb = card.querySelector(".l-mean");
    card.querySelectorAll(".word-chip").forEach((c) => {
      c.addEventListener("click", () => {
        const w = c.dataset.word;
        mb.classList.remove("hidden");
        mb.innerHTML = `<span class="de-text font-bold">${w}</span> ← ${txt.glossary[w] || "كلمة أساسية"}`;
        speakWord(w.replace(/[.,!?]/g, ""));
      });
    });
    const opts = card.querySelector(".opts");
    const fb = card.querySelector(".fb");
    txt.options.forEach((opt, i) => {
      const b = document.createElement("button");
      b.className = "duo-option text-xs";
      b.textContent = opt;
      b.addEventListener("click", () => {
        fb.classList.remove("hidden");
        const ok = i === txt.correct;
        b.classList.add(ok ? "correct" : "wrong");
        fb.className = `fb text-xs font-bold ${ok ? "text-emerald-700" : "text-rose-700"}`;
        fb.textContent = ok ? `✓ ${randomGermanCheer()} ${txt.why}` : "✗ راجع النص واضغط على الكلمات الصعبة.";
        playSfx(ok ? "ok" : "err", state.sfxEnabled);
        recordSkillAttempt("lesen", txt.id, ok, "فهم المقروء");
      });
      opts.appendChild(b);
    });
    ws.appendChild(card);
  });
}

function renderSchreiben(ws) {
  SCHREIBEN_TASKS.forEach((task, idx) => {
    const card = document.createElement("div");
    card.className = "bg-white rounded-2xl p-5 border-2 border-slate-100 shadow-sm space-y-3";
    card.innerHTML = `
      <h3 class="font-black text-slate-900 text-base">${idx + 1}. ${task.title}</h3>
      <p class="text-xs text-slate-700">${task.instructionAr}</p>
      <p class="de-block text-xs font-bold text-teal-800 bg-teal-50 px-3 py-1.5 rounded-lg">${task.promptDe}</p>
      <textarea rows="3" dir="ltr" placeholder="اكتب جملتك الألمانية هنا..." class="w-full p-3 rounded-xl border-2 border-slate-300 text-sm de-block"></textarea>
      <div class="flex flex-wrap gap-2">
        <button class="w-chk px-4 py-2 rounded-xl bg-emerald-600 text-white text-xs font-black">فحص الإجابة</button>
        <button class="w-smp px-3 py-2 rounded-xl bg-slate-100 text-slate-700 text-xs font-bold">نموذج مقترح</button>
      </div>
      <div class="w-sbox hidden p-3 rounded-xl bg-slate-50 border text-xs de-block font-bold">${task.sample}</div>
      <div class="w-fb hidden p-3 rounded-xl border text-xs space-y-1"></div>
    `;
    card.querySelector(".w-smp").addEventListener("click", () => card.querySelector(".w-sbox").classList.toggle("hidden"));
    const fb = card.querySelector(".w-fb");
    card.querySelector(".w-chk").addEventListener("click", () => {
      const val = card.querySelector("textarea").value.trim().toLowerCase();
      fb.classList.remove("hidden");
      const missing = task.requiredGroups.filter((g) => !g.tokens.some((t) => val.includes(t)));
      const ok = val.length >= 5 && missing.length === 0;
      fb.className = `w-fb p-3 rounded-xl border text-xs ${ok ? "bg-emerald-50 border-emerald-300 text-emerald-900" : "bg-amber-50 border-amber-300 text-amber-900"}`;
      fb.innerHTML = ok
        ? `✓ ${randomGermanCheer()} استوفيت جميع عناصر المهمة.`
        : `ينقصك: <strong>${missing.map((m) => m.label).join(" و ")}</strong>.`;
      playSfx(ok ? "ok" : "err", state.sfxEnabled);
      recordSkillAttempt("schreiben", task.id, ok, missing[0]?.label);
    });
    ws.appendChild(card);
  });
}

// --- VOCABULARY, SRS & 3D FLASHCARDS ---
let flashPool = [];
let flashIdx = 0;

function renderVocabView() {
  const topicSel = document.getElementById("vocab-topic-filter");
  if (topicSel.options.length <= 1) {
    [...new Set(VOCAB_DB.map((v) => v.topic))].forEach((t) => {
      const opt = document.createElement("option");
      opt.value = t;
      opt.textContent = t;
      topicSel.appendChild(opt);
    });
  }
  const q = document.getElementById("vocab-search").value.trim().toLowerCase();
  const topic = topicSel.value;
  const art = document.getElementById("vocab-art-filter").value;
  const filtered = VOCAB_DB.filter((v) => {
    const matchQ = !q || v.de.toLowerCase().includes(q) || v.ar.includes(q);
    const matchT = topic === "all" || v.topic === topic;
    const matchA = art === "all" || v.art === art;
    return matchQ && matchT && matchA;
  });
  const dueCount = getDueVocab(VOCAB_DB, state.srs).length;
  document.getElementById("vocab-count-label").textContent = `عرض ${filtered.length} من ${VOCAB_DB.length} كلمة • مستحق للمراجعة (SRS): ${dueCount}`;

  const list = document.getElementById("vocab-list");
  list.innerHTML = "";
  filtered.slice(0, 500).forEach((v) => {
    const artCls = v.art === "der" ? "art-der" : v.art === "die" ? "art-die" : v.art === "das" ? "art-das" : "bg-slate-100 text-slate-700 border-slate-200";
    const card = document.createElement("div");
    card.className = "bg-white rounded-2xl p-4 border-2 border-slate-100 hover:border-emerald-300 shadow-sm card-lift space-y-2";
    const ex2Html = v.ex2De ? `
      <div class="bg-sky-50/70 border border-sky-100 px-2.5 py-2 rounded-xl space-y-1">
        <div class="flex items-start justify-between gap-1.5">
          <div class="text-[11px] de-block font-semibold text-slate-800 leading-snug">${v.ex2De}</div>
          <div class="flex shrink-0 gap-1">
            <button class="v-ex2-spk px-1.5 py-0.5 rounded-md bg-white border border-sky-200 hover:bg-sky-100 text-[10px] font-bold" title="نطق المثال الثاني">🔊</button>
            <button class="v-ex2-slow px-1.5 py-0.5 rounded-md bg-white border border-slate-200 hover:bg-slate-100 text-[10px]" title="نطق بطيء">🐢</button>
          </div>
        </div>
        <div class="text-[10px] text-slate-600">${v.ex2Ar || ""}</div>
      </div>` : "";
    card.innerHTML = `
      <div class="flex items-center justify-between gap-2">
        <span class="px-2 py-0.5 rounded-lg border text-[11px] font-black de-text ${artCls}">${v.art !== "other" ? v.art.toUpperCase() : v.type}</span>
        <div class="flex gap-1">
          <button class="v-spk px-2 py-1 rounded-lg bg-emerald-50 border border-emerald-200 hover:bg-emerald-100 text-xs font-bold text-emerald-800" title="نطق الكلمة">🔊 كلمة</button>
          <button class="v-spk-slow px-1.5 py-1 rounded-lg bg-slate-100 hover:bg-slate-200 text-xs" title="نطق بطيء">🐢</button>
        </div>
      </div>
      <div class="flex items-center gap-2.5">
        ${v.image
          ? `<img src="./${v.image}" alt="${v.ar} (${v.de})" loading="lazy" class="w-16 h-16 rounded-2xl object-cover border-2 bg-slate-50 shadow-sm shrink-0 ${v.art === "der" ? "border-sky-200" : v.art === "die" ? "border-rose-200" : v.art === "das" ? "border-emerald-200" : "border-slate-200"}" />`
          : `<span class="text-2xl">${getEmoji(v.de)}</span>`}
        <div class="de-text font-black text-base text-slate-900">${v.de}</div>
      </div>
      <div class="text-xs font-extrabold text-emerald-700">${v.ar} ${v.eg ? `<span class="text-amber-700">(${v.eg})</span>` : ""}</div>
      <div class="text-[11px] text-slate-500">الجمع: <span class="de-text font-semibold">${v.plural}</span> • ${v.pron}</div>
      <div class="bg-slate-50 border border-slate-200/80 px-2.5 py-2 rounded-xl space-y-1">
        <div class="flex items-start justify-between gap-1.5">
          <div class="text-[11px] de-block font-semibold text-slate-800 leading-snug">${v.exDe}</div>
          <div class="flex shrink-0 gap-1">
            <button class="v-ex-spk px-1.5 py-0.5 rounded-md bg-white border border-emerald-200 hover:bg-emerald-100 text-[10px] font-bold" title="نطق الجملة">🔊</button>
            <button class="v-ex-slow px-1.5 py-0.5 rounded-md bg-white border border-slate-200 hover:bg-slate-100 text-[10px]" title="نطق بطيء">🐢</button>
          </div>
        </div>
        <div class="text-[10px] text-slate-600">${v.exAr || ""}</div>
      </div>
      ${ex2Html}
    `;
    const wordText = v.art !== "other" ? `${v.art} ${v.de}` : v.de;
    card.querySelector(".v-spk").addEventListener("click", () => speakWord(wordText, 0.92));
    card.querySelector(".v-spk-slow").addEventListener("click", () => speakWord(wordText, 0.56));
    card.querySelector(".v-ex-spk").addEventListener("click", () => speakWord(v.exDe, 0.9));
    card.querySelector(".v-ex-slow").addEventListener("click", () => speakWord(v.exDe, 0.58));
    if (v.ex2De) {
      card.querySelector(".v-ex2-spk").addEventListener("click", () => speakWord(v.ex2De, 0.9));
      card.querySelector(".v-ex2-slow").addEventListener("click", () => speakWord(v.ex2De, 0.58));
    }
    list.appendChild(card);
  });
}

function openFlashcards() {
  const area = document.getElementById("vocab-flash-area");
  document.getElementById("vocab-list").classList.add("hidden");
  document.getElementById("vocab-quiz-area").classList.add("hidden");
  area.classList.remove("hidden");
  const due = getDueVocab(VOCAB_DB, state.srs);
  flashPool = (due.length > 0 ? due : [...VOCAB_DB]).sort(() => Math.random() - 0.5).slice(0, 15);
  flashIdx = 0;
  renderFlashcard();
}

function renderFlashcard() {
  const area = document.getElementById("vocab-flash-area");
  const item = flashPool[flashIdx];
  if (!item) {
    area.innerHTML = `<div class="text-center py-6 space-y-3"><div class="text-4xl">🎉</div><p class="font-black text-emerald-700">أنهيت بطاقات المراجعة!</p><button id="fc-close" class="btn-3d btn-3d-green px-5 py-2 rounded-xl text-xs font-black">العودة للقاموس</button></div>`;
    area.querySelector("#fc-close").addEventListener("click", () => {
      area.classList.add("hidden");
      document.getElementById("vocab-list").classList.remove("hidden");
      renderVocabView();
    });
    return;
  }
  const artCls = item.art === "der" ? "art-der" : item.art === "die" ? "art-die" : item.art === "das" ? "art-das" : "bg-slate-100 text-slate-700";
  area.innerHTML = `
    <div class="max-w-sm mx-auto space-y-4 text-center">
      <div class="flex justify-between items-center text-xs font-bold text-slate-500">
        <span>بطاقة ${flashIdx + 1} / ${flashPool.length}</span>
        <button id="fc-exit" class="text-rose-600 underline">إغلاق</button>
      </div>
      <div class="perspective-1000 cursor-pointer" id="fc-card">
        <div class="flip-inner relative h-56 w-full" id="fc-inner">
          <div class="flip-face absolute inset-0 rounded-3xl border-2 p-6 flex flex-col items-center justify-center gap-2 bg-white shadow-md ${artCls}">
            <div class="text-4xl">${getEmoji(item.de)}</div>
            <div class="text-2xl font-black de-text">${item.art !== "other" ? `${item.art} ` : ""}${item.de}</div>
            <div class="text-xs font-bold opacity-75">اضغط لقلب البطاقة</div>
          </div>
          <div class="flip-face flip-back absolute inset-0 rounded-3xl border-2 border-emerald-300 bg-emerald-50 p-6 flex flex-col items-center justify-center gap-2 shadow-md">
            <div class="text-2xl font-black text-emerald-900">${item.ar}</div>
            <div class="text-xs font-bold text-slate-600">${item.pron} • الجمع: <span class="de-text">${item.plural}</span></div>
            <div class="w-full bg-white px-3 py-2 rounded-xl border border-emerald-200 space-y-1">
              <div class="flex items-center justify-between gap-2">
                <span class="text-xs de-block font-semibold text-slate-800 text-left">${item.exDe}</span>
                <button id="fc-ex-spk" type="button" class="shrink-0 px-2 py-1 rounded-lg bg-emerald-100 hover:bg-emerald-200 text-xs font-bold text-emerald-900" title="نطق الجملة">🔊</button>
              </div>
              <div class="text-[11px] text-slate-600 text-right">${item.exAr}</div>
            </div>
          </div>
        </div>
      </div>
      <div class="flex gap-2">
        <button id="fc-spk" class="px-3 py-2.5 rounded-xl bg-slate-100 font-bold text-xs">🔊</button>
        <button id="fc-hard" class="flex-1 py-2.5 rounded-xl bg-rose-100 text-rose-800 font-black text-xs">صعبة (راجعها قريباً)</button>
        <button id="fc-good" class="flex-1 btn-3d btn-3d-green py-2.5 rounded-xl font-black text-xs">عرفتها ✓</button>
      </div>
    </div>
  `;
  area.querySelector("#fc-card").addEventListener("click", () => area.querySelector("#fc-inner").classList.toggle("is-flipped"));
  area.querySelector("#fc-spk").addEventListener("click", () => speakWord(item.art !== "other" ? `${item.art} ${item.de}` : item.de));
  const fcExBtn = area.querySelector("#fc-ex-spk");
  if (fcExBtn) fcExBtn.addEventListener("click", (ev) => { ev.stopPropagation(); speakWord(item.exDe, 0.88); });
  area.querySelector("#fc-exit").addEventListener("click", () => {
    area.classList.add("hidden");
    document.getElementById("vocab-list").classList.remove("hidden");
  });
  area.querySelector("#fc-hard").addEventListener("click", () => {
    recordSrsReview(state.srs, item.id, 1);
    bumpDaily("vocab", 1);
    saveState();
    flashIdx++;
    renderFlashcard();
  });
  area.querySelector("#fc-good").addEventListener("click", () => {
    recordSrsReview(state.srs, item.id, 5);
    bumpDaily("vocab", 1);
    awardRepeatable(5, 2);
    syncTopBar();
    flashIdx++;
    renderFlashcard();
  });
}

// --- GRAMMAR ---
function renderGrammarView() {
  const pills = document.getElementById("grammar-topic-pills");
  pills.innerHTML = "";
  GRAMMAR_TOPICS.forEach((g, i) => {
    const b = document.createElement("button");
    const active = g.id === state.activeGrammarId;
    b.className = `px-3 py-1.5 rounded-xl text-xs font-bold border transition ${active ? "bg-emerald-600 text-white border-emerald-600" : "bg-slate-50 text-slate-700 border-slate-200 hover:border-emerald-400"}`;
    b.textContent = `${i + 1}. ${g.title.split("(")[0].trim()}`;
    b.addEventListener("click", () => { state.activeGrammarId = g.id; saveState(); renderGrammarView(); });
    pills.appendChild(b);
  });

  const t = GRAMMAR_TOPICS.find((g) => g.id === state.activeGrammarId) || GRAMMAR_TOPICS[0];
  const card = document.getElementById("grammar-detail-card");
  card.innerHTML = `
    <h3 class="text-lg font-black text-slate-900">${t.title}</h3>
    <p class="text-sm text-slate-700 leading-relaxed">${t.summary}</p>
    <div class="overflow-x-auto"><table class="w-full text-xs border-collapse border border-slate-200 rounded-xl overflow-hidden">
      <thead class="bg-emerald-50"><tr>${t.headers.map((h) => `<th class="p-2.5 border border-slate-200 text-right font-black">${h}</th>`).join("")}</tr></thead>
      <tbody>${t.rows.map((r) => `<tr class="bg-white even:bg-slate-50">${r.map((c) => `<td class="p-2.5 border border-slate-200 font-semibold">${c}</td>`).join("")}</tr>`).join("")}</tbody>
    </table></div>
    <div class="space-y-1.5">${t.examples.map((ex) => `<div class="p-2.5 rounded-xl bg-slate-50 border flex items-center justify-between gap-2 text-xs"><div><div class="de-block font-bold text-slate-900">${ex.de}</div><div class="text-slate-600">${ex.ar}</div></div><div class="flex shrink-0 gap-1"><button class="g-ex-spk px-2 py-1 rounded-lg bg-emerald-50 border border-emerald-200 hover:bg-emerald-100 text-xs font-bold" data-de="${ex.de}">🔊</button><button class="g-ex-slow px-1.5 py-1 rounded-lg bg-white border hover:bg-slate-100 text-xs" data-de="${ex.de}" title="بطيء">🐢</button></div></div>`).join("")}</div>
    <div class="p-3 rounded-xl bg-rose-50 border border-rose-200 text-xs text-rose-900">⚠️ <strong>خطأ شائع:</strong> ${t.mistake}</div>
    <div class="p-4 rounded-2xl bg-slate-50 border-2 border-slate-200 space-y-2">
      <p class="text-xs font-black text-slate-900">اختبار سريع: ${t.quiz.q}</p>
      <div class="grid grid-cols-1 sm:grid-cols-3 gap-2 g-q-opts"></div>
      <p class="g-q-fb hidden text-xs font-bold"></p>
    </div>
  `;
  card.querySelectorAll(".g-ex-spk").forEach((b) => b.addEventListener("click", () => speakWord(b.dataset.de, 0.9)));
  card.querySelectorAll(".g-ex-slow").forEach((b) => b.addEventListener("click", () => speakWord(b.dataset.de, 0.58)));
  const qOpts = card.querySelector(".g-q-opts");
  const qFb = card.querySelector(".g-q-fb");
  t.quiz.options.forEach((opt, i) => {
    const b = document.createElement("button");
    b.className = "duo-option text-xs text-right";
    b.textContent = opt;
    b.addEventListener("click", () => {
      qFb.classList.remove("hidden");
      const ok = i === t.quiz.correct;
      b.classList.add(ok ? "correct" : "wrong");
      qFb.className = `g-q-fb text-xs font-bold ${ok ? "text-emerald-700" : "text-rose-700"}`;
      qFb.textContent = ok ? `✓ ${randomGermanCheer()} ${t.quiz.why}` : `✗ ${t.quiz.why}`;
      if (ok) { awardXpOnce(`gram_${t.id}`, 10, 5); bumpDaily("grammar", 1); syncTopBar(); }
      playSfx(ok ? "ok" : "err", state.sfxEnabled);
    });
    qOpts.appendChild(b);
  });
}

// --- AI TUTOR ---
let tutorScenarioKey = "cafe";
let tutorStep = 0;
let tutorMessages = [];
const TUTOR_RULES = [
  { rx: /\bich\s+ist\b/i, mistake: "ich ist", fix: "ich bin", msg: "الصحيح مع ich هو «Ich bin»." },
  { rx: /\bich\s+haben\b/i, mistake: "ich haben", fix: "ich habe", msg: "الصحيح مع ich هو «Ich habe»." },
  { rx: /\bich\s+wohnen\b/i, mistake: "ich wohnen", fix: "ich wohne", msg: "الصحيح: «Ich wohne»." },
  { rx: /\bein\s+kaffee\b/i, mistake: "ein Kaffee", fix: "einen Kaffee", msg: "في Akkusativ المذكر: «einen Kaffee»." }
];

function startTutorScenario(k) {
  tutorScenarioKey = k;
  tutorStep = 0;
  const f = TUTOR_SCENARIOS[k].steps[0];
  tutorMessages = [{ role: "bot", de: f.botDe, ar: f.botAr }];
  renderTutorView();
}

function renderTutorView() {
  const sw = document.getElementById("tutor-scenarios");
  sw.innerHTML = "";
  Object.entries(TUTOR_SCENARIOS).forEach(([k, val]) => {
    const b = document.createElement("button");
    b.className = `px-3 py-1.5 rounded-xl text-xs font-bold border ${k === tutorScenarioKey ? "bg-emerald-600 text-white border-emerald-600" : "bg-white text-slate-700 border-slate-200"}`;
    b.textContent = val.title;
    b.addEventListener("click", () => startTutorScenario(k));
    sw.appendChild(b);
  });
  if (tutorMessages.length === 0) startTutorScenario(tutorScenarioKey);

  const log = document.getElementById("tutor-chat-log");
  log.innerHTML = "";
  tutorMessages.forEach((m) => {
    const b = document.createElement("div");
    if (m.role === "bot") {
      b.className = "bg-white border border-slate-200 rounded-2xl p-3 max-w-lg space-y-1 shadow-sm";
      b.innerHTML = `<div class="flex justify-between"><span class="text-[11px] font-bold text-emerald-700 de-text">Elshazly Tutor</span><button class="t-s text-xs">🔊</button></div><div class="de-block text-sm font-bold">${m.de}</div><div class="text-xs text-slate-500">${m.ar}</div>${m.fb ? `<div class="mt-1 p-2 rounded-lg bg-amber-50 text-xs text-amber-900">${m.fb}</div>` : ""}`;
      b.querySelector(".t-s").addEventListener("click", () => speakWord(m.de));
    } else {
      b.className = "bg-emerald-600 text-white rounded-2xl p-3 max-w-md mr-auto text-sm de-block font-bold";
      b.textContent = m.text;
    }
    log.appendChild(b);
  });
  log.scrollTop = log.scrollHeight;
  const cur = TUTOR_SCENARIOS[tutorScenarioKey].steps[tutorStep];
  document.getElementById("tutor-hint-bar").innerHTML = cur
    ? `💡 تلميح: <span class="de-text font-bold">${cur.hint}</span>`
    : "🎉 انتهى الموقف! اختر موقفاً آخر للممارسة.";
}

function handleTutorSend() {
  const inp = document.getElementById("tutor-input");
  const text = inp.value.trim();
  const steps = TUTOR_SCENARIOS[tutorScenarioKey].steps;
  const cur = steps[tutorStep];
  if (!text || !cur) return;
  tutorMessages.push({ role: "user", text });
  inp.value = "";
  const hit = TUTOR_RULES.find((r) => r.rx.test(text));
  let fb = "";
  if (hit) {
    fb = `⚠️ ${hit.msg}`;
    state.tutorMistakes.push({ mistake: hit.mistake, fix: hit.fix, at: Date.now() });
    playSfx("err", state.sfxEnabled);
  } else if (cur.expectAny.some((t) => text.toLowerCase().includes(t))) {
    awardXpOnce(`tutor_${tutorScenarioKey}_${tutorStep}`, 10, 5);
    playSfx("ok", state.sfxEnabled);
    fb = `✓ ${randomGermanCheer()} (${cur.ruleAr})`;
  } else {
    fb = `💡 ${cur.ruleAr}`;
  }
  saveState();
  syncTopBar();
  tutorStep++;
  const next = steps[tutorStep];
  tutorMessages.push(next
    ? { role: "bot", de: next.botDe, ar: next.botAr, fb }
    : { role: "bot", de: "Sehr gut gemacht!", ar: "أحسنت جداً!", fb });
  renderTutorView();
}

// --- GOETHE A1 EXAMS ---
let examPool = [];
let examRes = {};
let examSec = 0;

function updateExamBar() {
  const total = examPool.length;
  const ids = Object.keys(examRes);
  const ok = ids.filter((id) => examRes[id]).length;
  const pct = total ? Math.round((ok / total) * 100) : 0;
  document.getElementById("exam-answered").textContent = `${ids.length} / ${total}`;
  document.getElementById("exam-score-pct").textContent = `${pct}%`;
  const b = document.getElementById("exam-pass-badge");
  if (ids.length < total || total === 0) { b.textContent = "قيد الإنجاز"; b.className = "text-xs font-black text-slate-500 mt-1"; }
  else if (pct >= 60) { b.textContent = "✓ ناجح (Goethe A1)"; b.className = "text-xs font-black text-emerald-700 mt-1"; }
  else { b.textContent = "يحتاج مراجعة"; b.className = "text-xs font-black text-rose-700 mt-1"; }
}

function startExam(onlyWrong = false, count = 5, timed = false) {
  stopExamTimer();
  examRes = {};
  examPool = onlyWrong
    ? EXAM_BANK.filter((q) => state.wrongQuestions.includes(q.id))
    : [...EXAM_BANK].sort(() => Math.random() - 0.5).slice(0, count);
  const tEl = document.getElementById("exam-timer");
  if (timed && examPool.length > 0) {
    examSec = 15 * 60;
    const tick = () => {
      tEl.textContent = `${String(Math.floor(examSec / 60)).padStart(2, "0")}:${String(examSec % 60).padStart(2, "0")}`;
      if (examSec <= 0) { stopExamTimer(); showToast("انتهى وقت الامتحان!"); return; }
      examSec--;
    };
    tick();
    examTimerId = setInterval(tick, 1000);
  } else {
    tEl.textContent = "--:--";
  }
  renderExamQuestions();
  updateExamBar();
}

function renderExamsView() {
  document.getElementById("wrong-q-count").textContent = state.wrongQuestions.length;
  if (examPool.length === 0) startExam(false, 5, false);
  else { renderExamQuestions(); updateExamBar(); }
}

function renderExamQuestions() {
  const ws = document.getElementById("exam-workspace");
  ws.innerHTML = "";
  if (examPool.length === 0) {
    ws.innerHTML = `<div class="text-center py-6 text-sm font-bold text-slate-600">لا توجد أخطاء مسجلة حالياً 🎉</div>`;
    return;
  }
  examPool.forEach((q, idx) => {
    const box = document.createElement("div");
    box.className = "p-4 mb-3 rounded-2xl bg-slate-50 border border-slate-200 space-y-2.5";
    box.innerHTML = `<p class="font-extrabold text-sm text-slate-900">${idx + 1}. ${q.q}</p><div class="qb"></div><p class="qf hidden text-xs font-bold"></p>`;
    const qb = box.querySelector(".qb");
    const qf = box.querySelector(".qf");
    const done = (ok) => {
      qf.classList.remove("hidden");
      examRes[q.id] = ok;
      updateExamBar();
      if (ok) {
        awardXpOnce(`exam_${q.id}`, 15, 8);
        state.wrongQuestions = state.wrongQuestions.filter((id) => id !== q.id);
        qf.className = "qf text-xs font-bold text-emerald-700";
        qf.textContent = `✓ ${randomGermanCheer()} ${q.why}`;
        playSfx("ok", state.sfxEnabled);
      } else {
        if (!state.wrongQuestions.includes(q.id)) state.wrongQuestions.push(q.id);
        qf.className = "qf text-xs font-bold text-rose-700";
        qf.textContent = `✗ ${q.why}`;
        playSfx("err", state.sfxEnabled);
      }
      saveState();
      syncTopBar();
    };
    if (q.type === "mcq" || q.type === "tf") {
      qb.className = "grid grid-cols-1 sm:grid-cols-3 gap-2";
      q.options.forEach((opt, i) => {
        const b = document.createElement("button");
        b.className = "duo-option text-xs text-right";
        b.textContent = opt;
        b.addEventListener("click", () => { const ok = i === q.correct; b.classList.add(ok ? "correct" : "wrong"); done(ok); });
        qb.appendChild(b);
      });
    } else if (q.type === "fill") {
      qb.innerHTML = `<div class="flex gap-2"><input dir="ltr" class="flex-1 px-3 py-2 rounded-xl border bg-white text-sm de-block" placeholder="الإجابة..." /><button class="px-4 py-2 rounded-xl bg-teal-700 text-white text-xs font-bold">تحقق</button></div>`;
      qb.querySelector("button").addEventListener("click", () => done(qb.querySelector("input").value.trim().toLowerCase() === q.answer.toLowerCase()));
    } else if (q.type === "order") {
      let picked = [];
      qb.innerHTML = `<div class="ans min-h-[40px] p-2 bg-white rounded-xl border flex flex-wrap gap-1.5 mb-2" dir="ltr"></div><div class="bank flex flex-wrap gap-1.5 mb-2" dir="ltr"></div><button class="px-4 py-1.5 rounded-xl bg-teal-700 text-white text-xs font-bold">تحقق</button>`;
      const renderB = () => {
        qb.querySelector(".ans").innerHTML = picked.map((w) => `<span class="px-2 py-1 bg-sky-100 rounded-lg text-xs font-bold de-text">${w}</span>`).join("");
        const bk = qb.querySelector(".bank"); bk.innerHTML = "";
        q.words.forEach((w) => {
          const bt = document.createElement("button");
          bt.className = "px-2.5 py-1 bg-white border rounded-lg text-xs font-bold de-text";
          bt.textContent = w;
          bt.addEventListener("click", () => { picked.push(w); renderB(); });
          bk.appendChild(bt);
        });
      };
      renderB();
      qb.querySelector("button").addEventListener("click", () => done(picked.join(" ").trim().toLowerCase() === q.correctSentence.trim().toLowerCase()));
    }
    ws.appendChild(box);
  });
}

// --- INIT ---
function initApp() {
  loadState();

  document.querySelectorAll(".nav-btn, .m-nav-btn").forEach((b) => {
    b.addEventListener("click", () => switchView(b.dataset.view));
  });
  document.getElementById("btn-go-duo").addEventListener("click", () => switchView("duolingo"));
  document.getElementById("btn-go-pron").addEventListener("click", () => switchView("pronunciation"));
  document.getElementById("btn-start-learning").addEventListener("click", () => switchView("units"));
  document.getElementById("btn-dash-skills-link").addEventListener("click", () => switchView("skills"));

  // Duolingo controls
  document.getElementById("duo-quit-btn").addEventListener("click", () => switchView("dashboard"));
  document.getElementById("duo-next-btn").addEventListener("click", () => { duoIdx++; renderDuoQuestion(); });
  document.getElementById("duo-new-session-btn").addEventListener("click", startNewDuoSession);
  document.getElementById("duo-refill-hearts-btn").addEventListener("click", () => {
    restoreHearts(5);
    syncTopBar();
    document.getElementById("duo-hearts").textContent = state.hearts;
    document.getElementById("duo-refill-hearts-btn").classList.add("hidden");
    showToast("❤️ تمت استعادة القلوب كاملة!");
  });

  // Pronunciation controls
  document.getElementById("pron-voice-select").addEventListener("change", (e) => {
    state.preferredVoiceURI = e.target.value;
    saveState();
  });
  document.querySelectorAll(".pron-rate-btn").forEach((b) => {
    b.addEventListener("click", () => {
      state.speechRate = Number(b.dataset.rate);
      saveState();
      document.querySelectorAll(".pron-rate-btn").forEach((x) => {
        x.className = x === b
          ? "pron-rate-btn px-2 py-1 rounded-lg bg-white text-rose-700 font-bold"
          : "pron-rate-btn px-2 py-1 rounded-lg bg-white/20 hover:bg-white/30 font-bold";
      });
      showToast(`سرعة النطق: ${state.speechRate}x`);
    });
  });

  // Units / Lesson controls
  document.getElementById("lesson-unit-select").addEventListener("change", (e) => { state.activeUnitId = Number(e.target.value); renderLesson(state.activeUnitId); });
  document.getElementById("btn-prev-unit-top").addEventListener("click", () => { if (state.activeUnitId > 1) { state.activeUnitId--; renderLesson(state.activeUnitId); } });
  document.getElementById("btn-next-unit-top").addEventListener("click", () => { if (state.activeUnitId < UNITS_META.length) { state.activeUnitId++; renderLesson(state.activeUnitId); } });
  document.getElementById("btn-mark-unit-done").addEventListener("click", () => {
    if (!state.completedUnits.includes(state.activeUnitId)) state.completedUnits.push(state.activeUnitId);
    awardXpOnce(`unit_${state.activeUnitId}`, 50, 25);
    playSfx("win", state.sfxEnabled);
    celebrate(true);
    saveState();
    syncTopBar();
    showToast(`🎉 أحسنت! تم إتمام الوحدة ${state.activeUnitId} (+50 XP)`);
  });

  // Skills tabs
  document.querySelectorAll(".skill-tab").forEach((tab) => {
    tab.addEventListener("click", () => renderSkillsHub(tab.dataset.skill));
  });

  // Vocab controls
  document.getElementById("vocab-search").addEventListener("input", renderVocabView);
  document.getElementById("vocab-topic-filter").addEventListener("change", renderVocabView);
  document.getElementById("vocab-art-filter").addEventListener("change", renderVocabView);
  document.getElementById("btn-open-flashcards").addEventListener("click", openFlashcards);
  document.getElementById("btn-open-vquiz").addEventListener("click", () => switchView("duolingo"));

  // Tutor controls
  document.getElementById("tutor-send-btn").addEventListener("click", handleTutorSend);
  document.getElementById("tutor-input").addEventListener("keydown", (e) => { if (e.key === "Enter") handleTutorSend(); });
  document.getElementById("btn-tutor-reset").addEventListener("click", () => startTutorScenario(tutorScenarioKey));

  // Exam controls
  document.getElementById("btn-start-exam").addEventListener("click", () => startExam(false, 5, false));
  document.getElementById("btn-start-mock-goethe").addEventListener("click", () => startExam(false, 15, true));
  document.getElementById("btn-review-wrong-q").addEventListener("click", () => startExam(true, 30, false));

  // SFX toggle
  document.getElementById("btn-sfx-toggle").addEventListener("click", () => {
    state.sfxEnabled = !state.sfxEnabled;
    saveState();
    document.getElementById("btn-sfx-toggle").textContent = state.sfxEnabled ? "🔊" : "🔇";
  });

  // Optional Matrix green code background toggle
  const matrixCtrl = initMatrixRain("matrix-bg");
  let matrixActive = false;
  document.getElementById("btn-matrix-toggle").addEventListener("click", () => {
    matrixActive = !matrixActive;
    document.body.classList.toggle("matrix-on", matrixActive);
    const cv = document.getElementById("matrix-bg");
    if (cv) cv.style.opacity = matrixActive ? "0.32" : "0";
    if (matrixActive) matrixCtrl?.toggle?.();
    showToast(matrixActive ? "تم تفعيل خلفية الكود الأخضر" : "تم العودة للخلفية المبهجة");
  });

  // Backup / restore / reset
  document.getElementById("btn-export-backup").addEventListener("click", () => {
    const blob = new Blob([JSON.stringify(state, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "elshazly_v3_backup.json";
    a.click();
    URL.revokeObjectURL(url);
    showToast("تم تنزيل النسخة الاحتياطية.");
  });
  document.getElementById("input-import-backup").addEventListener("change", (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try { importStateData(JSON.parse(reader.result)); renderDashboard(); syncTopBar(); showToast("تمت الاستعادة بنجاح!"); }
      catch { showToast("ملف غير صالح."); }
    };
    reader.readAsText(file);
  });
  document.getElementById("btn-open-reset").addEventListener("click", () => document.getElementById("reset-modal").classList.remove("hidden"));
  document.getElementById("btn-cancel-reset").addEventListener("click", () => document.getElementById("reset-modal").classList.add("hidden"));
  document.getElementById("btn-confirm-reset").addEventListener("click", () => {
    resetAllState();
    document.getElementById("reset-modal").classList.add("hidden");
    switchView("dashboard");
    showToast("تمت إعادة ضبط التقدم.");
  });

  // Register Service Worker on HTTP/HTTPS
  if ("serviceWorker" in navigator && (location.protocol === "https:" || location.hostname === "localhost" || location.hostname === "127.0.0.1")) {
    navigator.serviceWorker.register("./sw.js").catch(() => {});
  }

  initAvatarSystem();
  switchView(state.currentView || "dashboard");
}

document.addEventListener("DOMContentLoaded", initApp);
