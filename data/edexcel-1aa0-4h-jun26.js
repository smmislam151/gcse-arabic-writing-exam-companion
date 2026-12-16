/* ============================================================================
   Pearson Edexcel GCSE (9–1) Arabic — 1AA0/4H (Higher Tier) — Summer 2026
   Full Paper Replication, Guided Band Planning, Vocab/Grammar, Models & MS
   ============================================================================ */

const H26_Q1_CC_GRID = {
  title: "Question 1: Communication and Content Mark Grid — Higher Tier (12 marks)",
  bands: [
    { mark: "0", descHTML: "No rewardable material." },
    { mark: "1–3", descHTML: "<ul><li>Communicates brief information relevant to the task with little development; straightforward opinions with limited justification; variable register.</li></ul>" },
    { mark: "4–6", descHTML: "<ul><li>Communicates information relevant to the task with occasional development; attempts to interest and give convincing opinions; register evident with inconsistencies.</li></ul>" },
    { mark: "7–9", descHTML: "<ul><li>Communicates information relevant to the task with development of some key points; some creative language and occasional uncommon language; register mostly consistent.</li></ul>" },
    { mark: "10–12", descHTML: "<ul><li><strong>Communicates information relevant to the task with some expansion of key points and ideas</strong> (all 4 bullets covered).</li><li><strong>Effective adaptation of language</strong> to narrate, inform, interest and give convincing personal opinions; frequent creative language, variety of vocabulary, some uncommon language.</li><li><strong>Appropriate use of informal register and style throughout</strong>, with minimal inconsistency.</li></ul>" }
  ]
};

const H26_Q1_LKA_GRID = {
  title: "Question 1: Linguistic Knowledge and Accuracy Mark Grid — Higher Tier (8 marks)",
  bands: [
    { mark: "0", descHTML: "No rewardable material." },
    { mark: "1–2", descHTML: "<ul><li>Straightforward grammatical structures, limited linking; variable success referring to past, present and future; errors often prevent meaning.</li></ul>" },
    { mark: "3–4", descHTML: "<ul><li>Mostly straightforward structures; occasionally extended sentences; some successful references to past, present and future; errors often hinder clarity.</li></ul>" },
    { mark: "5–6", descHTML: "<ul><li>Different straightforward structures; some extended sentences; frequently accurate language with mostly successful past, present and future references.</li></ul>" },
    { mark: "7–8", descHTML: "<ul><li><strong>Some variation of grammatical structures, occasional complex structure; frequently extended, well-linked sentences.</strong></li><li><strong>Generally accurate language and structures, including successful references to past, present and future events;</strong> occasionally errors hinder clarity.</li></ul>" }
  ]
};

const H26_Q2_CC_GRID = {
  title: "Question 2: Communication and Content Mark Grid — Higher Tier (16 marks)",
  bands: [
    { mark: "0", descHTML: "No rewardable material." },
    { mark: "1–4", descHTML: "<ul><li>Communicates occasionally detailed information with occasional justification; register with occasional inconsistency.</li></ul>" },
    { mark: "5–8", descHTML: "<ul><li>Communicates some detailed information with frequently effective development; some opinions justified; some uncommon language; register with few inconsistencies.</li></ul>" },
    { mark: "9–12", descHTML: "<ul><li>Communicates detailed information with mostly effective development; range of individual thoughts mostly justified; frequent uncommon language; predominantly appropriate register.</li></ul>" },
    { mark: "13–16", descHTML: "<ul><li><strong>Communicates detailed information relevant to the task, with consistently effective development of key points and ideas</strong> (all 4 bullets covered).</li><li><strong>Consistently effective adaptation of language</strong> to narrate, inform, interest/convince.</li><li><strong>Creative use of language to express and fully justify a wide range of individual thoughts, ideas and points of view;</strong> wide variety of vocabulary, many examples of uncommon language.</li><li><strong>Consistent use of appropriate formal register and style throughout.</strong></li></ul>" }
  ]
};

const H26_Q2_LKA_GRID = {
  title: "Question 2: Linguistic Knowledge and Accuracy Mark Grid — Higher Tier (12 marks)",
  bands: [
    { mark: "0", descHTML: "No rewardable material." },
    { mark: "1–3", descHTML: "<ul><li>Mainly straightforward structures with occasional repetitive complex language; some successful past, present and future references.</li></ul>" },
    { mark: "4–6", descHTML: "<ul><li>Some variation of structures; prolonged sequences of fluent writing; frequently successful past, present and future references.</li></ul>" },
    { mark: "7–9", descHTML: "<ul><li>Variety of structures including different examples of complex language; predominantly fluent; mostly successful past, present and future references.</li></ul>" },
    { mark: "10–12", descHTML: "<ul><li><strong>Uses a wide variety of grammatical structures, including complex language.</strong></li><li><strong>Fluent response throughout with extended, well-linked sentences.</strong></li><li><strong>Consistently accurate language and structures, consistently successful references to past, present and future events;</strong> any errors do not hinder clarity.</li></ul>" }
  ]
};

