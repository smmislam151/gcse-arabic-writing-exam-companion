/* ============================================================================
   Pearson Edexcel GCSE (9–1) Arabic — 1AA0/4H (Higher Tier) — Summer 2022
   Full Paper Replication, Guided Band Planning, Vocab/Grammar, Models & MS
   ============================================================================ */

const H22_Q1_CC_GRID = {
  title: "Question 1: Communication and Content Mark Grid — Higher Tier (12 marks)",
  bands: [
    { mark: "0", descHTML: "No rewardable material." },
    { mark: "1–3", descHTML: "<ul><li>Communicates brief information relevant to the task with little development; straightforward personal opinions with limited justification; variable register.</li></ul>" },
    { mark: "4–6", descHTML: "<ul><li>Communicates information relevant to the task with occasional development; attempts to interest and give convincing opinions; register evident with inconsistencies.</li></ul>" },
    { mark: "7–9", descHTML: "<ul><li>Communicates information relevant to the task with development of some key points; some creative language and occasional uncommon language; register mostly consistent.</li></ul>" },
    { mark: "10–12", descHTML: "<ul><li><strong>Communicates information relevant to the task with expansion of key points and ideas</strong> (all 4 bullets covered).</li><li><strong>Effective adaptation of language</strong> to narrate, inform, interest and give convincing personal opinions; frequent creative language, variety of vocabulary, some uncommon language.</li><li><strong>Appropriate use of informal register and style throughout</strong>, with minimal inconsistency.</li></ul>" }
  ]
};

const H22_Q1_LKA_GRID = {
  title: "Question 1: Linguistic Knowledge and Accuracy Mark Grid — Higher Tier (8 marks)",
  bands: [
    { mark: "0", descHTML: "No rewardable material." },
    { mark: "1–2", descHTML: "<ul><li>Straightforward grammatical structures, much repetition; brief, simple sentences; inconsistent references to past, present and future; errors often prevent meaning.</li></ul>" },
    { mark: "3–4", descHTML: "<ul><li>Mostly straightforward structures; occasionally extended sentences; some successful references to present events, less successful in past/future; errors often hinder clarity.</li></ul>" },
    { mark: "5–6", descHTML: "<ul><li>Different straightforward structures; some extended sentences; frequently accurate language with successful present references and occasional ambiguity in past/future.</li></ul>" },
    { mark: "7–8", descHTML: "<ul><li><strong>Some variation of grammatical structures, occasional complex item; frequently extended, well-linked sentences.</strong></li><li><strong>Generally accurate language and structures, including successful references to past, present and future events;</strong> errors occasionally hinder clarity.</li></ul>" }
  ]
};

const H22_Q2_CC_GRID = {
  title: "Question 2: Communication and Content Mark Grid — Higher Tier (16 marks)",
  bands: [
    { mark: "0", descHTML: "No rewardable material." },
    { mark: "1–4", descHTML: "<ul><li>Communicates occasionally detailed information with occasional justification; register with occasional inconsistency.</li></ul>" },
    { mark: "5–8", descHTML: "<ul><li>Communicates some detailed information with frequently effective development; some opinions justified; some uncommon language; register with few inconsistencies.</li></ul>" },
    { mark: "9–12", descHTML: "<ul><li>Communicates detailed information with mostly effective development; range of individual thoughts mostly justified; frequent uncommon language; predominantly appropriate register.</li></ul>" },
    { mark: "13–16", descHTML: "<ul><li><strong>Communicates detailed information relevant to the task, with consistently effective development of key points and ideas</strong> (all 4 bullets covered).</li><li><strong>Consistently effective adaptation of language</strong> to narrate, inform, interest/convince.</li><li><strong>Creative use of language to express and fully justify a wide range of individual thoughts, ideas and points of view;</strong> wide variety of vocabulary, many examples of uncommon language.</li><li><strong>Consistent use of appropriate formal register and style throughout.</strong></li></ul>" }
  ]
};

const H22_Q2_LKA_GRID = {
  title: "Question 2: Linguistic Knowledge and Accuracy Mark Grid — Higher Tier (12 marks)",
  bands: [
    { mark: "0", descHTML: "No rewardable material." },
    { mark: "1–3", descHTML: "<ul><li>Mainly straightforward structures with occasional repetitive complex language; some successful past, present and future references.</li></ul>" },
    { mark: "4–6", descHTML: "<ul><li>Some variation of structures; prolonged sequences of fluent writing; frequently successful past, present and future references.</li></ul>" },
    { mark: "7–9", descHTML: "<ul><li>Variety of structures including different examples of complex language; predominantly fluent; mostly successful past, present and future references.</li></ul>" },
    { mark: "10–12", descHTML: "<ul><li><strong>Uses a wide variety of grammatical structures, including complex language.</strong></li><li><strong>Fluent response throughout with extended, well-linked sentences.</strong></li><li><strong>Consistently accurate language and structures, consistently successful references to past, present and future events;</strong> any errors do not hinder clarity.</li></ul>" }
  ]
};

const H22_Q3_TRANS_GRID = {
  title: "Question 3: Translation Mark Grid — Higher Tier (12 marks)",
  bands: [
    { mark: "0", descHTML: "No rewardable material." },
    { mark: "1–3", descHTML: "<ul><li>Meaning of some individual words/phrases conveyed; frequent omissions or mother-tongue interference; regular errors prevent meaning.</li></ul>" },
    { mark: "4–6", descHTML: "<ul><li>Meaning partially communicated; some omissions/errors prevent meaning being conveyed.</li></ul>" },
    { mark: "7–8", descHTML: "<ul><li>Meaning mostly communicated; mostly accurate language with occasional errors hindering clarity.</li></ul>" },
    { mark: "9–12", descHTML: "<ul><li><strong>The meaning of the passage is fully communicated.</strong></li><li><strong>Consistently accurate language and structures,</strong> any errors do not hinder clarity.</li></ul>" }
  ]
};

