/* ============================================================================
   Pearson Edexcel GCSE (9–1) Arabic — 1AA0/4F (Foundation Tier) — Summer 2023
   Full Paper Replication, Guided Band Planning, Vocab/Grammar, Models & MS
   ============================================================================ */

const F23_Q1_CC_GRID = {
  title: "Question 1: Communication and Content Mark Grid — Foundation Tier (6 marks)",
  bands: [
    { mark: "0", descHTML: "No rewardable material." },
    { mark: "1–2", descHTML: "<ul><li>Some relevant, basic information without development.</li><li>Uses language to inform, give short descriptions and express opinions with limited success; frequent repetition.</li></ul>" },
    { mark: "3–4", descHTML: "<ul><li>Mostly relevant information, minimal extra detail.</li><li>Uses language to give short descriptions, simple information and opinions with variable success; some repetition.</li></ul>" },
    { mark: "5–6", descHTML: "<ul><li><strong>Relevant information with occasional extra detail.</strong></li><li><strong>Uses language to give short descriptions, simple information and opinions with some success; little repetition.</strong></li></ul>" }
  ]
};

const F23_Q1_LKA_GRID = {
  title: "Question 1: Linguistic Knowledge and Accuracy Mark Grid — Foundation Tier (6 marks)",
  bands: [
    { mark: "0", descHTML: "No rewardable material." },
    { mark: "1–2", descHTML: "<ul><li>Produces simple, short sentences in isolation; limited accuracy referring to present events; frequent errors prevent meaning.</li></ul>" },
    { mark: "3–4", descHTML: "<ul><li>Produces simple, short sentences with little linking; inconsistently accurate present tense; errors often hinder clarity.</li></ul>" },
    { mark: "5–6", descHTML: "<ul><li><strong>Produces simple sentences with some linking.</strong></li><li><strong>Accurate application of straightforward grammatical structures, refers successfully to present events;</strong> occasionally errors hinder clarity.</li></ul>" }
  ]
};

const F23_Q2_CC_GRID = {
  title: "Question 2: Communication and Content Mark Grid — Foundation Tier (8 marks)",
  bands: [
    { mark: "0", descHTML: "No rewardable material." },
    { mark: "1–2", descHTML: "<ul><li>Limited information given (single words/phrases); heavy reliance on stimulus language; register rarely evident.</li></ul>" },
    { mark: "3–4", descHTML: "<ul><li>Some brief information, basic points without development; frequent repetition; occasional appropriate register.</li></ul>" },
    { mark: "5–6", descHTML: "<ul><li>Some relevant information appropriate to task; mostly independently selected vocabulary; mostly sustained formal register.</li></ul>" },
    { mark: "7–8", descHTML: "<ul><li><strong>Relevant information given appropriate to the task, basic points made with some development.</strong></li><li><strong>Uses independently selected, common, familiar vocabulary with little repetition; goes beyond the stimulus material.</strong></li><li><strong>Appropriate use of formal register and style sustained.</strong></li></ul>" }
  ]
};

const F23_Q2_LKA_GRID = {
  title: "Question 2: Linguistic Knowledge and Accuracy Mark Grid — Foundation Tier (8 marks)",
  bands: [
    { mark: "0", descHTML: "No rewardable material." },
    { mark: "1–2", descHTML: "<ul><li>Repetitive minimal structures; limited accuracy in present and future; regular errors prevent meaning.</li></ul>" },
    { mark: "3–4", descHTML: "<ul><li>Restricted range of structures; simple unlinked sentences; occasional accuracy in present and future.</li></ul>" },
    { mark: "5–6", descHTML: "<ul><li>Straightforward structures with minimal linking; some accurate present and future references.</li></ul>" },
    { mark: "7–8", descHTML: "<ul><li><strong>Uses straightforward grammatical structures, occasional repetition; predominantly simple sentences occasionally linked.</strong></li><li><strong>Mostly accurate structures, mostly successful references to present and future events;</strong> occasionally errors hinder clarity.</li></ul>" }
  ]
};

const F23_Q3_CC_GRID = {
  title: "Question 3: Communication and Content Mark Grid — Foundation Tier (12 marks)",
  bands: [
    { mark: "0", descHTML: "No rewardable material." },
    { mark: "1–3", descHTML: "<ul><li>Communicates brief information with little development; straightforward opinions with limited justification; variable register.</li></ul>" },
    { mark: "4–6", descHTML: "<ul><li>Communicates relevant information with occasional development; attempts to interest and give convincing opinions; register evident with inconsistencies.</li></ul>" },
    { mark: "7–9", descHTML: "<ul><li>Communicates relevant information with development of some key points; some creative language and occasional uncommon language; register mostly consistent.</li></ul>" },
    { mark: "10–12", descHTML: "<ul><li><strong>Communicates information relevant to the task with expansion of key points and ideas</strong> (all 4 bullets covered).</li><li><strong>Effective adaptation of language</strong> to narrate, inform, interest and give convincing personal opinions; variety of vocabulary.</li><li><strong>Appropriate use of informal register and style throughout</strong> with minimal inconsistency.</li></ul>" }
  ]
};

const F23_Q3_LKA_GRID = {
  title: "Question 3: Linguistic Knowledge and Accuracy Mark Grid — Foundation Tier (8 marks)",
  bands: [
    { mark: "0", descHTML: "No rewardable material." },
    { mark: "1–2", descHTML: "<ul><li>Straightforward structures, limited linking; variable success in past, present and future; errors often prevent meaning.</li></ul>" },
    { mark: "3–4", descHTML: "<ul><li>Mostly straightforward structures; occasionally extended sentences; some successful past, present and future references.</li></ul>" },
    { mark: "5–6", descHTML: "<ul><li>Different straightforward structures; some extended sentences; frequently accurate past, present and future references.</li></ul>" },
    { mark: "7–8", descHTML: "<ul><li><strong>Some variation of grammatical structures, occasional complex structure; frequently extended, well-linked sentences.</strong></li><li><strong>Generally accurate language, including successful references to past, present and future events.</strong></li></ul>" }
  ]
};

const F23_Q4_2M_GRID = {
  title: "Question 4: Mark Grid for Sentences (a), (b) and (c) — 2 marks each (6 marks total)",
  bands: [
    { mark: "0", descHTML: "No rewardable material." },
    { mark: "1", descHTML: "Meaning partially communicated with errors that hinder clarity or prevent meaning being conveyed." },
    { mark: "2", descHTML: "<strong>Meaning fully communicated with occasional errors that do not hinder clarity.</strong>" }
  ]
};

const F23_Q4_3M_GRID = {
  title: "Question 4: Mark Grid for Sentences (d) and (e) — 3 marks each (6 marks total)",
  bands: [
    { mark: "0", descHTML: "No rewardable material." },
    { mark: "1", descHTML: "Some words are communicated but the overall meaning of the sentence is not communicated." },
    { mark: "2", descHTML: "<ul><li>The meaning of the sentence is partially communicated.</li><li>Linguistic structures and vocabulary are mostly accurate with some errors that hinder clarity or prevent meaning.</li></ul>" },
    { mark: "3", descHTML: "<ul><li><strong>The meaning of the sentence is fully communicated.</strong></li><li><strong>Linguistic structures and vocabulary are accurate with only occasional errors that do not hinder clarity.</strong></li></ul>" }
  ]
};

