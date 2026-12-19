function shuffle(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

/**
 * Generates an adaptive Duolingo-style practice session combining:
 * 1. article (DER / DIE / DAS color-coded!)
 * 2. listen_mcq (Listen to German word & choose Arabic meaning)
 * 3. listen_type (Listen & type German word)
 * 4. translate_de_ar (German sentence/word -> Arabic)
 * 5. translate_ar_de (Arabic -> German word)
 * 6. match (Interactive tap-to-match 4 German ↔ Arabic pairs)
 * 7. order (Word bank ordering from EXAM_BANK)
 * 8. fill (Fill in the blank from EXAM_BANK)
 */
export function buildAdaptiveSession({ vocabDb, examBank, wrongVocabIds = [], wrongQuestionIds = [], count = 8 }) {
  const nouns = vocabDb.filter((v) => ["der", "die", "das"].includes(v.art));
  const weakVocab = vocabDb.filter((v) => wrongVocabIds.includes(v.id));
  const pickVocab = (pool = vocabDb) => {
    if (weakVocab.length > 0 && Math.random() < 0.4) {
      return weakVocab[Math.floor(Math.random() * weakVocab.length)];
    }
    return pool[Math.floor(Math.random() * pool.length)];
  };

  const makeDistractors = (target, pool, n = 3) =>
    shuffle(pool.filter((x) => x.id !== target.id)).slice(0, n);

  const session = [];

  // 1. Article picker (color-coded der/die/das)
  const artWord = pickVocab(nouns);
  session.push({
    id: `duo_art_${artWord.id}`,
    kind: "article",
    vocabId: artWord.id,
    prompt: `اختر أداة التعريف الصحيحة لكلمة:`,
    deWord: artWord.de,
    arHint: artWord.ar,
    speakText: `${artWord.art} ${artWord.de}`,
    correct: artWord.art,
    why: `الصحيح هو «${artWord.art} ${artWord.de}» (الجمع: ${artWord.plural}).`
  });

  // 2. Listen & Choose meaning
  const listenWord = pickVocab(vocabDb);
  const listenOpts = shuffle([listenWord, ...makeDistractors(listenWord, vocabDb, 3)]);
  session.push({
    id: `duo_lmcq_${listenWord.id}`,
    kind: "listen_mcq",
    vocabId: listenWord.id,
    prompt: "استمع جيداً ثم اختر المعنى الصحيح:",
    speakText: listenWord.art !== "other" ? `${listenWord.art} ${listenWord.de}` : listenWord.de,
    revealDe: listenWord.de,
    options: listenOpts.map((o) => o.ar),
    correct: listenOpts.findIndex((o) => o.id === listenWord.id),
    why: `الكلمة المنطوقة هي «${listenWord.de}» وتعني: ${listenWord.ar}.`
  });

  // 3. Match 4 pairs (German ↔ Arabic)
  const matchItems = shuffle(vocabDb).slice(0, 4);
  session.push({
    id: `duo_match_${matchItems.map((x) => x.id).join("_")}`,
    kind: "match",
    prompt: "وصّل كل كلمة ألمانية بمعناها الصحيح بالعربية:",
    pairs: matchItems.map((x) => ({
      id: x.id,
      de: x.art !== "other" ? `${x.art} ${x.de}` : x.de,
      ar: x.ar,
      art: x.art
    })),
    why: "أحسنت! تم توصيل جميع الأزواج بنجاح."
  });

  // 4. Listen & Type German word
  const typeWord = pickVocab(vocabDb.filter((v) => v.de.length <= 10 && !v.de.includes(" ")));
  session.push({
    id: `duo_ltype_${typeWord.id}`,
    kind: "listen_type",
    vocabId: typeWord.id,
    prompt: "استمع إلى الكلمة ثم اكتبها بالألمانية (بدون أداة التعريف):",
    arHint: `تلميح المعنى: ${typeWord.ar}`,
    speakText: typeWord.de,
    answer: typeWord.de,
    why: `الإملاء الصحيح: «${typeWord.de}» (${typeWord.ar}).`
  });

  // 5. Translate AR → DE (MCQ)
  const trWord = pickVocab(vocabDb);
  const trOpts = shuffle([trWord, ...makeDistractors(trWord, vocabDb, 3)]);
  session.push({
    id: `duo_tr_${trWord.id}`,
    kind: "translate",
    vocabId: trWord.id,
    prompt: `كيف تقول «${trWord.ar}» بالألمانية؟`,
    speakText: trWord.de,
    options: trOpts.map((o) => (o.art !== "other" ? `${o.art} ${o.de}` : o.de)),
    correct: trOpts.findIndex((o) => o.id === trWord.id),
    why: `«${trWord.ar}» بالألمانية هي «${trWord.art !== "other" ? trWord.art + " " : ""}${trWord.de}».`
  });

  // 6. Word Ordering from EXAM_BANK
  const orderPool = examBank.filter((q) => q.type === "order");
  if (orderPool.length > 0) {
    const oq = orderPool[Math.floor(Math.random() * orderPool.length)];
    session.push({
      id: `duo_ord_${oq.id}`,
      kind: "order",
      examId: oq.id,
      prompt: oq.q,
      words: shuffle(oq.words),
      correctSentence: oq.correctSentence,
      speakText: oq.correctSentence,
      why: oq.why
    });
  }

  // 7. Fill in the Blank (prioritize wrong questions)
  const fillPool = examBank.filter((q) => q.type === "fill");
  const weakFill = fillPool.filter((q) => wrongQuestionIds.includes(q.id));
  const fq = weakFill.length > 0
    ? weakFill[Math.floor(Math.random() * weakFill.length)]
    : fillPool[Math.floor(Math.random() * fillPool.length)];
  if (fq) {
    session.push({
      id: `duo_fill_${fq.id}`,
      kind: "fill",
      examId: fq.id,
      prompt: fq.q,
      answer: fq.answer,
      why: fq.why
    });
  }

  // 8. Grammar/A1 MCQ from EXAM_BANK
  const mcqPool = examBank.filter((q) => q.type === "mcq" || q.type === "tf");
  const weakMcq = mcqPool.filter((q) => wrongQuestionIds.includes(q.id));
  const mq = weakMcq.length > 0
    ? weakMcq[Math.floor(Math.random() * weakMcq.length)]
    : mcqPool[Math.floor(Math.random() * mcqPool.length)];
  if (mq) {
    session.push({
      id: `duo_mcq_${mq.id}`,
      kind: "mcq",
      examId: mq.id,
      prompt: mq.q,
      options: mq.options,
      correct: mq.correct,
      why: mq.why
    });
  }

  return shuffle(session).slice(0, count);
}
