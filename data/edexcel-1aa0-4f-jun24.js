/* ============================================================================
   Pearson Edexcel GCSE (9–1) Arabic — 1AA0/4F (Foundation Tier) — Summer 2024
   Full Paper Replication, Guided Band Planning, Vocab/Grammar, Models & MS
   ============================================================================ */

const F24_Q1_CC_GRID = {
  title: "Question 1: Communication and Content Mark Grid — Foundation Tier (6 marks)",
  bands: [
    { mark: "0", descHTML: "No rewardable material." },
    { mark: "1–2", descHTML: "<ul><li>Some relevant, basic information without development.</li><li>Uses language to inform, give short descriptions and express opinions with limited success; frequent repetition.</li></ul>" },
    { mark: "3–4", descHTML: "<ul><li>Mostly relevant information, minimal extra detail.</li><li>Uses language to give short descriptions, simple information and opinions with variable success; some repetition.</li></ul>" },
    { mark: "5–6", descHTML: "<ul><li><strong>Relevant information with occasional extra detail.</strong></li><li><strong>Uses language to give short descriptions, simple information and opinions with some success; little repetition.</strong></li></ul>" }
  ]
};

const F24_Q1_LKA_GRID = {
  title: "Question 1: Linguistic Knowledge and Accuracy Mark Grid — Foundation Tier (6 marks)",
  bands: [
    { mark: "0", descHTML: "No rewardable material." },
    { mark: "1–2", descHTML: "<ul><li>Produces simple, short sentences in isolation; limited accuracy referring to present events; frequent errors prevent meaning.</li></ul>" },
    { mark: "3–4", descHTML: "<ul><li>Produces simple, short sentences with little linking; inconsistently accurate present tense; errors often hinder clarity.</li></ul>" },
    { mark: "5–6", descHTML: "<ul><li><strong>Produces simple sentences with some linking.</strong></li><li><strong>Accurate application of straightforward grammatical structures, refers successfully to present events;</strong> occasionally errors hinder clarity.</li></ul>" }
  ]
};

const F24_Q2_CC_GRID = {
  title: "Question 2: Communication and Content Mark Grid — Foundation Tier (8 marks)",
  bands: [
    { mark: "0", descHTML: "No rewardable material." },
    { mark: "1–2", descHTML: "<ul><li>Limited information given (single words/phrases); heavy reliance on stimulus language; register rarely evident.</li></ul>" },
    { mark: "3–4", descHTML: "<ul><li>Some brief information, basic points without development; frequent repetition; occasional appropriate register.</li></ul>" },
    { mark: "5–6", descHTML: "<ul><li>Some relevant information appropriate to task; mostly independently selected vocabulary; mostly sustained formal register.</li></ul>" },
    { mark: "7–8", descHTML: "<ul><li><strong>Relevant information given appropriate to the task, basic points made with some development.</strong></li><li><strong>Uses independently selected, common, familiar vocabulary with little repetition; goes beyond the stimulus material.</strong></li><li><strong>Appropriate use of formal register and style sustained.</strong></li></ul>" }
  ]
};

const F24_Q2_LKA_GRID = {
  title: "Question 2: Linguistic Knowledge and Accuracy Mark Grid — Foundation Tier (8 marks)",
  bands: [
    { mark: "0", descHTML: "No rewardable material." },
    { mark: "1–2", descHTML: "<ul><li>Repetitive minimal structures; limited accuracy in present and future; regular errors prevent meaning.</li></ul>" },
    { mark: "3–4", descHTML: "<ul><li>Restricted range of structures; simple unlinked sentences; occasional accuracy in present and future.</li></ul>" },
    { mark: "5–6", descHTML: "<ul><li>Straightforward structures with minimal linking; some accurate present and future references.</li></ul>" },
    { mark: "7–8", descHTML: "<ul><li><strong>Uses straightforward grammatical structures, occasional repetition; predominantly simple sentences occasionally linked.</strong></li><li><strong>Mostly accurate structures, mostly successful references to present and future events;</strong> occasionally errors hinder clarity.</li></ul>" }
  ]
};

const F24_Q3_CC_GRID = {
  title: "Question 3: Communication and Content Mark Grid — Foundation Tier (12 marks)",
  bands: [
    { mark: "0", descHTML: "No rewardable material." },
    { mark: "1–3", descHTML: "<ul><li>Communicates brief information with little development; straightforward opinions with limited justification; variable register.</li></ul>" },
    { mark: "4–6", descHTML: "<ul><li>Communicates relevant information with occasional development; attempts to interest and give convincing opinions; register evident with inconsistencies.</li></ul>" },
    { mark: "7–9", descHTML: "<ul><li>Communicates relevant information with development of some key points; some creative language and occasional uncommon language; register mostly consistent.</li></ul>" },
    { mark: "10–12", descHTML: "<ul><li><strong>Communicates information relevant to the task with expansion of key points and ideas</strong> (all 4 bullets covered).</li><li><strong>Effective adaptation of language</strong> to narrate, inform, interest and give convincing personal opinions; variety of vocabulary.</li><li><strong>Appropriate use of informal register and style throughout</strong> with minimal inconsistency.</li></ul>" }
  ]
};

const F24_Q3_LKA_GRID = {
  title: "Question 3: Linguistic Knowledge and Accuracy Mark Grid — Foundation Tier (8 marks)",
  bands: [
    { mark: "0", descHTML: "No rewardable material." },
    { mark: "1–2", descHTML: "<ul><li>Straightforward structures, limited linking; variable success in past, present and future; errors often prevent meaning.</li></ul>" },
    { mark: "3–4", descHTML: "<ul><li>Mostly straightforward structures; occasionally extended sentences; some successful past, present and future references.</li></ul>" },
    { mark: "5–6", descHTML: "<ul><li>Different straightforward structures; some extended sentences; frequently accurate past, present and future references.</li></ul>" },
    { mark: "7–8", descHTML: "<ul><li><strong>Some variation of grammatical structures, occasional complex structure; frequently extended, well-linked sentences.</strong></li><li><strong>Generally accurate language, including successful references to past, present and future events.</strong></li></ul>" }
  ]
};

const F24_Q4_2M_GRID = {
  title: "Question 4: Mark Grid for Sentences (a), (b) and (c) — 2 marks each (6 marks total)",
  bands: [
    { mark: "0", descHTML: "No rewardable material." },
    { mark: "1", descHTML: "Meaning partially communicated with errors that hinder clarity or prevent meaning being conveyed." },
    { mark: "2", descHTML: "<strong>Meaning fully communicated with occasional errors that do not hinder clarity.</strong>" }
  ]
};

const F24_Q4_3M_GRID = {
  title: "Question 4: Mark Grid for Sentences (d) and (e) — 3 marks each (6 marks total)",
  bands: [
    { mark: "0", descHTML: "No rewardable material." },
    { mark: "1", descHTML: "Some words are communicated but the overall meaning of the sentence is not communicated." },
    { mark: "2", descHTML: "<ul><li>The meaning of the sentence is partially communicated.</li><li>Linguistic structures and vocabulary are mostly accurate with some errors that hinder clarity or prevent meaning.</li></ul>" },
    { mark: "3", descHTML: "<ul><li><strong>The meaning of the sentence is fully communicated.</strong></li><li><strong>Linguistic structures and vocabulary are accurate with only occasional errors that do not hinder clarity.</strong></li></ul>" }
  ]
};

