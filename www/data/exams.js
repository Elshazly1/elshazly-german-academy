export const TUTOR_SCENARIOS = {
  "cafe": {
    "title": "☕ في المقهى (Im Café)",
    "steps": [
      {
        "botDe": "Guten Tag! Willkommen im Café. Was möchten Sie trinken?",
        "botAr": "نهارك سعيد! أهلاً بك في المقهى. ماذا تود أن تشرب؟",
        "hint": "Ich möchte einen Kaffee, bitte.",
        "expectAny": [
          "kaffee",
          "tee",
          "wasser",
          "saft",
          "möchte",
          "trinke"
        ],
        "ruleAr": "لطلب مشروب بأدب نستخدم «Ich möchte einen Kaffee, bitte.» (أداة المذكر في المفعول به تصبح einen)."
      },
      {
        "botDe": "Gerne! Möchten Sie auch etwas essen, zum Beispiel ein Brot oder einen Kuchen?",
        "botAr": "بكل سرور! هل تود أكل شيء أيضاً، مثل خبز أو كعك؟",
        "hint": "Ja, ein Brot bitte.",
        "expectAny": [
          "ja",
          "nein",
          "danke",
          "brot",
          "apfel",
          "kuchen"
        ],
        "ruleAr": "للإجابة المختصرة المهذبة نستخدم «Ja, bitte.» أو «Nein, danke.»."
      },
      {
        "botDe": "Das macht zusammen 4 Euro. Zahlen Sie bar oder mit Karte?",
        "botAr": "الحساب 4 يورو. هل تدفع نقداً أم بالبطاقة؟",
        "hint": "Ich zahle bar, bitte.",
        "expectAny": [
          "bar",
          "karte",
          "euro",
          "danke"
        ],
        "ruleAr": "للدفع نستخدم «Ich zahle bar» (نقداً) أو «mit Karte» (بالبطاقة)."
      }
    ]
  },
  "intro": {
    "title": "👋 التعارف (Kennenlernen)",
    "steps": [
      {
        "botDe": "Hallo! Ich bin Lukas. Wie heißt du?",
        "botAr": "مرحباً! أنا لوكاس. ما اسمك؟",
        "hint": "Hallo Lukas! Ich heiße Omar.",
        "expectAny": [
          "heiße",
          "heisse",
          "bin",
          "name"
        ],
        "ruleAr": "لتقديم اسمك قل «Ich heiße ...» أو «Ich bin ...» مع وضع الفعل في المركز الثاني."
      },
      {
        "botDe": "Freut mich! Woher kommst du und wo wohnst du jetzt?",
        "botAr": "تشرفت بك! من أين أنت وأين تسكن الآن؟",
        "hint": "Ich komme aus Ägypten und wohne in Riad.",
        "expectAny": [
          "komme",
          "aus",
          "wohne",
          "in"
        ],
        "ruleAr": "استخدم حرف الجر «aus» مع البلد للقدوم، وحرف الجر «in» مع المدينة للسكن."
      },
      {
        "botDe": "Super! Warum lernst du Deutsch?",
        "botAr": "رائع! لماذا تتعلم الألمانية؟",
        "hint": "Ich lerne Deutsch für die Arbeit.",
        "expectAny": [
          "lerne",
          "deutsch",
          "arbeit",
          "studium",
          "reisen"
        ],
        "ruleAr": "يمكنك القول «Ich lerne Deutsch für die Arbeit» (للعمل) أو «für das Studium» (للدراسة)."
      }
    ]
  },
  "station": {
    "title": "🚆 في محطة القطار (Am Bahnhof)",
    "steps": [
      {
        "botDe": "Guten Tag! Kann ich Ihnen helfen? Wohin möchten Sie fahren?",
        "botAr": "نهارك سعيد! هل يمكنني مساعدتك؟ إلى أين تود السفر؟",
        "hint": "Ich möchte nach Berlin fahren.",
        "expectAny": [
          "nach",
          "berlin",
          "münchen",
          "hamburg",
          "fahren",
          "ticket"
        ],
        "ruleAr": "للسفر إلى مدينة نستخدم حرف الجر «nach» مثل: «nach Berlin»."
      },
      {
        "botDe": "Der nächste Zug fährt um 10:30 Uhr. Möchten Sie ein Ticket kaufen?",
        "botAr": "القطار التالي ينطلق الساعة 10:30. هل تود شراء تذكرة؟",
        "hint": "Ja, ich möchte ein Ticket kaufen.",
        "expectAny": [
          "ja",
          "ticket",
          "fahrkarte",
          "bitte",
          "kaufen"
        ],
        "ruleAr": "كلمة Ticket (أو Fahrkarte) تعني تذكرة، وتُطلب بأدب مع bitte."
      }
    ]
  },
  "doctor": {
    "title": "🩺 عند الطبيب (Beim Arzt)",
    "steps": [
      {
        "botDe": "Guten Tag! Was fehlt Ihnen? Haben Sie Schmerzen?",
        "botAr": "نهارك سعيد! مما تشتكي؟ هل لديك آلام؟",
        "hint": "Mein Kopf tut weh und ich habe Fieber.",
        "expectAny": [
          "kopf",
          "bauch",
          "fieber",
          "schmerzen",
          "weh",
          "krank"
        ],
        "ruleAr": "للتعبير عن الألم نقول: «Mein Kopf tut weh» أو «Ich habe Bauchschmerzen»."
      },
      {
        "botDe": "Seit wann haben Sie das Fieber?",
        "botAr": "منذ متى لديك هذه الحمى؟",
        "hint": "Seit gestern Abend.",
        "expectAny": [
          "gestern",
          "heute",
          "seit",
          "tag",
          "tagen"
        ],
        "ruleAr": "تُستخدم «seit» مع الزمن بمعنى منذ (مثل: seit gestern منذ أمس)."
      },
      {
        "botDe": "Nehmen Sie diese Medizin dreimal am Tag. Gute Besserung!",
        "botAr": "خذ هذا الدواء ثلاث مرات في اليوم. بالشفاء العاجل!",
        "hint": "Vielen Dank, Herr Doktor!",
        "expectAny": [
          "danke",
          "dank",
          "gut",
          "wiedersehen"
        ],
        "ruleAr": "للرد على «Gute Besserung» نقول «Vielen Dank!»."
      }
    ]
  },
  "supermarket": {
    "title": "🛒 في السوبرماركت (Im Supermarkt)",
    "steps": [
      {
        "botDe": "Hallo! Suchen Sie etwas Bestimmtes?",
        "botAr": "مرحباً! هل تبحث عن شيء معين؟",
        "hint": "Ja, ich suche Brot und Milch.",
        "expectAny": [
          "suche",
          "brot",
          "milch",
          "käse",
          "wasser",
          "tomaten"
        ],
        "ruleAr": "الفعل «suchen» يأخذ مفعولاً به (Akkusativ)، مثل: «Ich suche den Käse»."
      },
      {
        "botDe": "Das Brot liegt rechts neben dem Käse. Brauchen Sie noch etwas?",
        "botAr": "الخبز على اليمين بجانب الجبن. هل تحتاج شيئاً آخر؟",
        "hint": "Ja, wie viel kostet ein Kilo Äpfel?",
        "expectAny": [
          "wie viel",
          "kostet",
          "preis",
          "nein",
          "danke",
          "äpfel",
          "apfel"
        ],
        "ruleAr": "للسؤال عن السعر نقول دائماً: «Wie viel kostet ...?» أو «Was kostet ...?»."
      },
      {
        "botDe": "Das macht 5 Euro 20. Brauchen Sie eine Tasche?",
        "botAr": "الحساب 5.20 يورو. هل تحتاج حقيبة؟",
        "hint": "Nein danke, ich habe eine Tasche.",
        "expectAny": [
          "ja",
          "nein",
          "danke",
          "tasche",
          "bitte"
        ],
        "ruleAr": "Tasche كلمة مؤنثة (die Tasche)، لذا أداة النكرة هي «eine Tasche»."
      }
    ]
  },
  "apartment": {
    "title": "🏠 البحث عن شقة (Wohnungssuche)",
    "steps": [
      {
        "botDe": "Guten Tag! Sie interessieren sich für die Wohnung. Wie viele Zimmer brauchen Sie?",
        "botAr": "نهارك سعيد! أنت مهتم بالشقة. كم غرفة تحتاج؟",
        "hint": "Ich brauche drei Zimmer und eine Küche.",
        "expectAny": [
          "zimmer",
          "küche",
          "bad",
          "zwei",
          "drei",
          "groß"
        ],
        "ruleAr": "كلمة Zimmer مفردها وجمعها واحد: «ein Zimmer / drei Zimmer»."
      },
      {
        "botDe": "Die Wohnung hat 3 Zimmer im Zentrum. Wie viel Miete können Sie bezahlen?",
        "botAr": "الشقة بها 3 غرف في وسط المدينة. كم إيجاراً تستطيع أن تدفع؟",
        "hint": "Ich kann 600 Euro bezahlen.",
        "expectAny": [
          "euro",
          "miete",
          "kann",
          "bezahlen",
          "teuer"
        ],
        "ruleAr": "مع الفعل الناقص «können» يأتي الفعل الأساسي (bezahlen) في نهاية الجملة بالمصدر."
      },
      {
        "botDe": "Das passt gut! Wann möchten Sie die Wohnung sehen?",
        "botAr": "هذا مناسب جداً! متى تود رؤية الشقة؟",
        "hint": "Am Montag um 16 Uhr, bitte.",
        "expectAny": [
          "am",
          "um",
          "montag",
          "freitag",
          "morgen",
          "uhr"
        ],
        "ruleAr": "تذكر القاعدة الذهبية: اليوم يأخذ «am» والساعة تأخذ «um»."
      }
    ]
  }
};