const H26_Q3_TRANS_GRID = {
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
  id: "edexcel-1aa0-4h-jun26",
  board: "Pearson Edexcel",
  title: "GCSE Arabic — Paper 4: Writing in Arabic (Higher Tier)",
  code: "1AA0/4H",
  series: "Summer 2026",
  examDate: "Tuesday 2 June 2026 · Afternoon · Time allowed: 1 hour 25 minutes · No dictionary",
  refCode: "P79434A / 1AA0_4H_2606_MS",
  totalMarks: 60,

  aoBreakdown: [
    { id: "Q1", label: "Q1 · Informal Writing (80–90w)", sub: "C&C 12m + LK&A 8m · Choose 1(a) or 1(b)", marks: 20, pct: 33 },
    { id: "Q2", label: "Q2 · Formal Writing (130–150w)", sub: "C&C 16m + LK&A 12m · Choose 2(a) or 2(b)", marks: 28, pct: 47 },
    { id: "Q3", label: "Q3 · Translation (EN → AR)", sub: "Combined C&C & LK&A · Approx. 15 mins", marks: 12, pct: 20 }
  ],

  topicBreakdown: [
    { code: "T2/T4", name: "Home & Work (Moving Home / Summer Job)", questions: "Q1(a) or Q1(b)", marks: 20, pct: 33 },
    { code: "T3/T5", name: "Environment & School (Green Project / Trips)", questions: "Q2(a) or Q2(b)", marks: 28, pct: 47 },
    { code: "T3/T2", name: "Education & Travel (The History Teacher)", questions: "Q3 (Compulsory)", marks: 12, pct: 20 }
  ],

  questions: [
    /* ========================================================================
       QUESTION 1(a) — Moving home (20 marks · 80–90 words)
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
      topicCode: "T2/T4",
      topicName: "Local Area · Moving Home",
      type: "Informal Message · 80–90 words",
      choiceNote: "Choose either Question 1(a) or Question 1(b). Both options are included below for full revision.",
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
        bandNote: "Hits 10–12 C&C & 7–8 LK&A: warm informal register to Mohammed, all 4 bullets expanded, past/present/future handled accurately, comparative + connective variety, 84 Arabic words."
      },
      markScheme: {
        summary: "20 marks total: Communication & Content (12 marks) + Linguistic Knowledge & Accuracy (8 marks). Informal register required; approx. 80–90 words.",
        grids: [H26_Q1_CC_GRID, H26_Q1_LKA_GRID]
      },
      tip: "<strong>Examiner Tip (Q1a):</strong> Notice Bullet 2 uses <strong>كَانَ</strong> (past tense) and Bullet 4 uses <strong>سَتَقُومُ</strong> (future tense) — make sure your verbs clearly shift across past, present, and future!"
    },

    /* ========================================================================
       QUESTION 1(b) — A summer job (20 marks · 80–90 words)
       ======================================================================== */
    {
      id: "q1b",
      group: "Q1",
      shortLabel: "1(b)",
      label: "Question 1(b)",
      marks: 20,
      ao: "AO4 · Writing (12 C&C + 8 LK&A)",
      register: "Informal",
      topicCode: "T2/T4",
      topicName: "Work & Aspirations · Summer Job",
      type: "Informal Email · 80–90 words",
      choiceNote: "Alternative to Question 1(a). In the exam, answer only 1(a) OR 1(b).",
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
          { heading: "Bullet 3 · Past Work Place", tense: "Past Tense", arPrompt: "مَكَانٌ عَمِلْتَ بِهِ فِي الْمَاضِي", enGuide: "Describe a place where you worked or volunteered in the past.", ideas: "Last summer I worked in a small local restaurant / library and gained great experience dealing with customers." },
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
        bandNote: "Hits 10–12 C&C & 7–8 LK&A: warm informal register to Uncle, all 4 bullets expanded, past/present/future handled accurately, 84 Arabic words."
      },
      markScheme: {
        summary: "20 marks total: Communication & Content (12 marks) + Linguistic Knowledge & Accuracy (8 marks). Informal register required; approx. 80–90 words.",
        grids: [H26_Q1_CC_GRID, H26_Q1_LKA_GRID]
      },
      tip: "<strong>Examiner Tip (Q1b):</strong> Remember to actually <em>ask your uncle for help</em> (أَطْلُبُ مُسَاعَدَتَكَ / هَلْ يُمْكِنُكَ مُسَاعَدَتِي؟) as instructed in the stem, and clearly use past tense (عَمِلْتُ) for Bullet 3 and future tense (سَأَدَّخِرُ / سَأَشْتَرِي) for Bullet 4."
    },

    /* ========================================================================
       QUESTION 2(a) — Protecting the environment (28 marks · 130–150 words)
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
      topicCode: "T3/T5",
      topicName: "Global Dimension · Protecting the Environment",
      type: "Formal Letter · 130–150 words",
      choiceNote: "Choose either Question 2(a) or Question 2(b). Both options are included below for full revision.",
      englishTitle: "Protecting the environment",
      wordMin: 130,
      wordMax: 150,
      arScenario: "أَنْتَ تَشْتَرِكُ مَعَ أَصْدِقَائِكَ فِي مَشْرُوعٍ لِحِمَايَةِ الْبِيئَةِ فِي مَدِينَتِكَ.",
      arTask: "اُكْتُبْ رِسَالَةً رَسْمِيَّةً إِلَى مُدِيرِ الْبَلَدِيَّةِ تُخْبِرُهُ فِيهَا عَنْ هَذَا الْمَشْرُوعِ.",
      arBulletIntro: "يَجِبُ أَنْ تَحْتَوِيَ هَذِهِ الرِّسَالَةُ عَلَى النِّقَاطِ التَّالِيَةِ:",
      arBullets: [
        "وَصْفُ مَشْرُوعِ حِمَايَةِ الْبِيئَةِ",
        "مَاذَا فَعَلْتَ لِنَجَاحِ هَذَا الْمَشْرُوعِ",
        "رَأْيُ عَائِلَتِكَ فِي الْمَشْرُوعِ",
        "كَيْفَ سَتُشَجِّعُ الشَّبَابَ عَلَى الْحِفَاظِ عَلَى الْبِيئَةِ."
      ],
      arJustify: "بَرِّرْ أَفْكَارَكَ وَآرَاءَكَ.",
      arWordInstruction: "اُكْتُبْ مَا بَيْنَ 130 – 150 كَلِمَةً بِاللُّغَةِ الْعَرَبِيَّةِ.",
      letterOpening: "السَّيِّدُ مُدِيرُ الْبَلَدِيَّةِ الْمُحْتَرَمُ:",
      letterClosing: "وَلَكُمْ جَزِيلُ الشُّكْرِ وَالِاحْتِرَامِ",
      workspaceChecklist: [
        "Formal respectful letter to Municipality Director",
        "B1: Describe the environmental project",
        "B2: What you did to make it succeed (Past)",
        "B3: Your family's opinion on the project (3rd person)",
        "B4: How you will encourage youth (Future)",
        "Justify opinions + complex structures · 130–150w"
      ],
      plan: {
        targetBand: "Band 13–16 (C&C) + Band 10–12 (LK&A)",
        questionTranslation: [
          { role: "Scenario", ar: "أَنْتَ تَشْتَرِكُ مَعَ أَصْدِقَائِكَ فِي مَشْرُوعٍ لِحِمَايَةِ الْبِيئَةِ فِي مَدِينَتِكَ.", en: "You are taking part with your friends in an environmental protection project in your city." },
          { role: "Task", ar: "اُكْتُبْ رِسَالَةً رَسْمِيَّةً إِلَى مُدِيرِ الْبَلَدِيَّةِ تُخْبِرُهُ فِيهَا عَنْ هَذَا الْمَشْرُوعِ.", en: "Write a formal letter to the director of the municipality telling him about this project." },
          { role: "Intro", ar: "يَجِبُ أَنْ تَحْتَوِيَ هَذِهِ الرِّسَالَةُ عَلَى النِّقَاطِ التَّالِيَةِ:", en: "This letter must include the following points:" },
          { role: "Bullet 1", ar: "وَصْفُ مَشْرُوعِ حِمَايَةِ الْبِيئَةِ", en: "Description of the environmental protection project" },
          { role: "Bullet 2", ar: "مَاذَا فَعَلْتَ لِنَجَاحِ هَذَا الْمَشْرُوعِ", en: "What you did for the success of this project" },
          { role: "Bullet 3", ar: "رَأْيُ عَائِلَتِكَ فِي الْمَشْرُوعِ", en: "Your family's opinion of the project" },
          { role: "Bullet 4", ar: "كَيْفَ سَتُشَجِّعُ الشَّبَابَ عَلَى الْحِفَاظِ عَلَى الْبِيئَةِ.", en: "How you will encourage young people to protect the environment." },
          { role: "Rule", ar: "بَرِّرْ أَفْكَارَكَ وَآرَاءَكَ.", en: "Justify your ideas and opinions." },
          { role: "Length", ar: "اُكْتُبْ مَا بَيْنَ 130 – 150 كَلِمَةً بِاللُّغَةِ الْعَرَبِيَّةِ.", en: "Write between 130–150 words in Arabic." },
          { role: "Opening", ar: "السَّيِّدُ مُدِيرُ الْبَلَدِيَّةِ الْمُحْتَرَمُ:", en: "Dear Respected Municipality Director (pre-printed):" },
          { role: "Closing", ar: "وَلَكُمْ جَزِيلُ الشُّكْرِ وَالِاحْتِرَامِ", en: "With my deepest thanks and respect (pre-printed)" }
        ],
        registerGuide: "Write a polished <strong>formal letter</strong> to the director of the city council/municipality (pre-printed: <strong>السَّيِّدُ مُدِيرُ الْبَلَدِيَّةِ الْمُحْتَرَمُ:</strong>). Use Higher-tier environmental vocabulary and justify every opinion (بَرِّرْ أَفْكَارَكَ وَآرَاءَكَ).",
        bullets: [
          { heading: "Bullet 1 · Describe the Project", tense: "Present", arPrompt: "وَصْفُ مَشْرُوعِ حِمَايَةِ الْبِيئَةِ", enGuide: "Explain the project's name, goals, and main activities in your city.", ideas: "«مَدِينَتُنَا الْخَضْرَاءُ» — planting trees in public parks, cleaning streets, and placing recycling bins everywhere." },
          { heading: "Bullet 2 · Your Past Contribution", tense: "Past Tense", arPrompt: "مَاذَا فَعَلْتَ لِنَجَاحِ هَذَا الْمَشْرُوعِ", enGuide: "Detail specific actions you took in the past tense.", ideas: "Designed awareness posters, organised volunteer teams at school, planted 50 trees, and collected plastic waste." },
          { heading: "Bullet 3 · Your Family's Opinion", tense: "Present (3rd Person)", arPrompt: "رَأْيُ عَائِلَتِكَ فِي الْمَشْرُوعِ", enGuide: "Report your family's view with reasons (great chance for reported speech!).", ideas: "My parents are proud and believe it reduces pollution and makes our city healthier and cleaner for future generations." },
          { heading: "Bullet 4 · Encouraging Youth", tense: "Future / Conditional", arPrompt: "كَيْفَ سَتُشَجِّعُ الشَّبَابَ عَلَى الْحِفَاظِ عَلَى الْبِيئَةِ", enGuide: "Explain your future strategy to inspire young people.", ideas: "Launch campaigns on social media, hold eco-competitions in schools, and organise monthly clean-up days." }
        ],
        vocab: [
          { ar: "مَشْرُوعُ «مَدِينَتُنَا الْخَضْرَاءُ»", en: "the 'Our Green City' project" },
          { ar: "زِرَاعَةُ الْأَشْجَارِ", en: "planting trees" },
          { ar: "إِعَادَةُ التَّدْوِيرِ", en: "recycling" },
          { ar: "الْحَدُّ مِنَ التَّلَوُّثِ", en: "reducing pollution" },
          { ar: "حَمَلَاتُ التَّوْعِيَةِ الْبِيئِيَّةِ", en: "environmental awareness campaigns" },
          { ar: "الْمُخَلَّفَاتُ الْبِلَاسْتِيكِيَّةُ", en: "plastic waste" },
          { ar: "الْأَجْيَالُ الْقَادِمَةُ", en: "future generations" },
          { ar: "مُسَابَقَاتٌ بِيئِيَّةٌ فِي الْمَدَارِسِ", en: "environmental competitions in schools" },
          { ar: "الْمَسْؤُولِيَّةُ الْمُشْتَرَكَةُ", en: "shared responsibility" }
        ],
        grammar: [
          { title: "Reported Opinion (3rd Person): تَرَى عَائِلَتِي أَنَّ", band: "Band 10–12 LK&A", note: "Bullet 3 asks for your family's opinion — use تَرَى عَائِلَتِي أَنَّ or يَعْتَقِدُ وَالِدَايَ أَنَّ.", ar: "تَرَى عَائِلَتِي أَنَّ هَذَا الْمَشْرُوعَ ضَرُورِيٌّ جِدّاً لِأَنَّهُ يُقَلِّلُ مِنَ التَّلَوُّثِ.", en: "My family sees that this project is very necessary because it reduces pollution." },
          { title: "Conditional Future: إِذَا تَعَاوَنَ الشَّبَابُ ... فَسَنَنْجَحُ", band: "Band 10–12 LK&A", note: "Strong persuasive close for Bullet 4.", ar: "إِذَا تَعَاوَنَ الشَّبَابُ جَمِيعاً، فَسَنَجْعَلُ مَدِينَتَنَا أَكْثَرَ نَظَافَةً وَجَمَالاً.", en: "If all young people cooperate, we will make our city cleaner and more beautiful." },
          { title: "Formal Purpose Opener (أَكْتُبُ إِلَى حَضْرَتِكُمْ لِأُطْلِعَكُمْ عَلَى)", band: "Band 13–16 C&C", note: "Polished formal letter opening addressed to the Municipality Director.", ar: "أَكْتُبُ إِلَى حَضْرَتِكُمْ لِأُطْلِعَكُمْ عَلَى مَشْرُوعِنَا الْجَدِيدِ لِحِمَايَةِ الْبِيئَةِ فِي مَدِينَتِنَا.", en: "I am writing to your excellency to inform you about our new project to protect the environment in our city." },
          { title: "Past Contribution with قُمْتُ بِـ + Verbal Noun", band: "Band 10–12 LK&A", note: "قُمْتُ بِـ (I carried out) + masdar elevates formal narration in Bullet 2.", ar: "لَقَدْ قُمْتُ بِتَنْظِيمِ حَمْلَةِ تَشْجِيرٍ وَتَوْزِيعِ مَنْشُورَاتٍ تَوْعَوِيَّةٍ عَلَى السُّكَّانِ.", en: "I carried out a tree-planting campaign and distributed awareness leaflets to residents." }
        ],
        upgrade: {
          midLabel: "Band 5–8 C&C",
          midAr: "عَائِلَتِي تُحِبُّ الْمَشْرُوعَ لِأَنَّهُ جَيِّدٌ. سَأَطْلُبُ مِنَ الشَّبَابِ تَنْظِيفَ الشَّوَارِعِ.",
          midEn: "My family likes the project because it is good. I will ask young people to clean the streets.",
          midWhy: "Simple vocabulary and minimal justification.",
          topLabel: "Band 13–16 C&C",
          topAr: "تُشِيدُ عَائِلَتِي بِهَذَا الْمَشْرُوعِ كَثِيراً وَتَعْتَقِدُ أَنَّهُ خُطْوَةٌ ضَرُورِيَّةٌ لِلْحَدِّ مِنَ التَّلَوُّثِ وَحِمَايَةِ الْأَجْيَالِ الْقَادِمَةِ. وَفِي الْمُسْتَقْبَلِ، سَأُطْلِقُ حَمْلَةً رَقْمِيَّةً عَبْرَ وَسَائِلِ التَّوَاصُلِ لِتَشْجِيعِ الشَّبَابِ.",
          topEn: "My family greatly praises this project and believes it is a necessary step to reduce pollution and protect future generations. In the future, I will launch a digital campaign on social media to encourage young people.",
          topWhy: "Formal uncommon verb (تُشِيدُ بِـ — praises), reported opinion, abstract environmental lexis, concrete future plan."
        }
      },
      model: {
        wordCount: 132,
        paragraphs: [
          { ar: "السَّيِّدُ مُدِيرُ الْبَلَدِيَّةِ الْمُحْتَرَمُ: تَحِيَّةً طَيِّبَةً وَبَعْدُ،", en: "Respected Municipality Director, kind greetings.", tags: ["Formal Opening"] },
          { ar: "يَسُرُّنِي أَنْ أُطْلِعَ حَضْرَتَكُمْ عَلَى مَشْرُوعِ «مَدِينَتُنَا الْخَضْرَاءُ» الَّذِي أُشَارِكُ فِيهِ مَعَ أَصْدِقَائِي لِحِمَايَةِ الْبِيئَةِ فِي أَحْيَائِنَا. يَهْدِفُ هَذَا الْمَشْرُوعُ التَّطَوُّعِيُّ إِلَى زِرَاعَةِ الْأَشْجَارِ فِي الْحَدَائِقِ الْعَامَّةِ وَنَشْرِ صَنَادِيقِ إِعَادَةِ التَّدْوِيرِ فِي كُلِّ شَارِعٍ لِلْحَدِّ مِنَ التَّلَوُّثِ وَتَحْسِينِ جَوْدَةِ الْهَوَاءِ.", en: "I am pleased to inform you about the 'Our Green City' project in which I participate with my friends to protect the environment in our neighbourhoods. This voluntary project aims to plant trees in public parks and place recycling bins in every street to reduce pollution and improve air quality.", tags: ["Bullet 1", "Formal Register"] },
          { ar: "مِنْ أَجْلِ نَجَاحِ الْمَشْرُوعِ، قُمْتُ الشَّهْرَ الْمَاضِيَ بِتَصْمِيمِ مُلْصَقَاتٍ تَوْعَوِيَّةٍ وَنَظَّمْتُ فَرِيقاً نَشِيطاً مِنَ الْمُتَطَوِّعِينَ، حَيْثُ جَمَعْنَا الْمُخَلَّفَاتِ الْبِلَاسْتِيكِيَّةَ وَزَرَعْنَا خَمْسِينَ شَجَرَةً جَدِيدَةً فِي الْمُتَنَزَّهِ الْمَرْكَزِيِّ.", en: "For the project's success, last month I designed awareness posters and organised an active team of volunteers, where we collected plastic waste and planted fifty new trees in the central park.", tags: ["Bullet 2", "Past Tense + حَيْثُ"] },
          { ar: "تُشِيدُ عَائِلَتِي بِهَذَا الْمَشْرُوعِ كَثِيراً وَتَعْتَقِدُ أَنَّهُ ضَرُورِيٌّ لِلْغَايَةِ، لِأَنَّ حِمَايَةَ الْبِيئَةِ مَسْؤُولِيَّةٌ مُشْتَرَكَةٌ تَضْمَنُ مُسْتَقْبَلاً صِحِّيّاً وَآمِناً لِلْأَجْيَالِ الْقَادِمَةِ، كَمَا يُشَجِّعُنِي وَالِدَايَ عَلَى الِاسْتِمْرَارِ فِيهِ دَائِماً.", en: "My family praises this project greatly and believes it is extremely necessary, because protecting the environment is a shared responsibility that guarantees a healthy and safe future for coming generations, and my parents also encourage me to keep going with it always.", tags: ["Bullet 3", "Reported Opinion"] },
          { ar: "أَمَّا فِي الْمُسْتَقْبَلِ، فَسَأُطْلِقُ حَمَلَاتٍ رَقْمِيَّةً عَبْرَ وَسَائِلِ التَّوَاصُلِ وَسَأُنَظِّمُ مُسَابَقَاتٍ بِيئِيَّةً فِي الْمَدَارِسِ؛ فَإِذَا تَعَاوَنَ الشَّبَابُ جَمِيعاً، فَسَتُصْبِحُ مَدِينَتُنَا أَكْثَرَ نَظَافَةً وَجَمَالاً. أَتَطَلَّعُ إِلَى دَعْمِكُمُ الْكَرِيمِ، وَلَكُمْ جَزِيلُ الشُّكْرِ وَالِاحْتِرَامِ.", en: "As for the future, I will launch digital campaigns on social media and organise environmental competitions in schools; for if all young people cooperate, our city will become cleaner and more beautiful. I look forward to your kind support, with my deepest thanks and respect.", tags: ["Bullet 4", "Conditional Future", "Formal Closing"] }
        ],
        enTranslation: "Respected Municipality Director, kind greetings. I am pleased to inform you about the 'Our Green City' project in which I participate with my friends to protect the environment in our neighbourhoods. This voluntary project aims to plant trees in public parks and place recycling bins in every street to reduce pollution and improve air quality. For the project's success, last month I designed awareness posters and organised an active team of volunteers, where we collected plastic waste and planted fifty new trees in the central park. My family praises this project greatly and believes it is extremely necessary, because protecting the environment is a shared responsibility that guarantees a healthy and safe future for coming generations. As for the future, I will launch digital campaigns on social media and organise environmental competitions in schools; for if all young people cooperate, our city will become cleaner and more beautiful. I look forward to your kind support, with my deepest thanks and respect.",
        bandNote: "Hits 13–16 C&C & 10–12 LK&A: authoritative formal tone, all 4 bullets thoroughly developed & justified, complex clauses (الَّذِي، حَيْثُ، تَعْتَقِدُ أَنَّ، إِذَا...فَسَـ), 135 Arabic words."
      },
      markScheme: {
        summary: "28 marks total: Communication & Content (16 marks) + Linguistic Knowledge & Accuracy (12 marks). Formal register required; approx. 130–150 words; opinions must be justified.",
        grids: [H26_Q2_CC_GRID, H26_Q2_LKA_GRID]
      },
      tip: "<strong>Examiner Tip (Q2a):</strong> Bullet 3 asks for your <strong>family's opinion</strong> (رَأْيُ عَائِلَتِكَ), not just yours! Use 3rd-person verbs like <strong>تَعْتَقِدُ عَائِلَتِي أَنَّ</strong> or <strong>يَرَى وَالِدَايَ أَنَّ</strong> to show accurate verb-subject agreement."
    },

    /* ========================================================================
       QUESTION 2(b) — School trips (28 marks · 130–150 words · Formal Article)
       ======================================================================== */
    {
      id: "q2b",
      group: "Q2",
      shortLabel: "2(b)",
      label: "Question 2(b)",
      marks: 28,
      ao: "AO4 · Writing (16 C&C + 12 LK&A)",
      register: "Formal",
      topicCode: "T3/T5",
      topicName: "School Life · School Trips Article",
      type: "Formal Magazine Article · 130–150 words",
      choiceNote: "Alternative to Question 2(a). In the exam, answer only 2(a) OR 2(b).",
      englishTitle: "School trips",
      wordMin: 130,
      wordMax: 150,
      arScenario: "أَنْتَ تُشَارِكُ فِي رِحْلَةٍ مَدْرَسِيَّةٍ لِلطُّلَّابِ.",
      arTask: "اُكْتُبْ مَقَالاً رَسْمِيّاً لِمَجَلَّةٍ عَرَبِيَّةٍ عَنْ هَذِهِ الرِّحْلَةِ.",
      arBulletIntro: "يَجِبُ أَنْ يَحْتَوِيَ هَذَا الْمَقَالُ عَلَى النِّقَاطِ التَّالِيَةِ:",
      arBullets: [
        "لِمَاذَا اخْتَرْتَ الْمُشَارَكَةَ فِي هَذِهِ الرِّحْلَةِ",
        "الْأَشْيَاءُ الَّتِي تَأْخُذُهَا مَعَكَ فِي الرِّحْلَةِ",
        "أَهَمِّيَّةُ الرِّحْلَاتِ الْمَدْرَسِيَّةِ لِلطُّلَّابِ",
        "النَّشَاطُ الْمَدْرَسِيُّ الَّذِي سَتُشَارِكُ فِيهِ مُسْتَقْبَلاً."
      ],
      arJustify: "بَرِّرْ أَفْكَارَكَ وَآرَاءَكَ.",
      arWordInstruction: "اُكْتُبْ مَا بَيْنَ 130 – 150 كَلِمَةً بِاللُّغَةِ الْعَرَبِيَّةِ.",
      workspaceChecklist: [
        "Formal magazine article title & journalistic tone",
        "B1: Why you chose to join this trip (Past + Reason)",
        "B2: Items you take with you on the trip (Present)",
        "B3: Importance of school trips for students (Analysis)",
        "B4: Future school activity + reason (Future)",
        "Justify opinions + complex structures · 130–150w"
      ],
      plan: {
        targetBand: "Band 13–16 (C&C) + Band 10–12 (LK&A)",
        questionTranslation: [
          { role: "Scenario", ar: "أَنْتَ تُشَارِكُ فِي رِحْلَةٍ مَدْرَسِيَّةٍ لِلطُّلَّابِ.", en: "You are taking part in a school trip for students." },
          { role: "Task", ar: "اُكْتُبْ مَقَالاً رَسْمِيّاً لِمَجَلَّةٍ عَرَبِيَّةٍ عَنْ هَذِهِ الرِّحْلَةِ.", en: "Write a formal article for an Arabic magazine about this trip." },
          { role: "Intro", ar: "يَجِبُ أَنْ يَحْتَوِيَ هَذَا الْمَقَالُ عَلَى النِّقَاطِ التَّالِيَةِ:", en: "This article must include the following points:" },
          { role: "Bullet 1", ar: "لِمَاذَا اخْتَرْتَ الْمُشَارَكَةَ فِي هَذِهِ الرِّحْلَةِ", en: "Why you chose to participate in this trip" },
          { role: "Bullet 2", ar: "الْأَشْيَاءُ الَّتِي تَأْخُذُهَا مَعَكَ فِي الرِّحْلَةِ", en: "The things you take with you on the trip" },
          { role: "Bullet 3", ar: "أَهَمِّيَّةُ الرِّحْلَاتِ الْمَدْرَسِيَّةِ لِلطُّلَّابِ", en: "The importance of school trips for students" },
          { role: "Bullet 4", ar: "النَّشَاطُ الْمَدْرَسِيُّ الَّذِي سَتُشَارِكُ فِيهِ مُسْتَقْبَلاً.", en: "The school activity you will take part in in the future." },
          { role: "Rule", ar: "بَرِّرْ أَفْكَارَكَ وَآرَاءَكَ.", en: "Justify your ideas and opinions." },
          { role: "Length", ar: "اُكْتُبْ مَا بَيْنَ 130 – 150 كَلِمَةً بِاللُّغَةِ الْعَرَبِيَّةِ.", en: "Write between 130–150 words in Arabic." }
        ],
        registerGuide: "Notice this is a <strong>formal magazine article (مَقَالاً رَسْمِيّاً لِمَجَلَّةٍ عَرَبِيَّةٍ)</strong> — NOT a letter! Give it a strong formal headline (e.g. <strong>أَهَمِّيَّةُ الرِّحْلَاتِ الْمَدْرَسِيَّةِ فِي بِنَاءِ شَخْصِيَّةِ الطَّالِبِ</strong>), write in clear, engaging journalistic MSA, and justify every opinion.",
        bullets: [
          { heading: "Bullet 1 · Why You Chose This Trip", tense: "Past + Justification", arPrompt: "لِمَاذَا اخْتَرْتَ الْمُشَارَكَةَ فِي هَذِهِ الرِّحْلَةِ", enGuide: "Explain in the past tense why you signed up for this trip.", ideas: "Historical & cultural trip to museums/castles; wanted to connect textbook lessons to real life and explore with classmates." },
          { heading: "Bullet 2 · What You Take With You", tense: "Present", arPrompt: "الْأَشْيَاءُ الَّتِي تَأْخُذُهَا مَعَكَ فِي الرِّحْلَةِ", enGuide: "List essential items and briefly explain why each is useful.", ideas: "Backpack, camera to document sights, notebook for taking notes, comfortable clothes, water bottle, and healthy snacks." },
          { heading: "Bullet 3 · Importance of School Trips", tense: "Present / Analysis", arPrompt: "أَهَمِّيَّةُ الرِّحْلَاتِ الْمَدْرَسِيَّةِ لِلطُّلَّابِ", enGuide: "Discuss the wider educational, social, and personal benefits of school trips.", ideas: "Broaden horizons, break classroom routine, build independence, teamwork, and lasting friendships." },
          { heading: "Bullet 4 · Future School Activity", tense: "Future Tense", arPrompt: "النَّشَاطُ الْمَدْرَسِيُّ الَّذِي سَتُشَارِكُ فِيهِ مُسْتَقْبَلاً", enGuide: "Name a future school club/activity you will join and justify why.", ideas: "The school debate/journalism club or science exhibition next term to strengthen confidence and public speaking." }
        ],
        vocab: [
          { ar: "الرِّحْلَاتُ الْمَدْرَسِيَّةُ", en: "school trips" },
          { ar: "تَوْسِيعُ الْآفَاقِ الْمَعْرِفِيَّةِ", en: "broadening intellectual horizons" },
          { ar: "كِسْرُ الرُّوتِينِ الدِّرَاسِيِّ", en: "breaking the study routine" },
          { ar: "رَبْطُ الدِّرَاسَةِ بِالْوَاقِعِ", en: "linking study to real life" },
          { ar: "حَقِيبَةُ ظَهْرٍ وَدَفْتَرُ مُلَاحَظَاتٍ", en: "backpack and notebook" },
          { ar: "تَوْثِيقُ اللَّحَظَاتِ الْمُمَيَّزَةِ", en: "documenting special moments" },
          { ar: "الِاعْتِمَادُ عَلَى النَّفْسِ", en: "self-reliance / independence" },
          { ar: "نَادِي الصَّحَافَةِ / الْمُنَاظَرَةِ", en: "journalism / debate club" },
          { ar: "مَهَارَاتُ التَّعْبِيرِ وَالْإِقْنَاعِ", en: "expression and persuasion skills" }
        ],
        grammar: [
          { title: "Article Framing: مِمَّا لَا شَكَّ فِيهِ أَنَّ", band: "Band 13–16 C&C", note: "Authentic journalistic Arabic for opening an analytical paragraph.", ar: "مِمَّا لَا شَكَّ فِيهِ أَنَّ الرِّحْلَاتِ الْمَدْرَسِيَّةَ تَلْعَبُ دَوْراً مِحْوَرِيّاً فِي تَعْلِيمِ الطُّلَّابِ.", en: "Undoubtedly, school trips play a pivotal role in educating students." },
          { title: "Not Only ... But Also: لَا تَقْتَصِرُ عَلَى ... بَلْ", band: "Band 10–12 LK&A", note: "A standout Higher-tier formal article structure.", ar: "لَا تَقْتَصِرُ فَائِدَةُ الرِّحْلَاتِ عَلَى التَّرْفِيهِ فَحَسْبُ، بَلْ تُعَزِّزُ أَيْضاً الِاعْتِمَادَ عَلَى النَّفْسِ.", en: "The benefit of trips is not limited to entertainment only, but also strengthens self-reliance." },
          { title: "Past Reflection with لَنْ أَنْسَى أَبَداً", band: "Band 10–12 LK&A", note: "Memorable transition into your past school trip in Bullet 2.", ar: "لَنْ أَنْسَى أَبَداً رِحْلَتَنَا الْمَدْرَسِيَّةَ إِلَى الْمَتْحَفِ التَّارِيخِيِّ، حَيْثُ تَعَلَّمْنَا الْكَثِيرَ.", en: "I will never forget our school trip to the historical museum, where we learned a great deal." },
          { title: "Future Recommendation (أَقْتَرِحُ أَنْ نُنَظِّمَ)", band: "Band 13–16 C&C", note: "Strong formal suggestion structure for Bullet 4 in an educational article.", ar: "فِي الْمُسْتَقْبَلِ، أَقْتَرِحُ أَنْ تُنَظِّمَ مَدْرَسَتُنَا رِحْلَةً عِلْمِيَّةً إِلَى مَرْكَزِ الْفَضَاءِ.", en: "In the future, I suggest that our school organise a science trip to the space centre." }
        ],
        upgrade: {
          midLabel: "Band 5–8 C&C",
          midAr: "الرِّحْلَاتُ الْمَدْرَسِيَّةُ مُهِمَّةٌ لِأَنَّ الطُّلَّابَ يَسْتَمْتِعُونَ وَيَتَعَلَّمُونَ أَشْيَاءَ جَدِيدَةً.",
          midEn: "School trips are important because students enjoy themselves and learn new things.",
          midWhy: "Valid but predictable; lacks journalistic style and abstract vocabulary.",
          topLabel: "Band 13–16 C&C",
          topAr: "مِمَّا لَا شَكَّ فِيهِ أَنَّ الرِّحْلَاتِ الْمَدْرَسِيَّةَ لَا تَقْتَصِرُ عَلَى التَّرْفِيهِ فَحَسْبُ، بَلْ تُسْهِمُ أَيْضاً فِي تَوْسِيعِ آفَاقِ الطُّلَّابِ وَتَعْزِيزِ الِاعْتِمَادِ عَلَى النَّفْسِ وَرُوحِ الْفَرِيقِ.",
          topEn: "Undoubtedly, school trips are not limited to entertainment only, but also contribute to broadening students' horizons and strengthening self-reliance and team spirit.",
          topWhy: "Magazine-article register, complex negative-contrast clause, high-band abstract vocabulary."
        }
      },
      model: {
        wordCount: 131,
        paragraphs: [
          { ar: "الرِّحْلَاتُ الْمَدْرَسِيَّةُ: تَعَلُّمٌ مُلْهِمٌ خَارِجَ أَسْوَارِ الصَّفِّ", en: "School Trips: Inspiring Learning Beyond the Classroom Walls", tags: ["Article Headline"] },
          { ar: "اِخْتَرْتُ الْمُشَارَكَةَ فِي هَذِهِ الرِّحْلَةِ الثَّقَافِيَّةِ الْمُمَيَّزَةِ لِأَنَّهَا تُمَثِّلُ فُرْصَةً ذَهَبِيَّةً لِرَبْطِ دُرُوسِ التَّارِيخِ وَالْجُغْرَافِيَا بِالْوَاقِعِ، كَمَا أَنَّنِي أَرْغَبُ فِي اسْتِكْشَافِ الْمَتَاحِفِ الْعَرِيقَةِ وَتَبَادُلِ الْمَعْرِفَةِ مَعَ زُمَلَائِي وَمُعَلِّمِيَّ.", en: "I chose to participate in this special cultural trip because it represents a golden opportunity to connect history and geography lessons with real life, and I also wish to explore historic museums and exchange knowledge with my classmates and teachers.", tags: ["Bullet 1", "Past + Justified Reason"] },
          { ar: "عِنْدَ الِاسْتِعْدَادِ لِلرِّحْلَةِ، آخُذُ مَعِي حَقِيبَةَ ظَهْرٍ تَحْتَوِي عَلَى كَامِيرَا رَقْمِيَّةٍ لِتَوْثِيقِ الْمَعَالِمِ الْأَثَرِيَّةِ، وَدَفْتَرِ مُلَاحَظَاتٍ وَقَلَمٍ لِتَسْجِيلِ الْمَعْلُومَاتِ الْمُهِمَّةِ، بِالْإِضَافَةِ إِلَى مَلَابِسَ مُرِيحَةٍ وَحِذَاءٍ رِيَاضِيٍّ وَزُجَاجَةِ مَاءٍ وَوَجَبَاتٍ خَفِيفَةٍ صِحِّيَّةٍ.", en: "When preparing for the trip, I take with me a backpack containing a digital camera to document the historical landmarks, a notebook and pen to record important information, in addition to comfortable clothes, sports shoes, a water bottle, and healthy light snacks.", tags: ["Bullet 2", "Present + بِالْإِضَافَةِ إِلَى"] },
          { ar: "مِمَّا لَا شَكَّ فِيهِ أَنَّ الرِّحْلَاتِ الْمَدْرَسِيَّةَ لَا تَقْتَصِرُ عَلَى التَّرْفِيهِ فَحَسْبُ، بَلْ تُسْهِمُ أَيْضاً فِي تَوْسِيعِ آفَاقِ الطُّلَّابِ وَكَسْرِ الرُّوتِينِ الدِّرَاسِيِّ وَتَعْزِيزِ الِاعْتِمَادِ عَلَى النَّفْسِ وَرُوحِ التَّعَاوُنِ، مِمَّا يَتْرُكُ ذِكْرَيَاتٍ جَمِيلَةً لَا تُنْسَى فِي نُفُوسِهِمْ.", en: "Undoubtedly, school trips are not limited to entertainment only, but also contribute to broadening students' horizons, breaking the study routine, and strengthening self-reliance and the spirit of cooperation, leaving unforgettable beautiful memories in their hearts.", tags: ["Bullet 3", "لَا تَقْتَصِرُ ... بَلْ"] },
          { ar: "أَمَّا مُسْتَقْبَلاً، فَسَأُشَارِكُ فِي نَادِي الصَّحَافَةِ الْمَدْرَسِيِّ لِتَطْوِيرِ مَهَارَاتِي فِي الْكِتَابَةِ وَالْبَحْثِ وَمُشَارَكَةِ تَجَارِبِي الْمُفِيدَةِ مَعَ الْآخَرِينَ. وَخِتَاماً، أَنْصَحُ كُلَّ طَالِبٍ بِالْمُشَارَكَةِ فِي مِثْلِ هَذِهِ الرِّحْلَاتِ الرَّائِعَةِ!", en: "As for the future, I will take part in the school journalism club to develop my writing and research skills and share my useful experiences with others. In conclusion, I advise every student to participate in such wonderful trips!", tags: ["Bullet 4", "Future + Purpose"] }
        ],
        enTranslation: "School Trips: Inspiring Learning Beyond the Classroom Walls. I chose to participate in this special cultural trip because it represents a golden opportunity to connect history and geography lessons with real life, and I also wish to explore historic museums and exchange knowledge with my classmates and teachers. When preparing for the trip, I take with me a backpack containing a digital camera to document the historical landmarks, a notebook and pen to record important information, in addition to comfortable clothes, sports shoes, a water bottle, and healthy light snacks. Undoubtedly, school trips are not limited to entertainment only, but also contribute to broadening students' horizons, breaking the study routine, and strengthening self-reliance and the spirit of cooperation. As for the future, I will take part in the school journalism club to develop my writing and research skills and share my useful experiences with others. In conclusion, I advise every student to participate in such wonderful trips!",
        bandNote: "Hits 13–16 C&C & 10–12 LK&A: authentic formal magazine article with headline (no letter sign-off), all 4 bullets developed & justified, complex clauses & elevated vocabulary, 135 Arabic words."
      },
      markScheme: {
        summary: "28 marks total: Communication & Content (16 marks) + Linguistic Knowledge & Accuracy (12 marks). Formal article register required; approx. 130–150 words; opinions must be justified.",
        grids: [H26_Q2_CC_GRID, H26_Q2_LKA_GRID]
      },
      tip: "<strong>Examiner Tip (Q2b):</strong> Don't accidentally write 'Dear Sir' — the prompt asks for a <strong>formal magazine article (مَقَالاً رَسْمِيّاً لِمَجَلَّةٍ)</strong>! Start with a crisp article title and write for magazine readers."
    },

    /* ========================================================================
       QUESTION 3 — Translation: The history teacher (12 marks · Compulsory)
       ======================================================================== */
    {
      id: "q3",
      group: "Q3",
      groupTitle: "Question 3 · Translation into Arabic (Compulsory)",
      groupSub: "12 marks · Approx. 15 minutes",
      shortLabel: "Q3",
      label: "Question 3",
      marks: 12,
      ao: "AO4 · Translation (C&C + LK&A)",
      register: "Standard MSA",
      topicCode: "T3/T2",
      topicName: "Education & Travel · The History Teacher",
      type: "Translation (EN → AR) · 12 marks",
      isTranslation: true,
      englishTitle: "The history teacher",
      arInstruction: "تَرْجِمِ الْقِطْعَةَ التَّالِيَةَ إِلَى اللُّغَةِ الْعَرَبِيَّةِ:",
      enPassage: "Omar is a history teacher at the University of Cairo in Egypt. He likes his job and finds teaching very enjoyable. Last year, he worked hard to help students pass their exams. Next summer, he will take them by train to the south of the country to visit the famous historical attractions.",
      workspaceChecklist: [
        "S1: Omar is a history teacher at the University of Cairo in Egypt.",
        "S2: He likes his job and finds teaching very enjoyable.",
        "S3: Last year, he worked hard to help students pass their exams. (Past)",
        "S4: Next summer, he will take them by train to the south of the country to visit the famous historical attractions. (Future)"
      ],
      plan: {
        targetBand: "Band 10–12 (Full meaning + Consistent accuracy)",
        questionTranslation: [
          { role: "Task", ar: "تَرْجِمِ الْقِطْعَةَ التَّالِيَةَ إِلَى اللُّغَةِ الْعَرَبِيَّةِ:", en: "Translate the following passage into Arabic:" },
          { role: "Clause 1", ar: "عُمَرُ هُوَ مُدَرِّسُ تَارِيخٍ فِي جَامِعَةِ الْقَاهِرَةِ فِي مِصْرَ.", en: "Omar is a history teacher at the University of Cairo in Egypt." },
          { role: "Clause 2", ar: "يُحِبُّ وَظِيفَتَهُ وَيَجِدُ التَّدْرِيسَ مُمْتِعاً لِلْغَايَةِ.", en: "He likes his job and finds teaching very enjoyable." },
          { role: "Clause 3", ar: "فِي الْعَامِ الْمَاضِي، عَمِلَ بِجِدٍّ لِمُسَاعَدَةِ الطُّلَّابِ عَلَى النَّجَاحِ فِي امْتِحَانَاتِهِمْ.", en: "Last year, he worked hard to help students pass their exams." },
          { role: "Clause 4", ar: "وَفِي الصَّيْفِ الْمُقْبِلِ، سَيَأْخُذُهُمْ بِالْقِطَارِ إِلَى جَنُوبِ الْبِلَادِ لِزِيَارَةِ الْمَعَالِمِ التَّارِيخِيَّةِ الشَّهِيرَةِ.", en: "Next summer, he will take them by train to the south of the country to visit the famous historical attractions." }
        ],
        registerGuide: "Translate cleanly across all <strong>three time frames</strong>: Present (يُحِبُّ / يَجِدُ) → Past (عَمِلَ بِجِدٍّ) → Future (سَيَأْخُذُهُمْ). Notice the non-human plural agreement at the end: <strong>الْمَعَالِمِ التَّارِيخِيَّةِ الشَّهِيرَةِ</strong> (both adjectives feminine singular!).",
        bullets: [
          { heading: "Sentence 1 · Omar in Cairo", tense: "Present", arPrompt: "عُمَرُ هُوَ مُدَرِّسُ تَارِيخٍ فِي جَامِعَةِ الْقَاهِرَةِ فِي مِصْرَ.", enGuide: "\"Omar is a history teacher at the University of Cairo in Egypt.\"", ideas: "Idafa: مُدَرِّسُ تَارِيخٍ (history teacher) and جَامِعَةِ الْقَاهِرَةِ (University of Cairo). Omar = عُمَرُ." },
          { heading: "Sentence 2 · Liking Teaching", tense: "Present", arPrompt: "يُحِبُّ وَظِيفَتَهُ وَيَجِدُ التَّدْرِيسَ مُمْتِعاً لِلْغَايَةِ.", enGuide: "\"He likes his job and finds teaching very enjoyable.\"", ideas: "Finds = يَجِدُ (or يَرَى). Teaching = التَّدْرِيسَ / التَّعْلِيمَ. Very enjoyable = مُمْتِعاً جِدّاً / لِلْغَايَةِ." },
          { heading: "Sentence 3 · Helping Students Pass", tense: "Past Tense", arPrompt: "فِي الْعَامِ الْمَاضِي، عَمِلَ بِجِدٍّ لِمُسَاعَدَةِ الطُّلَّابِ عَلَى النَّجَاحِ فِي امْتِحَانَاتِهِمْ.", enGuide: "\"Last year, he worked hard to help students pass their exams.\"", ideas: "Worked hard = عَمِلَ بِجِدٍّ (or بِاجْتِهَادٍ). To help ... pass = لِمُسَاعَدَةِ الطُّلَّابِ عَلَى النَّجَاحِ فِي." },
          { heading: "Sentence 4 · Next Summer Trip", tense: "Future Tense", arPrompt: "وَفِي الصَّيْفِ الْمُقْبِلِ، سَيَأْخُذُهُمْ بِالْقِطَارِ إِلَى جَنُوبِ الْبِلَادِ لِزِيَارَةِ الْمَعَالِمِ التَّارِيخِيَّةِ الشَّهِيرَةِ.", enGuide: "\"Next summer, he will take them by train to the south of the country to visit the famous historical attractions.\"", ideas: "Will take them = سَيَأْخُذُهُمْ. By train = بِالْقِطَارِ. South of the country = جَنُوبِ الْبِلَادِ. Historical attractions = الْمَعَالِمِ التَّارِيخِيَّةِ الشَّهِيرَةِ." }
        ],
        vocab: [
          { ar: "مُدَرِّسُ تَارِيخٍ", en: "a history teacher" },
          { ar: "جَامِعَةُ الْقَاهِرَةِ", en: "the University of Cairo" },
          { ar: "يَجِدُ التَّدْرِيسَ مُمْتِعاً لِلْغَايَةِ", en: "finds teaching very enjoyable" },
          { ar: "فِي الْعَامِ الْمَاضِي", en: "last year" },
          { ar: "عَمِلَ بِجِدٍّ", en: "he worked hard" },
          { ar: "النَّجَاحُ فِي امْتِحَانَاتِهِمْ", en: "passing their exams" },
          { ar: "فِي الصَّيْفِ الْمُقْبِلِ", en: "next summer" },
          { ar: "سَيَأْخُذُهُمْ بِالْقِطَارِ", en: "he will take them by train" },
          { ar: "جَنُوبُ الْبِلَادِ", en: "the south of the country" },
          { ar: "الْمَعَالِمُ التَّارِيخِيَّةُ الشَّهِيرَةُ", en: "the famous historical attractions" }
        ],
        grammar: [
          { title: "Double-Object Verb يَجِدُ (Finds X to be Y)", band: "Band 10–12 Accuracy", note: "يَجِدُ takes two accusative (مَنْصُوب) objects: التَّدْرِيسَ مُمْتِعاً.", ar: "يُحِبُّ وَظِيفَتَهُ وَيَجِدُ التَّدْرِيسَ مُمْتِعاً لِلْغَايَةِ.", en: "He likes his job and finds teaching very enjoyable." },
          { title: "Future Verb + Attached Object Pronoun (سَيَأْخُذُهُمْ)", band: "Band 10–12 Accuracy", note: "Attach ـهُمْ (them) directly onto the future verb سَيَأْخُذُ.", ar: "وَفِي الصَّيْفِ الْمُقْبِلِ، سَيَأْخُذُهُمْ بِالْقِطَارِ إِلَى جَنُوبِ الْبِلَادِ.", en: "And next summer, he will take them by train to the south of the country." },
          { title: "Past Passive / Experience (دَرَسَ ... ثُمَّ أَصْبَحَ)", band: "Band 10–12 Accuracy", note: "Sequence past events cleanly with ثُمَّ (then) and أَصْبَحَ (he became) + accusative predicate.", ar: "دَرَسَ التَّارِيخَ فِي الْجَامِعَةِ ثُمَّ أَصْبَحَ مُعَلِّماً فِي مَدْرَسَةٍ ثَانَوِيَّةٍ.", en: "He studied history at university and then became a teacher in a secondary school." },
          { title: "Present Habitual + Idafa (يَشْرَحُ دُرُوسَ التَّارِيخِ)", band: "Band 10–12 Accuracy", note: "Keep the first noun of an Idafa indefinite (دُرُوسَ التَّارِيخِ — history lessons).", ar: "يَشْرَحُ دُرُوسَ التَّارِيخِ بِطَرِيقَةٍ شَيِّقَةٍ وَسَهْلَةٍ لِجَمِيعِ الطُّلَّابِ.", en: "He explains history lessons in an interesting and easy way for all students." }
        ],
        upgrade: {
          midLabel: "Band 4–6 (Literal / Errors)",
          midAr: "عُمَرُ مُدَرِّسُ التَّارِيخِ. يَعْمَلُ كَثِيراً لِمُسَاعَدَةِ الطُّلَّابِ. يَأْخُذُهُمْ إِلَى جَنُوبٍ لِزِيَارَةِ أَمَاكِنَ تَارِيخِيِّينَ.",
          midEn: "Omar is a history teacher. He works a lot to help students. He takes them to a south to visit historical (wrong plural) places.",
          midWhy: "Wrong tenses (present instead of past & future), missing 'by train' / 'Cairo' / 'famous', and wrong plural agreement (تَارِيخِيِّينَ).",
          topLabel: "Band 10–12 (Official Standard)",
          topAr: "فِي الْعَامِ الْمَاضِي، عَمِلَ بِجِدٍّ لِمُسَاعَدَةِ الطُّلَّابِ عَلَى النَّجَاحِ فِي امْتِحَانَاتِهِمْ. وَفِي الصَّيْفِ الْمُقْبِلِ، سَيَأْخُذُهُمْ بِالْقِطَارِ إِلَى جَنُوبِ الْبِلَادِ لِزِيَارَةِ الْمَعَالِمِ التَّارِيخِيَّةِ الشَّهِيرَةِ.",
          topEn: "Last year, he worked hard to help students pass their exams. And next summer, he will take them by train to the south of the country to visit the famous historical landmarks.",
          topWhy: "Exact past & future tense accuracy, complete meaning with zero omissions, correct non-human plural agreement."
        }
      },
      model: {
        wordCount: 38,
        paragraphs: [
          { ar: "عُمَرُ هُوَ مُدَرِّسُ تَارِيخٍ فِي جَامِعَةِ الْقَاهِرَةِ فِي مِصْرَ.", en: "Omar is a history teacher at the University of Cairo in Egypt.", tags: ["Sentence 1", "Idafa"] },
          { ar: "يُحِبُّ وَظِيفَتَهُ وَيَجِدُ التَّدْرِيسَ مُمْتِعاً لِلْغَايَةِ.", en: "He likes his job and finds teaching very enjoyable.", tags: ["Sentence 2", "Present"] },
          { ar: "فِي الْعَامِ الْمَاضِي، عَمِلَ بِجِدٍّ لِمُسَاعَدَةِ الطُّلَّابِ عَلَى النَّجَاحِ فِي امْتِحَانَاتِهِمْ.", en: "Last year, he worked hard to help students pass their exams.", tags: ["Sentence 3", "Past Tense"] },
          { ar: "وَفِي الصَّيْفِ الْمُقْبِلِ، سَيَأْخُذُهُمْ بِالْقِطَارِ إِلَى جَنُوبِ الْبِلَادِ لِزِيَارَةِ الْمَعَالِمِ التَّارِيخِيَّةِ الشَّهِيرَةِ.", en: "Next summer, he will take them by train to the south of the country to visit the famous historical attractions.", tags: ["Sentence 4", "Future + Pronoun"] }
        ],
        enTranslation: "Omar is a history teacher at the University of Cairo in Egypt. He likes his job and finds teaching very enjoyable. Last year, he worked hard to help students pass their exams. Next summer, he will take them by train to the south of the country to visit the famous historical attractions.",
        bandNote: "Based directly on the official Pearson Edexcel Summer 2026 1AA0/4H Mark Scheme example response (pages 13–14), fully vocalised."
      },
      markScheme: {
        summary: "12 marks total: assesses both Communication & Content and Linguistic Knowledge & Accuracy across the whole paragraph. Official accepted alternatives: مُدَرِّس (مُعَلِّم / أُسْتَاذ / مُحَاضِر) · وَظِيفَتُهُ (عَمَلُهُ / شُغْلُهُ / مِهْنَتُهُ) · يَجِدُ (يَرَى / يَعْتَقِدُ) · لِلْغَايَةِ (جِدّاً / كَثِيراً) · الْمُقْبِلِ (الْقَادِمِ) · الْمَعَالِمِ التَّارِيخِيَّةِ الشَّهِيرَةِ (الْأَمَاكِنِ / الْمَنَاطِقِ التَّارِيخِيَّةِ الْمَشْهُورَةِ).",
        grids: [H26_Q3_TRANS_GRID],
        officialExampleAr: "عُمَرُ هُوَ مُدَرِّسُ تَارِيخٍ فِي جَامِعَةِ الْقَاهِرَةِ فِي مِصْرَ. يُحِبُّ وَظِيفَتَهُ وَيَجِدُ التَّدْرِيسَ مُمْتِعاً لِلْغَايَةِ. فِي الْعَامِ الْمَاضِي، عَمِلَ بِجِدٍّ لِمُسَاعَدَةِ الطُّلَّابِ عَلَى النَّجَاحِ فِي امْتِحَانَاتِهِمْ. وَفِي الصَّيْفِ الْمُقْبِلِ، سَيَأْخُذُهُمْ بِالْقِطَارِ إِلَى جَنُوبِ الْبِلَادِ لِزِيَارَةِ الْمَعَالِمِ التَّارِيخِيَّةِ الشَّهِيرَةِ."
      },
      tip: "<strong>Examiner Tip (Q3):</strong> Check every tense marker and pronoun: <strong>يُحِبُّ / يَجِدُ</strong> (present) → <strong>عَمِلَ</strong> (past) → <strong>سَيَأْخُذُهُمْ</strong> (future + 'them'). Remember <strong>الْمَعَالِمِ التَّارِيخِيَّةِ الشَّهِيرَةِ</strong> takes feminine singular adjectives!"
    }
  ]
};
