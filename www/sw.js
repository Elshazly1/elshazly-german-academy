const CACHE_NAME = "elshazly-academy-v5.2-native-tts";
const APP_SHELL = [
  "./",
  "./index.html",
  "./css/android.css",
  "./manifest.json",
  "./assets/metadata/assets_manifest.json",
  "./assets/vocabulary/A1/v278.jpg",
  "./assets/vocabulary/A1/v277.jpg",
  "./assets/vocabulary/A1/v230.jpg",
  "./assets/vocabulary/A1/v152.jpg",
  "./assets/vocabulary/A1/v19.jpg",
  "./assets/vocabulary/A1/v110.jpg",
  "./assets/vocabulary/A1/v70.jpg",
  "./assets/vocabulary/A1/v86.jpg",
  "./assets/vocabulary/A1/v80.jpg",
  "./assets/vocabulary/A1/v12.jpg",
  "./assets/vocabulary/A1/v11.jpg",
  "./assets/avatars/teacher_female/explaining.jpg",
  "./assets/avatars/teacher_female/happy.jpg",
  "./assets/avatars/teacher_female/listening.jpg",
  "./assets/avatars/teacher_female/speaking.jpg",
  "./assets/avatars/teacher_female/idle.jpg",
  "./assets/vocabulary/A1/v102.jpg",
  "./assets/vocabulary/A1/v22.jpg",
  "./assets/vocabulary/A1/v287.jpg",
  "./assets/vocabulary/A1/v112.jpg",
  "./assets/vocabulary/A1/v111.jpg",
  "./assets/vocabulary/A1/v8.jpg",
  "./assets/vocabulary/A1/v16.jpg",
  "./assets/vocabulary/A1/v93.jpg",
  "./assets/vocabulary/A1/v17.jpg",
  "./assets/vocabulary/A1/v15.jpg",
  "./assets/vocabulary/A1/v14.jpg",
  "./assets/vocabulary/A1/v13.jpg",
  "./assets/avatars/mascot/celebrating.jpg",
  "./assets/avatars/mascot/idle.jpg",
  "./assets/avatars/teacher_male/explaining.jpg",
  "./assets/avatars/teacher_male/happy.jpg",
  "./assets/avatars/teacher_male/listening.jpg",
  "./assets/avatars/teacher_male/speaking.jpg",
  "./assets/avatars/teacher_male/idle.jpg",
  "./README.md",
  "./assets/hero.jpg",
  "./assets/tutor.jpg",
  "./assets/icon-192.png",
  "./assets/icon-512.png",
  "./data/units.js",
  "./data/vocab.js",
  "./data/grammar.js",
  "./data/skills.js",
  "./data/exams.js",
  "./data/phonetics.js",
  "./js/state.js",
  "./js/srs.js",
  "./js/audio.js",
  "./js/gamification.js",
  "./js/quiz_engine.js",
  "./js/matrix.js",
  "./js/app.js"
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(APP_SHELL)).then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)))
    ).then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", (event) => {
  if (event.request.method !== "GET") return;
  event.respondWith(
    caches.match(event.request).then((cached) => {
      if (cached) return cached;
      return fetch(event.request).catch(() => caches.match("./index.html"));
    })
  );
});
