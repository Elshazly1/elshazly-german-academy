const DAY_MS = 86400000;

/**
 * SM-2 inspired Spaced Repetition update.
 * quality: 1 = hard/forgot (reset), 3 = good, 5 = easy/mastered
 */
export function recordSrsReview(srsMap, wordId, quality, now = Date.now()) {
  const prev = srsMap[wordId] || { reps: 0, intervalDays: 0, ease: 2.5, nextReviewAt: now };
  let { reps, intervalDays, ease } = prev;

  if (quality < 3) {
    reps = 0;
    intervalDays = 0.25; // Review again in ~6 hours
    ease = Math.max(1.3, ease - 0.2);
  } else {
    if (reps === 0) intervalDays = 1;
    else if (reps === 1) intervalDays = 3;
    else intervalDays = Math.round(intervalDays * ease);
    reps += 1;
    ease = Math.max(1.3, ease + (quality === 5 ? 0.1 : 0));
  }

  srsMap[wordId] = {
    reps,
    intervalDays,
    ease: Number(ease.toFixed(2)),
    nextReviewAt: now + Math.round(intervalDays * DAY_MS)
  };
  return srsMap[wordId];
}

export function getDueVocab(vocabList, srsMap, now = Date.now()) {
  return vocabList.filter((v) => {
    const rec = srsMap[v.id];
    if (!rec) return true;
    return rec.nextReviewAt <= now;
  });
}

/**
 * A word counts as mastered only after >= 2 successful spaced repetitions
 * and an interval of at least 3 days (never just from viewing).
 */
export function getMasteredVocabCount(srsMap) {
  return Object.values(srsMap).filter((r) => r && r.reps >= 2 && r.intervalDays >= 3).length;
}
