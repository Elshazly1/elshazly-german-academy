export const CEFR_LEVELS = [
  { id: "A1.1", title: "الأساسيات والتعارف", deTitle: "Einstieg & Grundlagen", status: "active", units: [1, 2, 3, 4, 5, 6] },
  { id: "A1.2", title: "الحياة اليومية والمجتمع", deTitle: "Alltag & Umfeld", status: "active", units: [7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18] },
  { id: "A2.1", title: "السفر والماضي والمواقف", deTitle: "Reisen & Perfekt", status: "planned", units: [] },
  { id: "A2.2", title: "الخدمات والتواصل اليومي", deTitle: "Service & Kommunikation", status: "planned", units: [] },
  { id: "B1.1", title: "السرد والعمل وإبداء الرأي", deTitle: "Beruf & Meinung", status: "planned", units: [] },
  { id: "B1.2", title: "المواقف الرسمية والنقاش", deTitle: "Diskussion & Alltag+", status: "planned", units: [] },
  { id: "B2.1", title: "الحجج والموضوعات المجتمعية", deTitle: "Argumentation & Medien", status: "planned", units: [] },
  { id: "B2.2", title: "التقارير والعروض الاحترافية", deTitle: "Akademisch & Beruf B2", status: "planned", units: [] }
];

export const UNITS_META = [
      { id: 1, title: "الحروف الألمانية والنطق", deTitle: "Alphabet & Aussprache", ready: true, cefr_level: "A1.1", order: 1, estMinutes: 20, prerequisites: [] },
      { id: 2, title: "التحيات والتعارف", deTitle: "Begrüßung & Kennenlernen", ready: true, cefr_level: "A1.1", order: 2, estMinutes: 20, prerequisites: [1] },
      { id: 3, title: "تقديم النفس والبيانات الشخصية", deTitle: "Sich vorstellen", ready: true, cefr_level: "A1.1", order: 3, estMinutes: 20, prerequisites: [2] },
      { id: 4, title: "الأرقام والعمر والتليفون", deTitle: "Zahlen, Alter & Telefon", ready: true, cefr_level: "A1.1", order: 4, estMinutes: 20, prerequisites: [3] },
      { id: 5, title: "الضمائر و sein و haben", deTitle: "Pronomen, sein & haben", ready: true, cefr_level: "A1.1", order: 5, estMinutes: 20, prerequisites: [4] },
      { id: 6, title: "أدوات التعريف der / die / das", deTitle: "Bestimmte Artikel", ready: true, cefr_level: "A1.1", order: 6, estMinutes: 20, prerequisites: [5] },
      { id: 7, title: "أدوات النكرة ein / eine", deTitle: "Unbestimmte Artikel", ready: true, cefr_level: "A1.2", order: 7, estMinutes: 25, prerequisites: [6] },
      { id: 8, title: "الأسماء والجمع", deTitle: "Nomen & Plural", ready: true, cefr_level: "A1.2", order: 8, estMinutes: 25, prerequisites: [7] },
      { id: 9, title: "العائلة والأصدقاء", deTitle: "Familie & Freunde", ready: true, cefr_level: "A1.2", order: 9, estMinutes: 25, prerequisites: [8] },
      { id: 10, title: "المنزل والأثاث", deTitle: "Wohnung & Möbel", ready: true, cefr_level: "A1.2", order: 10, estMinutes: 25, prerequisites: [9] },
      { id: 11, title: "الطعام والشراب", deTitle: "Essen & Trinken", ready: true, cefr_level: "A1.2", order: 11, estMinutes: 25, prerequisites: [10] },
      { id: 12, title: "الوقت والأيام والمواعيد", deTitle: "Zeit, Tage & Termine", ready: true, cefr_level: "A1.2", order: 12, estMinutes: 25, prerequisites: [11] },
      { id: 13, title: "الروتين اليومي والأفعال", deTitle: "Tagesablauf & Verben", ready: true, cefr_level: "A1.2", order: 13, estMinutes: 25, prerequisites: [12] },
      { id: 14, title: "العمل والمهن", deTitle: "Arbeit & Berufe", ready: true, cefr_level: "A1.2", order: 14, estMinutes: 25, prerequisites: [13] },
      { id: 15, title: "المدينة والاتجاهات والمواصلات", deTitle: "Stadt & Verkehr", ready: true, cefr_level: "A1.2", order: 15, estMinutes: 25, prerequisites: [14] },
      { id: 16, title: "التسوق والأسعار", deTitle: "Einkaufen & Preise", ready: true, cefr_level: "A1.2", order: 16, estMinutes: 25, prerequisites: [15] },
      { id: 17, title: "الهوايات والطقس", deTitle: "Hobbys & Wetter", ready: true, cefr_level: "A1.2", order: 17, estMinutes: 25, prerequisites: [16] },
      { id: 18, title: "الصحة والمراجعة النهائية", deTitle: "Gesundheit & Prüfung", ready: true, cefr_level: "A1.2", order: 18, estMinutes: 25, prerequisites: [17] }
    ];