export const EXAM_BANK = [
  {
    "id": "q1",
    "type": "mcq",
    "q": "ما أداة التعريف الصحيحة لكلمة «Bahnhof» (محطة القطار)؟",
    "options": [
      "der",
      "die",
      "das"
    ],
    "correct": 0,
    "why": "Bahnhof اسم مذكر وأداته der (أزرق)."
  },
  {
    "id": "q2",
    "type": "tf",
    "q": "صح أم خطأ: في حالة المفعول به (Akkusativ) تتغير أداة المؤنث die إلى den.",
    "options": [
      "صح",
      "خطأ"
    ],
    "correct": 1,
    "why": "خطأ! تتغير فقط أداة المذكر (der ← den)، بينما المؤنث die لا يتغير."
  },
  {
    "id": "q3",
    "type": "mcq",
    "q": "أكمل الجملة: «Ich ___ zwei Brüder.»",
    "options": [
      "bin",
      "habe",
      "sind"
    ],
    "correct": 1,
    "why": "الفعل haben (يملك) يُصرف مع ich ليصبح habe."
  },
  {
    "id": "q4",
    "type": "fill",
    "q": "أكمل الفراغ بحرف الجر الصحيح: «Ich wohne ___ Riad.»",
    "answer": "in",
    "why": "مع المدن والدول (بدون أداة) للسكن نستخدم حرف الجر in."
  },
  {
    "id": "q5",
    "type": "order",
    "q": "رتب الكلمات لتكوين جملة ألمانية صحيحة: (أنا أتعلم الألمانية الآن)",
    "words": [
      "Deutsch",
      "Ich",
      "jetzt",
      "lerne"
    ],
    "correctSentence": "Ich lerne jetzt Deutsch",
    "why": "الفاعل أولاً (Ich)، ثم الفعل في المركز الثاني (lerne)، ثم الظرف والمفعول."
  },
  {
    "id": "q6",
    "type": "mcq",
    "q": "كيف تنفي كلمة «Zeit» (الوقت) في جملة «Ich habe ___ Zeit»؟",
    "options": [
      "nicht",
      "keine",
      "kein"
    ],
    "correct": 1,
    "why": "Zeit اسم مؤنث (die Zeit)، لذلك ننفيها بـ keine."
  },
  {
    "id": "q7",
    "type": "tf",
    "q": "صح أم خطأ: التركيبة (ie) في الألمانية تُنطق «آي» مثل كلمة Bier.",
    "options": [
      "صح",
      "خطأ"
    ],
    "correct": 1,
    "why": "خطأ! (ie) تُنطق إي طويلة، بينما (ei) هي التي تُنطق آي."
  },
  {
    "id": "q8",
    "type": "fill",
    "q": "أكمل التصريف: «Er ___ Arzt.» (هو يكون طبيباً)",
    "answer": "ist",
    "why": "الفعل sein مع الضمير er يُصرف إلى ist."
  },
  {
    "id": "q9",
    "type": "mcq",
    "q": "ما أداة التعريف الصحيحة لكلمة «Krankenhaus» (مستشفى)؟",
    "options": [
      "der",
      "die",
      "das"
    ],
    "correct": 2,
    "why": "تأخذ الكلمات المركبة أداة الكلمة الأخيرة (das Haus → das Krankenhaus)."
  },
  {
    "id": "q10",
    "type": "mcq",
    "q": "ما أداة التعريف الصحيحة لكلمة «Wohnung» (شقة)؟",
    "options": [
      "der",
      "die",
      "das"
    ],
    "correct": 1,
    "why": "كل الأسماء المنتهية بـ -ung مؤنثة دائماً (die)."
  },
  {
    "id": "q11",
    "type": "mcq",
    "q": "اختر الصحيح: «Ich suche ___ Schlüssel.» (der Schlüssel)",
    "options": [
      "der",
      "den",
      "dem"
    ],
    "correct": 1,
    "why": "بعد الفعل suchen يأتي مفعول به (Akkusativ)، والمذكر der يصبح den."
  },
  {
    "id": "q12",
    "type": "mcq",
    "q": "اختر حرف الجر الصحيح: «Der Kurs beginnt ___ Montag ___ 9 Uhr.»",
    "options": [
      "im / am",
      "am / um",
      "um / in"
    ],
    "correct": 1,
    "why": "الأيام تأخذ am والساعات تأخذ um."
  },
  {
    "id": "q13",
    "type": "mcq",
    "q": "ماذا تعني عبارة «Es ist halb neun»؟",
    "options": [
      "09:30",
      "08:30",
      "09:15"
    ],
    "correct": 1,
    "why": "في الألمانية halb تعني نصف الطريق نحو الساعة التالية، إذن halb neun = 08:30."
  },
  {
    "id": "q14",
    "type": "mcq",
    "q": "اختر التصريف الصحيح: «Wir ___ mit dem Bus.» (fahren)",
    "options": [
      "fahre",
      "fahrt",
      "fahren"
    ],
    "correct": 2,
    "why": "مع الضمير wir يبقى الفعل بصيغة المصدر (fahren)."
  },
  {
    "id": "q15",
    "type": "mcq",
    "q": "اختر الأداة المناسبة: «___ kommen Sie?» – «Aus Jordanien.»",
    "options": [
      "Wo",
      "Woher",
      "Wohin"
    ],
    "correct": 1,
    "why": "للسؤال عن بلد الأصل نستخدم Woher (من أين)."
  },
  {
    "id": "q16",
    "type": "mcq",
    "q": "أكمل الفعل المنفصل: «Ich stehe jeden Tag um 7 Uhr ___.» (aufstehen)",
    "options": [
      "ein",
      "auf",
      "an"
    ],
    "correct": 1,
    "why": "بادئة الفعل aufstehen هي auf وتأتي في نهاية الجملة."
  },
  {
    "id": "q17",
    "type": "mcq",
    "q": "اختر الصحيح بعد حرف الجر mit (Dativ): «Er fährt mit ___ Zug.» (der Zug)",
    "options": [
      "der",
      "den",
      "dem"
    ],
    "correct": 2,
    "why": "حرف الجر mit يتبع بـ Dativ، والمذكر der يصبح dem."
  },
  {
    "id": "q18",
    "type": "mcq",
    "q": "ما جمع كلمة «das Kind»؟",
    "options": [
      "die Kinds",
      "die Kinder",
      "die Kinden"
    ],
    "correct": 1,
    "why": "جمع das Kind هو die Kinder."
  },
  {
    "id": "q19",
    "type": "mcq",
    "q": "اختر أداة الملكية الصحيحة: «Das ist ___ Mutter.» (die Mutter / أنا)",
    "options": [
      "mein",
      "meine",
      "meinen"
    ],
    "correct": 1,
    "why": "Mutter اسم مؤنث (die)، فتأخذ meine في حالة الفاعل."
  },
  {
    "id": "q20",
    "type": "mcq",
    "q": "ما الأمر الرسمي الصحيح لـ «حضرتك» من الفعل (lesen)؟",
    "options": [
      "Lies!",
      "Lest!",
      "Lesen Sie!"
    ],
    "correct": 2,
    "why": "الأمر الرسمي مع Sie يتكون من المصدر + Sie."
  },
  {
    "id": "q21",
    "type": "mcq",
    "q": "أكمل Perfekt: «Gestern ___ ich nach Kairo gefahren.»",
    "options": [
      "habe",
      "bin",
      "hat"
    ],
    "correct": 1,
    "why": "الفعل fahren يدل على حركة، لذا يأخذ الفعل المساعد sein (bin)."
  },
  {
    "id": "q22",
    "type": "tf",
    "q": "صح أم خطأ: مع الضمير ich تتغير أحرف العلة في الأفعال القوية مثل sprechen و lesen.",
    "options": [
      "صح",
      "خطأ"
    ],
    "correct": 1,
    "why": "خطأ! يتغير حرف العلة مع du و er/sie/es فقط (ich spreche / du sprichst)."
  },
  {
    "id": "q23",
    "type": "tf",
    "q": "صح أم خطأ: الفعل المصرف يأتي في المركز الثاني في الجملة الخبرية الألمانية.",
    "options": [
      "صح",
      "خطأ"
    ],
    "correct": 0,
    "why": "صح! المركز الثاني دائماً محجوز للفعل المصرف في الجملة الخبرية."
  },
  {
    "id": "q24",
    "type": "tf",
    "q": "صح أم خطأ: في أسئلة نعم/لا (Ja/Nein-Fragen) نبدأ الجملة بالفعل المصرف.",
    "options": [
      "صح",
      "خطأ"
    ],
    "correct": 0,
    "why": "صح! مثال: Lernst du Deutsch?"
  },
  {
    "id": "q25",
    "type": "fill",
    "q": "أكمل حرف الجر للقدوم من بلد: «Sara kommt ___ Ägypten.»",
    "answer": "aus",
    "why": "للقدوم من بلد أو مدينة نستخدم حرف الجر aus."
  },
  {
    "id": "q26",
    "type": "fill",
    "q": "أكمل تصريف الفعل القوي: «Er ___ gern Pizza.» (essen)",
    "answer": "isst",
    "why": "مع الضمير er يتغير حرف e إلى i في الفعل essen فتصبح isst."
  },
  {
    "id": "q27",
    "type": "fill",
    "q": "أكمل النفي: «Ich trinke ___ Kaffee.» (der Kaffee / Akkusativ)",
    "answer": "keinen",
    "why": "Kaffee مذكر ومفعول به (Akkusativ)، فننفيه بـ keinen."
  },
  {
    "id": "q28",
    "type": "order",
    "q": "رتب الكلمات لتكوين سؤال: (أين تسكن حضرتك؟)",
    "words": [
      "Sie?",
      "wohnen",
      "Wo"
    ],
    "correctSentence": "Wo wohnen Sie?",
    "why": "أداة الاستفهام Wo ثم الفعل wohnen ثم الضمير Sie."
  },
  {
    "id": "q29",
    "type": "order",
    "q": "رتب الكلمات لتكوين جملة: (أريد أن أشرب ماءً)",
    "words": [
      "trinken",
      "möchte",
      "Wasser",
      "Ich"
    ],
    "correctSentence": "Ich möchte Wasser trinken",
    "why": "مع الفعل الناقص möchte يذهب الفعل الأساسي (trinken) إلى نهاية الجملة بالمصدر."
  },
  {
    "id": "q30",
    "type": "order",
    "q": "رتب الكلمات لتكوين جملة: (الكتاب على الطاولة)",
    "words": [
      "dem",
      "liegt",
      "Buch",
      "Tisch",
      "Das",
      "auf"
    ],
    "correctSentence": "Das Buch liegt auf dem Tisch",
    "why": "الفاعل (Das Buch) ثم الفعل (liegt) ثم شبه الجملة (auf dem Tisch)."
  }
];
