/* ============================================================================
   Pearson Edexcel GCSE (9–1) Arabic — 1AA0/4F (Foundation Tier) — Summer 2022
   Full Paper Replication, Guided Band Planning, Vocab/Grammar, Models & MS
   ============================================================================ */

const F22_Q1_CC_GRID = {
  title: "Question 1: Communication and Content Mark Grid — Foundation Tier (6 marks)",
  bands: [
    { mark: "0", descHTML: "No rewardable material." },
    { mark: "1–2", descHTML: "<ul><li>Some relevant, basic information without development.</li><li>Uses language to inform, give short descriptions and express opinions with limited success; frequent repetition.</li></ul>" },
    { mark: "3–4", descHTML: "<ul><li>Mostly relevant information, little extra detail.</li><li>Uses language to give short descriptions, simple information and opinions with variable success; some repetition.</li></ul>" },
    { mark: "5–6", descHTML: "<ul><li><strong>Relevant information with occasional extra detail.</strong></li><li><strong>Uses language to give short descriptions, simple information and opinions with some success; little repetition.</strong></li></ul>" }
  ]
};

const F22_Q1_LKA_GRID = {
  title: "Question 1: Linguistic Knowledge and Accuracy Mark Grid — Foundation Tier (6 marks)",
  bands: [
    { mark: "0", descHTML: "No rewardable material." },
    { mark: "1–2", descHTML: "<ul><li>Produces simple, short sentences in isolation; limited accuracy referring to present events; frequent errors prevent meaning.</li></ul>" },
    { mark: "3–4", descHTML: "<ul><li>Produces simple, short sentences with little linking; inconsistently accurate present tense; errors often hinder clarity.</li></ul>" },
    { mark: "5–6", descHTML: "<ul><li><strong>Produces simple sentences with some linking.</strong></li><li><strong>Accurate application of simple grammatical structures, refers successfully to present events;</strong> errors occasionally hinder clarity.</li></ul>" }
  ]
};

const F22_Q2_CC_GRID = {
  title: "Question 2: Communication and Content Mark Grid — Foundation Tier (8 marks)",
  bands: [
    { mark: "0", descHTML: "No rewardable material." },
    { mark: "1–2", descHTML: "<ul><li>Limited information given (single words/phrases); repetitive selection; register rarely evident.</li></ul>" },
    { mark: "3–4", descHTML: "<ul><li>Some brief information, basic points without development; frequent repetition; occasional appropriate register.</li></ul>" },
    { mark: "5–6", descHTML: "<ul><li>Some relevant information appropriate to task; common vocabulary with some repetition; mostly sustained formal register.</li></ul>" },
    { mark: "7–8", descHTML: "<ul><li><strong>Relevant information given appropriate to the task, basic points made with some development.</strong></li><li><strong>Uses common, familiar vocabulary and expression with little repetition.</strong></li><li><strong>Appropriate use of formal register and style sustained.</strong></li></ul>" }
  ]
};

const F22_Q2_LKA_GRID = {
  title: "Question 2: Linguistic Knowledge and Accuracy Mark Grid — Foundation Tier (8 marks)",
  bands: [
    { mark: "0", descHTML: "No rewardable material." },
    { mark: "1–2", descHTML: "<ul><li>Repetitive minimal structures; limited accuracy in present and future; regular errors prevent meaning.</li></ul>" },
    { mark: "3–4", descHTML: "<ul><li>Restricted range of structures; simple unlinked sentences; occasional accuracy in present and future.</li></ul>" },
    { mark: "5–6", descHTML: "<ul><li>Straightforward structures with minimal linking; some accurate present and future references.</li></ul>" },
    { mark: "7–8", descHTML: "<ul><li><strong>Uses straightforward grammatical structures; predominantly simple sentences occasionally linked.</strong></li><li><strong>Mostly accurate structures, mostly successful references to present and future events;</strong> errors occasionally hinder clarity.</li></ul>" }
  ]
};

const F22_Q3_CC_GRID = {
  title: "Question 3: Communication and Content Mark Grid — Foundation Tier (12 marks)",
  bands: [
    { mark: "0", descHTML: "No rewardable material." },
    { mark: "1–3", descHTML: "<ul><li>Communicates brief information with little development; straightforward opinions with limited justification; variable register.</li></ul>" },
    { mark: "4–6", descHTML: "<ul><li>Communicates relevant information with occasional development; attempts to interest and give convincing opinions; register evident with inconsistencies.</li></ul>" },
    { mark: "7–9", descHTML: "<ul><li>Communicates relevant information with development of some key points; some creative language and occasional uncommon language; register mostly consistent.</li></ul>" },
    { mark: "10–12", descHTML: "<ul><li><strong>Communicates information relevant to the task with expansion of key points and ideas</strong> (all 4 bullets covered).</li><li><strong>Effective adaptation of language</strong> to narrate, inform, interest and give convincing personal opinions; variety of vocabulary.</li><li><strong>Appropriate use of informal register and style throughout</strong> with minimal inconsistency.</li></ul>" }
  ]
};

const F22_Q3_LKA_GRID = {
  title: "Question 3: Linguistic Knowledge and Accuracy Mark Grid — Foundation Tier (8 marks)",
  bands: [
    { mark: "0", descHTML: "No rewardable material." },
    { mark: "1–2", descHTML: "<ul><li>Straightforward structures, much repetition; brief simple sentences; inconsistent references to past, present and future.</li></ul>" },
    { mark: "3–4", descHTML: "<ul><li>Mostly straightforward structures; occasionally extended sentences; some successful present references, less successful in past/future.</li></ul>" },
    { mark: "5–6", descHTML: "<ul><li>Different straightforward structures; some extended sentences; frequently accurate present references, occasional ambiguity in past/future.</li></ul>" },
    { mark: "7–8", descHTML: "<ul><li><strong>Some variation of grammatical structures, occasional complex item; frequently extended, well-linked sentences.</strong></li><li><strong>Generally accurate language, including successful references to past, present and future events.</strong></li></ul>" }
  ]
};

const F22_Q4_2M_GRID = {
  title: "Question 4: Mark Grid for Sentences (a), (b) and (c) — 2 marks each (6 marks total)",
  bands: [
    { mark: "0", descHTML: "No rewardable material." },
    { mark: "1", descHTML: "Meaning partially communicated with errors that hinder clarity or prevent meaning being conveyed." },
    { mark: "2", descHTML: "<strong>Meaning fully communicated with occasional errors that do not hinder clarity.</strong>" }
  ]
};

const F22_Q4_3M_GRID = {
  title: "Question 4: Mark Grid for Sentences (d) and (e) — 3 marks each (6 marks total)",
  bands: [
    { mark: "0", descHTML: "No rewardable material." },
    { mark: "1", descHTML: "Some words are communicated but the overall meaning of the sentence is not communicated." },
    { mark: "2", descHTML: "<ul><li>The meaning of the sentence is partially communicated.</li><li>Linguistic structures and vocabulary are mostly accurate with some inaccuracies that hinder clarity or prevent meaning.</li></ul>" },
    { mark: "3", descHTML: "<ul><li><strong>The meaning of the sentence is fully communicated.</strong></li><li><strong>Linguistic structures and vocabulary are accurate with only occasional errors that do not hinder clarity.</strong></li></ul>" }
  ]
};

