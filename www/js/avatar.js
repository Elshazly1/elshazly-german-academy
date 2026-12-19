// Elshazly German Academy — Interactive Avatar & Mascot Controller (v4.0)
// Supports switching between Virtual Male & Female Teachers with persistent state.
// Note: Uses discrete state illustrations (not fake viseme lip-sync).

import { state, saveState } from "./state.js";

export const TEACHERS = {
  male: {
    name: "المعلم",
    idle:       { src: "./assets/avatars/teacher_male/idle.jpg",       label: "جاهز",     cls: "" },
    speaking:   { src: "./assets/avatars/teacher_male/speaking.jpg",   label: "يتحدث...", cls: "avatar-speaking" },
    listening:  { src: "./assets/avatars/teacher_male/listening.jpg",  label: "يستمع...", cls: "avatar-listening" },
    happy:      { src: "./assets/avatars/teacher_male/happy.jpg",      label: "أحسنت!",   cls: "avatar-happy" },
    explaining: { src: "./assets/avatars/teacher_male/explaining.jpg", label: "يشرح",     cls: "" }
  },
  female: {
    name: "المعلمة",
    idle:       { src: "./assets/avatars/teacher_female/idle.jpg",       label: "جاهزة",    cls: "" },
    speaking:   { src: "./assets/avatars/teacher_female/speaking.jpg",   label: "تتحدث...", cls: "avatar-speaking" },
    listening:  { src: "./assets/avatars/teacher_female/listening.jpg",  label: "تستمع...", cls: "avatar-listening" },
    happy:      { src: "./assets/avatars/teacher_female/happy.jpg",      label: "أحسنت!",   cls: "avatar-happy" },
    explaining: { src: "./assets/avatars/teacher_female/explaining.jpg", label: "تشرح",     cls: "" }
  }
};

export const TEACHER_STATES = TEACHERS.male;

export const MASCOT_STATES = {
  idle:        { src: "./assets/avatars/mascot/idle.jpg",        label: "تميمة الأكاديمية" },
  celebrating: { src: "./assets/avatars/mascot/celebrating.jpg", label: "احتفال!" }
};

let avatarResetTimer = null;
let mascotResetTimer = null;
let currentMode = "idle";

export function getActiveTeacherKey() {
  return state.selectedTeacher === "female" ? "female" : "male";
}

export function setSelectedTeacher(key = "male") {
  state.selectedTeacher = key === "female" ? "female" : "male";
  saveState();
  updateTeacherSwitchUI();
  setAvatarState(currentMode);
  return state.selectedTeacher;
}

export function updateTeacherSwitchUI() {
  const btn = document.getElementById("btn-teacher-switch");
  if (!btn) return;
  const active = getActiveTeacherKey();
  btn.textContent = active === "female" ? "👨 التبديل للمعلم" : "👩 التبديل للمعلمة";
  btn.setAttribute("aria-label", active === "female" ? "التبديل إلى المعلم الافتراضي" : "التبديل إلى المعلمة الافتراضية");
}

export function applyReducedMotionClass(enabled) {
  if (typeof document === "undefined") return;
  document.documentElement.classList.toggle("reduced-motion", !!enabled);
  const btn = document.getElementById("btn-motion-toggle");
  if (btn) {
    btn.textContent = enabled ? "⏸️" : "✨";
    btn.title = enabled ? "الحركات متوقفة — اضغط لتفعيلها" : "إيقاف/تقليل الحركات";
    btn.setAttribute("aria-pressed", String(!!enabled));
  }
}

export function toggleReducedMotion() {
  state.reducedMotion = !state.reducedMotion;
  saveState();
  applyReducedMotionClass(state.reducedMotion);
  return state.reducedMotion;
}

export function setAvatarState(mode = "idle", { autoResetMs = 0, caption = "" } = {}) {
  const tKey = getActiveTeacherKey();
  const bank = TEACHERS[tKey] || TEACHERS.male;
  const cfg = bank[mode] || bank.idle;
  currentMode = bank[mode] ? mode : "idle";

  const img = document.getElementById("live-teacher-avatar");
  const badge = document.getElementById("live-teacher-state");
  const bubble = document.getElementById("mascot-bubble");

  if (avatarResetTimer) {
    clearTimeout(avatarResetTimer);
    avatarResetTimer = null;
  }

  if (img) {
    if (img.getAttribute("src") !== cfg.src) {
      img.setAttribute("src", cfg.src);
    }
    img.classList.remove("avatar-speaking", "avatar-listening", "avatar-happy");
    if (cfg.cls && !state.reducedMotion) img.classList.add(cfg.cls);
  }
  if (badge) badge.textContent = cfg.label;
  if (caption && bubble) bubble.textContent = caption;

  if (autoResetMs > 0 && currentMode !== "idle") {
    avatarResetTimer = setTimeout(() => setAvatarState("idle"), autoResetMs);
  }
}

export function setMascotState(mode = "idle", { autoResetMs = 0 } = {}) {
  const cfg = MASCOT_STATES[mode] || MASCOT_STATES.idle;
  const img = document.getElementById("live-mascot-avatar");
  if (mascotResetTimer) {
    clearTimeout(mascotResetTimer);
    mascotResetTimer = null;
  }
  if (img && img.getAttribute("src") !== cfg.src) {
    img.setAttribute("src", cfg.src);
    img.setAttribute("alt", cfg.label);
  }
  if (autoResetMs > 0 && mode !== "idle") {
    mascotResetTimer = setTimeout(() => setMascotState("idle"), autoResetMs);
  }
}

export function preloadAvatars() {
  if (typeof Image === "undefined") return;
  const urls = [
    ...Object.values(TEACHERS.male).filter(x => x && x.src).map(x => x.src),
    ...Object.values(TEACHERS.female).filter(x => x && x.src).map(x => x.src),
    ...Object.values(MASCOT_STATES).map(s => s.src)
  ];
  urls.forEach(src => { const im = new Image(); im.src = src; });
}

export function initAvatarSystem() {
  applyReducedMotionClass(!!state.reducedMotion);
  updateTeacherSwitchUI();
  setAvatarState("idle");
  setMascotState("idle");
  preloadAvatars();

  const btnMotion = document.getElementById("btn-motion-toggle");
  if (btnMotion && !btnMotion.dataset.bound) {
    btnMotion.dataset.bound = "1";
    btnMotion.addEventListener("click", () => toggleReducedMotion());
  }

  const btnSwitch = document.getElementById("btn-teacher-switch");
  if (btnSwitch && !btnSwitch.dataset.bound) {
    btnSwitch.dataset.bound = "1";
    btnSwitch.addEventListener("click", () => {
      const next = getActiveTeacherKey() === "female" ? "male" : "female";
      setSelectedTeacher(next);
    });
  }
}