export const LESSONS_DATA = {
      1: {
        goal: "تعلّم نطق الحروف المميزة في الألمانية (Ä, Ö, Ü, ß) والفرق بين ei و ie.",
        explanation: "تتكون الأبجدية الألمانية من 26 حرفاً أساسياً، بالإضافة إلى 4 حروف مميزة: الحروف المنقوطة (Ä, Ö, Ü) وحرف (ß) الذي يُنطق مثل S المشددة (ss). كما أن التركيبة (ei) تُنطق «آي»، بينما (ie) تُنطق «إي» طويلة.",
        vocab: [
          { id: "u1_1", de: "der Apfel", art: "der", ar: "التفاحة", pron: "دير أبفل", exDe: "Der Apfel ist rot.", exAr: "التفاحة حمراء." },
          { id: "u1_2", de: "die Straße", art: "die", ar: "الشارع", pron: "دي شتراسه", exDe: "Die Straße ist lang.", exAr: "الشارع طويل." },
          { id: "u1_3", de: "das Buch", art: "das", ar: "الكتاب", pron: "داس بوخ", exDe: "Das Buch ist gut.", exAr: "الكتاب جيد." },
          { id: "u1_4", de: "eins / zwei / drei", art: "", ar: "واحد / اثنان / ثلاثة", pron: "آينس / تسفاي / دراي", exDe: "Ich habe drei Bücher.", exAr: "لدي ثلاثة كتب." },
          { id: "u1_5", de: "die Liebe", art: "die", ar: "الحب", pron: "دي ليبه", exDe: "Die Musik ist schön.", exAr: "الموسيقى جميلة." },
          { id: "u1_6", de: "schön", art: "", ar: "جميل", pron: "شون", exDe: "Das Wetter ist schön.", exAr: "الطقس جميل." }
        ],
        blueprint: {
          avatarIntro: "Willkommen! هذه هي الخطوة الأولى في A1.1: ستتقن أهم الأصوات الألمانية التي تختلف عن العربية (Ä, Ö, Ü, ß, ei, ie) من خلال السماع والتكرار.",
          objectives: [
            "التمييز السمعي بين (ei = آي) و(ie = إي طويلة).",
            "نطق الحروف المنقوطة (Ä, Ö, Ü) وحرف (ß) بشكل واضح.",
            "قراءة كلمات بسيطة وتهجئة اسمك بالألمانية."
          ],
          dialogue: [
            { spk: "A", de: "Wie schreibt man Ihren Namen?", ar: "كيف يُكتب اسم حضرتك؟" },
            { spk: "B", de: "S-A-R-A. Sara.", ar: "S-A-R-A. سارة." },
            { spk: "A", de: "Und wie heißt das auf Deutsch?", ar: "وكيف يُقال هذا بالألمانية؟" },
            { spk: "B", de: "Das ist ein Buch.", ar: "هذا كتاب." },
            { spk: "A", de: "Danke! Sehr schön.", ar: "شكراً! جميل جداً." },
            { spk: "B", de: "Bitte schön!", ar: "عفواً بكل سرور!" }
          ],
          grammarFocus: {
            title: "قاعدة ei مقابل ie وحرف ß",
            rule: "التركيبة (ei) تُنطق دائماً «آي» مثل eins وmein. والتركيبة (ie) تُنطق «إي» طويلة مثل liebe وdie. أما (ß) فتُنطق مثل (ss) مشددة مثل Straße.",
            mistake: "خطأ شائع: نطق «ei» مثل «إي» — تذكّر أن الحرف الثاني يحدد الصوت الأساسي تقريباً."
          },
          listeningTask: {
            audioDe: "Die Straße ist lang und schön.",
            prompt: "استمع جيداً: ما الصفة التي تصف الشارع (die Straße) في الجملة؟",
            options: ["klein", "lang und schön", "alt"],
            correct: 1,
            why: "سمعت «lang und schön» (طويل وجميل)."
          },
          speakingTask: {
            targetDe: "Das Buch ist schön. Die Straße ist lang.",
            tipAr: "ارقق الصوت في (ch) في ich، وافخّمه في (ch) في Buch؛ وضمّ شفتيك في (ö) في schön."
          },
          readingTask: {
            textDe: "Der Apfel ist rot. Das Buch ist gut. Ich habe drei Bücher und liebe Deutsch.",
            textAr: "التفاحة حمراء. الكتاب جيد. لدي ثلاثة كتب وأحب الألمانية.",
            question: "كم كتاباً لدى المتحدث؟",
            options: ["كتاب واحد", "كتابان", "ثلاثة كتب"],
            correct: 2,
            why: "في النص: «drei Bücher» أي ثلاثة كتب."
          },
          writingTask: {
            prompt: "اكتب جملة تصف فيها كتاباً أو تفاحة مستخدماً (Der Apfel / Das Buch) وصفة:",
            modelDe: "Der Apfel ist rot. Das Buch ist schön.",
            checks: [
              { label: "أداة تعريف صحيحة (der / das / die)", rx: "\\b(der|das|die)\\b" },
              { label: "الفعل ist", rx: "\\bist\\b" },
              { label: "كلمة من الوحدة (Apfel / Buch / Straße / schön)", rx: "(apfel|buch|straße|strasse|schön|schoen|rot|gut)" }
            ]
          },
          revisionTips: [
            "درّب أذنك في مختبر النطق على Ä / Ö / Ü يومياً لمدة دقيقتين.",
            "قارن بصوتك بين «eins» و«Liebe».",
            "راجع أداة كل اسم بلونها: der أزرق / die أحمر / das أخضر."
          ]
        },
        quiz: [
          { q: "كيف تُنطق التركيبة (ei) في كلمة «eins»؟", options: ["آي (مثل آينس)", "إي طويلة", "أو"], correct: 0, why: "التركيبة ei تُنطق دائماً «آي» مثل eins (آينس)." },
          { q: "ما أداة التعريف الصحيحة لكلمة «Buch»؟", options: ["der", "die", "das"], correct: 2, why: "كلمة Buch محايدة وأداتها das (أخضر)." },
          { q: "كيف يُنطق حرف (ß) في كلمة «Straße»؟", options: ["مثل Z", "مثل S المشددة (ss)", "مثل ش"], correct: 1, why: "حرف ß يُنطق دائماً مثل ss." }
        ]
      },
      2: {
        goal: "استخدام التحيات اليومية المناسبة لأوقات اليوم وتوديع الآخرين بأدب.",
        explanation: "تتغير التحية حسب وقت اليوم: «Guten Morgen» صباحاً، «Guten Tag» نهاراً، «Guten Abend» مساءً. للودّي نستخدم «Hallo» و«Tschüss»، وللرسمي نستخدم «Auf Wiedersehen».",
        vocab: [
          { id: "u2_1", de: "Hallo!", art: "", ar: "مرحباً (غير رسمي)", pron: "هالو", exDe: "Hallo, wie geht es dir?", exAr: "مرحباً، كيف حالك؟" },
          { id: "u2_2", de: "Guten Morgen!", art: "", ar: "صباح الخير", pron: "جوتن مورجن", exDe: "Guten Morgen, Herr Müller!", exAr: "صباح الخير يا سيد مولر!" },
          { id: "u2_3", de: "Guten Tag!", art: "", ar: "نهارك سعيد", pron: "جوتن تاج", exDe: "Guten Tag, Frau Schmidt!", exAr: "نهارك سعيد يا سيدة شميت!" },
          { id: "u2_4", de: "Danke, gut!", art: "", ar: "شكراً، بخير!", pron: "دانكه، جوت", exDe: "Mir geht es gut, danke.", exAr: "أنا بخير، شكراً." },
          { id: "u2_5", de: "Tschüss!", art: "", ar: "مع السلامة (ودّي)", pron: "تشوس", exDe: "Tschüss, bis morgen!", exAr: "مع السلامة، أراك غداً!" },
          { id: "u2_6", de: "Auf Wiedersehen!", art: "", ar: "إلى اللقاء (رسمي)", pron: "أوف فيدرزيهين", exDe: "Auf Wiedersehen!", exAr: "إلى اللقاء!" }
        ],
        blueprint: {
          avatarIntro: "Hallo! في هذه الوحدة النموذجية من A1.1 ستتعلّم كيف تحيّي الناس، وتقدّم اسمك وبلدك، وتفهم حواراً قصيراً بالألمانية خطوة بخطوة.",
          objectives: [
            "التمييز بين التحية الرسمية وغير الرسمية حسب وقت اليوم.",
            "ذكر اسمك وبلدك والسؤال عن اسم وبلد الآخرين.",
            "فهم حوار تعارف قصير وكتابة تعريف من 3 جمل."
          ],
          dialogue: [
            { spk: "A", de: "Hallo! Wie heißt du?", ar: "مرحباً! ما اسمك؟" },
            { spk: "B", de: "Ich heiße Omar. Und du?", ar: "اسمي عمر. وأنت؟" },
            { spk: "A", de: "Ich heiße Anna. Woher kommst du?", ar: "اسمي آنا. من أين أنت؟" },
            { spk: "B", de: "Ich komme aus Ägypten.", ar: "أنا من مصر." },
            { spk: "A", de: "Freut mich!", ar: "تشرفت بمعرفتك!" },
            { spk: "B", de: "Freut mich auch.", ar: "وأنا أيضاً." }
          ],
          grammarFocus: {
            title: "ترتيب الفعل الألماني (المركز الثاني)",
            rule: "في الجملة الخبرية يأتي الفعل المصرّف غالباً في الموقع الثاني: «Ich komme aus Ägypten.» وفي السؤال بأداة استفهام تأتي الأداة أولاً ثم الفعل مباشرةً: «Woher kommst du?».",
            mistake: "خطأ شائع: قول «Ich aus Ägypten komme» — تذكّر أن الفعل لا يذهب لنهاية الجملة البسيطة."
          },
          listeningTask: {
            audioDe: "Guten Morgen! Ich heiße Omar.",
            prompt: "استمع جيداً ثم اختر التحية التي سمعتها:",
            options: ["Hallo", "Guten Morgen", "Auf Wiedersehen"],
            correct: 1,
            why: "سمعت «Guten Morgen!» وتعني صباح الخير."
          },
          speakingTask: {
            targetDe: "Ich heiße Omar. Woher kommst du?",
            tipAr: "انتبه لنطق حرف (ß) مثل ss في كلمة heißt، ونطق (w) مثل (ف) في كلمة Woher."
          },
          readingTask: {
            textDe: "Hallo! Ich heiße Sara und komme aus Jordanien. Ich wohne jetzt in Berlin. Ich lerne Deutsch. Freut mich!",
            textAr: "مرحباً! اسمي سارة وأنا من الأردن. أسكن الآن في برلين. أتعلم الألمانية. تشرفت بمعرفتك!",
            question: "من أين تأتي سارة؟",
            options: ["من ألمانيا", "من الأردن", "من مصر"],
            correct: 1,
            why: "في النص: «Ich komme aus Jordanien» (أنا من الأردن)."
          },
          writingTask: {
            prompt: "اكتب تعريفاً قصيراً بنفسك من 3 جمل بالألمانية (الاسم + البلد + التحية):",
            modelDe: "Hallo! Ich heiße Ahmed. Ich komme aus Ägypten. Freut mich!",
            checks: [
              { label: "تحية أو ترحيب (Hallo / Guten Tag)", rx: "\\b(hallo|guten|hi|moin)\\b" },
              { label: "ذكر الاسم (Ich heiße / Mein Name)", rx: "(heiße|heisse|name)" },
              { label: "ذكر البلد (Ich komme aus)", rx: "\\baus\\b" }
            ]
          },
          revisionTips: [
            "راجع الفرق بين «du» (غير رسمي) و«Sie» (رسمي).",
            "استمع للحوار مرتين بالسرعة البطيئة ثم العادية.",
            "أضف كلمات التحية الجديدة إلى بطاقات المراجعة المتباعدة (SRS)."
          ]
        },
        quiz: [
          { q: "ماذا تقول لصديقك عند المغادرة؟", options: ["Guten Morgen", "Tschüss", "Bitte"], correct: 1, why: "Tschüss للوداع الودّي بين الأصدقاء." },
          { q: "ما التحية المناسبة صباحاً؟", options: ["Guten Abend", "Auf Wiedersehen", "Guten Morgen"], correct: 2, why: "Guten Morgen تعني صباح الخير." },
          { q: "كيف ترد عندما يسألك أحدهم عن حالك؟", options: ["Danke, gut!", "Tschüss!", "Guten Tag!"], correct: 0, why: "Danke, gut! تعني شكراً، بخير." }
        ]
      },
      3: {
        goal: "التعريف باسمك وبلدك ومكان سكنك ولغتك بالألمانية.",
        explanation: "لتقديم نفسك تستخدم الأفعال في المركز الثاني من الجملة: «Ich heiße...» (اسمي)، «Ich komme aus...» (أنا من)، «Ich wohne in...» (أسكن في)، و«Ich spreche Arabisch» (أتحدث العربية).",
        vocab: [
          { id: "u3_1", de: "Ich heiße Ahmed.", art: "", ar: "اسمي أحمد.", pron: "إيش هايسه أحمد", exDe: "Wie heißt du? – Ich heiße Ahmed.", exAr: "ما اسمك؟ – اسمي أحمد." },
          { id: "u3_2", de: "Ich komme aus Ägypten.", art: "", ar: "أنا من مصر.", pron: "إيش كومه أوس إيجيبتن", exDe: "Woher kommen Sie?", exAr: "من أين حضرتك؟" },
          { id: "u3_3", de: "Ich wohne in Riad.", art: "", ar: "أسكن في الرياض.", pron: "إيش فونه إن رياد", exDe: "Wo wohnst du?", exAr: "أين تسكن؟" },
          { id: "u3_4", de: "Ich spreche Arabisch.", art: "", ar: "أتحدث العربية.", pron: "إيش شبريشه أرابيش", exDe: "Ich lerne Deutsch.", exAr: "أنا أتعلم الألمانية." },
          { id: "u3_5", de: "der Name", art: "der", ar: "الاسم", pron: "دير نامه", exDe: "Mein Name ist Sara.", exAr: "اسمي سارة." },
          { id: "u3_6", de: "das Land", art: "das", ar: "البلد", pron: "داس لاند", exDe: "Das Land ist schön.", exAr: "البلد جميل." }
        ],
        blueprint: {
          avatarIntro: "ممتاز! الآن سنبني جملك الكاملة للتعريف بنفسك: الاسم، البلد، مدينة السكن، واللغات التي تتحدثها.",
          objectives: [
            "تكوين 4 جمل صحيحة عن نفسك (heißen, kommen, wohnen, sprechen).",
            "السؤال عن بيانات شخص آخر بصيغة ودّية (du) ورسمية (Sie).",
            "كتابة بطاقة تعريف شخصية متكاملة."
          ],
          dialogue: [
            { spk: "A", de: "Guten Tag! Wie heißen Sie?", ar: "نهارك سعيد! ما اسم حضرتك؟" },
            { spk: "B", de: "Ich heiße Karim. Und Sie?", ar: "اسمي كريم. وحضرتك؟" },
            { spk: "A", de: "Mein Name ist Julia. Woher kommen Sie?", ar: "اسمي يوليا. من أين حضرتك؟" },
            { spk: "B", de: "Ich komme aus Ägypten und wohne in Riad.", ar: "أنا من مصر وأسكن في الرياض." },
            { spk: "A", de: "Welche Sprachen sprechen Sie?", ar: "ما اللغات التي تتحدثها حضرتك؟" },
            { spk: "B", de: "Ich spreche Arabisch und ein bisschen Deutsch.", ar: "أتحدث العربية وقليلاً من الألمانية." }
          ],
          grammarFocus: {
            title: "حرفا الجر aus و in",
            rule: "نستخدم «aus» مع البلد الأصلي: «Ich komme aus Ägypten.» ونستخدم «in» مع مكان السكن الحالي: «Ich wohne in Riad.».",
            mistake: "خطأ شائع: قول «Ich komme in Ägypten» — الصحيح «aus» مع kommen و«in» مع wohnen."
          },
          listeningTask: {
            audioDe: "Ich wohne in Hamburg und spreche Arabisch.",
            prompt: "استمع: أين يسكن المتحدث؟",
            options: ["في برلين", "في هامبورغ", "في ميونخ"],
            correct: 1,
            why: "سمعت «Ich wohne in Hamburg»."
          },
          speakingTask: {
            targetDe: "Ich komme aus Ägypten und wohne in Riad.",
            tipAr: "انتبه لنطق (ch) الخفيفة في ich و(w) مثل الفاء في wohne."
          },
          readingTask: {
            textDe: "Mein Name ist Nora. Ich komme aus Marokko, aber ich wohne in München. Ich spreche Arabisch, Französisch und lerne Deutsch.",
            textAr: "اسمي نورا. أنا من المغرب، لكني أسكن في ميونخ. أتحدث العربية والفرنسية وأتعلم الألمانية.",
            question: "ما المدينة التي تسكن فيها نورا؟",
            options: ["الرباط", "ميونخ", "فرانكفورت"],
            correct: 1,
            why: "في النص: «ich wohne in München»."
          },
          writingTask: {
            prompt: "اكتب 3 جمل تذكر فيها اسمك ومدينة سكنك ولغتك:",
            modelDe: "Ich heiße Omar. Ich wohne in Riad. Ich spreche Arabisch.",
            checks: [
              { label: "الاسم (heiße / Name)", rx: "(heiße|heisse|name)" },
              { label: "السكن (wohne in)", rx: "wohne\\s+in" },
              { label: "اللغة (spreche)", rx: "spreche" }
            ]
          },
          revisionTips: [
            "احفظ الأفعال الأربعة مع حروف جرّها: kommen aus / wohnen in.",
            "فرّق بين السؤال عن البلد (Woher) والمكان (Wo).",
            "كرّر الحوار بصوت عالٍ مع استبدال الاسم والمدينة ببياناتك."
          ]
        },
        quiz: [
          { q: "كيف تقول «أسكن في القاهرة» بالألمانية؟", options: ["Ich komme Kairo", "Ich wohne in Kairo", "Ich heiße Kairo"], correct: 1, why: "الفعل wohnen يعني يسكن، ويأتي معه حرف الجر in." },
          { q: "ما أداة التعريف لكلمة «Name»؟", options: ["der", "die", "das"], correct: 0, why: "der Name اسم مذكر (أزرق)." },
          { q: "ماذا تعني «Woher kommst du?»؟", options: ["ما اسمك؟", "أين تسكن؟", "من أين أنت؟"], correct: 2, why: "Woher تعني من أين (للموطن أو القدوم)." }
        ]
      },
      4: {
        goal: "تعلّم الأرقام من 0 إلى 100، والسؤال عن العمر ورقم الهاتف بالألمانية.",
        explanation: "للسؤال عن العمر نقول «Wie alt bist du?» ونجيب «Ich bin 25 Jahre alt». في الأرقام من 21 إلى 99 نبدأ بالآحاد ثم العشرات مع كلمة und، مثل 24 = vierundzwanzig (أربعة وعشرون).",
        vocab: [
          { id: "u4_1", de: "null / eins / zwei / drei", art: "", ar: "صفر / واحد / اثنان / ثلاثة", pron: "نول / آينس / تسفاي / دراي", exDe: "Meine Nummer ist 0123.", exAr: "رقمي هو 0123." },
          { id: "u4_2", de: "zehn / zwanzig / dreißig", art: "", ar: "عشرة / عشرون / ثلاثون", pron: "تسين / تسفانتسيش / درايسيش", exDe: "Ich bin zwanzig Jahre alt.", exAr: "عمري عشرون عاماً." },
          { id: "u4_3", de: "das Alter", art: "das", ar: "العمر", pron: "داس ألتر", exDe: "Wie alt sind Sie?", exAr: "كم عمر حضرتك؟" },
          { id: "u4_4", de: "die Telefonnummer", art: "die", ar: "رقم الهاتف", pron: "دي تليفون نومر", exDe: "Wie ist Ihre Telefonnummer?", exAr: "ما رقم هاتف حضرتك؟" }
        ],
        blueprint: {
          avatarIntro: "حان وقت الأرقام! ستتعلّم في هذه الوحدة الأرقام اليومية، وكيف تقول عمرك، وتتبادل رقم الهاتف بالألمانية بثقة.",
          objectives: [
            "فهم وكتابة الأرقام الأساسية من 0 إلى 20 وعشرات الأرقام.",
            "ذكر عمرك والسؤال عن عمر الآخرين (Wie alt bist du?).",
            "سماع وتمييز رقم هاتف ألماني."
          ],
          dialogue: [
            { spk: "A", de: "Wie alt bist du, Ali?", ar: "كم عمرك يا علي؟" },
            { spk: "B", de: "Ich bin zwanzig Jahre alt. Und du?", ar: "عمري عشرون عاماً. وأنت؟" },
            { spk: "A", de: "Ich bin achtzehn.", ar: "عمري ثمانية عشر." },
            { spk: "B", de: "Wie ist deine Telefonnummer?", ar: "ما رقم هاتفك؟" },
            { spk: "A", de: "Null eins sieben, zwei drei vier.", ar: "صفر واحد سبعة، اثنان ثلاثة أربعة." },
            { spk: "B", de: "Super, danke!", ar: "رائع، شكراً!" }
          ],
          grammarFocus: {
            title: "ذكر العمر باستخدام الفعل sein",
            rule: "في الألمانية لا نقول «لدي 20 سنة» بل نستخدم فعل الكينونة (sein): «Ich bin 20 Jahre alt.» ومع السؤال: «Wie alt bist du?».",
            mistake: "خطأ شائع: قول «Ich habe 20 Jahre» — الصحيح دائماً استخدام «bin / bist / ist»."
          },
          listeningTask: {
            audioDe: "Ich bin sechzehn Jahre alt.",
            prompt: "استمع جيداً: كم عمر المتحدث؟",
            options: ["14 (vierzehn)", "16 (sechzehn)", "17 (siebzehn)"],
            correct: 1,
            why: "سمعت «sechzehn» أي 16."
          },
          speakingTask: {
            targetDe: "Ich bin zwanzig Jahre alt.",
            tipAr: "حرف (z) في zwanzig يُنطق دائماً مثل (تس) وليس (ز) الإنجليزية."
          },
          readingTask: {
            textDe: "Hallo! Ich bin Lina und bin zwölf Jahre alt. Mein Bruder Omar ist fünfzehn Jahre alt. Unsere Nummer beginnt mit null eins fünf.",
            textAr: "مرحباً! أنا لينا وعمري 12 عاماً. أخي عمر عمره 15 عاماً. رقمنا يبدأ بـ 015.",
            question: "كم عمر عمر (Omar)؟",
            options: ["12", "15", "20"],
            correct: 1,
            why: "في النص: «Mein Bruder Omar ist fünfzehn Jahre alt»."
          },
          writingTask: {
            prompt: "اكتب جملة تذكر فيها عمرك بالألمانية مستخدماً (Ich bin ... Jahre alt):",
            modelDe: "Ich bin zwanzig Jahre alt.",
            checks: [
              { label: "بداية الجملة (Ich bin)", rx: "ich\\s+bin" },
              { label: "رقم أو عدد", rx: "(\\d+|zehn|elf|zwölf|dreizehn|vierzehn|fünfzehn|sechzehn|siebzehn|achtzehn|neunzehn|zwanzig|dreißig)" },
              { label: "كلمة alt أو Jahre", rx: "(jahre|alt)" }
            ]
          },
          revisionTips: [
            "انتبه للفرق في الكتابة والنطق بين sechs وsechzehn (بدون s).",
            "تدرّب على نطق رقم هاتفك باللغة الألمانية رقماً برقماً.",
            "راجع تصريف sein (ich bin / du bist / er ist)."
          ]
        },
        quiz: [
          { q: "كيف نكتب الرقم 21 بالألمانية؟", options: ["zwanzigeins", "einundzwanzig", "einsundzwanzig"], correct: 1, why: "نبدأ بالآحاد (ein) ثم und ثم العشرات (zwanzig)." },
          { q: "ما السؤال الصحيح عن العمر؟", options: ["Wie alt bist du?", "Wo alt bist du?", "Wer alt bist du?"], correct: 0, why: "نستخدم أداة الاستفهام Wie بمعنى كم للعمر." },
          { q: "ما أداة التعريف لكلمة «Telefonnummer»؟", options: ["der", "die", "das"], correct: 1, why: "die Telefonnummer اسم مؤنث (أحمر)." }
        ]
      },
      5: {
        goal: "إتقان الضمائر الشخصية وتصريف أهم فعلين: sein (يكون) و haben (يملك).",
        explanation: "الضمائر الأساسية هي: ich (أنا)، du (أنت)، er/sie/es (هو/هي/محايد)، wir (نحن)، ihr (أنتم)، sie/Sie (هم/حضرتك). الفعل sein يتغير جذرياً (bin, bist, ist, sind, seid)، بينما haben يحذف b في du hast و er hat.",
        vocab: [
          { id: "u5_1", de: "ich bin / du bist", art: "", ar: "أنا أكون / أنت تكون", pron: "إيش بن / دو بست", exDe: "Ich bin Student.", exAr: "أنا طالب." },
          { id: "u5_2", de: "er ist / wir sind", art: "", ar: "هو يكون / نحن نكون", pron: "إير إست / فير زيند", exDe: "Wir sind aus Ägypten.", exAr: "نحن من مصر." },
          { id: "u5_3", de: "ich habe / du hast", art: "", ar: "أنا أملك / أنت تملك", pron: "إيش هابه / دو هاست", exDe: "Hast du Zeit?", exAr: "هل لديك وقت؟" },
          { id: "u5_4", de: "er hat / sie haben", art: "", ar: "هو يملك / هم يملكون", pron: "إير هات / زي هابن", exDe: "Er hat ein Buch.", exAr: "هو لديه كتاب." }
        ],
        blueprint: {
          avatarIntro: "هنا أهم عمودين في قواعد الألمانية: الفعلين «sein» (يكون) و«haben» (يملك). سنتقن تصريفهما مع جميع الضمائر.",
          objectives: [
            "تصريف الفعل sein (bin, bist, ist, sind, seid, sind) بدقة.",
            "تصريف الفعل haben (habe, hast, hat, haben, habt, haben).",
            "بناء جمل خبرية وأسئلة يومية بهما."
          ],
          dialogue: [
            { spk: "A", de: "Hast du Zeit heute?", ar: "هل لديك وقت اليوم؟" },
            { spk: "B", de: "Ja, ich habe heute Zeit!", ar: "نعم، لدي وقت اليوم!" },
            { spk: "A", de: "Wo sind Ahmed und Mona?", ar: "أين أحمد ومنى؟" },
            { spk: "B", de: "Sie sind im Café.", ar: "هم في المقهى." },
            { spk: "A", de: "Super! Bist du müde?", ar: "رائع! هل أنت متعب؟" },
            { spk: "B", de: "Nein, ich bin fit!", ar: "لا، أنا نشيط!" }
          ],
          grammarFocus: {
            title: "تصريف sein و haben",
            rule: "مع (ich): bin / habe. مع (du): bist / hast. مع (er/sie/es): ist / hat. مع (wir/sie/Sie): sind / haben. مع (ihr): seid / habt.",
            mistake: "خطأ شائع: قول «du habst» — الحرف (b) يُحذف مع du فتصبح «du hast» و«er hat»."
          },
          listeningTask: {
            audioDe: "Wir haben ein Buch und ihr seid in Berlin.",
            prompt: "استمع: أي تصريف استُخدم مع الضمير «ihr»؟",
            options: ["sind", "seid", "ist"],
            correct: 1,
            why: "سمعت «ihr seid in Berlin» — مع ihr نستخدم seid."
          },
          speakingTask: {
            targetDe: "Ich habe Zeit. Wir sind heute in Berlin.",
            tipAr: "انطق (h) في habe بوضوح كـ(ها) خفيفة، و(w) في wir مثل الفاء."
          },
          readingTask: {
            textDe: "Ich bin Tarik und habe eine Schwester. Sie heißt Hana und ist Studentin. Wir sind sehr glücklich.",
            textAr: "أنا طارق ولدي أخت. اسمها هناء وهي طالبة. نحن سعداء جداً.",
            question: "ماذا تفعل أخت طارق (هناء)؟",
            options: ["طبيبة", "طالبة", "معلمة"],
            correct: 1,
            why: "في النص: «ist Studentin» (طالبة)."
          },
          writingTask: {
            prompt: "اكتب جملتين: واحدة باستخدام (ich bin) والثانية باستخدام (ich habe):",
            modelDe: "Ich bin glücklich. Ich habe ein Buch.",
            checks: [
              { label: "جملة فيها (bin / bist / ist / sind)", rx: "\\b(bin|bist|ist|sind|seid)\\b" },
              { label: "جملة فيها (habe / hast / hat / haben)", rx: "\\b(habe|hast|hat|haben|habt)\\b" },
              { label: "ضمير فاعل صحيح", rx: "\\b(ich|du|er|sie|es|wir|ihr)\\b" }
            ]
          },
          revisionTips: [
            "اكتب جدول sein و haben غيباً مرة كل يومين لمدة أسبوع.",
            "لاحظ تشابه تصريف wir و sie (جمع) و Sie (رسمي).",
            "استخدم أمثلة حقيقية من يومك مع habe و bin."
          ]
        },
        quiz: [
          { q: "أكمل الجملة: «Du ___ sehr nett.»", options: ["bin", "bist", "ist"], correct: 1, why: "تصريف sein مع الضمير du هو bist." },
          { q: "أكمل الجملة: «Sie (هي) ___ eine Wohnung.»", options: ["habe", "hast", "hat"], correct: 2, why: "مع er / sie (هي) / es نستخدم hat." },
          { q: "أي ضمير نستخدمه للمخاطبة الرسمية (حضرتك)؟", options: ["du", "ihr", "Sie"], correct: 2, why: "الضمير Sie (بحرف كبير) يُستخدم للاحترام." }
        ]
      },
      6: {
        goal: "التمييز بين أدوات التعريف الثلاث (der / die / das) وحفظها بالألوان.",
        explanation: "في الألمانية ثلاثة أجناس نحوية للأسماء: المذكر يأخذ der (أزرق)، والمؤنث يأخذ die (أحمر)، والمحايد يأخذ das (أخضر). احفظ كل اسم جديد مع أداته دائماً.",
        vocab: [
          { id: "u6_1", de: "der Tisch", art: "der", ar: "الطاولة", pron: "دير تيش", exDe: "Der Tisch ist groß.", exAr: "الطاولة كبيرة." },
          { id: "u6_2", de: "die Lampe", art: "die", ar: "المصباح", pron: "دي لامبه", exDe: "Die Lampe ist modern.", exAr: "المصباح حديث." },
          { id: "u6_3", de: "das Fenster", art: "das", ar: "النافذة", pron: "داس فنستر", exDe: "Das Fenster ist offen.", exAr: "النافذة مفتوحة." },
          { id: "u6_4", de: "der Schlüssel", art: "der", ar: "المفتاح", pron: "دير شلوسل", exDe: "Wo ist der Schlüssel?", exAr: "أين المفتاح؟" }
        ],
        blueprint: {
          avatarIntro: "مبروك وصلت إلى آخر وحدة في A1.1! سنتقن معاً أهم سر في اللغة الألمانية: أدوات التعريف الملوّنة DER (أزرق)، DIE (أحمر)، DAS (أخضر).",
          objectives: [
            "التمييز البصري والسمعي بين der و die و das.",
            "حفظ أهم الأسماء اليومية مقترنةً بأداتها ولونها دائماً.",
            "تكوين جمل تصف أشياء حولك بالألوان."
          ],
          dialogue: [
            { spk: "A", de: "Was ist das?", ar: "ما هذا؟" },
            { spk: "B", de: "Das ist der Tisch.", ar: "هذه هي الطاولة." },
            { spk: "A", de: "Und wo ist die Lampe?", ar: "وأين المصباح؟" },
            { spk: "B", de: "Die Lampe ist auf dem Tisch.", ar: "المصباح على الطاولة." },
            { spk: "A", de: "Ist das Buch neu?", ar: "هل الكتاب جديد؟" },
            { spk: "B", de: "Ja, das Buch ist sehr neu!", ar: "نعم، الكتاب جديد جداً!" }
          ],
          grammarFocus: {
            title: "نظام الألوان الثابت لأدوات التعريف",
            rule: "في كل الأكاديمية: المذكر (DER) بالأزرق، المؤنث والجمع (DIE) بالأحمر، والمحايد (DAS) بالأخضر. احفظ دائماً الكلمة + الأداة كوحدة واحدة.",
            mistake: "خطأ شائع: ترجمة جنس الكلمة من العربية — كلمة «الشمس» مؤنثة بالألمانية (die Sonne) و«القمر» مذكر (der Mond) لكن «الكتاب» محايد (das Buch)."
          },
          listeningTask: {
            audioDe: "Der Apfel ist rot und das Brot ist frisch.",
            prompt: "استمع: ما أداة التعريف التي سمعتها قبل كلمة «Brot»؟",
            options: ["der", "die", "das"],
            correct: 2,
            why: "سمعت «das Brot» — خبز محايد (أخضر)."
          },
          speakingTask: {
            targetDe: "Der Tisch ist braun. Die Milch ist weiß. Das Wasser ist kalt.",
            tipAr: "لاحظ نطق (sch) في Tisch مثل (ش)، و(w) في weiß مثل (ف)."
          },
          readingTask: {
            textDe: "In der Küche gibt es viele Sachen: Der Kaffee ist heiß, die Milch ist kalt und das Brot ist frisch. Der Apfel ist sehr lecker.",
            textAr: "في المطبخ أشياء كثيرة: القهوة ساخنة، الحليب بارد، والخبز طازج. التفاحة لذيذة جداً.",
            question: "كيف هي القهوة (der Kaffee)؟",
            options: ["باردة (kalt)", "ساخنة (heiß)", "كبيرة (groß)"],
            correct: 1,
            why: "في النص: «Der Kaffee ist heiß» (ساخنة)."
          },
          writingTask: {
            prompt: "اكتب 3 عبارات قصيرة تتضمن الأدوات الثلاث (der, die, das):",
            modelDe: "Der Apfel ist rot. Die Milch ist kalt. Das Haus ist groß.",
            checks: [
              { label: "استخدام أداة المذكر der", rx: "\\bder\\b" },
              { label: "استخدام أداة المؤنث die", rx: "\\bdie\\b" },
              { label: "استخدام أداة المحايد das", rx: "\\bdas\\b" }
            ]
          },
          revisionTips: [
            "راجع الصور الـ 12 ثلاثية الأبعاد في القاموس مع ألوان إطاراتها.",
            "استخدم تمرين تحديد الأداة في التحدي اليومي لتقوية الذاكرة البصرية.",
            "عند حفظ أي اسم جديد، لا تحفظه أبداً بدون در/دي/داس."
          ]
        },
        quiz: [
          { q: "ما أداة التعريف لكلمة «Fenster» (النافذة)؟", options: ["der", "die", "das"], correct: 2, why: "das Fenster اسم محايد (أخضر)." },
          { q: "ما اللون المعتمد في الأكاديمية لأسماء «die» المؤنثة؟", options: ["الأزرق", "الأحمر", "الأخضر"], correct: 1, why: "DIE = أحمر، DER = أزرق، DAS = أخضر." },
          { q: "اختر الاسم المذكر (der):", options: ["Lampe", "Schlüssel", "Fenster"], correct: 1, why: "der Schlüssel اسم مذكر." }
        ]
      },
      7: {
        goal: "استخدام أدوات النكرة (ein / eine) عند الحديث عن شيء لأول مرة.",
        explanation: "عندما نذكر اسماً غير محدد لأول مرة نستخدم أداة النكرة: الأسماء المذكرة (der) والمحايدة (das) تأخذ ein، أما الأسماء المؤنثة (die) فتأخذ eine. ولا توجد أداة نكرة للجمع.",
        vocab: [
          { id: "u7_1", de: "ein Stuhl", art: "der", ar: "كرسي (نكرة لـ der Stuhl)", pron: "آين شتول", exDe: "Hier ist ein Stuhl.", exAr: "هنا يوجد كرسي." },
          { id: "u7_2", de: "eine Tasche", art: "die", ar: "حقيبة (نكرة لـ die Tasche)", pron: "آينه تاشه", exDe: "Das ist eine Tasche.", exAr: "هذه حقيبة." },
          { id: "u7_3", de: "ein Handy", art: "das", ar: "هاتف محمول (نكرة لـ das Handy)", pron: "آين هاندي", exDe: "Ich brauche ein Handy.", exAr: "أحتاج هاتفاً محمولاً." },
          { id: "u7_4", de: "kein Problem", art: "", ar: "لا توجد مشكلة", pron: "كاين بروبليم", exDe: "Kein Problem, gerne!", exAr: "لا مشكلة، بكل سرور!" }
        ],
        quiz: [
          { q: "ما أداة النكرة لكلمة «Tasche» (أداتها die)؟", options: ["ein", "eine", "einen"], correct: 1, why: "الاسم المؤنث (die) يأخذ eine في حالة الرفع." },
          { q: "أكمل: «Das ist ___ Handy.» (das Handy)", options: ["ein", "eine", "die"], correct: 0, why: "الاسم المحايد (das) يأخذ ein." },
          { q: "هل للجمع أداة نكرة في الألمانية؟", options: ["نعم، ein", "نعم، eine", "لا توجد أداة نكرة للجمع"], correct: 2, why: "الجمع في النكرة يُكتب بدون أداة، مثل: Das sind Bücher." }
        ]
      },
      8: {
        goal: "فهم قواعد تكوين الجمع في الألمانية وأهمية أداة الجمع die.",
        explanation: "كل الأسماء في صيغة الجمع تأخذ أداة التعريف die (بغض النظر عن جنسها في المفرد). وتختلف نهايات الجمع من كلمة لأخرى (-e, -er, -en, -s أو بدون تغيير)، لذلك نحفظ المفرد مع الجمع معاً.",
        vocab: [
          { id: "u8_1", de: "die Tische", art: "die", ar: "الطاولات (جمع der Tisch)", pron: "دي تيشه", exDe: "Die Tische sind neu.", exAr: "الطاولات جديدة." },
          { id: "u8_2", de: "die Bücher", art: "die", ar: "الكتب (جمع das Buch)", pron: "دي بوشر", exDe: "Ich lese viele Bücher.", exAr: "أقرأ كتباً كثيرة." },
          { id: "u8_3", de: "die Frauen", art: "die", ar: "النساء (جمع die Frau)", pron: "دي فراون", exDe: "Die Frauen sprechen Deutsch.", exAr: "النساء يتحدثن الألمانية." },
          { id: "u8_4", de: "die Autos", art: "die", ar: "السيارات (جمع das Auto)", pron: "دي أوتوس", exDe: "Viele Autos fahren hier.", exAr: "سيارات كثيرة تسير هنا." }
        ],
        quiz: [
          { q: "ما أداة التعريف لجميع الأسماء في صيغة الجمع؟", options: ["der", "die", "das"], correct: 1, why: "كل اسم في الجمع يأخذ die دائماً." },
          { q: "ما جمع كلمة «das Buch»؟", options: ["die Buche", "die Bücher", "die Buchs"], correct: 1, why: "جمع das Buch هو die Bücher." },
          { q: "ما جمع كلمة «das Auto»؟", options: ["die Autos", "die Auten", "die Auter"], correct: 0, why: "الكلمات المنتهية بحرف علة مثل Auto غالباً تُجمع بإضافة -s." }
        ]
      },
      9: {
        goal: "الحديث عن أفراد العائلة والأصدقاء باستخدام أدوات الملكية (mein / meine).",
        explanation: "للتعبير عن الملكية (لي / خاصتي) نستخدم mein مع المذكر والمحايد (mein Vater, mein Kind) و meine مع المؤنث والجمع (meine Mutter, meine Freunde).",
        vocab: [
          { id: "u9_1", de: "mein Vater", art: "der", ar: "أبي", pron: "ماين فاتر", exDe: "Mein Vater heißt Hassan.", exAr: "أبي اسمه حسن." },
          { id: "u9_2", de: "meine Mutter", art: "die", ar: "أمي", pron: "ماينه مُتر", exDe: "Meine Mutter ist Ärztin.", exAr: "أمي طبيبة." },
          { id: "u9_3", de: "der Bruder / die Schwester", art: "der", ar: "الأخ / الأخت", pron: "برودر / شفيستر", exDe: "Ich habe eine Schwester.", exAr: "لدي أخت واحدة." },
          { id: "u9_4", de: "die Freunde", art: "die", ar: "الأصدقاء", pron: "دي فروينده", exDe: "Meine Freunde wohnen in Kairo.", exAr: "أصدقائي يسكنون في القاهرة." }
        ],
        quiz: [
          { q: "كيف تقول «أمي» بالألمانية؟ (die Mutter)", options: ["mein Mutter", "meine Mutter", "meinen Mutter"], correct: 1, why: "مع الأسماء المؤنثة (die) نستخدم meine." },
          { q: "أكمل: «___ Bruder lernt Deutsch.» (der Bruder)", options: ["Mein", "Meine", "Meiner"], correct: 0, why: "مع المذكر في حالة الفاعل نستخدم Mein." },
          { q: "ماذا تعني «die Freunde»؟", options: ["الأقارب", "الأصدقاء", "الجيران"], correct: 1, why: "der Freund (الصديق) وجمعها die Freunde (الأصدقاء)." }
        ]
      },
      10: {
        goal: "وصف المنزل والغرف وقطع الأثاث الأساسية باستخدام الصفات.",
        explanation: "لوصف السكن نقول «Meine Wohnung hat drei Zimmer» (شقتي بها ثلاث غرف). والصفة تأتي بعد الفعل sein مثل: Das Zimmer ist groß (الغرفة كبيرة) أو klein (صغيرة) أو hell (مضيئة).",
        vocab: [
          { id: "u10_1", de: "die Wohnung", art: "die", ar: "الشقة", pron: "دي فونونج", exDe: "Die Wohnung ist schön.", exAr: "الشقة جميلة." },
          { id: "u10_2", de: "das Zimmer", art: "das", ar: "الغرفة", pron: "داس تسيمر", exDe: "Das Zimmer ist hell.", exAr: "الغرفة مضيئة." },
          { id: "u10_3", de: "das Bett", art: "das", ar: "السرير", pron: "داس بت", exDe: "Das Bett ist bequem.", exAr: "السرير مريح." },
          { id: "u10_4", de: "die Küche", art: "die", ar: "المطبخ", pron: "دي كوشه", exDe: "Wir kochen in der Küche.", exAr: "نحن نطبخ في المطبخ." }
        ],
        quiz: [
          { q: "ما أداة التعريف لكلمة «Zimmer»؟", options: ["der", "die", "das"], correct: 2, why: "das Zimmer اسم محايد (أخضر)." },
          { q: "ماذا تعني «Die Wohnung ist hell»؟", options: ["الشقة صغيرة", "الشقة مضيئة", "الشقة قديمة"], correct: 1, why: "كلمة hell تعني مضيء أو مشرق." },
          { q: "أين نطبخ عادة؟", options: ["in der Küche", "im Bett", "auf dem Stuhl"], correct: 0, why: "die Küche تعني المطبخ." }
        ]
      },
      11: {
        goal: "التحدث عن الطعام والشراب المفضل والطلب في المطعم.",
        explanation: "الفعل «essen» (يأكل) يتغير حرفه الصوتي مع du و er إلى isst (du isst, er isst). أما الفعل «trinken» (يشرب) فمنتظم. وللطلب بأدب نستخدم «Ich möchte...» (أودّ).",
        vocab: [
          { id: "u11_1", de: "das Brot", art: "das", ar: "الخبز", pron: "داس بروت", exDe: "Ich esse gern Brot.", exAr: "أحب أكل الخبز." },
          { id: "u11_2", de: "das Wasser", art: "das", ar: "الماء", pron: "داس فاسر", exDe: "Ein Wasser, bitte!", exAr: "ماءً من فضلك!" },
          { id: "u11_3", de: "der Kaffee", art: "der", ar: "القهوة", pron: "دير كافيه", exDe: "Ich trinke Kaffee ohne Zucker.", exAr: "أشرب القهوة بدون سكر." },
          { id: "u11_4", de: "der Käse", art: "der", ar: "الجبن", pron: "دير كيزه", exDe: "Magst du Käse?", exAr: "هل تحب الجبن؟" }
        ],
        quiz: [
          { q: "ما التصريف الصحيح للفعل essen مع الضمير er؟", options: ["er esst", "er isst", "er essen"], correct: 1, why: "الفعل essen يتحول من e إلى i مع du و er: er isst." },
          { q: "ما أداة التعريف لكلمة «Kaffee»؟", options: ["der", "die", "das"], correct: 0, why: "der Kaffee اسم مذكر (أزرق)." },
          { q: "كيف تطلب ماءً بأدب؟", options: ["Ich möchte ein Wasser, bitte.", "Ich bin ein Wasser.", "Wasser hat mich."], correct: 0, why: "نستخدم Ich möchte... bitte للطلب المهذب." }
        ]
      },
      12: {
        goal: "السؤال عن الوقت والأيام وتحديد المواعيد باستخدام um و am.",
        explanation: "للسؤال عن الساعة نقول «Wie spät ist es?». نستخدم حرف الجر «um» قبل الساعات (um 8 Uhr)، وحرف الجر «am» قبل أيام الأسبوع وأوقات اليوم (am Montag، am Morgen).",
        vocab: [
          { id: "u12_1", de: "die Uhr", art: "die", ar: "الساعة", pron: "دي أور", exDe: "Es ist neun Uhr.", exAr: "الساعة التاسعة." },
          { id: "u12_2", de: "der Montag", art: "der", ar: "الاثنين", pron: "دير مونتاج", exDe: "Am Montag arbeite ich.", exAr: "يوم الاثنين أعمل." },
          { id: "u12_3", de: "der Termin", art: "der", ar: "الموعد", pron: "دير تيرمين", exDe: "Ich habe einen Termin um 10 Uhr.", exAr: "لدي موعد الساعة العاشرة." },
          { id: "u12_4", de: "heute / morgen", art: "", ar: "اليوم / غداً", pron: "هويته / مورجن", exDe: "Bis morgen!", exAr: "أراك غداً!" }
        ],
        quiz: [
          { q: "أي حرف جر نستخدمه قبل الساعة (___ 9 Uhr)؟", options: ["am", "um", "im"], correct: 1, why: "مع الساعات نستخدم um دائماً." },
          { q: "أي حرف جر نستخدمه مع أيام الأسبوع (___ Montag)؟", options: ["am", "um", "nach"], correct: 0, why: "أيام الأسبوع تأخذ حرف الجر am." },
          { q: "ماذا تعني «Wie spät ist es?»؟", options: ["متى الموعد؟", "كم الساعة؟", "ما اليوم؟"], correct: 1, why: "Wie spät ist es? هو السؤال القياسي عن الوقت." }
        ]
      },
      13: {
        goal: "وصف الروتين اليومي واستخدام الأفعال المنفصلة (Trennbare Verben).",
        explanation: "في الأفعال المنفصلة مثل «aufstehen» (يستيقظ) و«einkaufen» (يتسوق)، ينفصل المقطع الأول ويذهب إلى نهاية الجملة: Ich stehe um 7 Uhr auf (أستيقظ الساعة 7).",
        vocab: [
          { id: "u13_1", de: "aufstehen", art: "", ar: "يستيقظ (فعل منفصل)", pron: "أوف شتيهن", exDe: "Ich stehe früh auf.", exAr: "أستيقظ مبكراً." },
          { id: "u13_2", de: "frühstücken", art: "", ar: "يتناول الإفطار", pron: "فروشتوكن", exDe: "Wir frühstücken zusammen.", exAr: "نتناول الإفطار معاً." },
          { id: "u13_3", de: "arbeiten", art: "", ar: "يعمل", pron: "أربايتن", exDe: "Ich arbeite bis 16 Uhr.", exAr: "أعمل حتى الساعة الرابعة عصراً." },
          { id: "u13_4", de: "schlafen", art: "", ar: "ينام", pron: "شلافن", exDe: "Er schläft um 23 Uhr.", exAr: "هو ينام الساعة 11 مساءً." }
        ],
        quiz: [
          { q: "اختر الجملة الصحيحة للفعل المنفصل «aufstehen»:", options: ["Ich aufstehe um 7 Uhr.", "Ich stehe um 7 Uhr auf.", "Ich stehen auf um 7 Uhr."], correct: 1, why: "في الفعل المنفصل يذهب المقطع auf إلى نهاية الجملة." },
          { q: "ماذا تعني «frühstücken»؟", options: ["يتسوق", "يتناول الإفطار", "ينام"], correct: 1, why: "frühstücken تعني يتناول طعام الإفطار." },
          { q: "ما معنى «bis 16 Uhr»؟", options: ["من الساعة 16", "حتى الساعة 16", "بعد الساعة 16"], correct: 1, why: "bis تعني إلى / حتى." }
        ]
      },
      14: {
        goal: "الحديث عن العمل والمهن بصيغتي المذكر والمؤنث.",
        explanation: "للسؤال عن المهنة نقول «Was sind Sie von Beruf?». ولتحويل أغلب المهن من المذكر إلى المؤنث نضيف (-in) في النهاية: der Lehrer (المعلم) ← die Lehrerin (المعلمة).",
        vocab: [
          { id: "u14_1", de: "der Arzt / die Ärztin", art: "der", ar: "الطبيب / الطبيبة", pron: "آرتست / إرتستين", exDe: "Meine Schwester ist Ärztin.", exAr: "أختي طبيبة." },
          { id: "u14_2", de: "der Lehrer / die Lehrerin", art: "der", ar: "المعلم / المعلمة", pron: "ليرر / ليررين", exDe: "Der Lehrer erklärt gut.", exAr: "المعلم يشرح جيداً." },
          { id: "u14_3", de: "der Ingenieur", art: "der", ar: "المهندس", pron: "إنجنيور", exDe: "Ich arbeite als Ingenieur.", exAr: "أعمل كمهندس." },
          { id: "u14_4", de: "das Büro", art: "das", ar: "المكتب", pron: "داس بورو", exDe: "Sie arbeitet im Büro.", exAr: "هي تعمل في المكتب." }
        ],
        quiz: [
          { q: "كيف نحول «der Lehrer» (المعلم) إلى المؤنث؟", options: ["die Lehrer", "die Lehrerin", "das Lehrerin"], correct: 1, why: "نضيف اللاحقة -in ونستخدم أداة المؤنث die." },
          { q: "ماذا تعني «Was sind Sie von Beruf?»؟", options: ["أين تسكن؟", "ما هي مهنتك؟", "كم عمرك؟"], correct: 1, why: "von Beruf تعني من حيث المهنة." },
          { q: "ما أداة التعريف لكلمة «Büro»؟", options: ["der", "die", "das"], correct: 2, why: "das Büro اسم محايد (أخضر)." }
        ]
      },
      15: {
        goal: "السؤال عن الاتجاهات في المدينة واستخدام وسائل المواصلات.",
        explanation: "للسؤال عن مكان نقول «Entschuldigung, wo ist...?». وللتنقل بوسائل المواصلات نستخدم حرف الجر «mit + Dativ»: mit dem Bus (بالحافلة)، mit dem Zug (بالقطار).",
        vocab: [
          { id: "u15_1", de: "der Bahnhof", art: "der", ar: "محطة القطار", pron: "بانهوف", exDe: "Wo ist der Bahnhof?", exAr: "أين محطة القطار؟" },
          { id: "u15_2", de: "der Bus", art: "der", ar: "الحافلة", pron: "بوس", exDe: "Ich fahre mit dem Bus.", exAr: "أذهب بالحافلة." },
          { id: "u15_3", de: "links / rechts / geradeaus", art: "", ar: "يساراً / يميناً / للأمام مباشرة", pron: "لينكس / رشتس / جراده أوس", exDe: "Gehen Sie geradeaus und dann links.", exAr: "امشِ للأمام مباشرة ثم يساراً." },
          { id: "u15_4", de: "die U-Bahn", art: "die", ar: "مترو الأنفاق", pron: "أو-بان", exDe: "Die U-Bahn ist schnell.", exAr: "المترو سريع." }
        ],
        quiz: [
          { q: "كيف تقول «أذهب بالقطار» بالألمانية؟", options: ["mit der Zug", "mit dem Zug", "in dem Zug"], correct: 1, why: "حرف الجر mit يتبعه Dativ، فتتحول der إلى dem." },
          { q: "ماذا تعني كلمة «geradeaus»؟", options: ["يساراً", "يميناً", "للأمام مباشرة"], correct: 2, why: "geradeaus تعني سيراً للأمام مباشرة." },
          { q: "ما أداة التعريف لكلمة «U-Bahn»؟", options: ["der", "die", "das"], correct: 1, why: "die U-Bahn اسم مؤنث (أحمر)." }
        ]
      },
      16: {
        goal: "التسوق والسؤال عن الأسعار ودفع الحساب بالألمانية.",
        explanation: "للسؤال عن السعر نقول «Wie viel kostet das?» (كم يكلف هذا؟) للمفرد، أو «Wie viel kosten die Äpfel?» للجمع. ونستخدم الفعل «kaufen» (يشتري) و«bezahlen» (يدفع).",
        vocab: [
          { id: "u16_1", de: "der Preis", art: "der", ar: "السعر", pron: "برايس", exDe: "Der Preis ist gut.", exAr: "السعر جيد." },
          { id: "u16_2", de: "der Supermarkt", art: "der", ar: "السوبرماركت", pron: "زوبرماركت", exDe: "Ich gehe in den Supermarkt.", exAr: "أذهب إلى السوبرماركت." },
          { id: "u16_3", de: "kosten", art: "", ar: "يكلف (السعر)", pron: "كوستن", exDe: "Wie viel kostet das Buch?", exAr: "كم ثمن الكتاب؟" },
          { id: "u16_4", de: "billig / teuer", art: "", ar: "رخيص / غالي", pron: "بيليش / توير", exDe: "Das Handy ist teuer.", exAr: "الهاتف غالي الثمن." }
        ],
        quiz: [
          { q: "كيف تسأل عن سعر شيء مفرد؟", options: ["Wie viel kostet das?", "Wie alt ist das?", "Wo kostet das?"], correct: 0, why: "Wie viel kostet das? تعني كم ثمن هذا؟" },
          { q: "ما عكس كلمة «billig» (رخيص)؟", options: ["groß", "teuer", "neu"], correct: 1, why: "teuer تعني غالي الثمن." },
          { q: "ما أداة التعريف لكلمة «Preis»؟", options: ["der", "die", "das"], correct: 0, why: "der Preis اسم مذكر (أزرق)." }
        ]
      },
      17: {
        goal: "التحدث عن الهوايات وأوقات الفراغ ووصف حالة الطقس.",
        explanation: "للتعبير عن الاستمتاع بهواية نضيف كلمة «gern» بعد الفعل: «Ich lese gern» (أحب القراءة) أو «Ich spiele gern Fußball». ولوصف الطقس نستخدم «Es ist sonnig / kalt / warm» أو «Es regnet» (تمطر).",
        vocab: [
          { id: "u17_1", de: "das Hobby", art: "das", ar: "الهواية", pron: "هوبي", exDe: "Mein Hobby ist Schwimmen.", exAr: "هوايتي هي السباحة." },
          { id: "u17_2", de: "das Wetter", art: "das", ar: "الطقس", pron: "فيتر", exDe: "Wie ist das Wetter heute?", exAr: "كيف حال الطقس اليوم؟" },
          { id: "u17_3", de: "die Sonne", art: "die", ar: "الشمس", pron: "زونه", exDe: "Die Sonne scheint.", exAr: "الشمس مشرقة." },
          { id: "u17_4", de: "Es regnet.", art: "", ar: "إنها تمطر.", pron: "إس ريجنت", exDe: "Heute regnet es leider.", exAr: "للأسف الجو ممطر اليوم." }
        ],
        quiz: [
          { q: "ما الكلمة التي نضيفها للفعل لنعبّر عن حب الهواية (مثل: أحب السباحة)؟", options: ["nicht", "gern", "sehr"], correct: 1, why: "كلمة gern بعد الفعل تعني بسرور / أحب فعل ذلك." },
          { q: "ماذا تعني جملة «Es regnet»؟", options: ["الجو حار", "إنها تمطر", "الشمس مشرقة"], correct: 1, why: "الفعل regnen يعني تمطر." },
          { q: "ما أداة التعريف لكلمة «Wetter»؟", options: ["der", "die", "das"], correct: 2, why: "das Wetter اسم محايد (أخضر)." }
        ]
      },
      18: {
        goal: "التعبير عن الحالة الصحية عند الطبيب والمراجعة النهائية لمستوى A1.",
        explanation: "عند الشعور بألم نستخدم «tut weh»: «Mein Kopf tut weh» (رأسي يؤلمني)، أو «Ich habe Fieber» (لدي حمى). كما نستخدم «Gute Besserung!» لتمني الشفاء العاجل، وبذلك تكون أتممت أهم مهارات A1!",
        vocab: [
          { id: "u18_1", de: "der Kopf", art: "der", ar: "الرأس", pron: "كوبف", exDe: "Mein Kopf tut weh.", exAr: "رأسي يؤلمني." },
          { id: "u18_2", de: "das Fieber", art: "das", ar: "الحمى / الحرارة", pron: "فيبر", exDe: "Das Kind hat Fieber.", exAr: "الطفل لديه حرارة." },
          { id: "u18_3", de: "die Apotheke", art: "die", ar: "الصيدلية", pron: "أبوتيكه", exDe: "Ich gehe zur Apotheke.", exAr: "أذهب إلى الصيدلية." },
          { id: "u18_4", de: "Gute Besserung!", art: "", ar: "بالشفاء العاجل!", pron: "جوته بيسرونج", exDe: "Bist du krank? Gute Besserung!", exAr: "هل أنت مريض؟ بالشفاء العاجل!" }
        ],
        quiz: [
          { q: "كيف تقول «رأسي يؤلمني» بالألمانية؟", options: ["Mein Kopf tut weh.", "Mein Kopf ist kalt.", "Mein Kopf hat Zeit."], correct: 0, why: "تعبير tut weh يُستخدم للألم." },
          { q: "ماذا تقول لشخص مريض لتتمنى له الشفاء؟", options: ["Guten Appetit!", "Gute Besserung!", "Auf Wiedersehen!"], correct: 1, why: "Gute Besserung! تعني بالشفاء العاجل." },
          { q: "ما أداة التعريف لكلمة «Apotheke»؟", options: ["der", "die", "das"], correct: 1, why: "die Apotheke اسم مؤنث (أحمر)." }
        ]
      }
    };

export const SOUNDBOARD_ITEMS = [
      { sym: "Ä", sample: "Äpfel", tip: "تُنطق مثل الفتحة الممدودة أو E مفتوحة (مثال: Äpfel)." },
      { sym: "Ö", sample: "schön", tip: "ضم شفتيك كأنك تقول O ثم انطق E (مثال: schön)." },
      { sym: "Ü", sample: "Tschüss", tip: "ضم شفتيك كأنك تصفر وانطق I (مثال: Tschüss)." },
      { sym: "ß", sample: "Straße", tip: "يُنطق دائماً مثل حرف S المشددة ss (مثال: Straße)." },
      { sym: "EI", sample: "eins", tip: "تُنطق دائماً «آي» (مثال: eins = آينس)." },
      { sym: "IE", sample: "Liebe", tip: "تُنطق دائماً «إي» طويلة (مثال: Liebe = ليبه)." },
      { sym: "SCH", sample: "Schule", tip: "تُنطق مثل حرف «ش» في العربية (مثال: Schule)." },
      { sym: "CH", sample: "Buch", tip: "تُنطق «خ» بعد a, o, u, au وتُنطق خفيفة بعد i, e (مثال: Buch)." }
    ];
