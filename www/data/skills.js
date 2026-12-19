export const SKILLS_META = {
  "horen": {
    "name": "الاستماع",
    "deName": "Hören",
    "icon": "🎧"
  },
  "sprechen": {
    "name": "التحدث",
    "deName": "Sprechen",
    "icon": "🎙️"
  },
  "lesen": {
    "name": "القراءة",
    "deName": "Lesen",
    "icon": "📖"
  },
  "schreiben": {
    "name": "الكتابة",
    "deName": "Schreiben",
    "icon": "✍️"
  }
};

export const HOREN_EXERCISES = [
  {
    "id": "h1",
    "type": "فهم كلمة ونطق",
    "audioText": "Guten Morgen! Ich heiße Omar und ich habe ein Buch.",
    "arTrans": "صباح الخير! اسمي عمر ولديّ كتاب.",
    "question": "ما الشيء الذي يذكره المتحدث أنه يملكه؟",
    "options": [
      "تفاحة (Apfel)",
      "كتاب (Buch)",
      "شارع (Straße)"
    ],
    "correct": 1,
    "why": "قال المتحدث: «ich habe ein Buch» أي لديّ كتاب."
  },
  {
    "id": "h2",
    "type": "تحديد التحية المناسبة",
    "audioText": "Hallo Sara! Wie geht es dir? – Danke, gut! Tschüss!",
    "arTrans": "مرحباً سارة! كيف حالك؟ – شكراً، بخير! مع السلامة!",
    "question": "كيف كانت حالة سارة عندما سألها؟",
    "options": [
      "بخير (gut)",
      "متعبة (müde)",
      "حزينة (traurig)"
    ],
    "correct": 0,
    "why": "أجابت بوضوح: «Danke, gut!»."
  },
  {
    "id": "h3",
    "type": "البيانات الشخصية",
    "audioText": "Ich komme aus Saudi-Arabien und wohne in Riad. Ich lerne Deutsch.",
    "arTrans": "أنا من السعودية وأسكن في الرياض. أنا أتعلم الألمانية.",
    "question": "أين يسكن المتحدث؟",
    "options": [
      "في برلين (Berlin)",
      "في الرياض (Riad)",
      "في القاهرة (Kairo)"
    ],
    "correct": 1,
    "why": "الجملة المسموعة هي: «und wohne in Riad»."
  },
  {
    "id": "h4",
    "type": "الأرقام والأسعار",
    "audioText": "Entschuldigung, was kostet der Kaffee mit Milch? – Drei Euro fünfzig, bitte.",
    "arTrans": "عفواً، بكم القهوة بالحليب؟ – ثلاثة يورو وخمسون سنتاً من فضلك.",
    "question": "كم سعر القهوة بالحليب؟",
    "options": [
      "2,50 يورو",
      "3,50 يورو",
      "4,50 يورو"
    ],
    "correct": 1,
    "why": "قال البائع: «Drei Euro fünfzig» أي 3.50 يورو."
  },
  {
    "id": "h5",
    "type": "إعلان محطة القطار",
    "audioText": "Achtung am Gleis vier! Der Zug nach Berlin fährt heute um vierzehn Uhr dreißig ab.",
    "arTrans": "انتباه على رصيف 4! القطار المتجه إلى برلين يغادر اليوم الساعة 14:30.",
    "question": "متى يغادر القطار المتجه إلى برلين؟",
    "options": [
      "الساعة 14:15",
      "الساعة 14:30",
      "الساعة 16:30"
    ],
    "correct": 1,
    "why": "ورد في الإعلان: «um vierzehn Uhr dreißig» أي 14:30."
  },
  {
    "id": "h6",
    "type": "حوار في المقهى",
    "audioText": "Was möchten Sie trinken? – Ich nehme einen Tee ohne Zucker und ein Glas Wasser, bitte.",
    "arTrans": "ماذا تريد أن تشرب؟ – سآخذ شاياً بدون سكر وكوب ماء من فضلك.",
    "question": "ماذا طلب الزبون مع الماء؟",
    "options": [
      "قهوة بالسكر",
      "شاي بدون سكر",
      "عصير برتقال"
    ],
    "correct": 1,
    "why": "قال: «einen Tee ohne Zucker» أي شاي بدون سكر."
  },
  {
    "id": "h7",
    "type": "تحديد موعد",
    "audioText": "Hallo, hier ist Karim. Ich habe am Montag um neun Uhr einen Termin beim Arzt.",
    "arTrans": "مرحباً، معكم كريم. لدي موعد عند الطبيب يوم الإثنين الساعة التاسعة.",
    "question": "في أي يوم يكون موعد الطبيب؟",
    "options": [
      "يوم الإثنين (Montag)",
      "يوم الأربعاء (Mittwoch)",
      "يوم الجمعة (Freitag)"
    ],
    "correct": 0,
    "why": "ذكر كريم بوضوح: «am Montag um neun Uhr»."
  },
  {
    "id": "h8",
    "type": "التسوق في السوبرماركت",
    "audioText": "Ich kaufe heute Brot, Käse und vier Tomaten. Fleisch brauche ich nicht.",
    "arTrans": "أشتري اليوم خبزاً وجبناً وأربع حبات طماطم. لا أحتاج لحماً.",
    "question": "ما الشيء الذي لا يحتاجه المتحدث؟",
    "options": [
      "الجبن (Käse)",
      "الخبز (Brot)",
      "اللحم (Fleisch)"
    ],
    "correct": 2,
    "why": "قال في النهاية: «Fleisch brauche ich nicht»."
  },
  {
    "id": "h9",
    "type": "الطقس وخطط العطلة",
    "audioText": "Am Wochenende scheint die Sonne. Wir fahren am Samstag mit dem Auto nach Alexandria.",
    "arTrans": "في عطلة نهاية الأسبوع تشرق الشمس. سنسافر يوم السبت بالسيارة إلى الإسكندرية.",
    "question": "بأي وسيلة مواصلات سيسافرون؟",
    "options": [
      "بالقطار (mit dem Zug)",
      "بالسيارة (mit dem Auto)",
      "بالحافلة (mit dem Bus)"
    ],
    "correct": 1,
    "why": "قال: «mit dem Auto» أي بالسيارة."
  },
  {
    "id": "h10",
    "type": "حوار في العمل",
    "audioText": "Wann beginnt deine Arbeit? – Ich stehe um sechs Uhr auf und arbeite ab acht Uhr im Büro.",
    "arTrans": "متى يبدأ عملك؟ – أستيقظ الساعة السادسة وأعمل بدءاً من الساعة الثامنة في المكتب.",
    "question": "في أي ساعة يبدأ العمل في المكتب؟",
    "options": [
      "الساعة 6:00",
      "الساعة 7:00",
      "الساعة 8:00"
    ],
    "correct": 2,
    "why": "قال: «und arbeite ab acht Uhr im Büro»."
  }
];

