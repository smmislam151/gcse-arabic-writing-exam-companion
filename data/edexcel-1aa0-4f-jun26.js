/* ============================================================================
   Pearson Edexcel GCSE (9–1) Arabic — 1AA0/4F (Foundation Tier) — Summer 2026
   Full Paper Replication, Guided Band Planning, Vocab/Grammar, Models & MS
   ============================================================================ */

const F26_Q1_CC_GRID = {
  title: "Question 1: Communication and Content Mark Grid — Foundation Tier (6 marks)",
  bands: [
    { mark: "0", descHTML: "No rewardable material." },
    { mark: "1–2", descHTML: "<ul><li>Some relevant, basic information without development.</li><li>Uses language to inform, give short descriptions and express opinions with limited success; frequent repetition.</li></ul>" },
    { mark: "3–4", descHTML: "<ul><li>Mostly relevant information, minimal extra detail.</li><li>Uses language to give short descriptions, simple information and opinions with variable success; some repetition.</li></ul>" },
    { mark: "5–6", descHTML: "<ul><li><strong>Relevant information with occasional extra detail.</strong></li><li><strong>Uses language to give short descriptions, simple information and opinions with some success; little repetition.</strong></li></ul>" }
  ]
};

const F26_Q1_LKA_GRID = {
  title: "Question 1: Linguistic Knowledge and Accuracy Mark Grid — Foundation Tier (6 marks)",
  bands: [
    { mark: "0", descHTML: "No rewardable material." },
    { mark: "1–2", descHTML: "<ul><li>Produces simple, short sentences in isolation; limited accuracy referring to present events; frequent errors prevent meaning.</li></ul>" },
    { mark: "3–4", descHTML: "<ul><li>Produces simple, short sentences with little linking; inconsistently accurate present tense; errors often hinder clarity.</li></ul>" },
    { mark: "5–6", descHTML: "<ul><li><strong>Produces simple sentences with some linking.</strong></li><li><strong>Accurate application of straightforward grammatical structures, refers successfully to present events;</strong> occasionally errors hinder clarity.</li></ul>" }
  ]
};

const F26_Q2_CC_GRID = {
  title: "Question 2: Communication and Content Mark Grid — Foundation Tier (8 marks)",
  bands: [
    { mark: "0", descHTML: "No rewardable material." },
    { mark: "1–2", descHTML: "<ul><li>Limited information given (single words/phrases); heavy reliance on stimulus language; register rarely evident.</li></ul>" },
    { mark: "3–4", descHTML: "<ul><li>Some brief information, basic points without development; frequent repetition; occasional appropriate register.</li></ul>" },
    { mark: "5–6", descHTML: "<ul><li>Some relevant information appropriate to task; mostly independently selected vocabulary; mostly sustained formal register.</li></ul>" },
    { mark: "7–8", descHTML: "<ul><li><strong>Relevant information given appropriate to the task, basic points made with some development.</strong></li><li><strong>Uses independently selected, common, familiar vocabulary with little repetition; goes beyond the stimulus material.</strong></li><li><strong>Appropriate use of formal register and style sustained.</strong></li></ul>" }
  ]
};

const F26_Q2_LKA_GRID = {
  title: "Question 2: Linguistic Knowledge and Accuracy Mark Grid — Foundation Tier (8 marks)",
  bands: [
    { mark: "0", descHTML: "No rewardable material." },
    { mark: "1–2", descHTML: "<ul><li>Repetitive minimal structures; limited accuracy in present and future; regular errors prevent meaning.</li></ul>" },
    { mark: "3–4", descHTML: "<ul><li>Restricted range of structures; simple unlinked sentences; occasional accuracy in present and future.</li></ul>" },
    { mark: "5–6", descHTML: "<ul><li>Straightforward structures with minimal linking; some accurate present and future references.</li></ul>" },
    { mark: "7–8", descHTML: "<ul><li><strong>Uses straightforward grammatical structures, occasional repetition; predominantly simple sentences occasionally linked.</strong></li><li><strong>Mostly accurate structures, mostly successful references to present and future events;</strong> occasionally errors hinder clarity.</li></ul>" }
  ]
};

const F26_Q3_CC_GRID = {
  title: "Question 3: Communication and Content Mark Grid — Foundation Tier (12 marks)",
  bands: [
    { mark: "0", descHTML: "No rewardable material." },
    { mark: "1–3", descHTML: "<ul><li>Communicates brief information with little development; straightforward opinions with limited justification; variable register.</li></ul>" },
    { mark: "4–6", descHTML: "<ul><li>Communicates relevant information with occasional development; attempts to interest and give convincing opinions; register evident with inconsistencies.</li></ul>" },
    { mark: "7–9", descHTML: "<ul><li>Communicates relevant information with development of some key points; some creative language and occasional uncommon language; register mostly consistent.</li></ul>" },
    { mark: "10–12", descHTML: "<ul><li><strong>Communicates information relevant to the task with expansion of key points and ideas</strong> (all 4 bullets covered).</li><li><strong>Effective adaptation of language</strong> to narrate, inform, interest and give convincing personal opinions; variety of vocabulary.</li><li><strong>Appropriate use of informal register and style throughout</strong> with minimal inconsistency.</li></ul>" }
  ]
};

const F26_Q3_LKA_GRID = {
  title: "Question 3: Linguistic Knowledge and Accuracy Mark Grid — Foundation Tier (8 marks)",
  bands: [
    { mark: "0", descHTML: "No rewardable material." },
    { mark: "1–2", descHTML: "<ul><li>Straightforward structures, limited linking; variable success in past, present and future; errors often prevent meaning.</li></ul>" },
    { mark: "3–4", descHTML: "<ul><li>Mostly straightforward structures; occasionally extended sentences; some successful past, present and future references.</li></ul>" },
    { mark: "5–6", descHTML: "<ul><li>Different straightforward structures; some extended sentences; frequently accurate past, present and future references.</li></ul>" },
    { mark: "7–8", descHTML: "<ul><li><strong>Some variation of grammatical structures, occasional complex structure; frequently extended, well-linked sentences.</strong></li><li><strong>Generally accurate language, including successful references to past, present and future events.</strong></li></ul>" }
  ]
};

const F26_Q4_2M_GRID = {
  title: "Question 4: Mark Grid for Sentences (a), (b) and (c) — 2 marks each (6 marks total)",
  bands: [
    { mark: "0", descHTML: "No rewardable material." },
    { mark: "1", descHTML: "Meaning partially communicated with errors that hinder clarity or prevent meaning being conveyed." },
    { mark: "2", descHTML: "<strong>Meaning fully communicated with occasional errors that do not hinder clarity.</strong>" }
  ]
};

const F26_Q4_3M_GRID = {
  title: "Question 4: Mark Grid for Sentences (d) and (e) — 3 marks each (6 marks total)",
  bands: [
    { mark: "0", descHTML: "No rewardable material." },
    { mark: "1", descHTML: "Some words are communicated but the overall meaning of the sentence is not communicated." },
    { mark: "2", descHTML: "<ul><li>The meaning of the sentence is partially communicated.</li><li>Linguistic structures and vocabulary are mostly accurate with some errors that hinder clarity or prevent meaning.</li></ul>" },
    { mark: "3", descHTML: "<ul><li><strong>The meaning of the sentence is fully communicated.</strong></li><li><strong>Linguistic structures and vocabulary are accurate with only occasional errors that do not hinder clarity.</strong></li></ul>" }
  ]
};

