/* ============================================================================
   Pearson Edexcel GCSE (9–1) Arabic — 1AA0/4F (Foundation Tier) — June 2025
   Full Paper Replication, Guided Band Planning, Vocab/Grammar, Models & MS
   ============================================================================ */

const F_Q1_CC_GRID = {
  title: "Question 1: Communication and Content Mark Grid — Foundation Tier (6 marks)",
  bands: [
    { mark: "0", descHTML: "No rewardable material." },
    {
      mark: "1–2",
      descHTML: `<ul>
        <li>Some relevant, basic information without development.</li>
        <li>Uses language to inform, give short descriptions and express opinions with limited success.</li>
        <li>Uses limited selection of common, familiar vocabulary and expression with frequent repetition.</li>
      </ul>`
    },
    {
      mark: "3–4",
      descHTML: `<ul>
        <li>Mostly relevant information, minimal extra detail.</li>
        <li>Uses language to give short descriptions, simple information and opinions with variable success.</li>
        <li>Uses small selection of common, familiar vocabulary and expression with some repetition.</li>
      </ul>`
    },
    {
      mark: "5–6",
      descHTML: `<ul>
        <li><strong>Relevant information with occasional extra detail.</strong></li>
        <li><strong>Uses language to give short descriptions, simple information and opinions with some success.</strong></li>
        <li><strong>Uses small selection of common, familiar vocabulary and expression with little repetition.</strong></li>
      </ul>`
    }
  ]
};

const F_Q1_LKA_GRID = {
  title: "Question 1: Linguistic Knowledge and Accuracy Mark Grid — Foundation Tier (6 marks)",
  bands: [
    { mark: "0", descHTML: "No rewardable material." },
    {
      mark: "1–2",
      descHTML: `<ul>
        <li>Produces simple, short sentences in isolation.</li>
        <li>Limited accurate application of a small selection of straightforward grammatical structures, limited success in referring to present events; frequently errors prevent meaning being conveyed.</li>
      </ul>`
    },
    {
      mark: "3–4",
      descHTML: `<ul>
        <li>Produces simple, short sentences with little linking.</li>
        <li>Inconsistently accurate application of a small selection of straightforward grammatical structures, inconsistently successful reference to present events; often errors occur that hinder clarity of communication and occasionally prevent meaning.</li>
      </ul>`
    },
    {
      mark: "5–6",
      descHTML: `<ul>
        <li><strong>Produces simple sentences with some linking.</strong></li>
        <li><strong>Accurate application of a small selection of straightforward grammatical structures, refers successfully to present events as appropriate to the task;</strong> occasionally errors occur that hinder clarity of communication.</li>
      </ul>`
    }
  ]
};

const F_Q2_CC_GRID = {
  title: "Question 2: Communication and Content Mark Grid — Foundation Tier (8 marks)",
  bands: [
    { mark: "0", descHTML: "No rewardable material." },
    {
      mark: "1–2",
      descHTML: `<ul>
        <li>Limited information given, likely to consist of single words and phrases.</li>
        <li>Limited ability to use language to present simple facts, inform and note down key points; expression is frequently constrained and communication often breaks down.</li>
        <li>Repetitive use of a limited selection of common words and phrases; heavy reliance on language of the stimulus material.</li>
        <li>Knowledge of register and style is rarely evident.</li>
      </ul>`
    },
    {
      mark: "3–4",
      descHTML: `<ul>
        <li>Some brief information given, basic points made without development.</li>
        <li>Occasional success in using language to present simple facts, information and to note down key points; communication occasionally breaks down.</li>
        <li>Limited use of common, familiar vocabulary with frequent repetition; some reliance on stimulus material.</li>
        <li>Occasional appropriate use of register and style.</li>
      </ul>`
    },
    {
      mark: "5–6",
      descHTML: `<ul>
        <li>Some relevant information given appropriate to the task, basic points made with little development.</li>
        <li>Uses language with some success to present simple facts, information and key points.</li>
        <li>Uses a small range of common, familiar vocabulary, mostly independently selected, with some repetition; mostly goes beyond the stimulus material.</li>
        <li>Mostly appropriate use of register and style, mostly sustained.</li>
      </ul>`
    },
    {
      mark: "7–8",
      descHTML: `<ul>
        <li><strong>Relevant information given appropriate to the task, basic points made with some development.</strong></li>
        <li><strong>Uses language mostly with success to present simple facts, information and key points using simple ideas.</strong></li>
        <li><strong>Uses independently selected, common, familiar vocabulary and expression with little repetition; goes beyond the language of the stimulus material.</strong></li>
        <li><strong>Appropriate use of formal register and style sustained.</strong></li>
      </ul>`
    }
  ]
};

const F_Q2_LKA_GRID = {
  title: "Question 2: Linguistic Knowledge and Accuracy Mark Grid — Foundation Tier (8 marks)",
  bands: [
    { mark: "0", descHTML: "No rewardable material." },
    {
      mark: "1–2",
      descHTML: `<ul>
        <li>Repetitive use of minimal selection of straightforward grammatical structures; produces individual words/set phrases.</li>
        <li>Limited accuracy in grammatical structures used, limited success in referring to present and future events; regular errors prevent meaning being conveyed.</li>
      </ul>`
    },
    {
      mark: "3–4",
      descHTML: `<ul>
        <li>Use of a restricted range of straightforward grammatical structures, frequent repetition; produces simple, short sentences, which are not linked.</li>
        <li>Occasional accuracy in grammatical structures used, occasional success in referring to present and future events; sometimes errors prevent meaning being conveyed.</li>
      </ul>`
    },
    {
      mark: "5–6",
      descHTML: `<ul>
        <li>Uses straightforward grammatical structures, some repetition; produces simple, short sentences with minimal linking.</li>
        <li>Some accurate use of straightforward grammatical structures, some success in referring to present and future events; occasionally errors prevent meaning being conveyed.</li>
      </ul>`
    },
    {
      mark: "7–8",
      descHTML: `<ul>
        <li><strong>Uses straightforward grammatical structures, occasional repetition.</strong></li>
        <li><strong>Produces predominantly simple sentences occasionally linked together.</strong></li>
        <li><strong>Mostly accurate use of straightforward grammatical structures, mostly successful references to present and future events;</strong> occasionally errors hinder clarity of communication.</li>
      </ul>`
    }
  ]
};

const F_Q3_CC_GRID = {
  title: "Question 3: Communication and Content Mark Grid — Foundation Tier (12 marks)",
  bands: [
    { mark: "0", descHTML: "No rewardable material." },
    {
      mark: "1–3",
      descHTML: `<ul>
        <li>Communicates brief information relevant to the task with little development.</li>
        <li>Limited adaptation of language to narrate, inform and interest; straightforward personal opinions are given with limited justification.</li>
        <li>Expresses straightforward thoughts and ideas; uses common, familiar language with repetition.</li>
        <li>Variable use of appropriate register and style.</li>
      </ul>`
    },
    {
      mark: "4–6",
      descHTML: `<ul>
        <li>Communicates information relevant to the task, with development of the occasional key point and idea.</li>
        <li>Some effective adaptation of language to narrate and inform; attempts are made to interest and give convincing personal opinions that are occasionally successful.</li>
        <li>Expresses mainly straightforward thoughts and ideas with the occasional individual thought/idea; some different examples of common, familiar language.</li>
        <li>Appropriate use of register and style is evident but with inconsistencies.</li>
      </ul>`
    },
    {
      mark: "7–9",
      descHTML: `<ul>
        <li>Communicates information relevant to the task, with development of some key points and ideas.</li>
        <li>Mostly effective adaptation of language to narrate and inform, some effective language to interest and give convincing personal opinions.</li>
        <li>Some examples of creative language use to express individual thoughts and ideas; a variety of mainly common, familiar language with the occasional example of uncommon language.</li>
        <li>Appropriate use of register and style is evident but with occasional inconsistency.</li>
      </ul>`
    },
    {
      mark: "10–12",
      descHTML: `<ul>
        <li><strong>Communicates information relevant to the task with expansion of key points and ideas</strong> (all 4 bullets covered).</li>
        <li><strong>Effective adaptation of language</strong> to narrate, inform, interest and give convincing personal opinions.</li>
        <li><strong>Frequent examples of creative language use</strong> to express individual thoughts and ideas; a variety of vocabulary and expression, some examples of uncommon language.</li>
        <li><strong>Appropriate use of informal register and style throughout</strong> with minimal inconsistency.</li>
      </ul>`
    }
  ]
};

const F_Q3_LKA_GRID = {
  title: "Question 3: Linguistic Knowledge and Accuracy Mark Grid — Foundation Tier (8 marks)",
  bands: [
    { mark: "0", descHTML: "No rewardable material." },
    {
      mark: "1–2",
      descHTML: `<ul>
        <li>Uses straightforward grammatical structures, some repetition.</li>
        <li>Produces brief, simple sentences, limited linking of sentences.</li>
        <li>Variable accuracy with language and structures, variable success when referring to past, present and future events; often errors prevent meaning being conveyed.</li>
      </ul>`
    },
    {
      mark: "3–4",
      descHTML: `<ul>
        <li>Uses mostly straightforward grammatical structures, occasional repetition.</li>
        <li>Produces occasionally extended sentences linked with familiar, straightforward conjunctions.</li>
        <li>Some accurate language and structures, including some successful references to past, present and future events; often errors occur that hinder clarity and occasionally prevent meaning.</li>
      </ul>`
    },
    {
      mark: "5–6",
      descHTML: `<ul>
        <li>Different examples of straightforward grammatical structures are evident.</li>
        <li>Produces some extended sentences that are linked with familiar, straightforward conjunctions.</li>
        <li>Frequently accurate language and structures, including mostly successful references to past, present and future events; sometimes errors occur that hinder clarity.</li>
      </ul>`
    },
    {
      mark: "7–8",
      descHTML: `<ul>
        <li><strong>Some variation of grammatical structures, occasional complex structure.</strong></li>
        <li><strong>Produces frequently extended sentences, well linked together.</strong></li>
        <li><strong>Generally accurate language and structures, including successful references to past, present and future events;</strong> occasionally errors occur that hinder clarity.</li>
      </ul>`
    }
  ]
};

const F_Q4_2M_GRID = {
  title: "Question 4: Mark Grid for Sentences (a), (b) and (c) — 2 marks each (6 marks total)",
  bands: [
    { mark: "0", descHTML: "No rewardable material." },
    { mark: "1", descHTML: "Meaning partially communicated with errors that hinder clarity or prevent meaning being conveyed." },
    { mark: "2", descHTML: "<strong>Meaning fully communicated with occasional errors that do not hinder clarity.</strong>" }
  ]
};

const F_Q4_3M_GRID = {
  title: "Question 4: Mark Grid for Sentences (d) and (e) — 3 marks each (6 marks total)",
  bands: [
    { mark: "0", descHTML: "No rewardable material." },
    { mark: "1", descHTML: "Some words are communicated but the overall meaning of the sentence is not communicated." },
    {
      mark: "2",
      descHTML: `<ul>
        <li>The meaning of the sentence is partially communicated.</li>
        <li>Linguistic structures and vocabulary are mostly accurate with some errors that hinder clarity or prevent meaning being conveyed.</li>
      </ul>`
    },
    {
      mark: "3",
      descHTML: `<ul>
        <li><strong>The meaning of the sentence is fully communicated.</strong></li>
        <li><strong>Linguistic structures and vocabulary are accurate with only occasional errors that do not hinder clarity.</strong></li>
      </ul>`
    }
  ]
};