export const SPRECHEN_EXERCISES = [
  {
    "id": "s1",
    "soundFocus": "EI / SCH",
    "targetDe": "Ich heiße Omar",
    "pronAr": "إيش هايسه أومار",
    "arMeaning": "اسمي عمر",
    "tip": "تذكر: ei تُنطق «آي» في heiße، و ch في Ich تُنطق خفيفة من وسط الفم."
  },
  {
    "id": "s2",
    "soundFocus": "Ü / SS",
    "targetDe": "Tschüss bis morgen",
    "pronAr": "تشوس بيس مورجن",
    "arMeaning": "مع السلامة، أراك غداً",
    "tip": "ضم الشفتين قليلاً عند نطق حرف ü في Tschüss."
  },
  {
    "id": "s3",
    "soundFocus": "W / SP",
    "targetDe": "Ich wohne in Riad und spreche Arabisch",
    "pronAr": "إيش فونه إن رياد أوند شبريشه أرابيش",
    "arMeaning": "أسكن في الرياض وأتحدث العربية",
    "tip": "حرف W يُنطق مثل V، والتركيبة sp في بداية spreche تُنطق «شب»."
  },
  {
    "id": "s4",
    "soundFocus": "Ä / Ö",
    "targetDe": "Ich möchte bitte zwölf Äpfel",
    "pronAr": "إيش موشته بيته تسفولف إيبفل",
    "arMeaning": "أريد من فضلك اثنتي عشرة تفاحة",
    "tip": "حرف ö ينطق بين الضمة والكسرة، و ä ينطق مثل «إيه» مفتوحة."
  },
  {
    "id": "s5",
    "soundFocus": "CH / SCH",
    "targetDe": "Ich spreche schon ein bisschen Deutsch",
    "pronAr": "إيش شبريشه شون آين بيسشن دويتش",
    "arMeaning": "أنا أتحدث بالفعل قليلاً من الألمانية",
    "tip": "التركيبة sch في schon تُنطق «ش» مفخمة، بينما ch بعد i في bisschen خفيفة."
  },
  {
    "id": "s6",
    "soundFocus": "Z / ZW",
    "targetDe": "Der Zug fährt um zehn Uhr zwanzig",
    "pronAr": "دير تسوج فيرت أوم تسين أور تسفانتسيش",
    "arMeaning": "القطار يغادر الساعة العاشرة وعشرين دقيقة",
    "tip": "حرف Z في الألمانية يُنطق دائماً «تس» مثل Zug و zehn و zwanzig."
  },
  {
    "id": "s7",
    "soundFocus": "EI / IE",
    "targetDe": "Mein Brief liegt auf dem Tisch",
    "pronAr": "ماين بريف ليجت آوف ديم تيش",
    "arMeaning": "رسالتي موضوعة على الطاولة",
    "tip": "الفرق الحاسم: ei تُنطق «آي» (Mein)، أما ie فتُنطق «إي» ممدودة (Brief, liegt)."
  },
  {
    "id": "s8",
    "soundFocus": "طلب مهذب (Gern)",
    "targetDe": "Ich hätte gern einen Kaffee ohne Zucker",
    "pronAr": "إيش هيته جيرن آينن كافيه أونه تسوكر",
    "arMeaning": "أودّ قهوة بدون سكر من فضلك",
    "tip": "صيغة «Ich hätte gern» هي الأكثر تهذيباً في المطاعم والمقاهي الألمانية."
  },
  {
    "id": "s9",
    "soundFocus": "السؤال عن المكان",
    "targetDe": "Entschuldigung wo ist die Apotheke",
    "pronAr": "إنتشولديجونج فو إيست دي أبوتيكه",
    "arMeaning": "لو سمحت، أين الصيدلية؟",
    "tip": "قسم كلمة Entschuldigung إلى مقاطع: Ent-schul-di-gung، وانطق th مثل t في Apotheke."
  },
  {
    "id": "s10",
    "soundFocus": "الفعل المنفصل",
    "targetDe": "Ich stehe jeden Tag um sechs Uhr auf",
    "pronAr": "إيش شتيهه ييدن تاج أوم زيكس أور آوف",
    "arMeaning": "أستيقظ كل يوم الساعة السادسة",
    "tip": "st في بداية stehe تُنطق «شت»، والبادئة auf تأتي في آخر الجملة."
  }
];