window.PAPER_DATA = {
  id: "edexcel-1aa0-4f-jun26",
  board: "Pearson Edexcel",
  title: "GCSE Arabic — Paper 4: Writing in Arabic (Foundation Tier)",
  code: "1AA0/4F",
  series: "Summer 2026",
  examDate: "Tuesday 2 June 2026 · Afternoon · Time allowed: 1 hour 20 minutes · No dictionary",
  refCode: "P79432A / 1AA0_4F_2606_MS",
  totalMarks: 60,

  aoBreakdown: [
    { id: "Q1", label: "Q1 · Photo Description (20–30w)", sub: "C&C 6m + LK&A 6m · Compulsory", marks: 12, pct: 20 },
    { id: "Q2", label: "Q2 · Formal Writing (40–50w)", sub: "C&C 8m + LK&A 8m · Choose 2(a) or 2(b)", marks: 16, pct: 27 },
    { id: "Q3", label: "Q3 · Informal Writing (80–90w)", sub: "C&C 12m + LK&A 8m · Choose 3(a) or 3(b)", marks: 20, pct: 33 },
    { id: "Q4", label: "Q4 · 5 Sentences Translation", sub: "3×2m + 2×3m · Approx. 10 mins", marks: 12, pct: 20 }
  ],

  topicBreakdown: [
    { code: "T1", name: "Identity & Culture (Restaurant Photo)", questions: "Q1 (Compulsory)", marks: 12, pct: 20 },
    { code: "T1/T3", name: "Celebrations & Sport (Wedding / Basketball)", questions: "Q2(a) or Q2(b)", marks: 16, pct: 27 },
    { code: "T2/T4", name: "Home & Work (Moving Home / Summer Job)", questions: "Q3(a) or Q3(b)", marks: 20, pct: 33 },
    { code: "T2", name: "Local Area & Travel (My Home Town)", questions: "Q4 (Compulsory)", marks: 12, pct: 20 }
  ],

  questions: [
    /* ========================================================================
       QUESTION 1 — Photo Description: At a restaurant (12 marks · 20–30w)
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
      topicCode: "T1",
      topicName: "Identity & Culture · At a Restaurant",
      type: "Photo Description · 20–30 words",
      englishTitle: "At a restaurant",
      photoSrc: "assets/1aa0-4f-jun26-q1.jpeg",
      photoAlt: "Four smiling young friends (three women and one man) sitting around a restaurant table eating food and chatting happily",
      wordMin: 20,
      wordMax: 30,
      arScenario: "أَنْتَ تَذْهَبُ مَعَ أَصْدِقَائِكَ إِلَى الْمَطْعَمِ ثُمَّ تَضَعُ هَذِهِ الصُّورَةَ عَلَى شَبَكَاتِ التَّوَاصُلِ الِاجْتِمَاعِيِّ.",
      arTask: "صِفِ الصُّورَةَ وَأَعْطِ رَأْيَكَ فِي الْمَطْعَمِ.",
      arWordInstruction: "اُكْتُبْ مَا بَيْنَ 20 – 30 كَلِمَةً بِاللُّغَةِ الْعَرَبِيَّةِ.",
      workspaceChecklist: [
        "Describe the people in the photo (4 smiling friends)",
        "Describe what they are doing (sitting, eating, chatting)",
        "Give your opinion on the restaurant + short reason",
        "Link sentences (وَ / لِأَنَّ) · 20–30 words"
      ],
      plan: {
        targetBand: "Band 5–6 (C&C) + Band 5–6 (LK&A)",
        questionTranslation: [
          { role: "Scenario", ar: "أَنْتَ تَذْهَبُ مَعَ أَصْدِقَائِكَ إِلَى الْمَطْعَمِ ثُمَّ تَضَعُ هَذِهِ الصُّورَةَ عَلَى شَبَكَاتِ التَّوَاصُلِ الِاجْتِمَاعِيِّ.", en: "You go with your friends to a restaurant, then you post this photo on social media." },
          { role: "Task", ar: "صِفِ الصُّورَةَ وَأَعْطِ رَأْيَكَ فِي الْمَطْعَمِ.", en: "Describe the photo and give your opinion of the restaurant." },
          { role: "Length", ar: "اُكْتُبْ مَا بَيْنَ 20 – 30 كَلِمَةً بِاللُّغَةِ الْعَرَبِيَّةِ.", en: "Write between 20–30 words in Arabic." }
        ],
        registerGuide: "Write <strong>3 clear, linked present-tense sentences</strong> (20–30 words). Cover <strong>both</strong> parts: describe the friends and food in the photo AND give your opinion of the restaurant.",
        bullets: [
          {
            heading: "Part 1 · People & Actions",
            tense: "Present Tense",
            arPrompt: "فِي هَذِهِ الصُّورَةِ أَرَى أَرْبَعَةَ أَصْدِقَاءَ يَجْلِسُونَ حَوْلَ طَاوِلَةٍ.",
            enGuide: "Say who is in the photo and what they are doing.",
            ideas: "Four friends sitting around a table, smiling, talking, and eating delicious food."
          },
          {
            heading: "Part 2 · Table & Atmosphere",
            tense: "Present Tense",
            arPrompt: "يَأْكُلُونَ طَعَاماً لَذِيذاً وَيَبْتَسِمُونَ بِسَعَادَةٍ.",
            enGuide: "Add a small visual detail from the photo.",
            ideas: "Plates of food and drinks on the table; they look very happy together."
          },
          {
            heading: "Part 3 · Opinion on the Restaurant",
            tense: "Present + Opinion",
            arPrompt: "فِي رَأْيِي، هَذَا الْمَطْعَمُ رَائِعٌ لِأَنَّ الطَّعَامَ طَيِّبٌ وَالْخِدْمَةَ سَرِيعَةٌ.",
            enGuide: "Give a clear opinion about the restaurant with a reason.",
            ideas: "Wonderful / clean / comfortable because the food is delicious and the service is friendly."
          }
        ],
        vocab: [
          { ar: "فِي هَذِهِ الصُّورَةِ", en: "in this photo" },
          { ar: "أَرْبَعَةُ أَصْدِقَاءَ", en: "four friends" },
          { ar: "يَجْلِسُونَ حَوْلَ طَاوِلَةٍ", en: "they sit around a table" },
          { ar: "يَأْكُلُونَ طَعَاماً لَذِيذاً", en: "they eat delicious food" },
          { ar: "يَتَحَدَّثُونَ وَيَبْتَسِمُونَ", en: "they talk and smile" },
          { ar: "فِي رَأْيِي", en: "in my opinion" },
          { ar: "الْمَطْعَمُ رَائِعٌ وَنَظِيفٌ", en: "the restaurant is wonderful and clean" },
          { ar: "الْخِدْمَةُ سَرِيعَةٌ", en: "the service is fast" }
        ],
        grammar: [
          { title: "Present Plural Verbs (يَجْلِسُونَ / يَأْكُلُونَ)", band: "Band 5–6 LK&A", note: "For a mixed group of friends (men and women), use masculine plural present verbs ending in ـُونَ.", ar: "الْأَصْدِقَاءُ يَجْلِسُونَ وَيَأْكُلُونَ وَيَضْحَكُونَ مَعاً.", en: "The friends sit, eat, and laugh together." },
          { title: "Opinion + Reason (فِي رَأْيِي ... لِأَنَّ)", band: "Band 5–6 C&C", note: "Linking your opinion with لِأَنَّ pushes you straight into Band 5–6.", ar: "فِي رَأْيِي، الْمَطْعَمُ مُمْتَازٌ لِأَنَّ الطَّعَامَ لَذِيذٌ جِدّاً.", en: "In my opinion, the restaurant is excellent because the food is very delicious." },
          { title: "Photo Opener + Number (أَرَى أَرْبَعَةَ أَصْدِقَاءَ)", band: "Band 5–6 LK&A", note: "Numbers 3–10 take the opposite gender to the singular noun (صَدِيق is masculine → أَرْبَعَةَ أَصْدِقَاءَ).", ar: "فِي هَذِهِ الصُّورَةِ أَرَى أَرْبَعَةَ أَصْدِقَاءَ فِي مَطْعَمٍ جَمِيلٍ.", en: "In this photo I see four friends in a nice restaurant." },
          { title: "Prepositional Place Phrase (حَوْلَ طَاوِلَةٍ)", band: "Band 5–6 LK&A", note: "Add a clear location phrase (حَوْلَ طَاوِلَةٍ — around a table) to make your photo description vivid.", ar: "يَجْلِسُ الْأَصْدِقَاءُ حَوْلَ طَاوِلَةٍ كَبِيرَةٍ وَعَلَيْهَا أَطْبَاقٌ لَذِيذَةٌ.", en: "The friends sit around a big table with delicious dishes on it." }
        ],
        upgrade: {
          midLabel: "Band 3–4 C&C",
          midAr: "فِي الصُّورَةِ أَصْدِقَاءٌ فِي مَطْعَمٍ. هُمْ يَأْكُلُونَ. الْمَطْعَمُ جَيِّدٌ.",
          midEn: "In the photo there are friends in a restaurant. They are eating. The restaurant is good.",
          midWhy: "Very short, unlinked sentences with minimal detail and an unjustified opinion.",
          topLabel: "Band 5–6 C&C",
          topAr: "فِي هَذِهِ الصُّورَةِ أَرَى أَرْبَعَةَ أَصْدِقَاءَ يَجْلِسُونَ حَوْلَ طَاوِلَةٍ فِي مَطْعَمٍ جَمِيلٍ، وَهُمْ يَأْكُلُونَ وَيَبْتَسِمُونَ بِسَعَادَةٍ. فِي رَأْيِي، هَذَا الْمَطْعَمُ رَائِعٌ لِأَنَّ الطَّعَامَ لَذِيذٌ وَالْخِدْمَةَ سَرِيعَةٌ.",
          topEn: "In this photo I see four friends sitting around a table in a nice restaurant, and they are eating and smiling happily. In my opinion, this restaurant is wonderful because the food is delicious and the service is fast.",
          topWhy: "Clear present-tense photo description, smooth linking (وَ / لِأَنَّ), and a justified opinion on the restaurant."
        }
      },
      model: {
        wordCount: 26,
        paragraphs: [
          { ar: "فِي هَذِهِ الصُّورَةِ أَرَى أَرْبَعَةَ أَصْدِقَاءَ يَجْلِسُونَ حَوْلَ طَاوِلَةٍ فِي مَطْعَمٍ جَمِيلٍ، وَهُمْ يَأْكُلُونَ وَيَبْتَسِمُونَ بِسَعَادَةٍ.", en: "In this photo I see four friends sitting around a table in a nice restaurant, and they are eating and smiling happily.", tags: ["Photo Description", "Present Tense"] },
          { ar: "فِي رَأْيِي، هَذَا الْمَطْعَمُ رَائِعٌ لِأَنَّ الطَّعَامَ لَذِيذٌ وَالْخِدْمَةَ سَرِيعَةٌ.", en: "In my opinion, this restaurant is wonderful because the food is delicious and the service is fast.", tags: ["Opinion + Reason"] }
        ],
        enTranslation: "In this photo I see four friends sitting around a table in a nice restaurant, and they are eating and smiling happily. In my opinion, this restaurant is wonderful because the food is delicious and the service is fast.",
        bandNote: "Hits 5–6 C&C & 5–6 LK&A: accurate plural present verbs (يَجْلِسُونَ / يَأْكُلُونَ / يَبْتَسِمُونَ), linked sentences, clear opinion on the restaurant, 26 Arabic words."
      },
      markScheme: {
        summary: "12 marks total: Communication & Content (6 marks) + Linguistic Knowledge & Accuracy (6 marks). Present tense; approx. 20–30 words.",
        grids: [F26_Q1_CC_GRID, F26_Q1_LKA_GRID]
      },
      tip: "<strong>Examiner Tip (Q1):</strong> Do not forget the second half of the instruction — <strong>وَأَعْطِ رَأْيَكَ فِي الْمَطْعَمِ</strong> (give your opinion of the restaurant). Describing only the people caps your C&C mark!"
    },

    /* ========================================================================
       QUESTION 2(a) — Formal Invitation: A wedding invitation (16m · 40–50w)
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
      topicCode: "T1/T3",
      topicName: "Identity & Culture · A Wedding Invitation",
      type: "Formal Invitation · 40–50 words",
      choiceNote: "Choose either Question 2(a) or Question 2(b). Both options are included below for full revision.",
      englishTitle: "A wedding invitation",
      wordMin: 40,
      wordMax: 50,
      arScenario: "أَنْتَ تُرْسِلُ دَعْوَةً إِلَى زُمَلَائِكَ فِي الْعَمَلِ لِحُضُورِ حَفْلِ زَوَاجِ أُخْتِكَ.",
      arTask: "اُكْتُبْ دَعْوَةً رَسْمِيَّةً تَدْعُوهُمْ فِيهَا لِلْحَفْلِ.",
      arBulletIntro: "يَجِبُ أَنْ تَحْتَوِيَ هَذِهِ الدَّعْوَةُ عَلَى النِّقَاطِ التَّالِيَةِ:",
      arBullets: [
        "مَكَانُ حَفْلِ الزَّوَاجِ",
        "وَقْتُ بِدَايَةِ الْحَفْلِ",
        "وَجْبَةُ عَشَاءِ الضُّيُوفِ",
        "الْفِرْقَةُ الْمُوسِيقِيَّةُ الَّتِي سَتَقُومُ بِالْغِنَاءِ."
      ],
      arWordInstruction: "اُكْتُبْ مَا بَيْنَ 40 – 50 كَلِمَةً بِاللُّغَةِ الْعَرَبِيَّةِ.",
      letterOpening: "الزُّمَلَاءُ الْأَعِزَّاءُ:",
      letterClosing: "مَعَ الشُّكْرِ الْجَزِيلِ",
      workspaceChecklist: [
        "Polite formal invitation to work colleagues (الزُّمَلَاءُ الْأَعِزَّاءُ)",
        "B1: Location of the wedding party",
        "B2: Start time of the party",
        "B3: Dinner meal for the guests",
        "B4: The musical band that will sing (Future)",
        "Formal tone + Present & Future · 40–50 words"
      ],
      plan: {
        targetBand: "Band 7–8 (C&C) + Band 7–8 (LK&A)",
        questionTranslation: [
          { role: "Scenario", ar: "أَنْتَ تُرْسِلُ دَعْوَةً إِلَى زُمَلَائِكَ فِي الْعَمَلِ لِحُضُورِ حَفْلِ زَوَاجِ أُخْتِكَ.", en: "You are sending an invitation to your work colleagues to attend your sister's wedding party." },
          { role: "Task", ar: "اُكْتُبْ دَعْوَةً رَسْمِيَّةً تَدْعُوهُمْ فِيهَا لِلْحَفْلِ.", en: "Write a formal invitation inviting them to the party." },
          { role: "Intro", ar: "يَجِبُ أَنْ تَحْتَوِيَ هَذِهِ الدَّعْوَةُ عَلَى النِّقَاطِ التَّالِيَةِ:", en: "This invitation must include the following points:" },
          { role: "Bullet 1", ar: "مَكَانُ حَفْلِ الزَّوَاجِ", en: "The location of the wedding party" },
          { role: "Bullet 2", ar: "وَقْتُ بِدَايَةِ الْحَفْلِ", en: "The start time of the party" },
          { role: "Bullet 3", ar: "وَجْبَةُ عَشَاءِ الضُّيُوفِ", en: "The guests' dinner meal" },
          { role: "Bullet 4", ar: "الْفِرْقَةُ الْمُوسِيقِيَّةُ الَّتِي سَتَقُومُ بِالْغِنَاءِ.", en: "The musical band that will perform/sing." },
          { role: "Length", ar: "اُكْتُبْ مَا بَيْنَ 40 – 50 كَلِمَةً بِاللُّغَةِ الْعَرَبِيَّةِ.", en: "Write between 40–50 words in Arabic." }
        ],
        registerGuide: "Use a polite <strong>formal plural register</strong> addressing your colleagues (<strong>يَسُرُّنِي أَنْ أَدْعُوَكُمْ</strong> — I am pleased to invite you). The opening (<strong>الزُّمَلَاءُ الْأَعِزَّاءُ:</strong>) and closing (<strong>مَعَ الشُّكْرِ الْجَزِيلِ</strong>) are pre-printed on the exam paper.",
        bullets: [
          { heading: "Bullet 1 · Wedding Location", tense: "Future / Present", arPrompt: "مَكَانُ حَفْلِ الزَّوَاجِ", enGuide: "State clearly where the wedding will take place.", ideas: "At the Al-Salam Grand Hotel in the city centre (فِي فُنْدُقِ السَّلَامِ الْكَبِيرِ بِوَسَطِ الْمَدِينَةِ)." },
          { heading: "Bullet 2 · Start Time", tense: "Future", arPrompt: "وَقْتُ بِدَايَةِ الْحَفْلِ", enGuide: "Give the day and exact start time.", ideas: "Next Saturday at 6:00 PM (يَوْمَ السَّبْتِ الْقَادِمِ فِي السَّاعَةِ السَّادِسَةِ مَسَاءً)." },
          { heading: "Bullet 3 · Guests' Dinner", tense: "Future / Present", arPrompt: "وَجْبَةُ عَشَاءِ الضُّيُوفِ", enGuide: "Mention the food and desserts that will be served.", ideas: "Traditional Arabic dishes, grilled meat, salads, and delicious sweets." },
          { heading: "Bullet 4 · Musical Band", tense: "Future Tense", arPrompt: "الْفِرْقَةُ الْمُوسِيقِيَّةُ الَّتِي سَتَقُومُ بِالْغِنَاءِ", enGuide: "Name or describe the band that will sing using سَـ.", ideas: "A famous traditional band will sing joyful Arabic songs." }
        ],
        vocab: [
          { ar: "يَسُرُّنِي أَنْ أَدْعُوَكُمْ", en: "I am pleased to invite you (pl.)" },
          { ar: "حَفْلُ زَوَاجِ أُخْتِي", en: "my sister's wedding party" },
          { ar: "فِي فُنْدُقِ السَّلَامِ", en: "at Al-Salam Hotel" },
          { ar: "فِي السَّاعَةِ السَّادِسَةِ مَسَاءً", en: "at six o'clock in the evening" },
          { ar: "سَنُقَدِّمُ لِلضُّيُوفِ", en: "we will serve the guests" },
          { ar: "أَطْبَاقٌ عَرَبِيَّةٌ تَقْلِيدِيَّةٌ", en: "traditional Arabic dishes" },
          { ar: "فِرْقَةٌ مُوسِيقِيَّةٌ مَشْهُورَةٌ", en: "a famous musical band" },
          { ar: "سَتُغَنِّي أَغَانِيَ جَمِيلَةً", en: "it (f.) will sing lovely songs" },
          { ar: "أَتَمَنَّى حُضُورَكُمْ جَمِيعاً", en: "I hope you all attend" }
        ],
        grammar: [
          { title: "Formal Invitation Opener (يَسُرُّنِي أَنْ أَدْعُوَكُمْ إِلَى)", band: "Band 7–8 C&C", note: "Instant formal tone for invitations to colleagues.", ar: "يَسُرُّنِي أَنْ أَدْعُوَكُمْ لِحُضُورِ حَفْلِ زَوَاجِ أُخْتِي.", en: "I am pleased to invite you to attend my sister's wedding party." },
          { title: "Feminine Future Verb for Band (سَتُغَنِّي)", band: "Band 7–8 LK&A", note: "فِرْقَة (band) is feminine, so use سَتُغَنِّي / سَتَقُومُ.", ar: "سَتُغَنِّي فِرْقَةٌ مُوسِيقِيَّةٌ مَشْهُورَةٌ أَجْمَلَ الْأَغَانِي الشَّعْبِيَّةِ.", en: "A famous musical band will sing the most beautiful folk songs." },
          { title: "Giving Event Start Time (سَيَبْدَأُ الْحَفْلُ فِي السَّاعَةِ)", band: "Band 7–8 LK&A", note: "Use future سَيَبْدَأُ + day + ordinal hour for Bullet 2.", ar: "سَيَبْدَأُ الْحَفْلُ يَوْمَ السَّبْتِ الْقَادِمِ فِي السَّاعَةِ السَّادِسَةِ مَسَاءً.", en: "The party will start next Saturday at six o'clock in the evening." },
          { title: "Serving Food to Guests (سَنُقَدِّمُ لِلضُّيُوفِ)", band: "Band 7–8 C&C", note: "Clean future verb سَنُقَدِّمُ (we will serve) to answer Bullet 3 with extra detail.", ar: "سَنُقَدِّمُ لِلضُّيُوفِ وَجْبَةَ عَشَاءٍ لَذِيذَةً وَحَلْوَيَاتٍ عَرَبِيَّةً.", en: "We will serve the guests a delicious dinner and Arabic sweets." }
        ],
        upgrade: {
          midLabel: "Band 3–4 C&C",
          midAr: "تَعَالَوْا إِلَى زَوَاجِ أُخْتِي فِي فُنْدُقٍ. الْحَفْلُ السَّاعَةَ السَّادِسَةَ. يُوجَدُ أَكْلٌ وَفِرْقَةٌ.",
          midEn: "Come (informal) to my sister's wedding in a hotel. The party is at six. There is food and a band.",
          midWhy: "Too informal (تَعَالَوْا), minimal detail, no future tense verbs.",
          topLabel: "Band 7–8 C&C",
          topAr: "يَسُرُّنِي أَنْ أَدْعُوَكُمْ لِحُضُورِ حَفْلِ زَوَاجِ أُخْتِي فِي فُنْدُقِ السَّلَامِ بِوَسَطِ الْمَدِينَةِ. سَيَبْدَأُ الْحَفْلُ يَوْمَ السَّبْتِ فِي السَّاعَةِ السَّادِسَةِ مَسَاءً، وَسَتُغَنِّي فِرْقَةٌ شَعْبِيَّةٌ مَشْهُورَةٌ.",
          topEn: "I am pleased to invite you to attend my sister's wedding party at the Al-Salam Hotel in the city centre. The party will start on Saturday at 6:00 pm, and a famous folk band will sing.",
          topWhy: "Polite formal invitation phrase, clear future verbs (سَيَبْدَأُ / سَتُغَنِّي), and expanded details."
        }
      },
      model: {
        wordCount: 44,
        paragraphs: [
          { ar: "يَسُرُّنِي أَنْ أَدْعُوَكُمْ لِحُضُورِ حَفْلِ زَوَاجِ أُخْتِي الَّذِي سَيُقَامُ فِي فُنْدُقِ السَّلَامِ بِوَسَطِ الْمَدِينَةِ.", en: "I am pleased to invite you to attend my sister's wedding party, which will be held at the Al-Salam Hotel in the city centre.", tags: ["Formal Register", "Bullet 1"] },
          { ar: "سَيَبْدَأُ الْحَفْلُ يَوْمَ السَّبْتِ الْقَادِمِ فِي السَّاعَةِ السَّادِسَةِ مَسَاءً.", en: "The party will start next Saturday at six o'clock in the evening.", tags: ["Bullet 2", "Future Tense"] },
          { ar: "سَنُقَدِّمُ لِلضُّيُوفِ وَجْبَةَ عَشَاءٍ لَذِيذَةً تَشْمَلُ أَطْبَاقاً عَرَبِيَّةً تَقْلِيدِيَّةً وَحَلْوَيَاتٍ مَحَلِّيَّةً.", en: "We will serve the guests a delicious dinner including traditional Arabic dishes and local sweets.", tags: ["Bullet 3"] },
          { ar: "كَمَا سَتُغَنِّي فِرْقَةٌ مُوسِيقِيَّةٌ مَشْهُورَةٌ أَجْمَلَ الْأَغَانِي. أَتَمَنَّى حُضُورَكُمْ جَمِيعاً!", en: "Also, a famous musical band will sing the loveliest songs. I hope you all attend!", tags: ["Bullet 4", "Future Tense"] }
        ],
        enTranslation: "I am pleased to invite you to attend my sister's wedding party, which will be held at the Al-Salam Hotel in the city centre. The party will start next Saturday at six o'clock in the evening. We will serve the guests a delicious dinner including traditional Arabic dishes and local sweets. Also, a famous musical band will sing the loveliest songs. I hope you all attend!",
        bandNote: "Hits 7–8 C&C & 7–8 LK&A: sustained formal plural register (أَدْعُوَكُمْ / حُضُورَكُمْ), all 4 bullets expanded, accurate present & future verbs, 44 Arabic words."
      },
      markScheme: {
        summary: "16 marks total: Communication & Content (8 marks) + Linguistic Knowledge & Accuracy (8 marks). Formal register required; approx. 40–50 words.",
        grids: [F26_Q2_CC_GRID, F26_Q2_LKA_GRID]
      },
      tip: "<strong>Examiner Tip (Q2a):</strong> You are writing to <strong>colleagues (plural)</strong>, so use plural pronouns (<strong>أَدْعُوَكُمْ / حُضُورَكُمْ</strong>) rather than singular (أَدْعُوكَ), and keep the tone polite and formal!"
    },

    /* ========================================================================
       QUESTION 2(b) — Formal Letter: A basketball match (16m · 40–50w)
       ======================================================================== */
    {
      id: "q2b",
      group: "Q2",
      shortLabel: "2(b)",
      label: "Question 2(b)",
      marks: 16,
      ao: "AO4 · Writing (8 C&C + 8 LK&A)",
      register: "Formal",
      topicCode: "T1/T3",
      topicName: "School & Sport · A Basketball Match",
      type: "Formal Letter · 40–50 words",
      choiceNote: "Alternative to Question 2(a). In the exam, answer only 2(a) OR 2(b).",
      englishTitle: "A basketball match",
      wordMin: 40,
      wordMax: 50,
      arScenario: "أَنْتَ تُشَارِكُ فِي مُبَارَاةِ كُرَةِ السَّلَّةِ بَيْنَ فَرِيقِ مَدْرَسَتِكَ وَمَدْرَسَةٍ أُخْرَى.",
      arTask: "اُكْتُبْ رِسَالَةً رَسْمِيَّةً إِلَى مُدِيرِ مَدْرَسَتِكَ تَدْعُوهُ فِيهَا إِلَى الْحُضُورِ.",
      arBulletIntro: "يَجِبُ أَنْ تَحْتَوِيَ هَذِهِ الرِّسَالَةُ عَلَى النِّقَاطِ التَّالِيَةِ:",
      arBullets: [
        "مَوْعِدُ الْمُبَارَاةِ",
        "أَهَمِّيَّةُ هَذِهِ الْمُبَارَاةِ لَكَ",
        "الْمَكَانُ الَّذِي تَتَدَرَّبُ فِيهِ",
        "الرِّيَاضَةُ الَّتِي سَتُشَارِكُ بِهَا فِي الْمُسْتَقْبَلِ."
      ],
      arWordInstruction: "اُكْتُبْ مَا بَيْنَ 40 – 50 كَلِمَةً بِاللُّغَةِ الْعَرَبِيَّةِ.",
      letterOpening: "السَّيِّدُ مُدِيرُ الْمَدْرَسَةِ:",
      letterClosing: "مَعَ الشُّكْرِ الْجَزِيلِ",
      workspaceChecklist: [
        "Respectful formal invitation to the headteacher (حَضْرَتَكَ / تَشْرِيفَكَ)",
        "B1: Date and time of the basketball match",
        "B2: Why this match is important to you",
        "B3: Where you train (Present)",
        "B4: Sport you will take part in in the future (Future)",
        "Formal tone + Present & Future · 40–50 words"
      ],
      plan: {
        targetBand: "Band 7–8 (C&C) + Band 7–8 (LK&A)",
        questionTranslation: [
          { role: "Scenario", ar: "أَنْتَ تُشَارِكُ فِي مُبَارَاةِ كُرَةِ السَّلَّةِ بَيْنَ فَرِيقِ مَدْرَسَتِكَ وَمَدْرَسَةٍ أُخْرَى.", en: "You are taking part in a basketball match between your school team and another school." },
          { role: "Task", ar: "اُكْتُبْ رِسَالَةً رَسْمِيَّةً إِلَى مُدِيرِ مَدْرَسَتِكَ تَدْعُوهُ فِيهَا إِلَى الْحُضُورِ.", en: "Write a formal letter to your headteacher inviting him to attend." },
          { role: "Intro", ar: "يَجِبُ أَنْ تَحْتَوِيَ هَذِهِ الرِّسَالَةُ عَلَى النِّقَاطِ التَّالِيَةِ:", en: "This letter must include the following points:" },
          { role: "Bullet 1", ar: "مَوْعِدُ الْمُبَارَاةِ", en: "The date/time of the match" },
          { role: "Bullet 2", ar: "أَهَمِّيَّةُ هَذِهِ الْمُبَارَاةِ لَكَ", en: "The importance of this match to you" },
          { role: "Bullet 3", ar: "الْمَكَانُ الَّذِي تَتَدَرَّبُ فِيهِ", en: "The place where you train" },
          { role: "Bullet 4", ar: "الرِّيَاضَةُ الَّتِي سَتُشَارِكُ بِهَا فِي الْمُسْتَقْبَلِ.", en: "The sport you will take part in in the future." },
          { role: "Length", ar: "اُكْتُبْ مَا بَيْنَ 40 – 50 كَلِمَةً بِاللُّغَةِ الْعَرَبِيَّةِ.", en: "Write between 40–50 words in Arabic." }
        ],
        registerGuide: "Write a respectful <strong>formal letter</strong> to your headteacher (<strong>السَّيِّدُ مُدِيرُ الْمَدْرَسَةِ</strong> — pre-printed). Invite him politely (أَتَشَرَّفُ بِدَعْوَةِ حَضْرَتِكَ) and use both present and future tenses accurately.",
        bullets: [
          { heading: "Bullet 1 · Match Date & Time", tense: "Future", arPrompt: "مَوْعِدُ الْمُبَارَاةِ", enGuide: "Give the day and time of the basketball match.", ideas: "Next Wednesday at 4:00 PM (يَوْمَ الْأَرْبِعَاءِ الْقَادِمِ فِي السَّاعَةِ الرَّابِعَةِ مَسَاءً)." },
          { heading: "Bullet 2 · Why It Matters to You", tense: "Present + Opinion", arPrompt: "أَهَمِّيَّةُ هَذِهِ الْمُبَارَاةِ لَكَ", enGuide: "Explain why this match is important to you personally.", ideas: "It is my first final match with the school team and I want to make our school proud." },
          { heading: "Bullet 3 · Where You Train", tense: "Present Tense", arPrompt: "الْمَكَانُ الَّذِي تَتَدَرَّبُ فِيهِ", enGuide: "Name the sports hall or club where you train.", ideas: "I train every afternoon in the school sports hall (فِي الصَّالَةِ الرِّيَاضِيَّةِ بِالْمَدْرَسَةِ)." },
          { heading: "Bullet 4 · Future Sport", tense: "Future Tense", arPrompt: "الرِّيَاضَةُ الَّتِي سَتُشَارِكُ بِهَا فِي الْمُسْتَقْبَلِ", enGuide: "State another sport you will join in the future using سَـ.", ideas: "Next year I will take part in swimming / athletics / tennis (سَأُشَارِكُ فِي السِّبَاحَةِ)." }
        ],
        vocab: [
          { ar: "أَتَشَرَّفُ بِدَعْوَةِ حَضْرَتِكَ", en: "I am honoured to invite you (formal)" },
          { ar: "مُبَارَاةُ كُرَةِ السَّلَّةِ", en: "the basketball match" },
          { ar: "يَوْمَ الْأَرْبِعَاءِ الْقَادِمِ", en: "next Wednesday" },
          { ar: "مُهِمَّةٌ جِدّاً بِالنِّسْبَةِ لِي", en: "very important to me" },
          { ar: "أَوَّلُ مُبَارَاةٍ نِهَائِيَّةٍ", en: "first final match" },
          { ar: "أَتَدَرَّبُ كُلَّ يَوْمٍ", en: "I train every day" },
          { ar: "الصَّالَةُ الرِّيَاضِيَّةُ", en: "the sports hall" },
          { ar: "فِي الْمُسْتَقْبَلِ سَأُشَارِكُ فِي", en: "in the future I will take part in" },
          { ar: "رِيَاضَةُ السِّبَاحَةِ", en: "the sport of swimming" }
        ],
        grammar: [
          { title: "Present Habitual Training (أَتَدَرَّبُ فِي)", band: "Band 7–8 LK&A", note: "Form V verb تَدَرَّبَ → أَتَدَرَّبُ (I train).", ar: "أَتَدَرَّبُ مَعَ فَرِيقِي فِي الصَّالَةِ الرِّيَاضِيَّةِ بِالْمَدْرَسَةِ.", en: "I train with my team in the school sports hall." },
          { title: "Future Sport (فِي الْمُسْتَقْبَلِ سَأُشَارِكُ فِي)", band: "Band 7–8 LK&A", note: "Mirror the prompt verb شَارَكَ فِي cleanly in the 1st-person future.", ar: "فِي الْمُسْتَقْبَلِ، سَأُشَارِكُ فِي رِيَاضَةِ السِّبَاحَةِ أَيْضاً.", en: "In the future, I will take part in swimming as well." },
          { title: "Respectful Formal Invitation (أَتَشَرَّفُ بِدَعْوَةِ حَضْرَتِكَ)", band: "Band 7–8 C&C", note: "Sets an immediate polite formal tone for writing to your headteacher.", ar: "أَتَشَرَّفُ بِدَعْوَةِ حَضْرَتِكَ لِحُضُورِ مُبَارَاةِ كُرَةِ السَّلَّةِ يَوْمَ الْأَرْبِعَاءِ.", en: "I am honoured to invite you to attend the basketball match on Wednesday." },
          { title: "Explaining Importance with لِأَنَّهَا", band: "Band 7–8 C&C", note: "Because مُبَارَاة (match) is feminine, use لِأَنَّهَا (because it is) in Bullet 2.", ar: "هَذِهِ الْمُبَارَاةُ مُهِمَّةٌ جِدّاً لِي لِأَنَّهَا أَوَّلُ مُبَارَاةٍ نِهَائِيَّةٍ لِي.", en: "This match is very important to me because it is my first final match." }
        ],
        upgrade: {
          midLabel: "Band 3–4 C&C",
          midAr: "تَعَالَ إِلَى مُبَارَاةِ كُرَةِ السَّلَّةِ يَوْمَ الْأَرْبِعَاءِ. هِيَ مُهِمَّةٌ. أَتَدَرَّبُ فِي الْمَدْرَسَةِ. أُحِبُّ السِّبَاحَةَ.",
          midEn: "Come (informal) to the basketball match on Wednesday. It is important. I train at school. I like swimming.",
          midWhy: "Informal imperative (تَعَالَ) to headteacher, no reason for importance, and missing future tense in Bullet 4.",
          topLabel: "Band 7–8 C&C",
          topAr: "أَتَشَرَّفُ بِدَعْوَةِ حَضْرَتِكَ لِحُضُورِ مُبَارَاةِ كُرَةِ السَّلَّةِ يَوْمَ الْأَرْبِعَاءِ الْقَادِمِ فِي السَّاعَةِ الرَّابِعَةِ مَسَاءً. هَذِهِ الْمُبَارَاةُ مُهِمَّةٌ جِدّاً لِي لِأَنَّهَا أَوَّلُ مُبَارَاةٍ نِهَائِيَّةٍ مَعَ فَرِيقِ الْمَدْرَسَةِ.",
          topEn: "I am honoured to invite you to attend the basketball match next Wednesday at 4:00 pm. This match is very important to me because it is my first final match with the school team.",
          topWhy: "Formal respectful address (أَتَشَرَّفُ بِدَعْوَةِ حَضْرَتِكَ), specific time, and justified importance."
        }
      },
      model: {
        wordCount: 42,
        paragraphs: [
          { ar: "أَتَشَرَّفُ بِدَعْوَةِ حَضْرَتِكَ لِحُضُورِ مُبَارَاةِ كُرَةِ السَّلَّةِ يَوْمَ الْأَرْبِعَاءِ الْقَادِمِ فِي السَّاعَةِ الرَّابِعَةِ مَسَاءً.", en: "I am honoured to invite you to attend the basketball match next Wednesday at four o'clock in the afternoon.", tags: ["Formal Register", "Bullet 1"] },
          { ar: "هَذِهِ الْمُبَارَاةُ مُهِمَّةٌ جِدّاً لِي لِأَنَّهَا أَوَّلُ مُبَارَاةٍ نِهَائِيَّةٍ لِي مَعَ فَرِيقِ الْمَدْرَسَةِ.", en: "This match is very important to me because it is my first final match with the school team.", tags: ["Bullet 2", "Reason"] },
          { ar: "أَتَدَرَّبُ بِجِدٍّ كُلَّ يَوْمٍ فِي الصَّالَةِ الرِّيَاضِيَّةِ بِالْمَدْرَسَةِ.", en: "I train hard every day in the school sports hall.", tags: ["Bullet 3", "Present Tense"] },
          { ar: "وَفِي الْمُسْتَقْبَلِ، سَأُشَارِكُ فِي رِيَاضَةِ السِّبَاحَةِ أَيْضاً.", en: "And in the future, I will take part in swimming as well.", tags: ["Bullet 4", "Future Tense"] }
        ],
        enTranslation: "I am honoured to invite you to attend the basketball match next Wednesday at four o'clock in the afternoon. This match is very important to me because it is my first final match with the school team. I train hard every day in the school sports hall. And in the future, I will take part in swimming as well.",
        bandNote: "Hits 7–8 C&C & 7–8 LK&A: polite formal register to the headteacher, all 4 bullets clearly covered with present and future tenses, 42 Arabic words."
      },
      markScheme: {
        summary: "16 marks total: Communication & Content (8 marks) + Linguistic Knowledge & Accuracy (8 marks). Formal register required; approx. 40–50 words.",
        grids: [F26_Q2_CC_GRID, F26_Q2_LKA_GRID]
      },
      tip: "<strong>Examiner Tip (Q2b):</strong> Keep your address respectful (<strong>حَضْرَتِكَ</strong>) and make sure Bullet 4 clearly uses the <strong>future tense</strong> (<strong>سَأُشَارِكُ</strong>) to earn top-band LK&A!"
    },

    /* ========================================================================
       QUESTION 3(a) — Informal Message: Moving home (20m · 80–90w)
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
      topicCode: "T2/T4",
      topicName: "Local Area · Moving Home",
      type: "Informal Message · 80–90 words",
      choiceNote: "Choose either Question 3(a) or Question 3(b). Both options are included below for full revision.",
      englishTitle: "Moving home",
      wordMin: 80,
      wordMax: 90,
      arScenario: "أَنْتَ تَنْتَقِلُ مَعَ عَائِلَتِكَ لِلْعَيْشِ فِي مَنْزِلٍ جَدِيدٍ فِي مِنْطَقَةٍ جَدِيدَةٍ.",
      arTask: "اُكْتُبْ رِسَالَةً غَيْرَ رَسْمِيَّةٍ إِلَى صَدِيقِكَ مُحَمَّدٍ.",
      arBulletIntro: "يَجِبُ أَنْ تَحْتَوِيَ هَذِهِ الرِّسَالَةُ عَلَى النِّقَاطِ التَّالِيَةِ:",
      arBullets: [
        "صِفْ مَنْزِلَكَ الْجَدِيدَ",
        "كَيْفَ كَانَ اسْتِقْبَالُ الْجِيرَانِ لَكَ",
        "رَأْيُكَ فِي أَصْدِقَائِكَ فِي الْمِنْطَقَةِ الْجَدِيدَةِ",
        "النَّشَاطَاتُ الَّتِي سَتَقُومُ بِهَا فِي الْمِنْطَقَةِ الْجَدِيدَةِ."
      ],
      arWordInstruction: "اُكْتُبْ مَا بَيْنَ 80 – 90 كَلِمَةً بِاللُّغَةِ الْعَرَبِيَّةِ.",
      workspaceChecklist: [
        "Friendly informal greeting to Mohammed (مُحَمَّد)",
        "B1: Describe your new home (Present)",
        "B2: How neighbours welcomed you (Past)",
        "B3: Opinion on your new friends (Present + Opinion)",
        "B4: Activities you will do in the new area (Future)",
        "3 tenses + connectives · 80–90 words"
      ],
      plan: {
        targetBand: "Band 10–12 (C&C) + Band 7–8 (LK&A)",
        questionTranslation: [
          { role: "Scenario", ar: "أَنْتَ تَنْتَقِلُ مَعَ عَائِلَتِكَ لِلْعَيْشِ فِي مَنْزِلٍ جَدِيدٍ فِي مِنْطَقَةٍ جَدِيدَةٍ.", en: "You are moving with your family to live in a new home in a new area." },
          { role: "Task", ar: "اُكْتُبْ رِسَالَةً غَيْرَ رَسْمِيَّةٍ إِلَى صَدِيقِكَ مُحَمَّدٍ.", en: "Write an informal message to your friend Mohammed." },
          { role: "Intro", ar: "يَجِبُ أَنْ تَحْتَوِيَ هَذِهِ الرِّسَالَةُ عَلَى النِّقَاطِ التَّالِيَةِ:", en: "This message must include the following points:" },
          { role: "Bullet 1", ar: "صِفْ مَنْزِلَكَ الْجَدِيدَ", en: "Describe your new home" },
          { role: "Bullet 2", ar: "كَيْفَ كَانَ اسْتِقْبَالُ الْجِيرَانِ لَكَ", en: "How the neighbours' welcome to you was" },
          { role: "Bullet 3", ar: "رَأْيُكَ فِي أَصْدِقَائِكَ فِي الْمِنْطَقَةِ الْجَدِيدَةِ", en: "Your opinion of your friends in the new area" },
          { role: "Bullet 4", ar: "النَّشَاطَاتُ الَّتِي سَتَقُومُ بِهَا فِي الْمِنْطَقَةِ الْجَدِيدَةِ.", en: "The activities you will do in the new area." },
          { role: "Length", ar: "اُكْتُبْ مَا بَيْنَ 80 – 90 كَلِمَةً بِاللُّغَةِ الْعَرَبِيَّةِ.", en: "Write between 80–90 words in Arabic." }
        ],
        registerGuide: "Write a warm, chatty <strong>informal message</strong> to your friend <strong>Mohammed (مُحَمَّد — masculine)</strong>. Use friendly greetings (أَهْلاً يَا صَدِيقِي مُحَمَّدُ!) and weave past, present, and future tenses naturally.",
        bullets: [
          { heading: "Bullet 1 · Your New Home", tense: "Present", arPrompt: "صِفْ مَنْزِلَكَ الْجَدِيدَ", enGuide: "Describe size, rooms, garden, and why you like it.", ideas: "Spacious modern house with 4 bright bedrooms, a big kitchen, and a lovely green garden." },
          { heading: "Bullet 2 · Neighbours' Welcome", tense: "Past Tense", arPrompt: "كَيْفَ كَانَ اسْتِقْبَالُ الْجِيرَانِ لَكَ", enGuide: "Narrate in the past tense how the neighbours welcomed your family.", ideas: "They welcomed us warmly, brought homemade Arabic sweets and tea, and offered to help us settle in." },
          { heading: "Bullet 3 · New Friends", tense: "Present + Opinion", arPrompt: "رَأْيُكَ فِي أَصْدِقَائِكَ فِي الْمِنْطَقَةِ الْجَدِيدَةِ", enGuide: "Give a justified personal opinion about your new friends.", ideas: "Friendly, helpful, and funny; they showed me around the neighbourhood and we share the same hobbies." },
          { heading: "Bullet 4 · Future Activities", tense: "Future Tense", arPrompt: "النَّشَاطَاتُ الَّتِي سَتَقُومُ بِهَا فِي الْمِنْطَقَةِ الْجَدِيدَةِ", enGuide: "Describe activities you will do in the new area using سَـ.", ideas: "Join the local sports club, cycle in the big park, and invite Mohammed to visit soon." }
        ],
        vocab: [
          { ar: "مَنْزِلٌ وَاسِعٌ وَحَدِيثٌ", en: "a spacious, modern house" },
          { ar: "حَدِيقَةٌ خَضْرَاءُ جَمِيلَةٌ", en: "a lovely green garden" },
          { ar: "اِسْتِقْبَالٌ حَارٌّ وَكَرِيمٌ", en: "a warm, generous welcome" },
          { ar: "أَحْضَرُوا لَنَا الْحَلْوَيَاتِ", en: "they brought us sweets" },
          { ar: "أَصْدِقَاءُ لُطَفَاءُ وَمُتَعَاوِنُونَ", en: "kind and helpful friends" },
          { ar: "نَفْسُ الْهِوَايَاتِ", en: "the same hobbies" },
          { ar: "النَّادِي الرِّيَاضِيُّ الْمَحَلِّيُّ", en: "the local sports club" },
          { ar: "رُكُوبُ الدَّرَّاجَةِ فِي الْمُتَنَزَّهِ", en: "cycling in the park" },
          { ar: "أَتَمَنَّى أَنْ تَزُورَنِي قَرِيباً", en: "I hope you visit me soon" }
        ],
        grammar: [
          { title: "Comparative & Description (أَكْبَرُ وَأَهْدَأُ مِنْ)", band: "Band 7–8 LK&A", note: "Compare your new home to your old one for natural expansion.", ar: "مَنْزِلُنَا الْجَدِيدُ أَكْبَرُ وَأَهْدَأُ بِكَثِيرٍ مِنْ بَيْتِنَا الْقَدِيمِ.", en: "Our new home is much bigger and quieter than our old house." },
          { title: "Past Narration with فَقَدْ", band: "Band 7–8 LK&A", note: "Link the neighbours' welcome smoothly in Bullet 2.", ar: "كَانَ اسْتِقْبَالُ الْجِيرَانِ رَائِعاً، فَقَدْ أَحْضَرُوا لَنَا الْحَلْوَيَاتِ وَرَحَّبُوا بِنَا بِحَرَارَةٍ.", en: "The neighbours' welcome was wonderful, as they brought us sweets and welcomed us warmly." },
          { title: "Topic Shifter (أَمَّا ... فَـ)", band: "Band 10–12 C&C", note: "Transition smoothly into Bullet 3 (your new friends) using أَمَّا ... فَـ.", ar: "أَمَّا أَصْدِقَائِي الْجُدُدُ فَهُمْ لُطَفَاءُ وَمُتَعَاوِنُونَ جِدّاً لِأَنَّنَا نُشَارِكُ نَفْسَ الْهِوَايَاتِ.", en: "As for my new friends, they are very kind and helpful because we share the same hobbies." },
          { title: "Future Plans + Warm Invitation (سَأَنْضَمُّ / أَتَمَنَّى أَنْ)", band: "Band 7–8 LK&A", note: "Pair future activities with a friendly wish for Mohammed to visit.", ar: "قَرِيباً سَأَنْضَمُّ إِلَى النَّادِي الرِّيَاضِيِّ، وَأَتَمَنَّى أَنْ تَزُورَنِي فِي بَيْتِنَا الْجَدِيدِ!", en: "Soon I will join the sports club, and I hope you visit me in our new house!" }
        ],
        upgrade: {
          midLabel: "Band 4–6 C&C",
          midAr: "بَيْتِي الْجَدِيدُ كَبِيرٌ وَجَمِيلٌ. الْجِيرَانُ جَيِّدُونَ. أَصْدِقَائِي لُطَفَاءُ.",
          midEn: "My new house is big and nice. The neighbours are good. My friends are kind.",
          midWhy: "Short, repetitive nominal sentences with basic adjectives and no past/future variety.",
          topLabel: "Band 10–12 C&C",
          topAr: "اِنْتَقَلْنَا إِلَى مَنْزِلٍ وَاسِعٍ وَمُشْرِقٍ فِيهِ حَدِيقَةٌ خَضْرَاءُ، وَهُوَ أَهْدَأُ بِكَثِيرٍ مِنْ بَيْتِنَا الْقَدِيمِ. لَقَدْ كَانَ اسْتِقْبَالُ الْجِيرَانِ حَارّاً لِلْغَايَةِ، إِذْ أَحْضَرُوا لَنَا الْحَلْوَيَاتِ الْعَرَبِيَّةَ!",
          topEn: "We moved into a spacious, bright house with a green garden, and it is much quieter than our old home. The neighbours' welcome was extremely warm, as they brought us Arabic sweets!",
          topWhy: "Vivid description, comparative structure, idiomatic past narration (لَقَدْ كَانَ ... إِذْ)."
        }
      },
      model: {
        wordCount: 83,
        paragraphs: [
          { ar: "أَهْلاً عَزِيزِي مُحَمَّدُ، كَيْفَ حَالُكَ وَكَيْفَ عَائِلَتُكَ؟ أَشْتَاقُ إِلَيْكَ كَثِيراً!", en: "Hi dear Mohammed, how are you and how is your family? I miss you very much!", tags: ["Informal Register"] },
          { ar: "لَقَدِ انْتَقَلْنَا الْأُسْبُوعَ الْمَاضِيَ إِلَى مَنْزِلٍ جَدِيدٍ وَاسِعٍ وَحَدِيثٍ يَضُمُّ أَرْبَعَ غُرَفٍ مُشْرِقَةٍ وَمَطْبَخاً كَبِيراً وَحَدِيقَةً خَضْرَاءَ جَمِيلَةً، وَهُوَ أَهْدَأُ بِكَثِيرٍ مِنْ بَيْتِنَا الْقَدِيمِ.", en: "Last week we moved into a spacious, modern new house with four bright rooms, a large kitchen, and a lovely green garden, and it is much quieter than our old house.", tags: ["Bullet 1", "Comparative"] },
          { ar: "كَانَ اسْتِقْبَالُ الْجِيرَانِ لَنَا حَارّاً لِلْغَايَةِ؛ فَقَدْ زَارُونَا فِي الْيَوْمِ الْأَوَّلِ وَأَحْضَرُوا الْحَلْوَيَاتِ الْعَرَبِيَّةَ وَالشَّايَ السَّاخِنَ.", en: "The neighbours' welcome to us was extremely warm; they visited us on the first day and brought Arabic sweets and hot tea.", tags: ["Bullet 2", "Past Tense"] },
          { ar: "أَمَّا أَصْدِقَائِي الْجُدُدُ فِي الْمِنْطَقَةِ فَهُمْ لُطَفَاءُ وَمُتَعَاوِنُونَ جِدّاً، لِأَنَّنَا نُشَارِكُ نَفْسَ الْهِوَايَاتِ وَالِاهْتِمَامَاتِ.", en: "As for my new friends in the area, they are very kind and helpful, because we share the same hobbies and interests.", tags: ["Bullet 3", "Justified Opinion"] },
          { ar: "قَرِيباً سَأَنْضَمُّ إِلَى النَّادِي الرِّيَاضِيِّ الْمَحَلِّيِّ وَسَأَرْكَبُ الدَّرَّاجَةَ فِي الْمُتَنَزَّهِ الْكَبِيرِ كُلَّ عُطْلَةِ نِهَايَةِ أُسْبُوعٍ. أَتَمَنَّى أَنْ تَزُورَنِي قَرِيباً!", en: "Soon I will join the local sports club and I will cycle in the big park every weekend. I hope you visit me soon!", tags: ["Bullet 4", "Future Tense"] }
        ],
        enTranslation: "Hi dear Mohammed, how are you and how is your family? I miss you very much! Last week we moved into a spacious, modern new house with four bright rooms, a large kitchen, and a lovely green garden, and it is much quieter than our old house. The neighbours' welcome to us was extremely warm; they visited us on the first day and brought Arabic sweets and hot tea. As for my new friends in the area, they are very kind and helpful, because we share the same hobbies and interests. Soon I will join the local sports club and I will cycle in the big park every weekend. I hope you visit me soon!",
        bandNote: "Hits 10–12 C&C & 7–8 LK&A: warm informal register to Mohammed, all 4 bullets expanded, past/present/future handled accurately, comparative + connective variety, 83 Arabic words."
      },
      markScheme: {
        summary: "20 marks total: Communication & Content (12 marks) + Linguistic Knowledge & Accuracy (8 marks). Informal register required; approx. 80–90 words.",
        grids: [F26_Q3_CC_GRID, F26_Q3_LKA_GRID]
      },
      tip: "<strong>Examiner Tip (Q3a):</strong> Notice Bullet 2 uses <strong>كَانَ</strong> (past tense) and Bullet 4 uses <strong>سَتَقُومُ</strong> (future tense) — make sure your verbs clearly shift across past, present, and future!"
    },

    /* ========================================================================
       QUESTION 3(b) — Informal Email: A summer job (20m · 80–90w)
       ======================================================================== */
    {
      id: "q3b",
      group: "Q3",
      shortLabel: "3(b)",
      label: "Question 3(b)",
      marks: 20,
      ao: "AO4 · Writing (12 C&C + 8 LK&A)",
      register: "Informal",
      topicCode: "T2/T4",
      topicName: "Work & Aspirations · Summer Job",
      type: "Informal Email · 80–90 words",
      choiceNote: "Alternative to Question 3(a). In the exam, answer only 3(a) OR 3(b).",
      englishTitle: "A summer job",
      wordMin: 80,
      wordMax: 90,
      arScenario: "أَنْتَ تَبْحَثُ عَنْ عَمَلٍ فِي فَصْلِ الصَّيْفِ.",
      arTask: "اُكْتُبْ رِسَالَةً إِلِكْتُرُونِيَّةً غَيْرَ رَسْمِيَّةٍ إِلَى عَمِّكَ تَطْلُبُ فِيهَا الْمُسَاعَدَةَ.",
      arBulletIntro: "يَجِبُ أَنْ تَحْتَوِيَ الرِّسَالَةُ عَلَى النِّقَاطِ التَّالِيَةِ:",
      arBullets: [
        "الْعَمَلُ الَّذِي تَبْحَثُ عَنْهُ",
        "رَأْيُكَ فِي الْعَمَلِ الْجَمَاعِيِّ",
        "مَكَانٌ عَمِلْتَ بِهِ فِي الْمَاضِي",
        "مَاذَا سَتَفْعَلُ بِالنُّقُودِ الَّتِي سَتَحْصُلُ عَلَيْهَا."
      ],
      arWordInstruction: "اُكْتُبْ مَا بَيْنَ 80 – 90 كَلِمَةً بِاللُّغَةِ الْعَرَبِيَّةِ.",
      workspaceChecklist: [
        "Warm informal greeting to Uncle (عَمِّي الْعَزِيز)",
        "B1: Type of summer job you're looking for",
        "B2: Opinion on teamwork + reason",
        "B3: Place you worked in the past (Past)",
        "B4: What you will do with the money (Future)",
        "3 tenses + connectives · 80–90 words"
      ],
      plan: {
        targetBand: "Band 10–12 (C&C) + Band 7–8 (LK&A)",
        questionTranslation: [
          { role: "Scenario", ar: "أَنْتَ تَبْحَثُ عَنْ عَمَلٍ فِي فَصْلِ الصَّيْفِ.", en: "You are looking for a job in the summer." },
          { role: "Task", ar: "اُكْتُبْ رِسَالَةً إِلِكْتُرُونِيَّةً غَيْرَ رَسْمِيَّةٍ إِلَى عَمِّكَ تَطْلُبُ فِيهَا الْمُسَاعَدَةَ.", en: "Write an informal email to your (paternal) uncle asking for help." },
          { role: "Intro", ar: "يَجِبُ أَنْ تَحْتَوِيَ الرِّسَالَةُ عَلَى النِّقَاطِ التَّالِيَةِ:", en: "The email must include the following points:" },
          { role: "Bullet 1", ar: "الْعَمَلُ الَّذِي تَبْحَثُ عَنْهُ", en: "The job you are looking for" },
          { role: "Bullet 2", ar: "رَأْيُكَ فِي الْعَمَلِ الْجَمَاعِيِّ", en: "Your opinion on teamwork" },
          { role: "Bullet 3", ar: "مَكَانٌ عَمِلْتَ بِهِ فِي الْمَاضِي", en: "A place you worked at in the past" },
          { role: "Bullet 4", ar: "مَاذَا سَتَفْعَلُ بِالنُّقُودِ الَّتِي سَتَحْصُلُ عَلَيْهَا.", en: "What you will do with the money you will earn." },
          { role: "Length", ar: "اُكْتُبْ مَا بَيْنَ 80 – 90 كَلِمَةً بِاللُّغَةِ الْعَرَبِيَّةِ.", en: "Write between 80–90 words in Arabic." }
        ],
        registerGuide: "Write a warm, affectionate <strong>informal email</strong> to your paternal uncle (<strong>عَمِّي الْعَزِيزَ</strong>). Ask politely for his help (هَلْ يُمْكِنُكَ مُسَاعَدَتِي؟) and show enthusiasm for working this summer.",
        bullets: [
          { heading: "Bullet 1 · Job You Want", tense: "Present", arPrompt: "الْعَمَلُ الَّذِي تَبْحَثُ عَنْهُ", enGuide: "State the specific summer job you want and ask your uncle for help.", ideas: "Working in a bookshop, café, or clothes shop during the summer holiday." },
          { heading: "Bullet 2 · Opinion on Teamwork", tense: "Present + Opinion", arPrompt: "رَأْيُكَ فِي الْعَمَلِ الْجَمَاعِيِّ", enGuide: "Give a justified opinion on working in a team.", ideas: "Very important and enjoyable because we share ideas, help each other, and finish tasks faster." },
          { heading: "Bullet 3 · Past Work Place", tense: "Past Tense", arPrompt: "مَكَانٌ عَمِلْتَ بِهِ فِي الْمَاضِي", enGuide: "Describe a place where you worked or volunteered in the past.", ideas: "Last summer I worked in a small local café / library and gained great experience dealing with customers." },
          { heading: "Bullet 4 · Spending / Saving the Money", tense: "Future Tense", arPrompt: "مَاذَا سَتَفْعَلُ بِالنُّقُودِ الَّتِي سَتَحْصُلُ عَلَيْهَا", enGuide: "Explain in the future tense how you will use the money.", ideas: "Save half for university, buy a new laptop for studying, and buy a nice gift for my parents." }
        ],
        vocab: [
          { ar: "عَمِّي الْعَزِيزَ", en: "my dear uncle" },
          { ar: "هَلْ يُمْكِنُكَ مُسَاعَدَتِي؟", en: "can you help me?" },
          { ar: "عَمَلٌ صَيْفِيٌّ", en: "a summer job" },
          { ar: "الْعَمَلُ الْجَمَاعِيُّ", en: "teamwork" },
          { ar: "تَبَادُلُ الْأَفْكَارِ وَالْخِبْرَاتِ", en: "exchanging ideas and experiences" },
          { ar: "فِي الصَّيْفِ الْمَاضِي", en: "last summer" },
          { ar: "خِدْمَةُ الزَّبَائِنِ", en: "serving customers" },
          { ar: "سَأَدَّخِرُ جُزْءاً مِنَ النُّقُودِ", en: "I will save part of the money" },
          { ar: "حَاسُوبٌ مَحْمُولٌ جَدِيدٌ", en: "a new laptop" },
          { ar: "هَدِيَّةٌ لِوَالِدَيَّ", en: "a gift for my parents" }
        ],
        grammar: [
          { title: "Verb + Preposition: أَبْحَثُ عَنْ (I am looking for)", band: "Band 7–8 LK&A", note: "Always pair بَحَثَ with عَنْ.", ar: "أَبْحَثُ عَنْ عَمَلٍ صَيْفِيٍّ فِي مَكْتَبَةٍ أَوْ مَقْهىً قَرِيبٍ.", en: "I am looking for a summer job in a bookshop or a nearby café." },
          { title: "Future Split Plan: سَأَدَّخِرُ ... وَسَأَشْتَرِي", band: "Band 7–8 LK&A", note: "Giving two future uses of the money shows expansion for Band 10–12.", ar: "سَأَدَّخِرُ نِصْفَ النُّقُودِ لِلْجَامِعَةِ وَسَأَشْتَرِي حَاسُوباً لِلدِّرَاسَةِ.", en: "I will save half the money for university and buy a computer for studying." },
          { title: "Past Experience + حَيْثُ (Where)", band: "Band 7–8 LK&A", note: "Link the place you worked in Bullet 3 to the skills you learned there.", ar: "فِي الصَّيْفِ الْمَاضِي عَمِلْتُ فِي مَقْهىً صَغِيرٍ حَيْثُ تَعَلَّمْتُ خِدْمَةَ الزَّبَائِنِ.", en: "Last summer I worked in a small café where I learned customer service." },
          { title: "Justifying Teamwork with يُسَاعِدُنَا عَلَى + Verbal Noun", band: "Band 10–12 C&C", note: "Avoid repeating جَيِّد — use يُسَاعِدُنَا عَلَى + masdar for Band 10–12.", ar: "الْعَمَلُ الْجَمَاعِيُّ مُهِمٌّ جِدّاً لِأَنَّهُ يُسَاعِدُنَا عَلَى تَبَادُلِ الْأَفْكَارِ وَإِنْجَازِ الْمَهَامِّ.", en: "Teamwork is very important because it helps us exchange ideas and complete tasks." }
        ],
        upgrade: {
          midLabel: "Band 4–6 C&C",
          midAr: "أُحِبُّ الْعَمَلَ الْجَمَاعِيَّ لِأَنَّهُ جَيِّدٌ. سَأَشْتَرِي مَلَابِسَ بِالنُّقُودِ.",
          midEn: "I like teamwork because it is good. I will buy clothes with the money.",
          midWhy: "Simple opinion without justification and predictable future idea.",
          topLabel: "Band 10–12 C&C",
          topAr: "فِي رَأْيِي، الْعَمَلُ الْجَمَاعِيُّ رَائِعٌ جِدّاً لِأَنَّهُ يُسَاعِدُنَا عَلَى تَبَادُلِ الْأَفْكَارِ وَإِنْجَازِ الْمَهَامِّ بِسُرْعَةٍ. وَبِالنُّقُودِ الَّتِي سَأَكْسِبُهَا، سَأَدَّخِرُ نِصْفَهَا لِلْجَامِعَةِ وَسَأَشْتَرِي هَدِيَّةً لِوَالِدَيَّ.",
          topEn: "In my opinion, teamwork is very wonderful because it helps us exchange ideas and complete tasks quickly. With the money I will earn, I will save half of it for university and buy a gift for my parents.",
          topWhy: "Developed justification with verbal nouns (تَبَادُلِ / إِنْجَازِ), thoughtful personal plan with future tense."
        }
      },
      model: {
        wordCount: 81,
        paragraphs: [
          { ar: "عَمِّي الْعَزِيزَ، كَيْفَ حَالُكَ؟ أَتَمَنَّى أَنْ تَكُونَ أَنْتَ وَأُسْرَتُكَ بِصِحَّةٍ جَيِّدَةٍ وَسَعَادَةٍ.", en: "My dear uncle, how are you? I hope you and your family are in good health and happiness.", tags: ["Informal Family Register"] },
          { ar: "أَكْتُبُ لَكَ هَذِهِ الرِّسَالَةَ لِأَطْلُبَ مُسَاعَدَتَكَ؛ فَأَنَا أَبْحَثُ عَنْ عَمَلٍ صَيْفِيٍّ مُنَاسِبٍ فِي مَكْتَبَةٍ أَوْ مَطْعَمٍ قَرِيبٍ مِنْ بَيْتِنَا خِلَالَ الْعُطْلَةِ.", en: "I am writing this message to ask for your help; I am looking for a suitable summer job in a bookshop or restaurant near our house during the holiday.", tags: ["Bullet 1", "أَبْحَثُ عَنْ"] },
          { ar: "فِي رَأْيِي، الْعَمَلُ الْجَمَاعِيُّ مُمْتِعٌ وَمُهِمٌّ جِدّاً لِأَنَّهُ يُسَاعِدُنَا عَلَى تَبَادُلِ الْأَفْكَارِ وَإِنْجَازِ الْمَهَامِّ بِسُرْعَةٍ وَكَفَاءَةٍ.", en: "In my opinion, teamwork is very enjoyable and important because it helps us exchange ideas and complete tasks quickly and efficiently.", tags: ["Bullet 2", "Justified Opinion"] },
          { ar: "فِي الصَّيْفِ الْمَاضِي، عَمِلْتُ فِي مَقْهىً صَغِيرٍ بِوَسَطِ الْمَدِينَةِ حَيْثُ تَعَلَّمْتُ خِدْمَةَ الزَّبَائِنِ وَتَنْظِيمَ الْوَقْتِ.", en: "Last summer, I worked in a small café in the city centre where I learned customer service and time management.", tags: ["Bullet 3", "Past Tense + حَيْثُ"] },
          { ar: "بِالنُّقُودِ الَّتِي سَأَحْصُلُ عَلَيْهَا، سَأَدَّخِرُ نِصْفَهَا لِلْجَامِعَةِ وَسَأَشْتَرِي حَاسُوباً جَدِيداً لِلدِّرَاسَةِ وَهَدِيَّةً لِوَالِدَيَّ. شُكْراً جَزِيلاً يَا عَمِّي!", en: "With the money I will earn, I will save half of it for university and buy a new computer for studying and a gift for my parents. Thank you very much, Uncle!", tags: ["Bullet 4", "Future Tense"] }
        ],
        enTranslation: "My dear uncle, how are you? I hope you and your family are in good health and happiness. I am writing this message to ask for your help; I am looking for a suitable summer job in a bookshop or restaurant near our house during the holiday. In my opinion, teamwork is very enjoyable and important because it helps us exchange ideas and complete tasks quickly and efficiently. Last summer, I worked in a small café in the city centre where I learned customer service and time management. With the money I will earn, I will save half of it for university and buy a new computer for studying and a gift for my parents. Thank you very much, Uncle!",
        bandNote: "Hits 10–12 C&C & 7–8 LK&A: warm informal register to Uncle, all 4 bullets expanded, past/present/future handled accurately, 81 Arabic words."
      },
      markScheme: {
        summary: "20 marks total: Communication & Content (12 marks) + Linguistic Knowledge & Accuracy (8 marks). Informal register required; approx. 80–90 words.",
        grids: [F26_Q3_CC_GRID, F26_Q3_LKA_GRID]
      },
      tip: "<strong>Examiner Tip (Q3b):</strong> Remember to actually <em>ask your uncle for help</em> (أَطْلُبُ مُسَاعَدَتَكَ / هَلْ يُمْكِنُكَ مُسَاعَدَتِي؟) as instructed in the stem, and clearly use past tense (عَمِلْتُ) for Bullet 3 and future tense (سَأَدَّخِرُ / سَأَشْتَرِي) for Bullet 4."
    },

    /* ========================================================================
       QUESTION 4 — Translation: My home town (12 marks · 5 sentences)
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
      topicName: "Local Area & Travel · My Home Town",
      type: "5-Sentence Translation · 12 marks",
      isTranslation: true,
      timeHint: "Approx. 10 minutes",
      englishTitle: "My home town",
      arInstruction: "تَرْجِمِ الْجُمَلَ التَّالِيَةَ إِلَى اللُّغَةِ الْعَرَبِيَّةِ:",
      enSentences: [
        { letter: "a", en: "I am from Iraq.", marks: 2 },
        { letter: "b", en: "I visit my family there.", marks: 2 },
        { letter: "c", en: "I usually travel by plane.", marks: 2 },
        { letter: "d", en: "I enjoyed the delicious food and the very warm weather last year.", marks: 3 },
        { letter: "e", en: "On the weekend, my friends and I went to a museum.", marks: 3 }
      ],
      workspaceChecklist: [
        "(a) I am from Iraq. (2m)",
        "(b) I visit my family there. (2m)",
        "(c) I usually travel by plane. (2m)",
        "(d) I enjoyed the delicious food and the very warm weather last year. (3m)",
        "(e) On the weekend, my friends and I went to a museum. (3m)"
      ],
      plan: {
        targetBand: "Full 12 / 12 marks (2/2 on a–c, 3/3 on d–e)",
        questionTranslation: [
          { role: "Task", ar: "تَرْجِمِ الْجُمَلَ التَّالِيَةَ إِلَى اللُّغَةِ الْعَرَبِيَّةِ:", en: "Translate the following sentences into Arabic:" },
          { role: "Part (a)", ar: "أَنَا مِنَ الْعِرَاقِ.", en: "I am from Iraq. (2 marks)" },
          { role: "Part (b)", ar: "أَزُورُ عَائِلَتِي هُنَاكَ.", en: "I visit my family there. (2 marks)" },
          { role: "Part (c)", ar: "أُسَافِرُ عَادَةً بِالطَّائِرَةِ.", en: "I usually travel by plane. (2 marks)" },
          { role: "Part (d)", ar: "فِي الْعَامِ الْمَاضِي اسْتَمْتَعْتُ بِالطَّعَامِ اللَّذِيذِ وَالطَّقْسِ الدَّافِئِ جِدّاً.", en: "I enjoyed the delicious food and the very warm weather last year. (3 marks)" },
          { role: "Part (e)", ar: "فِي عُطْلَةِ نِهَايَةِ الْأُسْبُوعِ ذَهَبْنَا أَنَا وَأَصْدِقَائِي إِلَى الْمَتْحَفِ.", en: "On the weekend, my friends and I went to a museum. (3 marks)" }
        ],
        registerGuide: "Watch the key prepositions and past tense shifts: <strong>الْعِرَاقِ</strong> takes the definite article الـ; <strong>بِالطَّائِرَةِ</strong> (by plane); <strong>اِسْتَمْتَعْتُ بِـ</strong> (I enjoyed — past tense + preposition بِـ); and <strong>ذَهَبْنَا أَنَا وَأَصْدِقَائِي</strong> (we went — 1st person plural past).",
        bullets: [
          { heading: "(a) & (b) · Iraq & Family", tense: "Present (2m + 2m)", arPrompt: "أَنَا مِنَ الْعِرَاقِ. / أَزُورُ عَائِلَتِي هُنَاكَ.", enGuide: "Remember الـ on الْعِرَاقِ; 'there' = هُنَاكَ.", ideas: "Family = عَائِلَتِي / أُسْرَتِي / أَهْلِي." },
          { heading: "(c) · Usually by Plane", tense: "Present (2m)", arPrompt: "أُسَافِرُ عَادَةً بِالطَّائِرَةِ.", enGuide: "Use عَادَةً (usually) and بِـ (by) attached directly to الطَّائِرَةِ.", ideas: "I travel = أُسَافِرُ." },
          { heading: "(d) · Enjoyed Food & Weather", tense: "Past Tense (3m)", arPrompt: "فِي الْعَامِ الْمَاضِي اسْتَمْتَعْتُ بِالطَّعَامِ اللَّذِيذِ وَالطَّقْسِ الدَّافِئِ جِدّاً.", enGuide: "Past tense اِسْتَمْتَعْتُ بِـ (I enjoyed) + definite adjectives (الطَّعَامِ اللَّذِيذِ / الطَّقْسِ الدَّافِئِ جِدّاً).", ideas: "Last year = فِي الْعَامِ الْمَاضِي / فِي السَّنَةِ الْمَاضِيَةِ." },
          { heading: "(e) · Weekend Museum Visit", tense: "Past Plural (3m)", arPrompt: "فِي عُطْلَةِ نِهَايَةِ الْأُسْبُوعِ ذَهَبْنَا أَنَا وَأَصْدِقَائِي إِلَى الْمَتْحَفِ.", enGuide: "Use 1st-person plural past ذَهَبْنَا (we went) for 'my friends and I'.", ideas: "Museum = الْمَتْحَفِ / مَتْحَفٍ." }
        ],
        vocab: [
          { ar: "الْعِرَاقُ", en: "Iraq" },
          { ar: "أَزُورُ عَائِلَتِي", en: "I visit my family" },
          { ar: "هُنَاكَ", en: "there" },
          { ar: "عَادَةً", en: "usually" },
          { ar: "بِالطَّائِرَةِ", en: "by plane" },
          { ar: "فِي الْعَامِ الْمَاضِي", en: "last year" },
          { ar: "اِسْتَمْتَعْتُ بِـ", en: "I enjoyed" },
          { ar: "الطَّعَامُ اللَّذِيذُ", en: "the delicious food" },
          { ar: "الطَّقْسُ الدَّافِئُ جِدّاً", en: "the very warm weather" },
          { ar: "عُطْلَةُ نِهَايَةِ الْأُسْبُوعِ", en: "the weekend" },
          { ar: "ذَهَبْنَا أَنَا وَأَصْدِقَائِي", en: "my friends and I went" },
          { ar: "الْمَتْحَفُ", en: "the museum" }
        ],
        grammar: [
          { title: "Verb + Preposition: اِسْتَمْتَعْتُ بِـ (I enjoyed)", band: "3 / 3 Marks", note: "اِسْتَمْتَعَ always needs the preposition بِـ attached to the noun.", ar: "اِسْتَمْتَعْتُ بِالطَّعَامِ اللَّذِيذِ وَالطَّقْسِ الدَّافِئِ جِدّاً.", en: "I enjoyed the delicious food and the very warm weather." },
          { title: "Definite Adjective Agreement (الطَّقْسِ الدَّافِئِ)", band: "3 / 3 Marks", note: "When the noun has الـ, the adjective MUST also take الـ.", ar: "الطَّعَامِ اللَّذِيذِ وَالطَّقْسِ الدَّافِئِ جِدّاً", en: "the delicious food and the very warm weather" },
          { title: "Transport Preposition بِـ (بِالطَّائِرَةِ)", band: "2 / 2 Marks", note: "Attach بِـ directly onto the definite mode of transport (بِالطَّائِرَةِ — by plane).", ar: "أُسَافِرُ عَادَةً بِالطَّائِرَةِ إِلَى الْعِرَاقِ.", en: "I usually travel by plane to Iraq." },
          { title: "1st-Person Plural Past (ذَهَبْنَا أَنَا وَأَصْدِقَائِي)", band: "3 / 3 Marks", note: "For 'my friends and I went', use the 'we' past ending ـنَا (ذَهَبْنَا).", ar: "فِي عُطْلَةِ نِهَايَةِ الْأُسْبُوعِ ذَهَبْنَا أَنَا وَأَصْدِقَائِي إِلَى الْمَتْحَفِ.", en: "On the weekend, my friends and I went to a museum." }
        ],
        upgrade: {
          midLabel: "Partial Credit (1–2m)",
          midAr: "أَسْتَمْتِعُ طَعَامٌ لَذِيذٌ وَطَقْسٌ دَافِئٌ. ذَهَبْتُ أَصْدِقَائِي مَتْحَفٌ.",
          midEn: "I enjoy (present, missing prep) delicious food and warm weather. I went (singular) my friends museum.",
          midWhy: "Present tense instead of past (أَسْتَمْتِعُ), missing بِـ and الـ, and singular verb ذَهَبْتُ instead of plural ذَهَبْنَا.",
          topLabel: "Full Marks (3/3)",
          topAr: "فِي الْعَامِ الْمَاضِي اسْتَمْتَعْتُ بِالطَّعَامِ اللَّذِيذِ وَالطَّقْسِ الدَّافِئِ جِدّاً. فِي عُطْلَةِ نِهَايَةِ الْأُسْبُوعِ ذَهَبْنَا أَنَا وَأَصْدِقَائِي إِلَى الْمَتْحَفِ.",
          topEn: "Last year I enjoyed the delicious food and the very warm weather. On the weekend, my friends and I went to the museum.",
          topWhy: "Accurate past tense verbs (اِسْتَمْتَعْتُ بِـ / ذَهَبْنَا), correct definite adjectives, and all prepositions in place."
        }
      },
      model: {
        wordCount: 32,
        paragraphs: [
          { ar: "(أ) أَنَا مِنَ الْعِرَاقِ.", en: "(a) I am from Iraq.", tags: ["2 / 2 marks"] },
          { ar: "(ب) أَزُورُ عَائِلَتِي هُنَاكَ.", en: "(b) I visit my family there.", tags: ["2 / 2 marks"] },
          { ar: "(ج) أُسَافِرُ عَادَةً بِالطَّائِرَةِ.", en: "(c) I usually travel by plane.", tags: ["2 / 2 marks"] },
          { ar: "(د) فِي الْعَامِ الْمَاضِي اسْتَمْتَعْتُ بِالطَّعَامِ اللَّذِيذِ وَالطَّقْسِ الدَّافِئِ جِدّاً.", en: "(d) I enjoyed the delicious food and the very warm weather last year.", tags: ["3 / 3 marks"] },
          { ar: "(هـ) فِي عُطْلَةِ نِهَايَةِ الْأُسْبُوعِ ذَهَبْنَا أَنَا وَأَصْدِقَائِي إِلَى الْمَتْحَفِ.", en: "(e) On the weekend, my friends and I went to a museum.", tags: ["3 / 3 marks"] }
        ],
        enTranslation: "(a) I am from Iraq. (b) I visit my family there. (c) I usually travel by plane. (d) I enjoyed the delicious food and the very warm weather last year. (e) On the weekend, my friends and I went to a museum.",
        bandNote: "Based directly on the official Pearson Edexcel Summer 2026 1AA0/4F Mark Scheme example responses, fully vocalised."
      },
      markScheme: {
        summary: "12 marks total: 2 marks each for sentences (a), (b), (c) and 3 marks each for sentences (d), (e).",
        grids: [F26_Q4_2M_GRID, F26_Q4_3M_GRID],
        officialExamples: [
          { part: "4(a)", ar: "أَنَا مِنَ الْعِرَاقِ." },
          { part: "4(b)", ar: "أَزُورُ عَائِلَتِي هُنَاكَ. (أو: أَذْهَبُ إِلَى زِيَارَةِ أَهْلِي هُنَاكَ.)" },
          { part: "4(c)", ar: "أُسَافِرُ عَادَةً بِالطَّائِرَةِ." },
          { part: "4(d)", ar: "فِي الْعَامِ الْمَاضِي اسْتَمْتَعْتُ بِالطَّعَامِ اللَّذِيذِ وَالطَّقْسِ الدَّافِئِ جِدّاً." },
          { part: "4(e)", ar: "فِي عُطْلَةِ (نِهَايَةِ) الْأُسْبُوعِ ذَهَبْنَا أَنَا وَأَصْدِقَائِي إِلَى الْمَتْحَفِ." }
        ]
      },
      tip: "<strong>Examiner Tip (Q4):</strong> Sentences (a)–(c) are all in the <strong>present tense</strong>, while sentences (d) and (e) switch to the <strong>past tense</strong> (<strong>اِسْتَمْتَعْتُ</strong> / <strong>ذَهَبْنَا</strong>) — always check the tense of every sentence before writing!"
    }
  ]
};
