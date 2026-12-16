/* ============================================================================
   Pearson Edexcel GCSE (9–1) Arabic — 1AA0/4H (Higher Tier) — Summer 2023
   Full Paper Replication, Guided Band Planning, Vocab/Grammar, Models & MS
   ============================================================================ */

const H23_Q1_CC_GRID = {
  title: "Question 1: Communication and Content Mark Grid — Higher Tier (12 marks)",
  bands: [
    { mark: "0", descHTML: "No rewardable material." },
    { mark: "1–3", descHTML: "<ul><li>Communicates brief information relevant to the task with little development; straightforward opinions with limited justification; variable register.</li></ul>" },
    { mark: "4–6", descHTML: "<ul><li>Communicates information relevant to the task with occasional development; attempts to interest and give convincing opinions; register evident with inconsistencies.</li></ul>" },
    { mark: "7–9", descHTML: "<ul><li>Communicates information relevant to the task with development of some key points; some creative language and occasional uncommon language; register mostly consistent.</li></ul>" },
    { mark: "10–12", descHTML: "<ul><li><strong>Communicates information relevant to the task with some expansion of key points and ideas</strong> (all 4 bullets covered).</li><li><strong>Effective adaptation of language</strong> to narrate, inform, interest and give convincing personal opinions; frequent creative language, variety of vocabulary, some uncommon language.</li><li><strong>Appropriate use of informal register and style throughout</strong>, with minimal inconsistency.</li></ul>" }
  ]
};

const H23_Q1_LKA_GRID = {
  title: "Question 1: Linguistic Knowledge and Accuracy Mark Grid — Higher Tier (8 marks)",
  bands: [
    { mark: "0", descHTML: "No rewardable material." },
    { mark: "1–2", descHTML: "<ul><li>Straightforward grammatical structures, limited linking; variable success referring to past, present and future; errors often prevent meaning.</li></ul>" },
    { mark: "3–4", descHTML: "<ul><li>Mostly straightforward structures; occasionally extended sentences; some successful references to past, present and future; errors often hinder clarity.</li></ul>" },
    { mark: "5–6", descHTML: "<ul><li>Different straightforward structures; some extended sentences; frequently accurate language with mostly successful past, present and future references.</li></ul>" },
    { mark: "7–8", descHTML: "<ul><li><strong>Some variation of grammatical structures, occasional complex structure; frequently extended, well-linked sentences.</strong></li><li><strong>Generally accurate language and structures, including successful references to past, present and future events;</strong> occasionally errors hinder clarity.</li></ul>" }
  ]
};

const H23_Q2_CC_GRID = {
  title: "Question 2: Communication and Content Mark Grid — Higher Tier (16 marks)",
  bands: [
    { mark: "0", descHTML: "No rewardable material." },
    { mark: "1–4", descHTML: "<ul><li>Communicates occasionally detailed information with occasional justification; register with occasional inconsistency.</li></ul>" },
    { mark: "5–8", descHTML: "<ul><li>Communicates some detailed information with frequently effective development; some opinions justified; some uncommon language; register with few inconsistencies.</li></ul>" },
    { mark: "9–12", descHTML: "<ul><li>Communicates detailed information with mostly effective development; range of individual thoughts mostly justified; frequent uncommon language; predominantly appropriate register.</li></ul>" },
    { mark: "13–16", descHTML: "<ul><li><strong>Communicates detailed information relevant to the task, with consistently effective development of key points and ideas</strong> (all 4 bullets covered).</li><li><strong>Consistently effective adaptation of language</strong> to narrate, inform, interest/convince.</li><li><strong>Creative use of language to express and fully justify a wide range of individual thoughts, ideas and points of view;</strong> wide variety of vocabulary, many examples of uncommon language.</li><li><strong>Consistent use of appropriate formal register and style throughout.</strong></li></ul>" }
  ]
};

const H23_Q2_LKA_GRID = {
  title: "Question 2: Linguistic Knowledge and Accuracy Mark Grid — Higher Tier (12 marks)",
  bands: [
    { mark: "0", descHTML: "No rewardable material." },
    { mark: "1–3", descHTML: "<ul><li>Mainly straightforward structures with occasional repetitive complex language; some successful past, present and future references.</li></ul>" },
    { mark: "4–6", descHTML: "<ul><li>Some variation of structures; prolonged sequences of fluent writing; frequently successful past, present and future references.</li></ul>" },
    { mark: "7–9", descHTML: "<ul><li>Variety of structures including different examples of complex language; predominantly fluent; mostly successful past, present and future references.</li></ul>" },
    { mark: "10–12", descHTML: "<ul><li><strong>Uses a wide variety of grammatical structures, including complex language.</strong></li><li><strong>Fluent response throughout with extended, well-linked sentences.</strong></li><li><strong>Consistently accurate language and structures, consistently successful references to past, present and future events;</strong> any errors do not hinder clarity.</li></ul>" }
  ]
};

const H23_Q3_TRANS_GRID = {
  title: "Question 3: Translation Mark Grid — Higher Tier (12 marks)",
  bands: [
    { mark: "0", descHTML: "No rewardable material." },
    { mark: "1–3", descHTML: "<ul><li>Meaning of some individual words/phrases conveyed; frequent omissions or mother-tongue interference; regular errors prevent meaning.</li></ul>" },
    { mark: "4–6", descHTML: "<ul><li>Meaning partially communicated; some omissions/errors prevent meaning being conveyed.</li></ul>" },
    { mark: "7–9", descHTML: "<ul><li>Meaning mostly communicated; mostly accurate language with occasional errors hindering clarity.</li></ul>" },
    { mark: "10–12", descHTML: "<ul><li><strong>The meaning of the passage is fully communicated.</strong></li><li><strong>Consistently accurate language and structures,</strong> any errors do not hinder clarity.</li></ul>" }
  ]
};