export const LESEN_TEXTS = [
  {
    "id": "l1",
    "title": "بطاقة تعارف قصيرة",
    "level": "الوحدة 2–3",
    "textDe": "Hallo! Ich heiße Karim. Ich komme aus Ägypten und wohne in Riad. Ich lerne Deutsch. Das Buch ist gut.",
    "textAr": "مرحباً! اسمي كريم. أنا من مصر وأسكن في الرياض. أتعلم الألمانية. الكتاب جيد.",
    "glossary": {
      "Hallo!": "مرحباً!",
      "Ich": "أنا",
      "heiße": "اسمي",
      "Karim.": "كريم.",
      "komme": "آتي / أنا من",
      "aus": "من",
      "Ägypten": "مصر",
      "und": "و",
      "wohne": "أسكن",
      "in": "في",
      "Riad.": "الرياض.",
      "lerne": "أتعلم",
      "Deutsch.": "الألمانية.",
      "Das": "الـ (للمحايد)",
      "Buch": "كتاب",
      "ist": "يكون",
      "gut.": "جيد."
    },
    "question": "ماذا يتعلم كريم حالياً؟",
    "options": [
      "اللغة الألمانية (Deutsch)",
      "اللغة الفرنسية",
      "الموسيقى"
    ],
    "correct": 0,
    "why": "ورد في النص: «Ich lerne Deutsch»."
  },
  {
    "id": "l2",
    "title": "رسالة صباحية لصديق",
    "level": "الوحدة 2",
    "textDe": "Guten Morgen, Mona! Wie geht es dir? Mir geht es gut, danke. Tschüss, bis morgen!",
    "textAr": "صباح الخير يا منى! كيف حالك؟ أنا بخير، شكراً. مع السلامة، أراك غداً!",
    "glossary": {
      "Guten": "طيب / سعيد",
      "Morgen,": "صباح،",
      "Mona!": "منى!",
      "Wie": "كيف",
      "geht": "يمضي / حال",
      "es": "ضمير محايد",
      "dir?": "لكِ؟",
      "Mir": "لي",
      "gut,": "بخير،",
      "danke.": "شكراً.",
      "Tschüss,": "مع السلامة،",
      "bis": "إلى / حتى",
      "morgen!": "غداً!"
    },
    "question": "صح أم خطأ: كاتب الرسالة يكتب في المساء.",
    "options": [
      "صح",
      "خطأ"
    ],
    "correct": 1,
    "why": "خطأ، لأن الرسالة تبدأ بـ «Guten Morgen» (صباح الخير)."
  },
  {
    "id": "l3",
    "title": "دعوة إلى عشاء (بريد إلكتروني)",
    "level": "الوحدة 7–9",
    "textDe": "Liebe Sara, am Freitag habe ich Geburtstag. Ich mache ein Essen zu Hause. Kommst du um neunzehn Uhr? Bitte bring keinen Kuchen mit. Viele Grüße, Nadia!",
    "textAr": "عزيزتي سارة، يوم الجمعة عيد ميلادي. سأعد عشاءً في المنزل. هل تأتين الساعة السابعة مساءً؟ من فضلك لا تحضري كعكاً معكِ. أطيب التحيات، نادية!",
    "glossary": {
      "Liebe": "عزيزتي",
      "Sara,": "سارة،",
      "am": "في (يوم)",
      "Freitag": "الجمعة",
      "habe": "لدي",
      "ich": "أنا",
      "Geburtstag.": "عيد ميلاد.",
      "mache": "أصنع / أعد",
      "ein": "أداة نكرة",
      "Essen": "طعام / عشاء",
      "zu": "في",
      "Hause.": "المنزل.",
      "Kommst": "تأتين",
      "du": "أنتِ",
      "um": "في (ساعة)",
      "neunzehn": "تسعة عشر (7 مساءً)",
      "Uhr?": "ساعة؟",
      "Bitte": "من فضلك",
      "bring": "أحضري",
      "keinen": "لا (نفي)",
      "Kuchen": "كعك",
      "mit.": "مع.",
      "Viele": "كثيرة",
      "Grüße,": "تحيات،",
      "Nadia!": "نادية!"
    },
    "question": "ماذا تطلب نادية من سارة ألا تحضره؟",
    "options": [
      "عصيراً",
      "كعكاً (Kuchen)",
      "كتباً"
    ],
    "correct": 1,
    "why": "قالت نادية: «Bitte bring keinen Kuchen mit»."
  },
  {
    "id": "l4",
    "title": "إعلان شقة للإيجار (نموذج Goethe)",
    "level": "الوحدة 8",
    "textDe": "Wohnung im Zentrum! Die Wohnung hat drei Zimmer, eine Küche und ein Bad. Sie kostet sechshundert Euro im Monat. Keine Haustiere, bitte. Telefon: 0176 4421.",
    "textAr": "شقة في وسط المدينة! الشقة بها ثلاث غرف ومطبخ وحمام. تكلف ستمئة يورو شهرياً. يُمنع اصطحاب الحيوانات الأليفة من فضلك. هاتف: 0176 4421.",
    "glossary": {
      "Wohnung": "شقة",
      "im": "في الـ",
      "Zentrum!": "وسط المدينة!",
      "Die": "الـ",
      "hat": "تملك / بها",
      "drei": "ثلاث",
      "Zimmer,": "غرف،",
      "eine": "أداة نكرة للمؤنث",
      "Küche": "مطبخ",
      "und": "و",
      "ein": "أداة نكرة",
      "Bad.": "حمام.",
      "Sie": "هي",
      "kostet": "تكلف",
      "sechshundert": "ستمئة",
      "Euro": "يورو",
      "Monat.": "شهر.",
      "Keine": "لا / ممنوع",
      "Haustiere,": "حيوانات أليفة،",
      "bitte.": "من فضلك.",
      "Telefon:": "هاتف:"
    },
    "question": "كم غرفة في هذه الشقة؟",
    "options": [
      "غرفتان",
      "ثلاث غرف",
      "أربع غرف"
    ],
    "correct": 1,
    "why": "ورد في الإعلان: «Die Wohnung hat drei Zimmer»."
  },
  {
    "id": "l5",
    "title": "لافتة مواعيد صيدلية",
    "level": "الوحدة 12–14",
    "textDe": "Sonnen-Apotheke. Öffnungszeiten: Montag bis Freitag von acht Uhr bis achtzehn Uhr. Am Samstag von neun Uhr bis dreizehn Uhr. Am Sonntag geschlossen.",
    "textAr": "صيدلية الشمس. أوقات العمل: من الإثنين إلى الجمعة من الساعة 8:00 حتى 18:00. يوم السبت من 9:00 حتى 13:00. يوم الأحد مغلقة.",
    "glossary": {
      "Öffnungszeiten:": "أوقات العمل:",
      "Montag": "الإثنين",
      "bis": "حتى",
      "Freitag": "الجمعة",
      "von": "من",
      "acht": "ثمانية",
      "Uhr": "ساعة",
      "achtzehn": "ثمانية عشر",
      "Am": "في",
      "Samstag": "السبت",
      "neun": "تسعة",
      "dreizehn": "ثلاثة عشر",
      "Sonntag": "الأحد",
      "geschlossen.": "مغلق."
    },
    "question": "هل الصيدلية مفتوحة يوم السبت الساعة العاشرة صباحاً؟",
    "options": [
      "نعم، مفتوحة",
      "لا، مغلقة",
      "تفتح الساعة الواحدة ظهراً"
    ],
    "correct": 0,
    "why": "يوم السبت تفتح من 9:00 حتى 13:00، لذا الساعة 10:00 مفتوحة."
  },
  {
    "id": "l6",
    "title": "يوم في حياة طالب",
    "level": "الوحدة 11",
    "textDe": "Jeden Tag stehe ich um sieben Uhr auf. Ich trinke Tee und fahre mit dem Bus zur Universität. Am Abend lese ich ein Buch oder spiele Fußball.",
    "textAr": "كل يوم أستيقظ الساعة السابعة. أشرب الشاي وأسافر بالحافلة إلى الجامعة. في المساء أقرأ كتاباً أو ألعب كرة القدم.",
    "glossary": {
      "Jeden": "كل",
      "Tag": "يوم",
      "stehe": "أنهض",
      "ich": "أنا",
      "um": "في",
      "sieben": "سبعة",
      "Uhr": "ساعة",
      "auf.": "(بادئة الفعل المنفصل)",
      "trinke": "أشرب",
      "Tee": "شاي",
      "und": "و",
      "fahre": "أذهب بمركبة",
      "mit": "بـ / مع",
      "dem": "الـ (Dativ)",
      "Bus": "حافلة",
      "zur": "إلى الـ",
      "Universität.": "الجامعة.",
      "Am": "في",
      "Abend": "المساء",
      "lese": "أقرأ",
      "ein": "أداة نكرة",
      "Buch": "كتاب",
      "oder": "أو",
      "spiele": "ألعب",
      "Fußball.": "كرة القدم."
    },
    "question": "كيف يذهب الطالب إلى الجامعة؟",
    "options": [
      "بالقطار",
      "بالدراجة",
      "بالحافلة (Bus)"
    ],
    "correct": 2,
    "why": "قال: «fahre mit dem Bus zur Universität»."
  }
];