window.PAPER_DATA = {
  id: "edexcel-1aa0-4f-jun24",
  board: "Pearson Edexcel",
  title: "GCSE Arabic — Paper 4: Writing in Arabic (Foundation Tier)",
  code: "1AA0/4F",
  series: "Summer 2024",
  examDate: "Thursday 23 May 2024 · Afternoon · Time allowed: 1 hour 20 minutes · No dictionary",
  refCode: "P75327A / 1AA0_4F_2406_MS",
  totalMarks: 60,

  aoBreakdown: [
    { id: "Q1", label: "Q1 · Photo Description (20–30w)", sub: "C&C 6m + LK&A 6m · Compulsory", marks: 12, pct: 20 },
    { id: "Q2", label: "Q2 · Formal Letter (40–50w)", sub: "C&C 8m + LK&A 8m · Choose 2(a) or 2(b)", marks: 16, pct: 27 },
    { id: "Q3", label: "Q3 · Informal Writing (80–90w)", sub: "C&C 12m + LK&A 8m · Choose 3(a) or 3(b)", marks: 20, pct: 33 },
    { id: "Q4", label: "Q4 · 5 Sentences Translation", sub: "3×2m + 2×3m · Approx. 10 mins", marks: 12, pct: 20 }
  ],

  topicBreakdown: [
    { code: "T1/T2", name: "Culture & Work (Jordan Exhibition Photo)", questions: "Q1 (Compulsory)", marks: 12, pct: 20 },
    { code: "T3", name: "School & Trips (Cairo Factory / Football Match)", questions: "Q2(a) or Q2(b)", marks: 16, pct: 27 },
    { code: "T1", name: "Identity & Culture (Phone Advert / Qatar Party)", questions: "Q3(a) or Q3(b)", marks: 20, pct: 33 },
    { code: "T3/T4", name: "Study & Work (Translation)", questions: "Q4 (Compulsory)", marks: 12, pct: 20 }
  ],

  questions: [
    /* ========================================================================
       QUESTION 1 — Photo Description: An exhibition in Jordan (12 marks · 20–30w)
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
      topicCode: "T1/T2",
      topicName: "Culture & Work · Jordan Exhibition Photo",
      type: "Photo Description · 20–30 words",
      englishTitle: "An exhibition in Jordan",
      photoSrc: "assets/1aa0-4f-jun24-q1.png",
      photoAlt: "Smiling young woman standing among traditional Jordanian clothes, fabrics, and the Jordanian flag at an exhibition stall",
      wordMin: 20,
      wordMax: 30,
      arScenario: "أَنْتَ تُسَاعِدُ فِي بَيْعِ الْمَلَابِسِ فِي مَعْرِضٍ فِي الْأُرْدُنِّ، وَتُرْسِلُ هَذِهِ الصُّورَةَ لِأَصْدِقَائِكَ عَبْرَ شَبَكَاتِ التَّوَاصُلِ الِاجْتِمَاعِيِّ.",
      arTask: "صِفِ الصُّورَةَ وَأَعْطِ رَأْيَكَ فِي هَذَا الْعَمَلِ.",
      arWordInstruction: "اُكْتُبْ مَا بَيْنَ 20 – 30 كَلِمَةً بِاللُّغَةِ الْعَرَبِيَّةِ.",
      workspaceChecklist: [
        "Describe the person in the photo (smiling young woman)",
        "Describe the items/background (traditional clothes, Jordanian flag)",
        "Give your opinion on this work (helping sell clothes)",
        "Link sentences (وَ / لِأَنَّ) · 20–30 words"
      ],
      plan: {
        targetBand: "Band 5–6 (C&C) + Band 5–6 (LK&A)",
        questionTranslation: [
          { role: "Scenario", ar: "أَنْتَ تُسَاعِدُ فِي بَيْعِ الْمَلَابِسِ فِي مَعْرِضٍ فِي الْأُرْدُنِّ، وَتُرْسِلُ هَذِهِ الصُّورَةَ لِأَصْدِقَائِكَ عَبْرَ شَبَكَاتِ التَّوَاصُلِ الِاجْتِمَاعِيِّ.", en: "You are helping to sell clothes at an exhibition in Jordan, and you are sending this photo to your friends on social media." },
          { role: "Task", ar: "صِفِ الصُّورَةَ وَأَعْطِ رَأْيَكَ فِي هَذَا الْعَمَلِ.", en: "Describe the photo and give your opinion on this work." },
          { role: "Length", ar: "اُكْتُبْ مَا بَيْنَ 20 – 30 كَلِمَةً بِاللُّغَةِ الْعَرَبِيَّةِ.", en: "Write between 20–30 words in Arabic." }
        ],
        registerGuide: "Write <strong>3 clear, linked present-tense sentences</strong> (20–30 words). Be sure to cover <strong>both</strong> parts: describe what you see in the photo AND give your opinion on helping to sell clothes at the exhibition.",
        bullets: [
          {
            heading: "Part 1 · Person & Stall",
            tense: "Present Tense",
            arPrompt: "فِي هَذِهِ الصُّورَةِ أَرَى فَتَاةً تَبْتَسِمُ وَتَقِفُ بَيْنَ مَلَابِسَ تَقْلِيدِيَّةٍ.",
            enGuide: "Describe the smiling girl and the display of clothes.",
            ideas: "A happy/smiling young woman standing in a clothes exhibition in Jordan."
          },
          {
            heading: "Part 2 · Extra Details",
            tense: "Present Tense",
            arPrompt: "هُنَاكَ مَلَابِسُ جَمِيلَةٌ وَعَلَمُ الْأُرْدُنِّ عَلَى الْحَائِطِ.",
            enGuide: "Mention specific visible details (traditional fabrics, shirts, Jordanian flag).",
            ideas: "Traditional embroidered clothes, scarves, and the flag of Jordan on the wall behind her."
          },
          {
            heading: "Part 3 · Opinion on the Work",
            tense: "Present + Opinion",
            arPrompt: "فِي رَأْيِي، هَذَا الْعَمَلُ مُمْتِعٌ وَمُفِيدٌ جِدّاً.",
            enGuide: "Give a clear opinion on helping to sell clothes at the exhibition.",
            ideas: "Enjoyable and useful because I meet new people and learn about Jordanian culture."
          }
        ],
        vocab: [
          { ar: "فِي هَذِهِ الصُّورَةِ أَرَى", en: "in this photo I see" },
          { ar: "فَتَاةً سَعِيدَةً تَبْتَسِمُ", en: "a happy smiling girl" },
          { ar: "مَلَابِسُ تَقْلِيدِيَّةٌ جَمِيلَةٌ", en: "beautiful traditional clothes" },
          { ar: "عَلَمُ الْأُرْدُنِّ", en: "the flag of Jordan" },
          { ar: "عَلَى الْحَائِطِ", en: "on the wall" },
          { ar: "فِي رَأْيِي", en: "in my opinion" },
          { ar: "هَذَا الْعَمَلُ مُمْتِعٌ وَمُفِيدٌ", en: "this work is enjoyable and useful" },
          { ar: "أُقَابِلُ نَاساً جُدُداً", en: "I meet new people" },
          { ar: "الثَّقَافَةُ الْأُرْدُنِّيَّةُ", en: "Jordanian culture" }
        ],
        grammar: [
          {
            title: "Present Description + Linking with وَ",
            band: "Band 5–6 LK&A",
            note: "Link two visual details smoothly with وَ (and) instead of short isolated fragments.",
            ar: "فِي الصُّورَةِ أَرَى فَتَاةً تَبْتَسِمُ وَحَوْلَهَا مَلَابِسُ تَقْلِيدِيَّةٌ جَمِيلَةٌ.",
            en: "In the photo I see a smiling girl and around her are beautiful traditional clothes."
          },
          {
            title: "Opinion + Reason with لِأَنَّ",
            band: "Band 5–6 C&C / LK&A",
            note: "Adding a short reason makes your opinion immediately clear and natural.",
            ar: "فِي رَأْيِي، هَذَا الْعَمَلُ مُمْتِعٌ جِدّاً لِأَنَّنِي أُقَابِلُ نَاساً جُدُداً.",
            en: "In my opinion, this work is very enjoyable because I meet new people."
          },
          {
            title: "Feminine Present Verb (تَقِفُ / تَبْتَسِمُ)",
            band: "Band 5–6 LK&A",
            note: "Match feminine singular verbs starting with تَـ to فَتَاة (young woman).",
            ar: "تَقِفُ الْفَتَاةُ فِي الْمَعْرِضِ وَتَبْتَسِمُ بِسَعَادَةٍ أَمَامَ الْكَامِيرَا.",
            en: "The young woman stands in the exhibition and smiles happily in front of the camera."
          },
          {
            title: "Non-Human Plural Agreement (مَلَابِسُ تَقْلِيدِيَّةٌ)",
            band: "Band 5–6 LK&A",
            note: "مَلَابِس (clothes) is a non-human plural, so its adjectives take feminine singular ة.",
            ar: "تُوجَدُ مَلَابِسُ أُرْدُنِيَّةٌ تَقْلِيدِيَّةٌ وَأَلْوَانٌ جَمِيلَةٌ فِي الْمَكَانِ.",
            en: "There are traditional Jordanian clothes and beautiful colours in the place."
          }
        ],
        upgrade: {
          midLabel: "Band 1–2 / 3–4",
          midAr: "هَذِهِ صُورَةُ بِنْتٍ. هُنَاكَ مَلَابِسُ. الْعَمَلُ جَيِّدٌ.",
          midEn: "This is a photo of a girl. There are clothes. The work is good.",
          midWhy: "Unlinked minimal phrases with no extra visual detail.",
          topLabel: "Band 5–6 (Full Marks)",
          topAr: "فِي هَذِهِ الصُّورَةِ أَرَى فَتَاةً تَبْتَسِمُ وَحَوْلَهَا مَلَابِسُ تَقْلِيدِيَّةٌ جَمِيلَةٌ، وَهُنَاكَ عَلَمُ الْأُرْدُنِّ عَلَى الْحَائِطِ. فِي رَأْيِي، هَذَا الْعَمَلُ مُمْتِعٌ لِأَنَّنِي أُقَابِلُ نَاساً جُدُداً.",
          topEn: "In this photo I see a smiling girl surrounded by beautiful traditional clothes, and there is the Jordanian flag on the wall. In my opinion, this work is enjoyable because I meet new people.",
          topWhy: "Specific visual details (smiling girl, traditional clothes, Jordanian flag), linked present tense, clear opinion + reason, 26 words."
        }
      },
      model: {
        wordCount: 24,
        paragraphs: [
          { ar: "فِي هَذِهِ الصُّورَةِ أَرَى فَتَاةً تَبْتَسِمُ وَحَوْلَهَا مَلَابِسُ تَقْلِيدِيَّةٌ جَمِيلَةٌ، وَهُنَاكَ عَلَمُ الْأُرْدُنِّ عَلَى الْحَائِطِ.", en: "In this photo I see a smiling girl and around her are beautiful traditional clothes, and there is the flag of Jordan on the wall.", tags: ["Photo Detail", "Present Tense"] },
          { ar: "فِي رَأْيِي، هَذَا الْعَمَلُ مُمْتِعٌ لِأَنَّنِي أُقَابِلُ نَاساً جُدُداً.", en: "In my opinion, this work is enjoyable because I meet new people.", tags: ["Opinion", "Linked with لِأَنَّ"] }
        ],
        enTranslation: "In this photo I see a smiling girl and around her are beautiful traditional clothes, and there is the flag of Jordan on the wall. In my opinion, this work is enjoyable because I meet new people.",
        bandNote: "Hits 6/6 C&C & 6/6 LK&A: describes the photo with specific extra detail, gives a justified opinion on the work, accurate present tense, 26 Arabic words."
      },
      markScheme: {
        summary: "12 marks total: Communication & Content (6 marks) + Linguistic Knowledge & Accuracy (6 marks). Present tense; approx. 20–30 words.",
        grids: [F24_Q1_CC_GRID, F24_Q1_LKA_GRID]
      },
      tip: "<strong>Examiner Tip (Q1):</strong> Spot the small detail in the background — the <strong>Jordanian flag (عَلَمُ الْأُرْدُنِّ)</strong> on the wall! Including specific visual details like that plus your opinion on the work secures full marks."
    },

    /* ========================================================================
       QUESTION 2(a) — A class visit to a factory in Cairo (16 marks · 40–50w)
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
      topicCode: "T3",
      topicName: "School Trips · Factory in Cairo",
      type: "Formal Letter · 40–50 words",
      choiceNote: "Choose either Question 2(a) or Question 2(b). Both options are included below for full revision.",
      englishTitle: "A class visit to a factory in Cairo",
      wordMin: 40,
      wordMax: 50,
      arScenario: "تَقُومُ مَدْرَسَتُكَ بِرِحْلَةٍ إِلَى مَصْنَعٍ فِي الْقَاهِرَةِ.",
      arTask: "اُكْتُبْ رِسَالَةً رَسْمِيَّةً إِلَى مُدِيرِ الْمَصْنَعِ لِتَنْظِيمِ الرِّحْلَةِ.",
      arBulletIntro: "يَجِبُ أَنْ تَحْتَوِيَ الرِّسَالَةُ عَلَى النِّقَاطِ التَّالِيَةِ:",
      arBullets: [
        "سَاعَةُ الْوُصُولِ وَالْمُغَادَرَةِ",
        "عَدَدُ التَّلَامِيذِ وَالْمُعَلِّمِينَ",
        "أَسْبَابُ اخْتِيَارِ هَذَا الْمَصْنَعِ لِلزِّيَارَةِ",
        "كَيْفَ سَيَسْتَفِيدُ التَّلَامِيذُ مِنَ الرِّحْلَةِ."
      ],
      arWordInstruction: "اُكْتُبْ مَا بَيْنَ 40 – 50 كَلِمَةً بِاللُّغَةِ الْعَرَبِيَّةِ.",
      letterOpening: "السَّيِّدُ مُدِيرُ الْمَصْنَعِ الْمُحْتَرَمُ:",
      letterClosing: "مَعَ الشُّكْرِ الْجَزِيلِ",
      workspaceChecklist: [
        "Formal tone to Factory Manager",
        "B1: Arrival & departure times",
        "B2: Number of students & teachers",
        "B3: Reasons for choosing this factory",
        "B4: How students will benefit (Future)",
        "40–50 words · Present + Future"
      ],
      plan: {
        targetBand: "Band 7–8 (C&C) + Band 7–8 (LK&A)",
        questionTranslation: [
          { role: "Scenario", ar: "تَقُومُ مَدْرَسَتُكَ بِرِحْلَةٍ إِلَى مَصْنَعٍ فِي الْقَاهِرَةِ.", en: "Your school is going on a trip to a factory in Cairo." },
          { role: "Task", ar: "اُكْتُبْ رِسَالَةً رَسْمِيَّةً إِلَى مُدِيرِ الْمَصْنَعِ لِتَنْظِيمِ الرِّحْلَةِ.", en: "Write a formal letter to the factory manager to organise the trip." },
          { role: "Intro", ar: "يَجِبُ أَنْ تَحْتَوِيَ الرِّسَالَةُ عَلَى النِّقَاطِ التَّالِيَةِ:", en: "The letter must include the following points:" },
          { role: "Bullet 1", ar: "سَاعَةُ الْوُصُولِ وَالْمُغَادَرَةِ", en: "Arrival and departure time" },
          { role: "Bullet 2", ar: "عَدَدُ التَّلَامِيذِ وَالْمُعَلِّمِينَ", en: "Number of students and teachers" },
          { role: "Bullet 3", ar: "أَسْبَابُ اخْتِيَارِ هَذَا الْمَصْنَعِ لِلزِّيَارَةِ", en: "Reasons for choosing this factory for the visit" },
          { role: "Bullet 4", ar: "كَيْفَ سَيَسْتَفِيدُ التَّلَامِيذُ مِنَ الرِّحْلَةِ.", en: "How the students will benefit from the trip." },
          { role: "Length", ar: "اُكْتُبْ مَا بَيْنَ 40 – 50 كَلِمَةً بِاللُّغَةِ الْعَرَبِيَّةِ.", en: "Write between 40–50 words in Arabic." },
          { role: "Opening", ar: "السَّيِّدُ مُدِيرُ الْمَصْنَعِ الْمُحْتَرَمُ:", en: "Dear Respected Factory Manager (pre-printed):" },
          { role: "Closing", ar: "مَعَ الشُّكْرِ الْجَزِيلِ", en: "With many thanks (pre-printed)" }
        ],
        registerGuide: "Write a polite <strong>formal letter</strong> to the factory manager in Cairo (pre-printed: <strong>السَّيِّدُ مُدِيرُ الْمَصْنَعِ الْمُحْتَرَمُ:</strong>). Use clear present and future verbs (سَنَصِلُ، سَنُغَادِرُ، سَيَتَعَلَّمُ التَّلَامِيذُ).",
        bullets: [
          {
            heading: "Bullet 1 · Arrival & Departure",
            tense: "Future",
            arPrompt: "سَاعَةُ الْوُصُولِ وَالْمُغَادَرَةِ",
            enGuide: "Give both arrival time and departure time.",
            ideas: "We will arrive at 9:00 am and leave at 2:00 pm."
          },
          {
            heading: "Bullet 2 · Students & Teachers",
            tense: "Future / Present",
            arPrompt: "عَدَدُ التَّلَامِيذِ وَالْمُعَلِّمِينَ",
            enGuide: "Give numbers for both students and teachers.",
            ideas: "30 students (ثَلَاثُونَ تِلْمِيذاً) and 3 teachers (ثَلَاثَةُ مُعَلِّمِينَ)."
          },
          {
            heading: "Bullet 3 · Why This Factory",
            tense: "Present / Past",
            arPrompt: "أَسْبَابُ اخْتِيَارِ هَذَا الْمَصْنَعِ لِلزِّيَارَةِ",
            enGuide: "Give 1–2 clear reasons for choosing this factory.",
            ideas: "Famous in Cairo, modern machines, produces clean/quality products (e.g. chocolate / clothes / cars)."
          },
          {
            heading: "Bullet 4 · How Students Will Benefit",
            tense: "Future",
            arPrompt: "كَيْفَ سَيَسْتَفِيدُ التَّلَامِيذُ مِنَ الرِّحْلَةِ",
            enGuide: "Explain in the future tense what students will learn.",
            ideas: "They will learn how products are made and discover future careers in industry."
          }
        ],
        vocab: [
          { ar: "نَوَدُّ تَنْظِيمَ زِيَارَةٍ", en: "we would like to organise a visit" },
          { ar: "سَنَصِلُ فِي السَّاعَةِ التَّاسِعَةِ", en: "we will arrive at nine o'clock" },
          { ar: "سَنُغَادِرُ فِي السَّاعَةِ الثَّانِيَةِ", en: "we will leave at two o'clock" },
          { ar: "ثَلَاثُونَ تِلْمِيذاً وَثَلَاثَةُ مُعَلِّمِينَ", en: "30 students and 3 teachers" },
          { ar: "مَصْنَعٌ حَدِيثٌ وَمَشْهُورٌ", en: "a modern, famous factory" },
          { ar: "الْآلَاتُ الْحَدِيثَةُ", en: "modern machines" },
          { ar: "سَيَتَعَلَّمُ التَّلَامِيذُ", en: "the students will learn" },
          { ar: "صِنَاعَةُ الْمُنْتَجَاتِ", en: "manufacturing products" },
          { ar: "وَظَائِفُ الْمُسْتَقْبَلِ", en: "future jobs" }
        ],
        grammar: [
          {
            title: "Future Arrival & Departure (سَنَصِلُ ... وَسَنُغَادِرُ)",
            band: "Band 7–8 LK&A",
            note: "Link both times cleanly in one smooth sentence.",
            ar: "سَنَصِلُ فِي السَّاعَةِ التَّاسِعَةِ صَبَاحاً وَسَنُغَادِرُ فِي السَّاعَةِ الثَّانِيَةِ ظُهْراً.",
            en: "We will arrive at 9:00 am and leave at 2:00 pm."
          },
          {
            title: "Future Benefit with سَيَسْتَفِيدُ / سَيَتَعَلَّمُ",
            band: "Band 7–8 LK&A",
            note: "Directly answers Bullet 4 using accurate future tense.",
            ar: "سَيَتَعَلَّمُ التَّلَامِيذُ كَيْفَ تَعْمَلُ الْآلَاتُ وَسَيَسْتَفِيدُونَ فِي دِرَاسَتِهِمْ.",
            en: "The students will learn how machines work and will benefit in their studies."
          },
          {
            title: "Formal Request Opener (أَوَدُّ أَنْ أَطْلُبَ)",
            band: "Band 7–8 C&C",
            note: "Establishes polite formal register immediately when writing to the factory manager.",
            ar: "أَوَدُّ أَنْ أَطْلُبَ إِذْنَكُمْ لِزِيَارَةِ مَصْنَعِكُمْ مَعَ طُلَّابِ صَفِّي.",
            en: "I would like to ask your permission to visit your factory with my class."
          },
          {
            title: "Stating Numbers Clearly (ثَلَاثُونَ طَالِباً)",
            band: "Band 7–8 LK&A",
            note: "After tens (20, 30, 40...), use a singular accusative noun (طَالِباً).",
            ar: "سَيُشَارِكُ فِي هَذِهِ الرِّحْلَةِ ثَلَاثُونَ طَالِباً وَمُعَلِّمَانِ.",
            en: "Thirty students and two teachers will take part in this trip."
          }
        ],
        upgrade: {
          midLabel: "Band 3–4",
          midAr: "نَصِلُ التَّاسِعَةَ. عِشْرُونَ تِلْمِيذاً. الْمَصْنَعُ كَبِيرٌ.",
          midEn: "We arrive at nine. Twenty students. The factory is big.",
          midWhy: "Very brief, misses departure time, teachers, and future benefit.",
          topLabel: "Band 7–8 (Full Marks)",
          topAr: "نَوَدُّ تَنْظِيمَ رِحْلَةٍ إِلَى مَصْنَعِكُمْ، حَيْثُ سَنَصِلُ التَّاسِعَةَ صَبَاحاً وَسَنُغَادِرُ الثَّانِيَةَ ظُهْراً. سَيَحْضُرُ ثَلَاثُونَ تِلْمِيذاً وَثَلَاثَةُ مُعَلِّمِينَ. اِخْتَرْنَا مَصْنَعَكُمْ لِأَنَّهُ حَدِيثٌ وَمَشْهُورٌ، وَسَيَتَعَلَّمُ التَّلَامِيذُ عَنِ الصِّنَاعَةِ.",
          topEn: "We would like to organise a trip to your factory, where we will arrive at 9:00 am and leave at 2:00 pm. Thirty students and three teachers will attend. We chose your factory because it is modern and famous, and the students will learn about industry.",
          topWhy: "Formal tone sustained, all 4 bullets fully answered with clear present and future verbs."
        }
      },
      model: {
        wordCount: 42,
        paragraphs: [
          { ar: "السَّيِّدُ مُدِيرُ الْمَصْنَعِ الْمُحْتَرَمُ: تَحِيَّةً طَيِّبَةً،", en: "Respected Factory Manager, kind greetings.", tags: ["Formal Opening"] },
          { ar: "نَوَدُّ تَنْظِيمَ رِحْلَةٍ مَدْرَسِيَّةٍ إِلَى مَصْنَعِكُمْ فِي الْقَاهِرَةِ؛ سَنَصِلُ السَّاعَةَ التَّاسِعَةَ صَبَاحاً وَسَنُغَادِرُ الثَّانِيَةَ ظُهْراً، بِحُضُورِ ثَلَاثِينَ تِلْمِيذاً وَثَلَاثَةِ مُعَلِّمِينَ.", en: "We would like to organise a school trip to your factory in Cairo; we will arrive at 9 am and leave at 2 pm, with 30 students and 3 teachers attending.", tags: ["Bullet 1", "Bullet 2", "Future"] },
          { ar: "اِخْتَرْنَا مَصْنَعَكُمْ لِأَنَّهُ مَشْهُورٌ وَحَدِيثٌ، وَسَيَتَعَلَّمُ التَّلَامِيذُ كَيْفَ تَعْمَلُ الْآلَاتُ وَعَنْ وَظَائِفِ الْمُسْتَقْبَلِ. مَعَ الشُّكْرِ الْجَزِيلِ.", en: "We chose your factory because it is famous and modern, and the students will learn how the machines work and about future careers. With many thanks.", tags: ["Bullet 3", "Bullet 4", "Formal Closing"] }
        ],
        enTranslation: "Respected Factory Manager, kind greetings. We would like to organise a school trip to your factory in Cairo; we will arrive at 9 am and leave at 2 pm, with 30 students and 3 teachers attending. We chose your factory because it is famous and modern, and the students will learn how the machines work and about future careers. With many thanks.",
        bandNote: "Hits 8/8 C&C & 8/8 LK&A: formal register sustained, all 4 bullets fully covered with independent vocabulary and accurate future verbs, 44 Arabic words."
      },
      markScheme: {
        summary: "16 marks total: Communication & Content (8 marks) + Linguistic Knowledge & Accuracy (8 marks). Formal register required; approx. 40–50 words.",
        grids: [F24_Q2_CC_GRID, F24_Q2_LKA_GRID]
      },
      tip: "<strong>Examiner Tip (Q2a):</strong> Check both halves of Bullet 1 (arrival <em>and</em> departure) and Bullet 2 (students <em>and</em> teachers) so nothing is left out."
    },

    /* ========================================================================
       QUESTION 2(b) — Time off school for a football match (16 marks · 40–50w)
       ======================================================================== */
    {
      id: "q2b",
      group: "Q2",
      shortLabel: "2(b)",
      label: "Question 2(b)",
      marks: 16,
      ao: "AO4 · Writing (8 C&C + 8 LK&A)",
      register: "Formal",
      topicCode: "T3",
      topicName: "School & Sport · Football Match Leave",
      type: "Formal Letter · 40–50 words",
      choiceNote: "Alternative to Question 2(a). In the exam, answer only 2(a) OR 2(b).",
      englishTitle: "Time off school for a football match",
      wordMin: 40,
      wordMax: 50,
      arScenario: "أَنْتَ تُرِيدُ أَنْ تَذْهَبَ لِحُضُورِ مُبَارَاةِ كُرَةِ الْقَدَمِ بَيْنَ فَرِيقِ الْمَغْرِبِ وَفَرِيقِ تُونِسَ.",
      arTask: "اُكْتُبْ رِسَالَةً رَسْمِيَّةً إِلَى مُدِيرِ الْمَدْرَسَةِ تَطْلُبُ مِنْهُ إِجَازَةً لِحُضُورِ الْمُبَارَاةِ.",
      arBulletIntro: "يَجِبُ أَنْ تَحْتَوِيَ هَذِهِ الرِّسَالَةُ عَلَى النِّقَاطِ التَّالِيَةِ:",
      arBullets: [
        "مَوْعِدُ وَمَكَانُ الْمُبَارَاةِ",
        "كَمْ يَوْماً تَحْتَاجُ لِهَذِهِ الْإِجَازَةِ",
        "أَهَمِّيَّةُ حُضُورِ هَذِهِ الْمُبَارَاةِ",
        "كَيْفَ سَتُعَوِّضُ الدُّرُوسَ الَّتِي سَتَغِيبُ عَنْهَا."
      ],
      arWordInstruction: "اُكْتُبْ مَا بَيْنَ 40 – 50 كَلِمَةً بِاللُّغَةِ الْعَرَبِيَّةِ.",
      letterOpening: "السَّيِّدُ مُدِيرُ الْمَدْرَسَةِ الْمُحْتَرَمُ:",
      letterClosing: "مَعَ الشُّكْرِ الْجَزِيلِ",
      workspaceChecklist: [
        "Polite formal request to Headteacher",
        "B1: Date/time & stadium/city of match",
        "B2: How many days of leave needed",
        "B3: Why attending this match is important",
        "B4: How you will catch up on missed lessons (Future)",
        "40–50 words · Present + Future"
      ],
      plan: {
        targetBand: "Band 7–8 (C&C) + Band 7–8 (LK&A)",
        questionTranslation: [
          { role: "Scenario", ar: "أَنْتَ تُرِيدُ أَنْ تَذْهَبَ لِحُضُورِ مُبَارَاةِ كُرَةِ الْقَدَمِ بَيْنَ فَرِيقِ الْمَغْرِبِ وَفَرِيقِ تُونِسَ.", en: "You want to go to attend the football match between the Morocco team and the Tunisia team." },
          { role: "Task", ar: "اُكْتُبْ رِسَالَةً رَسْمِيَّةً إِلَى مُدِيرِ الْمَدْرَسَةِ تَطْلُبُ مِنْهُ إِجَازَةً لِحُضُورِ الْمُبَارَاةِ.", en: "Write a formal letter to the headteacher asking him for time off to attend the match." },
          { role: "Intro", ar: "يَجِبُ أَنْ تَحْتَوِيَ هَذِهِ الرِّسَالَةُ عَلَى النِّقَاطِ التَّالِيَةِ:", en: "This letter must include the following points:" },
          { role: "Bullet 1", ar: "مَوْعِدُ وَمَكَانُ الْمُبَارَاةِ", en: "Date/time and location of the match" },
          { role: "Bullet 2", ar: "كَمْ يَوْماً تَحْتَاجُ لِهَذِهِ الْإِجَازَةِ", en: "How many days you need for this leave" },
          { role: "Bullet 3", ar: "أَهَمِّيَّةُ حُضُورِ هَذِهِ الْمُبَارَاةِ", en: "The importance of attending this match" },
          { role: "Bullet 4", ar: "كَيْفَ سَتُعَوِّضُ الدُّرُوسَ الَّتِي سَتَغِيبُ عَنْهَا.", en: "How you will make up for the lessons you will miss." },
          { role: "Length", ar: "اُكْتُبْ مَا بَيْنَ 40 – 50 كَلِمَةً بِاللُّغَةِ الْعَرَبِيَّةِ.", en: "Write between 40–50 words in Arabic." },
          { role: "Opening", ar: "السَّيِّدُ مُدِيرُ الْمَدْرَسَةِ الْمُحْتَرَمُ:", en: "Dear Respected Headteacher (pre-printed):" },
          { role: "Closing", ar: "مَعَ الشُّكْرِ الْجَزِيلِ", en: "With many thanks (pre-printed)" }
        ],
        registerGuide: "Write a polite, responsible <strong>formal letter</strong> to your headteacher (pre-printed: <strong>السَّيِّدُ مُدِيرُ الْمَدْرَسَةِ الْمُحْتَرَمُ:</strong>). Use respectful wording (أَرْجُو مِنْ حَضْرَتِكُمْ / أَطْلُبُ إِجَازَةً) and reassure him in the future tense about catching up on schoolwork.",
        bullets: [
          {
            heading: "Bullet 1 · Date & Venue",
            tense: "Future",
            arPrompt: "مَوْعِدُ وَمَكَانُ الْمُبَارَاةِ",
            enGuide: "Give the day and stadium/city for Morocco vs Tunisia.",
            ideas: "Next Friday in the big stadium in London / Casablanca (يَوْمَ الْجُمُعَةِ الْقَادِمِ فِي الْمَلْعَبِ الْكَبِيرِ)."
          },
          {
            heading: "Bullet 2 · Number of Days",
            tense: "Present",
            arPrompt: "كَمْ يَوْماً تَحْتَاجُ لِهَذِهِ الْإِجَازَةِ",
            enGuide: "State clearly how many days you need.",
            ideas: "I only need two days (يَوْمَيْنِ فَقَطْ) / one day (يَوْماً وَاحِداً)."
          },
          {
            heading: "Bullet 3 · Importance of the Match",
            tense: "Present + Reason",
            arPrompt: "أَهَمِّيَّةُ حُضُورِ هَذِهِ الْمُبَارَاةِ",
            enGuide: "Explain why this match means so much to you.",
            ideas: "An important final match / my family loves football and it's a rare chance to support my country's team."
          },
          {
            heading: "Bullet 4 · Catching Up on Lessons",
            tense: "Future",
            arPrompt: "كَيْفَ سَتُعَوِّضُ الدُّرُوسَ الَّتِي سَتَغِيبُ عَنْهَا",
            enGuide: "Explain in the future tense how you will make up missed work.",
            ideas: "I will borrow notes from my classmates, study at home over the weekend, and complete all homework."
          }
        ],
        vocab: [
          { ar: "أَرْجُو مِنْ حَضْرَتِكُمْ", en: "I kindly request from you (formal)" },
          { ar: "طَلَبُ إِجَازَةٍ قَصِيرَةٍ", en: "requesting short leave" },
          { ar: "الْمَلْعَبُ الْكَبِيرُ", en: "the big stadium" },
          { ar: "يَوْمَيْنِ فَقَطْ", en: "only two days" },
          { ar: "مُبَارَاةٌ نِهَائِيَّةٌ مُهِمَّةٌ", en: "an important final match" },
          { ar: "تَشْجِيعُ فَرِيقِي الْمُفَضَّلِ", en: "supporting my favourite team" },
          { ar: "سَأُعَوِّضُ الدُّرُوسَ", en: "I will make up the lessons" },
          { ar: "سَأَدْرُسُ فِي الْبَيْتِ", en: "I will study at home" },
          { ar: "الْوَاجِبَاتُ الْمَنْزِلِيَّةُ", en: "homework" }
        ],
        grammar: [
          {
            title: "Polite Formal Request: أَرْجُو الْمُوَافَقَةَ عَلَى",
            band: "Band 7–8 C&C",
            note: "Authentic formal Arabic for asking permission from a headteacher.",
            ar: "أَرْجُو الْمُوَافَقَةَ عَلَى مَنْحِي إِجَازَةً لِمُدَّةِ يَوْمَيْنِ فَقَطْ.",
            en: "I kindly ask for approval to grant me leave for only two days."
          },
          {
            title: "Future Promise with سَـ",
            band: "Band 7–8 LK&A",
            note: "Directly answers Bullet 4 with clear future verbs.",
            ar: "سَأَسْأَلُ زُمَلَائِي عَنِ الدُّرُوسِ وَسَأَكْتُبُ جَمِيعَ الْوَاجِبَاتِ فِي الْعُطْلَةِ.",
            en: "I will ask my classmates about the lessons and write all homework at the weekend."
          },
          {
            title: "Giving a Reason Formally (لِأَنَّنِي أُشَارِكُ فِي)",
            band: "Band 7–8 C&C",
            note: "Clearly justify why you need time off school using لِأَنَّنِي.",
            ar: "أَحْتَاجُ إِلَى هَذِهِ الْإِجَازَةِ لِأَنَّنِي أُشَارِكُ فِي مُبَارَاةِ كُرَةِ قَدَمٍ مُهِمَّةٍ.",
            en: "I need this leave because I am taking part in an important football match."
          },
          {
            title: "Giving Exact Dates (مِنْ يَوْمِ ... إِلَى يَوْمِ)",
            band: "Band 7–8 LK&A",
            note: "Specify the start and return day neatly using مِنْ ... إِلَى.",
            ar: "سَأَغِيبُ مِنْ يَوْمِ الْإِثْنَيْنِ إِلَى يَوْمِ الثُّلَاثَاءِ وَسَأَعُودُ يَوْمَ الْأَرْبِعَاءِ.",
            en: "I will be absent from Monday to Tuesday and I will return on Wednesday."
          }
        ],
        upgrade: {
          midLabel: "Band 3–4",
          midAr: "أُرِيدُ إِجَازَةً يَوْماً لِلْمُبَارَاةِ. أُحِبُّ كُرَةَ الْقَدَمِ.",
          midEn: "I want one day off for the match. I love football.",
          midWhy: "Too brief, misses stadium/date and how to catch up on missed lessons.",
          topLabel: "Band 7–8 (Full Marks)",
          topAr: "أَرْجُو مَنْحِي إِجَازَةً لِيَوْمَيْنِ فَقَطْ لِحُضُورِ مُبَارَاةِ الْمَغْرِبِ وَتُونِسَ يَوْمَ الْجُمُعَةِ فِي الْمَلْعَبِ الْكَبِيرِ. هَذِهِ الْمُبَارَاةُ مُهِمَّةٌ لِتَشْجِيعِ فَرِيقِي، وَسَأُعَوِّضُ الدُّرُوسَ بِالدِّرَاسَةِ فِي الْبَيْتِ وَكِتَابَةِ الْوَاجِبَاتِ.",
          topEn: "I kindly ask you to grant me leave for only two days to attend the Morocco vs Tunisia match on Friday at the big stadium. This match is important to support my team, and I will make up the lessons by studying at home and doing the homework.",
          topWhy: "Polite formal register, all 4 bullets developed, accurate present & future verbs."
        }
      },
      model: {
        wordCount: 43,
        paragraphs: [
          { ar: "السَّيِّدُ مُدِيرُ الْمَدْرَسَةِ الْمُحْتَرَمُ: تَحِيَّةً طَيِّبَةً،", en: "Respected Headteacher, kind greetings.", tags: ["Formal Opening"] },
          { ar: "أَرْجُو مَنْحِي إِجَازَةً لِمُدَّةِ يَوْمَيْنِ فَقَطْ لِحُضُورِ مُبَارَاةِ الْمَغْرِبِ وَتُونِسَ يَوْمَ الْجُمُعَةِ الْقَادِمِ فِي الْمَلْعَبِ الْكَبِيرِ بِلَنْدَنَ.", en: "I kindly request two days' leave only to attend the Morocco vs Tunisia match next Friday at the big stadium in London.", tags: ["Bullet 1", "Bullet 2"] },
          { ar: "حُضُورُ هَذِهِ الْمُبَارَاةِ مُهِمٌّ جِدّاً لِي لِتَشْجِيعِ فَرِيقِي الْمُفَضَّلِ، وَسَأُعَوِّضُ الدُّرُوسَ بِالدِّرَاسَةِ فِي الْبَيْتِ وَكِتَابَةِ كُلِّ الْوَاجِبَاتِ. مَعَ الشُّكْرِ الْجَزِيلِ.", en: "Attending this match is very important to me to support my favourite team, and I will catch up on the lessons by studying at home and completing all homework. With many thanks.", tags: ["Bullet 3", "Bullet 4", "Future", "Formal Closing"] }
        ],
        enTranslation: "Respected Headteacher, kind greetings. I kindly request two days' leave only to attend the Morocco vs Tunisia match next Friday at the big stadium in London. Attending this match is very important to me to support my favourite team, and I will catch up on the lessons by studying at home and completing all homework. With many thanks.",
        bandNote: "Hits 8/8 C&C & 8/8 LK&A: respectful formal tone sustained, all 4 bullets clearly answered, accurate present & future references, 44 Arabic words."
      },
      markScheme: {
        summary: "16 marks total: Communication & Content (8 marks) + Linguistic Knowledge & Accuracy (8 marks). Formal register required; approx. 40–50 words.",
        grids: [F24_Q2_CC_GRID, F24_Q2_LKA_GRID]
      },
      tip: "<strong>Examiner Tip (Q2b):</strong> Use the useful verb <strong>سَأُعَوِّضُ</strong> (I will make up / compensate for) from Bullet 4 paired with concrete actions like <strong>الدِّرَاسَةُ فِي الْبَيْتِ</strong> (studying at home) and <strong>كِتَابَةُ الْوَاجِبَاتِ</strong> (writing the homework)."
    },

    /* ========================================================================
       QUESTION 3(a) — Selling your mobile phone (20 marks · 80–90w · Overlap)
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
      topicName: "Identity & Culture · Technology Advert",
      type: "Informal Online Advert · 80–90 words",
      choiceNote: "Choose either Question 3(a) or Question 3(b). Both options are included below for full revision.",
      englishTitle: "Selling your mobile phone",
      wordMin: 80,
      wordMax: 90,
      arScenario: "أَنْتَ تُرِيدُ أَنْ تَبِيعَ هَاتِفَكَ النَّقَّالَ وَتُرِيدُ أَنْ تَنْشُرَ إِعْلَاناً عَبْرَ صَفَحَاتِ الْإِنْتَرْنِتِ لِبَيْعِهِ.",
      arTask: "اُكْتُبْ إِعْلَاناً غَيْرَ رَسْمِيٍّ عَلَى صَفَحَاتِ الْإِنْتَرْنِتِ.",
      arBulletIntro: "يَجِبُ أَنْ يَحْتَوِيَ هَذَا الْإِعْلَانُ عَلَى النِّقَاطِ التَّالِيَةِ:",
      arBullets: [
        "صِفْ هَاتِفَكَ النَّقَّالَ وَحَالَتَهُ لِلِاسْتِعْمَالِ",
        "بِكَمْ تُرِيدُ أَنْ تَبِيعَ هَذَا الْهَاتِفَ",
        "مِنْ أَيْنَ اشْتَرَيْتَهُ",
        "كَيْفَ سَتُرْسِلُ الْهَاتِفَ لِلشَّخْصِ الَّذِي يُرِيدُ شِرَاءَهُ."
      ],
      arWordInstruction: "اُكْتُبْ مَا بَيْنَ 80 – 90 كَلِمَةً بِاللُّغَةِ الْعَرَبِيَّةِ.",
      workspaceChecklist: [
        "Catchy informal online advert opening",
        "B1: Describe phone & condition (Present)",
        "B2: Selling price + why fair",
        "B3: Where you bought it (Past)",
        "B4: How you will send it to buyer (Future)",
        "3 tenses + connectives · 80–90 words"
      ],
      plan: {
        targetBand: "Band 10–12 (C&C) + Band 7–8 (LK&A)",
        questionTranslation: [
          { role: "Scenario", ar: "أَنْتَ تُرِيدُ أَنْ تَبِيعَ هَاتِفَكَ النَّقَّالَ وَتُرِيدُ أَنْ تَنْشُرَ إِعْلَاناً عَبْرَ صَفَحَاتِ الْإِنْتَرْنِتِ لِبَيْعِهِ.", en: "You want to sell your mobile phone and you want to post an advert online to sell it." },
          { role: "Task", ar: "اُكْتُبْ إِعْلَاناً غَيْرَ رَسْمِيٍّ عَلَى صَفَحَاتِ الْإِنْتَرْنِتِ.", en: "Write an informal advert on the internet." },
          { role: "Intro", ar: "يَجِبُ أَنْ يَحْتَوِيَ هَذَا الْإِعْلَانُ عَلَى النِّقَاطِ التَّالِيَةِ:", en: "This advert must include the following points:" },
          { role: "Bullet 1", ar: "صِفْ هَاتِفَكَ النَّقَّالَ وَحَالَتَهُ لِلِاسْتِعْمَالِ", en: "Describe your mobile phone and its working condition" },
          { role: "Bullet 2", ar: "بِكَمْ تُرِيدُ أَنْ تَبِيعَ هَذَا الْهَاتِفَ", en: "How much you want to sell this phone for" },
          { role: "Bullet 3", ar: "مِنْ أَيْنَ اشْتَرَيْتَهُ", en: "Where you bought it from" },
          { role: "Bullet 4", ar: "كَيْفَ سَتُرْسِلُ الْهَاتِفَ لِلشَّخْصِ الَّذِي يُرِيدُ شِرَاءَهُ.", en: "How you will send the phone to the person who wants to buy it." },
          { role: "Length", ar: "اُكْتُبْ مَا بَيْنَ 80 – 90 كَلِمَةً بِاللُّغَةِ الْعَرَبِيَّةِ.", en: "Write between 80–90 words in Arabic." }
        ],
        registerGuide: "Write an engaging, <strong>informal online advert</strong> (مَرْحَباً بِالْجَمِيعِ! فُرْصَةٌ رَائِعَةٌ لِلْبَيْعِ!). Include past (اشْتَرَيْتُهُ), present (فِي حَالَةٍ مُمْتَازَةٍ), and future (سَأُرْسِلُهُ) verbs.",
        bullets: [
          { heading: "Bullet 1 · Description & Condition", tense: "Present", arPrompt: "صِفْ هَاتِفَكَ النَّقَّالَ وَحَالَتَهُ لِلِاسْتِعْمَالِ", enGuide: "Describe colour, screen, camera, battery, and working condition.", ideas: "Black smartphone, large screen, clear camera, strong battery, works like new." },
          { heading: "Bullet 2 · Price", tense: "Present", arPrompt: "بِكَمْ تُرِيدُ أَنْ تَبِيعَ هَذَا الْهَاتِفَ", enGuide: "Give a clear price and explain why it's fair.", ideas: "200 pounds with original charger because I recently bought a new phone." },
          { heading: "Bullet 3 · Where You Bought It", tense: "Past", arPrompt: "مِنْ أَيْنَ اشْتَرَيْتَهُ", enGuide: "Say in the past tense where and when you bought it.", ideas: "Bought it last year from a well-known electronics shop in the city centre." },
          { heading: "Bullet 4 · Delivery / Sending", tense: "Future", arPrompt: "كَيْفَ سَتُرْسِلُ الْهَاتِفَ لِلشَّخْصِ الَّذِي يُرِيدُ شِرَاءَهُ", enGuide: "Explain in the future tense how you will send it safely.", ideas: "Send safely via express post in its original box." }
        ],
        vocab: [
          { ar: "فُرْصَةٌ رَائِعَةٌ لِلْبَيْعِ", en: "a great opportunity for sale" },
          { ar: "فِي حَالَةٍ مُمْتَازَةٍ", en: "in excellent condition" },
          { ar: "كَالْجَدِيدِ تَمَاماً", en: "just like new" },
          { ar: "بَطَّارِيَّةٌ قَوِيَّةٌ", en: "strong battery" },
          { ar: "بِسِعْرٍ مُنَاسِبٍ جِدّاً", en: "at a very reasonable price" },
          { ar: "الشَّاحِنُ الْأَصْلِيُّ", en: "the original charger" },
          { ar: "مَتْجَرُ الْإِلِكْتُرُونِيَّاتِ", en: "electronics shop" },
          { ar: "الْبَرِيدُ السَّرِيعُ", en: "express post" }
        ],
        grammar: [
          { title: "Three Tenses Clearly Linked", band: "Band 7–8 LK&A", note: "Show past (اشْتَرَيْتُ), present (أَبِيعُهُ), and future (سَأُرْسِلُهُ).", ar: "اِشْتَرَيْتُهُ الْعَامَ الْمَاضِيَ، وَأَبِيعُهُ الْآنَ، وَسَأُرْسِلُهُ عَبْرَ الْبَرِيدِ السَّرِيعِ.", en: "I bought it last year, I am selling it now, and I will send it via express post." },
          { title: "Conditional Future: إِذَا أَرَدْتَ ... فَسَأُرْسِلُهُ", band: "Band 7–8 LK&A", note: "Friendly advert call-to-action.", ar: "إِذَا أَرَدْتَ شِرَاءَهُ، فَسَأُرْسِلُهُ إِلَيْكَ فِي عُلْبَتِهِ الْأَصْلِيَّةِ.", en: "If you want to buy it, I will send it to you in its original box." },
          { title: "Relative Clause (الَّذِي يَعْمَلُ بِـ)", band: "Band 7–8 LK&A", note: "Link the phone's condition smoothly without short choppy sentences.", ar: "أَبِيعُ هَاتِفِي الذَّكِيَّ الَّذِي يَعْمَلُ بِكَفَاءَةٍ عَالِيَةٍ دُونَ أَيِّ مُشْكِلَةٍ.", en: "I am selling my smartphone which works efficiently without any problem." },
          { title: "Persuasive Feature Phrase (يَتَمَيَّزُ بِـ)", band: "Band 10–12 C&C", note: "Highlight the phone's best qualities naturally for an advert.", ar: "يَتَمَيَّزُ الْهَاتِفُ بِشَاشَةٍ وَاضِحَةٍ وَكَامِيرَا رَائِعَةٍ وَسِعْرٍ مُنَاسِبٍ.", en: "The phone features a clear screen, a great camera, and a reasonable price." }
        ],
        upgrade: {
          midLabel: "Band 4–6 C&C",
          midAr: "هَاتِفِي أَسْوَدُ وَجَيِّدٌ. أَبِيعُهُ بِمِائَتَيْ جُنَيْهٍ.",
          midEn: "My phone is black and good. I am selling it for two hundred pounds.",
          midWhy: "Brief and flat; lacks advert style and expanded details.",
          topLabel: "Band 10–12 C&C",
          topAr: "فُرْصَةٌ رَائِعَةٌ! هَاتِفِي الذَّكِيُّ فِي حَالَةٍ مُمْتَازَةٍ كَالْجَدِيدِ تَمَاماً بِبَطَّارِيَّةٍ قَوِيَّةٍ، وَأَبِيعُهُ بِسِعْرٍ مُنَاسِبٍ مَعَ الشَّاحِنِ الْأَصْلِيِّ.",
          topEn: "A wonderful opportunity! My smartphone is in excellent condition just like new with a strong battery, and I am selling it at a reasonable price with the original charger.",
          topWhy: "Engaging advert hook, expanded features, persuasive price justification."
        }
      },
      model: {
        wordCount: 83,
        paragraphs: [
          { ar: "مَرْحَباً بِالْجَمِيعِ! فُرْصَةٌ رَائِعَةٌ لِمَنْ يَبْحَثُ عَنْ هَاتِفٍ نَقَّالٍ مُمْتَازٍ وَسَرِيعٍ.", en: "Hello everyone! A wonderful opportunity for anyone looking for an excellent, fast mobile phone.", tags: ["Advert Register"] },
          { ar: "أُرِيدُ أَنْ أَبِيعَ هَاتِفِي الذَّكِيَّ الْأَسْوَدَ؛ فَهُوَ فِي حَالَةٍ مُمْتَازَةٍ كَالْجَدِيدِ تَمَاماً، وَيَتَمَيَّزُ بِشَاشَةٍ كَبِيرَةٍ وَكَامِيرَا وَاضِحَةٍ وَبَطَّارِيَّةٍ قَوِيَّةٍ تَدُومُ طَوَالَ الْيَوْمِ دُونَ أَيِّ مُشْكِلَةٍ.", en: "I want to sell my black smartphone; it is in excellent condition just like new, and features a large screen, a clear camera, and a strong battery that lasts all day without any problem.", tags: ["Bullet 1", "Extended Description"] },
          { ar: "أَبِيعُهُ بِسِعْرٍ مُنَاسِبٍ جِدّاً هُوَ مِائَتَا جُنَيْهٍ فَقَطْ مَعَ الشَّاحِنِ الْأَصْلِيِّ، لِأَنَّنِي اشْتَرَيْتُ هَاتِفاً جَدِيداً مُؤَخَّراً.", en: "I am selling it at a very reasonable price of only two hundred pounds with the original charger, because I recently bought a new phone.", tags: ["Bullet 2", "Justified Price"] },
          { ar: "لَقَدِ اشْتَرَيْتُ هَذَا الْهَاتِفَ الْعَامَ الْمَاضِيَ مِنْ مَتْجَرٍ مَعْرُوفٍ لِلْإِلِكْتُرُونِيَّاتِ فِي وَسَطِ الْمَدِينَةِ وَحَافَظْتُ عَلَيْهِ جَيِّداً.", en: "I bought this phone last year from a well-known electronics shop in the city centre and looked after it well.", tags: ["Bullet 3", "Past Tense"] },
          { ar: "إِذَا أَرَدْتَ شِرَاءَهُ، فَسَأُرْسِلُهُ إِلَيْكَ بِأَمَانٍ عَبْرَ الْبَرِيدِ السَّرِيعِ فِي عُلْبَتِهِ الْأَصْلِيَّةِ. تَوَاصَلْ مَعِي قَرِيباً!", en: "If you want to buy it, I will send it to you safely via express post in its original box. Contact me soon!", tags: ["Bullet 4", "Conditional Future"] }
        ],
        enTranslation: "Hello everyone! A wonderful opportunity for anyone looking for an excellent, fast mobile phone. I want to sell my black smartphone; it is in excellent condition just like new, and features a large screen, a clear camera, and a strong battery that lasts all day without any problem. I am selling it at a very reasonable price of only two hundred pounds with the original charger, because I recently bought a new phone. I bought this phone last year from a well-known electronics shop in the city centre and looked after it well. If you want to buy it, I will send it to you safely via express post in its original box. Contact me soon!",
        bandNote: "Hits 12/12 C&C & 8/8 LK&A: authentic informal advert style, all 4 bullets expanded, past/present/future accurate, 83 Arabic words."
      },
      markScheme: {
        summary: "20 marks total: Communication & Content (12 marks) + Linguistic Knowledge & Accuracy (8 marks). Informal register required; approx. 80–90 words.",
        grids: [F24_Q3_CC_GRID, F24_Q3_LKA_GRID]
      },
      tip: "<strong>Examiner Tip (Q3a):</strong> This is the Higher-overlap 20-mark question — hitting all 4 bullets with <strong>past, present, and future</strong> tenses unlocks the top Foundation grades!"
    },

    /* ========================================================================
       QUESTION 3(b) — An invitation to a party in Qatar (20m · 80–90w · Overlap)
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
      topicName: "Identity & Culture · Celebrations in Qatar",
      type: "Informal Message · 80–90 words",
      choiceNote: "Alternative to Question 3(a). In the exam, answer only 3(a) OR 3(b).",
      englishTitle: "An invitation to a party in Qatar",
      wordMin: 80,
      wordMax: 90,
      arScenario: "وَصَلَتْكَ دَعْوَةٌ مِنْ صَدِيقِكَ عِصَامٍ فِي قَطَرَ يُخْبِرُكَ فِيهَا بِنَجَاحِهِ فِي الِامْتِحَانَاتِ وَيَدْعُوكَ لِحُضُورِ احْتِفَالِهِ بِذَلِكَ.",
      arTask: "اُكْتُبْ رِسَالَةً غَيْرَ رَسْمِيَّةٍ إِلَى صَدِيقِكَ عِصَامٍ تَعْتَذِرُ فِيهَا عَنْ حُضُورِ حَفْلِ تَخَرُّجِهِ.",
      arBulletIntro: "يَجِبُ أَنْ تَحْتَوِيَ هَذِهِ الرِّسَالَةُ عَلَى النِّقَاطِ التَّالِيَةِ:",
      arBullets: [
        "تَهْنِئَةُ صَدِيقِكَ بِالنَّجَاحِ",
        "سَبَبُ اعْتِذَارِكَ لَهُ عَنِ الْحُضُورِ",
        "كَيْفَ احْتَفَلْتَ بِنَجَاحِكَ الْعَامَ الْمَاضِيَ",
        "مَتَى يُمْكِنُكَ اللِّقَاءُ بِصَدِيقِكَ مُسْتَقْبَلاً."
      ],
      arWordInstruction: "اُكْتُبْ مَا بَيْنَ 80 – 90 كَلِمَةً بِاللُّغَةِ الْعَرَبِيَّةِ.",
      workspaceChecklist: [
        "Warm informal greeting to Issam (عِصَام)",
        "B1: Congratulate him on exam success",
        "B2: Reason for apologising / not attending",
        "B3: How you celebrated last year (Past)",
        "B4: When you can meet him in future (Future)",
        "3 tenses + connectives · 80–90 words"
      ],
      plan: {
        targetBand: "Band 10–12 (C&C) + Band 7–8 (LK&A)",
        questionTranslation: [
          { role: "Scenario", ar: "وَصَلَتْكَ دَعْوَةٌ مِنْ صَدِيقِكَ عِصَامٍ فِي قَطَرَ يُخْبِرُكَ فِيهَا بِنَجَاحِهِ فِي الِامْتِحَانَاتِ وَيَدْعُوكَ لِحُضُورِ احْتِفَالِهِ بِذَلِكَ.", en: "You received an invitation from your friend Issam in Qatar telling you about his exam success and inviting you to his celebration." },
          { role: "Task", ar: "اُكْتُبْ رِسَالَةً غَيْرَ رَسْمِيَّةٍ إِلَى صَدِيقِكَ عِصَامٍ تَعْتَذِرُ فِيهَا عَنْ حُضُورِ حَفْلِ تَخَرُّجِهِ.", en: "Write an informal message to your friend Issam apologising for not being able to attend his graduation party." },
          { role: "Intro", ar: "يَجِبُ أَنْ تَحْتَوِيَ هَذِهِ الرِّسَالَةُ عَلَى النِّقَاطِ التَّالِيَةِ:", en: "This message must include the following points:" },
          { role: "Bullet 1", ar: "تَهْنِئَةُ صَدِيقِكَ بِالنَّجَاحِ", en: "Congratulating your friend on his success" },
          { role: "Bullet 2", ar: "سَبَبُ اعْتِذَارِكَ لَهُ عَنِ الْحُضُورِ", en: "The reason for your apology for not attending" },
          { role: "Bullet 3", ar: "كَيْفَ احْتَفَلْتَ بِنَجَاحِكَ الْعَامَ الْمَاضِيَ", en: "How you celebrated your success last year" },
          { role: "Bullet 4", ar: "مَتَى يُمْكِنُكَ اللِّقَاءُ بِصَدِيقِكَ مُسْتَقْبَلاً.", en: "When you can meet your friend in the future." },
          { role: "Length", ar: "اُكْتُبْ مَا بَيْنَ 80 – 90 كَلِمَةً بِاللُّغَةِ الْعَرَبِيَّةِ.", en: "Write between 80–90 words in Arabic." }
        ],
        registerGuide: "Write a warm <strong>informal message</strong> to your friend <strong>Issam (عِصَام)</strong> in Qatar. Congratulate him warmly, apologise clearly with a reason, narrate last year's celebration in the past tense, and suggest a future meeting.",
        bullets: [
          { heading: "Bullet 1 · Congratulations", tense: "Present", arPrompt: "تَهْنِئَةُ صَدِيقِكَ بِالنَّجَاحِ", enGuide: "Congratulate Issam warmly on passing his exams.", ideas: "أَلْفُ مَبْرُوكٍ! So proud of your hard work." },
          { heading: "Bullet 2 · Reason for Apology", tense: "Present", arPrompt: "سَبَبُ اعْتِذَارِكَ لَهُ عَنِ الْحُضُورِ", enGuide: "Give a clear reason why you cannot go to Qatar.", ideas: "Final exams in the same week." },
          { heading: "Bullet 3 · Last Year's Celebration", tense: "Past", arPrompt: "كَيْفَ احْتَفَلْتَ بِنَجَاحِكَ الْعَامَ الْمَاضِيَ", enGuide: "Describe in the past tense how you celebrated last year.", ideas: "Went to a restaurant with family & friends, ate sweets, took photos." },
          { heading: "Bullet 4 · Future Meeting", tense: "Future", arPrompt: "مَتَى يُمْكِنُكَ اللِّقَاءُ بِصَدِيقِكَ مُسْتَقْبَلاً", enGuide: "Say when you will meet in the future.", ideas: "Next summer holiday in Qatar so we can celebrate together." }
        ],
        vocab: [
          { ar: "أَلْفُ مَبْرُوكٍ عَلَى النَّجَاحِ!", en: "congratulations on your success!" },
          { ar: "فَخُورٌ جِدّاً بِكَ", en: "very proud of you" },
          { ar: "لِلْأَسَفِ الشَّدِيدِ", en: "very unfortunately" },
          { ar: "أَعْتَذِرُ عَنْ عَدَمِ الْحُضُورِ", en: "I apologise for not attending" },
          { ar: "الِامْتِحَانَاتُ النِّهَائِيَّةُ", en: "final exams" },
          { ar: "تَنَاوَلْنَا الْحَلْوَيَاتِ", en: "we ate sweets" },
          { ar: "فِي عُطْلَةِ الصَّيْفِ الْقَادِمَةِ", en: "next summer holiday" },
          { ar: "سَأُسَافِرُ إِلَى قَطَرَ", en: "I will travel to Qatar" }
        ],
        grammar: [
          { title: "Friendly Apology + Reason (لِأَنَّ)", band: "Band 7–8 LK&A", note: "Pair أَعْتَذِرُ عَنْ with لِأَنَّ لَدَيَّ (because I have).", ar: "أَعْتَذِرُ عَنْ عَدَمِ الْحُضُورِ لِأَنَّ لَدَيَّ امْتِحَانَاتٍ مُهِمَّةً.", en: "I apologise for not attending because I have important exams." },
          { title: "Future + Purpose (حَتَّى + Subjunctive)", band: "Band 7–8 LK&A", note: "Connects future travel to celebrating together.", ar: "سَأُسَافِرُ إِلَى قَطَرَ فِي الصَّيْفِ حَتَّى نَحْتَفِلَ مَعاً.", en: "I will travel to Qatar in the summer so that we can celebrate together." },
          { title: "Past Narration with عِنْدَمَا (When)", band: "Band 7–8 LK&A", note: "Tell how you celebrated your own past success cleanly in Bullet 3.", ar: "عِنْدَمَا نَجَحْتُ الْعَامَ الْمَاضِيَ، احْتَفَلْتُ مَعَ عَائِلَتِي فِي مَطْعَمٍ جَمِيلٍ.", en: "When I succeeded last year, I celebrated with my family at a nice restaurant." },
          { title: "Warm Informal Congratulations (أَلْفُ مَبْرُوكٍ)", band: "Band 10–12 C&C", note: "Keep masculine pronouns (ـكَ) consistent for your friend Issam.", ar: "أَلْفُ مَبْرُوكٍ يَا صَدِيقِي عِصَامُ، أَنَا فَرِحٌ جِدّاً بِنَجَاحِكَ وَتَخَرُّجِكَ!", en: "A thousand congratulations my friend Issam, I am very happy about your success and graduation!" }
        ],
        upgrade: {
          midLabel: "Band 4–6 C&C",
          midAr: "مَبْرُوكٌ عِصَامُ. أَنَا آسِفٌ لَا أَذْهَبُ.",
          midEn: "Congratulations Issam. I am sorry I am not going.",
          midWhy: "Too short and lacks warm friendly tone and reasons.",
          topLabel: "Band 10–12 C&C",
          topAr: "أَلْفُ مَبْرُوكٍ عَلَى نَجَاحِكَ الرَّائِعِ! لِلْأَسَفِ الشَّدِيدِ، أَعْتَذِرُ عَنْ عَدَمِ حُضُورِ حَفْلِ تَخَرُّجِكَ بِسَبَبِ امْتِحَانَاتِي النِّهَائِيَّةِ.",
          topEn: "A thousand congratulations on your wonderful success! Very unfortunately, I apologise for not attending your graduation party because of my final exams.",
          topWhy: "Warm idiomatic Arabic, clear reason, smooth extended sentence."
        }
      },
      model: {
        wordCount: 82,
        paragraphs: [
          { ar: "صَدِيقِي الْعَزِيزَ عِصَامُ، كَيْفَ حَالُكَ؟ أَلْفُ مَبْرُوكٍ عَلَى نَجَاحِكَ الرَّائِعِ فِي الِامْتِحَانَاتِ! أَنَا سَعِيدٌ وَفَخُورٌ جِدّاً بِكَ لِأَنَّكَ اجْتَهَدْتَ كَثِيراً طَوَالَ السَّنَةِ.", en: "My dear friend Issam, how are you? A thousand congratulations on your wonderful exam success! I am very happy and proud of you because you worked very hard all year.", tags: ["Bullet 1", "Informal Register"] },
          { ar: "لِلْأَسَفِ الشَّدِيدِ، أَعْتَذِرُ عَنْ عَدَمِ حُضُورِ حَفْلِ تَخَرُّجِكَ فِي قَطَرَ، لِأَنَّ لَدَيَّ امْتِحَانَاتٍ نِهَائِيَّةً مُهِمَّةً فِي نَفْسِ الْأُسْبُوعِ وَلَا أَسْتَطِيعُ السَّفَرَ.", en: "Very unfortunately, I apologise for not attending your graduation party in Qatar, because I have important final exams in the same week and cannot travel.", tags: ["Bullet 2", "Justified Reason"] },
          { ar: "أَتَذَكَّرُ كَيْفَ احْتَفَلْتُ بِنَجَاحِي الْعَامَ الْمَاضِيَ؛ لَقَدْ ذَهَبْتُ مَعَ عَائِلَتِي وَأَصْدِقَائِي إِلَى مَطْعَمٍ شَرْقِيٍّ كَبِيرٍ وَتَنَاوَلْنَا الْحَلْوَيَاتِ وَالْتَقَطْنَا صُوراً جَمِيلَةً.", en: "I remember how I celebrated my success last year; I went with my family and friends to a large Middle Eastern restaurant, we ate sweets, and we took lovely photos.", tags: ["Bullet 3", "Past Tense"] },
          { ar: "إِنْ شَاءَ اللَّهُ، سَأُسَافِرُ إِلَى قَطَرَ فِي عُطْلَةِ الصَّيْفِ الْقَادِمَةِ حَتَّى نَلْتَقِيَ وَنَحْتَفِلَ مَعاً وَنَقْضِيَ وَقْتاً مُمْتِعاً. أَرَاكَ قَرِيباً!", en: "God willing, I will travel to Qatar in the coming summer holiday so that we can meet, celebrate together, and spend an enjoyable time. See you soon!", tags: ["Bullet 4", "Future + Subjunctive حَتَّى"] }
        ],
        enTranslation: "My dear friend Issam, how are you? A thousand congratulations on your wonderful exam success! I am very happy and proud of you because you worked very hard all year. Very unfortunately, I apologise for not attending your graduation party in Qatar, because I have important final exams in the same week and cannot travel. I remember how I celebrated my success last year; I went with my family and friends to a large Middle Eastern restaurant, we ate sweets, and we took lovely photos. God willing, I will travel to Qatar in the coming summer holiday so that we can meet, celebrate together, and spend an enjoyable time. See you soon!",
        bandNote: "Hits 12/12 C&C & 8/8 LK&A: warm informal register to Issam, all 4 bullets expanded, smooth past/present/future, 82 Arabic words."
      },
      markScheme: {
        summary: "20 marks total: Communication & Content (12 marks) + Linguistic Knowledge & Accuracy (8 marks). Informal register required; approx. 80–90 words.",
        grids: [F24_Q3_CC_GRID, F24_Q3_LKA_GRID]
      },
      tip: "<strong>Examiner Tip (Q3b):</strong> Keep all pronouns masculine singular for your friend <strong>عِصَام</strong> (نَجَاحِكَ، تَخَرُّجِكَ) and make sure you clearly <em>apologise</em> for not being able to attend."
    },

    /* ========================================================================
       QUESTION 4 — Translation: Study and work (12 marks · 5 sentences)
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
      topicCode: "T3/T4",
      topicName: "Study & Work · Translation",
      type: "5-Sentence Translation · 12 marks",
      isTranslation: true,
      timeHint: "Approx. 10 minutes",
      englishTitle: "Study and work",
      arInstruction: "تَرْجِمِ الْجُمَلَ التَّالِيَةَ إِلَى اللُّغَةِ الْعَرَبِيَّةِ:",
      enSentences: [
        { letter: "a", en: "My favourite subject is mathematics.", marks: 2 },
        { letter: "b", en: "It helps me with my computer games.", marks: 2 },
        { letter: "c", en: "At school I do not need a calculator.", marks: 2 },
        { letter: "d", en: "At university my sister got excellent grades.", marks: 3 },
        { letter: "e", en: "Now she is looking for a good job in the city.", marks: 3 }
      ],
      workspaceChecklist: [
        "(a) My favourite subject is mathematics. (2m)",
        "(b) It helps me with my computer games. (2m)",
        "(c) At school I do not need a calculator. (2m)",
        "(d) At university my sister got excellent grades. (3m)",
        "(e) Now she is looking for a good job in the city. (3m)"
      ],
      plan: {
        targetBand: "Full 12 / 12 marks (2/2 on a–c, 3/3 on d–e)",
        questionTranslation: [
          { role: "Task", ar: "تَرْجِمِ الْجُمَلَ التَّالِيَةَ إِلَى اللُّغَةِ الْعَرَبِيَّةِ:", en: "Translate the following sentences into Arabic:" },
          { role: "Part (a)", ar: "مَادَّتِي الْمُفَضَّلَةُ هِيَ الرِّيَاضِيَّاتُ.", en: "My favourite subject is mathematics. (2 marks)" },
          { role: "Part (b)", ar: "فَهِيَ تُسَاعِدُنِي فِي أَلْعَابِ الْكُمْبِيُوتَرِ الْخَاصَّةِ بِي.", en: "It helps me with my computer games. (2 marks)" },
          { role: "Part (c)", ar: "فِي الْمَدْرَسَةِ لَا أَحْتَاجُ إِلَى آلَةٍ حَاسِبَةٍ.", en: "At school I do not need a calculator. (2 marks)" },
          { role: "Part (d)", ar: "حَصَلَتْ أُخْتِي فِي الْجَامِعَةِ عَلَى دَرَجَاتٍ مُمْتَازَةٍ.", en: "At university my sister got excellent grades. (3 marks)" },
          { role: "Part (e)", ar: "الْآنَ هِيَ تَبْحَثُ عَنْ وَظِيفَةٍ جَيِّدَةٍ فِي الْمَدِينَةِ.", en: "Now she is looking for a good job in the city. (3 marks)" }
        ],
        registerGuide: "Watch feminine agreement and prepositions carefully: <strong>مَادَّة</strong> (subject) and <strong>الرِّيَاضِيَّات</strong> (maths) take feminine <strong>هِيَ / تُسَاعِدُنِي</strong>; <strong>أَحْتَاجُ إِلَى</strong> (need); <strong>حَصَلَتْ عَلَى</strong> (got — past feminine for my sister); <strong>تَبْحَثُ عَنْ</strong> (looking for).",
        bullets: [
          { heading: "(a) & (b) · Maths & Games", tense: "Present (2m + 2m)", arPrompt: "مَادَّتِي الْمُفَضَّلَةُ هِيَ الرِّيَاضِيَّاتُ / تُسَاعِدُنِي فِي أَلْعَابِ الْكُمْبِيُوتَرِ", enGuide: "Use feminine هِيَ and تُسَاعِدُنِي (refers back to subject/maths).", ideas: "Computer games = أَلْعَابِ الْكُمْبِيُوتَرِ / أَلْعَابِ الْحَاسُوبِ." },
          { heading: "(c) · Negation + Calculator", tense: "Present Neg (2m)", arPrompt: "فِي الْمَدْرَسَةِ لَا أَحْتَاجُ إِلَى آلَةٍ حَاسِبَةٍ.", enGuide: "Present negation = لَا أَحْتَاجُ إِلَى (always with preposition إِلَى!).", ideas: "Calculator = آلَةٍ حَاسِبَةٍ." },
          { heading: "(d) · Sister at University", tense: "Past Feminine (3m)", arPrompt: "حَصَلَتْ أُخْتِي فِي الْجَامِعَةِ عَلَى دَرَجَاتٍ مُمْتَازَةٍ.", enGuide: "Past feminine verb حَصَلَتْ + عَلَى; non-human plural دَرَجَات takes feminine singular مُمْتَازَةٍ.", ideas: "Excellent grades = دَرَجَاتٍ مُمْتَازَةٍ / عَلَامَاتٍ مُمْتَازَةٍ." },
          { heading: "(e) · Looking for a Job", tense: "Present Fem (3m)", arPrompt: "الْآنَ هِيَ تَبْحَثُ عَنْ وَظِيفَةٍ جَيِّدَةٍ فِي الْمَدِينَةِ.", enGuide: "Remember preposition عَنْ with تَبْحَثُ (looking for) and feminine جَيِّدَةٍ for وَظِيفَةٍ.", ideas: "Good job = وَظِيفَةٍ جَيِّدَةٍ / عَمَلٍ جَيِّدٍ." }
        ],
        vocab: [
          { ar: "مَادَّتِي الْمُفَضَّلَةُ", en: "my favourite subject" },
          { ar: "الرِّيَاضِيَّاتُ", en: "mathematics" },
          { ar: "تُسَاعِدُنِي فِي", en: "it (f.) helps me with" },
          { ar: "أَلْعَابُ الْكُمْبِيُوتَرِ", en: "computer games" },
          { ar: "لَا أَحْتَاجُ إِلَى", en: "I do not need" },
          { ar: "آلَةٌ حَاسِبَةٌ", en: "a calculator" },
          { ar: "حَصَلَتْ أُخْتِي عَلَى", en: "my sister got" },
          { ar: "دَرَجَاتٌ مُمْتَازَةٌ", en: "excellent grades" },
          { ar: "تَبْحَثُ عَنْ", en: "she is looking for" },
          { ar: "وَظِيفَةٌ جَيِّدَةٌ", en: "a good job" }
        ],
        grammar: [
          { title: "Verb + Preposition Pairs (إِلَى / عَلَى / عَنْ)", band: "Full Marks", note: "Three essential GCSE verb-preposition pairs in Q4: أَحْتَاجُ إِلَى (need), حَصَلَتْ عَلَى (got), تَبْحَثُ عَنْ (look for).", ar: "حَصَلَتْ أُخْتِي عَلَى دَرَجَاتٍ مُمْتَازَةٍ وَتَبْحَثُ عَنْ وَظِيفَةٍ جَيِّدَةٍ.", en: "My sister got excellent grades and is looking for a good job." },
          { title: "Past Feminine Verb (حَصَلَتْ)", band: "3 / 3 Marks", note: "Never drop the ـتْ ending when the subject is female (أُخْتِي).", ar: "حَصَلَتْ أُخْتِي فِي الْجَامِعَةِ عَلَى دَرَجَاتٍ مُمْتَازَةٍ.", en: "At university my sister got excellent grades." },
          { title: "Present Negation with لَا (لَا أَحْتَاجُ إِلَى)", band: "2 / 2 Marks", note: "Negate a present-tense verb simply by placing لَا directly before it.", ar: "فِي الْمَدْرَسَةِ لَا أَحْتَاجُ إِلَى آلَةٍ حَاسِبَةٍ.", en: "At school I do not need a calculator." },
          { title: "Feminine Pronoun Agreement (هِيَ / تُسَاعِدُنِي)", band: "2 / 2 Marks", note: "Because مَادَّة (subject) and الرِّيَاضِيَّات (maths) are feminine, use هِيَ and تُسَاعِدُنِي.", ar: "مَادَّتِي الْمُفَضَّلَةُ هِيَ الرِّيَاضِيَّاتُ وَهِيَ تُسَاعِدُنِي كَثِيراً.", en: "My favourite subject is mathematics and it helps me a lot." }
        ],
        upgrade: {
          midLabel: "Partial Credit (1–2m)",
          midAr: "حَصَلَ أُخْتِي دَرَجَاتٍ مُمْتَازِينَ. هِيَ تَبْحَثُ وَظِيفَةً.",
          midEn: "My sister got (m. verb) excellent (wrong plural) grades. She looks (missing prep) a job.",
          midWhy: "Masculine verb for sister (حَصَلَ), missing prepositions (عَلَى / عَنْ), wrong plural adjective (مُمْتَازِينَ).",
          topLabel: "Full Marks (3/3)",
          topAr: "حَصَلَتْ أُخْتِي فِي الْجَامِعَةِ عَلَى دَرَجَاتٍ مُمْتَازَةٍ. الْآنَ هِيَ تَبْحَثُ عَنْ وَظِيفَةٍ جَيِّدَةٍ فِي الْمَدِينَةِ.",
          topEn: "At university my sister got excellent grades. Now she is looking for a good job in the city.",
          topWhy: "Accurate feminine verb حَصَلَتْ, correct prepositions عَلَى & عَنْ, and feminine singular agreement مُمْتَازَةٍ / جَيِّدَةٍ."
        }
      },
      model: {
        wordCount: 38,
        paragraphs: [
          { ar: "(أ) مَادَّتِي الْمُفَضَّلَةُ هِيَ الرِّيَاضِيَّاتُ.", en: "(a) My favourite subject is mathematics.", tags: ["2 / 2 marks"] },
          { ar: "(ب) فَهِيَ تُسَاعِدُنِي فِي أَلْعَابِ الْكُمْبِيُوتَرِ الْخَاصَّةِ بِي.", en: "(b) It helps me with my computer games.", tags: ["2 / 2 marks"] },
          { ar: "(ج) فِي الْمَدْرَسَةِ لَا أَحْتَاجُ إِلَى آلَةٍ حَاسِبَةٍ.", en: "(c) At school I do not need a calculator.", tags: ["2 / 2 marks"] },
          { ar: "(د) حَصَلَتْ أُخْتِي فِي الْجَامِعَةِ عَلَى دَرَجَاتٍ مُمْتَازَةٍ.", en: "(d) At university my sister got excellent grades.", tags: ["3 / 3 marks"] },
          { ar: "(هـ) الْآنَ هِيَ تَبْحَثُ عَنْ وَظِيفَةٍ جَيِّدَةٍ فِي الْمَدِينَةِ.", en: "(e) Now she is looking for a good job in the city.", tags: ["3 / 3 marks"] }
        ],
        enTranslation: "(a) My favourite subject is mathematics. (b) It helps me with my computer games. (c) At school I do not need a calculator. (d) At university my sister got excellent grades. (e) Now she is looking for a good job in the city.",
        bandNote: "Based directly on the official Pearson Edexcel Summer 2024 1AA0/4F Mark Scheme example responses (page 16), fully vocalised."
      },
      markScheme: {
        summary: "12 marks total: 2 marks each for sentences (a), (b), (c) and 3 marks each for sentences (d), (e).",
        grids: [F24_Q4_2M_GRID, F24_Q4_3M_GRID],
        officialExamples: [
          { part: "4(a)", ar: "مَادَّتِي الْمُفَضَّلَةُ هِيَ الرِّيَاضِيَّاتُ" },
          { part: "4(b)", ar: "فَهِيَ تُسَاعِدُنِي فِي أَلْعَابِ الْكُمْبِيُوتَرِ الْخَاصَّةِ بِي" },
          { part: "4(c)", ar: "فِي الْمَدْرَسَةِ لَا أَحْتَاجُ إِلَى آلَةٍ حَاسِبَةٍ" },
          { part: "4(d)", ar: "حَصَلَتْ أُخْتِي فِي الْجَامِعَةِ عَلَى دَرَجَاتٍ مُمْتَازَةٍ" },
          { part: "4(e)", ar: "الْآنَ هِيَ تَبْحَثُ عَنْ وَظِيفَةٍ (جَيِّدَةٍ) فِي الْمَدِينَةِ" }
        ]
      },
      tip: "<strong>Examiner Tip (Q4):</strong> Memorise the three verb-preposition pairs tested here: <strong>أَحْتَاجُ إِلَى</strong> (need), <strong>حَصَلَتْ عَلَى</strong> (got), and <strong>تَبْحَثُ عَنْ</strong> (look for) — they appear on GCSE Arabic papers almost every year!"
    }
  ]
};