window.PAPER_DATA = {
  id: "edexcel-1aa0-4f-jun22",
  board: "Pearson Edexcel",
  title: "GCSE Arabic — Paper 4: Writing in Arabic (Foundation Tier)",
  code: "1AA0/4F",
  series: "Summer 2022",
  examDate: "Tuesday 7 June 2022 · Time allowed: 1 hour 20 minutes · No dictionary",
  refCode: "P69541RA / 1AA0_4F_MS_2022",
  totalMarks: 60,

  aoBreakdown: [
    { id: "Q1", label: "Q1 · Photo Description (20–30w)", sub: "C&C 6m + LK&A 6m · Compulsory", marks: 12, pct: 20 },
    { id: "Q2", label: "Q2 · Formal Letter (40–50w)", sub: "C&C 8m + LK&A 8m · Choose 2(a) or 2(b)", marks: 16, pct: 27 },
    { id: "Q3", label: "Q3 · Informal Writing (80–90w)", sub: "C&C 12m + LK&A 8m · Choose 3(a) or 3(b)", marks: 20, pct: 33 },
    { id: "Q4", label: "Q4 · 5 Sentences Translation", sub: "3×2m + 2×3m · Approx. 10 mins", marks: 12, pct: 20 }
  ],

  topicBreakdown: [
    { code: "T2", name: "Travel & Tourism (Egypt Pyramids Photo)", questions: "Q1 (Compulsory)", marks: 12, pct: 20 },
    { code: "T1/T2", name: "Music & Travel (Song Festival / Hotel)", questions: "Q2(a) or Q2(b)", marks: 16, pct: 27 },
    { code: "T1", name: "Identity & Culture (Book Club / Pets)", questions: "Q3(a) or Q3(b)", marks: 20, pct: 33 },
    { code: "T3", name: "School Life (A Day at My School)", questions: "Q4 (Compulsory)", marks: 12, pct: 20 }
  ],

  questions: [
    /* ========================================================================
       QUESTION 1 — Photo Description: My tourist guide (12 marks · 20–30w)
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
      topicName: "Travel & Tourism · My Tourist Guide",
      type: "Photo Description · 20–30 words",
      englishTitle: "My tourist guide",
      photoSrc: "assets/1aa0-4f-jun22-q1.jpeg",
      photoAlt: "Family riding four camels across the desert in Egypt led by a tourist guide with a large pyramid in the background",
      wordMin: 20,
      wordMax: 30,
      arScenario: "أَنْتَ وَعَائِلَتُكَ فِي رِحْلَةٍ سِيَاحِيَّةٍ إِلَى مِصْرَ مَعَ مُرْشِدٍ. أَحْبَبْتَ أَنْ تَنْشُرَ هَذِهِ الصُّورَةَ عَلَى الْإِنْتَرْنِت.",
      arTask: "صِفْ هَذِهِ الصُّورَةَ وَاذْكُرْ رَأْيَكَ فِي الرِّحْلَةِ مَعَ الْمُرْشِدِ.",
      arWordInstruction: "اُكْتُبْ مَا بَيْنَ 20 – 30 كَلِمَةً بِاللُّغَةِ الْعَرَبِيَّةِ.",
      workspaceChecklist: [
        "Describe the people riding camels in the desert",
        "Mention the tourist guide and the pyramids in the background",
        "Give your opinion on the trip with the tourist guide + reason",
        "Link sentences (وَ / لِأَنَّ) · 20–30 words"
      ],
      plan: {
        targetBand: "Band 5–6 (C&C) + Band 5–6 (LK&A)",
        questionTranslation: [
          { role: "Scenario", ar: "أَنْتَ وَعَائِلَتُكَ فِي رِحْلَةٍ سِيَاحِيَّةٍ إِلَى مِصْرَ مَعَ مُرْشِدٍ. أَحْبَبْتَ أَنْ تَنْشُرَ هَذِهِ الصُّورَةَ عَلَى الْإِنْتَرْنِت.", en: "You and your family are on a tourist trip to Egypt with a guide. You wanted to post this photo on the internet." },
          { role: "Task", ar: "صِفْ هَذِهِ الصُّورَةَ وَاذْكُرْ رَأْيَكَ فِي الرِّحْلَةِ مَعَ الْمُرْشِدِ.", en: "Describe this photo and give your opinion on the trip with the guide." },
          { role: "Length", ar: "اُكْتُبْ مَا بَيْنَ 20 – 30 كَلِمَةً بِاللُّغَةِ الْعَرَبِيَّةِ.", en: "Write between 20–30 words in Arabic." }
        ],
        registerGuide: "Write <strong>2–3 clear, linked present-tense sentences</strong> (20–30 words). Describe the camels, desert, guide, and pyramids, AND give your opinion on the trip with the guide.",
        bullets: [
          { heading: "Part 1 · Camels & Guide", tense: "Present Tense", arPrompt: "فِي هَذِهِ الصُّورَةِ أَرَى عَائِلَتِي تَرْكَبُ الْجِمَالَ فِي الصَّحْرَاءِ مَعَ الْمُرْشِدِ.", enGuide: "Describe your family riding camels with the guide walking in front.", ideas: "Four camels in the Egyptian desert with the guide leading them." },
          { heading: "Part 2 · Background Pyramids", tense: "Present Tense", arPrompt: "وَفِي الْخَلْفِيَّةِ تُوجَدُ الْأَهْرَامَاتُ الْكَبِيرَةُ فِي مِصْرَ.", enGuide: "Mention the famous pyramid in the background.", ideas: "A huge pyramid under a bright desert sky." },
          { heading: "Part 3 · Opinion on Trip with Guide", tense: "Present + Opinion", arPrompt: "فِي رَأْيِي، الرِّحْلَةُ مَعَ الْمُرْشِدِ رَائِعَةٌ لِأَنَّهُ لَطِيفٌ وَيَعْرِفُ التَّارِيخَ.", enGuide: "Give a clear opinion on the trip with the guide.", ideas: "Wonderful and educational because the guide is friendly and explains Egyptian history." }
        ],
        vocab: [
          { ar: "فِي هَذِهِ الصُّورَةِ", en: "in this photo" },
          { ar: "تَرْكَبُ الْجِمَالَ", en: "riding camels" },
          { ar: "فِي الصَّحْرَاءِ", en: "in the desert" },
          { ar: "الْمُرْشِدُ السِّيَاحِيُّ", en: "the tourist guide" },
          { ar: "فِي الْخَلْفِيَّةِ", en: "in the background" },
          { ar: "الْأَهْرَامَاتُ فِي مِصْرَ", en: "the pyramids in Egypt" },
          { ar: "الرِّحْلَةُ رَائِعَةٌ وَمُمْتِعَةٌ", en: "the trip is wonderful and enjoyable" },
          { ar: "لَطِيفٌ وَمُتَعَاوِنٌ", en: "kind and helpful" }
        ],
        grammar: [
          { title: "Photo Opener + Present Action (أَرَى ... تَرْكَبُ)", band: "Band 5–6 LK&A", note: "عَائِلَتِي (my family) is grammatically feminine singular, so it takes تَرْكَبُ.", ar: "فِي هَذِهِ الصُّورَةِ أَرَى عَائِلَتِي تَرْكَبُ الْجِمَالَ فِي الصَّحْرَاءِ.", en: "In this photo I see my family riding camels in the desert." },
          { title: "Background Detail with وَفِي الْخَلْفِيَّةِ", band: "Band 5–6 C&C", note: "A great phrase for adding extra visual detail cleanly in Q1.", ar: "وَفِي الْخَلْفِيَّةِ يَظْهَرُ هَرَمٌ كَبِيرٌ تَحْتَ السَّمَاءِ الصَّافِيَةِ.", en: "And in the background a large pyramid appears under the clear sky." },
          { title: "Opinion + Reason (فِي رَأْيِي ... لِأَنَّهُ)", band: "Band 5–6 C&C", note: "Link your opinion about the trip with the guide using لِأَنَّهُ (because he is).", ar: "فِي رَأْيِي، الرِّحْلَةُ مَعَ الْمُرْشِدِ رَائِعَةٌ لِأَنَّهُ لَطِيفٌ وَيَشْرَحُ التَّارِيخَ.", en: "In my opinion, the trip with the guide is wonderful because he is kind and explains history." },
          { title: "Preposition أَمَامَ (In front of)", band: "Band 5–6 LK&A", note: "Shows spatial awareness of the photo clearly.", ar: "يَمْشِي الْمُرْشِدُ أَمَامَ الْجِمَالِ وَيُسَاعِدُ السُّيَّاحَ.", en: "The guide walks in front of the camels and helps the tourists." }
        ],
        upgrade: {
          midLabel: "Band 3–4 C&C",
          midAr: "فِي الصُّورَةِ جِمَالٌ وَهَرَمٌ فِي مِصْرَ. الْمُرْشِدُ جَيِّدٌ.",
          midEn: "In the photo there are camels and a pyramid in Egypt. The guide is good.",
          midWhy: "Very short, unlinked fragments with basic vocabulary and no developed opinion.",
          topLabel: "Band 5–6 C&C",
          topAr: "فِي هَذِهِ الصُّورَةِ أَرَى عَائِلَتِي تَرْكَبُ الْجِمَالَ فِي صَحْرَاءِ مِصْرَ، وَيَمْشِي الْمُرْشِدُ أَمَامَهُمْ، وَفِي الْخَلْفِيَّةِ هَرَمٌ كَبِيرٌ. فِي رَأْيِي، الرِّحْلَةُ مَعَ الْمُرْشِدِ رَائِعَةٌ لِأَنَّهُ لَطِيفٌ وَمُفِيدٌ.",
          topEn: "In this photo I see my family riding camels in the Egyptian desert, the guide walks in front of them, and in the background is a big pyramid. In my opinion, the trip with the guide is wonderful because he is kind and helpful.",
          topWhy: "Vivid present-tense description, smooth linking (وَ / لِأَنَّهُ), and a clear opinion on the trip with the guide."
        }
      },
      model: {
        wordCount: 27,
        paragraphs: [
          { ar: "فِي هَذِهِ الصُّورَةِ أَرَى عَائِلَتِي تَرْكَبُ الْجِمَالَ فِي صَحْرَاءِ مِصْرَ، وَيَمْشِي الْمُرْشِدُ أَمَامَهُمْ، وَفِي الْخَلْفِيَّةِ هَرَمٌ كَبِيرٌ.", en: "In this photo I see my family riding camels in the Egyptian desert, the guide walks in front of them, and in the background is a big pyramid.", tags: ["Photo Description", "Present Tense"] },
          { ar: "فِي رَأْيِي، الرِّحْلَةُ مَعَ الْمُرْشِدِ رَائِعَةٌ لِأَنَّهُ لَطِيفٌ وَيَشْرَحُ التَّارِيخَ.", en: "In my opinion, the trip with the guide is wonderful because he is kind and explains history.", tags: ["Opinion + Reason"] }
        ],
        enTranslation: "In this photo I see my family riding camels in the Egyptian desert, the guide walks in front of them, and in the background is a big pyramid. In my opinion, the trip with the guide is wonderful because he is kind and explains history.",
        bandNote: "Hits 5–6 C&C & 5–6 LK&A: accurate present verbs, linked clauses, vivid desert/pyramid details, clear opinion on the trip with the guide, 27 Arabic words."
      },
      markScheme: {
        summary: "12 marks total: Communication & Content (6 marks) + Linguistic Knowledge & Accuracy (6 marks). Present tense; approx. 20–30 words.",
        grids: [F22_Q1_CC_GRID, F22_Q1_LKA_GRID]
      },
      tip: "<strong>Examiner Tip (Q1):</strong> Make sure you comment on <strong>the trip with the guide</strong> (الرِّحْلَةُ مَعَ الْمُرْشِدِ) rather than only describing the camels and pyramids!"
    },

    /* ========================================================================
       QUESTION 2(a) — Formal Letter: Arabic song festival (16m · 40–50w)
       ======================================================================== */
    {
      id: "q2a",
      group: "Q2",
      groupTitle: "Question 2 · Formal Writing (Choose either 2(a) or 2(b))",
      groupSub: "16 marks · 40–50 words · Formal register (Present + Future)",
      shortLabel: "2(a)",
      label: "Question 2(a)",
      marks: 16,
      ao: "AO4 · Writing (8 C&C + 8 LK&A)",
      register: "Formal",
      topicCode: "T1/T2",
      topicName: "Culture & Music · Arabic Song Festival",
      type: "Formal Letter · 40–50 words",
      choiceNote: "Choose either Question 2(a) or Question 2(b). Both options are included below for full revision.",
      englishTitle: "Arabic song festival",
      wordMin: 40,
      wordMax: 50,
      arScenario: "مُنَظِّمُو مِهْرَجَانِ الْغِنَاءِ الْعَرَبِيِّ، يَبْحَثُونَ عَنْ أَشْخَاصٍ يُمْكِنُهُمُ الْغِنَاءُ بِاللُّغَةِ الْعَرَبِيَّةِ.",
      arTask: "وَلِكَيْ تَشْتَرِكَ فِي هَذَا الْمِهْرَجَانِ يَجِبُ أَنْ تَكْتُبَ رِسَالَةً رَسْمِيَّةً إِلَى الْمُدِيرِ لِشَرْحِ سَبَبِ رَغْبَتِكَ فِي الِاشْتِرَاكِ بِذَلِكَ الْمِهْرَجَانِ.",
      arBulletIntro: "يَجِبُ أَنْ تَحْتَوِيَ رِسَالَتُكَ عَلَى النِّقَاطِ الْآتِيَةِ:",
      arBullets: [
        "لِمَاذَا تُحِبُّ أَنْ تُغَنِّيَ الْأَغَانِيَ الْعَرَبِيَّةَ",
        "مَنْ هُمُ الْمُطْرِبُونَ الْعَرَبُ الْمُفَضَّلُونَ لَدَيْكَ",
        "كَمْ عَاماً مَارَسْتَ الْغِنَاءَ",
        "مَا الْأُغْنِيَةُ الَّتِي سَتَخْتَارُهَا فِي مِهْرَجَانِ الْغِنَاءِ."
      ],
      arWordInstruction: "اُكْتُبْ مَا بَيْنَ 40 – 50 كَلِمَةً بِاللُّغَةِ الْعَرَبِيَّةِ.",
      letterOpening: "السَّيِّدُ مُدِيرُ الْمِهْرَجَانِ",
      letterClosing: "مَعَ تَحِيَّاتِي",
      workspaceChecklist: [
        "Polite formal opener expressing desire to join the festival",
        "B1: Why you love singing Arabic songs (Present + Reason)",
        "B2: Your favourite Arab singers (Plural)",
        "B3: How many years you have practised singing (Past)",
        "B4: Which song you will choose for the festival (Future)",
        "Formal tone + Present & Future · 40–50 words"
      ],
      plan: {
        targetBand: "Band 7–8 (C&C) + Band 7–8 (LK&A)",
        questionTranslation: [
          { role: "Scenario", ar: "مُنَظِّمُو مِهْرَجَانِ الْغِنَاءِ الْعَرَبِيِّ، يَبْحَثُونَ عَنْ أَشْخَاصٍ يُمْكِنُهُمُ الْغِنَاءُ بِاللُّغَةِ الْعَرَبِيَّةِ.", en: "The organisers of the Arabic Song Festival are looking for people who can sing in Arabic." },
          { role: "Task", ar: "وَلِكَيْ تَشْتَرِكَ فِي هَذَا الْمِهْرَجَانِ يَجِبُ أَنْ تَكْتُبَ رِسَالَةً رَسْمِيَّةً إِلَى الْمُدِيرِ لِشَرْحِ سَبَبِ رَغْبَتِكَ فِي الِاشْتِرَاكِ بِذَلِكَ الْمِهْرَجَانِ.", en: "To take part in this festival, you must write a formal letter to the manager explaining why you want to participate in that festival." },
          { role: "Intro", ar: "يَجِبُ أَنْ تَحْتَوِيَ رِسَالَتُكَ عَلَى النِّقَاطِ الْآتِيَةِ:", en: "Your letter must include the following points:" },
          { role: "Bullet 1", ar: "لِمَاذَا تُحِبُّ أَنْ تُغَنِّيَ الْأَغَانِيَ الْعَرَبِيَّةَ", en: "Why you like to sing Arabic songs" },
          { role: "Bullet 2", ar: "مَنْ هُمُ الْمُطْرِبُونَ الْعَرَبُ الْمُفَضَّلُونَ لَدَيْكَ", en: "Who your favourite Arab singers are" },
          { role: "Bullet 3", ar: "كَمْ عَاماً مَارَسْتَ الْغِنَاءَ", en: "How many years you have practised singing" },
          { role: "Bullet 4", ar: "مَا الْأُغْنِيَةُ الَّتِي سَتَخْتَارُهَا فِي مِهْرَجَانِ الْغِنَاءِ.", en: "Which song you will choose at the song festival." },
          { role: "Length", ar: "اُكْتُبْ مَا بَيْنَ 40 – 50 كَلِمَةً بِاللُّغَةِ الْعَرَبِيَّةِ.", en: "Write between 40–50 words in Arabic." }
        ],
        registerGuide: "Write a polite <strong>formal application letter</strong> to the Festival Director (<strong>السَّيِّدُ مُدِيرُ الْمِهْرَجَانِ</strong> — pre-printed). Cover present (love singing + favourite singers), past (years of practice), and future (the song you will choose).",
        bullets: [
          { heading: "Bullet 1 · Why You Love Arabic Songs", tense: "Present + Reason", arPrompt: "لِمَاذَا تُحِبُّ أَنْ تُغَنِّيَ الْأَغَانِيَ الْعَرَبِيَّةَ", enGuide: "Explain why you enjoy singing Arabic songs.", ideas: "Because their melodies are beautiful, expressive, and reflect rich Arab culture." },
          { heading: "Bullet 2 · Favourite Arab Singers", tense: "Present", arPrompt: "مَنْ هُمُ الْمُطْرِبُونَ الْعَرَبُ الْمُفَضَّلُونَ لَدَيْكَ", enGuide: "Name 2 well-known Arab singers (plural!).", ideas: "Fairuz and Amr Diab / Fairuz and Maher Zain (فَيْرُوز وَمَاهِر زَيْن)." },
          { heading: "Bullet 3 · Years of Singing Practice", tense: "Past Tense", arPrompt: "كَمْ عَاماً مَارَسْتَ الْغِنَاءَ", enGuide: "State clearly how many years you have practised singing.", ideas: "I have practised singing for five years (مَارَسْتُ الْغِنَاءَ لِمُدَّةِ خَمْسِ سَنَوَاتٍ)." },
          { heading: "Bullet 4 · Song You Will Choose", tense: "Future Tense", arPrompt: "مَا الْأُغْنِيَةُ الَّتِي سَتَخْتَارُهَا فِي مِهْرَجَانِ الْغِنَاءِ", enGuide: "State in the future tense (سَأَخْتَارُ) which song you will perform.", ideas: "I will choose a famous traditional song about peace / homeland." }
        ],
        vocab: [
          { ar: "أَرْغَبُ فِي الِاشْتِرَاكِ", en: "I wish to participate" },
          { ar: "الْأَغَانِي الْعَرَبِيَّةُ", en: "Arabic songs" },
          { ar: "أَلْحَانُهَا جَمِيلَةٌ وَمُؤَثِّرَةٌ", en: "their melodies are lovely and moving" },
          { ar: "مُطْرِبِيَّ الْمُفَضَّلُونَ", en: "my favourite singers" },
          { ar: "مَارَسْتُ الْغِنَاءَ لِمُدَّةِ خَمْسِ سَنَوَاتٍ", en: "I practised singing for five years" },
          { ar: "فِي الْمَدْرَسَةِ وَالنَّادِي", en: "at school and the club" },
          { ar: "سَأَخْتَارُ أُغْنِيَةً تَقْلِيدِيَّةً", en: "I will choose a traditional song" },
          { ar: "أُغْنِيَةٌ عَنِ السَّلَامِ وَالْوَطَنِ", en: "a song about peace and homeland" },
          { ar: "أَتَمَنَّى قَبُولَ طَلَبِي", en: "I hope my application is accepted" }
        ],
        grammar: [
          { title: "Formal Application Opener (أَرْغَبُ فِي الِاشْتِرَاكِ فِي)", band: "Band 7–8 C&C", note: "Polite formal verb رَغِبَ فِي for applying to an event.", ar: "أَرْغَبُ بِكُلِّ سُرُورٍ فِي الِاشْتِرَاكِ فِي مِهْرَجَانِ الْغِنَاءِ الْعَرَبِيِّ.", en: "I gladly wish to participate in the Arabic Song Festival." },
          { title: "Non-Human Plural Pronoun (لِأَنَّهَا جَمِيلَةٌ)", band: "Band 7–8 LK&A", note: "الْأَغَانِي (songs) is non-human plural, so refer back to it with feminine singular هَا.", ar: "أُحِبُّ غِنَاءَ الْأَغَانِي الْعَرَبِيَّةِ لِأَنَّهَا جَمِيلَةٌ وَتُعَبِّرُ عَنْ ثَقَافَتِنَا.", en: "I love singing Arabic songs because they are beautiful and express our culture." },
          { title: "Duration of Past Practice (مَارَسْتُ ... لِمُدَّةِ خَمْسِ سَنَوَاتٍ)", band: "Band 7–8 LK&A", note: "Drop ة on خَمْسِ before feminine سَنَوَاتٍ.", ar: "لَقَدْ مَارَسْتُ الْغِنَاءَ لِمُدَّةِ خَمْسِ سَنَوَاتٍ فِي فَرِيقِ الْمَدْرَسَةِ.", en: "I have practised singing for five years in the school choir." },
          { title: "Future Song Choice (سَأَخْتَارُ أُغْنِيَةً)", band: "Band 7–8 LK&A", note: "Directly mirrors Bullet 4 with clear future tense سَأَخْتَارُ.", ar: "فِي الْمِهْرَجَانِ، سَأَخْتَارُ أُغْنِيَةً مَشْهُورَةً لِفَيْرُوزَ عَنِ الْوَطَنِ وَالسَّلَامِ.", en: "At the festival, I will choose a famous song by Fairuz about homeland and peace." }
        ],
        upgrade: {
          midLabel: "Band 3–4 C&C",
          midAr: "أُحِبُّ الْغِنَاءَ. فَيْرُوز جَيِّدَةٌ. غَنَّيْتُ خَمْسَ سَنَوَاتٍ. أُغْنِيَةٌ عَنِ السَّلَامِ.",
          midEn: "I love singing. Fairuz is good. I sang five years. A song about peace.",
          midWhy: "Fragmented sentences, no formal register, and missing future tense in Bullet 4.",
          topLabel: "Band 7–8 C&C",
          topAr: "أَرْغَبُ فِي الِاشْتِرَاكِ فِي مِهْرَجَانِ الْغِنَاءِ الْعَرَبِيِّ؛ فَأَنَا أُحِبُّ الْأَغَانِيَ الْعَرَبِيَّةَ لِأَنَّ أَلْحَانَهَا جَمِيلَةٌ. مَارَسْتُ الْغِنَاءَ لِمُدَّةِ خَمْسِ سَنَوَاتٍ، وَسَأَخْتَارُ أُغْنِيَةً تَقْلِيدِيَّةً عَنِ السَّلَامِ.",
          topEn: "I wish to take part in the Arabic Song Festival; I love Arabic songs because their melodies are beautiful. I have practised singing for five years, and I will choose a traditional song about peace.",
          topWhy: "Polite formal register, linked clauses, and accurate present, past, and future tenses."
        }
      },
      model: {
        wordCount: 41,
        paragraphs: [
          { ar: "أَرْغَبُ فِي الِاشْتِرَاكِ فِي مِهْرَجَانِ الْغِنَاءِ الْعَرَبِيِّ، لِأَنَّنِي أُحِبُّ غِنَاءَ الْأَغَانِي الْعَرَبِيَّةِ بِسَبَبِ أَلْحَانِهَا الْجَمِيلَةِ وَكَلِمَاتِهَا الْمُؤَثِّرَةِ.", en: "I wish to take part in the Arabic Song Festival because I love singing Arabic songs for their beautiful melodies and moving lyrics.", tags: ["Formal Register", "Bullet 1"] },
          { ar: "الْمُطْرِبُونَ الْعَرَبُ الْمُفَضَّلُونَ لَدَيَّ هُمْ فَيْرُوزُ وَمَاهِرُ زَيْن.", en: "My favourite Arab singers are Fairuz and Maher Zain.", tags: ["Bullet 2"] },
          { ar: "لَقَدْ مَارَسْتُ الْغِنَاءَ لِمُدَّةِ خَمْسِ سَنَوَاتٍ فِي الْمَدْرَسَةِ.", en: "I have practised singing for five years at school.", tags: ["Bullet 3", "Past Tense"] },
          { ar: "وَفِي الْمِهْرَجَانِ، سَأَخْتَارُ أُغْنِيَةً مَشْهُورَةً عَنِ السَّلَامِ وَالْوَطَنِ.", en: "And at the festival, I will choose a famous song about peace and homeland.", tags: ["Bullet 4", "Future Tense"] }
        ],
        enTranslation: "I wish to take part in the Arabic Song Festival because I love singing Arabic songs for their beautiful melodies and moving lyrics. My favourite Arab singers are Fairuz and Maher Zain. I have practised singing for five years at school. And at the festival, I will choose a famous song about peace and homeland.",
        bandNote: "Hits 7–8 C&C & 7–8 LK&A: sustained formal register, all 4 bullets clearly covered with present, past, and future verbs, 41 Arabic words."
      },
      markScheme: {
        summary: "16 marks total: Communication & Content (8 marks) + Linguistic Knowledge & Accuracy (8 marks). Formal register required; approx. 40–50 words.",
        grids: [F22_Q2_CC_GRID, F22_Q2_LKA_GRID]
      },
      tip: "<strong>Examiner Tip (Q2a):</strong> Bullet 2 asks for <em>singers</em> (الْمُطْرِبُونَ — plural), so name at least <strong>two</strong> singers, and make sure Bullet 4 uses future tense (<strong>سَأَخْتَارُ</strong>)!"
    },

    /* ========================================================================
       QUESTION 2(b) — Formal Email: Booking a room at a hotel (16m · 40–50w)
       ======================================================================== */
    {
      id: "q2b",
      group: "Q2",
      shortLabel: "2(b)",
      label: "Question 2(b)",
      marks: 16,
      ao: "AO4 · Writing (8 C&C + 8 LK&A)",
      register: "Formal",
      topicCode: "T1/T2",
      topicName: "Travel & Sport · Booking a Room at a Hotel",
      type: "Formal Booking Email · 40–50 words",
      choiceNote: "Alternative to Question 2(a). In the exam, answer only 2(a) OR 2(b).",
      englishTitle: "Booking a room at a hotel",
      wordMin: 40,
      wordMax: 50,
      arScenario: "يُحِبُّ إِبْرَاهِيمُ أَنْ يُشَاهِدَ مُبَارَيَاتِ الْمُلَاكَمَةِ، وَيَذْهَبُ دَائِماً إِلَى النَّادِي الرِّيَاضِيِّ بِمَدِينَةٍ بَعِيدَةٍ عَنِ الْقَرْيَةِ الَّتِي يَعِيشُ فِيهَا.",
      arTask: "اُكْتُبْ رِسَالَةً إِلِكْتُرُونِيَّةً إِلَى مُدِيرِ الْفُنْدُقِ لِتَحْجِزَ غُرْفَةَ نَوْمٍ بِالْفُنْدُقِ الْقَرِيبِ مِنَ النَّادِي.",
      arBulletIntro: "يَجِبُ أَنْ تَحْتَوِيَ رِسَالَتُكَ عَلَى النِّقَاطِ الْآتِيَةِ:",
      arBullets: [
        "كَمْ لَيْلَةً تُرِيدُ حَجْزَ الْغُرْفَةِ",
        "هَلْ ثَمَنُ الْغُرْفَةِ يَشْمَلُ الْإِفْطَارَ وَالْعَشَاءَ",
        "كَيْفَ تَصِلُ إِلَى قَاعَةِ الْمُلَاكَمَةِ",
        "أَيُّ مَعْلُومَاتٍ عَنْ أَمَاكِنَ أُخْرَى زُرْتَهَا فِي الْمِنْطَقَةِ الْمَحَلِّيَّةِ."
      ],
      arWordInstruction: "اُكْتُبْ مَا بَيْنَ 40 – 50 كَلِمَةً بِاللُّغَةِ الْعَرَبِيَّةِ.",
      letterOpening: "السَّيِّدُ مُدِيرُ الْفُنْدُقِ",
      letterClosing: "مَعَ الشُّكْرِ الْجَزِيلِ",
      workspaceChecklist: [
        "Polite formal hotel booking email to the Hotel Manager",
        "B1: How many nights you want to book the room (Future/Present)",
        "B2: Ask if the room price includes breakfast and dinner",
        "B3: Ask how to reach the boxing hall",
        "B4: Mention another local place you visited before (Past)",
        "Formal tone + Present, Past & Future · 40–50 words"
      ],
      plan: {
        targetBand: "Band 7–8 (C&C) + Band 7–8 (LK&A)",
        questionTranslation: [
          { role: "Scenario", ar: "يُحِبُّ إِبْرَاهِيمُ أَنْ يُشَاهِدَ مُبَارَيَاتِ الْمُلَاكَمَةِ، وَيَذْهَبُ دَائِماً إِلَى النَّادِي الرِّيَاضِيِّ بِمَدِينَةٍ بَعِيدَةٍ عَنِ الْقَرْيَةِ الَّتِي يَعِيشُ فِيهَا.", en: "Ibrahim loves watching boxing matches, and always goes to the sports club in a city far from the village where he lives." },
          { role: "Task", ar: "اُكْتُبْ رِسَالَةً إِلِكْتُرُونِيَّةً إِلَى مُدِيرِ الْفُنْدُقِ لِتَحْجِزَ غُرْفَةَ نَوْمٍ بِالْفُنْدُقِ الْقَرِيبِ مِنَ النَّادِي.", en: "Write an email to the hotel manager to book a bedroom at the hotel near the club." },
          { role: "Intro", ar: "يَجِبُ أَنْ تَحْتَوِيَ رِسَالَتُكَ عَلَى النِّقَاطِ الْآتِيَةِ:", en: "Your email must include the following points:" },
          { role: "Bullet 1", ar: "كَمْ لَيْلَةً تُرِيدُ حَجْزَ الْغُرْفَةِ", en: "How many nights you want to book the room for" },
          { role: "Bullet 2", ar: "هَلْ ثَمَنُ الْغُرْفَةِ يَشْمَلُ الْإِفْطَارَ وَالْعَشَاءَ", en: "Whether the room price includes breakfast and dinner" },
          { role: "Bullet 3", ar: "كَيْفَ تَصِلُ إِلَى قَاعَةِ الْمُلَاكَمَةِ", en: "How to get to the boxing hall" },
          { role: "Bullet 4", ar: "أَيُّ مَعْلُومَاتٍ عَنْ أَمَاكِنَ أُخْرَى زُرْتَهَا فِي الْمِنْطَقَةِ الْمَحَلِّيَّةِ.", en: "Any information about other places you have visited in the local area." },
          { role: "Length", ar: "اُكْتُبْ مَا بَيْنَ 40 – 50 كَلِمَةً بِاللُّغَةِ الْعَرَبِيَّةِ.", en: "Write between 40–50 words in Arabic." }
        ],
        registerGuide: "Write a polite <strong>formal booking email</strong> to the Hotel Manager (<strong>السَّيِّدُ مُدِيرُ الْفُنْدُقِ</strong> — pre-printed). Combine booking details (B1), polite questions (B2 & B3), and a brief past mention of a local place you visited before (B4).",
        bullets: [
          { heading: "Bullet 1 · Number of Nights", tense: "Present / Future", arPrompt: "كَمْ لَيْلَةً تُرِيدُ حَجْزَ الْغُرْفَةِ", enGuide: "State politely how many nights you want to book a room for.", ideas: "I would like to book a single room for two nights next weekend (لِمُدَّةِ لَيْلَتَيْنِ)." },
          { heading: "Bullet 2 · Meals Included?", tense: "Present Question", arPrompt: "هَلْ ثَمَنُ الْغُرْفَةِ يَشْمَلُ الْإِفْطَارَ وَالْعَشَاءَ", enGuide: "Ask politely if the price includes both breakfast and dinner.", ideas: "Please, does the room price include breakfast and dinner? (هَلْ يَشْمَلُ ثَمَنُ الْغُرْفَةِ الْإِفْطَارَ وَالْعَشَاءَ؟)" },
          { heading: "Bullet 3 · Getting to Boxing Hall", tense: "Present / Future Question", arPrompt: "كَيْفَ تَصِلُ إِلَى قَاعَةِ الْمُلَاكَمَةِ", enGuide: "Ask how you can reach the boxing hall from the hotel.", ideas: "How can I reach the boxing hall — on foot or by bus? (كَيْفَ أَصِلُ إِلَى قَاعَةِ الْمُلَاكَمَةِ؟)" },
          { heading: "Bullet 4 · Other Local Places Visited", tense: "Past Tense", arPrompt: "أَيُّ مَعْلُومَاتٍ عَنْ أَمَاكِنَ أُخْرَى زُرْتَهَا فِي الْمِنْطَقَةِ الْمَحَلِّيَّةِ", enGuide: "Mention 1–2 local places you visited previously in the area.", ideas: "Last month I visited the local museum and the central park, and they were wonderful." }
        ],
        vocab: [
          { ar: "أَوَدُّ حَجْزَ غُرْفَةِ نَوْمٍ", en: "I would like to book a bedroom" },
          { ar: "لِمُدَّةِ لَيْلَتَيْنِ", en: "for two nights" },
          { ar: "هَلْ يَشْمَلُ ثَمَنُ الْغُرْفَةِ...؟", en: "does the room price include...?" },
          { ar: "الْإِفْطَارُ وَالْعَشَاءُ", en: "breakfast and dinner" },
          { ar: "كَيْفَ يُمْكِنُنِي الْوُصُولُ إِلَى...؟", en: "how can I reach...?" },
          { ar: "قَاعَةُ الْمُلَاكَمَةِ", en: "the boxing hall" },
          { ar: "سَيْراً عَلَى الْأَقْدَامِ أَمْ بِالْحَافِلَةِ", en: "on foot or by bus" },
          { ar: "زُرْتُ الْمَتْحَفَ وَالْمُتَنَزَّهَ", en: "I visited the museum and the park" },
          { ar: "فِي الشَّهْرِ الْمَاضِي", en: "last month" }
        ],
        grammar: [
          { title: "Formal Booking Phrase + Dual (لِمُدَّةِ لَيْلَتَيْنِ)", band: "Band 7–8 LK&A", note: "Use the dual form لَيْلَتَيْنِ (two nights) after لِمُدَّةِ (for a period of).", ar: "أَوَدُّ حَجْزَ غُرْفَةِ نَوْمٍ لِمُدَّةِ لَيْلَتَيْنِ فِي نِهَايَةِ الْأُسْبُوعِ الْقَادِمِ.", en: "I would like to book a bedroom for two nights next weekend." },
          { title: "Polite Yes/No Question (مِنْ فَضْلِكَ، هَلْ يَشْمَلُ...؟)", band: "Band 7–8 C&C", note: "Adding مِنْ فَضْلِكَ keeps your questions courteous and formal.", ar: "مِنْ فَضْلِكَ، هَلْ يَشْمَلُ ثَمَنُ الْغُرْفَةِ وَجْبَتَيِ الْإِفْطَارِ وَالْعَشَاءِ؟", en: "Please, does the room price include breakfast and dinner?" },
          { title: "Asking for Directions (كَيْفَ أَصِلُ إِلَى...؟)", band: "Band 7–8 LK&A", note: "Flip the prompt's تَصِلُ ('you reach') to 1st person أَصِلُ ('I reach').", ar: "وَأَيْضاً، كَيْفَ أَصِلُ مِنَ الْفُنْدُقِ إِلَى قَاعَةِ الْمُلَاكَمَةِ؟", en: "Also, how do I reach the boxing hall from the hotel?" },
          { title: "Past Visit in Local Area (زُرْتُ ... وَأَعْجَبَنِي كَثِيراً)", band: "Band 7–8 LK&A", note: "Answer Bullet 4 with a clean past-tense sentence.", ar: "فِي الشَّهْرِ الْمَاضِي زُرْتُ الْمَتْحَفَ الْمَحَلِّيَّ وَالْحَدِيقَةَ الْكَبِيرَةَ، وَأَعْجَبَانِي كَثِيراً.", en: "Last month I visited the local museum and the big park, and I liked them very much." }
        ],
        upgrade: {
          midLabel: "Band 3–4 C&C",
          midAr: "أُرِيدُ غُرْفَةً لَيْلَتَيْنِ. هَلْ يُوجَدُ إِفْطَارٌ؟ أَيْنَ الْمُلَاكَمَةُ؟ زُرْتُ حَدِيقَةً.",
          midEn: "I want a room two nights. Is there breakfast? Where is the boxing? I visited a park.",
          midWhy: "Abrupt, unlinked sentences with missing details (dinner) and informal tone.",
          topLabel: "Band 7–8 C&C",
          topAr: "أَوَدُّ حَجْزَ غُرْفَةِ نَوْمٍ لِمُدَّةِ لَيْلَتَيْنِ الْأُسْبُوعَ الْقَادِمَ. مِنْ فَضْلِكَ، هَلْ يَشْمَلُ ثَمَنُ الْغُرْفَةِ الْإِفْطَارَ وَالْعَشَاءَ؟ وَكَيْفَ أَصِلُ إِلَى قَاعَةِ الْمُلَاكَمَةِ؟ زُرْتُ سَابِقاً الْمَتْحَفَ الْمَحَلِّيَّ وَكَانَ رَائِعاً.",
          topEn: "I would like to book a bedroom for two nights next week. Please, does the room price include breakfast and dinner? And how do I get to the boxing hall? Previously I visited the local museum and it was wonderful.",
          topWhy: "Courteous formal booking tone, accurate pronoun flip, and all 4 bullets cleanly covered."
        }
      },
      model: {
        wordCount: 40,
        paragraphs: [
          { ar: "أَوَدُّ حَجْزَ غُرْفَةِ نَوْمٍ فِي فُنْدُقِكُمْ لِمُدَّةِ لَيْلَتَيْنِ فِي نِهَايَةِ الْأُسْبُوعِ الْقَادِمِ لِأُشَاهِدَ مُبَارَاةَ الْمُلَاكَمَةِ.", en: "I would like to book a bedroom at your hotel for two nights next weekend to watch the boxing match.", tags: ["Formal Register", "Bullet 1"] },
          { ar: "مِنْ فَضْلِكَ، هَلْ يَشْمَلُ ثَمَنُ الْغُرْفَةِ الْإِفْطَارَ وَالْعَشَاءَ؟ وَكَيْفَ أَصِلُ إِلَى قَاعَةِ الْمُلَاكَمَةِ؟", en: "Please, does the room price include breakfast and dinner? And how do I get to the boxing hall?", tags: ["Bullets 2 & 3", "Pronoun Flip"] },
          { ar: "فِي الشَّهْرِ الْمَاضِي زُرْتُ الْمَتْحَفَ الْمَحَلِّيَّ وَالسُّوقَ التَّقْلِيدِيَّ فِي الْمِنْطَقَةِ وَكَانَا رَائِعَيْنِ.", en: "Last month I visited the local museum and traditional market in the area and they were wonderful.", tags: ["Bullet 4", "Past Tense"] }
        ],
        enTranslation: "I would like to book a bedroom at your hotel for two nights next weekend to watch the boxing match. Please, does the room price include breakfast and dinner? And how do I get to the boxing hall? Last month I visited the local museum and traditional market in the area and they were wonderful.",
        bandNote: "Hits 7–8 C&C & 7–8 LK&A: polite formal hotel booking email, all 4 bullets clearly addressed with accurate 1st-person verb forms, 40 Arabic words."
      },
      markScheme: {
        summary: "16 marks total: Communication & Content (8 marks) + Linguistic Knowledge & Accuracy (8 marks). Formal register required; approx. 40–50 words.",
        grids: [F22_Q2_CC_GRID, F22_Q2_LKA_GRID]
      },
      tip: "<strong>Examiner Tip (Q2b):</strong> Flip the 2nd-person verbs from the bullets into 1st person: <strong>أَوَدُّ حَجْزَ</strong> (I want to book), <strong>كَيْفَ أَصِلُ</strong> (how do I reach), and <strong>زُرْتُ</strong> (I visited)!"
    },

    /* ========================================================================
       QUESTION 3(a) — Informal Email: A book club (20m · 80–90w)
       ======================================================================== */
    {
      id: "q3a",
      group: "Q3",
      groupTitle: "Question 3 · Informal Writing (Choose either 3(a) or 3(b))",
      groupSub: "20 marks · 80–90 words · Informal register (Past + Present + Future)",
      shortLabel: "3(a)",
      label: "Question 3(a)",
      marks: 20,
      ao: "AO4 · Writing (12 C&C + 8 LK&A)",
      register: "Informal",
      topicCode: "T1",
      topicName: "Identity & Culture · A Book Club",
      type: "Informal Email · 80–90 words",
      choiceNote: "Choose either Question 3(a) or Question 3(b). Both options are included below for full revision.",
      englishTitle: "A book club",
      wordMin: 80,
      wordMax: 90,
      arScenario: "يَقُومُ صَدِيقُكَ يُوسُفُ بِتَأْسِيسِ \"نَادِي الْكِتَابِ الْإِلِكْتُرُونِيِّ\" عَبْرَ الْإِنْتَرْنِت لِمُنَاقَشَةِ الْقِصَصِ الْعَرَبِيَّةِ، أَنْتَ قَرَّرْتَ الِالْتِحَاقَ بِنَادِي الْكِتَابِ عَبْرَ الْإِنْتَرْنِت.",
      arTask: "اُكْتُبْ رِسَالَةَ بَرِيدٍ إِلِكْتُرُونِيٍّ غَيْرَ رَسْمِيَّةٍ إِلَى يُوسُفَ.",
      arBulletIntro: "يَجِبُ أَنْ تَذْكُرَ فِي الرِّسَالَةِ الْمَعْلُومَاتِ الْآتِيَةِ:",
      arBullets: [
        "قِصَّةٌ عَرَبِيَّةٌ تَقْرَؤُهَا حَالِيّاً",
        "لِمَاذَا اخْتَرْتَ تِلْكَ الْقِصَّةَ",
        "لِمَاذَا تَعْتَقِدُ أَنَّ يُوسُفَ يَجِبُ أَنْ يَقْرَأَ نَفْسَ الْقِصَّةِ",
        "مَا أَنْوَاعُ الْقِصَصِ الَّتِي تُخَطِّطُ لِقِرَاءَتِهَا بَعْدَ ذَلِكَ."
      ],
      arWordInstruction: "اُكْتُبْ مَا بَيْنَ 80 – 90 كَلِمَةً بِاللُّغَةِ الْعَرَبِيَّةِ.",
      letterClosing: "وَلَكَ تَحِيَّاتِي وَسَلَامِي",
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
          { role: "Scenario", ar: "يَقُومُ صَدِيقُكَ يُوسُفُ بِتَأْسِيسِ \"نَادِي الْكِتَابِ الْإِلِكْتُرُونِيِّ\" عَبْرَ الْإِنْتَرْنِت لِمُنَاقَشَةِ الْقِصَصِ الْعَرَبِيَّةِ، أَنْتَ قَرَّرْتَ الِالْتِحَاقَ بِنَادِي الْكِتَابِ عَبْرَ الْإِنْتَرْنِت.", en: "Your friend Youssef is setting up an online 'E-Book Club' to discuss Arabic stories, and you have decided to join the online book club." },
          { role: "Task", ar: "اُكْتُبْ رِسَالَةَ بَرِيدٍ إِلِكْتُرُونِيٍّ غَيْرَ رَسْمِيَّةٍ إِلَى يُوسُفَ.", en: "Write an informal email to Youssef." },
          { role: "Intro", ar: "يَجِبُ أَنْ تَذْكُرَ فِي الرِّسَالَةِ الْمَعْلُومَاتِ الْآتِيَةِ:", en: "You must mention the following information in the email:" },
          { role: "Bullet 1", ar: "قِصَّةٌ عَرَبِيَّةٌ تَقْرَؤُهَا حَالِيّاً", en: "An Arabic story you are currently reading" },
          { role: "Bullet 2", ar: "لِمَاذَا اخْتَرْتَ تِلْكَ الْقِصَّةَ", en: "Why you chose that story" },
          { role: "Bullet 3", ar: "لِمَاذَا تَعْتَقِدُ أَنَّ يُوسُفَ يَجِبُ أَنْ يَقْرَأَ نَفْسَ الْقِصَّةِ", en: "Why you think Youssef should read the same story" },
          { role: "Bullet 4", ar: "مَا أَنْوَاعُ الْقِصَصِ الَّتِي تُخَطِّطُ لِقِرَاءَتِهَا بَعْدَ ذَلِكَ.", en: "What types of stories you plan to read after that." },
          { role: "Length", ar: "اُكْتُبْ مَا بَيْنَ 80 – 90 كَلِمَةً بِاللُّغَةِ الْعَرَبِيَّةِ.", en: "Write between 80–90 words in Arabic." }
        ],
        registerGuide: "Write an enthusiastic <strong>informal email</strong> to your friend <strong>Youssef (يُوسُف — masculine)</strong>. Praise his book club idea, tell him you joined, and cover present (reading now), past (why you chose it), recommendation, and future reading plans.",
        bullets: [
          { heading: "Bullet 1 · Story You're Reading Now", tense: "Present Tense", arPrompt: "قِصَّةٌ عَرَبِيَّةٌ تَقْرَؤُهَا حَالِيّاً", enGuide: "Name an Arabic story/novel you are currently reading and say briefly what it is about.", ideas: "'The Adventures of Sindbad' or a historical story about a young traveller." },
          { heading: "Bullet 2 · Why You Chose It", tense: "Past Tense", arPrompt: "لِمَاذَا اخْتَرْتَ تِلْكَ الْقِصَّةَ", enGuide: "Explain in the past tense why you picked this story.", ideas: "I chose it because my Arabic teacher recommended it and its title was exciting." },
          { heading: "Bullet 3 · Why Youssef Should Read It", tense: "Present + Opinion", arPrompt: "لِمَاذَا تَعْتَقِدُ أَنَّ يُوسُفَ يَجِبُ أَنْ يَقْرَأَ نَفْسَ الْقِصَّةِ", enGuide: "Persuade Youssef directly using 'you' (يَجِبُ أَنْ تَقْرَأَهَا) and justify why he'll love it.", ideas: "Because you love adventure and mystery, its language is clear, and it teaches great lessons." },
          { heading: "Bullet 4 · Future Story Genres", tense: "Future Tense", arPrompt: "مَا أَنْوَاعُ الْقِصَصِ الَّتِي تُخَطِّطُ لِقِرَاءَتِهَا بَعْدَ ذَلِكَ", enGuide: "Say what genres you will read next in the future tense.", ideas: "Next I will read detective stories, science fiction, and Arabic historical novels." }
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
        grids: [F22_Q3_CC_GRID, F22_Q3_LKA_GRID]
      },
      tip: "<strong>Examiner Tip (Q3a):</strong> Remember you are writing <em>to</em> Youssef — say <strong>يَجِبُ أَنْ تَقْرَأَ</strong> ('you should read') rather than 3rd person for natural informal register!"
    },

    /* ========================================================================
       QUESTION 3(b) — Informal Letter: The pets (20m · 80–90w)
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
      topicName: "Identity & Culture · The Pets",
      type: "Informal Letter · 80–90 words",
      choiceNote: "Alternative to Question 3(a). In the exam, answer only 3(a) OR 3(b).",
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
        registerGuide: "Write a warm <strong>informal letter</strong> to your female cousin <strong>Amira (أَمِيرَة — feminine!)</strong>. Use feminine pronouns throughout (أَنْصَحُكِ / لَكِ / سَتَسْتَمْتِعِينَ) and include past, present, and future tenses.",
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
        grids: [F22_Q3_CC_GRID, F22_Q3_LKA_GRID]
      },
      tip: "<strong>Examiner Tip (Q3b):</strong> Keep every 'you' pronoun and verb feminine for Amira (<strong>أَنْصَحُكِ / سَتَسْتَمْتِعِينَ</strong>) to match the pre-printed closing <strong>وَلَكِ خَالِصُ تَحِيَّاتِي</strong>!"
    },

    /* ========================================================================
       QUESTION 4 — Translation: A day at my school (12 marks · 5 sentences)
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
      topicName: "School Life · A Day at My School",
      type: "5-Sentence Translation · 12 marks",
      isTranslation: true,
      timeHint: "Approx. 10 minutes",
      englishTitle: "A day at my school",
      arInstruction: "تَرْجِمِ الْجُمَلَ التَّالِيَةَ إِلَى اللُّغَةِ الْعَرَبِيَّةِ:",
      enSentences: [
        { letter: "a", en: "I have a busy school day.", marks: 2 },
        { letter: "b", en: "My first lesson is History and then we have Geography.", marks: 2 },
        { letter: "c", en: "Next on my timetable is Chemistry after the break.", marks: 2 },
        { letter: "d", en: "During the lunch break, my friends and I ate kebabs with rice and fruit.", marks: 3 },
        { letter: "e", en: "We finished the day in the gym, playing handball and some other games too.", marks: 3 }
      ],
      workspaceChecklist: [
        "(a) I have a busy school day. (2m)",
        "(b) My first lesson is History and then we have Geography. (2m)",
        "(c) Next on my timetable is Chemistry after the break. (2m)",
        "(d) During the lunch break, my friends and I ate kebabs with rice and fruit. (3m)",
        "(e) We finished the day in the gym, playing handball and some other games too. (3m)"
      ],
      plan: {
        targetBand: "Full 12 / 12 marks (2/2 on a–c, 3/3 on d–e)",
        questionTranslation: [
          { role: "Task", ar: "تَرْجِمِ الْجُمَلَ التَّالِيَةَ إِلَى اللُّغَةِ الْعَرَبِيَّةِ:", en: "Translate the following sentences into Arabic:" },
          { role: "Part (a)", ar: "عِنْدِي يَوْمٌ دِرَاسِيٌّ مَشْغُولٌ.", en: "I have a busy school day. (2 marks)" },
          { role: "Part (b)", ar: "حِصَّتِي الْأُولَى تَارِيخٌ، ثُمَّ لَدَيْنَا جُغْرَافِيَا.", en: "My first lesson is History and then we have Geography. (2 marks)" },
          { role: "Part (c)", ar: "التَّالِي فِي جَدْوَلِي كِيمِيَاءُ بَعْدَ الِاسْتِرَاحَةِ.", en: "Next on my timetable is Chemistry after the break. (2 marks)" },
          { role: "Part (d)", ar: "أَثْنَاءَ وَقْتِ الْغَدَاءِ، أَنَا وَأَصْدِقَائِي أَكَلْنَا كَبَاباً مَعَ أَرُزٍّ وَفَوَاكِهَ.", en: "During the lunch break, my friends and I ate kebabs with rice and fruit. (3 marks)" },
          { role: "Part (e)", ar: "قَضَيْنَا الْيَوْمَ فِي قَاعَةِ الرِّيَاضَةِ، نَلْعَبُ كُرَةَ الْيَدِ وَبَعْضَ الْأَلْعَابِ الْأُخْرَى أَيْضاً.", en: "We finished the day in the gym, playing handball and some other games too. (3 marks)" }
        ],
        registerGuide: "Watch the tense shift and feminine agreements: (a)–(c) are <strong>present/nominal</strong> sentences using عِنْدِي / لَدَيْنَا and feminine ordinal <strong>حِصَّتِي الْأُولَى</strong>; (d) and (e) shift to <strong>1st-person plural past</strong> (أَكَلْنَا / قَضَيْنَا) with non-human plural <strong>الْأَلْعَابِ الْأُخْرَى</strong> (other games).",
        bullets: [
          { heading: "(a) & (b) · Busy Day & First Lessons", tense: "Present (2m + 2m)", arPrompt: "عِنْدِي يَوْمٌ دِرَاسِيٌّ مَشْغُولٌ. / حِصَّتِي الْأُولَى تَارِيخٌ، ثُمَّ لَدَيْنَا جُغْرَافِيَا.", enGuide: "Use عِنْدِي (I have) + لَدَيْنَا (we have); feminine ordinal الْأُولَى for حِصَّة.", ideas: "History = التَّارِيخ / تَارِيخ; Geography = الْجُغْرَافِيَا / جُغْرَافِيَا." },
          { heading: "(c) · Timetable & Break", tense: "Present (2m)", arPrompt: "التَّالِي فِي جَدْوَلِي كِيمِيَاءُ بَعْدَ الِاسْتِرَاحَةِ.", enGuide: "Timetable = جَدْوَلِي; Chemistry = كِيمِيَاء; break = الِاسْتِرَاحَةِ / الْفُسْحَةِ.", ideas: "Next = التَّالِي." },
          { heading: "(d) · Lunch Break Food", tense: "Past Plural (3m)", arPrompt: "أَثْنَاءَ وَقْتِ الْغَدَاءِ، أَنَا وَأَصْدِقَائِي أَكَلْنَا كَبَاباً مَعَ أَرُزٍّ وَفَوَاكِهَ.", enGuide: "1st-person plural past أَكَلْنَا (we ate) for 'my friends and I'.", ideas: "Kebabs = كَبَاباً; rice = أَرُزٍّ; fruit = فَوَاكِهَ." },
          { heading: "(e) · Gym & Handball", tense: "Past + Present (3m)", arPrompt: "قَضَيْنَا الْيَوْمَ فِي قَاعَةِ الرِّيَاضَةِ، نَلْعَبُ كُرَةَ الْيَدِ وَبَعْضَ الْأَلْعَابِ الْأُخْرَى أَيْضاً.", enGuide: "1st-person plural past قَضَيْنَا / أَنْهَيْنَا + نَلْعَبُ (playing) + الْأَلْعَابِ الْأُخْرَى (other games).", ideas: "Gym = قَاعَةِ الرِّيَاضَةِ / الصَّالَةِ الرِّيَاضِيَّةِ; handball = كُرَةَ الْيَدِ." }
        ],
        vocab: [
          { ar: "يَوْمٌ دِرَاسِيٌّ مَشْغُولٌ", en: "a busy school day" },
          { ar: "حِصَّتِي الْأُولَى", en: "my first lesson" },
          { ar: "التَّارِيخُ وَالْجُغْرَافِيَا", en: "History and Geography" },
          { ar: "جَدْوَلِي", en: "my timetable" },
          { ar: "الْكِيمِيَاءُ", en: "Chemistry" },
          { ar: "بَعْدَ الِاسْتِرَاحَةِ", en: "after the break" },
          { ar: "أَثْنَاءَ وَقْتِ الْغَدَاءِ", en: "during the lunch break" },
          { ar: "أَكَلْنَا كَبَاباً مَعَ أَرُزٍّ وَفَوَاكِهَ", en: "we ate kebabs with rice and fruit" },
          { ar: "قَاعَةُ الرِّيَاضَةِ", en: "the gym" },
          { ar: "كُرَةُ الْيَدِ", en: "handball" },
          { ar: "بَعْضُ الْأَلْعَابِ الْأُخْرَى أَيْضاً", en: "some other games too" }
        ],
        grammar: [
          { title: "Feminine Ordinal Adjective (حِصَّتِي الْأُولَى)", band: "2 / 2 Marks", note: "حِصَّة (lesson/period) is feminine, so 'first' is الْأُولَى (not الْأَوَّل).", ar: "حِصَّتِي الْأُولَى تَارِيخٌ، ثُمَّ لَدَيْنَا جُغْرَافِيَا.", en: "My first lesson is History and then we have Geography." },
          { title: "1st-Person Plural Past (أَكَلْنَا / أَنْهَيْنَا / قَضَيْنَا)", band: "3 / 3 Marks", note: "For 'my friends and I ate' and 'we finished', use the ـنَا ending.", ar: "أَثْنَاءَ وَقْتِ الْغَدَاءِ، أَنَا وَأَصْدِقَائِي أَكَلْنَا كَبَاباً مَعَ أَرُزٍّ وَفَوَاكِهَ.", en: "During the lunch break, my friends and I ate kebabs with rice and fruit." },
          { title: "Non-Human Plural 'Other' (الْأَلْعَابِ الْأُخْرَى)", band: "3 / 3 Marks", note: "الْأَلْعَاب (games) is non-human plural, so 'other' MUST be feminine singular الْأُخْرَى (not الْآخَر).", ar: "نَلْعَبُ كُرَةَ الْيَدِ وَبَعْضَ الْأَلْعَابِ الْأُخْرَى أَيْضاً.", en: "Playing handball and some other games too." },
          { title: "Expressing 'I have / We have' (عِنْدِي / لَدَيْنَا)", band: "2 / 2 Marks", note: "Use عِنْدِي (I have) and لَدَيْنَا (we have) for school days and lessons.", ar: "عِنْدِي يَوْمٌ دِرَاسِيٌّ مَشْغُولٌ وَلَدَيْنَا دُرُوسٌ كَثِيرَةٌ.", en: "I have a busy school day and we have many lessons." }
        ],
        upgrade: {
          midLabel: "Partial Credit (1–2m)",
          midAr: "حِصَّتِي الْأَوَّلُ تَارِيخٌ. أَنَا وَأَصْدِقَائِي أَكَلْتُ كَبَابٌ. قَضَيْتُ الْيَوْمَ أَلْعَابٌ آخَرُ.",
          midEn: "My first (m.) lesson is History. My friends and I ate (singular) kebab. I spent the day other (m.) games.",
          midWhy: "Masculine الْأَوَّل for feminine حِصَّة, singular verbs أَكَلْتُ / قَضَيْتُ instead of plural ـنَا, and masculine آخَر instead of الْأُخْرَى.",
          topLabel: "Full Marks (3/3)",
          topAr: "أَثْنَاءَ وَقْتِ الْغَدَاءِ، أَنَا وَأَصْدِقَائِي أَكَلْنَا كَبَاباً مَعَ أَرُزٍّ وَفَوَاكِهَ. قَضَيْنَا الْيَوْمَ فِي قَاعَةِ الرِّيَاضَةِ، نَلْعَبُ كُرَةَ الْيَدِ وَبَعْضَ الْأَلْعَابِ الْأُخْرَى أَيْضاً.",
          topEn: "During the lunch break, my friends and I ate kebabs with rice and fruit. We finished the day in the gym, playing handball and some other games too.",
          topWhy: "Accurate plural past verbs (أَكَلْنَا / قَضَيْنَا), smooth circumstantial نَلْعَبُ, and feminine الْأُخْرَى."
        }
      },
      model: {
        wordCount: 43,
        paragraphs: [
          { ar: "(أ) عِنْدِي يَوْمٌ دِرَاسِيٌّ مَشْغُولٌ.", en: "(a) I have a busy school day.", tags: ["2 / 2 marks"] },
          { ar: "(ب) حِصَّتِي الْأُولَى تَارِيخٌ، ثُمَّ لَدَيْنَا جُغْرَافِيَا.", en: "(b) My first lesson is History and then we have Geography.", tags: ["2 / 2 marks"] },
          { ar: "(ج) التَّالِي فِي جَدْوَلِي كِيمِيَاءُ بَعْدَ الِاسْتِرَاحَةِ.", en: "(c) Next on my timetable is Chemistry after the break.", tags: ["2 / 2 marks"] },
          { ar: "(د) أَثْنَاءَ وَقْتِ الْغَدَاءِ، أَنَا وَأَصْدِقَائِي أَكَلْنَا كَبَاباً مَعَ أَرُزٍّ وَفَوَاكِهَ.", en: "(d) During the lunch break, my friends and I ate kebabs with rice and fruit.", tags: ["3 / 3 marks"] },
          { ar: "(هـ) قَضَيْنَا الْيَوْمَ فِي قَاعَةِ الرِّيَاضَةِ، نَلْعَبُ كُرَةَ الْيَدِ وَبَعْضَ الْأَلْعَابِ الْأُخْرَى أَيْضاً.", en: "(e) We finished the day in the gym, playing handball and some other games too.", tags: ["3 / 3 marks"] }
        ],
        enTranslation: "(a) I have a busy school day. (b) My first lesson is History and then we have Geography. (c) Next on my timetable is Chemistry after the break. (d) During the lunch break, my friends and I ate kebabs with rice and fruit. (e) We finished the day in the gym, playing handball and some other games too.",
        bandNote: "Based directly on the official Pearson Edexcel Summer 2022 1AA0/4F Mark Scheme example responses (pages 17–18), fully vocalised."
      },
      markScheme: {
        summary: "12 marks total: 2 marks each for sentences (a), (b), (c) and 3 marks each for sentences (d), (e).",
        grids: [F22_Q4_2M_GRID, F22_Q4_3M_GRID],
        officialExamples: [
          { part: "4(a)", ar: "عِنْدِي يَوْمٌ دِرَاسِيٌّ مَشْغُولٌ" },
          { part: "4(b)", ar: "حِصَّتِي الْأُولَى تَارِيخٌ، ثُمَّ جُغْرَافِيَا" },
          { part: "4(c)", ar: "التَّالِي فِي جَدْوَلِي كِيمِيَاءُ بَعْدَ الِاسْتِرَاحَةِ." },
          { part: "4(d)", ar: "(أَمْسِ) أَثْنَاءَ وَقْتِ الْغَدَاءِ، أَنَا وَأَصْدِقَائِي أَكَلْنَا كَبَاباً مَعَ أَرُزٍّ وَفَوَاكِهَ." },
          { part: "4(e)", ar: "قَضَيْنَا الْيَوْمَ فِي قَاعَةِ الرِّيَاضَةِ، نَلْعَبُ كُرَةَ الْيَدِ وَبَعْضَ الْأَلْعَابِ الْأُخْرَى أَيْضاً." }
        ]
      },
      tip: "<strong>Examiner Tip (Q4):</strong> Watch the two feminine agreements tested here: <strong>حِصَّتِي الْأُولَى</strong> (first lesson) and <strong>الْأَلْعَابِ الْأُخْرَى</strong> (other games), plus plural past verbs <strong>أَكَلْنَا / قَضَيْنَا</strong> in (d) and (e)!"
    }
  ]
};