export const SCHREIBEN_TASKS = [
  {
    "id": "w1",
    "title": "تقديم النفس (جملتان)",
    "instructionAr": "اكتب جملتين بالألمانية تذكر فيهما اسمك والبلد الذي أتيت منه.",
    "promptDe": "Schreiben Sie Ihren Namen und Ihr Land.",
    "sample": "Ich heiße Ali. Ich komme aus Ägypten.",
    "requiredGroups": [
      {
        "label": "فعل الاسم (heiße أو Name)",
        "tokens": [
          "heiße",
          "heisse",
          "name",
          "bin"
        ]
      },
      {
        "label": "القدوم (komme aus)",
        "tokens": [
          "komme",
          "aus"
        ]
      }
    ]
  },
  {
    "id": "w2",
    "title": "التحية والسؤال عن الحال",
    "instructionAr": "اكتب تحية صباحية قصيرة مع كلمة «شكراً» بالألمانية.",
    "promptDe": "Schreiben Sie einen Morgengruß und sagen Sie Danke.",
    "sample": "Guten Morgen! Danke, mir geht es gut.",
    "requiredGroups": [
      {
        "label": "تحية الصباح (Guten Morgen)",
        "tokens": [
          "guten morgen"
        ]
      },
      {
        "label": "كلمة الشكر (Danke)",
        "tokens": [
          "danke"
        ]
      }
    ]
  },
  {
    "id": "w3",
    "title": "طلب في المقهى (Im Café)",
    "instructionAr": "اطلب مشروباً وطعاماً بأسلوب مهذب مع كلمة «من فضلك» (bitte).",
    "promptDe": "Bestellen Sie ein Getränk und ein Essen im Café.",
    "sample": "Ich möchte bitte einen Kaffee und ein Stück Kuchen.",
    "requiredGroups": [
      {
        "label": "صيغة الطلب (möchte أو hätte gern أو nehme)",
        "tokens": [
          "möchte",
          "moechte",
          "hätte",
          "haette",
          "nehme",
          "bitte"
        ]
      },
      {
        "label": "مشروب أو طعام (Kaffee / Tee / Wasser / Brot / Kuchen)",
        "tokens": [
          "kaffee",
          "tee",
          "wasser",
          "saft",
          "brot",
          "kuchen",
          "käse",
          "kaese"
        ]
      },
      {
        "label": "كلمة التهذيب (bitte)",
        "tokens": [
          "bitte"
        ]
      }
    ]
  },
  {
    "id": "w4",
    "title": "تحديد موعد مع صديق (Einladung)",
    "instructionAr": "اكتب رسالة قصيرة لصديق تحدد فيها يوماً وساعة للقاء (استخدم am لليوم و um للساعة).",
    "promptDe": "Schreiben Sie eine kurze Nachricht: Wann treffen Sie Ihren Freund?",
    "sample": "Hallo Karim! Treffen wir uns am Freitag um 18 Uhr im Café?",
    "requiredGroups": [
      {
        "label": "تحية أو اسم الصديق (Hallo / Lieber)",
        "tokens": [
          "hallo",
          "hi",
          "lieber",
          "liebe"
        ]
      },
      {
        "label": "اليوم مع am (مثل am Freitag)",
        "tokens": [
          "am "
        ]
      },
      {
        "label": "الساعة مع um (مثل um 18 Uhr)",
        "tokens": [
          "um ",
          "uhr"
        ]
      }
    ]
  },
  {
    "id": "w5",
    "title": "بطاقة تعريف شاملة (نموذج Goethe)",
    "level": "A1",
    "instructionAr": "اكتب 3 جمل تعرف فيها بنفسك: الاسم، السكن (wohne in)، واللغة أو العمل.",
    "promptDe": "Schreiben Sie über Ihren Namen, Ihren Wohnort und Ihre Sprache oder Arbeit.",
    "sample": "Ich heiße Omar. Ich wohne in Riad. Ich spreche Arabisch und lerne Deutsch.",
    "requiredGroups": [
      {
        "label": "الاسم (heiße / Name / bin)",
        "tokens": [
          "heiße",
          "heisse",
          "name",
          "bin"
        ]
      },
      {
        "label": "السكن (wohne in)",
        "tokens": [
          "wohne"
        ]
      },
      {
        "label": "اللغة أو العمل (spreche / lerne / arbeite)",
        "tokens": [
          "spreche",
          "lerne",
          "arbeite",
          "student"
        ]
      }
    ]
  },
  {
    "id": "w6",
    "title": "وصف الشقة أو الروتين اليومي",
    "instructionAr": "اكتب جملتين عن شقتك أو يومك باستخدام صفة واحدة على الأقل (groß, klein, neu, gut).",
    "promptDe": "Beschreiben Sie Ihre Wohnung oder Ihren Tag mit einem Adjektiv.",
    "sample": "Meine Wohnung ist klein, aber sehr hell. Ich stehe um sieben Uhr auf.",
    "requiredGroups": [
      {
        "label": "الموضوع (Wohnung / Zimmer / Haus / Tag / Arbeit)",
        "tokens": [
          "wohnung",
          "zimmer",
          "haus",
          "tag",
          "arbeit",
          "kurs"
        ]
      },
      {
        "label": "صفة وصفية (groß / klein / neu / gut / schön / hell)",
        "tokens": [
          "groß",
          "gross",
          "klein",
          "neu",
          "alt",
          "gut",
          "schön",
          "schoen",
          "hell"
        ]
      }
    ]
  }
];