window.PAPER_DATA = {
  id: "edexcel-1aa0-4f-jun25",
  board: "Pearson Edexcel",
  title: "GCSE Arabic — Paper 4: Writing in Arabic (Foundation Tier)",
  code: "1AA0/4F",
  series: "June 2025",
  examDate: "Tuesday 3 June 2025 · Morning · Time allowed: 1 hour 20 minutes · No dictionary",
  refCode: "P78896A / 1AA0_4F_2506_MS",
  totalMarks: 60,

  aoBreakdown: [
    { id: "Q1", label: "Q1 · Photo Description (20–30w)", sub: "C&C 6m + LK&A 6m · Compulsory", marks: 12, pct: 20 },
    { id: "Q2", label: "Q2 · Formal Letter (40–50w)", sub: "C&C 8m + LK&A 8m · Choose 2(a) or 2(b)", marks: 16, pct: 27 },
    { id: "Q3", label: "Q3 · Informal Email (80–90w)", sub: "C&C 12m + LK&A 8m · Choose 3(a) or 3(b)", marks: 20, pct: 33 },
    { id: "Q4", label: "Q4 · 5 Sentences Translation", sub: "3×2m + 2×3m · Approx. 10 mins", marks: 12, pct: 20 }
  ],

  topicBreakdown: [
    { code: "T2", name: "Local Area, Holiday & Travel (Tourism Photo)", questions: "Q1 (Compulsory)", marks: 12, pct: 20 },
    { code: "T1/T5", name: "Celebrations & Charity (Birthday / Fair)", questions: "Q2(a) or Q2(b)", marks: 16, pct: 27 },
    { code: "T1", name: "Identity & Culture (Cinema / Pets)", questions: "Q3(a) or Q3(b)", marks: 20, pct: 33 },
    { code: "T3", name: "School (My School Translation)", questions: "Q4 (Compulsory)", marks: 12, pct: 20 }
  ],

  questions: [
    /* ========================================================================
       QUESTION 1 — Photo Description: Travel and tourism (12 marks · 20–30 words)
       ======================================================================== */
    {
      id: "q1",
      group: "Q1",
      groupTitle: "Question 1 · Photo Description & Opinion (Compulsory)",
      groupSub: "12 marks · 20–30 words · Present tense",
      shortLabel: "Q1",
      label: "Question 1",
      marks: 12,
      ao: "AO4 · Writing (6 C&C + 6 LK&A)",
      register: "Informal",
      topicCode: "T2",
      topicName: "Holiday & Travel · Tourism Photo",
      type: "Photo Description · 20–30 words",
      englishTitle: "Travel and tourism",
      photoSrc: "assets/1aa0-4f-jun25-q1.jpeg",
      photoAlt: "Tourist wearing a hat standing in front of tall ancient stone columns under bright sunlight",
      wordMin: 20,
      wordMax: 30,
      arScenario: "أَنْتَ فِي رِحْلَةٍ إِلَى بَلَدٍ عَرَبِيٍّ، وَتُرْسِلُ هَذِهِ الصُّورَةَ لِأَصْدِقَائِكَ.",
      arTask: "صِفِ الصُّورَةَ وَأَعْطِ رَأْيَكَ فِي السِّيَاحَةِ.",
      arWordInstruction: "اُكْتُبْ مَا بَيْنَ 20 – 30 كَلِمَةً بِاللُّغَةِ الْعَرَبِيَّةِ.",
      workspaceChecklist: [
        "Describe the place/building in the photo (columns / ruins)",
        "Describe the people & weather (tourist, hat, sunny)",
        "Give your opinion on tourism (في رأيي / أحب السياحة)",
        "Link sentences (وَ / لِأَنَّ) · 20–30 words"
      ],
      plan: {
        targetBand: "Band 5–6 (C&C) + Band 5–6 (LK&A)",
        questionTranslation: [
          { role: "Scenario", ar: "أَنْتَ فِي رِحْلَةٍ إِلَى بَلَدٍ عَرَبِيٍّ، وَتُرْسِلُ هَذِهِ الصُّورَةَ لِأَصْدِقَائِكَ.", en: "You are on a trip to an Arab country, and you are sending this photo to your friends." },
          { role: "Task", ar: "صِفِ الصُّورَةَ وَأَعْطِ رَأْيَكَ فِي السِّيَاحَةِ.", en: "Describe the photo and give your opinion on tourism." },
          { role: "Length", ar: "اُكْتُبْ مَا بَيْنَ 20 – 30 كَلِمَةً بِاللُّغَةِ الْعَرَبِيَّةِ.", en: "Write between 20–30 words in Arabic." }
        ],
        registerGuide: "Write <strong>3 to 4 clear, linked present-tense sentences</strong> (approx. 20–30 words). You MUST do <strong>both parts</strong> of the task: (1) describe what you see in the photo, and (2) give your opinion about tourism.",
        bullets: [
          {
            heading: "Part 1 · Place & Building",
            tense: "Present Tense",
            arPrompt: "فِي هَذِهِ الصُّورَةِ أَرَى آثَاراً قَدِيمَةً وَأَعْمِدَةً طَوِيلَةً.",
            enGuide: "Say what the main sight in the photo is.",
            ideas: "Ancient ruins / historical building / very tall stone columns (آثَارٌ قَدِيمَةٌ / أَعْمِدَةٌ عَالِيَةٌ)."
          },
          {
            heading: "Part 2 · People & Weather",
            tense: "Present Tense",
            arPrompt: "هُنَاكَ سَائِحٌ يَلْبَسُ قُبَّعَةً وَالطَّقْسُ مُشْمِسٌ.",
            enGuide: "Add extra detail from the photo (people, clothes, sky/sun).",
            ideas: "A tourist standing in front of the ruins wearing a white hat, other visitors walking, bright sunny weather."
          },
          {
            heading: "Part 3 · Opinion on Tourism",
            tense: "Present + Opinion",
            arPrompt: "فِي رَأْيِي، السِّيَاحَةُ مُفِيدَةٌ وَمُمْتِعَةٌ جِدّاً.",
            enGuide: "Give a clear personal opinion on tourism with a short reason.",
            ideas: "Tourism is interesting/useful because we learn about Arab history and new cultures."
          }
        ],
        vocab: [
          { ar: "فِي هَذِهِ الصُّورَةِ أَرَى", en: "in this photo I see" },
          { ar: "آثَارٌ تَارِيخِيَّةٌ قَدِيمَةٌ", en: "ancient historical ruins" },
          { ar: "أَعْمِدَةٌ كَبِيرَةٌ وَعَالِيَةٌ", en: "large, tall columns" },
          { ar: "سَائِحٌ يَقِفُ أَمَامَ", en: "a tourist standing in front of" },
          { ar: "يَلْبَسُ قُبَّعَةً بَيْضَاءَ", en: "wearing a white hat" },
          { ar: "الطَّقْسُ مُشْمِسٌ وَجَمِيلٌ", en: "the weather is sunny and nice" },
          { ar: "فِي رَأْيِي", en: "in my opinion" },
          { ar: "السِّيَاحَةُ مُمْتِعَةٌ وَمُفِيدَةٌ", en: "tourism is enjoyable and useful" },
          { ar: "تَارِيخٌ وَثَقَافَةٌ", en: "history and culture" },
          { ar: "بَلَدٌ عَرَبِيٌّ رَائِعٌ", en: "a wonderful Arab country" }
        ],
        grammar: [
          {
            title: "Photo Opener: فِي هَذِهِ الصُّورَةِ هُنَاكَ / أَرَى",
            band: "Band 5–6 LK&A",
            note: "Start cleanly with فِي هَذِهِ الصُّورَةِ أَرَى (In this photo I see...) or هُنَاكَ (There is/are...).",
            ar: "فِي هَذِهِ الصُّورَةِ أَرَى مَكَاناً تَارِيخِيّاً قَدِيماً فِيهِ أَعْمِدَةٌ عَالِيَةٌ.",
            en: "In this photo I see an old historical place with tall columns."
          },
          {
            title: "Simple Linking with وَ and لِأَنَّ",
            band: "Band 5–6 LK&A",
            note: "The top Foundation Q1 band rewards linking simple sentences rather than leaving them isolated.",
            ar: "أُحِبُّ السِّيَاحَةَ كَثِيراً لِأَنَّهَا مُمْتِعَةٌ وَتُسَاعِدُنَا عَلَى تَعَلُّمِ التَّارِيخِ.",
            en: "I like tourism very much because it is enjoyable and helps us learn history."
          },
          {
            title: "Non-Human Plural Adjectives (أَعْمِدَةٌ عَالِيَةٌ)",
            band: "Band 5–6 LK&A",
            note: "Non-human plurals like أَعْمِدَة (columns) and آثَار (ruins) take feminine singular adjectives.",
            ar: "تُوجَدُ فِي الصُّورَةِ آثَارٌ قَدِيمَةٌ وَأَعْمِدَةٌ طَوِيلَةٌ وَجَمِيلَةٌ.",
            en: "In the photo there are ancient ruins and tall, beautiful columns."
          },
          {
            title: "Weather & Sky Description (السَّمَاءُ صَافِيَةٌ)",
            band: "Band 5–6 C&C",
            note: "A quick background detail (sky/weather) adds extra colour without risking tense errors.",
            ar: "السَّمَاءُ زَرْقَاءُ وَصَافِيَةٌ وَالطَّقْسُ مُشْمِسٌ وَجَمِيلٌ.",
            en: "The sky is blue and clear and the weather is sunny and lovely."
          }
        ],
        upgrade: {
          midLabel: "Band 1–2 / 3–4",
          midAr: "هَذِهِ صُورَةُ بِنَايَةٍ قَدِيمَةٍ. هُنَاكَ رَجُلٌ. السِّيَاحَةُ جَيِّدَةٌ.",
          midEn: "This is a photo of an old building. There is a man. Tourism is good.",
          midWhy: "Very short, unlinked sentences with minimal detail and basic repetition.",
          topLabel: "Band 5–6 (Full Marks)",
          topAr: "فِي هَذِهِ الصُّورَةِ أَرَى آثَاراً قَدِيمَةً وَأَعْمِدَةً عَالِيَةً، وَهُنَاكَ سَائِحٌ يَلْبَسُ قُبَّعَةً تَحْتَ الشَّمْسِ. فِي رَأْيِي، السِّيَاحَةُ رَائِعَةٌ لِأَنَّنَا نَتَعَلَّمُ عَنْ تَارِيخِ الْبِلَادِ الْعَرَبِيَّةِ.",
          topEn: "In this photo I see ancient ruins and tall columns, and there is a tourist wearing a hat under the sun. In my opinion, tourism is wonderful because we learn about the history of Arab countries.",
          topWhy: "Specific visual details (ruins, tall columns, hat, sun), linked sentences (وَ / لِأَنَّ), clear opinion + reason, 27 words."
        }
      },
      model: {
        wordCount: 25,
        paragraphs: [
          { ar: "فِي هَذِهِ الصُّورَةِ أَرَى آثَاراً قَدِيمَةً وَأَعْمِدَةً عَالِيَةً، وَهُنَاكَ سَائِحٌ يَلْبَسُ قُبَّعَةً تَحْتَ الشَّمْسِ.", en: "In this photo I see ancient ruins and tall columns, and there is a tourist wearing a hat under the sun.", tags: ["Photo Detail", "Present Tense"] },
          { ar: "فِي رَأْيِي، السِّيَاحَةُ رَائِعَةٌ لِأَنَّنَا نَتَعَلَّمُ مِنْهَا عَنْ تَارِيخِ الْبِلَادِ الْعَرَبِيَّةِ.", en: "In my opinion, tourism is wonderful because we learn from it about the history of Arab countries.", tags: ["Opinion", "Linked with لِأَنَّ"] }
        ],
        enTranslation: "In this photo I see ancient ruins and tall columns, and there is a tourist wearing a hat under the sun. In my opinion, tourism is wonderful because we learn from it about the history of Arab countries.",
        bandNote: "Hits 6/6 C&C & 6/6 LK&A: describes the photo with extra detail, gives a clear justified opinion on tourism, accurate present tense, linked sentences, 27 Arabic words."
      },
      markScheme: {
        summary: "12 marks total: Communication & Content (6 marks) + Linguistic Knowledge & Accuracy (6 marks). Present tense; approx. 20–30 words.",
        grids: [F_Q1_CC_GRID, F_Q1_LKA_GRID]
      },
      tip: "<strong>Examiner Tip (Q1):</strong> Do NOT forget the second half of the instruction — <strong>وَأَعْطِ رَأْيَكَ فِي السِّيَاحَةِ</strong> (give your opinion on tourism). Students who only describe the photo miss out on top marks!"
    },

    /* ========================================================================
       QUESTION 2(a) — Booking a birthday party (16 marks · 40–50 words)
       ======================================================================== */
    {
      id: "q2a",
      group: "Q2",
      groupTitle: "Question 2 · Short Formal Writing (Choose either 2(a) or 2(b))",
      groupSub: "16 marks · 40–50 words · Formal register",
      shortLabel: "2(a)",
      label: "Question 2(a)",
      marks: 16,
      ao: "AO4 · Writing (8 C&C + 8 LK&A)",
      register: "Formal",
      topicCode: "T1/T5",
      topicName: "Celebrations · Booking a Birthday Party",
      type: "Formal Letter · 40–50 words",
      choiceNote: "Choose either Question 2(a) or Question 2(b). Both options are included below for full revision.",
      englishTitle: "Booking a birthday party",
      wordMin: 40,
      wordMax: 50,
      arScenario: "أَنْتَ تَقُومُ بِحَجْزِ قَاعَةِ مَطْعَمٍ عَرَبِيٍّ بِمُنَاسَبَةِ عِيدِ مِيلَادِ ابْنِ خَالَتِكَ.",
      arTask: "اُكْتُبْ رِسَالَةً رَسْمِيَّةً إِلَى مُدِيرِ الْمَطْعَمِ تُخْبِرُهُ فِيهَا عَنْ تَنْظِيمِ الْحَفْلَةِ.",
      arBulletIntro: "يَجِبُ أَنْ تَحْتَوِيَ الرِّسَالَةُ عَلَى النِّقَاطِ التَّالِيَةِ:",
      arBullets: [
        "تَارِيخُ وَمَوْعِدُ الْوُصُولِ",
        "عَدَدُ الْأَصْدِقَاءِ الْحَاضِرِينَ",
        "قَائِمَةُ الطَّعَامِ وَالْمَشْرُوبَاتِ",
        "كَيْفَ سَتَدْفَعُ فَاتُورَةَ الْحِسَابِ."
      ],
      arWordInstruction: "اُكْتُبْ مَا بَيْنَ 40 – 50 كَلِمَةً بِاللُّغَةِ الْعَرَبِيَّةِ.",
      letterOpening: "السَّيِّدُ مُدِيرُ الْمَطْعَمِ:",
      letterClosing: "مَعَ الشُّكْرِ الْجَزِيلِ",
      workspaceChecklist: [
        "Formal tone to Restaurant Manager",
        "B1: Date & arrival time",
        "B2: Number of friends attending",
        "B3: Food & drinks menu",
        "B4: How you will pay the bill (Future)",
        "40–50 words · Present + Future"
      ],
      plan: {
        targetBand: "Band 7–8 (C&C) + Band 7–8 (LK&A)",
        questionTranslation: [
          { role: "Scenario", ar: "أَنْتَ تَقُومُ بِحَجْزِ قَاعَةِ مَطْعَمٍ عَرَبِيٍّ بِمُنَاسَبَةِ عِيدِ مِيلَادِ ابْنِ خَالَتِكَ.", en: "You are booking a hall at an Arab restaurant for your cousin's (maternal aunt's son's) birthday." },
          { role: "Task", ar: "اُكْتُبْ رِسَالَةً رَسْمِيَّةً إِلَى مُدِيرِ الْمَطْعَمِ تُخْبِرُهُ فِيهَا عَنْ تَنْظِيمِ الْحَفْلَةِ.", en: "Write a formal letter to the restaurant manager telling him about organising the party." },
          { role: "Intro", ar: "يَجِبُ أَنْ تَحْتَوِيَ الرِّسَالَةُ عَلَى النِّقَاطِ التَّالِيَةِ:", en: "The letter must include the following points:" },
          { role: "Bullet 1", ar: "تَارِيخُ وَمَوْعِدُ الْوُصُولِ", en: "Date and arrival time" },
          { role: "Bullet 2", ar: "عَدَدُ الْأَصْدِقَاءِ الْحَاضِرِينَ", en: "Number of friends attending" },
          { role: "Bullet 3", ar: "قَائِمَةُ الطَّعَامِ وَالْمَشْرُوبَاتِ", en: "Menu of food and drinks" },
          { role: "Bullet 4", ar: "كَيْفَ سَتَدْفَعُ فَاتُورَةَ الْحِسَابِ.", en: "How you will pay the bill." },
          { role: "Length", ar: "اُكْتُبْ مَا بَيْنَ 40 – 50 كَلِمَةً بِاللُّغَةِ الْعَرَبِيَّةِ.", en: "Write between 40–50 words in Arabic." },
          { role: "Opening", ar: "السَّيِّدُ مُدِيرُ الْمَطْعَمِ:", en: "Dear Restaurant Manager (pre-printed):" },
          { role: "Closing", ar: "مَعَ الشُّكْرِ الْجَزِيلِ", en: "With many thanks (pre-printed)" }
        ],
        registerGuide: "Write a polite <strong>formal letter</strong> (pre-printed: <strong>السَّيِّدُ مُدِيرُ الْمَطْعَمِ:</strong> / <strong>مَعَ الشُّكْرِ الْجَزِيلِ</strong>). Use respectful formal verbs (أَوَدُّ أَنْ أَحْجِزَ / تَحِيَّةً طَيِّبَةً) and include <strong>present + future</strong> tenses.",
        bullets: [
          {
            heading: "Bullet 1 · Date & Time",
            tense: "Future",
            arPrompt: "تَارِيخُ وَمَوْعِدُ الْوُصُولِ",
            enGuide: "Give a clear date and arrival time.",
            ideas: "Next Saturday, 15 June, we will arrive at 6:00 pm (السَّاعَةُ السَّادِسَةُ مَسَاءً)."
          },
          {
            heading: "Bullet 2 · Number of Friends",
            tense: "Future",
            arPrompt: "عَدَدُ الْأَصْدِقَاءِ الْحَاضِرِينَ",
            enGuide: "State how many guests/friends will attend.",
            ideas: "20 friends (عِشْرُونَ صَدِيقاً) or 15 guests will attend the party."
          },
          {
            heading: "Bullet 3 · Food & Drinks",
            tense: "Present",
            arPrompt: "قَائِمَةُ الطَّعَامِ وَالْمَشْرُوبَاتِ",
            enGuide: "List specific Arab dishes and drinks — go beyond the prompt words!",
            ideas: "Grilled chicken, rice, salad, birthday cake, fresh orange juice, and Arabic tea."
          },
          {
            heading: "Bullet 4 · Payment Method",
            tense: "Future",
            arPrompt: "كَيْفَ سَتَدْفَعُ فَاتُورَةَ الْحِسَابِ",
            enGuide: "Say how you will pay using سَـ (future).",
            ideas: "I will pay the bill by bank card (بِالْبِطَاقَةِ الْبَنْكِيَّةِ) or in cash (نَقْداً) at the end of the party."
          }
        ],
        vocab: [
          { ar: "تَحِيَّةً طَيِّبَةً وَبَعْدُ", en: "kind greetings (formal)" },
          { ar: "أَوَدُّ أَنْ أَحْجِزَ قَاعَةً", en: "I would like to book a hall" },
          { ar: "سَنَصِلُ فِي السَّاعَةِ السَّادِسَةِ", en: "we will arrive at six o'clock" },
          { ar: "سَيَحْضُرُ عِشْرُونَ صَدِيقاً", en: "twenty friends will attend" },
          { ar: "دَجَاجٌ مَشْوِيٌّ وَأُرْزٌ", en: "grilled chicken and rice" },
          { ar: "سَلَطَةٌ وَكَعْكَةُ عِيدِ الْمِيلَادِ", en: "salad and birthday cake" },
          { ar: "عَصِيرُ الْبُرْتُقَالِ الطَّازَجُ", en: "fresh orange juice" },
          { ar: "الشَّايُ الْعَرَبِيُّ", en: "Arabic tea" },
          { ar: "سَأَدْفَعُ الْفَاتُورَةَ", en: "I will pay the bill" },
          { ar: "بِالْبِطَاقَةِ الْبَنْكِيَّةِ", en: "by bank card" }
        ],
        grammar: [
          {
            title: "Polite Formal Opener: أَوَدُّ أَنْ + Verb",
            band: "Band 7–8 C&C / LK&A",
            note: "More formal than أُرِيدُ — ideal for a formal letter to a manager.",
            ar: "أَوَدُّ أَنْ أَحْجِزَ قَاعَةً فِي مَطْعَمِكُمْ يَوْمَ السَّبْتِ الْقَادِمِ.",
            en: "I would like to book a hall at your restaurant next Saturday."
          },
          {
            title: "Future Tense with سَـ",
            band: "Band 7–8 LK&A",
            note: "Q2 Foundation requires successful references to both present and future events.",
            ar: "سَأَدْفَعُ فَاتُورَةَ الْحِسَابِ بِالْبِطَاقَةِ الْبَنْكِيَّةِ بَعْدَ الْحَفْلَةِ.",
            en: "I will pay the bill by bank card after the party."
          },
          {
            title: "Number + Noun Agreement (عِشْرُونَ ضَيْفاً)",
            band: "Band 7–8 LK&A",
            note: "Numbers 11–99 are followed by a singular accusative noun (ضَيْفاً / شَخْصاً).",
            ar: "سَيَحْضُرُ الْحَفْلَةَ عِشْرُونَ ضَيْفاً مِنْ أَفْرَادِ عَائِلَتِي وَأَصْدِقَائِي.",
            en: "Twenty guests from my family and friends will attend the party."
          },
          {
            title: "Polite Food Request (نُفَضِّلُ أَنْ نَطْلُبَ)",
            band: "Band 7–8 C&C",
            note: "Use نُفَضِّلُ أَنْ + subjunctive verb to specify the meal politely in a formal letter.",
            ar: "نُفَضِّلُ أَنْ نَطْلُبَ أَطْبَاقاً عَرَبِيَّةً تَقْلِيدِيَّةً وَعَصَائِرَ طَازَجَةً.",
            en: "We prefer to order traditional Arabic dishes and fresh juices."
          }
        ],
        upgrade: {
          midLabel: "Band 3–4",
          midAr: "أُرِيدُ قَاعَةً يَوْمَ السَّبْتِ. عَشَرَةُ أَصْدِقَاءٍ. نَأْكُلُ طَعَاماً وَمَشْرُوبَاتٍ.",
          midEn: "I want a hall on Saturday. Ten friends. We eat food and drinks.",
          midWhy: "Fragmented phrases, relies heavily on the prompt's own words (طعام ومشروبات), missing payment bullet.",
          topLabel: "Band 7–8 (Full Marks)",
          topAr: "أَوَدُّ حَجْزَ قَاعَةٍ لِحَفْلَةِ عِيدِ الْمِيلَادِ يَوْمَ السَّبْتِ الْخَامِسَ عَشَرَ مِنْ يُونْيُو، وَسَنَصِلُ فِي السَّاعَةِ السَّادِسَةِ مَسَاءً. سَيَحْضُرُ عِشْرُونَ صَدِيقاً، وَنُرِيدُ دَجَاجاً مَشْوِيّاً وَعَصِيرَ بُرْتُقَالٍ. سَأَدْفَعُ الْحِسَابَ بِالْبِطَاقَةِ الْبَنْكِيَّةِ.",
          topEn: "I would like to book a hall for a birthday party on Saturday 15 June, and we will arrive at 6:00 pm. Twenty friends will attend, and we would like grilled chicken and orange juice. I will pay the bill by bank card.",
          topWhy: "Formal register sustained, independent food/drink vocabulary, accurate present & future verbs, all 4 bullets covered cleanly."
        }
      },
      model: {
        wordCount: 43,
        paragraphs: [
          { ar: "السَّيِّدُ مُدِيرُ الْمَطْعَمِ: تَحِيَّةً طَيِّبَةً،", en: "Dear Restaurant Manager, kind greetings.", tags: ["Formal Opening"] },
          { ar: "أَوَدُّ حَجْزَ قَاعَةٍ لِحَفْلَةِ عِيدِ مِيلَادِ ابْنِ خَالَتِي يَوْمَ السَّبْتِ الْقَادِمِ، وَسَنَصِلُ فِي السَّاعَةِ السَّادِسَةِ مَسَاءً.", en: "I would like to book a hall for my cousin's birthday party next Saturday, and we will arrive at six o'clock in the evening.", tags: ["Bullet 1", "Future"] },
          { ar: "سَيَحْضُرُ عِشْرُونَ صَدِيقاً، وَنُرِيدُ دَجَاجاً مَشْوِيّاً وَأُرْزاً وَكَعْكَةً مَعَ عَصِيرِ الْبُرْتُقَالِ الطَّازَجِ.", en: "Twenty friends will attend, and we want grilled chicken, rice, and a cake with fresh orange juice.", tags: ["Bullet 2", "Bullet 3"] },
          { ar: "سَأَدْفَعُ الْفَاتُورَةَ بِالْبِطَاقَةِ الْبَنْكِيَّةِ عِنْدَ نِهَايَةِ الْحَفْلَةِ. مَعَ الشُّكْرِ الْجَزِيلِ.", en: "I will pay the bill by bank card at the end of the party. With many thanks.", tags: ["Bullet 4", "Formal Closing"] }
        ],
        enTranslation: "Dear Restaurant Manager, kind greetings. I would like to book a hall for my cousin's birthday party next Saturday, and we will arrive at six o'clock in the evening. Twenty friends will attend, and we want grilled chicken, rice, and a cake with fresh orange juice. I will pay the bill by bank card at the end of the party. With many thanks.",
        bandNote: "Hits 8/8 C&C & 8/8 LK&A: formal tone sustained, all 4 bullets developed with independent vocabulary beyond the stimulus, accurate present & future verbs, 47 Arabic words."
      },
      markScheme: {
        summary: "16 marks total: Communication & Content (8 marks) + Linguistic Knowledge & Accuracy (8 marks). Formal register required; approx. 40–50 words.",
        grids: [F_Q2_CC_GRID, F_Q2_LKA_GRID]
      },
      tip: "<strong>Examiner Tip (Q2a):</strong> Don't just repeat the prompt words <em>طعام ومشروبات</em>! Name 2–3 real Arabic foods and drinks (e.g. دَجَاجٌ مَشْوِيٌّ، أُرْزٌ، عَصِيرُ بُرْتُقَالٍ) to prove <strong>independently selected vocabulary</strong> for Band 7–8."
    },

    /* ========================================================================
       QUESTION 2(b) — Charity fair (16 marks · 40–50 words)
       ======================================================================== */
    {
      id: "q2b",
      group: "Q2",
      shortLabel: "2(b)",
      label: "Question 2(b)",
      marks: 16,
      ao: "AO4 · Writing (8 C&C + 8 LK&A)",
      register: "Formal",
      topicCode: "T1/T5",
      topicName: "Global & Community · Charity Fair",
      type: "Formal Letter · 40–50 words",
      choiceNote: "Alternative to Question 2(a). In the exam, answer only 2(a) OR 2(b).",
      englishTitle: "Charity fair",
      wordMin: 40,
      wordMax: 50,
      arScenario: "أَنْتَ تُرِيدُ أَنْ تُنَظِّمَ مَعْرِضاً خَيْرِيّاً.",
      arTask: "اُكْتُبْ رِسَالَةً رَسْمِيَّةً إِلَى رَئِيسِ مُؤَسَّسَةٍ خَيْرِيَّةٍ تَدْعُوهُ فِيهَا إِلَى الْمُشَارَكَةِ فِي الْمَعْرِضِ.",
      arBulletIntro: "يَجِبُ أَنْ تَحْتَوِيَ هَذِهِ الرِّسَالَةُ عَلَى النِّقَاطِ التَّالِيَةِ:",
      arBullets: [
        "تَارِيخُ وَمَوْعِدُ الِافْتِتَاحِ",
        "مَكَانُ الْمَعْرِضِ",
        "سِعْرُ تَذْكِرَةِ الدُّخُولِ",
        "الْأَشْيَاءُ الَّتِي سَيَتِمُّ عَرْضُهَا هَذِهِ السَّنَةَ."
      ],
      arWordInstruction: "اُكْتُبْ مَا بَيْنَ 40 – 50 كَلِمَةً بِاللُّغَةِ الْعَرَبِيَّةِ.",
      letterOpening: "إِلَى السَّيِّدِ رَئِيسِ الْمُؤَسَّسَةِ:",
      letterClosing: "مَعَ الشُّكْرِ الْجَزِيلِ",
      workspaceChecklist: [
        "Formal invitation to Charity President",
        "B1: Opening date & time",
        "B2: Location of the fair",
        "B3: Entry ticket price",
        "B4: Items displayed/sold this year (Future)",
        "40–50 words · Present + Future"
      ],
      plan: {
        targetBand: "Band 7–8 (C&C) + Band 7–8 (LK&A)",
        questionTranslation: [
          { role: "Scenario", ar: "أَنْتَ تُرِيدُ أَنْ تُنَظِّمَ مَعْرِضاً خَيْرِيّاً.", en: "You want to organise a charity fair." },
          { role: "Task", ar: "اُكْتُبْ رِسَالَةً رَسْمِيَّةً إِلَى رَئِيسِ مُؤَسَّسَةٍ خَيْرِيَّةٍ تَدْعُوهُ فِيهَا إِلَى الْمُشَارَكَةِ فِي الْمَعْرِضِ.", en: "Write a formal letter to the head of a charity inviting him to participate in the fair." },
          { role: "Intro", ar: "يَجِبُ أَنْ تَحْتَوِيَ هَذِهِ الرِّسَالَةُ عَلَى النِّقَاطِ التَّالِيَةِ:", en: "This letter must include the following points:" },
          { role: "Bullet 1", ar: "تَارِيخُ وَمَوْعِدُ الِافْتِتَاحِ", en: "Opening date and time" },
          { role: "Bullet 2", ar: "مَكَانُ الْمَعْرِضِ", en: "Location of the fair" },
          { role: "Bullet 3", ar: "سِعْرُ تَذْكِرَةِ الدُّخُولِ", en: "Entry ticket price" },
          { role: "Bullet 4", ar: "الْأَشْيَاءُ الَّتِي سَيَتِمُّ عَرْضُهَا هَذِهِ السَّنَةَ.", en: "The items that will be displayed this year." },
          { role: "Length", ar: "اُكْتُبْ مَا بَيْنَ 40 – 50 كَلِمَةً بِاللُّغَةِ الْعَرَبِيَّةِ.", en: "Write between 40–50 words in Arabic." },
          { role: "Opening", ar: "إِلَى السَّيِّدِ رَئِيسِ الْمُؤَسَّسَةِ:", en: "To the Head of the Organisation (pre-printed):" },
          { role: "Closing", ar: "مَعَ الشُّكْرِ الْجَزِيلِ", en: "With many thanks (pre-printed)" }
        ],
        registerGuide: "Write a polite <strong>formal invitation letter</strong> to the head of a charity (use <strong>أَدْعُو حَضْرَتَكُمْ</strong> or <strong>يَسُرُّنَا دَعْوَتُكُمْ</strong>). Keep sentences clear, linked, and use present + future tenses.",
        bullets: [
          {
            heading: "Bullet 1 · Opening Date & Time",
            tense: "Future",
            arPrompt: "تَارِيخُ وَمَوْعِدُ الِافْتِتَاحِ",
            enGuide: "Give the date and opening hour.",
            ideas: "Will open next Sunday, 20 June, at 10:00 in the morning."
          },
          {
            heading: "Bullet 2 · Location",
            tense: "Future / Present",
            arPrompt: "مَكَانُ الْمَعْرِضِ",
            enGuide: "State clearly where the fair will take place.",
            ideas: "In the large school hall (قَاعَةِ الْمَدْرَسَةِ الْكَبِيرَةِ) or the community centre in the city centre."
          },
          {
            heading: "Bullet 3 · Ticket Price",
            tense: "Present",
            arPrompt: "سِعْرُ تَذْكِرَةِ الدُّخُولِ",
            enGuide: "State the price and mention it helps the poor.",
            ideas: "Only 5 pounds (خَمْسَةُ جُنَيْهَاتٍ فَقَطْ), and free for young children."
          },
          {
            heading: "Bullet 4 · Items Displayed",
            tense: "Future",
            arPrompt: "الْأَشْيَاءُ الَّتِي سَيَتِمُّ عَرْضُهَا هَذِهِ السَّنَةَ",
            enGuide: "List 3–4 items that will be shown/sold this year.",
            ideas: "Books, traditional clothes, homemade Arabic sweets, and handmade paintings."
          }
        ],
        vocab: [
          { ar: "يَسُرُّنَا دَعْوَتُكُمْ", en: "we are pleased to invite you (formal)" },
          { ar: "الْمُشَارَكَةُ فِي الْمَعْرِضِ الْخَيْرِيِّ", en: "participating in the charity fair" },
          { ar: "سَيُقَامُ الْمَعْرِضُ", en: "the fair will be held" },
          { ar: "فِي السَّاعَةِ الْعَاشِرَةِ صَبَاحاً", en: "at ten o'clock in the morning" },
          { ar: "قَاعَةُ الْمَدْرَسَةِ الْكَبِيرَةُ", en: "the large school hall" },
          { ar: "سِعْرُ التَّذْكِرَةِ خَمْسَةُ جُنَيْهَاتٍ", en: "the ticket price is five pounds" },
          { ar: "سَنَعْرِضُ كُتُباً وَمَلَابِسَ", en: "we will display books and clothes" },
          { ar: "حَلْوَيَاتٌ عَرَبِيَّةٌ", en: "Arabic sweets" },
          { ar: "لَوْحَاتٌ فَنِّيَّةٌ يَدَوِيَّةٌ", en: "handmade artworks/paintings" },
          { ar: "مُسَاعَدَةُ الْفُقَرَاءِ", en: "helping the poor" }
        ],
        grammar: [
          {
            title: "Formal Invitation Structure: يَسُرُّنِي أَنْ أَدْعُوَكُمْ",
            band: "Band 7–8 C&C",
            note: "Immediately establishes formal register in the opening line.",
            ar: "يَسُرُّنِي أَنْ أَدْعُوَكُمْ إِلَى الْمُشَارَكَةِ فِي مَعْرِضِنَا الْخَيْرِيِّ.",
            en: "I am pleased to invite you to participate in our charity fair."
          },
          {
            title: "Future Actions with سَـ",
            band: "Band 7–8 LK&A",
            note: "Use سَيَبْدَأُ (will start) and سَنَعْرِضُ (we will display) accurately.",
            ar: "سَنَعْرِضُ هَذِهِ السَّنَةَ كُتُباً وَحَلْوَيَاتٍ عَرَبِيَّةً لِمُسَاعَدَةِ الْفُقَرَاءِ.",
            en: "This year we will display books and Arabic sweets to help the poor."
          },
          {
            title: "Giving Date & Time Clearly (فِي السَّاعَةِ ... صَبَاحاً)",
            band: "Band 7–8 LK&A",
            note: "Pair ordinal numbers (الْعَاشِرَةِ) with صَبَاحاً / مَسَاءً for crisp event details.",
            ar: "سَيُقَامُ الْمَعْرِضُ يَوْمَ الْأَحَدِ الْقَادِمِ فِي السَّاعَةِ الْعَاشِرَةِ صَبَاحاً.",
            en: "The fair will be held next Sunday at ten o'clock in the morning."
          },
          {
            title: "Purpose Clause with لِـ + Verbal Noun",
            band: "Band 7–8 C&C",
            note: "Explain the charitable goal cleanly with لِجَمْعِ (to raise) or لِمُسَاعَدَةِ (to help).",
            ar: "نُنَظِّمُ هَذَا الْمَعْرِضَ لِجَمْعِ التَّبَرُّعَاتِ وَمُسَاعَدَةِ الْعَائِلَاتِ الْمُحْتَاجَةِ.",
            en: "We are organising this fair to raise donations and help families in need."
          }
        ],
        upgrade: {
          midLabel: "Band 3–4",
          midAr: "الْمَعْرِضُ يَوْمَ الْأَحَدِ فِي الْمَدْرَسَةِ. التَّذْكِرَةُ خَمْسَةٌ. هُنَاكَ أَشْيَاءُ كَثِيرَةٌ.",
          midEn: "The fair is on Sunday at school. The ticket is five. There are many things.",
          midWhy: "No formal invitation, vague 'many things' (أشياء كثيرة), and no future verb forms.",
          topLabel: "Band 7–8 (Full Marks)",
          topAr: "يَسُرُّنِي أَنْ أَدْعُوَكُمْ إِلَى الْمَعْرِضِ الْخَيْرِيِّ الَّذِي سَيُفْتَتَحُ يَوْمَ الْأَحَدِ الْقَادِمِ السَّاعَةَ الْعَاشِرَةَ صَبَاحاً فِي قَاعَةِ الْمَدْرَسَةِ. سِعْرُ التَّذْكِرَةِ خَمْسَةُ جُنَيْهَاتٍ، وَسَنَعْرِضُ كُتُباً وَحَلْوَيَاتٍ عَرَبِيَّةً لِمُسَاعَدَةِ الْفُقَرَاءِ.",
          topEn: "I am pleased to invite you to the charity fair which will open next Sunday at 10:00 am in the school hall. The ticket price is five pounds, and we will display books and Arabic sweets to help the poor.",
          topWhy: "Sustained formal tone, all 4 bullets clearly answered with specific items, accurate future verbs."
        }
      },
      model: {
        wordCount: 43,
        paragraphs: [
          { ar: "إِلَى السَّيِّدِ رَئِيسِ الْمُؤَسَّسَةِ: تَحِيَّةً طَيِّبَةً،", en: "To the Head of the Organisation, kind greetings.", tags: ["Formal Opening"] },
          { ar: "يَسُرُّنِي أَنْ أَدْعُوَكُمْ إِلَى الْمَعْرِضِ الْخَيْرِيِّ الَّذِي سَيَبْدَأُ يَوْمَ الْأَحَدِ الْقَادِمِ فِي السَّاعَةِ الْعَاشِرَةِ صَبَاحاً فِي قَاعَةِ الْمَدْرَسَةِ الْكَبِيرَةِ.", en: "I am pleased to invite you to the charity fair which will start next Sunday at ten o'clock in the morning in the large school hall.", tags: ["Bullet 1", "Bullet 2", "Future"] },
          { ar: "سِعْرُ تَذْكِرَةِ الدُّخُولِ خَمْسَةُ جُنَيْهَاتٍ فَقَطْ، وَسَنَعْرِضُ هَذِهِ السَّنَةَ كُتُباً وَمَلَابِسَ وَحَلْوَيَاتٍ عَرَبِيَّةً لِمُسَاعَدَةِ الْفُقَرَاءِ. مَعَ الشُّكْرِ الْجَزِيلِ.", en: "The entry ticket price is only five pounds, and this year we will display books, clothes, and Arabic sweets to help the poor. With many thanks.", tags: ["Bullet 3", "Bullet 4", "Formal Closing"] }
        ],
        enTranslation: "To the Head of the Organisation, kind greetings. I am pleased to invite you to the charity fair which will start next Sunday at ten o'clock in the morning in the large school hall. The entry ticket price is only five pounds, and this year we will display books, clothes, and Arabic sweets to help the poor. With many thanks.",
        bandNote: "Hits 8/8 C&C & 8/8 LK&A: formal invitation sustained, all 4 bullets developed beyond the prompt, accurate present & future references, 47 Arabic words."
      },
      markScheme: {
        summary: "16 marks total: Communication & Content (8 marks) + Linguistic Knowledge & Accuracy (8 marks). Formal register required; approx. 40–50 words.",
        grids: [F_Q2_CC_GRID, F_Q2_LKA_GRID]
      },
      tip: "<strong>Examiner Tip (Q2b):</strong> Notice the task asks you to <strong>invite</strong> the charity president (تَدْعُوهُ إِلَى الْمُشَارَكَةِ) — include a polite formal invitation line like <strong>يَسُرُّنِي أَنْ أَدْعُوَكُمْ</strong> right at the start."
    },

    /* ========================================================================
       QUESTION 3(a) — Going to the cinema (20 marks · 80–90 words · Overlap)
       ======================================================================== */
    {
      id: "q3a",
      group: "Q3",
      groupTitle: "Question 3 · Extended Informal Writing (Choose either 3(a) or 3(b))",
      groupSub: "20 marks · 80–90 words · Informal register (Higher Q1 overlap)",
      shortLabel: "3(a)",
      label: "Question 3(a)",
      marks: 20,
      ao: "AO4 · Writing (12 C&C + 8 LK&A)",
      register: "Informal",
      topicCode: "T1",
      topicName: "Identity & Culture · Cinema",
      type: "Informal Email · 80–90 words",
      choiceNote: "Choose either Question 3(a) or Question 3(b). Both options are included below for full revision.",
      englishTitle: "Going to the cinema",
      wordMin: 80,
      wordMax: 90,
      arScenario: "أَنْتَ تُرِيدُ أَنْ تَشْتَرِيَ تَذَاكِرَ لِفِيلْمٍ مَشْهُورٍ وَتُرِيدُ أَنْ تَذْهَبَ لِحُضُورِهِ مَعَ صَدِيقِكَ عُثْمَانَ.",
      arTask: "اُكْتُبْ بَرِيداً إِلِكْتُرُونِيّاً غَيْرَ رَسْمِيٍّ لِصَدِيقِكَ عُثْمَانَ تَدْعُوهُ فِيهِ لِلْحُضُورِ.",
      arBulletIntro: "يَجِبُ أَنْ يَحْتَوِيَ هَذَا الْبَرِيدُ الْإِلِكْتُرُونِيُّ عَلَى النِّقَاطِ التَّالِيَةِ:",
      arBullets: [
        "اِسْمُ الْفِيلْمِ وَيَوْمُ الْعَرْضِ",
        "كَيْفَ سَمِعْتَ عَنْ هَذَا الْفِيلْمِ",
        "لِمَاذَا تُحِبُّ أَنْ تَذْهَبَ إِلَى السِّينَمَا",
        "مَاذَا سَتَفْعَلُ بَعْدَ مُشَاهَدَةِ الْفِيلْمِ."
      ],
      arWordInstruction: "اُكْتُبْ مَا بَيْنَ 80 – 90 كَلِمَةً بِاللُّغَةِ الْعَرَبِيَّةِ.",
      workspaceChecklist: [
        "Informal greeting to Othman",
        "B1: Film name + showing day",
        "B2: How you heard (Past)",
        "B3: Why you like cinema (Present + Opinion)",
        "B4: Plans after film (Future)",
        "3 tenses + connectives · 80–90 words"
      ],
      plan: {
        targetBand: "Band 10–12 (C&C) + Band 7–8 (LK&A)",
        questionTranslation: [
          { role: "Scenario", ar: "أَنْتَ تُرِيدُ أَنْ تَشْتَرِيَ تَذَاكِرَ لِفِيلْمٍ مَشْهُورٍ وَتُرِيدُ أَنْ تَذْهَبَ لِحُضُورِهِ مَعَ صَدِيقِكَ عُثْمَانَ.", en: "You want to buy tickets for a famous film and you want to go and see it with your friend Othman." },
          { role: "Task", ar: "اُكْتُبْ بَرِيداً إِلِكْتُرُونِيّاً غَيْرَ رَسْمِيٍّ لِصَدِيقِكَ عُثْمَانَ تَدْعُوهُ فِيهِ لِلْحُضُورِ.", en: "Write an informal email to your friend Othman inviting him to attend." },
          { role: "Intro", ar: "يَجِبُ أَنْ يَحْتَوِيَ هَذَا الْبَرِيدُ الْإِلِكْتُرُونِيُّ عَلَى النِّقَاطِ التَّالِيَةِ:", en: "This email must include the following points:" },
          { role: "Bullet 1", ar: "اِسْمُ الْفِيلْمِ وَيَوْمُ الْعَرْضِ", en: "The name of the film and the day of the showing" },
          { role: "Bullet 2", ar: "كَيْفَ سَمِعْتَ عَنْ هَذَا الْفِيلْمِ", en: "How you heard about this film" },
          { role: "Bullet 3", ar: "لِمَاذَا تُحِبُّ أَنْ تَذْهَبَ إِلَى السِّينَمَا", en: "Why you like going to the cinema" },
          { role: "Bullet 4", ar: "مَاذَا سَتَفْعَلُ بَعْدَ مُشَاهَدَةِ الْفِيلْمِ.", en: "What you will do after watching the film." },
          { role: "Length", ar: "اُكْتُبْ مَا بَيْنَ 80 – 90 كَلِمَةً بِاللُّغَةِ الْعَرَبِيَّةِ.", en: "Write between 80–90 words in Arabic." }
        ],
        registerGuide: "Write an <strong>informal email</strong> to your friend Othman (أَهْلاً عُثْمَان / كَيْفَ حَالُكَ؟). This is the highest-mark question on the Foundation paper (20 marks) — include <strong>past, present, and future</strong> tenses and justify your opinion.",
        bullets: [
          {
            heading: "Bullet 1 · Film & Day",
            tense: "Present / Future",
            arPrompt: "اِسْمُ الْفِيلْمِ وَيَوْمُ الْعَرْضِ",
            enGuide: "Name the film and give the day/time of the showing, inviting Othman.",
            ideas: "«أَسْرَارُ الصَّحْرَاءِ» (Secrets of the Desert), next Saturday evening at 7 pm."
          },
          {
            heading: "Bullet 2 · How You Heard",
            tense: "Past Tense",
            arPrompt: "كَيْفَ سَمِعْتَ عَنْ هَذَا الْفِيلْمِ",
            enGuide: "Use clear past-tense verbs to say how you heard about it.",
            ideas: "Watched an exciting trailer on social media yesterday; my older brother recommended it."
          },
          {
            heading: "Bullet 3 · Why You Love Cinema",
            tense: "Present + Opinion",
            arPrompt: "لِمَاذَا تُحِبُّ أَنْ تَذْهَبَ إِلَى السِّينَمَا",
            enGuide: "Give a justified opinion on why you enjoy going to the cinema.",
            ideas: "Giant screen, exciting atmosphere with friends, much better than watching at home."
          },
          {
            heading: "Bullet 4 · After the Film",
            tense: "Future Tense",
            arPrompt: "مَاذَا سَتَفْعَلُ بَعْدَ مُشَاهَدَةِ الْفِيلْمِ",
            enGuide: "Explain your post-film plans using سَـ.",
            ideas: "Go to a nearby Arab restaurant for dinner and discuss the story."
          }
        ],
        vocab: [
          { ar: "أَدْعُوكَ لِحُضُورِ", en: "I invite you to attend" },
          { ar: "فِيلْمٌ مَشْهُورٌ جِدّاً", en: "a very famous film" },
          { ar: "يَوْمُ السَّبْتِ الْقَادِمِ", en: "next Saturday" },
          { ar: "شَاهَدْتُ إِعْلَاناً مُشَوِّقاً", en: "I watched an exciting trailer" },
          { ar: "وَسَائِلُ التَّوَاصُلِ الِاجْتِمَاعِيِّ", en: "social media" },
          { ar: "الشَّاشَةُ الْعِمْلَاقَةُ", en: "the giant screen" },
          { ar: "الْأَجْوَاءُ الْحَمَاسِيَّةُ", en: "the exciting atmosphere" },
          { ar: "مَطْعَمٌ عَرَبِيٌّ قَرِيبٌ", en: "a nearby Arab restaurant" },
          { ar: "سَنَتَنَاوَلُ الْعَشَاءَ", en: "we will have dinner" },
          { ar: "سَنُنَاقِشُ أَحْدَاثَ الْقِصَّةِ", en: "we will discuss the story's events" }
        ],
        grammar: [
          {
            title: "Three Time Frames (Past + Present + Future)",
            band: "Band 7–8 LK&A",
            note: "Use سَمِعْتُ / شَاهَدْتُ (past), أُحِبُّ (present), and سَنَذْهَبُ (future) clearly.",
            ar: "سَمِعْتُ عَنْهُ أَمْسِ، وَأُحِبُّ السِّينَمَا، وَبَعْدَ الْفِيلْمِ سَنَذْهَبُ إِلَى مَطْعَمٍ.",
            en: "I heard about it yesterday, I love cinema, and after the film we will go to a restaurant."
          },
          {
            title: "Opinion + Reason with لِأَنَّ and Comparative",
            band: "Band 10–12 C&C",
            note: "Justify your opinion with لِأَنَّ and compare using أَفْضَلُ مِنْ.",
            ar: "السِّينَمَا أَفْضَلُ بِكَثِيرٍ مِنَ الْمُشَاهَدَةِ فِي الْبَيْتِ لِأَنَّ الشَّاشَةَ كَبِيرَةٌ.",
            en: "The cinema is much better than watching at home because the screen is big."
          },
          {
            title: "Informal Suggestion (مَا رَأْيُكَ أَنْ + Verb؟)",
            band: "Band 10–12 C&C",
            note: "Direct, chatty question to invite your friend naturally.",
            ar: "مَا رَأْيُكَ أَنْ نَذْهَبَ مَعاً إِلَى السِّينَمَا يَوْمَ السَّبْتِ الْقَادِمِ؟",
            en: "What do you think about going together to the cinema next Saturday?"
          },
          {
            title: "Past Time Marker + Relative Clause (الَّذِي)",
            band: "Band 7–8 LK&A",
            note: "Connect how you heard about the film smoothly using الَّذِي.",
            ar: "شَاهَدْتُ إِعْلَانَ الْفِيلْمِ الْجَدِيدِ الَّذِي أَعْجَبَ كُلَّ أَصْدِقَائِي.",
            en: "I watched the trailer for the new film which impressed all my friends."
          }
        ],
        upgrade: {
          midLabel: "Band 4–6 C&C",
          midAr: "أُحِبُّ السِّينَمَا لِأَنَّهَا جَمِيلَةٌ. بَعْدَ الْفِيلْمِ نَأْكُلُ طَعَاماً.",
          midEn: "I like the cinema because it is nice. After the film we eat food.",
          midWhy: "Basic adjective (جَمِيلَة) and missing future marker سَـ on the last verb.",
          topLabel: "Band 10–12 C&C",
          topAr: "أُحِبُّ الذَّهَابَ إِلَى السِّينَمَا كَثِيراً لِأَنَّ الشَّاشَةَ الْعِمْلَاقَةَ وَالْأَجْوَاءَ الْحَمَاسِيَّةَ أَفْضَلُ مِنَ الْبَيْتِ. بَعْدَ الْفِيلْمِ سَنَذْهَبُ إِلَى مَطْعَمٍ عَرَبِيٍّ قَرِيبٍ لِتَنَاوُلِ الْعَشَاءِ.",
          topEn: "I love going to the cinema very much because the giant screen and exciting atmosphere are better than home. After the film we will go to a nearby Arabic restaurant to have dinner.",
          topWhy: "Expanded opinion with comparative, clear future verb (سَنَذْهَبُ), and natural linking."
        }
      },
      model: {
        wordCount: 84,
        paragraphs: [
          { ar: "أَهْلاً عَزِيزِي عُثْمَانَ، كَيْفَ حَالُكَ؟ أَتَمَنَّى أَنْ تَكُونَ بِخَيْرٍ.", en: "Hi dear Othman, how are you? I hope you are well.", tags: ["Informal Register"] },
          { ar: "أُرِيدُ أَنْ أَدْعُوَكَ لِمُشَاهَدَةِ فِيلْمٍ عَرَبِيٍّ مَشْهُورٍ جِدّاً اسْمُهُ «أَسْرَارُ الصَّحْرَاءِ» يَوْمَ السَّبْتِ الْقَادِمِ مَسَاءً فِي السَّاعَةِ السَّابِعَةِ.", en: "I want to invite you to watch a very famous Arabic film called 'Secrets of the Desert' next Saturday evening at seven o'clock.", tags: ["Bullet 1", "Subjunctive أَنْ"] },
          { ar: "لَقَدْ سَمِعْتُ عَنْهُ أَمْسِ عِنْدَمَا شَاهَدْتُ إِعْلَاناً مُشَوِّقاً عَلَى وَسَائِلِ التَّوَاصُلِ الِاجْتِمَاعِيِّ، كَمَا نَصَحَنِي بِهِ أَخِي الْأَكْبَرُ.", en: "I heard about it yesterday when I watched an exciting trailer on social media, and my older brother also recommended it to me.", tags: ["Bullet 2", "Past Tense", "Connective كَمَا"] },
          { ar: "كَمَا تَعْلَمُ، أُحِبُّ الذَّهَابَ إِلَى السِّينَمَا كَثِيراً لِأَنَّ الشَّاشَةَ الْعِمْلَاقَةَ وَالْأَجْوَاءَ الْحَمَاسِيَّةَ مَعَ الْأَصْدِقَاءِ أَفْضَلُ بِكَثِيرٍ مِنَ الْمُشَاهَدَةِ فِي الْبَيْتِ.", en: "As you know, I really love going to the cinema because the giant screen and the exciting atmosphere with friends are much better than watching at home.", tags: ["Bullet 3", "Justified Opinion", "Comparative"] },
          { ar: "بَعْدَ انْتِهَاءِ الْفِيلْمِ، سَنَذْهَبُ إِلَى مَطْعَمٍ عَرَبِيٍّ قَرِيبٍ لِتَنَاوُلِ الْعَشَاءِ وَسَنُنَاقِشُ أَحْدَاثَ الْقِصَّةِ.", en: "After the film ends, we will go to a nearby Arab restaurant to have dinner and we will discuss the events of the story.", tags: ["Bullet 4", "Future Tense"] },
          { ar: "هَلْ تُرِيدُ أَنْ تَأْتِيَ مَعِي؟ أَرَاكَ قَرِيباً!", en: "Do you want to come with me? See you soon!", tags: ["Informal Closing"] }
        ],
        enTranslation: "Hi dear Othman, how are you? I hope you are well. I want to invite you to watch a very famous Arabic film called 'Secrets of the Desert' next Saturday evening at seven o'clock. I heard about it yesterday when I watched an exciting trailer on social media, and my older brother also recommended it to me. As you know, I really love going to the cinema because the giant screen and the exciting atmosphere with friends are much better than watching at home. After the film ends, we will go to a nearby Arab restaurant to have dinner and we will discuss the events of the story. Do you want to come with me? See you soon!",
        bandNote: "Hits 12/12 C&C & 8/8 LK&A: all 4 bullets expanded, consistent friendly register to Othman, past/present/future handled accurately, 84 Arabic words."
      },
      markScheme: {
        summary: "20 marks total: Communication & Content (12 marks) + Linguistic Knowledge & Accuracy (8 marks). Informal register required; approx. 80–90 words.",
        grids: [F_Q3_CC_GRID, F_Q3_LKA_GRID]
      },
      tip: "<strong>Examiner Tip (Q3a):</strong> This is the crossover question shared with Higher Tier — covering all 4 bullets with <strong>past, present, and future</strong> tenses unlocks the very highest Foundation grades (Grade 4/5)!"
    },

    /* ========================================================================
       QUESTION 3(b) — Looking after my dog (20 marks · 80–90 words · Overlap)
       ======================================================================== */
    {
      id: "q3b",
      group: "Q3",
      shortLabel: "3(b)",
      label: "Question 3(b)",
      marks: 20,
      ao: "AO4 · Writing (12 C&C + 8 LK&A)",
      register: "Informal",
      topicCode: "T1",
      topicName: "Identity & Culture · Pets & Travel",
      type: "Informal Message · 80–90 words",
      choiceNote: "Alternative to Question 3(a). In the exam, answer only 3(a) OR 3(b).",
      englishTitle: "Looking after my dog",
      wordMin: 80,
      wordMax: 90,
      arScenario: "أَنْتَ تَطْلُبُ مِنْ جَارَتِكَ أَنْ تَهْتَمَّ بِكَلْبِكَ خِلَالَ سَفَرِكَ فِي إِجَازَةٍ قَصِيرَةٍ.",
      arTask: "اُكْتُبْ رِسَالَةً إِلِكْتُرُونِيَّةً غَيْرَ رَسْمِيَّةٍ إِلَى جَارَتِكَ تُخْبِرُهَا فِيهَا عَنْ بَعْضِ الْمَعْلُومَاتِ.",
      arBulletIntro: "يَجِبُ أَنْ تَحْتَوِيَ هَذِهِ الرِّسَالَةُ عَلَى النِّقَاطِ التَّالِيَةِ:",
      arBullets: [
        "وَجَبَاتُ طَعَامِ الْكَلْبِ",
        "مَنِ الَّذِي اهْتَمَّ بِهِ مِنْ قَبْلُ",
        "لِمَاذَا تُحِبُّ كَلْبَكَ",
        "مَتَى سَتَرْجِعُ مِنَ السَّفَرِ."
      ],
      arWordInstruction: "اُكْتُبْ مَا بَيْنَ 80 – 90 كَلِمَةً بِاللُّغَةِ الْعَرَبِيَّةِ.",
      workspaceChecklist: [
        "Informal feminine address to neighbour (جَارَتِي)",
        "B1: Dog's meals (Present)",
        "B2: Who looked after him before (Past)",
        "B3: Why you love your dog (Present + Opinion)",
        "B4: When you will return (Future)",
        "3 tenses + connectives · 80–90 words"
      ],
      plan: {
        targetBand: "Band 10–12 (C&C) + Band 7–8 (LK&A)",
        questionTranslation: [
          { role: "Scenario", ar: "أَنْتَ تَطْلُبُ مِنْ جَارَتِكَ أَنْ تَهْتَمَّ بِكَلْبِكَ خِلَالَ سَفَرِكَ فِي إِجَازَةٍ قَصِيرَةٍ.", en: "You are asking your (female) neighbour to look after your dog while you travel on a short holiday." },
          { role: "Task", ar: "اُكْتُبْ رِسَالَةً إِلِكْتُرُونِيَّةً غَيْرَ رَسْمِيَّةٍ إِلَى جَارَتِكَ تُخْبِرُهَا فِيهَا عَنْ بَعْضِ الْمَعْلُومَاتِ.", en: "Write an informal email/message to your (female) neighbour telling her some information." },
          { role: "Intro", ar: "يَجِبُ أَنْ تَحْتَوِيَ هَذِهِ الرِّسَالَةُ عَلَى النِّقَاطِ التَّالِيَةِ:", en: "This message must include the following points:" },
          { role: "Bullet 1", ar: "وَجَبَاتُ طَعَامِ الْكَلْبِ", en: "The dog's meals (food)" },
          { role: "Bullet 2", ar: "مَنِ الَّذِي اهْتَمَّ بِهِ مِنْ قَبْلُ", en: "Who looked after him before" },
          { role: "Bullet 3", ar: "لِمَاذَا تُحِبُّ كَلْبَكَ", en: "Why you love your dog" },
          { role: "Bullet 4", ar: "مَتَى سَتَرْجِعُ مِنَ السَّفَرِ.", en: "When you will return from the trip." },
          { role: "Length", ar: "اُكْتُبْ مَا بَيْنَ 80 – 90 كَلِمَةً بِاللُّغَةِ الْعَرَبِيَّةِ.", en: "Write between 80–90 words in Arabic." }
        ],
        registerGuide: "Write a warm <strong>informal email</strong> to your <strong>female neighbour (جَارَتِكِ)</strong> using feminine singular pronouns (عَزِيزَتِي، شُكْراً لَكِ). Include past, present, and future tenses.",
        bullets: [
          {
            heading: "Bullet 1 · Dog's Meals",
            tense: "Present Tense",
            arPrompt: "وَجَبَاتُ طَعَامِ الْكَلْبِ",
            enGuide: "Describe what and when your dog eats each day.",
            ideas: "Two meals a day: dry food in the morning, meat in the evening, plus fresh clean water."
          },
          {
            heading: "Bullet 2 · Who Looked After Him Before",
            tense: "Past Tense",
            arPrompt: "مَنِ الَّذِي اهْتَمَّ بِهِ مِنْ قَبْلُ",
            enGuide: "Use past tense to say who cared for him previously.",
            ideas: "Last year my cousin Tariq looked after him when I travelled, but he has exams now."
          },
          {
            heading: "Bullet 3 · Why You Love Your Dog",
            tense: "Present + Opinion",
            arPrompt: "لِمَاذَا تُحِبُّ كَلْبَكَ",
            enGuide: "Explain why you love him with adjectives and examples.",
            ideas: "Clever, loyal, plays with me after school and relieves my tiredness."
          },
          {
            heading: "Bullet 4 · When You Will Return",
            tense: "Future Tense",
            arPrompt: "مَتَى سَتَرْجِعُ مِنَ السَّفَرِ",
            enGuide: "Give your return day in the future tense and thank her.",
            ideas: "I will return next Sunday evening and bring you a lovely souvenir gift."
          }
        ],
        vocab: [
          { ar: "جَارَتِي الطَّيِّبَةُ", en: "my kind (female) neighbour" },
          { ar: "أَشْكُرُكِ كَثِيراً", en: "I thank you (f.) very much" },
          { ar: "وَجْبَتَيْنِ يَوْمِيّاً", en: "two meals daily" },
          { ar: "الطَّعَامُ الْجَافُّ", en: "dry food" },
          { ar: "مَاءٌ نَظِيفٌ", en: "clean water" },
          { ar: "فِي الْعَامِ الْمَاضِي", en: "last year" },
          { ar: "اِهْتَمَّ بِهِ ابْنُ عَمِّي", en: "my cousin looked after him" },
          { ar: "ذَكِيٌّ وَوَفِيٌّ جِدّاً", en: "very clever and loyal" },
          { ar: "سَأَرْجِعُ مِنَ السَّفَرِ", en: "I will return from the trip" },
          { ar: "هَدِيَّةٌ تَذْكَارِيَّةٌ", en: "a souvenir gift" }
        ],
        grammar: [
          {
            title: "Feminine Address (ـكِ) to جَارَتِي",
            band: "Band 7–8 LK&A",
            note: "Match feminine pronouns consistently: أَشْكُرُكِ، لَكِ، قَبُولِكِ.",
            ar: "أَشْكُرُكِ كَثِيراً وَسَأُحْضِرُ لَكِ هَدِيَّةً جَمِيلَةً.",
            en: "I thank you (f.) very much and I will bring you (f.) a lovely gift."
          },
          {
            title: "Contrast with وَلَكِنَّ",
            band: "Band 7–8 LK&A",
            note: "Great connective to link a past event to the present situation.",
            ar: "اهْتَمَّ بِهِ ابْنُ عَمِّي، وَلَكِنَّهُ مَشْغُولٌ بِالِامْتِحَانَاتِ الْآنَ.",
            en: "My cousin looked after him, but he is busy with exams now."
          },
          {
            title: "Polite Request to a Female Friend (هَلْ يُمْكِنُكِ أَنْ)",
            band: "Band 7–8 LK&A",
            note: "Remember the feminine ending ـكِ and subjunctive feminine verb (تَهْتَمِّي).",
            ar: "هَلْ يُمْكِنُكِ أَنْ تَهْتَمِّي بِكَلْبِي خِلَالَ عُطْلَةِ نِهَايَةِ الْأُسْبُوعِ؟",
            en: "Could you (f.) look after my dog during the weekend?"
          },
          {
            title: "Describing Personality & Habits (هُوَ ... وَيُحِبُّ)",
            band: "Band 10–12 C&C",
            note: "Expand your description of the dog using paired adjectives and a habit.",
            ar: "كَلْبِي هَادِئٌ وَلَطِيفٌ جِدّاً، وَيُحِبُّ اللَّعِبَ فِي الْحَدِيقَةِ كُلَّ صَبَاحٍ.",
            en: "My dog is very calm and friendly, and he loves playing in the garden every morning."
          }
        ],
        upgrade: {
          midLabel: "Band 4–6 C&C",
          midAr: "كَلْبِي يَأْكُلُ طَعَاماً. أُحِبُّ كَلْبِي لِأَنَّهُ جَمِيلٌ.",
          midEn: "My dog eats food. I love my dog because he is pretty.",
          midWhy: "Very brief with little detail or linking.",
          topLabel: "Band 10–12 C&C",
          topAr: "يَتَنَاوَلُ كَلْبِي وَجْبَتَيْنِ يَوْمِيّاً: الطَّعَامَ الْجَافَّ فِي الصَّبَاحِ وَقِطَعَ اللَّحْمِ فِي الْمَسَاءِ. أُحِبُّهُ كَثِيراً لِأَنَّهُ ذَكِيٌّ وَوَفِيٌّ جِدّاً.",
          topEn: "My dog eats two meals daily: dry food in the morning and pieces of meat in the evening. I love him very much because he is very clever and loyal.",
          topWhy: "Specific meal details, rich adjectives, smooth linked sentences."
        }
      },
      model: {
        wordCount: 84,
        paragraphs: [
          { ar: "عَزِيزَتِي جَارَتِي الطَّيِّبَةَ، أَشْكُرُكِ كَثِيراً عَلَى قَبُولِكِ الِاهْتِمَامَ بِكَلْبِي «سَامِي» خِلَالَ إِجَازَتِي الْقَصِيرَةِ.", en: "My dear kind neighbour, thank you very much for agreeing to look after my dog 'Sami' during my short holiday.", tags: ["Informal Feminine Register"] },
          { ar: "بِالنِّسْبَةِ لِطَعَامِهِ، فَهُوَ يَتَنَاوَلُ وَجْبَتَيْنِ يَوْمِيّاً: الطَّعَامَ الْجَافَّ فِي الصَّبَاحِ وَقِطَعَ اللَّحْمِ فِي الْمَسَاءِ مَعَ كُوبٍ كَبِيرٍ مِنَ الْمَاءِ النَّظِيفِ.", en: "Regarding his food, he has two meals daily: dry food in the morning and pieces of meat in the evening with a large bowl of clean water.", tags: ["Bullet 1", "Dual وَجْبَتَيْنِ"] },
          { ar: "فِي الْعَامِ الْمَاضِي، اهْتَمَّ بِهِ ابْنُ عَمِّي طَارِقٌ عِنْدَمَا سَافَرْتُ، وَلَكِنَّهُ مَشْغُولٌ بِالِامْتِحَانَاتِ الْمَدْرَسِيَّةِ الْآنَ.", en: "Last year, my cousin Tariq looked after him when I travelled, but he is busy with school exams now.", tags: ["Bullet 2", "Past Tense", "Contrast وَلَكِنَّ"] },
          { ar: "فِي الْوَاقِعِ، أُحِبُّ كَلْبِي كَثِيراً لِأَنَّهُ ذَكِيٌّ وَوَفِيٌّ جِدّاً، كَمَا أَنَّهُ يَلْعَبُ مَعِي وَيُخَفِّفُ عَنِّي التَّعَبَ بَعْدَ الْمَدْرَسَةِ.", en: "In fact, I love my dog very much because he is very clever and loyal, and he also plays with me and relieves my tiredness after school.", tags: ["Bullet 3", "Justified Opinion"] },
          { ar: "سَأَرْجِعُ مِنَ السَّفَرِ يَوْمَ الْأَحَدِ الْقَادِمِ مَسَاءً، وَسَأُحْضِرُ لَكِ هَدِيَّةً تَذْكَارِيَّةً جَمِيلَةً مِنْ رِحْلَتِي. شُكْراً جَزِيلاً مَرَّةً أُخْرَى!", en: "I will return from my trip next Sunday evening, and I will bring you a lovely souvenir gift from my trip. Many thanks once again!", tags: ["Bullet 4", "Future Tense"] }
        ],
        enTranslation: "My dear kind neighbour, thank you very much for agreeing to look after my dog 'Sami' during my short holiday. Regarding his food, he has two meals daily: dry food in the morning and pieces of meat in the evening with a large bowl of clean water. Last year, my cousin Tariq looked after him when I travelled, but he is busy with school exams now. In fact, I love my dog very much because he is very clever and loyal, and he also plays with me and relieves my tiredness after school. I will return from my trip next Sunday evening, and I will bring you a lovely souvenir gift from my trip. Many thanks once again!",
        bandNote: "Hits 12/12 C&C & 8/8 LK&A: consistent feminine address (ـكِ), all 4 bullets expanded, accurate past/present/future, 84 Arabic words."
      },
      markScheme: {
        summary: "20 marks total: Communication & Content (12 marks) + Linguistic Knowledge & Accuracy (8 marks). Informal register required; approx. 80–90 words.",
        grids: [F_Q3_CC_GRID, F_Q3_LKA_GRID]
      },
      tip: "<strong>Examiner Tip (Q3b):</strong> Remember <strong>جَارَتِك</strong> is a <em>female</em> neighbour, so address her with <strong>ـكِ</strong> (أَشْكُرُكِ، عَزِيزَتِي) throughout."
    },

    /* ========================================================================
       QUESTION 4 — Translation: My school (12 marks · 5 sentences · Compulsory)
       ======================================================================== */
    {
      id: "q4",
      group: "Q4",
      groupTitle: "Question 4 · Sentence Translation into Arabic (Compulsory)",
      groupSub: "12 marks · 5 sentences · Approx. 10 minutes",
      shortLabel: "Q4",
      label: "Question 4",
      marks: 12,
      ao: "AO4 · Translation (3×2m + 2×3m)",
      register: "Standard MSA",
      topicCode: "T3",
      topicName: "School · My School Translation",
      type: "5-Sentence Translation · 12 marks",
      isTranslation: true,
      timeHint: "Approx. 10 minutes",
      englishTitle: "My school",
      arInstruction: "تَرْجِمِ الْجُمَلَ التَّالِيَةَ إِلَى اللُّغَةِ الْعَرَبِيَّةِ:",
      enSentences: [
        { letter: "a", en: "I go to a small school.", marks: 2 },
        { letter: "b", en: "It has a new building with many rooms.", marks: 2 },
        { letter: "c", en: "There are science lessons for all students.", marks: 2 },
        { letter: "d", en: "Our sports fields are large and we have a beautiful swimming pool.", marks: 3 },
        { letter: "e", en: "Therefore, the headteacher decided to have a sports day this year.", marks: 3 }
      ],
      workspaceChecklist: [
        "(a) I go to a small school. (2m)",
        "(b) It has a new building with many rooms. (2m)",
        "(c) There are science lessons for all students. (2m)",
        "(d) Our sports fields are large & beautiful swimming pool. (3m)",
        "(e) Therefore, headteacher decided to have a sports day this year. (3m)"
      ],
      plan: {
        targetBand: "Full 12 / 12 marks (2/2 on a–c, 3/3 on d–e)",
        questionTranslation: [
          { role: "Task", ar: "تَرْجِمِ الْجُمَلَ التَّالِيَةَ إِلَى اللُّغَةِ الْعَرَبِيَّةِ:", en: "Translate the following sentences into Arabic:" },
          { role: "Part (a)", ar: "أَذْهَبُ إِلَى مَدْرَسَةٍ صَغِيرَةٍ.", en: "I go to a small school. (2 marks)" },
          { role: "Part (b)", ar: "لَهَا مَبْنىً جَدِيدٌ بِهِ الْكَثِيرُ مِنَ الْغُرَفِ.", en: "It has a new building with many rooms. (2 marks)" },
          { role: "Part (c)", ar: "هُنَاكَ دُرُوسُ عُلُومٍ لِجَمِيعِ الطُّلَّابِ.", en: "There are science lessons for all students. (2 marks)" },
          { role: "Part (d)", ar: "مَلَاعِبُنَا الرِّيَاضِيَّةُ كَبِيرَةٌ وَلَدَيْنَا حَمَّامُ سِبَاحَةٍ جَمِيلٌ.", en: "Our sports fields are large and we have a beautiful swimming pool. (3 marks)" },
          { role: "Part (e)", ar: "وَلِذَلِكَ قَرَّرَ مُدِيرُ الْمَدْرَسَةِ إِقَامَةَ يَوْمٍ رِيَاضِيٍّ هَذَا الْعَامَ.", en: "Therefore, the headteacher decided to have a sports day this year. (3 marks)" }
        ],
        registerGuide: "Translate each sentence <strong>individually</strong> into clear, accurate Modern Standard Arabic. Watch gender agreement carefully: <strong>مَدْرَسَة</strong> (feminine), <strong>مَبْنىً</strong> (masculine), <strong>مَلَاعِب</strong> (non-human plural → feminine singular adjective <strong>كَبِيرَة</strong>!), and past tense <strong>قَرَّرَ</strong> in (e).",
        bullets: [
          {
            heading: "(a) & (b) · School & Building",
            tense: "Present (2m + 2m)",
            arPrompt: "أَذْهَبُ إِلَى مَدْرَسَةٍ صَغِيرَةٍ / لَهَا مَبْنىً جَدِيدٌ",
            enGuide: "Match feminine مَدْرَسَة صَغِيرَة and masculine مَبْنىً جَدِيدٌ.",
            ideas: "'It has' (referring to the school) = لَهَا or فِيهَا. 'Many rooms' = غُرَفٌ كَثِيرَةٌ or الْكَثِيرُ مِنَ الْغُرَفِ."
          },
          {
            heading: "(c) · Science Lessons",
            tense: "Present (2m)",
            arPrompt: "هُنَاكَ دُرُوسُ عُلُومٍ لِجَمِيعِ الطُّلَّابِ.",
            enGuide: "'There are' = هُنَاكَ (or تُوجَدُ). 'For all students' = لِجَمِيعِ الطُّلَّابِ or لِكُلِّ الطُّلَّابِ.",
            ideas: "Science lessons = دُرُوسُ عُلُومٍ / حِصَصُ عُلُومٍ."
          },
          {
            heading: "(d) · Sports Fields & Pool",
            tense: "Present (3m)",
            arPrompt: "مَلَاعِبُنَا الرِّيَاضِيَّةُ كَبِيرَةٌ وَلَدَيْنَا مَسْبَحٌ جَمِيلٌ.",
            enGuide: "Non-human plural مَلَاعِبُنَا takes feminine singular adjectives (الرِّيَاضِيَّةُ كَبِيرَةٌ).",
            ideas: "We have = لَدَيْنَا / عِنْدَنَا. Swimming pool = حَمَّامُ سِبَاحَةٍ or مَسْبَحٌ (masculine → جَمِيلٌ)."
          },
          {
            heading: "(e) · Headteacher's Decision",
            tense: "Past Tense (3m)",
            arPrompt: "وَلِذَلِكَ قَرَّرَ مُدِيرُ الْمَدْرَسَةِ إِقَامَةَ يَوْمٍ رِيَاضِيٍّ هَذَا الْعَامَ.",
            enGuide: "Don't forget 'Therefore' (لِذَلِكَ / لِهَذَا) and past tense 'decided' (قَرَّرَ).",
            ideas: "Headteacher = مُدِيرُ الْمَدْرَسَةِ. To have/hold a sports day = إِقَامَةَ يَوْمٍ رِيَاضِيٍّ / تَنْظِيمَ يَوْمٍ رِيَاضِيٍّ. This year = هَذَا الْعَامَ / هَذِهِ السَّنَةَ."
          }
        ],
        vocab: [
          { ar: "مَدْرَسَةٌ صَغِيرَةٌ", en: "a small school" },
          { ar: "مَبْنىً جَدِيدٌ", en: "a new building" },
          { ar: "غُرَفٌ كَثِيرَةٌ", en: "many rooms" },
          { ar: "دُرُوسُ عُلُومٍ", en: "science lessons" },
          { ar: "لِجَمِيعِ الطُّلَّابِ", en: "for all students" },
          { ar: "مَلَاعِبُنَا الرِّيَاضِيَّةُ", en: "our sports fields" },
          { ar: "حَمَّامُ سِبَاحَةٍ / مَسْبَحٌ", en: "a swimming pool" },
          { ar: "لِذَلِكَ / لِهَذَا", en: "therefore" },
          { ar: "قَرَّرَ مُدِيرُ الْمَدْرَسَةِ", en: "the headteacher decided" },
          { ar: "إِقَامَةُ يَوْمٍ رِيَاضِيٍّ هَذَا الْعَامَ", en: "to hold a sports day this year" }
        ],
        grammar: [
          {
            title: "Non-Human Plural Rule: مَلَاعِبُنَا كَبِيرَةٌ",
            band: "3 / 3 Marks",
            note: "Because مَلَاعِب (fields) is a non-human plural, BOTH adjectives MUST be feminine singular: الرِّيَاضِيَّةُ كَبِيرَةٌ.",
            ar: "مَلَاعِبُنَا الرِّيَاضِيَّةُ كَبِيرَةٌ وَلَدَيْنَا مَسْبَحٌ جَمِيلٌ.",
            en: "Our sports fields are large and we have a beautiful swimming pool."
          },
          {
            title: "Past Verb + Idafa Subject (VSO Word Order)",
            band: "3 / 3 Marks",
            note: "In (e), start with connector لِذَلِكَ + past verb قَرَّرَ + subject مُدِيرُ الْمَدْرَسَةِ.",
            ar: "لِذَلِكَ قَرَّرَ مُدِيرُ الْمَدْرَسَةِ إِقَامَةَ يَوْمٍ رِيَاضِيٍّ هَذَا الْعَامَ.",
            en: "Therefore, the headteacher decided to hold a sports day this year."
          },
          {
            title: "Expressing 'We have' (لَدَيْنَا / عِنْدَنَا)",
            band: "2 / 2 Marks",
            note: "Arabic does not use a verb for 'have' — use لَدَيْنَا or عِنْدَنَا followed by an indefinite noun.",
            ar: "لَدَيْنَا مَسْبَحٌ جَمِيلٌ وَصَالَةٌ رِيَاضِيَّةٌ كَبِيرَةٌ.",
            en: "We have a beautiful swimming pool and a large sports hall."
          },
          {
            title: "Possessive Suffixes (مَدْرَسَتِي / مَلَاعِبُنَا)",
            band: "2 / 2 Marks",
            note: "Watch the switch from 'my' (ـي) to 'our' (ـنَا) and open ة into ت when attaching suffixes.",
            ar: "مَدْرَسَتِي قَرِيبَةٌ مِنْ بَيْتِي وَفُصُولُنَا نَظِيفَةٌ وَوَاسِعَةٌ.",
            en: "My school is near my house and our classrooms are clean and spacious."
          }
        ],
        upgrade: {
          midLabel: "Partial Credit (1–2m)",
          midAr: "مَلَاعِبُنَا كَبِيرُونَ. مُدِيرٌ يُقَرِّرُ يَوْمَ رِيَاضَةٍ.",
          midEn: "Our fields are big (wrong human plural). A manager decides a sport day.",
          midWhy: "Wrong plural agreement (كَبِيرُونَ), present tense instead of past (يُقَرِّرُ instead of قَرَّرَ), missing 'therefore' and 'this year'.",
          topLabel: "Full Marks (3/3)",
          topAr: "مَلَاعِبُنَا الرِّيَاضِيَّةُ كَبِيرَةٌ وَلَدَيْنَا مَسْبَحٌ جَمِيلٌ. وَلِذَلِكَ قَرَّرَ مُدِيرُ الْمَدْرَسَةِ إِقَامَةَ يَوْمٍ رِيَاضِيٍّ هَذَا الْعَامَ.",
          topEn: "Our sports fields are large and we have a beautiful swimming pool. Therefore, the headteacher decided to hold a sports day this year.",
          topWhy: "Every word translated accurately, feminine singular for non-human plural, correct past tense قَرَّرَ."
        }
      },
      model: {
        wordCount: 37,
        paragraphs: [
          { ar: "(أ) أَذْهَبُ إِلَى مَدْرَسَةٍ صَغِيرَةٍ.", en: "(a) I go to a small school.", tags: ["2 / 2 marks"] },
          { ar: "(ب) لَهَا مَبْنىً جَدِيدٌ بِهِ الْكَثِيرُ مِنَ الْغُرَفِ.", en: "(b) It has a new building with many rooms.", tags: ["2 / 2 marks"] },
          { ar: "(ج) هُنَاكَ دُرُوسُ عُلُومٍ لِجَمِيعِ الطُّلَّابِ.", en: "(c) There are science lessons for all students.", tags: ["2 / 2 marks"] },
          { ar: "(د) مَلَاعِبُنَا الرِّيَاضِيَّةُ كَبِيرَةٌ وَلَدَيْنَا حَمَّامُ سِبَاحَةٍ جَمِيلٌ.", en: "(d) Our sports fields are large and we have a beautiful swimming pool.", tags: ["3 / 3 marks"] },
          { ar: "(هـ) وَلِذَلِكَ قَرَّرَ مُدِيرُ الْمَدْرَسَةِ إِقَامَةَ يَوْمٍ رِيَاضِيٍّ هَذَا الْعَامَ.", en: "(e) Therefore, the headteacher decided to have a sports day this year.", tags: ["3 / 3 marks"] }
        ],
        enTranslation: "(a) I go to a small school. (b) It has a new building with many rooms. (c) There are science lessons for all students. (d) Our sports fields are large and we have a beautiful swimming pool. (e) Therefore, the headteacher decided to have a sports day this year.",
        bandNote: "Based directly on the official Pearson Edexcel June 2025 1AA0/4F Mark Scheme example responses (page 16), fully vocalised."
      },
      markScheme: {
        summary: "12 marks total: 2 marks each for sentences (a), (b), (c) and 3 marks each for sentences (d), (e).",
        grids: [F_Q4_2M_GRID, F_Q4_3M_GRID],
        officialExamples: [
          { part: "4(a)", ar: "(أَذْهَبُ إِلَى) أَدْرُسُ فِي مَدْرَسَةٍ صَغِيرَةٍ" },
          { part: "4(b)", ar: "لَهَا مَبْنىً جَدِيدٌ بِهِ الْكَثِيرُ مِنَ الْغُرَفِ (غُرَفٌ كَثِيرَةٌ)" },
          { part: "4(c)", ar: "هُنَاكَ دُرُوسُ عُلُومٍ لِجَمِيعِ الطُّلَّابِ" },
          { part: "4(d)", ar: "مَلَاعِبُنَا الرِّيَاضِيَّةُ كَبِيرَةٌ وَلَدَيْنَا حَمَّامُ سِبَاحَةٍ (مَسْبَحٌ) جَمِيلٌ." },
          { part: "4(e)", ar: "وَلِذَلِكَ قَرَّرَ مُدِيرُ الْمَدْرَسَةِ إِقَامَةَ يَوْمٍ رِيَاضِيٍّ هَذَا الْعَامَ. / لِهَذَا خَطَّطَ مُدِيرُ الْمَدْرَسَةِ لِإِقَامَةِ مِهْرَجَانٍ رِيَاضِيٍّ هَذَا الْعَامَ." }
        ]
      },
      tip: "<strong>Examiner Tip (Q4):</strong> Watch out for the two 3-mark sentences (d) and (e): in (d) remember <strong>مَلَاعِبُنَا كَبِيرَةٌ</strong> (feminine singular for non-human plural), and in (e) don't miss <strong>لِذَلِكَ</strong> (therefore) or past tense <strong>قَرَّرَ</strong> (decided)!"
    }
  ]
};