window.PAPER_DATA = {
  id: "edexcel-1aa0-4h-jun23",
  board: "Pearson Edexcel",
  title: "GCSE Arabic — Paper 4: Writing in Arabic (Higher Tier)",
  code: "1AA0/4H",
  series: "Summer 2023",
  examDate: "Tuesday 6 June 2023 · Morning · Time allowed: 1 hour 25 minutes · No dictionary",
  refCode: "P72548A / 1AA0_4H_2023_MS",
  totalMarks: 60,

  aoBreakdown: [
    { id: "Q1", label: "Q1 · Informal Writing (80–90w)", sub: "C&C 12m + LK&A 8m · Choose 1(a) or 1(b)", marks: 20, pct: 33 },
    { id: "Q2", label: "Q2 · Formal Writing (130–150w)", sub: "C&C 16m + LK&A 12m · Choose 2(a) or 2(b)", marks: 28, pct: 47 },
    { id: "Q3", label: "Q3 · Translation (EN → AR)", sub: "Combined C&C & LK&A · Approx. 15 mins", marks: 12, pct: 20 }
  ],

  topicBreakdown: [
    { code: "T1", name: "Identity & Culture (Eid Invitation / Balanced Diet)", questions: "Q1(a) or Q1(b)", marks: 20, pct: 33 },
    { code: "T1/T3", name: "Sport & School (Tennis Club / New Library)", questions: "Q2(a) or Q2(b)", marks: 28, pct: 47 },
    { code: "T2", name: "Travel & Tourism (A Holiday in Rabat)", questions: "Q3 (Compulsory)", marks: 12, pct: 20 }
  ],

  questions: [
    /* ========================================================================
       QUESTION 1(a) — Eid invitation (20 marks · 80–90 words)
       ======================================================================== */
    {
      id: "q1a",
      group: "Q1",
      groupTitle: "Question 1 · Informal Writing (Choose either 1(a) or 1(b))",
      groupSub: "20 marks · 80–90 words · Informal register",
      shortLabel: "1(a)",
      label: "Question 1(a)",
      marks: 20,
      ao: "AO4 · Writing (12 C&C + 8 LK&A)",
      register: "Informal",
      topicCode: "T1",
      topicName: "Identity & Culture · Eid Invitation",
      type: "Informal Email Reply · 80–90 words",
      choiceNote: "Choose either Question 1(a) or Question 1(b). Both options are included below for full revision.",
      englishTitle: "Eid invitation",
      wordMin: 80,
      wordMax: 90,
      arScenario: "وَصَلَتْكَ رِسَالَةٌ إِلِكْتُرُونِيَّةٌ مِنْ صَدِيقِكَ الْعَرَبِيِّ أَحْمَدَ يَتَمَنَّى لَكَ فِيهَا عِيداً سَعِيداً وَالَّذِي يُوَافِقُ الْأُسْبُوعَ الْقَادِمَ.",
      arTask: "اُكْتُبْ رَدّاً غَيْرَ رَسْمِيٍّ إِلَى أَحْمَدَ تَدْعُوهُ فِيهِ لِزِيَارَتِكَ وَقَضَاءِ أَيَّامِ الْعِيدِ مَعَكَ.",
      arBulletIntro: "يَجِبُ أَنْ يَحْتَوِيَ هَذَا الرَّدُّ عَلَى النِّقَاطِ التَّالِيَةِ:",
      arBullets: [
        "مَا هِيَ أَهَمُّ أَشْكَالِ الِاحْتِفَالَاتِ الِاجْتِمَاعِيَّةِ الَّتِي تُقَامُ فِي الْعِيدِ",
        "مَاذَا فَعَلْتَ حَتَّى الْآنَ لِتَكُونَ جَاهِزاً لِلْعِيدِ",
        "كَيْفَ يَشْعُرُ الْأَطْفَالُ عَادَةً عِنْدَمَا تَصِلُهُمُ الْهَدَايَا وَالْأَمْوَالُ فِي الْعِيدِ",
        "كَيْفَ سَتَحْتَفِلُ بِالْعِيدِ مَعَ صَدِيقِكَ أَحْمَدَ."
      ],
      arWordInstruction: "اُكْتُبْ مَا بَيْنَ 80 – 90 كَلِمَةً بِاللُّغَةِ الْعَرَبِيَّةِ.",
      workspaceChecklist: [
        "Warm informal greeting + Eid wishes to Ahmed (أَحْمَد)",
        "Explicitly invite Ahmed to visit and spend Eid with you",
        "B1: Main social celebrations held during Eid (Present)",
        "B2: What you have done so far to prepare (Past)",
        "B3: How children usually feel when they get gifts/money",
        "B4: How you will celebrate Eid with Ahmed (Future) · 80–90w"
      ],
      plan: {
        targetBand: "Band 10–12 (C&C) + Band 7–8 (LK&A)",
        questionTranslation: [
          { role: "Scenario", ar: "وَصَلَتْكَ رِسَالَةٌ إِلِكْتُرُونِيَّةٌ مِنْ صَدِيقِكَ الْعَرَبِيِّ أَحْمَدَ يَتَمَنَّى لَكَ فِيهَا عِيداً سَعِيداً وَالَّذِي يُوَافِقُ الْأُسْبُوعَ الْقَادِمَ.", en: "You received an email from your Arab friend Ahmed wishing you a happy Eid, which falls next week." },
          { role: "Task", ar: "اُكْتُبْ رَدّاً غَيْرَ رَسْمِيٍّ إِلَى أَحْمَدَ تَدْعُوهُ فِيهِ لِزِيَارَتِكَ وَقَضَاءِ أَيَّامِ الْعِيدِ مَعَكَ.", en: "Write an informal reply to Ahmed inviting him to visit you and spend the Eid days with you." },
          { role: "Intro", ar: "يَجِبُ أَنْ يَحْتَوِيَ هَذَا الرَّدُّ عَلَى النِّقَاطِ التَّالِيَةِ:", en: "This reply must include the following points:" },
          { role: "Bullet 1", ar: "مَا هِيَ أَهَمُّ أَشْكَالِ الِاحْتِفَالَاتِ الِاجْتِمَاعِيَّةِ الَّتِي تُقَامُ فِي الْعِيدِ", en: "What the main forms of social celebrations held during Eid are" },
          { role: "Bullet 2", ar: "مَاذَا فَعَلْتَ حَتَّى الْآنَ لِتَكُونَ جَاهِزاً لِلْعِيدِ", en: "What you have done so far to be ready for Eid" },
          { role: "Bullet 3", ar: "كَيْفَ يَشْعُرُ الْأَطْفَالُ عَادَةً عِنْدَمَا تَصِلُهُمُ الْهَدَايَا وَالْأَمْوَالُ فِي الْعِيدِ", en: "How children usually feel when they receive gifts and money at Eid" },
          { role: "Bullet 4", ar: "كَيْفَ سَتَحْتَفِلُ بِالْعِيدِ مَعَ صَدِيقِكَ أَحْمَدَ.", en: "How you will celebrate Eid with your friend Ahmed." },
          { role: "Length", ar: "اُكْتُبْ مَا بَيْنَ 80 – 90 كَلِمَةً بِاللُّغَةِ الْعَرَبِيَّةِ.", en: "Write between 80–90 words in Arabic." }
        ],
        registerGuide: "Write a warm, festive <strong>informal email reply</strong> to your friend <strong>Ahmed (أَحْمَد — masculine)</strong>. Thank him for his message, invite him to spend Eid with you, and weave present, past, and future tenses smoothly.",
        bullets: [
          { heading: "Bullet 1 · Social Celebrations", tense: "Present Tense", arPrompt: "مَا هِيَ أَهَمُّ أَشْكَالِ الِاحْتِفَالَاتِ الِاجْتِمَاعِيَّةِ الَّتِي تُقَامُ فِي الْعِيدِ", enGuide: "Describe key family and community celebrations at Eid.", ideas: "Eid prayer, family visits, sharing traditional meals and sweets, and festive gatherings." },
          { heading: "Bullet 2 · Your Preparations So Far", tense: "Past Tense", arPrompt: "مَاذَا فَعَلْتَ حَتَّى الْآنَ لِتَكُونَ جَاهِزاً لِلْعِيدِ", enGuide: "Say in the past tense what you have already done to prepare.", ideas: "I bought new clothes, cleaned and decorated the house, and helped my mother bake Eid sweets." },
          { heading: "Bullet 3 · Children's Feelings", tense: "Present Tense", arPrompt: "كَيْفَ يَشْعُرُ الْأَطْفَالُ عَادَةً عِنْدَمَا تَصِلُهُمُ الْهَدَايَا وَالْأَمْوَالُ فِي الْعِيدِ", enGuide: "Describe how children feel when receiving gifts and Eidiyya.", ideas: "They feel immense joy and excitement, smile brightly, and buy toys and treats." },
          { heading: "Bullet 4 · Celebrating with Ahmed", tense: "Future Tense", arPrompt: "كَيْفَ سَتَحْتَفِلُ بِالْعِيدِ مَعَ صَدِيقِكَ أَحْمَدَ", enGuide: "Plan your Eid days with Ahmed in the future tense.", ideas: "We will attend Eid prayer, visit relatives, eat a big feast, and go out to the park together." }
        ],
        vocab: [
          { ar: "عِيدٌ مُبَارَكٌ يَا صَدِيقِي", en: "Eid Mubarak my friend" },
          { ar: "أَدْعُوكَ لِقَضَاءِ أَيَّامِ الْعِيدِ مَعِي", en: "I invite you to spend Eid with me" },
          { ar: "صَلَاةُ الْعِيدِ وَزِيَارَةُ الْأَقَارِبِ", en: "Eid prayer and visiting relatives" },
          { ar: "تَبَادُلُ التَّهَانِي وَالْحَلْوَيَاتِ", en: "exchanging greetings and sweets" },
          { ar: "اِشْتَرَيْتُ مَلَابِسَ جَدِيدَةً", en: "I bought new clothes" },
          { ar: "زَيَّنَّا الْمَنْزِلَ", en: "we decorated the house" },
          { ar: "يَشْعُرُ الْأَطْفَالُ بِفَرْحَةٍ غَامِرَةٍ", en: "children feel overwhelming joy" },
          { ar: "الْهَدَايَا وَالْعِيدِيَّةُ", en: "gifts and Eid money" },
          { ar: "سَنَتَنَاوَلُ وَلِيمَةً شَهِيَّةً", en: "we will eat a delicious feast" },
          { ar: "سَنَخْرُجُ إِلَى الْمُتَنَزَّهِ", en: "we will go out to the park" }
        ],
        grammar: [
          { title: "Warm Informal Invitation (أَدْعُوكَ لِزِيَارَتِي)", band: "Band 10–12 C&C", note: "Directly fulfils the task stem in friendly informal register.", ar: "شُكْراً عَلَى رِسَالَتِكَ يَا أَحْمَدُ، وَأَدْعُوكَ بِكُلِّ سُرُورٍ لِقَضَاءِ الْعِيدِ مَعِي!", en: "Thank you for your message Ahmed, and I gladly invite you to spend Eid with me!" },
          { title: "Past Preparations with لَقَدْ (Completed Actions)", band: "Band 7–8 LK&A", note: "Use لَقَدْ + past verbs to answer 'what have you done so far?' naturally.", ar: "لَقَدِ اشْتَرَيْتُ مَلَابِسَ جَدِيدَةً وَسَاعَدْتُ أُمِّي فِي تَحْضِيرِ حَلْوَيَاتِ الْعِيدِ.", en: "I have bought new clothes and helped my mother prepare Eid sweets." },
          { title: "Time Clause with عِنْدَمَا (When)", band: "Band 7–8 LK&A", note: "Extend Bullet 3 cleanly by linking children's feelings to receiving gifts.", ar: "يَشْعُرُ الْأَطْفَالُ بِفَرْحَةٍ كَبِيرَةٍ عِنْدَمَا يَحْصُلُونَ عَلَى الْهَدَايَا وَالْعِيدِيَّةِ.", en: "Children feel great joy when they receive gifts and Eid money." },
          { title: "Shared Future Plans (سَنَذْهَبُ ... وَسَنَقْضِي)", band: "Band 7–8 LK&A", note: "Use 1st-person plural future (سَنَـ) to describe celebrating together with Ahmed.", ar: "سَنُصَلِّي صَلَاةَ الْعِيدِ مَعاً ثُمَّ سَنَزُورُ أَقَارِبِي وَنَخْرُجُ إِلَى الْمُتَنَزَّهِ.", en: "We will pray Eid prayer together, then we will visit my relatives and go out to the park." }
        ],
        upgrade: {
          midLabel: "Band 4–6 C&C",
          midAr: "فِي الْعِيدِ نَزُورُ الْعَائِلَةَ. اِشْتَرَيْتُ مَلَابِسَ. الْأَطْفَالُ سُعَدَاءُ. سَنَأْكُلُ مَعاً.",
          midEn: "At Eid we visit the family. I bought clothes. The children are happy. We will eat together.",
          midWhy: "Brief, choppy sentences with no warmth, no invitation, and minimal development.",
          topLabel: "Band 10–12 C&C",
          topAr: "أَهْلاً صَدِيقِي أَحْمَدُ! شُكْراً عَلَى تَهْنِئَتِكَ، وَأَدْعُوكَ لِتَقْضِيَ أَيَّامَ الْعِيدِ مَعِي. لَقَدِ اشْتَرَيْتُ مَلَابِسَ جَدِيدَةً وَزَيَّنَّا الْبَيْتَ، وَعِنْدَمَا تَصِلُ الْهَدَايَا لِلْأَطْفَالِ يَشْعُرُونَ بِسَعَادَةٍ غَامِرَةٍ!",
          topEn: "Hi my friend Ahmed! Thank you for your greeting, and I invite you to spend the Eid days with me. I have bought new clothes and we decorated the house, and when gifts arrive for the children they feel overwhelming happiness!",
          topWhy: "Warm conversational tone, explicit invitation, rich past/present variety, and expressive vocabulary (سَعَادَةٍ غَامِرَةٍ)."
        }
      },
      model: {
        wordCount: 87,
        paragraphs: [
          { ar: "أَهْلاً صَدِيقِي الْعَزِيزَ أَحْمَدُ! كَيْفَ حَالُكَ وَكَيْفَ عَائِلَتُكَ؟ شُكْراً جَزِيلاً عَلَى رِسَالَتِكَ اللَّطِيفَةِ، وَأَدْعُوكَ بِكُلِّ سُرُورٍ لِزِيَارَتِي وَقَضَاءِ أَيَّامِ الْعِيدِ السَّعِيدِ مَعِي.", en: "Hi my dear friend Ahmed! How are you and how is your family? Thank you very much for your kind message, and I gladly invite you to visit me and spend the happy Eid days with me.", tags: ["Informal Register", "Invitation"] },
          { ar: "تَشْمَلُ أَهَمُّ الِاحْتِفَالَاتِ الِاجْتِمَاعِيَّةِ فِي الْعِيدِ صَلَاةَ الْعِيدِ فِي الصَّبَاحِ وَزِيَارَةَ الْأَقَارِبِ وَالْجِيرَانِ وَتَبَادُلَ التَّهَانِي وَالْحَلْوَيَاتِ الشَّعْبِيَّةِ.", en: "The main social celebrations during Eid include the Eid prayer in the morning, visiting relatives and neighbours, and exchanging greetings and traditional sweets.", tags: ["Bullet 1", "Present Tense"] },
          { ar: "وَحَتَّى الْآنَ، اشْتَرَيْتُ مَلَابِسَ جَدِيدَةً وَنَظَّفْتُ وَزَيَّنْتُ الْمَنْزِلَ وَسَاعَدْتُ أُمِّي فِي إِعْدَادِ الْكَعْكِ اللَّذِيذِ.", en: "So far, I have bought new clothes, cleaned and decorated the house, and helped my mother prepare delicious cakes.", tags: ["Bullet 2", "Past Tense"] },
          { ar: "عَادَةً يَشْعُرُ الْأَطْفَالُ بِفَرْحَةٍ غَامِرَةٍ وَحَمَاسٍ كَبِيرٍ عِنْدَمَا يَحْصُلُونَ عَلَى الْهَدَايَا الْجَمِيلَةِ وَالْعِيدِيَّةِ مِنْ أُسَرِهِمْ.", en: "Usually, children feel overwhelming joy and great excitement when they receive lovely gifts and Eid money from their families.", tags: ["Bullet 3", "عِنْدَمَا"] },
          { ar: "مَعَكَ يَا أَحْمَدُ، سَنُصَلِّي صَلَاةَ الْعِيدِ ثُمَّ سَنَتَنَاوَلُ وَلِيمَةً شَهِيَّةً فِي بَيْتِنَا وَسَنَخْرُجُ مَعَ أَصْدِقَائِنَا إِلَى الْمُتَنَزَّهِ. أَنْتَظِرُكَ بِشَوْقٍ!", en: "With you Ahmed, we will pray the Eid prayer, then we will eat a delicious feast at our house and go out with our friends to the park. I eagerly await you!", tags: ["Bullet 4", "Future Tense"] }
        ],
        enTranslation: "Hi my dear friend Ahmed! How are you and how is your family? Thank you very much for your kind message, and I gladly invite you to visit me and spend the happy Eid days with me. The main social celebrations during Eid include the Eid prayer in the morning, visiting relatives and neighbours, and exchanging greetings and traditional sweets. So far, I have bought new clothes, cleaned and decorated the house, and helped my mother prepare delicious cakes. Usually, children feel overwhelming joy and great excitement when they receive lovely gifts and Eid money from their families. With you Ahmed, we will pray the Eid prayer, then we will eat a delicious feast at our house and go out with our friends to the park. I eagerly await you!",
        bandNote: "Hits 10–12 C&C & 7–8 LK&A: warm informal reply + explicit invitation to Ahmed, all 4 bullets expanded across present/past/future, expressive vocabulary, 87 Arabic words."
      },
      markScheme: {
        summary: "20 marks total: Communication & Content (12 marks) + Linguistic Knowledge & Accuracy (8 marks). Informal register required; approx. 80–90 words.",
        grids: [H23_Q1_CC_GRID, H23_Q1_LKA_GRID]
      },
      tip: "<strong>Examiner Tip (Q1a):</strong> Don't forget the stem instruction to <em>invite Ahmed</em> (أَدْعُوكَ لِزِيَارَتِي) — and make sure Bullet 2 uses clear past tense (اشْتَرَيْتُ / سَاعَدْتُ) while Bullet 4 uses future tense (سَنُصَلِّي / سَنَخْرُجُ)."
    },

    /* ========================================================================
       QUESTION 1(b) — Balanced diet (20 marks · 80–90 words)
       ======================================================================== */
    {
      id: "q1b",
      group: "Q1",
      shortLabel: "1(b)",
      label: "Question 1(b)",
      marks: 20,
      ao: "AO4 · Writing (12 C&C + 8 LK&A)",
      register: "Informal",
      topicCode: "T1",
      topicName: "Identity & Culture · Balanced Diet",
      type: "Informal Facebook Post · 80–90 words",
      choiceNote: "Alternative to Question 1(a). In the exam, answer only 1(a) OR 1(b).",
      englishTitle: "Balanced diet",
      wordMin: 80,
      wordMax: 90,
      arScenario: "اُكْتُبْ مَوْضُوعاً غَيْرَ رَسْمِيٍّ عَلَى صَفْحَتِكَ فِي \"الْفِيسْبُوك\" تَتَحَدَّثُ فِيهِ عَنْ أَهَمِّيَّةِ الْمُحَافَظَةِ عَلَى صِحَّتِكَ بِدُونِ اتِّبَاعِ نِظَامٍ غِذَائِيٍّ صَعْبٍ.",
      arTask: "تَحَدَّثْ بِأُسْلُوبٍ غَيْرَ رَسْمِيٍّ مَعَ مُتَابِعِيكَ وَأَصْدِقَائِكَ.",
      arBulletIntro: "يَجِبُ أَنْ يَحْتَوِيَ هَذَا الْمَوْضُوعُ عَلَى النِّقَاطِ التَّالِيَةِ:",
      arBullets: [
        "تَحَدَّثْ عَنْ فَوَائِدِ الْأَكْلِ الصِّحِّيِّ",
        "تَجْرِبَتُكَ الشَّخْصِيَّةُ فِيمَا يَتَعَلَّقُ بِالْغِذَاءِ الصِّحِّيِّ",
        "كَيْفَ يُقَلِّلُ الْأَكْلُ الصِّحِّيُّ مِنْ ذَهَابِكَ لِلطَّبِيبِ مُسْتَقْبَلاً",
        "مَا رَأْيُكَ فِي مَنْ يَبْتَعِدُ عَنْ أَكْلِ اللُّحُومِ الْحَمْرَاءِ."
      ],
      arWordInstruction: "اُكْتُبْ مَا بَيْنَ 80 – 90 كَلِمَةً بِاللُّغَةِ الْعَرَبِيَّةِ.",
      workspaceChecklist: [
        "Engaging informal Facebook post opener (مَرْحَباً يَا أَصْدِقَائِي!)",
        "B1: Benefits of healthy eating (Present)",
        "B2: Your personal experience with healthy food (Past)",
        "B3: How healthy food will reduce doctor visits in future (Future)",
        "B4: Opinion on avoiding red meat + reason",
        "3 tenses + connectives · 80–90 words"
      ],
      plan: {
        targetBand: "Band 10–12 (C&C) + Band 7–8 (LK&A)",
        questionTranslation: [
          { role: "Task", ar: "اُكْتُبْ مَوْضُوعاً غَيْرَ رَسْمِيٍّ عَلَى صَفْحَتِكَ فِي \"الْفِيسْبُوك\" تَتَحَدَّثُ فِيهِ عَنْ أَهَمِّيَّةِ الْمُحَافَظَةِ عَلَى صِحَّتِكَ بِدُونِ اتِّبَاعِ نِظَامٍ غِذَائِيٍّ صَعْبٍ.", en: "Write an informal post on your Facebook page talking about the importance of looking after your health without following a difficult diet." },
          { role: "Intro", ar: "يَجِبُ أَنْ يَحْتَوِيَ هَذَا الْمَوْضُوعُ عَلَى النِّقَاطِ التَّالِيَةِ:", en: "This post must include the following points:" },
          { role: "Bullet 1", ar: "تَحَدَّثْ عَنْ فَوَائِدِ الْأَكْلِ الصِّحِّيِّ", en: "Talk about the benefits of healthy eating" },
          { role: "Bullet 2", ar: "تَجْرِبَتُكَ الشَّخْصِيَّةُ فِيمَا يَتَعَلَّقُ بِالْغِذَاءِ الصِّحِّيِّ", en: "Your personal experience regarding healthy food" },
          { role: "Bullet 3", ar: "كَيْفَ يُقَلِّلُ الْأَكْلُ الصِّحِّيُّ مِنْ ذَهَابِكَ لِلطَّبِيبِ مُسْتَقْبَلاً", en: "How healthy eating will reduce your visits to the doctor in the future" },
          { role: "Bullet 4", ar: "مَا رَأْيُكَ فِي مَنْ يَبْتَعِدُ عَنْ أَكْلِ اللُّحُومِ الْحَمْرَاءِ.", en: "What your opinion is of people who avoid eating red meat." },
          { role: "Length", ar: "اُكْتُبْ مَا بَيْنَ 80 – 90 كَلِمَةً بِاللُّغَةِ الْعَرَبِيَّةِ.", en: "Write between 80–90 words in Arabic." }
        ],
        registerGuide: "Write an upbeat, conversational <strong>informal Facebook post</strong> addressing your friends/followers (مَرْحَباً يَا أَصْدِقَائِي! هَلْ تَعْلَمُونَ...؟). Keep it engaging and cover past, present, and future tenses naturally.",
        bullets: [
          { heading: "Bullet 1 · Benefits of Healthy Eating", tense: "Present Tense", arPrompt: "تَحَدَّثْ عَنْ فَوَائِدِ الْأَكْلِ الصِّحِّيِّ", enGuide: "Explain how balanced eating boosts energy, focus, and mood without strict dieting.", ideas: "Gives energy, strengthens immunity, improves focus at school without needing a harsh diet." },
          { heading: "Bullet 2 · Personal Experience", tense: "Past Tense", arPrompt: "تَجْرِبَتُكَ الشَّخْصِيَّةُ فِيمَا يَتَعَلَّقُ بِالْغِذَاءِ الصِّحِّيِّ", enGuide: "Share a personal past change you made in your diet.", ideas: "Last year I reduced fast food and sugar and ate more fruit and vegetables, so I felt much more active." },
          { heading: "Bullet 3 · Fewer Future Doctor Visits", tense: "Future Tense", arPrompt: "كَيْفَ يُقَلِّلُ الْأَكْلُ الصِّحِّيُّ مِنْ ذَهَابِكَ لِلطَّبِيبِ مُسْتَقْبَلاً", enGuide: "Explain in the future tense how it will protect you from illness.", ideas: "In the future it will protect my body from heart disease and obesity, so I will rarely need to visit the doctor." },
          { heading: "Bullet 4 · Avoiding Red Meat", tense: "Present + Opinion", arPrompt: "مَا رَأْيُكَ فِي مَنْ يَبْتَعِدُ عَنْ أَكْلِ اللُّحُومِ الْحَمْرَاءِ", enGuide: "Give a balanced, justified opinion on people who cut out red meat.", ideas: "I respect their choice because too much red meat is unhealthy, though eating it in moderation is also fine." }
        ],
        vocab: [
          { ar: "الْمُحَافَظَةُ عَلَى الصِّحَّةِ", en: "looking after health" },
          { ar: "غِذَاءٌ صِحِّيٌّ وَمُتَوَازِنٌ", en: "healthy, balanced food" },
          { ar: "الطَّاقَةُ وَالنَّشَاطُ", en: "energy and activity" },
          { ar: "تَقْوِيَةُ الْمَنَاعَةِ", en: "strengthening immunity" },
          { ar: "الْوَجَبَاتُ السَّرِيعَةُ", en: "fast food" },
          { ar: "الْفَوَاكِهُ وَالْخَضْرَاوَاتُ", en: "fruits and vegetables" },
          { ar: "سَيَحْمِينِي مِنَ الْأَمْرَاضِ", en: "it will protect me from diseases" },
          { ar: "زِيَارَةُ الطَّبِيبِ", en: "visiting the doctor" },
          { ar: "اللُّحُومُ الْحَمْرَاءُ", en: "red meat" },
          { ar: "الِاعْتِدَالُ فِي الْأَكْلِ", en: "moderation in eating" }
        ],
        grammar: [
          { title: "Engaging Social Media Opener (مَرْحَباً يَا أَصْدِقَائِي!)", band: "Band 10–12 C&C", note: "Matches the informal Facebook-post register right from line 1.", ar: "مَرْحَباً يَا أَصْدِقَائِي! يُمْكِنُنَا الْحِفَاظُ عَلَى صِحَّتِنَا بِسُهُولَةٍ دُونَ نِظَامٍ غِذَائِيٍّ صَعْبٍ.", en: "Hello my friends! We can look after our health easily without a difficult diet." },
          { title: "Past Personal Shift (قَرَّرْتُ أَنْ ... فَشَعَرْتُ بِـ)", band: "Band 7–8 LK&A", note: "Narrate your personal experience in Bullet 2 with clear cause-and-effect.", ar: "فِي الْعَامِ الْمَاضِي قَلَّلْتُ مِنَ الْوَجَبَاتِ السَّرِيعَةِ، فَشَعَرْتُ بِنَشَاطٍ كَبِيرٍ.", en: "Last year I cut down on fast food, so I felt great energy." },
          { title: "Future Benefit (سَيَحْمِي جِسْمِي ... وَلَنْ أَحْتَاجَ)", band: "Band 7–8 LK&A", note: "Combine سَـ + لَنْ + subjunctive for strong future accuracy in Bullet 3.", ar: "فِي الْمُسْتَقْبَلِ، سَيَحْمِي جِسْمِي مِنَ الْأَمْرَاضِ وَلَنْ أَحْتَاجَ إِلَى زِيَارَةِ الطَّبِيبِ كَثِيراً.", en: "In the future, it will protect my body from illnesses and I will not need to visit the doctor often." },
          { title: "Balanced Opinion with أَحْتَرِمُ مَنْ (I respect those who)", band: "Band 10–12 C&C", note: "Mirrors Bullet 4's مَنْ (those who) naturally with a justified view.", ar: "أَحْتَرِمُ مَنْ يَبْتَعِدُ عَنِ اللُّحُومِ الْحَمْرَاءِ لِأَنَّ الْإِكْثَارَ مِنْهَا يَضُرُّ بِالْقَلْبِ.", en: "I respect those who avoid red meat because eating too much of it harms the heart." }
        ],
        upgrade: {
          midLabel: "Band 4–6 C&C",
          midAr: "الْأَكْلُ الصِّحِّيُّ جَيِّدٌ. أَنَا آكُلُ فَوَاكِهَ. لَا أَذْهَبُ لِلطَّبِيبِ. اللُّحُومُ الْحَمْرَاءُ غَيْرُ جَيِّدَةٍ.",
          midEn: "Healthy food is good. I eat fruit. I do not go to the doctor. Red meat is not good.",
          midWhy: "Repetitive basic adjectives, no past/future tenses, and no justification.",
          topLabel: "Band 10–12 C&C",
          topAr: "الْأَكْلُ الْمُتَوَازِنُ يَمْنَحُنَا الطَّاقَةَ وَيُقَوِّي الْمَنَاعَةَ! الْعَامَ الْمَاضِي قَلَّلْتُ مِنَ السُّكَّرِ، وَسَيَحْمِينِي هَذَا مُسْتَقْبَلاً مِنَ الْأَمْرَاضِ، فَلَنْ أَزُورَ الطَّبِيبَ كَثِيراً.",
          topEn: "Balanced eating gives us energy and strengthens immunity! Last year I cut down on sugar, and this will protect me in the future from illnesses, so I will not visit the doctor often.",
          topWhy: "Lively Facebook voice, strong verbs (يَمْنَحُنَا / يُقَوِّي / سَيَحْمِينِي), and clear past + future contrast."
        }
      },
      model: {
        wordCount: 85,
        paragraphs: [
          { ar: "مَرْحَباً يَا أَصْدِقَائِي! هَلْ تَعْلَمُونَ أَنَّنَا نَسْتَطِيعُ الْحِفَاظَ عَلَى صِحَّتِنَا بِبَسَاطَةٍ دُونَ اتِّبَاعِ نِظَامٍ غِذَائِيٍّ صَعْبٍ أَوْ قَاسٍ؟", en: "Hello my friends! Do you know that we can look after our health simply without following a difficult or harsh diet?", tags: ["Informal Facebook Tone"] },
          { ar: "الْأَكْلُ الصِّحِّيُّ الْمُتَوَازِنُ يَمْنَحُ الْجِسْمَ طَاقَةً كَبِيرَةً وَيُقَوِّي الْمَنَاعَةَ وَيُحَسِّنُ التَّرْكِيزَ وَالْمِزَاجَ فِي الدِّرَاسَةِ كُلَّ يَوْمٍ.", en: "Healthy balanced eating gives the body great energy, strengthens immunity, and improves focus and mood in studying every day.", tags: ["Bullet 1", "Present Tense"] },
          { ar: "مِنْ تَجْرِبَتِي الشَّخْصِيَّةِ، قَلَّلْتُ الْعَامَ الْمَاضِيَ مِنَ الْوَجَبَاتِ السَّرِيعَةِ وَالسُّكَّرِ وَأَكَلْتُ فَوَاكِهَ وَخَضْرَاوَاتٍ طَازَجَةً، فَشَعَرْتُ بِنَشَاطٍ رَائِعٍ.", en: "From my personal experience, last year I cut down on fast food and sugar and ate fresh fruits and vegetables, so I felt wonderful energy.", tags: ["Bullet 2", "Past Tense"] },
          { ar: "فِي الْمُسْتَقْبَلِ، سَيَحْمِي هَذَا الْغِذَاءُ جِسْمِي مِنَ الْأَمْرَاضِ الْخَطِيرَةِ وَلَنْ أَحْتَاجَ إِلَى زِيَارَةِ الطَّبِيبِ كَثِيراً.", en: "In the future, this diet will protect my body from serious illnesses and I will not need to visit the doctor often.", tags: ["Bullet 3", "Future Tense"] },
          { ar: "وَأَحْتَرِمُ مَنْ يَبْتَعِدُ عَنِ اللُّحُومِ الْحَمْرَاءِ لِأَنَّ الْإِكْثَارَ مِنْهَا يَضُرُّ بِالْقَلْبِ، وَلَكِنَّ الِاعْتِدَالَ هُوَ الْأَفْضَلُ فِي رَأْيِي. مَا رَأْيُكُمْ؟", en: "And I respect those who avoid red meat because too much of it harms the heart, though moderation is best in my opinion. What do you think?", tags: ["Bullet 4", "Justified Opinion"] }
        ],
        enTranslation: "Hello my friends! Do you know that we can look after our health simply without following a difficult or harsh diet? Healthy balanced eating gives the body great energy, strengthens immunity, and improves focus and mood in studying every day. From my personal experience, last year I cut down on fast food and sugar and ate fresh fruits and vegetables, so I felt wonderful energy. In the future, this diet will protect my body from serious illnesses and I will not need to visit the doctor often. And I respect those who avoid red meat because too much of it harms the heart, though moderation is best in my opinion. What do you think?",
        bandNote: "Hits 10–12 C&C & 7–8 LK&A: authentic informal Facebook post style, all 4 bullets expanded, clear present/past/future shifts, 85 Arabic words."
      },
      markScheme: {
        summary: "20 marks total: Communication & Content (12 marks) + Linguistic Knowledge & Accuracy (8 marks). Informal register required; approx. 80–90 words.",
        grids: [H23_Q1_CC_GRID, H23_Q1_LKA_GRID]
      },
      tip: "<strong>Examiner Tip (Q1b):</strong> Ending a Facebook post with a friendly question like <strong>مَا رَأْيُكُمْ؟</strong> (What do you think?) reinforces the informal social-media register for Band 10–12!"
    },

    /* ========================================================================
       QUESTION 2(a) — Tennis club (28 marks · 130–150 words)
       ======================================================================== */
    {
      id: "q2a",
      group: "Q2",
      groupTitle: "Question 2 · Formal Writing (Choose either 2(a) or 2(b))",
      groupSub: "28 marks · 130–150 words · Formal register",
      shortLabel: "2(a)",
      label: "Question 2(a)",
      marks: 28,
      ao: "AO4 · Writing (16 C&C + 12 LK&A)",
      register: "Formal",
      topicCode: "T1/T3",
      topicName: "Sport & Leisure · Tennis Club in Riyadh",
      type: "Formal Persuasive Letter · 130–150 words",
      choiceNote: "Choose either Question 2(a) or Question 2(b). Both options are included below for full revision.",
      englishTitle: "Tennis club",
      wordMin: 130,
      wordMax: 150,
      arScenario: "أَنْتَ تَرْغَبُ فِي أَنْ تَكُونَ عُضْواً فِي نَادِي كُرَةِ التِّنِسِ فِي الرِّيَاضِ.",
      arTask: "اُكْتُبْ رِسَالَةً رَسْمِيَّةً تُقْنِعُ فِيهَا مُدِيرَ النَّادِي بِأَنْ يَسْتَفِيدَ مِنْ خِبْرَتِكَ.",
      arBulletIntro: "يَجِبُ أَنْ تَحْتَوِيَ رِسَالَتُكَ عَلَى النِّقَاطِ التَّالِيَةِ:",
      arBullets: [
        "مَا هِيَ خِبْرَتُكَ السَّابِقَةُ فِي لُعْبَةِ كُرَةِ التِّنِسِ",
        "كَيْفَ سَمِعْتَ عَنْ نَادِي التِّنِسِ فِي الرِّيَاضِ",
        "لِمَاذَا تُرِيدُ أَنْ تَكُونَ عُضْواً فِي نَادِي التِّنِسِ فِي الرِّيَاضِ",
        "مَا الْجَدِيدُ الَّذِي سَوْفَ تُقَدِّمُهُ أَنْتَ لِلنَّادِي."
      ],
      arJustify: "يَجِبُ أَنْ تُبَرِّرَ أَفْكَارَكَ وَآرَاءَكَ",
      arWordInstruction: "اُكْتُبْ مَا بَيْنَ 130 – 150 كَلِمَةً بِاللُّغَةِ الْعَرَبِيَّةِ.",
      letterOpening: "السَّيِّدُ مُدِيرُ النَّادِي:",
      letterClosing: "وَلَكُمْ جَزِيلُ الشُّكْرِ وَالِاحْتِرَامِ",
      workspaceChecklist: [
        "Respectful formal persuasive letter to the Tennis Club Director",
        "B1: Your previous experience in tennis (Past + Duration)",
        "B2: How you heard about Riyadh Tennis Club (Past)",
        "B3: Why you want to become a member + justified reasons",
        "B4: What new things you will bring to the club (Future)",
        "Justified opinions + complex structures · 130–150 words"
      ],
      plan: {
        targetBand: "Band 13–16 (C&C) + Band 10–12 (LK&A)",
        questionTranslation: [
          { role: "Scenario", ar: "أَنْتَ تَرْغَبُ فِي أَنْ تَكُونَ عُضْواً فِي نَادِي كُرَةِ التِّنِسِ فِي الرِّيَاضِ.", en: "You wish to become a member of the tennis club in Riyadh." },
          { role: "Task", ar: "اُكْتُبْ رِسَالَةً رَسْمِيَّةً تُقْنِعُ فِيهَا مُدِيرَ النَّادِي بِأَنْ يَسْتَفِيدَ مِنْ خِبْرَتِكَ.", en: "Write a formal letter convincing the club manager that he will benefit from your experience." },
          { role: "Intro", ar: "يَجِبُ أَنْ تَحْتَوِيَ رِسَالَتُكَ عَلَى النِّقَاطِ التَّالِيَةِ:", en: "Your letter must include the following points:" },
          { role: "Bullet 1", ar: "مَا هِيَ خِبْرَتُكَ السَّابِقَةُ فِي لُعْبَةِ كُرَةِ التِّنِسِ", en: "What your previous experience in tennis is" },
          { role: "Bullet 2", ar: "كَيْفَ سَمِعْتَ عَنْ نَادِي التِّنِسِ فِي الرِّيَاضِ", en: "How you heard about the tennis club in Riyadh" },
          { role: "Bullet 3", ar: "لِمَاذَا تُرِيدُ أَنْ تَكُونَ عُضْواً فِي نَادِي التِّنِسِ فِي الرِّيَاضِ", en: "Why you want to become a member of the tennis club in Riyadh" },
          { role: "Bullet 4", ar: "مَا الْجَدِيدُ الَّذِي سَوْفَ تُقَدِّمُهُ أَنْتَ لِلنَّادِي.", en: "What new things you will contribute to the club." },
          { role: "Justify", ar: "يَجِبُ أَنْ تُبَرِّرَ أَفْكَارَكَ وَآرَاءَكَ", en: "You must justify your ideas and opinions." },
          { role: "Length", ar: "اُكْتُبْ مَا بَيْنَ 130 – 150 كَلِمَةً بِاللُّغَةِ الْعَرَبِيَّةِ.", en: "Write between 130–150 words in Arabic." }
        ],
        registerGuide: "Write a polished, persuasive <strong>formal application letter</strong> to the Club Manager (<strong>السَّيِّدُ مُدِيرُ النَّادِي:</strong> — pre-printed). Convince him with concrete achievements, justified motives, and ambitious future contributions.",
        bullets: [
          { heading: "Bullet 1 · Previous Tennis Experience", tense: "Past + Present", arPrompt: "مَا هِيَ خِبْرَتُكَ السَّابِقَةُ فِي لُعْبَةِ كُرَةِ التِّنِسِ", enGuide: "Detail how long you have played, competitions won, and coaching/teamwork experience.", ideas: "Played for 6 years, won two school regional championships, and helped coach junior players." },
          { heading: "Bullet 2 · How You Heard About the Club", tense: "Past Tense", arPrompt: "كَيْفَ سَمِعْتَ عَنْ نَادِي التِّنِسِ فِي الرِّيَاضِ", enGuide: "Explain clearly how you discovered the club in Riyadh.", ideas: "Read an impressive sports article online and heard glowing praise from my former coach." },
          { heading: "Bullet 3 · Why You Want to Join", tense: "Present + Justify", arPrompt: "لِمَاذَا تُرِيدُ أَنْ تَكُونَ عُضْواً فِي نَادِي التِّنِسِ فِي الرِّيَاضِ", enGuide: "Justify your desire to join this specific club.", ideas: "World-class courts, professional coaches, and competitive environment that will raise my level." },
          { heading: "Bullet 4 · What New Things You Will Bring", tense: "Future Tense", arPrompt: "مَا الْجَدِيدُ الَّذِي سَوْفَ تُقَدِّمُهُ أَنْتَ لِلنَّادِي", enGuide: "Persuade the manager with concrete future initiatives you will introduce.", ideas: "Organise weekend friendly tournaments, help train young beginners, and promote the club on social media." }
        ],
        vocab: [
          { ar: "أَتَقَدَّمُ بِطَلَبِ الِانْضِمَامِ", en: "I submit an application to join" },
          { ar: "خِبْرَةٌ وَاسِعَةٌ فِي كُرَةِ التِّنِسِ", en: "wide experience in tennis" },
          { ar: "فُزْتُ بِبُطُولَتَيْنِ مَحَلِّيَّتَيْنِ", en: "I won two local championships" },
          { ar: "مَقَالٌ رِيَاضِيٌّ عَلَى الْإِنْتَرْنِت", en: "a sports article online" },
          { ar: "مَلَاعِبُ حَدِيثَةٌ وَمُدَرِّبُونَ مُحْتَرِفُونَ", en: "modern courts and professional coaches" },
          { ar: "تَطْوِيرُ مَهَارَاتِي الرِّيَاضِيَّةِ", en: "developing my sporting skills" },
          { ar: "بُطُولَاتٌ وُدِّيَّةٌ أُسْبُوعِيَّةٌ", en: "weekly friendly tournaments" },
          { ar: "تَدْرِيبُ اللَّاعِبِينَ الْمُبْتَدِئِينَ", en: "training beginner players" },
          { ar: "رُوحُ التَّنَافُسِ وَالتَّعَاوُنِ", en: "spirit of competition and cooperation" },
          { ar: "أَثِقُ بِأَنَّ النَّادِيَ سَيَسْتَفِيدُ", en: "I am confident the club will benefit" }
        ],
        grammar: [
          { title: "Formal Application Opener (أَتَقَدَّمُ إِلَى حَضْرَتِكُمْ بِطَلَبِ)", band: "Band 13–16 C&C", note: "Immediate high-register opening for a persuasive formal letter.", ar: "تَحِيَّةً طَيِّبَةً وَبَعْدُ، أَتَقَدَّمُ إِلَى حَضْرَتِكُمْ بِطَلَبِ الِانْضِمَامِ إِلَى نَادِي كُرَةِ التِّنِسِ فِي الرِّيَاضِ.", en: "Warm greetings; I hereby apply to join the Riyadh Tennis Club." },
          { title: "Duration Since Past (مُنْذُ سِتِّ سَنَوَاتٍ)", band: "Band 10–12 LK&A", note: "Use present tense + مُنْذُ for an action that started in the past and continues now.", ar: "أُمَارِسُ كُرَةَ التِّنِسِ مُنْذُ سِتِّ سَنَوَاتٍ، حَيْثُ فُزْتُ بِبُطُولَتَيْنِ مَحَلِّيَّتَيْنِ.", en: "I have been playing tennis for six years, where I won two local championships." },
          { title: "Not Only ... But Also (لَا ... فَحَسْبُ، بَلْ ... أَيْضاً)", band: "Band 10–12 LK&A", note: "Persuasive complex structure to show why you are valuable to the club.", ar: "لَا أَسْعَى إِلَى تَطْوِيرِ مَهَارَاتِي فَحَسْبُ، بَلْ أَرْغَبُ أَيْضاً فِي خِدْمَةِ النَّادِي وَدَعْمِ أَعْضَائِهِ.", en: "I do not seek only to develop my skills, but I also wish to serve the club and support its members." },
          { title: "Future Persuasive Pledge (سَوْفَ أُقَدِّمُ ... حَتَّى + Subjunctive)", band: "Band 10–12 LK&A", note: "Connects your new ideas directly to the benefit for the club.", ar: "سَوْفَ أُنَظِّمُ مُبَارَيَاتٍ وُدِّيَّةً لِلشَّبَابِ حَتَّى نَزِيدَ مِنْ شَعْبِيَّةِ النَّادِي وَنَجَاحِهِ.", en: "I will organise friendly matches for youth so that we increase the club's popularity and success." }
        ],
        upgrade: {
          midLabel: "Band 5–8 C&C",
          midAr: "أَنَا أَلْعَبُ التِّنِسَ مُنْذُ سَنَوَاتٍ. سَمِعْتُ عَنِ النَّادِي مِنْ صَدِيقِي. أُرِيدُ أَنْ أَنْضَمَّ لِأَنَّهُ جَيِّدٌ.",
          midEn: "I have played tennis for years. I heard about the club from my friend. I want to join because it is good.",
          midWhy: "Simple, unpersuasive sentences with minimal justification and no specific new contributions.",
          topLabel: "Band 13–16 C&C",
          topAr: "أُمَارِسُ كُرَةَ التِّنِسِ بِانْتِظَامٍ مُنْذُ سِتِّ سَنَوَاتٍ وَقَدْ فُزْتُ بِبُطُولَتَيْنِ مَحَلِّيَّتَيْنِ. لَا أَرْغَبُ فِي الِانْضِمَامِ لِتَطْوِيرِ مُسْتَوَايَ فَحَسْبُ، بَلْ سَوْفَ أُسَاهِمُ فِي تَدْرِيبِ الْمُبْتَدِئِينَ وَتَنْظِيمِ بُطُولَاتٍ وُدِّيَّةٍ تَرْفَعُ مِنْ مَكَانَةِ النَّادِي.",
          topEn: "I have been playing tennis regularly for six years and have won two local championships. I do not wish to join only to improve my level, but I will also help train beginners and organise friendly tournaments that elevate the club's standing.",
          topWhy: "Persuasive formal tone, concrete achievements, complex structure (لَا ... فَحَسْبُ، بَلْ), and compelling future vision."
        }
      },
      model: {
        wordCount: 137,
        paragraphs: [
          { ar: "تَحِيَّةً طَيِّبَةً وَبَعْدُ، أَتَقَدَّمُ إِلَى حَضْرَتِكُمْ بِهَذِهِ الرِّسَالَةِ الرَّسْمِيَّةِ لِأُعَبِّرَ عَنْ رَغْبَتِي الصَّادِقَةِ فِي الِانْضِمَامِ إِلَى نَادِي كُرَةِ التِّنِسِ فِي الرِّيَاضِ، وَأَثِقُ تَمَاماً بِأَنَّ النَّادِيَ سَيَسْتَفِيدُ كَثِيراً مِنْ خِبْرَتِي وَحَمَاسِي.", en: "Warm greetings; I submit this formal letter to express my sincere desire to join the Tennis Club in Riyadh, and I am completely confident that the club will benefit greatly from my experience and enthusiasm.", tags: ["Formal Register", "Persuasive Opener"] },
          { ar: "أُمَارِسُ كُرَةَ التِّنِسِ بِانْتِظَامٍ مُنْذُ سِتِّ سَنَوَاتٍ، حَيْثُ شَارَكْتُ فِي عِدَّةِ مُسَابَقَاتٍ مَدْرَسِيَّةٍ وَإِقْلِيمِيَّةٍ وَفُزْتُ بِبُطُولَتَيْنِ مَحَلِّيَّتَيْنِ، كَمَا سَاعَدْتُ مُدَرِّبِي فِي تَدْرِيبِ اللَّاعِبِينَ الصِّغَارِ وَتَنْظِيمِ التَّمَارِينِ الْأُسْبُوعِيَّةِ.", en: "I have been playing tennis regularly for six years, where I participated in several school and regional competitions and won two local championships, and I also helped my coach train junior players and organise weekly practice sessions.", tags: ["Bullet 1", "Past + مُنْذُ"] },
          { ar: "وَقَدْ سَمِعْتُ عَنْ نَادِيكُمُ الْعَرِيقِ مِنْ خِلَالِ مَقَالٍ رِيَاضِيٍّ مُمَيَّزٍ عَلَى الْإِنْتَرْنِت، كَمَا أَشَادَ مُدَرِّبِي السَّابِقُ بِمَلَاعِبِهِ الْحَدِيثَةِ وَمُسْتَوَى التَّدْرِيبِ الْمُرْتَفِعِ فِيهِ.", en: "I heard about your prestigious club through an outstanding sports article online, and my former coach also praised its modern courts and high standard of coaching.", tags: ["Bullet 2", "Past Tense"] },
          { ar: "أَرْغَبُ فِي أَنْ أَكُونَ عُضْواً لَدَيْكُمْ لِأَنَّ بِيئَةَ النَّادِي الِاحْتِرَافِيَّةَ وَمُدَرِّبِيهِ الْأَكْفَاءَ سَيُسَاعِدُونَنِي عَلَى تَطْوِيرِ أَدَائِي وَرَفْعِ لِيَاقَتِي الْبَدَنِيَّةِ وَالتَّعَرُّفِ عَلَى لَاعِبِينَ مُتَمَيِّزِينَ.", en: "I wish to become a member with you because the club's professional environment and skilled coaches will help me develop my performance, raise my physical fitness, and meet outstanding players.", tags: ["Bullet 3", "Justified Reason"] },
          { ar: "أَمَّا الْجَدِيدُ الَّذِي سَوْفَ أُقَدِّمُهُ لِلنَّادِي، فَلَا يَقْتَصِرُ عَلَى الْمُشَارَكَةِ فِي الْبُطُولَاتِ فَحَسْبُ، بَلْ سَأُنَظِّمُ مُبَارَيَاتٍ وُدِّيَّةً لِلشَّبَابِ فِي عُطْلَةِ نِهَايَةِ الْأُسْبُوعِ، وَسَأُسَاهِمُ فِي التَّرْوِيجِ لِلنَّادِي عَبْرَ مَوَاقِعِ التَّوَاصُلِ حَتَّى نَجْذِبَ مَوَاهِبَ جَدِيدَةً وَنَرْفَعَ مَكَانَتَهُ.", en: "As for the new things I will offer the club, it is not limited to competing in tournaments only, but I will also organise friendly matches for youth on weekends and help promote the club on social media so that we attract new talent and elevate its standing.", tags: ["Bullet 4", "Complex Future"] }
        ],
        enTranslation: "Warm greetings; I submit this formal letter to express my sincere desire to join the Tennis Club in Riyadh, and I am completely confident that the club will benefit greatly from my experience and enthusiasm. I have been playing tennis regularly for six years, where I participated in several school and regional competitions and won two local championships, and I also helped my coach train junior players and organise weekly practice sessions. I heard about your prestigious club through an outstanding sports article online, and my former coach also praised its modern courts and high standard of coaching. I wish to become a member with you because the club's professional environment and skilled coaches will help me develop my performance, raise my physical fitness, and meet outstanding players. As for the new things I will offer the club, it is not limited to competing in tournaments only, but I will also organise friendly matches for youth on weekends and help promote the club on social media so that we attract new talent and elevate its standing.",
        bandNote: "Hits 13–16 C&C & 10–12 LK&A: sustained persuasive formal register, all 4 bullets thoroughly justified, complex structures (مُنْذُ / حَيْثُ / أَمَّا ... فَلَا يَقْتَصِرُ ... بَلْ / حَتَّى), 137 Arabic words."
      },
      markScheme: {
        summary: "28 marks total: Communication & Content (16 marks) + Linguistic Knowledge & Accuracy (12 marks). Formal register required; approx. 130–150 words.",
        grids: [H23_Q2_CC_GRID, H23_Q2_LKA_GRID]
      },
      tip: "<strong>Examiner Tip (Q2a):</strong> The prompt asks you to <em>convince</em> (تُقْنِعُ) the club manager — frame Bullet 4 around how the <strong>club</strong> will benefit from your ideas, not just what you want for yourself!"
    },

    /* ========================================================================
       QUESTION 2(b) — A New Library (28 marks · 130–150 words)
       ======================================================================== */
    {
      id: "q2b",
      group: "Q2",
      shortLabel: "2(b)",
      label: "Question 2(b)",
      marks: 28,
      ao: "AO4 · Writing (16 C&C + 12 LK&A)",
      register: "Formal",
      topicCode: "T1/T3",
      topicName: "School & Education · A New Library",
      type: "Formal Letter · 130–150 words",
      choiceNote: "Alternative to Question 2(a). In the exam, answer only 2(a) OR 2(b).",
      englishTitle: "A New Library",
      wordMin: 130,
      wordMax: 150,
      arScenario: "أَنْتَ تُرِيدُ أَنْ تُشَارِكَ الْمَدْرَسَةَ فِي مَشْرُوعِ بِنَاءِ مَكْتَبَةٍ حَدِيثَةٍ وَتَكُونَ جَاهِزَةً فِي بِدَايَةِ الْعَامِ الْجَدِيدِ.",
      arTask: "اُكْتُبْ رِسَالَةً رَسْمِيَّةً لِمُدِيرِ الْمَدْرَسَةِ تَشْرَحُ لَهُ فِيهَا كَيْفَ سَيَسْتَفِيدُ الطُّلَّابُ مِنْ مُشَارَكَتِكَ.",
      arBulletIntro: "يَجِبُ أَنْ تَذْكُرَ فِي الرِّسَالَةِ الْمَعْلُومَاتِ التَّالِيَةِ:",
      arBullets: [
        "كَيْفَ كَانَ حَجْمُ قَاعَةِ الْمَكْتَبَةِ الْقَدِيمَةِ",
        "مَا رَأْيُكَ فِي أَحْجَامِ النَّوَافِذِ الَّتِي تَصْلُحُ لِلْمَبْنَى الْجَدِيدِ",
        "مَا هِيَ الْمُعَدَّاتُ الْإِلِكْتُرُونِيَّةُ الضَّرُورِيَّةُ لِلْمَكْتَبَةِ الْجَدِيدَةِ",
        "كَيْفَ سَيَكُونُ الْأَثَاثُ الْمَطْلُوبُ لِلْمَكْتَبَةِ."
      ],
      arJustify: "يَجِبُ أَنْ تُبَرِّرَ أَفْكَارَكَ وَآرَاءَكَ",
      arWordInstruction: "اُكْتُبْ مَا بَيْنَ 130 – 150 كَلِمَةً بِاللُّغَةِ الْعَرَبِيَّةِ.",
      letterOpening: "السَّيِّدُ مُدِيرُ الْمَدْرَسَةِ:",
      letterClosing: "وَلَكُمْ جَزِيلُ الشُّكْرِ وَالِاحْتِرَامِ",
      workspaceChecklist: [
        "Formal letter to Headteacher explaining how students benefit from your input",
        "B1: Size of the old library hall + why it was inadequate (Past)",
        "B2: Opinion on window sizes suitable for the new building + reason",
        "B3: Essential electronic equipment for the new library + justification",
        "B4: What the required furniture will be like (Future)",
        "Justified opinions + complex structures · 130–150 words"
      ],
      plan: {
        targetBand: "Band 13–16 (C&C) + Band 10–12 (LK&A)",
        questionTranslation: [
          { role: "Scenario", ar: "أَنْتَ تُرِيدُ أَنْ تُشَارِكَ الْمَدْرَسَةَ فِي مَشْرُوعِ بِنَاءِ مَكْتَبَةٍ حَدِيثَةٍ وَتَكُونَ جَاهِزَةً فِي بِدَايَةِ الْعَامِ الْجَدِيدِ.", en: "You want to take part with the school in a project to build a modern library ready for the start of the new year." },
          { role: "Task", ar: "اُكْتُبْ رِسَالَةً رَسْمِيَّةً لِمُدِيرِ الْمَدْرَسَةِ تَشْرَحُ لَهُ فِيهَا كَيْفَ سَيَسْتَفِيدُ الطُّلَّابُ مِنْ مُشَارَكَتِكَ.", en: "Write a formal letter to the headteacher explaining how the students will benefit from your participation." },
          { role: "Intro", ar: "يَجِبُ أَنْ تَذْكُرَ فِي الرِّسَالَةِ الْمَعْلُومَاتِ التَّالِيَةِ:", en: "You must mention the following information in the letter:" },
          { role: "Bullet 1", ar: "كَيْفَ كَانَ حَجْمُ قَاعَةِ الْمَكْتَبَةِ الْقَدِيمَةِ", en: "What the size of the old library hall was like" },
          { role: "Bullet 2", ar: "مَا رَأْيُكَ فِي أَحْجَامِ النَّوَافِذِ الَّتِي تَصْلُحُ لِلْمَبْنَى الْجَدِيدِ", en: "Your opinion on the window sizes suitable for the new building" },
          { role: "Bullet 3", ar: "مَا هِيَ الْمُعَدَّاتُ الْإِلِكْتُرُونِيَّةُ الضَّرُورِيَّةُ لِلْمَكْتَبَةِ الْجَدِيدَةِ", en: "What electronic equipment is necessary for the new library" },
          { role: "Bullet 4", ar: "كَيْفَ سَيَكُونُ الْأَثَاثُ الْمَطْلُوبُ لِلْمَكْتَبَةِ.", en: "What the required furniture for the library will be like." },
          { role: "Justify", ar: "يَجِبُ أَنْ تُبَرِّرَ أَفْكَارَكَ وَآرَاءَكَ", en: "You must justify your ideas and opinions." },
          { role: "Length", ar: "اُكْتُبْ مَا بَيْنَ 130 – 150 كَلِمَةً بِاللُّغَةِ الْعَرَبِيَّةِ.", en: "Write between 130–150 words in Arabic." }
        ],
        registerGuide: "Write a thoughtful, well-structured <strong>formal proposal letter</strong> to your headteacher (<strong>السَّيِّدُ مُدِيرُ الْمَدْرَسَةِ:</strong> — pre-printed). Justify every design choice (windows, tech, furniture) by showing how it helps students learn better.",
        bullets: [
          { heading: "Bullet 1 · Old Library Hall Size", tense: "Past Tense", arPrompt: "كَيْفَ كَانَ حَجْمُ قَاعَةِ الْمَكْتَبَةِ الْقَدِيمَةِ", enGuide: "Describe in the past tense why the old hall was too small/cramped.", ideas: "It was very small and crowded, could barely fit one class, and lacked quiet study corners." },
          { heading: "Bullet 2 · Window Sizes for New Building", tense: "Present + Opinion", arPrompt: "مَا رَأْيُكَ فِي أَحْجَامِ النَّوَافِذِ الَّتِي تَصْلُحُ لِلْمَبْنَى الْجَدِيدِ", enGuide: "Recommend large windows and justify why (natural light, eye health, saving electricity).", ideas: "Wide, tall windows allow natural sunlight in, reduce electricity consumption, and improve mood." },
          { heading: "Bullet 3 · Essential Electronic Equipment", tense: "Present + Justify", arPrompt: "مَا هِيَ الْمُعَدَّاتُ الْإِلِكْتُرُونِيَّةُ الضَّرُورِيَّةُ لِلْمَكْتَبَةِ الْجَدِيدَةِ", enGuide: "List key modern tech and explain how students will use it.", ideas: "Fast computers, free Wi-Fi, printers, and tablets for research and digital reading." },
          { heading: "Bullet 4 · Required Furniture", tense: "Future Tense", arPrompt: "كَيْفَ سَيَكُونُ الْأَثَاثُ الْمَطْلُوبُ لِلْمَكْتَبَةِ", enGuide: "Describe in the future tense what the furniture will be like.", ideas: "Comfortable ergonomic chairs, wide study tables, modern wooden bookshelves, and quiet reading zones." }
        ],
        vocab: [
          { ar: "مَشْرُوعُ بِنَاءِ الْمَكْتَبَةِ الْحَدِيثَةِ", en: "the modern library building project" },
          { ar: "ضَيِّقَةٌ وَمُزْدَحِمَةٌ جِدّاً", en: "very narrow and crowded" },
          { ar: "نَوَافِذُ وَاسِعَةٌ وَكَبِيرَةٌ", en: "wide, large windows" },
          { ar: "الضَّوْءُ الطَّبِيعِيُّ", en: "natural light" },
          { ar: "تَوْفِيرُ الطَّاقَةِ الْكَهْرَبَائِيَّةِ", en: "saving electrical energy" },
          { ar: "حَوَاسِيبُ حَدِيثَةٌ وَطَابِعَاتٌ", en: "modern computers and printers" },
          { ar: "إِنْتَرْنِت سَرِيعٌ لِلْبَحْثِ الْعِلْمِيِّ", en: "fast internet for academic research" },
          { ar: "كَرَاسِي مُرِيحَةٌ وَطَاوِلَاتٌ وَاسِعَةٌ", en: "comfortable chairs and wide tables" },
          { ar: "رُفُوفٌ خَشَبِيَّةٌ مُنَظَّمَةٌ", en: "organised wooden shelves" },
          { ar: "بِيئَةٌ هَادِئَةٌ وَمُحَفِّزَةٌ لِلتَّعَلُّمِ", en: "a quiet, motivating learning environment" }
        ],
        grammar: [
          { title: "Past Contrast with كَانَتْ ... مِمَّا أَدَّى إِلَى", band: "Band 10–12 LK&A", note: "Describe the old library and its negative consequence fluently in Bullet 1.", ar: "كَانَتْ قَاعَةُ الْمَكْتَبَةِ الْقَدِيمَةِ ضَيِّقَةً وَمُزْدَحِمَةً، مِمَّا أَدَّى إِلَى صُعُوبَةِ التَّرْكِيزِ.", en: "The old library hall was narrow and crowded, which led to difficulty concentrating." },
          { title: "Formal Design Recommendation (أَرَى أَنَّهُ مِنَ الضَّرُورِيِّ أَنْ)", band: "Band 13–16 C&C", note: "Authoritative structure for justifying window sizes in Bullet 2.", ar: "أَرَى أَنَّهُ مِنَ الضَّرُورِيِّ أَنْ تَكُونَ النَّوَافِذُ كَبِيرَةً لِإِدْخَالِ الضَّوْءِ الطَّبِيعِيِّ وَتَوْفِيرِ الْكَهْرَبَاءِ.", en: "I believe it is essential that the windows be large to let in natural light and save electricity." },
          { title: "Purpose Clause with لِتَمْكِينِ الطُّلَّابِ مِنْ", band: "Band 10–12 LK&A", note: "Links electronic equipment directly to student benefit.", ar: "تَحْتَاجُ الْمَكْتَبَةُ إِلَى حَوَاسِيبَ حَدِيثَةٍ لِتَمْكِينِ الطُّلَّابِ مِنَ الْبَحْثِ الْعِلْمِيِّ بِسُهُولَةٍ.", en: "The library needs modern computers to enable students to conduct academic research easily." },
          { title: "Future Vision (سَيَكُونُ الْأَثَاثُ ... حَتَّى يَشْعُرَ)", band: "Band 10–12 LK&A", note: "Matches Bullet 4's future tense while justifying your furniture choices.", ar: "سَيَكُونُ الْأَثَاثُ مُرِيحاً وَعَصْرِيّاً حَتَّى يَشْعُرَ الطُّلَّابُ بِالرَّاحَةِ أَثْنَاءَ الْمُذَاكَرَةِ.", en: "The furniture will be comfortable and modern so that students feel at ease while studying." }
        ],
        upgrade: {
          midLabel: "Band 5–8 C&C",
          midAr: "الْمَكْتَبَةُ الْقَدِيمَةُ كَانَتْ صَغِيرَةً. النَّوَافِذُ يَجِبُ أَنْ تَكُونَ كَبِيرَةً. نَحْتَاجُ حَوَاسِيبَ وَكَرَاسِي.",
          midEn: "The old library was small. The windows must be big. We need computers and chairs.",
          midWhy: "Basic list of points without justification or explanation of how students will benefit.",
          topLabel: "Band 13–16 C&C",
          topAr: "كَانَتْ قَاعَةُ الْمَكْتَبَةِ الْقَدِيمَةِ ضَيِّقَةً جِدّاً مِمَّا صَعَّبَ عَلَى الطُّلَّابِ الْمُذَاكَرَةَ. لِذَلِكَ أَرَى أَنَّ النَّوَافِذَ الْوَاسِعَةَ ضَرُورِيَّةٌ لِتَوْفِيرِ الضَّوْءِ الطَّبِيعِيِّ، كَمَا سَيَكُونُ الْأَثَاثُ مُرِيحاً لِتَشْجِيعِ الْقِرَاءَةِ.",
          topEn: "The old library hall was very narrow, which made it hard for students to study. Therefore I believe wide windows are essential to provide natural light, and the furniture will also be comfortable to encourage reading.",
          topWhy: "Clear cause-and-effect (مِمَّا / لِذَلِكَ), justified design reasoning, and consistent formal register."
        }
      },
      model: {
        wordCount: 135,
        paragraphs: [
          { ar: "تَحِيَّةً طَيِّبَةً وَبَعْدُ، يَسُرُّنِي أَنْ أَتَقَدَّمَ بِطَلَبِ الْمُشَارَكَةِ مَعَ الْمَدْرَسَةِ فِي مَشْرُوعِ بِنَاءِ الْمَكْتَبَةِ الْمَدْرَسِيَّةِ الْحَدِيثَةِ؛ فَبِصِفَتِي طَالِباً أَعْرِفُ جَيِّداً احْتِيَاجَاتِ زُمَلَائِي، وَسَيَسْتَفِيدُ جَمِيعُ الطُّلَّابِ مِنْ أَفْكَارِي لِتَصْمِيمِ مَكَانٍ هَادِئٍ وَمُحَفِّزٍ لِلتَّعَلُّمِ وَالْقِرَاءَةِ.", en: "Warm greetings; I am pleased to apply to participate with the school in the project to build the modern school library; as a student I know my classmates' needs well, and all students will benefit from my ideas to design a quiet, motivating space for learning and reading.", tags: ["Formal Register", "Student Benefit"] },
          { ar: "فِي السَّابِقِ، كَانَتْ قَاعَةُ الْمَكْتَبَةِ الْقَدِيمَةِ ضَيِّقَةً وَمُزْدَحِمَةً جِدّاً وَلَا تَتَّسِعُ إِلَّا لِعَدَدٍ قَلِيلٍ مِنَ الطُّلَّابِ، مِمَّا أَدَّى إِلَى عَدَمِ تَوَفُّرِ مَقَاعِدَ كَافِيَةٍ وَصُعُوبَةِ التَّرْكِيزِ أَثْنَاءَ الْمُذَاكَرَةِ.", en: "Previously, the old library hall was very narrow and crowded and could only fit a small number of students, which led to a lack of sufficient seats and difficulty concentrating while studying.", tags: ["Bullet 1", "Past + مِمَّا"] },
          { ar: "لِذَلِكَ، أَرَى أَنَّهُ مِنَ الضَّرُورِيِّ أَنْ تَكُونَ نَوَافِذُ الْمَبْنَى الْجَدِيدِ كَبِيرَةً وَوَاسِعَةً لِإِدْخَالِ الضَّوْءِ الطَّبِيعِيِّ الَّذِي يُرِيحُ الْعَيْنَيْنِ وَيُحَسِّنُ النَّشَاطَ وَيُوَفِّرُ الطَّاقَةَ الْكَهْرَبَائِيَّةَ.", en: "Therefore, I believe it is essential that the new building's windows be large and wide to let in natural light, which rests the eyes, boosts energy, and saves electrical energy.", tags: ["Bullet 2", "Justified Opinion"] },
          { ar: "أَمَّا الْمُعَدَّاتُ الْإِلِكْتُرُونِيَّةُ الضَّرُورِيَّةُ فَتَشْمَلُ حَوَاسِيبَ حَدِيثَةً وَشَبَكَةَ إِنْتَرْنِت سَرِيعَةً وَطَابِعَاتٍ وَأَجْهِزَةً لَوْحِيَّةً لِتَمْكِينِ الطُّلَّابِ مِنَ الْبَحْثِ الْعِلْمِيِّ وَإِنْجَازِ وَاجِبَاتِهِمْ بِسُهُولَةٍ وَكَفَاءَةٍ.", en: "As for the necessary electronic equipment, it includes modern computers, a fast internet network, printers, and tablets to enable students to conduct research and complete their homework easily and efficiently.", tags: ["Bullet 3", "أَمَّا ... فَـ"] },
          { ar: "وَأَخِيراً، سَيَكُونُ الْأَثَاثُ الْمَطْلُوبُ عَصْرِيّاً وَمُرِيحاً، يَضُمُّ طَاوِلَاتٍ وَاسِعَةً وَكَرَاسِيَ صِحِّيَّةً وَرُفُوفاً خَشَبِيَّةً مُنَظَّمَةً وَزَوَايَا هَادِئَةً لِلْمُطَالَعَةِ، حَتَّى تَكُونَ الْمَكْتَبَةُ جَاهِزَةً وَجَاذِبَةً فِي بِدَايَةِ الْعَامِ الدِّرَاسِيِّ الْجَدِيدِ وَيُقْبِلَ عَلَيْهَا الطُّلَّابُ.", en: "Finally, the required furniture will be modern and comfortable, including wide tables, ergonomic chairs, organised wooden shelves, and quiet reading corners, so that the library is ready and inviting at the start of the new school year and students flock to it.", tags: ["Bullet 4", "Future + حَتَّى"] }
        ],
        enTranslation: "Warm greetings; I am pleased to apply to participate with the school in the project to build the modern school library; as a student I know my classmates' needs well, and all students will benefit from my ideas to design a quiet, motivating space for learning and reading. Previously, the old library hall was very narrow and crowded and could only fit a small number of students, which led to a lack of sufficient seats and difficulty concentrating while studying. Therefore, I believe it is essential that the new building's windows be large and wide to let in natural light, which rests the eyes, boosts energy, and saves electrical energy. As for the necessary electronic equipment, it includes modern computers, a fast internet network, printers, and tablets to enable students to conduct research and complete their homework easily and efficiently. Finally, the required furniture will be modern and comfortable, including wide tables, ergonomic chairs, organised wooden shelves, and quiet reading corners, so that the library is ready and inviting at the start of the new school year and students flock to it.",
        bandNote: "Hits 13–16 C&C & 10–12 LK&A: cohesive formal letter to Headteacher, all 4 bullets thoroughly justified, past/present/future handled accurately, 135 Arabic words."
      },
      markScheme: {
        summary: "28 marks total: Communication & Content (16 marks) + Linguistic Knowledge & Accuracy (12 marks). Formal register required; approx. 130–150 words.",
        grids: [H23_Q2_CC_GRID, H23_Q2_LKA_GRID]
      },
      tip: "<strong>Examiner Tip (Q2b):</strong> Notice the stem asks you to explain <em>how students will benefit from your participation</em> — weave that benefit into your opening and justify every design choice (windows, tech, furniture) around student learning!"
    },

    /* ========================================================================
       QUESTION 3 — Translation: A Holiday in Rabat (12 marks)
       ======================================================================== */
    {
      id: "q3",
      group: "Q3",
      groupTitle: "Question 3 · Translation into Arabic (Compulsory)",
      groupSub: "12 marks · Combined C&C & LK&A · Approx. 15 minutes",
      shortLabel: "Q3",
      label: "Question 3",
      marks: 12,
      ao: "AO4 · Translation (12 marks)",
      register: "Standard MSA",
      topicCode: "T2",
      topicName: "Travel & Tourism · A Holiday in Rabat",
      type: "Paragraph Translation (EN → AR) · 12 marks",
      isTranslation: true,
      timeHint: "Approx. 15 minutes",
      englishTitle: "A Holiday in Rabat",
      arInstruction: "تَرْجِمِ الْقِطْعَةَ التَّالِيَةَ إِلَى اللُّغَةِ الْعَرَبِيَّةِ:",
      enPassage: "Tarek has decided to travel to Rabat, the capital of Morocco, on holiday with his family. Last year they stayed in a hotel in Marrakesh, which provided enjoyable activities for the children. However, this year Tarek booked a cheaper hotel by the beach. He is hoping that his wife will enjoy the traditional shopping near the hotel.",
      workspaceChecklist: [
        "S1: Tarek has decided to travel to Rabat, the capital of Morocco, on holiday with his family.",
        "S2: Last year they stayed in a hotel in Marrakesh, which provided enjoyable activities for the children.",
        "S3: However, this year Tarek booked a cheaper hotel by the beach.",
        "S4: He is hoping that his wife will enjoy the traditional shopping near the hotel."
      ],
      plan: {
        targetBand: "Band 10–12 (Full meaning + consistently accurate MSA)",
        questionTranslation: [
          { role: "Task", ar: "تَرْجِمِ الْقِطْعَةَ التَّالِيَةَ إِلَى اللُّغَةِ الْعَرَبِيَّةِ:", en: "Translate the following passage into Arabic:" },
          { role: "Sentence 1", ar: "قَرَّرَ طَارِقٌ السَّفَرَ إِلَى الرِّبَاطِ، عَاصِمَةِ الْمَغْرِبِ، لِقَضَاءِ الْعُطْلَةِ مَعَ أُسْرَتِهِ.", en: "Tarek has decided to travel to Rabat, the capital of Morocco, on holiday with his family." },
          { role: "Sentence 2", ar: "فِي الْعَامِ الْمَاضِي مَكَثُوا فِي فُنْدُقٍ فِي مُرَّاكُشَ، وَالَّذِي قَدَّمَ أَنْشِطَةً مُمْتِعَةً لِلْأَطْفَالِ.", en: "Last year they stayed in a hotel in Marrakesh, which provided enjoyable activities for the children." },
          { role: "Sentence 3", ar: "لَكِنَّ طَارِقاً حَجَزَ هَذَا الْعَامَ فُنْدُقاً أَرْخَصَ بِجِوَارِ الشَّاطِئِ.", en: "However, this year Tarek booked a cheaper hotel by the beach." },
          { role: "Sentence 4", ar: "يَأْمُلُ أَنْ تَسْتَمْتِعَ زَوْجَتُهُ بِالتَّسَوُّقِ التَّقْلِيدِيِّ الْقَرِيبِ مِنَ الْفُنْدُقِ.", en: "He is hoping that his wife will enjoy the traditional shopping near the hotel." }
        ],
        registerGuide: "Translate cleanly into accurate MSA. Watch the key traps: <strong>الرِّبَاط</strong> and <strong>الْمَغْرِب</strong> take الـ, while <strong>مُرَّاكُش</strong> does not; <strong>أَنْشِطَةً مُمْتِعَةً</strong> (non-human plural → feminine singular adjective); <strong>فُنْدُقاً أَرْخَصَ</strong> (cheaper hotel); and <strong>أَنْ تَسْتَمْتِعَ زَوْجَتُهُ بِـ</strong> (subjunctive feminine verb + preposition بِـ).",
        bullets: [
          { heading: "Sentence 1 · Rabat & Morocco", tense: "Past (has decided)", arPrompt: "قَرَّرَ طَارِقٌ السَّفَرَ إِلَى الرِّبَاطِ، عَاصِمَةِ الْمَغْرِبِ، لِقَضَاءِ الْعُطْلَةِ مَعَ أُسْرَتِهِ.", enGuide: "Tarek has decided to travel to Rabat, the capital of Morocco, on holiday with his family.", ideas: "has decided = قَرَّرَ; capital of Morocco = عَاصِمَةِ الْمَغْرِبِ." },
          { heading: "Sentence 2 · Marrakesh Hotel", tense: "Past Plural", arPrompt: "فِي الْعَامِ الْمَاضِي مَكَثُوا فِي فُنْدُقٍ فِي مُرَّاكُشَ، وَالَّذِي قَدَّمَ أَنْشِطَةً مُمْتِعَةً لِلْأَطْفَالِ.", enGuide: "Last year they stayed in a hotel in Marrakesh, which provided enjoyable activities for the children.", ideas: "they stayed = مَكَثُوا / أَقَامُوا; enjoyable activities = أَنْشِطَةً مُمْتِعَةً." },
          { heading: "Sentence 3 · Cheaper Beach Hotel", tense: "Past + Comparative", arPrompt: "لَكِنَّ طَارِقاً حَجَزَ هَذَا الْعَامَ فُنْدُقاً أَرْخَصَ بِجِوَارِ الشَّاطِئِ.", enGuide: "However, this year Tarek booked a cheaper hotel by the beach.", ideas: "booked = حَجَزَ; cheaper = أَرْخَصَ; by the beach = بِجِوَارِ الشَّاطِئِ / بِقُرْبِ الشَّاطِئِ." },
          { heading: "Sentence 4 · Hoping Wife Enjoys", tense: "Present + Subjunctive", arPrompt: "يَأْمُلُ أَنْ تَسْتَمْتِعَ زَوْجَتُهُ بِالتَّسَوُّقِ التَّقْلِيدِيِّ الْقَرِيبِ مِنَ الْفُنْدُقِ.", enGuide: "He is hoping that his wife will enjoy the traditional shopping near the hotel.", ideas: "he hopes = يَأْمُلُ / يَتَمَنَّى; traditional shopping = التَّسَوُّقِ التَّقْلِيدِيِّ." }
        ],
        vocab: [
          { ar: "قَرَّرَ السَّفَرَ إِلَى", en: "he decided to travel to" },
          { ar: "الرِّبَاطُ، عَاصِمَةُ الْمَغْرِبِ", en: "Rabat, the capital of Morocco" },
          { ar: "لِقَضَاءِ الْعُطْلَةِ", en: "on holiday (to spend the holiday)" },
          { ar: "مَكَثُوا / أَقَامُوا", en: "they stayed" },
          { ar: "مُرَّاكُشُ", en: "Marrakesh" },
          { ar: "أَنْشِطَةٌ مُمْتِعَةٌ", en: "enjoyable activities" },
          { ar: "حَجَزَ فُنْدُقاً أَرْخَصَ", en: "he booked a cheaper hotel" },
          { ar: "بِجِوَارِ الشَّاطِئِ", en: "by the beach" },
          { ar: "يَأْمُلُ أَنْ تَسْتَمْتِعَ زَوْجَتُهُ بِـ", en: "he hopes his wife will enjoy" },
          { ar: "التَّسَوُّقُ التَّقْلِيدِيُّ", en: "traditional shopping" }
        ],
        grammar: [
          { title: "Comparative Adjective (فُنْدُقاً أَرْخَصَ — a cheaper hotel)", band: "Band 10–12 Accuracy", note: "Comparative أَرْخَص (cheaper) follows the indefinite noun without الـ.", ar: "لَكِنَّ طَارِقاً حَجَزَ هَذَا الْعَامَ فُنْدُقاً أَرْخَصَ بِجِوَارِ الشَّاطِئِ.", en: "However, this year Tarek booked a cheaper hotel by the beach." },
          { title: "Subjunctive Feminine + Preposition (أَنْ تَسْتَمْتِعَ بِـ)", band: "Band 10–12 Accuracy", note: "After أَنْ, the verb takes fatha (تَسْتَمْتِعَ) and requires preposition بِـ.", ar: "يَأْمُلُ أَنْ تَسْتَمْتِعَ زَوْجَتُهُ بِالتَّسَوُّقِ التَّقْلِيدِيِّ الْقَرِيبِ مِنَ الْفُنْدُقِ.", en: "He is hoping that his wife will enjoy the traditional shopping near the hotel." },
          { title: "Non-Human Plural Agreement (أَنْشِطَةً مُمْتِعَةً)", band: "Band 10–12 Accuracy", note: "أَنْشِطَة (activities) is a non-human plural, so its adjective is feminine singular (مُمْتِعَةً).", ar: "قَدَّمَ الْفُنْدُقُ أَنْشِطَةً مُمْتِعَةً لِلْأَطْفَالِ فِي الْعَامِ الْمَاضِي.", en: "The hotel provided enjoyable activities for the children last year." },
          { title: "Apposition & Idafa (الرِّبَاطِ، عَاصِمَةِ الْمَغْرِبِ)", band: "Band 10–12 Accuracy", note: "Keep عَاصِمَةِ indefinite inside the Idafa 'capital of Morocco' (عَاصِمَةِ الْمَغْرِبِ).", ar: "قَرَّرَ طَارِقٌ السَّفَرَ إِلَى الرِّبَاطِ، عَاصِمَةِ الْمَغْرِبِ، مَعَ أُسْرَتِهِ.", en: "Tarek has decided to travel to Rabat, the capital of Morocco, with his family." }
        ],
        upgrade: {
          midLabel: "Band 4–6 Translation",
          midAr: "طَارِقٌ قَرَّرَ يُسَافِرُ رِبَاطٌ عَاصِمَةُ مَغْرِبٍ. الْعَامُ الْمَاضِي سَكَنَ فُنْدُقٌ مُرَّاكُشَ. هَذَا الْعَامَ فُنْدُقٌ رَخِيصٌ.",
          midEn: "Tarek decided he travels Rabat capital of Morocco. Last year he lived hotel Marrakesh. This year cheap hotel.",
          midWhy: "Missing prepositions (إِلَى / فِي) and الـ on الرِّبَاط / الْمَغْرِب, wrong verb number (سَكَنَ instead of مَكَثُوا), and missed comparative 'cheaper'.",
          topLabel: "Band 10–12 Translation",
          topAr: "قَرَّرَ طَارِقٌ السَّفَرَ إِلَى الرِّبَاطِ، عَاصِمَةِ الْمَغْرِبِ، لِقَضَاءِ الْعُطْلَةِ مَعَ أُسْرَتِهِ. فِي الْعَامِ الْمَاضِي مَكَثُوا فِي فُنْدُقٍ فِي مُرَّاكُشَ، وَالَّذِي قَدَّمَ أَنْشِطَةً مُمْتِعَةً لِلْأَطْفَالِ.",
          topEn: "Tarek has decided to travel to Rabat, the capital of Morocco, to spend the holiday with his family. Last year they stayed in a hotel in Marrakesh, which provided enjoyable activities for the children.",
          topWhy: "Full meaning conveyed with accurate VSO syntax, plural verb مَكَثُوا, and natural MSA phrasing."
        }
      },
      model: {
        wordCount: 42,
        paragraphs: [
          { ar: "قَرَّرَ طَارِقٌ السَّفَرَ إِلَى الرِّبَاطِ، عَاصِمَةِ الْمَغْرِبِ، لِقَضَاءِ الْعُطْلَةِ مَعَ أُسْرَتِهِ.", en: "Tarek has decided to travel to Rabat, the capital of Morocco, on holiday with his family.", tags: ["Sentence 1", "Idafa"] },
          { ar: "فِي الْعَامِ الْمَاضِي مَكَثُوا فِي فُنْدُقٍ فِي مُرَّاكُشَ، وَالَّذِي قَدَّمَ أَنْشِطَةً مُمْتِعَةً لِلْأَطْفَالِ.", en: "Last year they stayed in a hotel in Marrakesh, which provided enjoyable activities for the children.", tags: ["Sentence 2", "Past Plural"] },
          { ar: "لَكِنَّ طَارِقاً حَجَزَ هَذَا الْعَامَ فُنْدُقاً أَرْخَصَ بِجِوَارِ الشَّاطِئِ.", en: "However, this year Tarek booked a cheaper hotel by the beach.", tags: ["Sentence 3", "Comparative"] },
          { ar: "يَأْمُلُ أَنْ تَسْتَمْتِعَ زَوْجَتُهُ بِالتَّسَوُّقِ التَّقْلِيدِيِّ الْقَرِيبِ مِنَ الْفُنْدُقِ.", en: "He is hoping that his wife will enjoy the traditional shopping near the hotel.", tags: ["Sentence 4", "Subjunctive"] }
        ],
        enTranslation: "Tarek has decided to travel to Rabat, the capital of Morocco, on holiday with his family. Last year they stayed in a hotel in Marrakesh, which provided enjoyable activities for the children. However, this year Tarek booked a cheaper hotel by the beach. He is hoping that his wife will enjoy the traditional shopping near the hotel.",
        bandNote: "Based directly on the official Pearson Edexcel Summer 2023 1AA0/4H Mark Scheme example response (page 14), fully vocalised with حَجَزَ ... أَرْخَصَ for 'booked a cheaper'."
      },
      markScheme: {
        summary: "12 marks total (combined C&C and LK&A across the whole paragraph). Official Mark Scheme example response shown below.",
        grids: [H23_Q3_TRANS_GRID],
        officialExample: "قَرَّرَ طَارِقٌ السَّفَرَ إِلَى الرِّبَاطِ، عَاصِمَةِ الْمَغْرِبِ، لِقَضَاءِ الْعُطْلَةِ مَعَ أُسْرَتِهِ. فِي الْعَامِ الْمَاضِي مَكَثُوا فِي فُنْدُقٍ فِي مُرَّاكُشَ، وَالَّذِي قَدَّمَ أَنْشِطَةً مُمْتِعَةً لِلْأَطْفَالِ. لَكِنَّ طَارِقاً اخْتَارَ هَذَا الْعَامَ فُنْدُقاً رَخِيصاً بِجِوَارِ/قَرِيبٍ مِنَ الشَّاطِئِ. يَأْمُلُ أَنْ تَسْتَمْتِعَ زَوْجَتُهُ بِالتَّسَوُّقِ التَّقْلِيدِيِّ (الشَّعْبِيِّ) الْقَرِيبِ مِنَ الْفُنْدُقِ."
      },
      tip: "<strong>Examiner Tip (Q3):</strong> Always check the person and gender of every verb in translation passages: <strong>قَرَّرَ</strong> (he decided), <strong>مَكَثُوا</strong> (they stayed), <strong>حَجَزَ</strong> (he booked), and <strong>تَسْتَمْتِعَ</strong> (she enjoys — feminine for his wife!)."
    }
  ]
};