window.PAPER_DATA = {
  id: "edexcel-1aa0-4h-jun22",
  board: "Pearson Edexcel",
  title: "GCSE Arabic — Paper 4: Writing in Arabic (Higher Tier)",
  code: "1AA0/4H",
  series: "Summer 2022",
  examDate: "Tuesday 7 June 2022 · Time allowed: 1 hour 25 minutes · No dictionary",
  refCode: "P71413RA / 1AA0_4H_MS_2022",
  totalMarks: 60,

  aoBreakdown: [
    { id: "Q1", label: "Q1 · Informal Writing (80–90w)", sub: "C&C 12m + LK&A 8m · Choose 1(a) or 1(b)", marks: 20, pct: 33 },
    { id: "Q2", label: "Q2 · Formal Writing (130–150w)", sub: "C&C 16m + LK&A 12m · Choose 2(a) or 2(b)", marks: 28, pct: 47 },
    { id: "Q3", label: "Q3 · Translation (EN → AR)", sub: "Combined C&C & LK&A · Approx. 15 mins", marks: 12, pct: 20 }
  ],

  topicBreakdown: [
    { code: "T1", name: "Identity & Culture (Book Club / Pets)", questions: "Q1(a) or Q1(b)", marks: 20, pct: 33 },
    { code: "T2/T3", name: "Holidays & School (Coastal Resort / Assembly)", questions: "Q2(a) or Q2(b)", marks: 28, pct: 47 },
    { code: "T4", name: "Future Aspirations (My Dream of the Future)", questions: "Q3 (Compulsory)", marks: 12, pct: 20 }
  ],

  questions: [
    /* ========================================================================
       QUESTION 1(a) — A book club (20 marks · 80–90 words)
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
      topicName: "Identity & Culture · A Book Club",
      type: "Informal Email · 80–90 words",
      choiceNote: "Choose either Question 1(a) or Question 1(b). Both options are included below for full revision.",
      englishTitle: "A book club",
      wordMin: 80,
      wordMax: 90,
      arScenario: "يَقُومُ صَدِيقُكَ يُوسُفُ بِتَأْسِيسِ \"نَادِي الْكِتَابِ الْإِلِكْتُرُونِيِّ\" عَبْرَ الْإِنْتَرْنِت لِمُنَاقَشَةِ الْقِصَصِ الْعَرَبِيَّةِ. أَنْتَ قَرَّرْتَ التَّسْجِيلَ فِي نَادِي الْكِتَابِ الْإِلِكْتُرُونِيِّ عَبْرَ الْإِنْتَرْنِت.",
      arTask: "اُكْتُبْ رِسَالَةَ بَرِيدٍ إِلِكْتُرُونِيَّةً غَيْرَ رَسْمِيَّةٍ إِلَى يُوسُفَ.",
      arBulletIntro: "يَجِبُ أَنْ تَذْكُرَ فِي الرِّسَالَةِ الْمَعْلُومَاتِ الْآتِيَةِ:",
      arBullets: [
        "قِصَّةٌ عَرَبِيَّةٌ تَقْرَؤُهَا حَالِيّاً",
        "لِمَاذَا اخْتَرْتَ تِلْكَ الْقِصَّةَ",
        "لِمَاذَا تَعْتَقِدُ أَنَّ يُوسُفَ يَجِبُ أَنْ يَقْرَأَ نَفْسَ الْقِصَّةِ",
        "مَا أَنْوَاعُ الْقِصَصِ الَّتِي تُخَطِّطُ لِقِرَاءَتِهَا بَعْدَ ذَلِكَ."
      ],
      arWordInstruction: "اُكْتُبْ مَا بَيْنَ 80 – 90 كَلِمَةً بِاللُّغَةِ الْعَرَبِيَّةِ.",
      workspaceChecklist: [
        "Friendly informal greeting + excitement about Youssef's online book club",
        "B1: An Arabic story you are currently reading (Present)",
        "B2: Why you chose that story (Past)",
        "B3: Why you think Youssef should read the same story (Opinion)",
        "B4: Types of stories you plan to read next (Future)",
        "3 tenses + connectives · 80–90 words"
      ],
      plan: {
        targetBand: "Band 10–12 (C&C) + Band 7–8 (LK&A)",
        questionTranslation: [
          { role: "Scenario", ar: "يَقُومُ صَدِيقُكَ يُوسُفُ بِتَأْسِيسِ \"نَادِي الْكِتَابِ الْإِلِكْتُرُونِيِّ\" عَبْرَ الْإِنْتَرْنِت لِمُنَاقَشَةِ الْقِصَصِ الْعَرَبِيَّةِ. أَنْتَ قَرَّرْتَ التَّسْجِيلَ فِي نَادِي الْكِتَابِ الْإِلِكْتُرُونِيِّ عَبْرَ الْإِنْتَرْنِت.", en: "Your friend Youssef is setting up an online 'E-Book Club' to discuss Arabic stories. You have decided to register for the online E-Book Club." },
          { role: "Task", ar: "اُكْتُبْ رِسَالَةَ بَرِيدٍ إِلِكْتُرُونِيَّةً غَيْرَ رَسْمِيَّةٍ إِلَى يُوسُفَ.", en: "Write an informal email to Youssef." },
          { role: "Intro", ar: "يَجِبُ أَنْ تَذْكُرَ فِي الرِّسَالَةِ الْمَعْلُومَاتِ الْآتِيَةِ:", en: "You must mention the following information in the email:" },
          { role: "Bullet 1", ar: "قِصَّةٌ عَرَبِيَّةٌ تَقْرَؤُهَا حَالِيّاً", en: "An Arabic story you are currently reading" },
          { role: "Bullet 2", ar: "لِمَاذَا اخْتَرْتَ تِلْكَ الْقِصَّةَ", en: "Why you chose that story" },
          { role: "Bullet 3", ar: "لِمَاذَا تَعْتَقِدُ أَنَّ يُوسُفَ يَجِبُ أَنْ يَقْرَأَ نَفْسَ الْقِصَّةِ", en: "Why you think Youssef should read the same story" },
          { role: "Bullet 4", ar: "مَا أَنْوَاعُ الْقِصَصِ الَّتِي تُخَطِّطُ لِقِرَاءَتِهَا بَعْدَ ذَلِكَ.", en: "What types of stories you plan to read after that." },
          { role: "Length", ar: "اُكْتُبْ مَا بَيْنَ 80 – 90 كَلِمَةً بِاللُّغَةِ الْعَرَبِيَّةِ.", en: "Write between 80–90 words in Arabic." }
        ],
        registerGuide: "Write an enthusiastic <strong>informal email</strong> to your friend <strong>Youssef (يُوسُف — masculine)</strong>. Praise his book club idea, tell him you registered, and cover present (reading now), past (why you chose it), recommendation, and future reading plans.",
        bullets: [
          { heading: "Bullet 1 · Story You're Reading Now", tense: "Present Tense", arPrompt: "قِصَّةٌ عَرَبِيَّةٌ تَقْرَؤُهَا حَالِيّاً", enGuide: "Name an Arabic story/novel you are currently reading and say briefly what it is about.", ideas: "'The Adventures of Sindbad' or a historical story about a young traveller in Andalusia." },
          { heading: "Bullet 2 · Why You Chose It", tense: "Past Tense", arPrompt: "لِمَاذَا اخْتَرْتَ تِلْكَ الْقِصَّةَ", enGuide: "Explain in the past tense why you picked this story.", ideas: "I chose it because my Arabic teacher recommended it and its title was exciting." },
          { heading: "Bullet 3 · Why Youssef Should Read It", tense: "Present + Opinion", arPrompt: "لِمَاذَا تَعْتَقِدُ أَنَّ يُوسُفَ يَجِبُ أَنْ يَقْرَأَ نَفْسَ الْقِصَّةِ", enGuide: "Persuade Youssef directly using 'you' (يَجِبُ أَنْ تَقْرَأَهَا) and justify why he'll love it.", ideas: "Because you love adventure and mystery, its language is clear, and it teaches great lessons." },
          { heading: "Bullet 4 · Future Story Genres", tense: "Future Tense", arPrompt: "مَا أَنْوَاعُ الْقِصَصِ الَّتِي تُخَطِّطُ لِقِرَاءَتِهَا بَعْدَ ذَلِكَ", enGuide: "Say what genres you will read next in the future tense.", ideas: "Next I will read detective stories, science fiction, and Arabic historical biographies." }
        ],
        vocab: [
          { ar: "نَادِي الْكِتَابِ الْإِلِكْتُرُونِيِّ", en: "the online e-book club" },
          { ar: "فِكْرَةٌ رَائِعَةٌ جِدّاً", en: "a very wonderful idea" },
          { ar: "قَرَّرْتُ التَّسْجِيلَ", en: "I decided to register" },
          { ar: "أَقْرَأُ حَالِيّاً قِصَّةً شَيِّقَةً", en: "I am currently reading an exciting story" },
          { ar: "مُغَامَرَاتُ السِّنْدِبَادِ", en: "The Adventures of Sindbad" },
          { ar: "اِخْتَرْتُهَا لِأَنَّ", en: "I chose it (f.) because" },
          { ar: "أَسْلُوبُهَا سَهْلٌ وَجَمِيلٌ", en: "its style is easy and beautiful" },
          { ar: "الْقِصَصُ الْبُولِيسِيَّةُ", en: "detective stories" },
          { ar: "الْخَيَالُ الْعِلْمِيُّ", en: "science fiction" },
          { ar: "الرِّوَايَاتُ التَّارِيخِيَّةُ", en: "historical novels" }
        ],
        grammar: [
          { title: "Current Action + Demonstrative (أَقْرَأُ حَالِيّاً ... تِلْكَ الْقِصَّةَ)", band: "Band 7–8 LK&A", note: "Pair present tense حَالِيّاً (currently) with past اِخْتَرْتُهَا (I chose it) cleanly.", ar: "أَقْرَأُ حَالِيّاً قِصَّةَ \"مُغَامَرَاتِ السِّنْدِبَادِ\"، وَقَدِ اخْتَرْتُهَا لِأَنَّ مُعَلِّمِي نَصَحَنِي بِهَا.", en: "I am currently reading 'The Adventures of Sindbad', and I chose it because my teacher recommended it to me." },
          { title: "Direct Friendly Recommendation (أَعْتَقِدُ أَنَّكَ يَجِبُ أَنْ تَقْرَأَهَا)", band: "Band 10–12 C&C", note: "Address Youssef directly with 2nd person (تَقْرَأَهَا / سَتَسْتَمْتِعُ) instead of 3rd person.", ar: "أَعْتَقِدُ أَنَّكَ يَجِبُ أَنْ تَقْرَأَ هَذِهِ الْقِصَّةَ لِأَنَّكَ تُحِبُّ الْمُغَامَرَاتِ وَالْغُمُوضَ.", en: "I think you should read this story because you love adventures and mystery." },
          { title: "Future Reading Plans (بَعْدَ ذَلِكَ، سَأَقْرَأُ)", band: "Band 7–8 LK&A", note: "Use sequence marker بَعْدَ ذَلِكَ (after that) + future سَأَقْرَأُ for Bullet 4.", ar: "بَعْدَ ذَلِكَ، سَأَقْرَأُ الْقِصَصَ الْبُولِيسِيَّةَ وَرِوَايَاتِ الْخَيَالِ الْعِلْمِيِّ مَعَ أَعْضَاءِ النَّادِي.", en: "After that, I will read detective stories and science-fiction novels with the club members." },
          { title: "Non-Human Plural Adjectives (الْقِصَصُ التَّارِيخِيَّةُ وَالْبُولِيسِيَّةُ)", band: "Band 7–8 LK&A", note: "قِصَص (stories) is non-human plural, so all genre adjectives take feminine singular ة.", ar: "أُفَضِّلُ الْقِصَصَ التَّارِيخِيَّةَ وَالْبُولِيسِيَّةَ لِأَنَّهَا مُمْتِعَةٌ وَمُفِيدَةٌ لِلْغَايَةِ.", en: "I prefer historical and detective stories because they are extremely enjoyable and useful." }
        ],
        upgrade: {
          midLabel: "Band 4–6 C&C",
          midAr: "أَقْرَأُ قِصَّةً جَمِيلَةً. اِخْتَرْتُهَا لِأَنَّهَا جَيِّدَةٌ. يُوسُفُ يَجِبُ أَنْ يَقْرَأَهَا. أُحِبُّ قِصَصَ التَّارِيخِ.",
          midEn: "I am reading a nice story. I chose it because it is good. Youssef must read it. I like history stories.",
          midWhy: "Repetitive basic adjectives, 3rd-person reference to Youssef instead of talking to him, and missing future tense.",
          topLabel: "Band 10–12 C&C",
          topAr: "أَهْلاً يُوسُفُ! فِكْرَةُ النَّادِي رَائِعَةٌ وَقَدْ سَجَّلْتُ فِيهِ فَوْراً! أَقْرَأُ حَالِيّاً قِصَّةَ السِّنْدِبَادِ وَقَدِ اخْتَرْتُهَا لِأَنَّ أَحْدَاثَهَا مُثِيرَةٌ، وَأَعْتَقِدُ أَنَّكَ سَتَسْتَمْتِعُ بِهَا كَثِيراً!",
          topEn: "Hi Youssef! The club idea is wonderful and I registered for it immediately! I am currently reading the story of Sindbad and I chose it because its events are exciting, and I think you will enjoy it very much!",
          topWhy: "Enthusiastic informal tone, direct 2nd-person engagement, past/present/future mastery."
        }
      },
      model: {
        wordCount: 82,
        paragraphs: [
          { ar: "أَهْلاً صَدِيقِي الْعَزِيزَ يُوسُفُ! كَيْفَ حَالُكَ؟ فِكْرَةُ تَأْسِيسِ نَادِي الْكِتَابِ الْإِلِكْتُرُونِيِّ عَبْرَ الْإِنْتَرْنِت رَائِعَةٌ جِدّاً، وَلِذَلِكَ قَرَّرْتُ التَّسْجِيلَ فِيهِ فَوْراً.", en: "Hi my dear friend Youssef! How are you? The idea of founding the online e-book club is very wonderful, so I decided to register for it immediately.", tags: ["Informal Register"] },
          { ar: "أَقْرَأُ حَالِيّاً قِصَّةً عَرَبِيَّةً شَيِّقَةً بِعُنْوَانِ \"مُغَامَرَاتِ السِّنْدِبَادِ\"، وَقَدِ اخْتَرْتُهَا الْأُسْبُوعَ الْمَاضِيَ لِأَنَّ مُعَلِّمِي نَصَحَنِي بِهَا وَلِأَنَّ عُنْوَانَهَا الْجَمِيلَ جَذَبَ انْتِبَاهِي كَثِيراً.", en: "I am currently reading an exciting Arabic story titled 'The Adventures of Sindbad', and I chose it last week because my teacher recommended it to me and its lovely title really caught my attention.", tags: ["Bullets 1 & 2", "Present + Past"] },
          { ar: "أَعْتَقِدُ أَنَّكَ يَجِبُ أَنْ تَقْرَأَ نَفْسَ الْقِصَّةِ لِأَنَّكَ تُحِبُّ الْمُغَامَرَاتِ وَالسَّفَرَ، كَمَا أَنَّ لُغَتَهَا وَاضِحَةٌ وَأَحْدَاثَهَا مُثِيرَةٌ وَلَا يُمْكِنُ التَّوَقُّفُ عَنْ قِرَاءَتِهَا.", en: "I think you should read the same story because you love adventures and travel, and its language is clear and its events are thrilling and impossible to put down.", tags: ["Bullet 3", "Justified Opinion"] },
          { ar: "بَعْدَ ذَلِكَ، سَأُخَطِّطُ لِقِرَاءَةِ الْقِصَصِ الْبُولِيسِيَّةِ وَرِوَايَاتِ الْخَيَالِ الْعِلْمِيِّ وَالتَّارِيخِيَّةِ لِنُنَاقِشَهَا مَعاً فِي النَّادِي كُلَّ أُسْبُوعٍ. أَرَاكَ قَرِيباً!", en: "After that, I will plan to read detective stories, science-fiction, and historical novels so we can discuss them together in the club every week. See you soon!", tags: ["Bullet 4", "Future Tense"] }
        ],
        enTranslation: "Hi my dear friend Youssef! How are you? The idea of founding the online e-book club is very wonderful, so I decided to register for it immediately. I am currently reading an exciting Arabic story titled 'The Adventures of Sindbad', and I chose it last week because my teacher recommended it to me and its lovely title really caught my attention. I think you should read the same story because you love adventures and travel, and its language is clear and its events are thrilling and impossible to put down. After that, I will plan to read detective stories, science-fiction, and historical novels so we can discuss them together in the club every week. See you soon!",
        bandNote: "Hits 10–12 C&C & 7–8 LK&A: warm informal email to Youssef, all 4 bullets expanded, clear present/past/future shifts, 82 Arabic words."
      },
      markScheme: {
        summary: "20 marks total: Communication & Content (12 marks) + Linguistic Knowledge & Accuracy (8 marks). Informal register required; approx. 80–90 words.",
        grids: [H22_Q1_CC_GRID, H22_Q1_LKA_GRID]
      },
      tip: "<strong>Examiner Tip (Q1a):</strong> Remember you are writing <em>to</em> Youssef — don't write 'Youssef should read' in the 3rd person; say <strong>يَجِبُ أَنْ تَقْرَأَ</strong> ('you should read') for authentic informal register!"
    },

    /* ========================================================================
       QUESTION 1(b) — The pets (20 marks · 80–90 words)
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
      topicName: "Identity & Culture · The Pets",
      type: "Informal Letter · 80–90 words",
      choiceNote: "Alternative to Question 1(a). In the exam, answer only 1(a) OR 1(b).",
      englishTitle: "The pets",
      wordMin: 80,
      wordMax: 90,
      arScenario: "تُفَكِّرُ أَمِيرَةُ ابْنَةُ خَالِكَ فِي شِرَاءِ أَوَّلِ حَيَوَانٍ أَلِيفٍ لَهَا، وَهِيَ تُرِيدُ نَصِيحَتَكَ بِشَأْنِ الْحَيَوَانِ الَّذِي تَخْتَارُهُ.",
      arTask: "اُكْتُبْ رِسَالَةً غَيْرَ رَسْمِيَّةٍ لِأَمِيرَةَ وَبِمَا تَنْصَحُهَا بِهِ.",
      arBulletIntro: "يَجِبُ عَلَيْكَ أَنْ تَذْكُرَ الْمَعْلُومَاتِ التَّالِيَةِ:",
      arBullets: [
        "وَصْفٌ لِحَيَوَانِكَ الْأَوَّلِ الْأَلِيفِ",
        "أَيْنَ وَجَدْتَ الْحَيَوَانَاتِ الْمَنْزِلِيَّةَ لِلشِّرَاءِ",
        "مَا هِيَ صُعُوبَاتُ الْحُصُولِ عَلَى حَيَوَانٍ أَلِيفٍ",
        "لِمَاذَا يَجِبُ أَنْ تَعْتَنِيَ بِحَيَوَانِكَ الْأَلِيفِ."
      ],
      arWordInstruction: "اُكْتُبْ مَا بَيْنَ 80 – 90 كَلِمَةً بِاللُّغَةِ الْعَرَبِيَّةِ.",
      letterOpening: "اِبْنَةُ خَالِي أَمِيرَةُ",
      letterClosing: "وَلَكِ خَالِصُ تَحِيَّاتِي",
      workspaceChecklist: [
        "Use feminine address (ـكِ / أَنْصَحُكِ) for cousin Amira",
        "B1: Describe your first pet (Past)",
        "B2: Where you found pets for sale (Past)",
        "B3: Difficulties of getting/owning a pet (Present)",
        "B4: Why you must look after your pet + future advice",
        "3 tenses + connectives · 80–90 words"
      ],
      plan: {
        targetBand: "Band 10–12 (C&C) + Band 7–8 (LK&A)",
        questionTranslation: [
          { role: "Scenario", ar: "تُفَكِّرُ أَمِيرَةُ ابْنَةُ خَالِكَ فِي شِرَاءِ أَوَّلِ حَيَوَانٍ أَلِيفٍ لَهَا، وَهِيَ تُرِيدُ نَصِيحَتَكَ بِشَأْنِ الْحَيَوَانِ الَّذِي تَخْتَارُهُ.", en: "Your cousin Amira is thinking of buying her first pet, and she wants your advice on which animal to choose." },
          { role: "Task", ar: "اُكْتُبْ رِسَالَةً غَيْرَ رَسْمِيَّةٍ لِأَمِيرَةَ وَبِمَا تَنْصَحُهَا بِهِ.", en: "Write an informal letter to Amira with what you advise her." },
          { role: "Intro", ar: "يَجِبُ عَلَيْكَ أَنْ تَذْكُرَ الْمَعْلُومَاتِ التَّالِيَةِ:", en: "You must mention the following information:" },
          { role: "Bullet 1", ar: "وَصْفٌ لِحَيَوَانِكَ الْأَوَّلِ الْأَلِيفِ", en: "A description of your first pet" },
          { role: "Bullet 2", ar: "أَيْنَ وَجَدْتَ الْحَيَوَانَاتِ الْمَنْزِلِيَّةَ لِلشِّرَاءِ", en: "Where you found pets for sale" },
          { role: "Bullet 3", ar: "مَا هِيَ صُعُوبَاتُ الْحُصُولِ عَلَى حَيَوَانٍ أَلِيفٍ", en: "What the difficulties of getting a pet are" },
          { role: "Bullet 4", ar: "لِمَاذَا يَجِبُ أَنْ تَعْتَنِيَ بِحَيَوَانِكَ الْأَلِيفِ.", en: "Why you must look after your pet." },
          { role: "Length", ar: "اُكْتُبْ مَا بَيْنَ 80 – 90 كَلِمَةً بِاللُّغَةِ الْعَرَبِيَّةِ.", en: "Write between 80–90 words in Arabic." }
        ],
        registerGuide: "Write a warm <strong>informal letter</strong> to your female cousin <strong>Amira (أَمِيرَة — feminine!)</strong>. Use feminine pronouns throughout (أَنْصَحُكِ / لَكِ / سَتُحِبِّينَهُ) and include past, present, and future tenses.",
        bullets: [
          { heading: "Bullet 1 · Your First Pet", tense: "Past Tense", arPrompt: "وَصْفٌ لِحَيَوَانِكَ الْأَوَّلِ الْأَلِيفِ", enGuide: "Describe your first pet (species, colour, personality) in the past tense.", ideas: "My first pet was a small white cat with blue eyes; it was calm, playful, and very affectionate." },
          { heading: "Bullet 2 · Where You Found Pets", tense: "Past Tense", arPrompt: "أَيْنَ وَجَدْتَ الْحَيَوَانَاتِ الْمَنْزِلِيَّةَ لِلشِّرَاءِ", enGuide: "Say where you found pets to buy or adopt.", ideas: "I found it at a reliable pet shop near the city centre / local animal shelter." },
          { heading: "Bullet 3 · Difficulties of Getting a Pet", tense: "Present Tense", arPrompt: "مَا هِيَ صُعُوبَاتُ الْحُصُولِ عَلَى حَيَوَانٍ أَلِيفٍ", enGuide: "Mention realistic challenges (cost, time, cleaning, vet visits).", ideas: "Pets need daily feeding, cleaning, vet costs, and patience, especially during holidays." },
          { heading: "Bullet 4 · Why You Must Care for It", tense: "Present + Future", arPrompt: "لِمَاذَا يَجِبُ أَنْ تَعْتَنِيَ بِحَيَوَانِكَ الْأَلِيفِ", enGuide: "Explain why caring for a pet is a duty + add a future wish for Amira.", ideas: "Because it is a living creature that needs love and food; if you care for it, you will enjoy a loyal friend!" }
        ],
        vocab: [
          { ar: "أَنْصَحُكِ بِشِرَاءِ قِطَّةٍ", en: "I advise you (f.) to buy a cat" },
          { ar: "حَيَوَانٌ أَلِيفٌ وَلَطِيفٌ", en: "a friendly, gentle pet" },
          { ar: "قِطَّةٌ بَيْضَاءُ صَغِيرَةٌ", en: "a small white cat" },
          { ar: "مَتْجَرُ الْحَيَوَانَاتِ الْأَلِيفَةِ", en: "the pet shop" },
          { ar: "مَسْؤُولِيَّةٌ كَبِيرَةٌ", en: "a big responsibility" },
          { ar: "الطَّبِيبُ الْبَيْطَرِيُّ", en: "the vet" },
          { ar: "التَّغْذِيَةُ وَالنَّظَافَةُ الْيَوْمِيَّةُ", en: "daily feeding and cleaning" },
          { ar: "كَائِنٌ حَيٌّ يَحْتَاجُ إِلَى الرِّعَايَةِ", en: "a living creature needing care" },
          { ar: "صَدِيقٌ وَفِيٌّ", en: "a loyal friend" },
          { ar: "سَتَسْتَمْتِعِينَ مَعَهَا كَثِيراً", en: "you (f.) will enjoy being with her very much" }
        ],
        grammar: [
          { title: "Feminine Advice Structure (أَنْصَحُكِ بِـ — I advise you f.)", band: "Band 7–8 LK&A", note: "Keep feminine ـكِ consistent for Amira: أَنْصَحُكِ، عَزِيزَتِي، سَتَسْتَمْتِعِينَ.", ar: "أَنْصَحُكِ يَا عَزِيزَتِي بِشِرَاءِ قِطَّةٍ لِأَنَّهَا هَادِئَةٌ وَلَطِيفَةٌ جِدّاً.", en: "I advise you (f.), my dear, to buy a cat because it is very calm and gentle." },
          { title: "Past Description with كَانَتْ (My First Pet Was)", band: "Band 7–8 LK&A", note: "Use feminine كَانَتْ when describing a female cat (قِطَّة) or masculine كَانَ for a dog/bird.", ar: "كَانَ حَيَوَانِي الْأَوَّلُ قِطَّةً بَيْضَاءَ صَغِيرَةً ذَاتَ عَيْنَيْنِ زَرْقَاوَيْنِ.", en: "My first pet was a small white cat with blue eyes." },
          { title: "Expressing Challenge with وَلَكِنْ / مِنْ صُعُوبَاتِ", band: "Band 10–12 C&C", note: "Smoothly introduce Bullet 3 (difficulties) with a balanced contrast.", ar: "مِنْ صُعُوبَاتِ تَرْبِيَةِ حَيَوَانٍ أَلِيفٍ أَنَّهُ يَحْتَاجُ إِلَى وَقْتٍ وَتَكَالِيفَ لِلطَّبِيبِ الْبَيْطَرِيِّ.", en: "Among the difficulties of raising a pet is that it needs time and vet costs." },
          { title: "Future Encouragement (سَتَجِدِينَ فِيهَا صَدِيقاً وَفِيّاً)", band: "Band 7–8 LK&A", note: "Use 2nd-person feminine future (سَتَجِدِينَ / سَتَسْتَمْتِعِينَ) to include the future time frame.", ar: "إِذَا اعْتَنَيْتِ بِهَا جَيِّداً، فَسَتَجِدِينَ فِيهَا صَدِيقاً وَفِيّاً وَسَتَسْتَمْتِعِينَ كَثِيراً.", en: "If you (f.) look after her well, you will find in her a loyal friend and enjoy it very much." }
        ],
        upgrade: {
          midLabel: "Band 4–6 C&C",
          midAr: "كَانَ عِنْدِي قِطَّةٌ بَيْضَاءُ. وَجَدْتُهَا فِي مَحَلٍّ. الْحَيَوَانُ صَعْبٌ. يَجِبُ أَنْ نُطْعِمَهُ.",
          midEn: "I had a white cat. I found it in a shop. The animal is difficult. We must feed it.",
          midWhy: "Brief sentences, no advice to Amira, missing feminine address, and no future tense.",
          topLabel: "Band 10–12 C&C",
          topAr: "أَهْلاً عَزِيزَتِي أَمِيرَةُ! أَنْصَحُكِ بِشِرَاءِ قِطَّةٍ، فَقَدْ كَانَ حَيَوَانِي الْأَوَّلُ قِطَّةً بَيْضَاءَ لَطِيفَةً وَجَدْتُهَا فِي مَتْجَرٍ مَوْثُوقٍ. إِذَا اعْتَنَيْتِ بِهَا، فَسَتَكُونُ أَفْضَلَ صَدِيقَةٍ لَكِ!",
          topEn: "Hi my dear Amira! I advise you to buy a cat, as my first pet was a gentle white cat that I found in a reliable shop. If you look after her, she will be your best friend!",
          topWhy: "Warm feminine register to Amira, past/present/future handled smoothly, and thoughtful advice."
        }
      },
      model: {
        wordCount: 83,
        paragraphs: [
          { ar: "كَيْفَ حَالُكِ يَا عَزِيزَتِي؟ أَتَمَنَّى أَنْ تَكُونِي بِخَيْرٍ! أَنَا سَعِيدٌ جِدّاً لِأَنَّكِ تُفَكِّرِينَ فِي شِرَاءِ أَوَّلِ حَيَوَانٍ أَلِيفٍ لَكِ، وَأَنْصَحُكِ بِاخْتِيَارِ قِطَّةٍ لَطِيفَةٍ!", en: "How are you, my dear? I hope you are well! I am very happy that you are thinking of buying your first pet, and I advise you to choose a gentle cat!", tags: ["Informal Feminine Register"] },
          { ar: "لَقَدْ كَانَ حَيَوَانِي الْأَوَّلُ قِطَّةً بَيْضَاءَ صَغِيرَةً ذَاتَ عَيْنَيْنِ زَرْقَاوَيْنِ، وَكَانَتْ هَادِئَةً وَمَرِحَةً جِدّاً وَتُحِبُّ اللَّعِبَ فِي الْبَيْتِ.", en: "My first pet was a small white cat with blue eyes, and she was very calm and playful and loved playing in the house.", tags: ["Bullet 1", "Past Tense"] },
          { ar: "وَجَدْتُهَا فِي مَتْجَرٍ مَوْثُوقٍ وَنَظِيفٍ لِلْحَيَوَانَاتِ الْمَنْزِلِيَّةِ بِوَسَطِ الْمَدِينَةِ.", en: "I found her in a reliable, clean pet shop in the city centre.", tags: ["Bullet 2", "Past Tense"] },
          { ar: "وَلَكِنْ مِنْ صُعُوبَاتِ الْحُصُولِ عَلَى حَيَوَانٍ أَلِيفٍ أَنَّهُ مَسْؤُولِيَّةٌ يَوْمِيَّةٌ يَحْتَاجُ إِلَى التَّنْظِيفِ وَزِيَارَةِ الطَّبِيبِ الْبَيْطَرِيِّ.", en: "However, one of the difficulties of getting a pet is that it is a daily responsibility requiring cleaning and visiting the vet.", tags: ["Bullet 3", "Contrast"] },
          { ar: "يَجِبُ أَنْ نَعْتَنِيَ بِالْحَيَوَانِ الْأَلِيفِ لِأَنَّهُ كَائِنٌ حَيٌّ يَحْتَاجُ إِلَى الْحُبِّ وَالطَّعَامِ، وَسَتَسْتَمْتِعِينَ مَعَهُ كَثِيراً فِي الْمُسْتَقْبَلِ!", en: "We must look after a pet because it is a living creature that needs love and food, and you will enjoy being with it very much in the future!", tags: ["Bullet 4", "Future Feminine"] }
        ],
        enTranslation: "How are you, my dear? I hope you are well! I am very happy that you are thinking of buying your first pet, and I advise you to choose a gentle cat! My first pet was a small white cat with blue eyes, and she was very calm and playful and loved playing in the house. I found her in a reliable, clean pet shop in the city centre. However, one of the difficulties of getting a pet is that it is a daily responsibility requiring cleaning and visiting the vet. We must look after a pet because it is a living creature that needs love and food, and you will enjoy being with it very much in the future!",
        bandNote: "Hits 10–12 C&C & 7–8 LK&A: consistent feminine informal register to Amira (حَالُكِ / أَنْصَحُكِ / سَتَسْتَمْتِعِينَ), all 4 bullets expanded, 3 tenses accurate, 83 Arabic words."
      },
      markScheme: {
        summary: "20 marks total: Communication & Content (12 marks) + Linguistic Knowledge & Accuracy (8 marks). Informal register required; approx. 80–90 words.",
        grids: [H22_Q1_CC_GRID, H22_Q1_LKA_GRID]
      },
      tip: "<strong>Examiner Tip (Q1b):</strong> The pre-printed closing <strong>وَلَكِ خَالِصُ تَحِيَّاتِي</strong> reminds you that Amira is female — make sure every 'you' pronoun and verb uses feminine forms (<strong>أَنْصَحُكِ / سَتَسْتَمْتِعِينَ</strong>)!"
    },

    /* ========================================================================
       QUESTION 2(a) — Coastal resort (28 marks · 130–150 words)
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
      topicCode: "T2/T3",
      topicName: "Holidays & Travel · Coastal Resort in Sharjah",
      type: "Formal Feedback Email · 130–150 words",
      choiceNote: "Choose either Question 2(a) or Question 2(b). Both options are included below for full revision.",
      englishTitle: "Coastal resort",
      wordMin: 130,
      wordMax: 150,
      arScenario: "أَنْتَ رَجَعْتَ مِنَ الْعُطْلَةِ، وَاسْتَلَمْتَ رِسَالَةً إِلِكْتُرُونِيَّةً مِنْ مُدِيرِ الْفُنْدُقِ فِي \"الشَّارِقَةِ\" بِالْإِمَارَاتِ الْعَرَبِيَّةِ الْمُتَّحِدَةِ يَسْأَلُ عَنْ تَجْرِبَتِكَ فِي الْمُنْتَجَعِ الْبَحْرِيِّ.",
      arTask: "اُكْتُبْ رِسَالَةً رَسْمِيَّةً إِلِكْتُرُونِيَّةً إِلَى مُدِيرِ الْفُنْدُقِ لِتُوَضِّحَ رَأْيَكَ فِي الْمُنْتَجَعِ.",
      arBulletIntro: "يَجِبُ عَلَيْكَ أَنْ تَذْكُرَ الْمَعْلُومَاتِ التَّالِيَةِ:",
      arBullets: [
        "لِمَاذَا اخْتَرْتَ هَذَا الْمُنْتَجَعَ الْمُطِلَّ عَلَى الْبَحْرِ",
        "مَا أَكْثَرُ شَيْءٍ اسْتَمْتَعْتَ بِهِ عَلَى الشَّاطِئِ",
        "كَيْفَ اسْتَقْبَلَكَ الْعَامِلُونَ فِي الْفُنْدُقِ",
        "مَا هِيَ التَّحْسِينَاتُ الَّتِي سَيَتَمَكَّنُ الْمُدِيرُ مِنْ تَطْوِيرِهَا فِي إِقَامَتِكَ الْقَادِمَةِ."
      ],
      arJustify: "يَجِبُ أَنْ تُبَرِّرَ أَفْكَارَكَ وَآرَاءَكَ.",
      arWordInstruction: "اُكْتُبْ مَا بَيْنَ 130 – 150 كَلِمَةً بِاللُّغَةِ الْعَرَبِيَّةِ.",
      letterOpening: "السَّيِّدُ مُدِيرُ الْمُنْتَجَعِ",
      letterClosing: "وَلَكُمْ جَزِيلُ الشُّكْرِ وَالِاحْتِرَامِ",
      workspaceChecklist: [
        "Polite formal feedback email to the Resort Manager in Sharjah",
        "B1: Why you chose this sea-view resort (Past + Justification)",
        "B2: What you enjoyed most on the beach (Past + Detail)",
        "B3: How the hotel staff welcomed you (Past)",
        "B4: Constructive improvements for your next stay (Future)",
        "Justified opinions + complex structures · 130–150 words"
      ],
      plan: {
        targetBand: "Band 13–16 (C&C) + Band 10–12 (LK&A)",
        questionTranslation: [
          { role: "Scenario", ar: "أَنْتَ رَجَعْتَ مِنَ الْعُطْلَةِ، وَاسْتَلَمْتَ رِسَالَةً إِلِكْتُرُونِيَّةً مِنْ مُدِيرِ الْفُنْدُقِ فِي \"الشَّارِقَةِ\" بِالْإِمَارَاتِ الْعَرَبِيَّةِ الْمُتَّحِدَةِ يَسْأَلُ عَنْ تَجْرِبَتِكَ فِي الْمُنْتَجَعِ الْبَحْرِيِّ.", en: "You have returned from holiday and received an email from the hotel manager in Sharjah (UAE) asking about your experience at the coastal resort." },
          { role: "Task", ar: "اُكْتُبْ رِسَالَةً رَسْمِيَّةً إِلِكْتُرُونِيَّةً إِلَى مُدِيرِ الْفُنْدُقِ لِتُوَضِّحَ رَأْيَكَ فِي الْمُنْتَجَعِ.", en: "Write a formal email to the hotel manager explaining your opinion of the resort." },
          { role: "Intro", ar: "يَجِبُ عَلَيْكَ أَنْ تَذْكُرَ الْمَعْلُومَاتِ التَّالِيَةِ:", en: "You must mention the following information:" },
          { role: "Bullet 1", ar: "لِمَاذَا اخْتَرْتَ هَذَا الْمُنْتَجَعَ الْمُطِلَّ عَلَى الْبَحْرِ", en: "Why you chose this sea-view resort" },
          { role: "Bullet 2", ar: "مَا أَكْثَرُ شَيْءٍ اسْتَمْتَعْتَ بِهِ عَلَى الشَّاطِئِ", en: "What you enjoyed most on the beach" },
          { role: "Bullet 3", ar: "كَيْفَ اسْتَقْبَلَكَ الْعَامِلُونَ فِي الْفُنْدُقِ", en: "How the hotel staff welcomed you" },
          { role: "Bullet 4", ar: "مَا هِيَ التَّحْسِينَاتُ الَّتِي سَيَتَمَكَّنُ الْمُدِيرُ مِنْ تَطْوِيرِهَا فِي إِقَامَتِكَ الْقَادِمَةِ.", en: "What improvements the manager will be able to develop for your next stay." },
          { role: "Justify", ar: "يَجِبُ أَنْ تُبَرِّرَ أَفْكَارَكَ وَآرَاءَكَ.", en: "You must justify your ideas and opinions." },
          { role: "Length", ar: "اُكْتُبْ مَا بَيْنَ 130 – 150 كَلِمَةً بِاللُّغَةِ الْعَرَبِيَّةِ.", en: "Write between 130–150 words in Arabic." }
        ],
        registerGuide: "Write a balanced, courteous <strong>formal feedback email</strong> to the Resort Manager in Sharjah (<strong>السَّيِّدُ مُدِيرُ الْمُنْتَجَعِ</strong> — pre-printed). Praise the positives genuinely and phrase Bullet 4's improvements constructively and diplomatically.",
        bullets: [
          { heading: "Bullet 1 · Why You Chose This Resort", tense: "Past + Justify", arPrompt: "لِمَاذَا اخْتَرْتَ هَذَا الْمُنْتَجَعَ الْمُطِلَّ عَلَى الْبَحْرِ", enGuide: "Explain why you picked this Sharjah sea-view resort.", ideas: "Excellent online reviews, quiet sea-view location in Sharjah, and reasonable family prices." },
          { heading: "Bullet 2 · Best Thing on the Beach", tense: "Past Tense", arPrompt: "مَا أَكْثَرُ شَيْءٍ اسْتَمْتَعْتَ بِهِ عَلَى الشَّاطِئِ", enGuide: "Describe vividly what you loved most on the beach.", ideas: "Swimming in crystal-clear warm water, watching the sunset, and enjoying water sports." },
          { heading: "Bullet 3 · Staff Welcome", tense: "Past Tense", arPrompt: "كَيْفَ اسْتَقْبَلَكَ الْعَامِلُونَ فِي الْفُنْدُقِ", enGuide: "Narrate how the staff received you upon arrival.", ideas: "Warm smiles, refreshing Arabic coffee and dates, fast check-in, and helpful service throughout." },
          { heading: "Bullet 4 · Improvements for Next Stay", tense: "Future / Diplomatic", arPrompt: "مَا هِيَ التَّحْسِينَاتُ الَّتِي سَيَتَمَكَّنُ الْمُدِيرُ مِنْ تَطْوِيرِهَا فِي إِقَامَتِكَ الْقَادِمَةِ", enGuide: "Suggest 2 polite, justified improvements for your next visit.", ideas: "Faster Wi-Fi in rooms, wider variety of healthy breakfast options, and more shaded sunbeds on the beach." }
        ],
        vocab: [
          { ar: "الْمُنْتَجَعُ الْبَحْرِيُّ فِي الشَّارِقَةِ", en: "the coastal resort in Sharjah" },
          { ar: "تَقْيِيمَاتٌ مُمْتَازَةٌ عَلَى الْإِنْتَرْنِت", en: "excellent online reviews" },
          { ar: "مَوْقِعٌ هَادِئٌ مُطِلٌّ عَلَى الْبَحْرِ", en: "a quiet sea-view location" },
          { ar: "الْمِيَاهُ الصَّافِيَةُ وَالرِّمَالُ الذَّهَبِيَّةُ", en: "clear water and golden sands" },
          { ar: "مَنْظَرُ غُرُوبِ الشَّمْسِ", en: "the view of the sunset" },
          { ar: "اِسْتِقْبَالٌ حَافِلٌ وَابْتِسَامَةٌ دَافِئَةٌ", en: "a warm welcome and friendly smile" },
          { ar: "الْقَهْوَةُ الْعَرَبِيَّةُ وَالتَّمْرُ", en: "Arabic coffee and dates" },
          { ar: "أَقْتَرِحُ بَعْضَ التَّحْسِينَاتِ", en: "I suggest some improvements" },
          { ar: "تَحْسِينُ سُرْعَةِ الْإِنْتَرْنِت", en: "improving internet speed" },
          { ar: "إِقَامَتِي الْقَادِمَةُ", en: "my next stay" }
        ],
        grammar: [
          { title: "Superlative Highlight (كَانَ أَكْثَرُ مَا اسْتَمْتَعْتُ بِهِ هُوَ)", band: "Band 10–12 LK&A", note: "Directly and eloquently answers Bullet 2 ('what you enjoyed most').", ar: "كَانَ أَكْثَرُ مَا اسْتَمْتَعْتُ بِهِ عَلَى الشَّاطِئِ هُوَ السِّبَاحَةُ فِي الْمِيَاهِ الصَّافِيَةِ وَمُشَاهَدَةُ الْغُرُوبِ.", en: "What I enjoyed most on the beach was swimming in the clear water and watching the sunset." },
          { title: "Formal Praise of Staff (اِسْتَقْبَلَنَا الْعَامِلُونَ بِحَفَاوَةٍ)", band: "Band 13–16 C&C", note: "Elevated formal vocabulary (بِحَفَاوَةٍ وَتَرْحَابٍ) for Bullet 3.", ar: "اِسْتَقْبَلَنَا الْعَامِلُونَ بِحَفَاوَةٍ بَالِغَةٍ، فَقَدَّمُوا لَنَا الْقَهْوَةَ الْعَرَبِيَّةَ وَالتَّمْرَ فَوْرَ وُصُولِنَا.", en: "The staff welcomed us with great warmth, serving us Arabic coffee and dates as soon as we arrived." },
          { title: "Diplomatic Concession (عَلَى الرَّغْمِ مِنْ ... إِلَّا أَنَّنِي أَقْتَرِحُ)", band: "Band 10–12 LK&A", note: "Ideal polite transition from praise to constructive suggestions in Bullet 4.", ar: "عَلَى الرَّغْمِ مِنْ رَوْعَةِ الْإِقَامَةِ، إِلَّا أَنَّنِي أَقْتَرِحُ تَحْسِينَ سُرْعَةِ الْإِنْتَرْنِت فِي الْغُرَفِ.", en: "Despite the wonderful stay, I suggest improving the internet speed in the rooms." },
          { title: "Future Return Condition (فَسَيَكُونُ ... عِنْدَمَا أَعُودُ)", band: "Band 10–12 LK&A", note: "Links the manager's improvements cleanly to your next stay.", ar: "إِذَا تَمَّتْ هَذِهِ التَّحْسِينَاتُ، فَسَتَكُونُ إِقَامَتِي الْقَادِمَةُ مِثَالِيَّةً بِكُلِّ الْمَقَايِيسِ.", en: "If these improvements are made, my next stay will be ideal by every measure." }
        ],
        upgrade: {
          midLabel: "Band 5–8 C&C",
          midAr: "اِخْتَرْتُ الْفُنْدُقَ لِأَنَّهُ عَلَى الْبَحْرِ. سَبَحْتُ فِي الشَّاطِئِ. الْعَامِلُونَ لُطَفَاءُ. أُرِيدُ إِنْتَرْنِت سَرِيعاً.",
          midEn: "I chose the hotel because it is on the sea. I swam at the beach. The staff are kind. I want fast internet.",
          midWhy: "Short, blunt sentences with minimal development and an undiplomatic tone in Bullet 4.",
          topLabel: "Band 13–16 C&C",
          topAr: "اِخْتَرْتُ مُنْتَجَعَكُمْ فِي الشَّارِقَةِ بِنَاءً عَلَى التَّقْيِيمَاتِ الْمُمْتَازَةِ وَمَوْقِعِهِ الْهَادِئِ الْمُطِلِّ عَلَى الْبَحْرِ. وَعَلَى الرَّغْمِ مِنْ رَوْعَةِ الْخِدْمَةِ، إِلَّا أَنَّنِي أَقْتَرِحُ تَقْوِيَةَ الْإِنْتَرْنِت وَتَنْوِيعَ وَجْبَةِ الْإِفْطَارِ لِتَكُونَ إِقَامَتِي الْقَادِمَةُ أَفْضَلَ.",
          topEn: "I chose your resort in Sharjah based on the excellent reviews and its quiet sea-view location. Despite the wonderful service, I suggest strengthening the internet and diversifying breakfast so my next stay will be even better.",
          topWhy: "Courteous formal feedback style, justified choices, and diplomatic concession structure."
        }
      },
      model: {
        wordCount: 133,
        paragraphs: [
          { ar: "تَحِيَّةً طَيِّبَةً وَبَعْدُ، أَشْكُرُكُمْ جَزِيلَ الشُّكْرِ عَلَى رِسَالَتِكُمُ الْكَرِيمَةِ، وَيَسُرُّنِي أَنْ أُشَارِكَكُمْ تَجْرِبَتِي الرَّائِعَةَ وَرَأْيِي الصَّرِيحَ فِي مُنْتَجَعِكُمُ الْبَحْرِيِّ فِي الشَّارِقَةِ بَعْدَ عَوْدَتِي مِنَ الْعُطْلَةِ السَّعِيدَةِ.", en: "Warm greetings; I thank you very much for your kind email, and I am pleased to share my wonderful experience and honest opinion of your coastal resort in Sharjah after returning from my happy holiday.", tags: ["Formal Feedback Opener"] },
          { ar: "لَقَدِ اخْتَرْتُ هَذَا الْمُنْتَجَعَ الْمُطِلَّ عَلَى الْبَحْرِ بِنَاءً عَلَى التَّقْيِيمَاتِ الْمُمْتَازَةِ عَلَى الْإِنْتَرْنِت، وَلِأَنَّ مَوْقِعَهُ الْهَادِئَ وَغُرَفَهُ الْوَاسِعَةَ وَأَسْعَارَهُ الْمُنَاسِبَةَ تُلَائِمُ جَمِيعَ أَفْرَادِ الْعَائِلَةِ.", en: "I chose this sea-view resort based on the excellent online reviews, and because its quiet location, spacious rooms, and reasonable prices suit all members of the family.", tags: ["Bullet 1", "Past + Justify"] },
          { ar: "كَانَ أَكْثَرُ مَا اسْتَمْتَعْتُ بِهِ عَلَى الشَّاطِئِ هُوَ السِّبَاحَةُ فِي الْمِيَاهِ الصَّافِيَةِ الدَّافِئَةِ وَالْمَشْيُ عَلَى الرِّمَالِ الذَّهَبِيَّةِ وَمُشَاهَدَةُ مَنْظَرِ غُرُوبِ الشَّمْسِ السَّاحِرِ كُلَّ مَسَاءٍ، كَمَا جَرَّبْتُ الرِّيَاضَاتِ الْمَائِيَّةَ الْمُمْتِعَةَ.", en: "What I enjoyed most on the beach was swimming in the warm crystal-clear water, walking on the golden sands, and watching the enchanting sunset view every evening, and I also tried enjoyable water sports.", tags: ["Bullet 2", "Superlative Highlight"] },
          { ar: "أَمَّا الْعَامِلُونَ فِي الْفُنْدُقِ فَقَدِ اسْتَقْبَلُونِي بِحَفَاوَةٍ بَالِغَةٍ وَابْتِسَامَةٍ دَافِئَةٍ، وَقَدَّمُوا لِيَ الْقَهْوَةَ الْعَرَبِيَّةَ وَالتَّمْرَ فَوْرَ وُصُولِي وَكَانُوا مُتَعَاوِنِينَ طَوَالَ إِقَامَتِي.", en: "As for the hotel staff, they welcomed me with great warmth and a friendly smile, served me Arabic coffee and dates as soon as I arrived, and were helpful throughout my stay.", tags: ["Bullet 3", "Past Narration"] },
          { ar: "وَعَلَى الرَّغْمِ مِنْ رَوْعَةِ الْإِقَامَةِ، إِلَّا أَنَّنِي أَقْتَرِحُ تَحْسِينَ سُرْعَةِ الْإِنْتَرْنِت فِي الْغُرَفِ وَتَنْوِيعَ وَجْبَةِ الْإِفْطَارِ وَتَوْفِيرَ مِظَلَّاتٍ إِضَافِيَّةٍ عَلَى الشَّاطِئِ، فَسَتَكُونُ إِقَامَتِي الْقَادِمَةُ لَدَيْكُمْ فِي الصَّيْفِ الْمُقْبِلِ مِثَالِيَّةً بِكُلِّ الْمَقَايِيسِ وَمَلِيئَةً بِالرَّاحَةِ.", en: "Despite the wonderful stay, I suggest improving internet speed in the rooms, diversifying breakfast, and providing extra umbrellas on the beach, so my next stay with you next summer will be ideal by every measure and full of comfort.", tags: ["Bullet 4", "Diplomatic Future"] }
        ],
        enTranslation: "Warm greetings; I thank you very much for your kind email, and I am pleased to share my wonderful experience and honest opinion of your coastal resort in Sharjah after returning from my happy holiday. I chose this sea-view resort based on the excellent online reviews, and because its quiet location, spacious rooms, and reasonable prices suit all members of the family. What I enjoyed most on the beach was swimming in the warm crystal-clear water, walking on the golden sands, and watching the enchanting sunset view every evening, and I also tried enjoyable water sports. As for the hotel staff, they welcomed me with great warmth and a friendly smile, served me Arabic coffee and dates as soon as I arrived, and were helpful throughout my stay. Despite the wonderful stay, I suggest improving internet speed in the rooms, diversifying breakfast, and providing extra umbrellas on the beach, so my next stay with you next summer will be ideal by every measure and full of comfort.",
        bandNote: "Hits 13–16 C&C & 10–12 LK&A: courteous formal email to Sharjah resort manager, all 4 bullets thoroughly justified, complex structures (بِنَاءً عَلَى / أَكْثَرُ مَا / أَمَّا ... فَقَدْ / عَلَى الرَّغْمِ مِنْ ... إِلَّا أَنَّنِي), 133 Arabic words."
      },
      markScheme: {
        summary: "28 marks total: Communication & Content (16 marks) + Linguistic Knowledge & Accuracy (12 marks). Formal register required; approx. 130–150 words.",
        grids: [H22_Q2_CC_GRID, H22_Q2_LKA_GRID]
      },
      tip: "<strong>Examiner Tip (Q2a):</strong> Use polite concession (<strong>عَلَى الرَّغْمِ مِنْ ... إِلَّا أَنَّنِي أَقْتَرِحُ</strong>) when moving from praise to improvements in Bullet 4 — it shows both formal register and complex Higher-tier grammar!"
    },

    /* ========================================================================
       QUESTION 2(b) — A school assembly (28 marks · 130–150 words)
       ======================================================================== */
    {
      id: "q2b",
      group: "Q2",
      shortLabel: "2(b)",
      label: "Question 2(b)",
      marks: 28,
      ao: "AO4 · Writing (16 C&C + 12 LK&A)",
      register: "Formal",
      topicCode: "T2/T3",
      topicName: "School & Role Models · A School Assembly",
      type: "Formal Persuasive Letter · 130–150 words",
      choiceNote: "Alternative to Question 2(a). In the exam, answer only 2(a) OR 2(b).",
      englishTitle: "A school assembly",
      wordMin: 130,
      wordMax: 150,
      arScenario: "طَلَبَ مُدِيرُ الْمَدْرَسَةِ آرَاءَ الطُّلَّابِ فِي شَخْصٍ مِثَالِيٍّ مِنَ الْمَشَاهِيرِ الْعَرَبِ لِزِيَارَةِ الْمَدْرَسَةِ، وَذَلِكَ لِيَكُونَ ضَيْفاً فِي الِاجْتِمَاعِ الْمَدْرَسِيِّ الْعَامِّ.",
      arTask: "اُكْتُبْ رِسَالَةً رَسْمِيَّةً لِتُقْنِعَ مُدِيرَ مَدْرَسَتِكَ بِفِكْرَةِ دَعْوَةِ أَحَدِ الْمَشَاهِيرِ الْعَرَبِ الَّذِي تَخْتَارُهُ.",
      arBulletIntro: "يَجِبُ عَلَيْكَ أَنْ تَذْكُرَ الْمَعْلُومَاتِ التَّالِيَةِ:",
      arBullets: [
        "أَيٌّ مِنَ الْمَشَاهِيرِ الْعَرَبِ تَرْغَبُ فِي دَعْوَتِهِمْ إِلَى الْمَدْرَسَةِ",
        "كَيْفَ أَصْبَحَ الشَّخْصُ الْمَشْهُورُ الَّذِي اخْتَرْتَهُ مِثَالاً لَكَ",
        "اُذْكُرْ بَعْضَ إِنْجَازَاتِهِ السَّابِقَةِ",
        "كَيْفَ سَيَكُونُ رَدُّ فِعْلِكَ عِنْدَمَا تُقَابِلُهُ."
      ],
      arJustify: "يَجِبُ أَنْ تُبَرِّرَ أَفْكَارَكَ وَآرَاءَكَ.",
      arWordInstruction: "اُكْتُبْ مَا بَيْنَ 130 – 150 كَلِمَةً بِاللُّغَةِ الْعَرَبِيَّةِ.",
      letterOpening: "السَّيِّدُ مُدِيرُ الْمَدْرَسَةِ",
      letterClosing: "وَلَكُمُ الشُّكْرُ وَالِاحْتِرَامُ",
      workspaceChecklist: [
        "Formal persuasive letter to the Headteacher",
        "B1: Which Arab celebrity you wish to invite (e.g., Mohamed Salah)",
        "B2: How this celebrity became a role model for you (Past + Justify)",
        "B3: Some of his/her past achievements (Past)",
        "B4: How you will react when you meet him/her (Future)",
        "Justified opinions + complex structures · 130–150 words"
      ],
      plan: {
        targetBand: "Band 13–16 (C&C) + Band 10–12 (LK&A)",
        questionTranslation: [
          { role: "Scenario", ar: "طَلَبَ مُدِيرُ الْمَدْرَسَةِ آرَاءَ الطُّلَّابِ فِي شَخْصٍ مِثَالِيٍّ مِنَ الْمَشَاهِيرِ الْعَرَبِ لِزِيَارَةِ الْمَدْرَسَةِ، وَذَلِكَ لِيَكُونَ ضَيْفاً فِي الِاجْتِمَاعِ الْمَدْرَسِيِّ الْعَامِّ.", en: "The headteacher asked for students' opinions on an ideal Arab celebrity to visit the school as a guest at the general school assembly." },
          { role: "Task", ar: "اُكْتُبْ رِسَالَةً رَسْمِيَّةً لِتُقْنِعَ مُدِيرَ مَدْرَسَتِكَ بِفِكْرَةِ دَعْوَةِ أَحَدِ الْمَشَاهِيرِ الْعَرَبِ الَّذِي تَخْتَارُهُ.", en: "Write a formal letter to convince your headteacher of the idea of inviting an Arab celebrity of your choice." },
          { role: "Intro", ar: "يَجِبُ عَلَيْكَ أَنْ تَذْكُرَ الْمَعْلُومَاتِ التَّالِيَةِ:", en: "You must mention the following information:" },
          { role: "Bullet 1", ar: "أَيٌّ مِنَ الْمَشَاهِيرِ الْعَرَبِ تَرْغَبُ فِي دَعْوَتِهِمْ إِلَى الْمَدْرَسَةِ", en: "Which Arab celebrity you wish to invite to the school" },
          { role: "Bullet 2", ar: "كَيْفَ أَصْبَحَ الشَّخْصُ الْمَشْهُورُ الَّذِي اخْتَرْتَهُ مِثَالاً لَكَ", en: "How the famous person you chose became a role model for you" },
          { role: "Bullet 3", ar: "اُذْكُرْ بَعْضَ إِنْجَازَاتِهِ السَّابِقَةِ", en: "Mention some of his/her past achievements" },
          { role: "Bullet 4", ar: "كَيْفَ سَيَكُونُ رَدُّ فِعْلِكَ عِنْدَمَا تُقَابِلُهُ.", en: "What your reaction will be when you meet him/her." },
          { role: "Justify", ar: "يَجِبُ أَنْ تُبَرِّرَ أَفْكَارَكَ وَآرَاءَكَ.", en: "You must justify your ideas and opinions." },
          { role: "Length", ar: "اُكْتُبْ مَا بَيْنَ 130 – 150 كَلِمَةً بِاللُّغَةِ الْعَرَبِيَّةِ.", en: "Write between 130–150 words in Arabic." }
        ],
        registerGuide: "Write an inspiring, persuasive <strong>formal letter</strong> to your headteacher (<strong>السَّيِّدُ مُدِيرُ الْمَدْرَسَةِ</strong> — pre-printed). Pick an Arab role model you can describe easily (e.g., footballer <strong>مُحَمَّد صَلَاح</strong>, or scientist/author) and justify why their visit will inspire all students.",
        bullets: [
          { heading: "Bullet 1 · Arab Celebrity You Recommend", tense: "Present + Justify", arPrompt: "أَيٌّ مِنَ الْمَشَاهِيرِ الْعَرَبِ تَرْغَبُ فِي دَعْوَتِهِمْ إِلَى الْمَدْرَسَةِ", enGuide: "Name the Arab celebrity and state why he/she is ideal for the school assembly.", ideas: "Egyptian footballer Mohamed Salah — loved by students worldwide for both talent and humility." },
          { heading: "Bullet 2 · How They Became Your Role Model", tense: "Past Tense", arPrompt: "كَيْفَ أَصْبَحَ الشَّخْصُ الْمَشْهُورُ الَّذِي اخْتَرْتَهُ مِثَالاً لَكَ", enGuide: "Explain how they inspired you personally.", ideas: "Started from a small village, worked tirelessly without giving up, and stayed humble and generous." },
          { heading: "Bullet 3 · Past Achievements", tense: "Past Tense", arPrompt: "اُذْكُرْ بَعْضَ إِنْجَازَاتِهِ السَّابِقَةِ", enGuide: "Give concrete sporting/academic and charitable achievements in the past tense.", ideas: "Won the Champions League, Premier League, Golden Boot, and built a school and hospital in his hometown." },
          { heading: "Bullet 4 · Your Reaction When Meeting Him", tense: "Future Tense", arPrompt: "كَيْفَ سَيَكُونُ رَدُّ فِعْلِكَ عِنْدَمَا تُقَابِلُهُ", enGuide: "Describe in the future tense how you will feel and what you will say/ask.", ideas: "I will feel immense pride and excitement, thank him for inspiring youth, and ask him about overcoming challenges." }
        ],
        vocab: [
          { ar: "أَقْتَرِحُ دَعْوَةَ", en: "I suggest inviting" },
          { ar: "اللَّاعِبُ الْمِصْرِيُّ مُحَمَّدُ صَلَاح", en: "the Egyptian player Mohamed Salah" },
          { ar: "قُدْوَةٌ وَمِثَالٌ أَعْلَى", en: "a role model and ideal example" },
          { ar: "التَّوَاضُعُ وَالْعَمَلُ الْجَادُّ", en: "humility and hard work" },
          { ar: "لَمْ يَسْتَسْلِمْ لِلصُّعُوبَاتِ", en: "he did not give up in the face of difficulties" },
          { ar: "حَقَّقَ إِنْجَازَاتٍ عَالَمِيَّةً", en: "he achieved global accomplishments" },
          { ar: "دَوْرِي أَبْطَالِ أُورُوبَّا", en: "the UEFA Champions League" },
          { ar: "الْأَعْمَالُ الْخَيْرِيَّةُ", en: "charitable works" },
          { ar: "سَأَشْعُرُ بِفَخْرٍ وَسَعَادَةٍ غَامِرَةٍ", en: "I will feel overwhelming pride and joy" },
          { ar: "الِاجْتِمَاعُ الْمَدْرَسِيُّ الْعَامُّ", en: "the general school assembly" }
        ],
        grammar: [
          { title: "Persuasive Recommendation (أَقْتَرِحُ بِكُلِّ احْتِرَامٍ دَعْوَةَ)", band: "Band 13–16 C&C", note: "Sets an authoritative yet respectful tone to persuade the headteacher.", ar: "أَقْتَرِحُ بِكُلِّ احْتِرَامٍ دَعْوَةَ اللَّاعِبِ الْعَرَبِيِّ مُحَمَّدِ صَلَاح لِيَكُونَ ضَيْفَ الِاجْتِمَاعِ الْمَدْرَسِيِّ.", en: "I respectfully suggest inviting the Arab player Mohamed Salah to be the guest of the school assembly." },
          { title: "Not Only ... But Also (لَمْ يَقْتَصِرْ ... بَلْ)", band: "Band 10–12 LK&A", note: "Highlight both sporting and charitable achievements in Bullet 3.", ar: "لَمْ تَقْتَصِرْ إِنْجَازَاتُهُ عَلَى كُرَةِ الْقَدَمِ فَحَسْبُ، بَلْ سَاهَمَ أَيْضاً فِي بِنَاءِ مَدَارِسَ وَمُسْتَشْفَيَاتٍ.", en: "His achievements were not limited to football only, but he also contributed to building schools and hospitals." },
          { title: "Past Role-Model Narrative (أَصْبَحَ قُدْوَةً لِي عِنْدَمَا)", band: "Band 10–12 LK&A", note: "Use أَصْبَحَ (became) + accusative predicate قُدْوَةً (a role model).", ar: "أَصْبَحَ مُحَمَّدُ صَلَاح قُدْوَةً لِي عِنْدَمَا قَرَأْتُ عَنْ كِفَاحِهِ وَإِصْرَارِهِ عَلَى النَّجَاحِ.", en: "Mohamed Salah became a role model for me when I read about his struggle and determination to succeed." },
          { title: "Future Reaction Clause (عِنْدَمَا أُقَابِلُهُ، سَأَشْعُرُ بِـ)", band: "Band 10–12 LK&A", note: "Mirrors Bullet 4's future time frame cleanly with two concrete actions.", ar: "عِنْدَمَا أُقَابِلُهُ، سَأَشْعُرُ بِفَخْرٍ عَظِيمٍ وَسَأَشْكُرُهُ عَلَى إِلْهَامِ الشَّبَابِ فِي كُلِّ مَكَانٍ.", en: "When I meet him, I will feel great pride and I will thank him for inspiring youth everywhere." }
        ],
        upgrade: {
          midLabel: "Band 5–8 C&C",
          midAr: "أُرِيدُ دَعْوَةَ مُحَمَّدِ صَلَاح. هُوَ لَاعِبٌ جَيِّدٌ. فَازَ بِمُبَارَيَاتٍ كَثِيرَةٍ. سَأَكُونُ سَعِيداً عِنْدَمَا أَرَاهُ.",
          midEn: "I want to invite Mohamed Salah. He is a good player. He won many matches. I will be happy when I see him.",
          midWhy: "Simple facts with little persuasion, weak vocabulary, and no justification for why the school benefits.",
          topLabel: "Band 13–16 C&C",
          topAr: "أَقْتَرِحُ دَعْوَةَ مُحَمَّدِ صَلَاح لِأَنَّهُ قُدْوَةٌ حَقِيقِيَّةٌ لِلشَّبَابِ؛ فَلَمْ تَقْتَصِرْ إِنْجَازَاتُهُ عَلَى الْفَوْزِ بِالْبُطُولَاتِ فَحَسْبُ، بَلْ بَنَى مُسْتَشْفًى وَمَدْرَسَةً فِي قَرْيَتِهِ. وَعِنْدَمَا أُقَابِلُهُ، سَأَشْعُرُ بِفَخْرٍ عَظِيمٍ!",
          topEn: "I suggest inviting Mohamed Salah because he is a true role model for youth; his achievements were not limited to winning trophies only, but he also built a hospital and a school in his village. And when I meet him, I will feel great pride!",
          topWhy: "Persuasive formal register, concrete achievements, complex structure (لَمْ تَقْتَصِرْ ... بَلْ), and inspiring tone."
        }
      },
      model: {
        wordCount: 130,
        paragraphs: [
          { ar: "تَحِيَّةً طَيِّبَةً وَبَعْدُ، أَشْكُرُكُمْ جَزِيلَ الشُّكْرِ عَلَى إِتَاحَةِ هَذِهِ الْفُرْصَةِ الْقَيِّمَةِ لِلطُّلَّابِ لِلتَّعْبِيرِ عَنْ آرَائِهِمْ، وَأَقْتَرِحُ بِكُلِّ احْتِرَامٍ دَعْوَةَ اللَّاعِبِ الْمِصْرِيِّ الشَّهِيرِ مُحَمَّدِ صَلَاح لِيَكُونَ ضَيْفَ الِاجْتِمَاعِ الْمَدْرَسِيِّ الْعَامِّ هَذَا الْعَامَ.", en: "Warm greetings; I thank you very much for giving students this valuable opportunity to express their opinions, and I respectfully suggest inviting the famous Egyptian player Mohamed Salah to be the guest of the general school assembly this year.", tags: ["Formal Persuasive Opener", "Bullet 1"] },
          { ar: "لَقَدْ أَصْبَحَ مُحَمَّدُ صَلَاح قُدْوَةً وَمِثَالاً أَعْلَى لِي مُنْذُ صِغَرِي عِنْدَمَا قَرَأْتُ عَنْ بِدَايَتِهِ الْبَسِيطَةِ فِي قَرْيَةٍ صَغِيرَةٍ؛ فَلَمْ يَسْتَسْلِمْ أَبَداً لِلصُّعُوبَاتِ، بَلْ وَاصَلَ الْعَمَلَ الْجَادَّ وَالتَّدْرِيبَ الْمُسْتَمِرَّ بِتَوَاضُعٍ وَأَخْلَاقٍ عَالِيَةٍ.", en: "Mohamed Salah became a role model and ideal example for me since my youth when I read about his humble beginnings in a small village; he never gave up in the face of difficulties, but continued working hard and training consistently with humility and high morals.", tags: ["Bullet 2", "Past + Justify"] },
          { ar: "وَلَمْ تَقْتَصِرْ إِنْجَازَاتُهُ السَّابِقَةُ عَلَى الْفَوْزِ بِدَوْرِي أَبْطَالِ أُورُوبَّا وَالدَّوْرِيِّ الْإِنْجِلِيزِيِّ وَجَائِزَةِ الْحِذَاءِ الذَّهَبِيِّ فَحَسْبُ، بَلْ سَاهَمَ أَيْضاً فِي أَعْمَالٍ خَيْرِيَّةٍ كَبِيرَةٍ كَبِنَاءِ مَدْرَسَةٍ وَمُسْتَشْفًى وَدَعْمِ الْأُسَرِ الْمُحْتَاجَةِ فِي بَلَدِهِ.", en: "His past achievements were not limited to winning the UEFA Champions League, the English Premier League, and the Golden Boot only, but he also contributed to major charitable works such as building a school and a hospital and supporting families in need in his country.", tags: ["Bullet 3", "لَمْ تَقْتَصِرْ ... بَلْ"] },
          { ar: "عِنْدَمَا أُقَابِلُهُ فِي الْمَدْرَسَةِ، سَأَشْعُرُ بِفَخْرٍ وَسَعَادَةٍ غَامِرَةٍ وَلَنْ أَنْسَى تِلْكَ اللَّحْظَةَ التَّارِيخِيَّةَ أَبَداً، وَسَأَشْكُرُهُ عَلَى إِلْهَامِ الشَّبَابِ وَأَسْأَلُهُ كَيْفَ يَتَغَلَّبُ عَلَى الضُّغُوطِ وَيُحَقِّقُ أَحْلَامَهُ، وَأَثِقُ تَمَاماً بِأَنَّ زِيَارَتَهُ سَتُحَفِّزُ جَمِيعَ الطُّلَّابِ عَلَى النَّجَاحِ وَالِاجْتِهَادِ فِي دِرَاسَتِهِمْ وَحَيَاتِهِمْ.", en: "When I meet him at school, I will feel overwhelming pride and happiness and will never forget that historic moment, and I will thank him for inspiring youth and ask him how he overcomes pressure and achieves his dreams, and I am completely confident his visit will motivate all students to succeed and work hard in their studies and lives.", tags: ["Bullet 4", "Future Reaction"] }
        ],
        enTranslation: "Warm greetings; I thank you very much for giving students this valuable opportunity to express their opinions, and I respectfully suggest inviting the famous Egyptian player Mohamed Salah to be the guest of the general school assembly this year. Mohamed Salah became a role model and ideal example for me since my youth when I read about his humble beginnings in a small village; he never gave up in the face of difficulties, but continued working hard and training consistently with humility and high morals. His past achievements were not limited to winning the UEFA Champions League, the English Premier League, and the Golden Boot only, but he also contributed to major charitable works such as building a school and a hospital and supporting families in need in his country. When I meet him at school, I will feel overwhelming pride and happiness and will never forget that historic moment, and I will thank him for inspiring youth and ask him how he overcomes pressure and achieves his dreams, and I am completely confident his visit will motivate all students to succeed and work hard in their studies and lives.",
        bandNote: "Hits 13–16 C&C & 10–12 LK&A: compelling formal letter to Headteacher, all 4 bullets thoroughly justified, complex structures (أَصْبَحَ / لَمْ تَقْتَصِرْ ... فَحَسْبُ، بَلْ / عِنْدَمَا + future), 130 Arabic words."
      },
      markScheme: {
        summary: "28 marks total: Communication & Content (16 marks) + Linguistic Knowledge & Accuracy (12 marks). Formal register required; approx. 130–150 words.",
        grids: [H22_Q2_CC_GRID, H22_Q2_LKA_GRID]
      },
      tip: "<strong>Examiner Tip (Q2b):</strong> Always link your celebrity choice back to <em>why the whole school will benefit</em> (تُحَفِّزُ جَمِيعَ الطُّلَّابِ) — that directly answers the persuasive goal of convincing the headteacher!"
    },

    /* ========================================================================
       QUESTION 3 — Translation: My dream of the future (12 marks)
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
      topicCode: "T4",
      topicName: "Future Aspirations · My Dream of the Future",
      type: "Paragraph Translation (EN → AR) · 12 marks",
      isTranslation: true,
      timeHint: "Approx. 15 minutes",
      englishTitle: "My dream of the future",
      arInstruction: "تَرْجِمِ الْقِطْعَةَ التَّالِيَةَ إِلَى اللُّغَةِ الْعَرَبِيَّةِ:",
      enPassage: "It is my ambition to study medicine. Last year, my grandfather was ill and stayed in hospital in Algeria. The doctors and nurses cared for him for a week, until he improved and could walk again. In the summer holiday, I will be volunteering at the medical charity for senior citizens.",
      workspaceChecklist: [
        "S1: It is my ambition to study medicine.",
        "S2: Last year, my grandfather was ill and stayed in hospital in Algeria.",
        "S3: The doctors and nurses cared for him for a week, until he improved and could walk again.",
        "S4: In the summer holiday, I will be volunteering at the medical charity for senior citizens."
      ],
      plan: {
        targetBand: "Band 9–12 (Full meaning + consistently accurate MSA)",
        questionTranslation: [
          { role: "Task", ar: "تَرْجِمِ الْقِطْعَةَ التَّالِيَةَ إِلَى اللُّغَةِ الْعَرَبِيَّةِ:", en: "Translate the following passage into Arabic:" },
          { role: "Sentence 1", ar: "طُمُوحِي هُوَ دِرَاسَةُ الطِّبِّ.", en: "It is my ambition to study medicine." },
          { role: "Sentence 2", ar: "فِي الْعَامِ الْمَاضِي، كَانَ جَدِّي مَرِيضاً وَبَقِيَ فِي الْمُسْتَشْفَى فِي الْجَزَائِرِ.", en: "Last year, my grandfather was ill and stayed in hospital in Algeria." },
          { role: "Sentence 3", ar: "اِعْتَنَى بِهِ الْأَطِبَّاءُ وَالْمُمَرِّضَاتُ لِمُدَّةِ أُسْبُوعٍ، حَتَّى تَحَسَّنَ وَتَمَكَّنَ مِنَ الْمَشْيِ مَرَّةً أُخْرَى.", en: "The doctors and nurses cared for him for a week, until he improved and could walk again." },
          { role: "Sentence 4", ar: "فِي عُطْلَةِ الصَّيْفِ، سَوْفَ أَتَطَوَّعُ فِي الْجَمْعِيَّةِ الْخَيْرِيَّةِ الطِّبِّيَّةِ لِكِبَارِ السِّنِّ.", en: "In the summer holiday, I will be volunteering at the medical charity for senior citizens." }
        ],
        registerGuide: "Translate cleanly into accurate MSA across all three time frames: present (طُمُوحِي هُوَ), past (كَانَ / بَقِيَ / اِعْتَنَى بِهِ / تَحَسَّنَ / تَمَكَّنَ مِنْ), and future (سَوْفَ أَتَطَوَّعُ). Remember: <strong>الْجَزَائِر</strong> takes الـ, and <strong>كَانَ</strong> puts مَرِيضاً into the accusative!",
        bullets: [
          { heading: "Sentence 1 · Ambition to Study Medicine", tense: "Present", arPrompt: "طُمُوحِي هُوَ دِرَاسَةُ الطِّبِّ.", enGuide: "It is my ambition to study medicine.", ideas: "ambition = طُمُوحِي; studying medicine = دِرَاسَةُ الطِّبِّ." },
          { heading: "Sentence 2 · Grandfather in Algeria", tense: "Past Tense", arPrompt: "فِي الْعَامِ الْمَاضِي، كَانَ جَدِّي مَرِيضاً وَبَقِيَ فِي الْمُسْتَشْفَى فِي الْجَزَائِرِ.", enGuide: "Last year, my grandfather was ill and stayed in hospital in Algeria.", ideas: "stayed = بَقِيَ / مَكَثَ; Algeria = الْجَزَائِرِ." },
          { heading: "Sentence 3 · Cared For & Walked Again", tense: "Past Tense", arPrompt: "اِعْتَنَى بِهِ الْأَطِبَّاءُ وَالْمُمَرِّضَاتُ لِمُدَّةِ أُسْبُوعٍ، حَتَّى تَحَسَّنَ وَتَمَكَّنَ مِنَ الْمَشْيِ مَرَّةً أُخْرَى.", enGuide: "The doctors and nurses cared for him for a week, until he improved and could walk again.", ideas: "cared for him = اِعْتَنَى بِهِ / اِهْتَمَّ بِهِ; could walk again = تَمَكَّنَ مِنَ الْمَشْيِ مَرَّةً أُخْرَى." },
          { heading: "Sentence 4 · Summer Volunteering", tense: "Future Tense", arPrompt: "فِي عُطْلَةِ الصَّيْفِ، سَوْفَ أَتَطَوَّعُ فِي الْجَمْعِيَّةِ الْخَيْرِيَّةِ الطِّبِّيَّةِ لِكِبَارِ السِّنِّ.", enGuide: "In the summer holiday, I will be volunteering at the medical charity for senior citizens.", ideas: "medical charity = الْجَمْعِيَّةِ الْخَيْرِيَّةِ الطِّبِّيَّةِ; senior citizens = كِبَارِ السِّنِّ." }
        ],
        vocab: [
          { ar: "طُمُوحِي", en: "my ambition" },
          { ar: "دِرَاسَةُ الطِّبِّ", en: "studying medicine" },
          { ar: "كَانَ جَدِّي مَرِيضاً", en: "my grandfather was ill" },
          { ar: "بَقِيَ فِي الْمُسْتَشْفَى", en: "he stayed in hospital" },
          { ar: "الْجَزَائِرُ", en: "Algeria" },
          { ar: "اِعْتَنَى بِهِ الْأَطِبَّاءُ وَالْمُمَرِّضَاتُ", en: "the doctors and nurses cared for him" },
          { ar: "لِمُدَّةِ أُسْبُوعٍ", en: "for a week" },
          { ar: "تَحَسَّنَ وَتَمَكَّنَ مِنَ الْمَشْيِ", en: "he improved and could walk" },
          { ar: "سَوْفَ أَتَطَوَّعُ", en: "I will volunteer" },
          { ar: "الْجَمْعِيَّةُ الْخَيْرِيَّةُ الطِّبِّيَّةُ لِكِبَارِ السِّنِّ", en: "the medical charity for senior citizens" }
        ],
        grammar: [
          { title: "كَانَ + Accusative Predicate (كَانَ جَدِّي مَرِيضاً)", band: "Band 9–12 Accuracy", note: "Remember the predicate of كَانَ takes fatḥatān (مَرِيضاً).", ar: "فِي الْعَامِ الْمَاضِي، كَانَ جَدِّي مَرِيضاً وَبَقِيَ فِي الْمُسْتَشْفَى فِي الْجَزَائِرِ.", en: "Last year, my grandfather was ill and stayed in hospital in Algeria." },
          { title: "VSO Singular Verb Before Compound Subject (اِعْتَنَى بِهِ الْأَطِبَّاءُ)", band: "Band 9–12 Accuracy", note: "When the verb precedes a plural subject (الْأَطِبَّاءُ وَالْمُمَرِّضَاتُ), the verb stays singular (اِعْتَنَى).", ar: "اِعْتَنَى بِهِ الْأَطِبَّاءُ وَالْمُمَرِّضَاتُ لِمُدَّةِ أُسْبُوعٍ حَتَّى تَحَسَّنَ.", en: "The doctors and nurses cared for him for a week until he improved." },
          { title: "Verb + Preposition: تَمَكَّنَ مِنْ (was able to / could)", band: "Band 9–12 Accuracy", note: "Pair تَمَكَّنَ with مِنْ + verbal noun (الْمَشْيِ) or use اِسْتَطَاعَ أَنْ يَمْشِيَ.", ar: "تَحَسَّنَ جَدِّي وَتَمَكَّنَ مِنَ الْمَشْيِ مَرَّةً أُخْرَى.", en: "My grandfather improved and could walk again." },
          { title: "Stacked Feminine Adjectives (الْجَمْعِيَّةِ الْخَيْرِيَّةِ الطِّبِّيَّةِ)", band: "Band 9–12 Accuracy", note: "Both adjectives (الْخَيْرِيَّةِ and الطِّبِّيَّةِ) agree with feminine definite الْجَمْعِيَّةِ.", ar: "فِي عُطْلَةِ الصَّيْفِ، سَوْفَ أَتَطَوَّعُ فِي الْجَمْعِيَّةِ الْخَيْرِيَّةِ الطِّبِّيَّةِ لِكِبَارِ السِّنِّ.", en: "In the summer holiday, I will be volunteering at the medical charity for senior citizens." }
        ],
        upgrade: {
          midLabel: "Band 4–6 Translation",
          midAr: "حُلْمِي أَدْرُسُ طِبٌّ. جَدِّي مَرِيضٌ فِي مُسْتَشْفَى جَزَائِرٍ. طَبِيبٌ سَاعَدَهُ. أَتَطَوَّعُ فِي جَمْعِيَّةٍ.",
          midEn: "My dream I study medicine. My grandfather is ill in Algeria hospital. A doctor helped him. I volunteer in a charity.",
          midWhy: "Missing كَانَ (past tense), missing الـ on الْجَزَائِر / الطِّبّ, singular طَبِيب instead of doctors & nurses, and missing future marker سَوْفَ.",
          topLabel: "Band 9–12 Translation",
          topAr: "طُمُوحِي هُوَ دِرَاسَةُ الطِّبِّ. فِي الْعَامِ الْمَاضِي، كَانَ جَدِّي مَرِيضاً وَبَقِيَ فِي الْمُسْتَشْفَى فِي الْجَزَائِرِ. اِعْتَنَى بِهِ الْأَطِبَّاءُ وَالْمُمَرِّضَاتُ لِمُدَّةِ أُسْبُوعٍ، حَتَّى تَحَسَّنَ وَتَمَكَّنَ مِنَ الْمَشْيِ مَرَّةً أُخْرَى.",
          topEn: "It is my ambition to study medicine. Last year, my grandfather was ill and stayed in hospital in Algeria. The doctors and nurses cared for him for a week, until he improved and was able to walk again.",
          topWhy: "Full meaning communicated accurately across present, past, and future with idiomatic MSA."
        }
      },
      model: {
        wordCount: 39,
        paragraphs: [
          { ar: "طُمُوحِي هُوَ دِرَاسَةُ الطِّبِّ.", en: "It is my ambition to study medicine.", tags: ["Sentence 1", "Nominal"] },
          { ar: "فِي الْعَامِ الْمَاضِي، كَانَ جَدِّي مَرِيضاً وَبَقِيَ فِي الْمُسْتَشْفَى فِي الْجَزَائِرِ.", en: "Last year, my grandfather was ill and stayed in hospital in Algeria.", tags: ["Sentence 2", "Past + كَانَ"] },
          { ar: "اِعْتَنَى بِهِ الْأَطِبَّاءُ وَالْمُمَرِّضَاتُ لِمُدَّةِ أُسْبُوعٍ، حَتَّى تَحَسَّنَ وَتَمَكَّنَ مِنَ الْمَشْيِ مَرَّةً أُخْرَى.", en: "The doctors and nurses cared for him for a week, until he improved and could walk again.", tags: ["Sentence 3", "VSO Past"] },
          { ar: "فِي عُطْلَةِ الصَّيْفِ، سَوْفَ أَتَطَوَّعُ فِي الْجَمْعِيَّةِ الْخَيْرِيَّةِ الطِّبِّيَّةِ لِكِبَارِ السِّنِّ.", en: "In the summer holiday, I will be volunteering at the medical charity for senior citizens.", tags: ["Sentence 4", "Future Tense"] }
        ],
        enTranslation: "It is my ambition to study medicine. Last year, my grandfather was ill and stayed in hospital in Algeria. The doctors and nurses cared for him for a week, until he improved and could walk again. In the summer holiday, I will be volunteering at the medical charity for senior citizens.",
        bandNote: "Based directly on the official Pearson Edexcel Summer 2022 1AA0/4H Mark Scheme example response (page 17), fully vocalised."
      },
      markScheme: {
        summary: "12 marks total (combined C&C and LK&A across the whole paragraph). Official Mark Scheme example response shown below.",
        grids: [H22_Q3_TRANS_GRID],
        officialExample: "طُمُوحِي هُوَ دِرَاسَةُ الطِّبِّ. فِي الْعَامِ الْمَاضِي، كَانَ جَدِّي مَرِيضاً وَبَقِيَ فِي الْمُسْتَشْفَى فِي \"الْجَزَائِرِ\". اِعْتَنَى بِهِ الْأَطِبَّاءُ وَالْمُمَرِّضَاتُ لِمُدَّةِ أُسْبُوعٍ، حَتَّى تَحَسَّنَ، وَتَمَكَّنَ مِنَ الْمَشْيِ مَرَّةً أُخْرَى. فِي عُطْلَةِ الصَّيْفِ، سَوْفَ أَتَطَوَّعُ فِي الْجَمْعِيَّةِ الْخَيْرِيَّةِ الطِّبِّيَّةِ لِكِبَارِ السِّنِّ."
      },
      tip: "<strong>Examiner Tip (Q3):</strong> Check every tense shift in the passage: <strong>present</strong> (طُمُوحِي هُوَ), <strong>past</strong> (كَانَ / بَقِيَ / اِعْتَنَى / تَحَسَّنَ / تَمَكَّنَ), and <strong>future</strong> (سَوْفَ أَتَطَوَّعُ) — and don't forget الـ on <strong>الْجَزَائِرِ</strong>!"
    }
  ]
};
