// Complete A1 German Phonetics & Articulation Engine for Arabic Speakers
export const PHONETICS_GUIDE = [
  {
    id: "ph_ch",
    symbol: "CH",
    title: "صوت CH المزدوج (ich / Buch)",
    difficulty: "صعب جداً للعرب",
    pattern: "ch",
    mouthCue: "لـ (ich): ارفع وسط اللسان نحو سقف الفم وأخرج هواءً خفيفاً. لـ (Buch): مثل الخاء الخفيفة من أقصى الحلق.",
    tonguePos: "mid",
    lipsShape: "neutral",
    arabicTip: "بعد (e, i, ä, ö, ü) يُنطق خفيفاً يشبه همسة الشين/الياء (ich = إيش خفيفة). بعد (a, o, u, au) يُنطق مثل حرف «خ» (Buch = بوخ).",
    examples: [
      { de: "ich", ar: "أنا", pron: "إيش (خفيفة)", type: "Ich-Laut" },
      { de: "nicht", ar: "لا / ليس", pron: "نيشت (خفيفة)", type: "Ich-Laut" },
      { de: "Buch", ar: "كتاب", pron: "بوخ", type: "Ach-Laut" },
      { de: "machen", ar: "يفعل", pron: "ماخن", type: "Ach-Laut" }
    ],
    practiceSentence: "Ich mache heute nicht das Buch auf.",
    practiceAr: "أنا لا أفتح الكتاب اليوم."
  },
  {
    id: "ph_r",
    symbol: "R",
    title: "حرف R الألماني الحلقي",
    difficulty: "متوسط إلى صعب",
    pattern: "r",
    mouthCue: "أبقِ طرف اللسان مسترخياً أسفل الفم، ودع الهواء يهتز برفق في مؤخرة الحلق (أقرب لغين خفيفة جداً).",
    tonguePos: "back",
    lipsShape: "relaxed",
    arabicTip: "في بداية الكلمة أو المقطع يُنطق من الحلق (قريب من الغين الخفيفة أو الراء الفرنسية). في نهاية الكلمة (مثل wir, Vater) يتحول غالباً إلى صوت يشبه الفتحة الخفيفة «أ».",
    examples: [
      { de: "rot", ar: "أحمر", pron: "غوت خفيفة", type: "بداية كلمة" },
      { de: "Reis", ar: "أرز", pron: "غايس خفيفة", type: "بداية كلمة" },
      { de: "Vater", ar: "أب", pron: "فاتا", type: "نهاية (-er)" },
      { de: "wir", ar: "نحن", pron: "فيا", type: "نهاية كلمة" }
    ],
    practiceSentence: "Wir fahren morgen mit dem roten Zug.",
    practiceAr: "نسافر غداً بالقطار الأحمر."
  },
  {
    id: "ph_umlaut",
    symbol: "Ä Ö Ü",
    title: "حروف الإمالة (Umlaute)",
    difficulty: "صعب جداً للعرب",
    pattern: "[äöüÄÖÜ]",
    mouthCue: "لـ (Ü): ضم الشفتين كأنك تقول «و»، وانطق «ي» بالداخل! لـ (Ö): ضم الشفتين وانطق «إيه». لـ (Ä): افتح الفم أكثر من (e).",
    tonguePos: "front",
    lipsShape: "rounded",
    arabicTip: "سر الإتقان: الشفتان دائريتان (مثل الضمة) بينما اللسان في وضع الكسرة (لـ Ü) أو الإمالة (لـ Ö). لا تقلبها إلى «و» أو «ي» صافية لأن ذلك يغير معنى الكلمة!",
    examples: [
      { de: "Äpfel", ar: "تفاح (جمع)", pron: "إيبفل", type: "Ä" },
      { de: "möchte", ar: "يرغب / يودّ", pron: "مُشتِه (بضم الشفتين)", type: "Ö" },
      { de: "Tschüss", ar: "مع السلامة", pron: "تشُوس (بضم الشفتين)", type: "Ü" },
      { de: "Küche", ar: "مطبخ", pron: "كُوشِه", type: "Ü" }
    ],
    practiceSentence: "Ich möchte zwölf Äpfel für die Küche.",
    practiceAr: "أود اثنتي عشرة تفاحة للمطبخ."
  },
  {
    id: "ph_zs",
    symbol: "Z S ß",
    title: "الأصوات الصفيرية (Z / S / ß)",
    difficulty: "متوسط",
    pattern: "[zß]",
    mouthCue: "لـ (Z): المس طرف اللسان لأعلى اللثة وأطلق صوت «تس» حاداً. لـ (ß): أطلق «س» واضحة وطويلة.",
    tonguePos: "tip",
    lipsShape: "spread",
    arabicTip: "حرف (Z) في الألمانية يُنطق دائماً «تس» (مثل Zeit = تسايت). حرف (S) قبل حرف علة يُنطق «ز» (مثل Sonne = زونه). أما (ß) فيُنطق «س» صافية.",
    examples: [
      { de: "Zeit", ar: "وقت", pron: "تسايت", type: "Z = تس" },
      { de: "Zug", ar: "قطار", pron: "تسوج", type: "Z = تس" },
      { de: "Sonne", ar: "شمس", pron: "زونه", type: "S = ز" },
      { de: "Straße", ar: "شارع", pron: "شتراسه", type: "ß = س" }
    ],
    practiceSentence: "Der Zug fährt um zehn Uhr zur Straße.",
    practiceAr: "القطار يغادر الساعة العاشرة إلى الشارع."
  },
  {
    id: "ph_eiie",
    symbol: "EI IE",
    title: "الفرق بين EI و IE",
    difficulty: "خطأ شائع جداً",
    pattern: "(ei|ie)",
    mouthCue: "في (EI) افتح الفم ثم أغلقه «آي». في (IE) مدّ الشفتين أفقياً لصوت «إي» طويل.",
    tonguePos: "front",
    lipsShape: "spread",
    arabicTip: "القاعدة الذهبية: انطق الحرف الثاني! (ei) آخره i ← تُنطق «آي» (مثل mein). (ie) آخره e ← تُنطق «إي» طويلة (مثل hier).",
    examples: [
      { de: "mein", ar: "ملكي", pron: "ماين", type: "ei = آي" },
      { de: "eins", ar: "واحد", pron: "آينس", type: "ei = آي" },
      { de: "hier", ar: "هنا", pron: "هير", type: "ie = إي" },
      { de: "Brief", ar: "رسالة", pron: "بريف", type: "ie = إي" }
    ],
    practiceSentence: "Mein Brief liegt hier auf dem Tisch.",
    practiceAr: "رسالتي موضوعة هنا على الطاولة."
  },
  {
    id: "ph_schspst",
    symbol: "SCH SP ST",
    title: "تركيبات الشين (SCH / SP / ST)",
    difficulty: "سهل مع التدريب",
    pattern: "(sch|\\bsp|\\bst)",
    mouthCue: "قدّم الشفتين قليلاً للأمام واجمع الهواء لإخراج صوت «ش» مفخمة قبل الـ P أو الـ T.",
    tonguePos: "mid",
    lipsShape: "rounded",
    arabicTip: "في بداية الكلمة أو المقطع: (sp) تُنطق «شب» و(st) تُنطق «شت». أما (sch) فتُنطق دائماً «ش» أينما وقعت.",
    examples: [
      { de: "Schule", ar: "مدرسة", pron: "شوله", type: "SCH" },
      { de: "sprechen", ar: "يتحدث", pron: "شبريشن", type: "SP" },
      { de: "Stadt", ar: "مدينة", pron: "شتات", type: "ST" },
      { de: "Stuhl", ar: "كرسي", pron: "شتول", type: "ST" }
    ],
    practiceSentence: "In der Schule sprechen wir in der Stadt.",
    practiceAr: "في المدرسة نتحدث داخل المدينة."
  },
  {
    id: "ph_wv",
    symbol: "W V",
    title: "حرفا W و V",
    difficulty: "خطأ شائع",
    pattern: "[wvWV]",
    mouthCue: "لـ (W): المس الأسنان العليا للشفة السفلى مع اهتزاز الصوت (مثل V الإنجليزية). لـ (V): بدون اهتزاز مثل F.",
    tonguePos: "low",
    lipsShape: "bite",
    arabicTip: "حرف (W) يُنطق مثل V الإنجليزية (wohnen = فونن). حرف (V) في الكلمات الألمانية الأصلية يُنطق «ف» مثل F (Vater = فاتر).",
    examples: [
      { de: "Wasser", ar: "ماء", pron: "فاسر (بـ V)", type: "W = V" },
      { de: "wohnen", ar: "يسكن", pron: "فونن (بـ V)", type: "W = V" },
      { de: "Vater", ar: "أب", pron: "فاتر", type: "V = F" },
      { de: "vier", ar: "أربعة", pron: "فير", type: "V = F" }
    ],
    practiceSentence: "Mein Vater wohnt vier Wochen hier.",
    practiceAr: "أبي يسكن هنا منذ أربعة أسابيع."
  },
  {
    id: "ph_ngnk",
    symbol: "NG NK",
    title: "الأصوات الغنّية (NG / NK)",
    difficulty: "متوسط",
    pattern: "(ng|nk)",
    mouthCue: "ارفع مؤخرة اللسان لسد مجرى الهواء قليلاً ودع الصوت يخرج من الأنف.",
    tonguePos: "back",
    lipsShape: "neutral",
    arabicTip: "في (ng) لا تنطق الجيم قوية كما في العربية؛ اجعلها نوناً غنّية خفيفة (مثل Wohnung). وفي (nk) تبقى الـ k واضحة بعد الغنة (مثل trinken).",
    examples: [
      { de: "Wohnung", ar: "شقة", pron: "فونونغ (خفيفة)", type: "NG" },
      { de: "Entschuldigung", ar: "معذرة", pron: "إنتشولديجونغ", type: "NG" },
      { de: "trinken", ar: "يشرب", pron: "ترينكن", type: "NK" },
      { de: "Bank", ar: "بنك", pron: "بانك", type: "NK" }
    ],
    practiceSentence: "Entschuldigung, ich trinke in der Wohnung.",
    practiceAr: "معذرة، أنا أشرب في الشقة."
  }
];

export function detectHardSoundsInWords(words = []) {
  const joined = words.join(" ").toLowerCase();
  const hits = [];
  for (const ph of PHONETICS_GUIDE) {
    try {
      const rx = new RegExp(ph.pattern, "i");
      if (rx.test(joined)) {
        hits.push(ph);
      }
    } catch {
      // ignore invalid regex
    }
  }
  return hits;
}