window.PAPER_DATA = {
  id: "edexcel-1aa0-4f-jun23",
  board: "Pearson Edexcel",
  title: "GCSE Arabic — Paper 4: Writing in Arabic (Foundation Tier)",
  code: "1AA0/4F",
  series: "Summer 2023",
  examDate: "Tuesday 6 June 2023 · Morning · Time allowed: 1 hour 20 minutes · No dictionary",
  refCode: "P72547A / 1AA0_4F_2023_MS",
  totalMarks: 60,

  aoBreakdown: [
    { id: "Q1", label: "Q1 · Photo Description (20–30w)", sub: "C&C 6m + LK&A 6m · Compulsory", marks: 12, pct: 20 },
    { id: "Q2", label: "Q2 · Formal Letter (40–50w)", sub: "C&C 8m + LK&A 8m · Choose 2(a) or 2(b)", marks: 16, pct: 27 },
    { id: "Q3", label: "Q3 · Informal Writing (80–90w)", sub: "C&C 12m + LK&A 8m · Choose 3(a) or 3(b)", marks: 20, pct: 33 },
    { id: "Q4", label: "Q4 · 5 Sentences Translation", sub: "3×2m + 2×3m · Approx. 10 mins", marks: 12, pct: 20 }
  ],

  topicBreakdown: [
    { code: "T3", name: "School & Languages (Arabic Lessons Photo)", questions: "Q1 (Compulsory)", marks: 12, pct: 20 },
    { code: "T1/T2", name: "Culture & Events (Beirut Festival / Art Show)", questions: "Q2(a) or Q2(b)", marks: 16, pct: 27 },
    { code: "T1", name: "Identity & Culture (Eid Invitation / Balanced Diet)", questions: "Q3(a) or Q3(b)", marks: 20, pct: 33 },
    { code: "T2", name: "Travel & Transport (Trains Translation)", questions: "Q4 (Compulsory)", marks: 12, pct: 20 }
  ],

  questions: [
    /* ========================================================================
       QUESTION 1 — Photo Description: Arabic lessons (12 marks · 20–30w)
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
      topicCode: "T3",
      topicName: "School & Languages · Arabic Lessons",
      type: "Photo Description · 20–30 words",
      englishTitle: "Arabic lessons",
      photoSrc: "assets/1aa0-4f-jun23-q1.png",
      photoAlt: "Female teacher standing and smiling in a classroom while students sit around a table with books and papers",
      wordMin: 20,
      wordMax: 30,
      arScenario: "أَنْتَ تُسَاعِدُ مُعَلِّمَتَكَ فِي شَرْحِ اللُّغَةِ الْعَرَبِيَّةِ لِزُمَلَائِكَ فِي الْفَصْلِ، وَأَحْبَبْتَ أَنْ تُرْسِلَ هَذِهِ الصُّورَةَ عَلَى وَسَائِلِ التَّوَاصُلِ الِاجْتِمَاعِيِّ.",
      arTask: "صِفِ الصُّورَةَ وَأَعْطِ رَأْيَكَ فِي أَهَمِّيَّةِ تَعَلُّمِ اللُّغَةِ الْعَرَبِيَّةِ.",
      arWordInstruction: "اُكْتُبْ مَا بَيْنَ 20 – 30 كَلِمَةً بِاللُّغَةِ الْعَرَبِيَّةِ.",
      workspaceChecklist: [
        "Describe the teacher standing and smiling in the classroom",
        "Describe the students sitting at the table with books/papers",
        "Give your opinion on the importance of learning Arabic + reason",
        "Link sentences (وَ / لِأَنَّ) · 20–30 words"
      ],
      plan: {
        targetBand: "Band 5–6 (C&C) + Band 5–6 (LK&A)",
        questionTranslation: [
          { role: "Scenario", ar: "أَنْتَ تُسَاعِدُ مُعَلِّمَتَكَ فِي شَرْحِ اللُّغَةِ الْعَرَبِيَّةِ لِزُمَلَائِكَ فِي الْفَصْلِ، وَأَحْبَبْتَ أَنْ تُرْسِلَ هَذِهِ الصُّورَةَ عَلَى وَسَائِلِ التَّوَاصُلِ الِاجْتِمَاعِيِّ.", en: "You are helping your (female) teacher explain the Arabic language to your classmates in class, and you wanted to post this photo on social media." },
          { role: "Task", ar: "صِفِ الصُّورَةَ وَأَعْطِ رَأْيَكَ فِي أَهَمِّيَّةِ تَعَلُّمِ اللُّغَةِ الْعَرَبِيَّةِ.", en: "Describe the photo and give your opinion on the importance of learning Arabic." },
          { role: "Length", ar: "اُكْتُبْ مَا بَيْنَ 20 – 30 كَلِمَةً بِاللُّغَةِ الْعَرَبِيَّةِ.", en: "Write between 20–30 words in Arabic." }
        ],
        registerGuide: "Write <strong>2–3 clear, linked present-tense sentences</strong> (20–30 words). Cover <strong>both</strong> parts: describe the classroom scene AND explain why learning Arabic is important.",
        bullets: [
          { heading: "Part 1 · Teacher & Classroom", tense: "Present Tense", arPrompt: "فِي هَذِهِ الصُّورَةِ أَرَى مُعَلِّمَةً تَقِفُ وَتَبْتَسِمُ فِي الْفَصْلِ.", enGuide: "Describe the female teacher standing and smiling.", ideas: "A friendly teacher standing in class and explaining the lesson." },
          { heading: "Part 2 · Students & Table", tense: "Present Tense", arPrompt: "وَيَجْلِسُ الطُّلَّابُ حَوْلَ طَاوِلَةٍ وَأَمَامَهُمْ كُتُبٌ وَأَوْرَاقٌ.", enGuide: "Mention the students seated with books and papers.", ideas: "Students sitting around a table reading and listening carefully." },
          { heading: "Part 3 · Importance of Learning Arabic", tense: "Present + Opinion", arPrompt: "فِي رَأْيِي، تَعَلُّمُ اللُّغَةِ الْعَرَبِيَّةِ مُهِمٌّ جِدّاً لِأَنَّهَا لُغَةٌ جَمِيلَةٌ وَمُفِيدَةٌ لِلْمُسْتَقْبَلِ.", enGuide: "Give your opinion on why learning Arabic matters.", ideas: "Very important because it is a beautiful global language and helpful for travel and jobs." }
        ],
        vocab: [
          { ar: "فِي هَذِهِ الصُّورَةِ", en: "in this photo" },
          { ar: "مُعَلِّمَةٌ تَقِفُ وَتَبْتَسِمُ", en: "a female teacher standing and smiling" },
          { ar: "فِي الْفَصْلِ الدِّرَاسِيِّ", en: "in the classroom" },
          { ar: "يَجْلِسُ الطُّلَّابُ حَوْلَ طَاوِلَةٍ", en: "the students sit around a table" },
          { ar: "كُتُبٌ وَأَوْرَاقٌ", en: "books and papers" },
          { ar: "فِي رَأْيِي", en: "in my opinion" },
          { ar: "تَعَلُّمُ اللُّغَةِ الْعَرَبِيَّةِ مُهِمٌّ جِدّاً", en: "learning Arabic is very important" },
          { ar: "مُفِيدَةٌ لِلْمُسْتَقْبَلِ", en: "useful for the future" }
        ],
        grammar: [
          { title: "Feminine Present Verbs (تَقِفُ / تَبْتَسِمُ / تَشْرَحُ)", band: "Band 5–6 LK&A", note: "For a female teacher (مُعَلِّمَة), use present verbs starting with تَـ.", ar: "أَرَى مُعَلِّمَةً تَقِفُ فِي الْفَصْلِ وَتَشْرَحُ الدَّرْسَ بِابْتِسَامَةٍ.", en: "I see a female teacher standing in the classroom and explaining the lesson with a smile." },
          { title: "Opinion + Reason (فِي رَأْيِي ... لِأَنَّهَا)", band: "Band 5–6 C&C", note: "Because اللُّغَة (language) is feminine, use لِأَنَّهَا (because it is).", ar: "فِي رَأْيِي، تَعَلُّمُ الْعَرَبِيَّةِ مُهِمٌّ لِأَنَّهَا لُغَةٌ جَمِيلَةٌ وَمُفِيدَةٌ.", en: "In my opinion, learning Arabic is important because it is a beautiful and useful language." },
          { title: "VSO Word Order with Plural Subject (يَجْلِسُ الطُّلَّابُ)", band: "Band 5–6 LK&A", note: "When the verb comes before a plural subject (الطُّلَّابُ), the verb stays singular (يَجْلِسُ).", ar: "يَجْلِسُ الطُّلَّابُ حَوْلَ طَاوِلَةٍ وَيَسْتَمِعُونَ إِلَى الْمُعَلِّمَةِ.", en: "The students sit around a table and listen to the teacher." },
          { title: "Location Preposition (أَمَامَهُمْ — in front of them)", band: "Band 5–6 LK&A", note: "Adds neat extra visual detail for Band 5–6 C&C.", ar: "يَجْلِسُ الطُّلَّابُ وَأَمَامَهُمْ كُتُبٌ وَأَوْرَاقٌ كَثِيرَةٌ.", en: "The students sit with many books and papers in front of them." }
        ],
        upgrade: {
          midLabel: "Band 3–4 C&C",
          midAr: "فِي الصُّورَةِ مُعَلِّمَةٌ وَطُلَّابٌ فِي الْفَصْلِ. اللُّغَةُ الْعَرَبِيَّةُ مُهِمَّةٌ.",
          midEn: "In the photo there is a teacher and students in the classroom. The Arabic language is important.",
          midWhy: "Very short, unlinked sentences with minimal detail and no reason for the opinion.",
          topLabel: "Band 5–6 C&C",
          topAr: "فِي هَذِهِ الصُّورَةِ أَرَى مُعَلِّمَةً تَقِفُ وَتَبْتَسِمُ فِي الْفَصْلِ، وَيَجْلِسُ الطُّلَّابُ حَوْلَ طَاوِلَةٍ أَمَامَهُمْ كُتُبٌ وَأَوْرَاقٌ. فِي رَأْيِي، تَعَلُّمُ اللُّغَةِ الْعَرَبِيَّةِ مُهِمٌّ جِدّاً لِأَنَّهَا لُغَةٌ جَمِيلَةٌ وَمُفِيدَةٌ لِلْمُسْتَقْبَلِ.",
          topEn: "In this photo I see a female teacher standing and smiling in the classroom, and the students sit around a table with books and papers in front of them. In my opinion, learning Arabic is very important because it is a beautiful language and useful for the future.",
          topWhy: "Accurate present verbs, linked clauses (وَ / لِأَنَّهَا), and a justified opinion on learning Arabic."
        }
      },
      model: {
        wordCount: 28,
        paragraphs: [
          { ar: "فِي هَذِهِ الصُّورَةِ أَرَى مُعَلِّمَةً تَقِفُ وَتَبْتَسِمُ فِي الْفَصْلِ، وَيَجْلِسُ الطُّلَّابُ حَوْلَ طَاوِلَةٍ أَمَامَهُمْ كُتُبٌ وَأَوْرَاقٌ.", en: "In this photo I see a female teacher standing and smiling in the classroom, and the students sit around a table with books and papers in front of them.", tags: ["Photo Description", "Present Tense"] },
          { ar: "فِي رَأْيِي، تَعَلُّمُ اللُّغَةِ الْعَرَبِيَّةِ مُهِمٌّ جِدّاً لِأَنَّهَا لُغَةٌ جَمِيلَةٌ وَمُفِيدَةٌ لِلْمُسْتَقْبَلِ.", en: "In my opinion, learning the Arabic language is very important because it is a beautiful language and useful for the future.", tags: ["Opinion + Reason"] }
        ],
        enTranslation: "In this photo I see a female teacher standing and smiling in the classroom, and the students sit around a table with books and papers in front of them. In my opinion, learning the Arabic language is very important because it is a beautiful language and useful for the future.",
        bandNote: "Hits 5–6 C&C & 5–6 LK&A: accurate feminine & VSO present verbs, linked sentences, justified opinion on learning Arabic, 28 Arabic words."
      },
      markScheme: {
        summary: "12 marks total: Communication & Content (6 marks) + Linguistic Knowledge & Accuracy (6 marks). Present tense; approx. 20–30 words.",
        grids: [F23_Q1_CC_GRID, F23_Q1_LKA_GRID]
      },
      tip: "<strong>Examiner Tip (Q1):</strong> Remember to give your opinion on the <strong>importance of learning Arabic</strong> (أَهَمِّيَّةِ تَعَلُّمِ اللُّغَةِ الْعَرَبِيَّةِ), not just the classroom photo!"
    },

    /* ========================================================================
       QUESTION 2(a) — Formal Letter: The Beirut Music Festival (16m · 40–50w)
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
      topicName: "Culture & Travel · The Beirut Music Festival",
      type: "Formal Letter · 40–50 words",
      choiceNote: "Choose either Question 2(a) or Question 2(b). Both options are included below for full revision.",
      englishTitle: "The Beirut Music Festival",
      wordMin: 40,
      wordMax: 50,
      arScenario: "أَنْتَ تَرْغَبُ فِي الذَّهَابِ إِلَى بَيْرُوتَ لِحُضُورِ مِهْرَجَانِ الشَّرْقِ لِلْمُوسِيقَى، وَتَتَمَنَّى أَنْ تَذْهَبَ لِلْمِهْرَجَانِ مَعَ وَالِدِكَ وَوَالِدَتِكَ.",
      arTask: "اُكْتُبْ رِسَالَةً رَسْمِيَّةً إِلَى مُدِيرِ الْمِهْرَجَانِ هُنَاكَ.",
      arBulletIntro: "يَجِبُ أَنْ تَحْتَوِيَ الرِّسَالَةُ عَلَى النِّقَاطِ التَّالِيَةِ:",
      arBullets: [
        "كَيْفَ سَمِعْتَ عَنِ الْمِهْرَجَانِ",
        "مَنْ سَيُرَافِقُكَ إِلَى بَيْرُوتَ",
        "مَوْعِدُ الْوُصُولِ وَمَكَانُ إِقَامَتِكُمْ",
        "لِمَاذَا تَرْغَبُ فِي حُضُورِ الْمِهْرَجَانِ."
      ],
      arWordInstruction: "اُكْتُبْ مَا بَيْنَ 40 – 50 كَلِمَةً بِاللُّغَةِ الْعَرَبِيَّةِ.",
      letterOpening: "السَّيِّدُ مُدِيرُ الْمِهْرَجَانِ",
      letterClosing: "مَعَ الشُّكْرِ الْجَزِيلِ",
      workspaceChecklist: [
        "Polite formal opener to the Festival Director",
        "B1: How you heard about the festival (Past)",
        "B2: Who will accompany you to Beirut (Future — parents)",
        "B3: Arrival date/time and where you will stay (Future)",
        "B4: Why you want to attend the festival (Present + Reason)",
        "Formal tone + Present & Future · 40–50 words"
      ],
      plan: {
        targetBand: "Band 7–8 (C&C) + Band 7–8 (LK&A)",
        questionTranslation: [
          { role: "Scenario", ar: "أَنْتَ تَرْغَبُ فِي الذَّهَابِ إِلَى بَيْرُوتَ لِحُضُورِ مِهْرَجَانِ الشَّرْقِ لِلْمُوسِيقَى، وَتَتَمَنَّى أَنْ تَذْهَبَ لِلْمِهْرَجَانِ مَعَ وَالِدِكَ وَوَالِدَتِكَ.", en: "You wish to go to Beirut to attend the Al-Sharq Music Festival, and you hope to go to the festival with your father and mother." },
          { role: "Task", ar: "اُكْتُبْ رِسَالَةً رَسْمِيَّةً إِلَى مُدِيرِ الْمِهْرَجَانِ هُنَاكَ.", en: "Write a formal letter to the festival manager there." },
          { role: "Intro", ar: "يَجِبُ أَنْ تَحْتَوِيَ الرِّسَالَةُ عَلَى النِّقَاطِ التَّالِيَةِ:", en: "The letter must include the following points:" },
          { role: "Bullet 1", ar: "كَيْفَ سَمِعْتَ عَنِ الْمِهْرَجَانِ", en: "How you heard about the festival" },
          { role: "Bullet 2", ar: "مَنْ سَيُرَافِقُكَ إِلَى بَيْرُوتَ", en: "Who will accompany you to Beirut" },
          { role: "Bullet 3", ar: "مَوْعِدُ الْوُصُولِ وَمَكَانُ إِقَامَتِكُمْ", en: "Date/time of arrival and where you will stay" },
          { role: "Bullet 4", ar: "لِمَاذَا تَرْغَبُ فِي حُضُورِ الْمِهْرَجَانِ.", en: "Why you wish to attend the festival." },
          { role: "Length", ar: "اُكْتُبْ مَا بَيْنَ 40 – 50 كَلِمَةً بِاللُّغَةِ الْعَرَبِيَّةِ.", en: "Write between 40–50 words in Arabic." }
        ],
        registerGuide: "Write a polite <strong>formal letter</strong> to the Festival Director (<strong>السَّيِّدُ مُدِيرُ الْمِهْرَجَانِ</strong> — pre-printed). Cover all 4 bullets clearly using past (سَمِعْتُ), present (أَرْغَبُ / أُحِبُّ), and future (سَيُرَافِقُنِي / سَنَصِلُ / سَنُقِيمُ).",
        bullets: [
          { heading: "Bullet 1 · How You Heard About It", tense: "Past Tense", arPrompt: "كَيْفَ سَمِعْتَ عَنِ الْمِهْرَجَانِ", enGuide: "Say briefly how you discovered the festival.", ideas: "I heard about it on the internet / television / from a newspaper." },
          { heading: "Bullet 2 · Who Will Accompany You", tense: "Future Tense", arPrompt: "مَنْ سَيُرَافِقُكَ إِلَى بَيْرُوتَ", enGuide: "State that your parents will accompany you.", ideas: "My father and mother will accompany me to Beirut (سَيُرَافِقُنِي وَالِدِي وَوَالِدَتِي)." },
          { heading: "Bullet 3 · Arrival & Accommodation", tense: "Future Tense", arPrompt: "مَوْعِدُ الْوُصُولِ وَمَكَانُ إِقَامَتِكُمْ", enGuide: "Give both your arrival day/time AND where you will stay.", ideas: "We will arrive next Friday morning and stay in a hotel near the sea." },
          { heading: "Bullet 4 · Why You Want to Attend", tense: "Present + Reason", arPrompt: "لِمَاذَا تَرْغَبُ فِي حُضُورِ الْمِهْرَجَانِ", enGuide: "Give a clear personal reason for wanting to attend.", ideas: "Because I love Arabic music and want to enjoy famous singers and Lebanese culture." }
        ],
        vocab: [
          { ar: "سَمِعْتُ عَنِ الْمِهْرَجَانِ", en: "I heard about the festival" },
          { ar: "عَبْرَ الْإِنْتَرْنِت", en: "via the internet" },
          { ar: "سَيُرَافِقُنِي وَالِدِي وَوَالِدَتِي", en: "my father and mother will accompany me" },
          { ar: "سَنَصِلُ يَوْمَ الْجُمُعَةِ", en: "we will arrive on Friday" },
          { ar: "سَنُقِيمُ فِي فُنْدُقٍ", en: "we will stay in a hotel" },
          { ar: "بِقُرْبِ الْبَحْرِ", en: "near the sea" },
          { ar: "أَرْغَبُ فِي حُضُورِ الْمِهْرَجَانِ", en: "I wish to attend the festival" },
          { ar: "الْمُوسِيقَى الْعَرَبِيَّةُ التَّقْلِيدِيَّةُ", en: "traditional Arabic music" },
          { ar: "أَتَطَلَّعُ إِلَى زِيَارَةِ بَيْرُوتَ", en: "I look forward to visiting Beirut" }
        ],
        grammar: [
          { title: "Past Discovery (سَمِعْتُ عَنْ ... عَبْرَ)", band: "Band 7–8 LK&A", note: "Mirror the prompt verb سَمِعَ عَنْ in 1st-person past (سَمِعْتُ عَنْ).", ar: "سَمِعْتُ عَنْ مِهْرَجَانِ الشَّرْقِ لِلْمُوسِيقَى عَبْرَ الْإِنْتَرْنِتِ الْأُسْبُوعَ الْمَاضِيَ.", en: "I heard about the Al-Sharq Music Festival via the internet last week." },
          { title: "Future Accompaniment (سَيُرَافِقُنِي)", band: "Band 7–8 LK&A", note: "Attach ـنِي (me) to the future verb سَيُرَافِقُ (will accompany).", ar: "سَيُرَافِقُنِي وَالِدِي وَوَالِدَتِي فِي هَذِهِ الرِّحْلَةِ إِلَى بَيْرُوتَ.", en: "My father and mother will accompany me on this trip to Beirut." },
          { title: "Double Future Detail (سَنَصِلُ ... وَسَنُقِيمُ)", band: "Band 7–8 LK&A", note: "Cover both parts of Bullet 3 (arrival + stay) cleanly in one linked sentence.", ar: "سَنَصِلُ يَوْمَ الْجُمُعَةِ الْقَادِمِ صَبَاحاً، وَسَنُقِيمُ فِي فُنْدُقٍ جَمِيلٍ بِوَسَطِ الْمَدِينَةِ.", en: "We will arrive next Friday morning, and we will stay in a lovely hotel in the city centre." },
          { title: "Formal Desire + Reason (أَرْغَبُ فِي ... لِأَنَّنِي)", band: "Band 7–8 C&C", note: "Use formal أَرْغَبُ فِي (I wish to) + لِأَنَّنِي (because I).", ar: "أَرْغَبُ كَثِيراً فِي حُضُورِ الْمِهْرَجَانِ لِأَنَّنِي أُحِبُّ الْمُوسِيقَى الْعَرَبِيَّةَ التَّقْلِيدِيَّةَ.", en: "I very much wish to attend the festival because I love traditional Arabic music." }
        ],
        upgrade: {
          midLabel: "Band 3–4 C&C",
          midAr: "سَمِعْتُ عَنِ الْمِهْرَجَانِ. أَذْهَبُ مَعَ أَبِي. نَسْكُنُ فِي فُنْدُقٍ. أُحِبُّ الْمُوسِيقَى.",
          midEn: "I heard about the festival. I go with my father. We live in a hotel. I love music.",
          midWhy: "Choppy unlinked sentences, missing arrival date/time, and no future tense verbs.",
          topLabel: "Band 7–8 C&C",
          topAr: "أَكْتُبُ لِحَضْرَتِكُمْ بَعْدَ أَنْ سَمِعْتُ عَنْ مِهْرَجَانِ الشَّرْقِ عَبْرَ الْإِنْتَرْنِت. سَيُرَافِقُنِي وَالِدَايَ إِلَى بَيْرُوتَ، وَسَنَصِلُ يَوْمَ الْجُمُعَةِ صَبَاحاً وَنُقِيمُ فِي فُنْدُقٍ بِقُرْبِ الْبَحْرِ.",
          topEn: "I am writing to you after hearing about the Al-Sharq Festival via the internet. My parents will accompany me to Beirut, and we will arrive on Friday morning and stay in a hotel near the sea.",
          topWhy: "Sustained formal register, linked clauses, and accurate future tense throughout."
        }
      },
      model: {
        wordCount: 44,
        paragraphs: [
          { ar: "أَكْتُبُ إِلَى حَضْرَتِكُمْ بَعْدَ أَنْ سَمِعْتُ عَنْ مِهْرَجَانِ الشَّرْقِ لِلْمُوسِيقَى عَبْرَ الْإِنْتَرْنِت.", en: "I am writing to you after hearing about the Al-Sharq Music Festival via the internet.", tags: ["Formal Register", "Bullet 1"] },
          { ar: "سَيُرَافِقُنِي وَالِدِي وَوَالِدَتِي فِي هَذِهِ الرِّحْلَةِ إِلَى بَيْرُوتَ.", en: "My father and mother will accompany me on this trip to Beirut.", tags: ["Bullet 2", "Future Tense"] },
          { ar: "سَنَصِلُ يَوْمَ الْجُمُعَةِ الْقَادِمِ صَبَاحاً، وَسَنُقِيمُ فِي فُنْدُقٍ جَمِيلٍ بِقُرْبِ الْبَحْرِ.", en: "We will arrive next Friday morning, and we will stay in a lovely hotel near the sea.", tags: ["Bullet 3", "Future Tense"] },
          { ar: "أَرْغَبُ كَثِيراً فِي حُضُورِ الْمِهْرَجَانِ لِأَنَّنِي أُحِبُّ الْمُوسِيقَى الْعَرَبِيَّةَ وَأَتَمَنَّى الِاسْتِمْتَاعَ بِالْحَفَلَاتِ الرَّائِعَةِ.", en: "I very much wish to attend the festival because I love Arabic music and hope to enjoy the wonderful concerts.", tags: ["Bullet 4", "Reason"] }
        ],
        enTranslation: "I am writing to you after hearing about the Al-Sharq Music Festival via the internet. My father and mother will accompany me on this trip to Beirut. We will arrive next Friday morning, and we will stay in a lovely hotel near the sea. I very much wish to attend the festival because I love Arabic music and hope to enjoy the wonderful concerts.",
        bandNote: "Hits 7–8 C&C & 7–8 LK&A: sustained formal register, all 4 bullets (including both arrival and stay in B3) covered accurately with past/present/future, 44 Arabic words."
      },
      markScheme: {
        summary: "16 marks total: Communication & Content (8 marks) + Linguistic Knowledge & Accuracy (8 marks). Formal register required; approx. 40–50 words.",
        grids: [F23_Q2_CC_GRID, F23_Q2_LKA_GRID]
      },
      tip: "<strong>Examiner Tip (Q2a):</strong> Bullet 3 has <strong>two</strong> parts — arrival date/time (مَوْعِدُ الْوُصُولِ) AND accommodation (مَكَانُ إِقَامَتِكُمْ). Make sure you include both!"
    },

    /* ========================================================================
       QUESTION 2(b) — Formal Letter: Painting Exhibition (16m · 40–50w)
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
      topicName: "Culture & Art · Painting Exhibition in the Town Hall",
      type: "Formal Enquiry Letter · 40–50 words",
      choiceNote: "Alternative to Question 2(a). In the exam, answer only 2(a) OR 2(b).",
      englishTitle: "Painting Exhibition in the Town Hall",
      wordMin: 40,
      wordMax: 50,
      arScenario: "أَنْتَ تُحِبُّ الْفَنَّ وَتَتَمَنَّى حُضُورَ مَعْرِضٍ لِلْفُنُونِ يُقَامُ فِي مَبْنَى قَاعَةِ الْمَدِينَةِ الشَّهْرَ الْقَادِمَ.",
      arTask: "اُكْتُبْ رِسَالَةً رَسْمِيَّةً إِلَى مُدِيرِ الْمَعْرِضِ تَسْأَلُهُ عَنْ بَعْضِ الْمَعْلُومَاتِ.",
      arBulletIntro: "يَجِبُ أَنْ تَحْتَوِيَ الرِّسَالَةُ عَلَى النِّقَاطِ التَّالِيَةِ:",
      arBullets: [
        "مَوْعِدُ بَدْءِ الْمَعْرِضِ",
        "هَلْ يُمْكِنُكَ الْمُشَارَكَةُ فِيهِ",
        "الْفَنَّانُونَ الَّذِينَ سَوْفَ يُشَارِكُونَ فِي الْمَعْرِضِ",
        "هَلْ تَسْتَطِيعُ اسْتِخْدَامَ صُوَرِ الْمَعْرِضِ عَلَى الْفِيسْبُوك."
      ],
      arWordInstruction: "اُكْتُبْ مَا بَيْنَ 40 – 50 كَلِمَةً بِاللُّغَةِ الْعَرَبِيَّةِ.",
      letterOpening: "السَّيِّدُ مُدِيرُ الْمَعْرِضِ",
      letterClosing: "مَعَ الشُّكْرِ الْجَزِيلِ",
      workspaceChecklist: [
        "Polite formal enquiry letter to the Exhibition Director",
        "B1: Ask when the exhibition will start (Future question)",
        "B2: Ask if you can participate in it",
        "B3: Ask which artists will participate (Future question)",
        "B4: Ask if you can share exhibition photos on Facebook",
        "Formal tone + Present & Future · 40–50 words"
      ],
      plan: {
        targetBand: "Band 7–8 (C&C) + Band 7–8 (LK&A)",
        questionTranslation: [
          { role: "Scenario", ar: "أَنْتَ تُحِبُّ الْفَنَّ وَتَتَمَنَّى حُضُورَ مَعْرِضٍ لِلْفُنُونِ يُقَامُ فِي مَبْنَى قَاعَةِ الْمَدِينَةِ الشَّهْرَ الْقَادِمَ.", en: "You love art and hope to attend an art exhibition being held in the Town Hall next month." },
          { role: "Task", ar: "اُكْتُبْ رِسَالَةً رَسْمِيَّةً إِلَى مُدِيرِ الْمَعْرِضِ تَسْأَلُهُ عَنْ بَعْضِ الْمَعْلُومَاتِ.", en: "Write a formal letter to the exhibition manager asking him for some information." },
          { role: "Intro", ar: "يَجِبُ أَنْ تَحْتَوِيَ الرِّسَالَةُ عَلَى النِّقَاطِ التَّالِيَةِ:", en: "The letter must include the following points:" },
          { role: "Bullet 1", ar: "مَوْعِدُ بَدْءِ الْمَعْرِضِ", en: "When the exhibition starts" },
          { role: "Bullet 2", ar: "هَلْ يُمْكِنُكَ الْمُشَارَكَةُ فِيهِ", en: "Whether you can participate in it" },
          { role: "Bullet 3", ar: "الْفَنَّانُونَ الَّذِينَ سَوْفَ يُشَارِكُونَ فِي الْمَعْرِضِ", en: "The artists who will participate in the exhibition" },
          { role: "Bullet 4", ar: "هَلْ تَسْتَطِيعُ اسْتِخْدَامَ صُوَرِ الْمَعْرِضِ عَلَى الْفِيسْبُوك.", en: "Whether you can use photos of the exhibition on Facebook." },
          { role: "Length", ar: "اُكْتُبْ مَا بَيْنَ 40 – 50 كَلِمَةً بِاللُّغَةِ الْعَرَبِيَّةِ.", en: "Write between 40–50 words in Arabic." }
        ],
        registerGuide: "Write a polite <strong>formal enquiry letter</strong> to the Exhibition Manager (<strong>السَّيِّدُ مُدِيرُ الْمَعْرِضِ</strong> — pre-printed). Remember: you are <em>asking questions</em> (مَتَى سَيَبْدَأُ...؟ / هَلْ يُمْكِنُنِي...؟ / مَنِ الْفَنَّانُونَ الَّذِينَ سَيُشَارِكُونَ...؟) — switch the prompt pronouns from 'you' (يُمْكِنُكَ / تَسْتَطِيعُ) to 'I' (يُمْكِنُنِي / أَسْتَطِيعُ)!",
        bullets: [
          { heading: "Bullet 1 · Start Date & Time", tense: "Future Question", arPrompt: "مَوْعِدُ بَدْءِ الْمَعْرِضِ", enGuide: "Ask politely when the art exhibition will start.", ideas: "Could you please tell me when the exhibition will start next month? (مَتَى سَيَبْدَأُ الْمَعْرِضُ؟)" },
          { heading: "Bullet 2 · Participating Yourself", tense: "Present Question", arPrompt: "هَلْ يُمْكِنُكَ الْمُشَارَكَةُ فِيهِ", enGuide: "Ask if you can participate and show one of your paintings.", ideas: "Can I participate in it with one of my paintings? (هَلْ يُمْكِنُنِي الْمُشَارَكَةُ فِيهِ بِإِحْدَى لَوْحَاتِي؟)" },
          { heading: "Bullet 3 · Participating Artists", tense: "Future Question", arPrompt: "الْفَنَّانُونَ الَّذِينَ سَوْفَ يُشَارِكُونَ فِي الْمَعْرِضِ", enGuide: "Ask who the participating artists will be.", ideas: "Also, who are the artists who will take part in the exhibition? (مَنِ الْفَنَّانُونَ الَّذِينَ سَيُشَارِكُونَ؟)" },
          { heading: "Bullet 4 · Sharing Photos on Facebook", tense: "Present Question", arPrompt: "هَلْ تَسْتَطِيعُ اسْتِخْدَامَ صُوَرِ الْمَعْرِضِ عَلَى الْفِيسْبُوك", enGuide: "Ask permission to post photos of the exhibition on Facebook.", ideas: "Finally, can I share photos of the exhibition on my Facebook page?" }
        ],
        vocab: [
          { ar: "أَوَدُّ أَنْ أَسْتَفْسِرَ عَنْ", en: "I would like to enquire about" },
          { ar: "مَعْرِضُ الْفُنُونِ", en: "the art exhibition" },
          { ar: "مَتَى سَيَبْدَأُ الْمَعْرِضُ؟", en: "when will the exhibition start?" },
          { ar: "هَلْ يُمْكِنُنِي الْمُشَارَكَةُ؟", en: "can I participate?" },
          { ar: "إِحْدَى لَوْحَاتِي", en: "one of my paintings" },
          { ar: "مَنِ الْفَنَّانُونَ الَّذِينَ سَيُشَارِكُونَ؟", en: "who are the artists who will participate?" },
          { ar: "هَلْ أَسْتَطِيعُ نَشْرَ صُوَرِ الْمَعْرِضِ؟", en: "can I post photos of the exhibition?" },
          { ar: "صَفْحَتِي عَلَى الْفِيسْبُوك", en: "my Facebook page" },
          { ar: "أَنْتَظِرُ رَدَّكُمُ الْكَرِيمَ", en: "I await your kind reply" }
        ],
        grammar: [
          { title: "Formal Enquiry Opener (أَوَدُّ أَنْ أَسْتَفْسِرَ عَنْ)", band: "Band 7–8 C&C", note: "Polished formal Arabic for asking for information.", ar: "أَنَا أُحِبُّ الْفَنَّ كَثِيراً، وَأَوَدُّ أَنْ أَسْتَفْسِرَ عَنْ بَعْضِ الْمَعْلُومَاتِ حَوْلَ الْمَعْرِضِ.", en: "I love art very much, and I would like to enquire about some information regarding the exhibition." },
          { title: "Future Question (مَتَى سَيَبْدَأُ ...؟)", band: "Band 7–8 LK&A", note: "Use مَتَى (when) + future سَيَبْدَأُ for Bullet 1.", ar: "مِنْ فَضْلِكَ، مَتَى سَيَبْدَأُ الْمَعْرِضُ فِي قَاعَةِ الْمَدِينَةِ الشَّهْرَ الْقَادِمَ؟", en: "Please, when will the exhibition start at the Town Hall next month?" },
          { title: "Pronoun Flip in Questions (يُمْكِنُنِي / أَسْتَطِيعُ)", band: "Band 7–8 LK&A", note: "Don't copy يُمْكِنُكَ from the prompt — switch it to 1st person يُمْكِنُنِي (can I).", ar: "هَلْ يُمْكِنُنِي الْمُشَارَكَةُ فِي الْمَعْرِضِ بِإِحْدَى لَوْحَاتِي الْجَدِيدَةِ؟", en: "Can I participate in the exhibition with one of my new paintings?" },
          { title: "Plural Relative Pronoun (الْفَنَّانُونَ الَّذِينَ سَيُشَارِكُونَ)", band: "Band 7–8 LK&A", note: "Match masculine plural الَّذِينَ with future plural verb سَيُشَارِكُونَ.", ar: "كَمَا أَرْغَبُ فِي مَعْرِفَةِ الْفَنَّانِينَ الَّذِينَ سَيُشَارِكُونَ فِي الْمَعْرِضِ.", en: "I would also like to know the artists who will participate in the exhibition." }
        ],
        upgrade: {
          midLabel: "Band 3–4 C&C",
          midAr: "مَتَى الْمَعْرِضُ؟ هَلْ أُشَارِكُ؟ مَنِ الْفَنَّانُونَ؟ هَلْ أَضَعُ صُوَراً عَلَى الْفِيسْبُوك؟",
          midEn: "When is the exhibition? Do I participate? Who are the artists? Do I put photos on Facebook?",
          midWhy: "Abrupt, unlinked questions with no formal politeness and no future tense verbs.",
          topLabel: "Band 7–8 C&C",
          topAr: "أَوَدُّ أَنْ أَسْتَفْسِرَ عَنْ مَعْرِضِ الْفُنُونِ الْقَادِمِ. مِنْ فَضْلِكَ، مَتَى سَيَبْدَأُ الْمَعْرِضُ؟ وَهَلْ يُمْكِنُنِي الْمُشَارَكَةُ فِيهِ بِإِحْدَى لَوْحَاتِي؟ كَمَا أَرْغَبُ فِي مَعْرِفَةِ الْفَنَّانِينَ الَّذِينَ سَيُشَارِكُونَ.",
          topEn: "I would like to enquire about the upcoming art exhibition. Please, when will the exhibition start? And can I participate in it with one of my paintings? I would also like to know the artists who will participate.",
          topWhy: "Polite formal framing, smooth linking, accurate pronoun flip, and clear future tense."
        }
      },
      model: {
        wordCount: 47,
        paragraphs: [
          { ar: "أَنَا أُحِبُّ الْفَنَّ كَثِيراً، وَأَوَدُّ أَنْ أَسْتَفْسِرَ عَنْ بَعْضِ الْمَعْلُومَاتِ حَوْلَ مَعْرِضِ الْفُنُونِ الْقَادِمِ.", en: "I love art very much, and I would like to enquire about some information regarding the upcoming art exhibition.", tags: ["Formal Register"] },
          { ar: "مِنْ فَضْلِكَ، مَتَى سَيَبْدَأُ الْمَعْرِضُ فِي قَاعَةِ الْمَدِينَةِ؟ وَهَلْ يُمْكِنُنِي الْمُشَارَكَةُ فِيهِ بِإِحْدَى لَوْحَاتِي؟", en: "Please, when will the exhibition start at the Town Hall? And can I participate in it with one of my paintings?", tags: ["Bullet 1 & 2", "Future + Pronoun Flip"] },
          { ar: "كَمَا أَرْغَبُ فِي مَعْرِفَةِ الْفَنَّانِينَ الَّذِينَ سَيُشَارِكُونَ فِي الْمَعْرِضِ.", en: "I would also like to know the artists who will participate in the exhibition.", tags: ["Bullet 3", "Future Plural"] },
          { ar: "أَخِيراً، هَلْ أَسْتَطِيعُ نَشْرَ صُوَرِ الْمَعْرِضِ عَلَى صَفْحَتِي فِي الْفِيسْبُوك؟", en: "Finally, can I post photos of the exhibition on my Facebook page?", tags: ["Bullet 4"] }
        ],
        enTranslation: "I love art very much, and I would like to enquire about some information regarding the upcoming art exhibition. Please, when will the exhibition start at the Town Hall? And can I participate in it with one of my paintings? I would also like to know the artists who will participate in the exhibition. Finally, can I post photos of the exhibition on my Facebook page?",
        bandNote: "Hits 7–8 C&C & 7–8 LK&A: polite formal enquiry register, all 4 questions clearly asked with accurate 1st-person pronoun flip and future verbs, 47 Arabic words."
      },
      markScheme: {
        summary: "16 marks total: Communication & Content (8 marks) + Linguistic Knowledge & Accuracy (8 marks). Formal register required; approx. 40–50 words.",
        grids: [F23_Q2_CC_GRID, F23_Q2_LKA_GRID]
      },
      tip: "<strong>Examiner Tip (Q2b):</strong> Watch out for the pronoun trap! The prompt says <strong>هَلْ يُمْكِنُكَ</strong> and <strong>هَلْ تَسْتَطِيعُ</strong> ('can you'), so in your letter you must switch them to <strong>هَلْ يُمْكِنُنِي</strong> and <strong>هَلْ أَسْتَطِيعُ</strong> ('can I')!"
    },

    /* ========================================================================
       QUESTION 3(a) — Informal Reply: Eid invitation (20m · 80–90w)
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
      topicName: "Identity & Culture · Eid Invitation",
      type: "Informal Email Reply · 80–90 words",
      choiceNote: "Choose either Question 3(a) or Question 3(b). Both options are included below for full revision.",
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
        grids: [F23_Q3_CC_GRID, F23_Q3_LKA_GRID]
      },
      tip: "<strong>Examiner Tip (Q3a):</strong> Don't forget the stem instruction to <em>invite Ahmed</em> (أَدْعُوكَ لِزِيَارَتِي) — and make sure Bullet 2 uses clear past tense (اشْتَرَيْتُ / سَاعَدْتُ) while Bullet 4 uses future tense (سَنُصَلِّي / سَنَخْرُجُ)."
    },

    /* ========================================================================
       QUESTION 3(b) — Informal Facebook Post: Balanced diet (20m · 80–90w)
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
      topicName: "Identity & Culture · Balanced Diet",
      type: "Informal Facebook Post · 80–90 words",
      choiceNote: "Alternative to Question 3(a). In the exam, answer only 3(a) OR 3(b).",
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
        grids: [F23_Q3_CC_GRID, F23_Q3_LKA_GRID]
      },
      tip: "<strong>Examiner Tip (Q3b):</strong> Ending a Facebook post with a friendly question like <strong>مَا رَأْيُكُمْ؟</strong> (What do you think?) reinforces the informal social-media register for Band 10–12!"
    },

    /* ========================================================================
       QUESTION 4 — Translation: Trains (12 marks · 5 sentences)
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
      topicCode: "T2",
      topicName: "Travel & Transport · Trains",
      type: "5-Sentence Translation · 12 marks",
      isTranslation: true,
      timeHint: "Approx. 10 minutes",
      englishTitle: "Trains",
      arInstruction: "تَرْجِمِ الْجُمَلَ التَّالِيَةَ إِلَى اللُّغَةِ الْعَرَبِيَّةِ:",
      enSentences: [
        { letter: "a", en: "I love travelling by train.", marks: 2 },
        { letter: "b", en: "Train journeys are enjoyable.", marks: 2 },
        { letter: "c", en: "I reach my aunt’s house in four hours by train.", marks: 2 },
        { letter: "d", en: "My aunt was waiting for me at the station.", marks: 3 },
        { letter: "e", en: "We travelled to her house by car which was in the station carpark.", marks: 3 }
      ],
      workspaceChecklist: [
        "(a) I love travelling by train. (2m)",
        "(b) Train journeys are enjoyable. (2m)",
        "(c) I reach my aunt’s house in four hours by train. (2m)",
        "(d) My aunt was waiting for me at the station. (3m)",
        "(e) We travelled to her house by car which was in the station carpark. (3m)"
      ],
      plan: {
        targetBand: "Full 12 / 12 marks (2/2 on a–c, 3/3 on d–e)",
        questionTranslation: [
          { role: "Task", ar: "تَرْجِمِ الْجُمَلَ التَّالِيَةَ إِلَى اللُّغَةِ الْعَرَبِيَّةِ:", en: "Translate the following sentences into Arabic:" },
          { role: "Part (a)", ar: "أُحِبُّ السَّفَرَ بِالْقِطَارِ.", en: "I love travelling by train. (2 marks)" },
          { role: "Part (b)", ar: "رِحْلَاتُ الْقِطَارِ مُمْتِعَةٌ.", en: "Train journeys are enjoyable. (2 marks)" },
          { role: "Part (c)", ar: "أَصِلُ إِلَى مَنْزِلِ عَمَّتِي خِلَالَ أَرْبَعِ سَاعَاتٍ بِالْقِطَارِ.", en: "I reach my aunt’s house in four hours by train. (2 marks)" },
          { role: "Part (d)", ar: "كَانَتْ عَمَّتِي تَنْتَظِرُنِي فِي مَحَطَّةِ الْقِطَارِ.", en: "My aunt was waiting for me at the station. (3 marks)" },
          { role: "Part (e)", ar: "سَافَرْنَا إِلَى بَيْتِهَا بِالسَّيَّارَةِ الَّتِي كَانَتْ مَوْجُودَةً فِي مَوْقِفِ سَيَّارَاتِ الْمَحَطَّةِ.", en: "We travelled to her house by car which was in the station carpark. (3 marks)" }
        ],
        registerGuide: "Watch key grammar structures: <strong>بِالْقِطَارِ / بِالسَّيَّارَةِ</strong> (by train / by car); <strong>أَرْبَعِ سَاعَاتٍ</strong> (four hours — masculine number before feminine plural); past continuous <strong>كَانَتْ تَنْتَظِرُنِي</strong> (she was waiting for me); and feminine relative <strong>الَّتِي كَانَتْ</strong> referring back to السَّيَّارَةِ.",
        bullets: [
          { heading: "(a) & (b) · Train Travel", tense: "Present (2m + 2m)", arPrompt: "أُحِبُّ السَّفَرَ بِالْقِطَارِ. / رِحْلَاتُ الْقِطَارِ مُمْتِعَةٌ.", enGuide: "Use verbal noun السَّفَرَ (travelling) and feminine singular مُمْتِعَةٌ for non-human plural رِحْلَاتُ.", ideas: "Official MS also accepts السَّفَرُ بِالْقِطَارِ مُمْتِعٌ for (b)." },
          { heading: "(c) · Reaching Aunt's House", tense: "Present (2m)", arPrompt: "أَصِلُ إِلَى مَنْزِلِ عَمَّتِي خِلَالَ أَرْبَعِ سَاعَاتٍ بِالْقِطَارِ.", enGuide: "أَصِلُ إِلَى (I reach) + Idafa مَنْزِلِ عَمَّتِي / خَالَتِي + خِلَالَ أَرْبَعِ سَاعَاتٍ.", ideas: "Aunt = عَمَّتِي (paternal) or خَالَتِي (maternal) — both accepted." },
          { heading: "(d) · Past Continuous (Was Waiting)", tense: "Past Cont. (3m)", arPrompt: "كَانَتْ عَمَّتِي تَنْتَظِرُنِي فِي مَحَطَّةِ الْقِطَارِ.", enGuide: "Past continuous = كَانَتْ + present feminine verb تَنْتَظِرُنِي (waiting for me).", ideas: "At the station = فِي الْمَحَطَّةِ / فِي مَحَطَّةِ الْقِطَارِ." },
          { heading: "(e) · Car in Station Carpark", tense: "Past + Relative (3m)", arPrompt: "سَافَرْنَا إِلَى بَيْتِهَا بِالسَّيَّارَةِ الَّتِي كَانَتْ مَوْجُودَةً فِي مَوْقِفِ سَيَّارَاتِ الْمَحَطَّةِ.", enGuide: "1st-person plural past سَافَرْنَا / ذَهَبْنَا + feminine relative الَّتِي كَانَتْ for السَّيَّارَةِ.", ideas: "Station carpark = مَوْقِفِ سَيَّارَاتِ الْمَحَطَّةِ." }
        ],
        vocab: [
          { ar: "السَّفَرُ بِالْقِطَارِ", en: "travelling by train" },
          { ar: "رِحْلَاتُ الْقِطَارِ مُمْتِعَةٌ", en: "train journeys are enjoyable" },
          { ar: "أَصِلُ إِلَى", en: "I reach" },
          { ar: "مَنْزِلُ عَمَّتِي / خَالَتِي", en: "my aunt's house" },
          { ar: "خِلَالَ أَرْبَعِ سَاعَاتٍ", en: "in four hours" },
          { ar: "كَانَتْ تَنْتَظِرُنِي", en: "she was waiting for me" },
          { ar: "مَحَطَّةُ الْقِطَارِ", en: "the train station" },
          { ar: "سَافَرْنَا بِالسَّيَّارَةِ", en: "we travelled by car" },
          { ar: "الَّتِي كَانَتْ مَوْجُودَةً", en: "which (f.) was located" },
          { ar: "مَوْقِفُ سَيَّارَاتِ الْمَحَطَّةِ", en: "the station carpark" }
        ],
        grammar: [
          { title: "Past Continuous (كَانَتْ تَنْتَظِرُنِي — she was waiting for me)", band: "3 / 3 Marks", note: "Combine past feminine كَانَتْ + present feminine تَنْتَظِرُ + object suffix ـنِي (me).", ar: "كَانَتْ عَمَّتِي تَنْتَظِرُنِي فِي مَحَطَّةِ الْقِطَارِ.", en: "My aunt was waiting for me at the train station." },
          { title: "Feminine Relative Pronoun (بِالسَّيَّارَةِ الَّتِي كَانَتْ)", band: "3 / 3 Marks", note: "سَيَّارَة (car) is feminine, so 'which was' MUST be feminine: الَّتِي كَانَتْ.", ar: "سَافَرْنَا بِالسَّيَّارَةِ الَّتِي كَانَتْ فِي مَوْقِفِ سَيَّارَاتِ الْمَحَطَّةِ.", en: "We travelled by car which was in the station carpark." },
          { title: "Number Reverse Gender (أَرْبَعِ سَاعَاتٍ)", band: "2 / 2 Marks", note: "سَاعَة (hour) is feminine, so number 4 drops the ة: أَرْبَعِ سَاعَاتٍ.", ar: "أَصِلُ إِلَى بَيْتِ عَمَّتِي خِلَالَ أَرْبَعِ سَاعَاتٍ بِالْقِطَارِ.", en: "I reach my aunt's house in four hours by train." },
          { title: "Non-Human Plural Agreement (رِحْلَاتُ الْقِطَارِ مُمْتِعَةٌ)", band: "2 / 2 Marks", note: "رِحْلَات (journeys) is a non-human plural, so its predicate adjective is feminine singular مُمْتِعَةٌ.", ar: "رِحْلَاتُ الْقِطَارِ مُمْتِعَةٌ وَمُرِيحَةٌ جِدّاً.", en: "Train journeys are very enjoyable and comfortable." }
        ],
        upgrade: {
          midLabel: "Partial Credit (1–2m)",
          midAr: "عَمَّتِي كَانَ يَنْتَظِرُ فِي مَحَطَّةٍ. سَافَرْتُ بِسَيَّارَةٍ الَّذِي فِي مَوْقِفٍ.",
          midEn: "My aunt was (m.) waiting (m.) in a station. I travelled by a car which (m.) in a carpark.",
          midWhy: "Masculine verb كَانَ يَنْتَظِرُ for aunt, missing ـنِي (me), singular سَافَرْتُ instead of plural سَافَرْنَا, and masculine الَّذِي for feminine car.",
          topLabel: "Full Marks (3/3)",
          topAr: "كَانَتْ عَمَّتِي تَنْتَظِرُنِي فِي مَحَطَّةِ الْقِطَارِ. سَافَرْنَا إِلَى بَيْتِهَا بِالسَّيَّارَةِ الَّتِي كَانَتْ مَوْجُودَةً فِي مَوْقِفِ سَيَّارَاتِ الْمَحَطَّةِ.",
          topEn: "My aunt was waiting for me at the train station. We travelled to her house by the car which was in the station carpark.",
          topWhy: "Accurate feminine past continuous كَانَتْ تَنْتَظِرُنِي, plural past سَافَرْنَا, and feminine relative الَّتِي كَانَتْ."
        }
      },
      model: {
        wordCount: 36,
        paragraphs: [
          { ar: "(أ) أُحِبُّ السَّفَرَ بِالْقِطَارِ.", en: "(a) I love travelling by train.", tags: ["2 / 2 marks"] },
          { ar: "(ب) رِحْلَاتُ الْقِطَارِ مُمْتِعَةٌ.", en: "(b) Train journeys are enjoyable.", tags: ["2 / 2 marks"] },
          { ar: "(ج) أَصِلُ إِلَى مَنْزِلِ عَمَّتِي خِلَالَ أَرْبَعِ سَاعَاتٍ بِالْقِطَارِ.", en: "(c) I reach my aunt’s house in four hours by train.", tags: ["2 / 2 marks"] },
          { ar: "(د) كَانَتْ عَمَّتِي تَنْتَظِرُنِي فِي مَحَطَّةِ الْقِطَارِ.", en: "(d) My aunt was waiting for me at the station.", tags: ["3 / 3 marks"] },
          { ar: "(هـ) سَافَرْنَا إِلَى بَيْتِهَا بِالسَّيَّارَةِ الَّتِي كَانَتْ مَوْجُودَةً فِي مَوْقِفِ سَيَّارَاتِ الْمَحَطَّةِ.", en: "(e) We travelled to her house by car which was in the station carpark.", tags: ["3 / 3 marks"] }
        ],
        enTranslation: "(a) I love travelling by train. (b) Train journeys are enjoyable. (c) I reach my aunt’s house in four hours by train. (d) My aunt was waiting for me at the station. (e) We travelled to her house by car which was in the station carpark.",
        bandNote: "Based directly on the official Pearson Edexcel Summer 2023 1AA0/4F Mark Scheme example responses (page 16), fully vocalised."
      },
      markScheme: {
        summary: "12 marks total: 2 marks each for sentences (a), (b), (c) and 3 marks each for sentences (d), (e).",
        grids: [F23_Q4_2M_GRID, F23_Q4_3M_GRID],
        officialExamples: [
          { part: "4(a)", ar: "أُحِبُّ السَّفَرَ/التَّنَقُّلَ بِالْقِطَارِ" },
          { part: "4(b)", ar: "السَّفَرُ بِالْقِطَارِ مُمْتِعٌ" },
          { part: "4(c)", ar: "يُمْكِنُنِي الْوُصُولُ إِلَى مَنْزِلِ عَمَّتِي/خَالَتِي خِلَالَ أَرْبَعِ سَاعَاتٍ بِالْقِطَارِ" },
          { part: "4(d)", ar: "عَمَّتِي/خَالَتِي كَانَتْ تَنْتَظِرُنِي فِي مَحَطَّةِ الْقِطَارِ (الْمَحَطَّةِ)" },
          { part: "4(e)", ar: "ذَهَبْنَا/سَافَرْنَا إِلَى بَيْتِهَا بِالسَّيَّارَةِ الَّتِي كَانَتْ مَوْجُودَةً فِي مَوْقِفِ سَيَّارَاتِ الْمَحَطَّةِ" }
        ]
      },
      tip: "<strong>Examiner Tip (Q4):</strong> Notice how both <strong>عَمَّتِي</strong> (paternal aunt) and <strong>خَالَتِي</strong> (maternal aunt) are accepted — and remember that in (d) 'was waiting for me' needs past continuous <strong>كَانَتْ تَنْتَظِرُنِي</strong>!"
    }
  ]
};
