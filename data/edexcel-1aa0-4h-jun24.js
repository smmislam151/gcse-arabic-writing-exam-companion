/* ============================================================================
   Pearson Edexcel GCSE (9–1) Arabic — 1AA0/4H (Higher Tier) — Summer 2024
   Full Paper Replication, Guided Band Planning, Vocab/Grammar, Models & MS
   ============================================================================ */

const H24_Q1_CC_GRID = {
  title: "Question 1: Communication and Content Mark Grid — Higher Tier (12 marks)",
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
        <li>Some effective adaptation of language to narrate and inform; attempts are made to interest and give convincing personal opinions which are occasionally successful.</li>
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
        <li><strong>Appropriate use of informal register and style throughout</strong>, with minimal inconsistency.</li>
      </ul>`
    }
  ]
};

const H24_Q1_LKA_GRID = {
  title: "Question 1: Linguistic Knowledge and Accuracy Mark Grid — Higher Tier (8 marks)",
  bands: [
    { mark: "0", descHTML: "No rewardable material." },
    {
      mark: "1–2",
      descHTML: `<ul>
        <li>Uses straightforward grammatical structures, some repetition; brief, simple sentences, limited linking.</li>
        <li>Variable accuracy with language and structures, variable success referring to past, present and future; often errors prevent meaning.</li>
      </ul>`
    },
    {
      mark: "3–4",
      descHTML: `<ul>
        <li>Uses mostly straightforward grammatical structures, occasional repetition; occasionally extended sentences with familiar conjunctions.</li>
        <li>Some accurate language and structures, some successful references to past, present and future; often errors hinder clarity.</li>
      </ul>`
    },
    {
      mark: "5–6",
      descHTML: `<ul>
        <li>Different examples of straightforward grammatical structures; some extended sentences linked with familiar conjunctions.</li>
        <li>Frequently accurate language and structures, mostly successful references to past, present and future; sometimes errors hinder clarity.</li>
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

const H24_Q2_CC_GRID = {
  title: "Question 2: Communication and Content Mark Grid — Higher Tier (16 marks)",
  bands: [
    { mark: "0", descHTML: "No rewardable material." },
    {
      mark: "1–4",
      descHTML: `<ul>
        <li>Communicates occasionally detailed information relevant to the task with occasionally effective development.</li>
        <li>Some effective adaptation of language to narrate, inform, interest/convince; occasional justification.</li>
        <li>Appropriate use of register and style with the occasional inconsistency.</li>
      </ul>`
    },
    {
      mark: "5–8",
      descHTML: `<ul>
        <li>Communicates some detailed information relevant to the task, frequently effective development of key points and ideas.</li>
        <li>Frequently effective adaptation of language to narrate, inform, interest/convince; some opinions justified; some uncommon language.</li>
        <li>Appropriate use of register and style with few inconsistencies.</li>
      </ul>`
    },
    {
      mark: "9–12",
      descHTML: `<ul>
        <li>Communicates detailed information relevant to the task, with mostly effective development of key points and ideas.</li>
        <li>Mostly effective adaptation of language; creative use of language to express a range of individual thoughts, most justified; frequent uncommon language.</li>
        <li>Predominantly appropriate use of register and style.</li>
      </ul>`
    },
    {
      mark: "13–16",
      descHTML: `<ul>
        <li><strong>Communicates detailed information relevant to the task, with consistently effective development of key points and ideas</strong> (all 4 bullets covered).</li>
        <li><strong>Consistently effective adaptation of language</strong> to narrate, inform, interest/convince.</li>
        <li><strong>Creative use of language to express and fully justify a wide range of individual thoughts, ideas and points of view;</strong> wide variety of vocabulary and expression, many examples of uncommon language.</li>
        <li><strong>Consistent use of appropriate formal register and style throughout.</strong></li>
      </ul>`
    }
  ]
};

const H24_Q2_LKA_GRID = {
  title: "Question 2: Linguistic Knowledge and Accuracy Mark Grid — Higher Tier (12 marks)",
  bands: [
    { mark: "0", descHTML: "No rewardable material." },
    {
      mark: "1–3",
      descHTML: `<ul>
        <li>Uses a variety of mainly straightforward grammatical structures, occasional repetitive complex language; occasional sequences of fluent writing.</li>
        <li>Some successful references to past, present and future; errors sometimes hinder clarity.</li>
      </ul>`
    },
    {
      mark: "4–6",
      descHTML: `<ul>
        <li>Some variation of grammatical structures, including some repetitive complex language; prolonged sequences of fluent writing.</li>
        <li>Frequently successful references to past, present and future; errors occasionally hinder clarity.</li>
      </ul>`
    },
    {
      mark: "7–9",
      descHTML: `<ul>
        <li>Uses a variety of grammatical structures, including some different examples of complex language; predominantly fluent response.</li>
        <li>Mostly successful references to past, present and future; errors rarely hinder clarity.</li>
      </ul>`
    },
    {
      mark: "10–12",
      descHTML: `<ul>
        <li><strong>Uses a wide variety of grammatical structures, including complex language.</strong></li>
        <li><strong>Fluent response throughout with extended, well-linked sentences.</strong></li>
        <li><strong>Consistently accurate language and structures, consistently successful references to past, present and future events;</strong> any errors do not hinder clarity.</li>
      </ul>`
    }
  ]
};

const H24_Q3_TRANS_GRID = {
  title: "Question 3: Translation Mark Grid — Higher Tier (12 marks)",
  bands: [
    { mark: "0", descHTML: "No rewardable material." },
    {
      mark: "1–3",
      descHTML: `<ul>
        <li>Meaning of some individual words or phrases is conveyed; frequent omissions/incorrectly communicated words and phrases/mother-tongue interference.</li>
        <li>Some straightforward structures are accurate but regular errors prevent meaning of individual phrases/sentences being conveyed.</li>
      </ul>`
    },
    {
      mark: "4–6",
      descHTML: `<ul>
        <li>The meaning of the passage is partially communicated, some words and phrases are omitted/incorrectly communicated.</li>
        <li>Language and structures are accurate in some phrases and sentences but some errors prevent meaning being conveyed.</li>
      </ul>`
    },
    {
      mark: "7–9",
      descHTML: `<ul>
        <li>The meaning of the passage is mostly communicated, occasional words are omitted/incorrectly communicated.</li>
        <li>Mostly accurate language and structures; errors occur that occasionally hinder clarity and in rare instances prevent meaning being conveyed.</li>
      </ul>`
    },
    {
      mark: "10–12",
      descHTML: `<ul>
        <li><strong>The meaning of the passage is fully communicated.</strong></li>
        <li><strong>Consistently accurate language and structures,</strong> any errors do not hinder clarity.</li>
      </ul>`
    }
  ]
};

window.PAPER_DATA = {
  id: "edexcel-1aa0-4h-jun24",
  board: "Pearson Edexcel",
  title: "GCSE Arabic — Paper 4: Writing in Arabic (Higher Tier)",
  code: "1AA0/4H",
  series: "Summer 2024",
  examDate: "Thursday 23 May 2024 · Afternoon · Time allowed: 1 hour 25 minutes · No dictionary",
  refCode: "P75328RA / 1AA0_4H_2406_MS",
  totalMarks: 60,

  aoBreakdown: [
    { id: "Q1", label: "Q1 · Informal Writing (80–90w)", sub: "C&C 12m + LK&A 8m · Choose 1(a) or 1(b)", marks: 20, pct: 33 },
    { id: "Q2", label: "Q2 · Formal Writing (130–150w)", sub: "C&C 16m + LK&A 12m · Choose 2(a) or 2(b)", marks: 28, pct: 47 },
    { id: "Q3", label: "Q3 · Translation (EN → AR)", sub: "Combined C&C & LK&A · Approx. 15 mins", marks: 12, pct: 20 }
  ],

  topicBreakdown: [
    { code: "T1", name: "Identity & Culture (Tech Advert / Qatar Party)", questions: "Q1(a) or Q1(b)", marks: 20, pct: 33 },
    { code: "T1/T5", name: "Sport & Volunteering (Swimming / Care Home)", questions: "Q2(a) or Q2(b)", marks: 28, pct: 47 },
    { code: "T5", name: "Environment (Making Our Town Greener)", questions: "Q3 (Compulsory)", marks: 12, pct: 20 }
  ],

  questions: [
    /* ========================================================================
       QUESTION 1(a) — Selling your mobile phone (20 marks · 80–90 words)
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
      topicName: "Identity & Culture · Technology Advert",
      type: "Informal Online Advert · 80–90 words",
      choiceNote: "Choose either Question 1(a) or Question 1(b). Both options are included below for full revision.",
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
        registerGuide: "Write an engaging, <strong>informal online advert</strong> (e.g. مَرْحَباً بِالْجَمِيعِ! فُرْصَةٌ رَائِعَةٌ لِلْبَيْعِ!). Appeal directly to potential buyers, give persuasive details, and cover past, present, and future tenses.",
        bullets: [
          {
            heading: "Bullet 1 · Description & Condition",
            tense: "Present Tense",
            arPrompt: "صِفْ هَاتِفَكَ النَّقَّالَ وَحَالَتَهُ لِلِاسْتِعْمَالِ",
            enGuide: "Describe colour, screen, camera, battery, and working condition.",
            ideas: "Black modern smartphone, clear large screen, strong battery, excellent camera; works like new with zero scratches."
          },
          {
            heading: "Bullet 2 · Price",
            tense: "Present + Persuasion",
            arPrompt: "بِكَمْ تُرِيدُ أَنْ تَبِيعَ هَذَا الْهَاتِفَ",
            enGuide: "Give a clear price and explain why it's a great bargain.",
            ideas: "Selling for 200 pounds (مِائَتَيْ جُنَيْهٍ) — reasonable price compared to new phones, and includes the original charger."
          },
          {
            heading: "Bullet 3 · Where You Bought It",
            tense: "Past Tense",
            arPrompt: "مِنْ أَيْنَ اشْتَرَيْتَهُ",
            enGuide: "Narrate in the past tense where and when you bought it.",
            ideas: "Bought it last year from a well-known electronics shop in the city centre and kept it carefully."
          },
          {
            heading: "Bullet 4 · Delivery / Sending",
            tense: "Future Tense",
            arPrompt: "كَيْفَ سَتُرْسِلُ الْهَاتِفَ لِلشَّخْصِ الَّذِي يُرِيدُ شِرَاءَهُ",
            enGuide: "Explain in the future tense how you will deliver or post it safely.",
            ideas: "I will pack it carefully in its original box and send it via fast registered post (الْبَرِيدِ السَّرِيعِ), or hand it over in person."
          }
        ],
        vocab: [
          { ar: "فُرْصَةٌ رَائِعَةٌ لِلْبَيْعِ", en: "a great opportunity for sale" },
          { ar: "هَاتِفٌ ذَكِيٌّ حَدِيثٌ", en: "a modern smartphone" },
          { ar: "فِي حَالَةٍ مُمْتَازَةٍ", en: "in excellent condition" },
          { ar: "كَالْجَدِيدِ تَمَاماً", en: "just like new" },
          { ar: "بَطَّارِيَّةٌ قَوِيَّةٌ وَشَاشَةٌ وَاضِحَةٌ", en: "strong battery and clear screen" },
          { ar: "بِسِعْرٍ مُنَاسِبٍ جِدّاً", en: "at a very reasonable price" },
          { ar: "الشَّاحِنُ الْأَصْلِيُّ", en: "the original charger" },
          { ar: "مَتْجَرُ الْإِلِكْتُرُونِيَّاتِ", en: "the electronics shop" },
          { ar: "الْبَرِيدُ السَّرِيعُ الْمَضْمُونُ", en: "insured express post" },
          { ar: "تَوَاصَلْ مَعِي عَبْرَ الرَّسَائِلِ", en: "contact me via messages" }
        ],
        grammar: [
          {
            title: "Relative Pronoun الَّذِي + Persuasive Present",
            band: "Band 7–8 LK&A",
            note: "Link details smoothly without repeating short sentences.",
            ar: "أُرِيدُ أَنْ أَبِيعَ هَاتِفِي الَّذِي يَعْمَلُ بِكَفَاءَةٍ عَالِيَةٍ دُونَ أَيِّ مُشْكِلَةٍ.",
            en: "I want to sell my phone which works with high efficiency without any problem."
          },
          {
            title: "Conditional Future for Buyers: إِذَا أَرَدْتَ ... فَسَأُرْسِلُهُ",
            band: "Band 7–8 LK&A",
            note: "Direct, friendly conditional tailored to an online advert.",
            ar: "إِذَا أَرَدْتَ شِرَاءَهُ، فَسَأُرْسِلُهُ إِلَيْكَ عَبْرَ الْبَرِيدِ السَّرِيعِ فِي عُلْبَتِهِ الْأَصْلِيَّةِ.",
            en: "If you want to buy it, I will send it to you via express post in its original box."
          },
          {
            title: "Past Purchase + Reason for Selling (اِشْتَرَيْتُهُ ... لِأَنَّنِي)",
            band: "Band 7–8 LK&A",
            note: "Combines past tense with present justification cleanly in one sentence.",
            ar: "اِشْتَرَيْتُهُ فِي الصَّيْفِ الْمَاضِي، وَأَبِيعُهُ الْآنَ لِأَنَّنِي حَصَلْتُ عَلَى هَاتِفٍ جَدِيدٍ.",
            en: "I bought it last summer, and I am selling it now because I got a new phone."
          },
          {
            title: "Describing Features with فِيهِ / يَتَمَيَّزُ بِـ",
            band: "Band 10–12 C&C",
            note: "Use يَتَمَيَّزُ بِـ (is characterised by) to make your advert sound persuasive and authentic.",
            ar: "يَتَمَيَّزُ الْهَاتِفُ بِشَاشَةٍ وَاضِحَةٍ وَكَامِيرَا مُمْتَازَةٍ وَبَطَّارِيَّةٍ قَوِيَّةٍ.",
            en: "The phone features a clear screen, an excellent camera, and a strong battery."
          }
        ],
        upgrade: {
          midLabel: "Band 4–6 C&C",
          midAr: "هَاتِفِي أَسْوَدُ وَجَيِّدٌ. أَبِيعُهُ بِمِائَتَيْ جُنَيْهٍ. اِشْتَرَيْتُهُ مِنْ مَحَلٍّ.",
          midEn: "My phone is black and good. I am selling it for two hundred pounds. I bought it from a shop.",
          midWhy: "Short, flat sentences; lacks persuasive advert style and expanded details.",
          topLabel: "Band 10–12 C&C",
          topAr: "فُرْصَةٌ لَا تُعَوَّضُ! أَعْرِضُ لِلْبَيْعِ هَاتِفِي الذَّكِيَّ الْأَسْوَدَ، وَهُوَ فِي حَالَةٍ مُمْتَازَةٍ كَالْجَدِيدِ تَمَاماً بِبَطَّارِيَّةٍ قَوِيَّةٍ وَكَامِيرَا رَائِعَةٍ. أَبِيعُهُ بِسِعْرٍ مُنَاسِبٍ هُوَ مِائَتَا جُنَيْهٍ فَقَطْ مَعَ الشَّاحِنِ الْأَصْلِيِّ!",
          topEn: "An unmissable opportunity! I am offering my black smartphone for sale, in excellent condition just like new with a strong battery and a great camera. I am selling it for a reasonable price of only £200 with the original charger!",
          topWhy: "Authentic advert hook (فُرْصَةٌ لَا تُعَوَّضُ), rich product features, persuasive justification of price."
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
        bandNote: "Hits 10–12 C&C & 7–8 LK&A: authentic informal online advert style, all 4 bullets expanded, past/present/future handled accurately, conditional future clause, 84 Arabic words."
      },
      markScheme: {
        summary: "20 marks total: Communication & Content (12 marks) + Linguistic Knowledge & Accuracy (8 marks). Informal register required; approx. 80–90 words.",
        grids: [H24_Q1_CC_GRID, H24_Q1_LKA_GRID]
      },
      tip: "<strong>Examiner Tip (Q1a):</strong> Treat this like a real <strong>online advert</strong> — start with a friendly hook (مَرْحَباً بِالْجَمِيعِ! / لِلْبَيْعِ!) and end with a call to action (تَوَاصَلْ مَعِي!). Don't forget to explain <em>both</em> the phone's features AND its condition for Bullet 1."
    },

    /* ========================================================================
       QUESTION 1(b) — An invitation to a party in Qatar (20 marks · 80–90 words)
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
      topicName: "Identity & Culture · Celebrations in Qatar",
      type: "Informal Message · 80–90 words",
      choiceNote: "Alternative to Question 1(a). In the exam, answer only 1(a) OR 1(b).",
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
        "B1: Congratulate him on his exam success",
        "B2: Reason for apologising / not attending",
        "B3: How you celebrated your success last year (Past)",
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
        registerGuide: "Write a warm, sincere <strong>informal message</strong> to your friend <strong>Issam (عِصَام — masculine)</strong>. Use heartfelt congratulations (أَلْفُ مَبْرُوكٍ!), a polite friendly apology (أَعْتَذِرُ بِشِدَّةٍ), and clear past + future time frames.",
        bullets: [
          {
            heading: "Bullet 1 · Congratulations",
            tense: "Present / Exclamation",
            arPrompt: "تَهْنِئَةُ صَدِيقِكَ بِالنَّجَاحِ",
            enGuide: "Congratulate Issam warmly on passing his exams and graduating.",
            ideas: "أَلْفُ مَبْرُوكٍ! I am so proud of you; you worked very hard and deserve this great success."
          },
          {
            heading: "Bullet 2 · Reason for Apology",
            tense: "Present / Future",
            arPrompt: "سَبَبُ اعْتِذَارِكَ لَهُ عَنِ الْحُضُورِ",
            enGuide: "Explain clearly why you cannot travel to Qatar for his party.",
            ideas: "I have my own final exams at the same time / flight tickets are very expensive right now / a family event."
          },
          {
            heading: "Bullet 3 · Last Year's Celebration",
            tense: "Past Tense",
            arPrompt: "كَيْفَ احْتَفَلْتَ بِنَجَاحِكَ الْعَامَ الْمَاضِيَ",
            enGuide: "Narrate in the past tense how you celebrated your own success last year.",
            ideas: "Had a lovely dinner at a restaurant with family and friends, ate traditional sweets, and took memorable photos."
          },
          {
            heading: "Bullet 4 · Meeting in the Future",
            tense: "Future Tense",
            arPrompt: "مَتَى يُمْكِنُكَ اللِّقَاءُ بِصَدِيقِكَ مُسْتَقْبَلاً",
            enGuide: "Suggest a specific future time to meet him in Qatar or your country.",
            ideas: "In the summer holidays (فِي عُطْلَةِ الصَّيْفِ الْقَادِمَةِ), I will visit Doha and celebrate with you properly!"
          }
        ],
        vocab: [
          { ar: "أَلْفُ مَبْرُوكٍ عَلَى النَّجَاحِ!", en: "a thousand congratulations on your success!" },
          { ar: "أَنَا فَخُورٌ جِدّاً بِكَ", en: "I am very proud of you" },
          { ar: "حَفْلُ التَّخَرُّجِ", en: "graduation party" },
          { ar: "أَعْتَذِرُ بِشِدَّةٍ عَنْ عَدَمِ الْحُضُورِ", en: "I sincerely apologise for not attending" },
          { ar: "لِلْأَسَفِ الشَّدِيدِ", en: "very unfortunately" },
          { ar: "الِامْتِحَانَاتُ النِّهَائِيَّةُ", en: "final exams" },
          { ar: "تَنَاوَلْنَا الْعَشَاءَ فِي مَطْعَمٍ", en: "we had dinner at a restaurant" },
          { ar: "الْتَقَطْنَا صُوراً جَمِيلَةً", en: "we took lovely photos" },
          { ar: "فِي عُطْلَةِ الصَّيْفِ الْقَادِمَةِ", en: "in the coming summer holiday" },
          { ar: "سَأُسَافِرُ إِلَى قَطَرَ", en: "I will travel to Qatar" }
        ],
        grammar: [
          {
            title: "Expressing Emotion & Regret (لِلْأَسَفِ / لَا أَسْتَطِيعُ أَنْ)",
            band: "Band 7–8 LK&A",
            note: "Use لَا أَسْتَطِيعُ أَنْ + subjunctive verb to apologise naturally.",
            ar: "لِلْأَسَفِ الشَّدِيدِ، لَا أَسْتَطِيعُ أَنْ أَحْضُرَ حَفْلَكَ لِأَنَّ لَدَيَّ امْتِحَانَاتٍ مُهِمَّةً.",
            en: "Very unfortunately, I cannot attend your party because I have important exams."
          },
          {
            title: "Past Narration with عِنْدَمَا (When)",
            band: "Band 7–8 LK&A",
            note: "Extend Bullet 3 fluently using عِنْدَمَا + past verbs.",
            ar: "عِنْدَمَا نَجَحْتُ الْعَامَ الْمَاضِيَ، احْتَفَلْتُ مَعَ عَائِلَتِي وَتَنَاوَلْنَا الْحَلْوَيَاتِ.",
            en: "When I succeeded last year, I celebrated with my family and we ate sweets."
          },
          {
            title: "Warm Congratulations (أُهَنِّئُكَ بِـ / أَلْفُ مَبْرُوكٍ)",
            band: "Band 10–12 C&C",
            note: "Natural informal celebratory phrases tailored to your male friend (ـكَ).",
            ar: "أَلْفُ مَبْرُوكٍ يَا صَدِيقِي، أُهَنِّئُكَ مِنْ كُلِّ قَلْبِي بِتَخَرُّجِكَ الْمُمَيَّزِ!",
            en: "A thousand congratulations my friend, I congratulate you from all my heart on your wonderful graduation!"
          },
          {
            title: "Future Promise with حَتَّى + Subjunctive",
            band: "Band 7–8 LK&A",
            note: "Link your future visit to Qatar with its purpose using حَتَّى (so that).",
            ar: "سَأُسَافِرُ إِلَى قَطَرَ فِي الصَّيْفِ الْقَادِمِ حَتَّى نَحْتَفِلَ مَعاً وَنَقْضِيَ وَقْتاً رَائِعاً.",
            en: "I will travel to Qatar next summer so that we can celebrate together and have a wonderful time."
          }
        ],
        upgrade: {
          midLabel: "Band 4–6 C&C",
          midAr: "مَبْرُوكٌ عِصَامُ. أَنَا آسِفٌ لَا أَذْهَبُ إِلَى قَطَرَ لِأَنَّ عِنْدِي دِرَاسَةً.",
          midEn: "Congratulations Issam. I am sorry I am not going to Qatar because I have studying.",
          midWhy: "Brief and abrupt; misses warm emotional tone and developed reasoning.",
          topLabel: "Band 10–12 C&C",
          topAr: "أَلْفُ مَبْرُوكٍ يَا صَدِيقِي الْعَزِيزَ! أَنَا سَعِيدٌ وَفَخُورٌ جِدّاً بِنَجَاحِكَ الرَّائِعِ، وَلَكِنْ لِلْأَسَفِ الشَّدِيدِ أَعْتَذِرُ عَنْ عَدَمِ قُدْرَتِي عَلَى السَّفَرِ إِلَى قَطَرَ بِسَبَبِ امْتِحَانَاتِي النِّهَائِيَّةِ.",
          topEn: "A thousand congratulations my dear friend! I am very happy and proud of your wonderful success, but very unfortunately I apologise for not being able to travel to Qatar because of my final exams.",
          topWhy: "Warm idiomatic congratulations, expressive emotions, smooth contrast (وَلَكِنْ لِلْأَسَفِ), and natural masdar phrase (عَدَمِ قُدْرَتِي)."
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
        bandNote: "Hits 10–12 C&C & 7–8 LK&A: warm informal register to Issam, all 4 bullets expanded, smooth past/present/future transitions, authentic Arabic idioms, 83 Arabic words."
      },
      markScheme: {
        summary: "20 marks total: Communication & Content (12 marks) + Linguistic Knowledge & Accuracy (8 marks). Informal register required; approx. 80–90 words.",
        grids: [H24_Q1_CC_GRID, H24_Q1_LKA_GRID]
      },
      tip: "<strong>Examiner Tip (Q1b):</strong> Notice the friend's name is <strong>عِصَام</strong> (masculine) in <strong>قَطَر</strong>. Mention Qatar naturally, keep all pronouns masculine singular (نَجَاحِكَ، تَخَرُّجِكَ، بِكَ), and make sure you clearly <em>apologise</em> rather than accepting the invitation!"
    },

    /* ========================================================================
       QUESTION 2(a) — Participating in sport (28 marks · 130–150 words)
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
      topicCode: "T1/T5",
      topicName: "Sport & Leisure · Swimming Club",
      type: "Formal Letter · 130–150 words",
      choiceNote: "Choose either Question 2(a) or Question 2(b). Both options are included below for full revision.",
      englishTitle: "Participating in sport",
      wordMin: 130,
      wordMax: 150,
      arScenario: "أَنْتَ تَرْغَبُ فِي أَنْ تَكُونَ عُضْواً فِي فَرِيقِ السِّبَاحَةِ بِالنَّادِي الرِّيَاضِيِّ.",
      arTask: "اُكْتُبْ رِسَالَةً رَسْمِيَّةً إِلَى مُدِيرِ النَّادِي الرِّيَاضِيِّ.",
      arBulletIntro: "يَجِبُ أَنْ تَحْتَوِيَ هَذِهِ الرِّسَالَةُ عَلَى النِّقَاطِ التَّالِيَةِ:",
      arBullets: [
        "لِمَاذَا تُرِيدُ الِالْتِحَاقَ بِنَادِي السِّبَاحَةِ",
        "أَهَمِّيَّةُ السِّبَاحَةِ فِي رَأْيِكَ",
        "مَا هِيَ الْمُسَابَقَاتُ الرِّيَاضِيَّةُ الَّتِي شَارَكْتَ فِيهَا",
        "رِيَاضَةٌ تُحِبُّ أَنْ تُمَارِسَهَا فِي الْمُسْتَقْبَلِ. وَلِمَاذَا؟"
      ],
      arWordInstruction: "اُكْتُبْ مَا بَيْنَ 130 – 150 كَلِمَةً بِاللُّغَةِ الْعَرَبِيَّةِ.",
      letterOpening: "السَّيِّدُ مُدِيرُ النَّادِي الْمُحْتَرَمُ:",
      letterClosing: "وَلَكُمْ جَزِيلُ الشُّكْرِ وَالِاحْتِرَامِ",
      workspaceChecklist: [
        "Formal tone to Sports Club Manager",
        "B1: Why you want to join the swimming club",
        "B2: Importance of swimming in your opinion",
        "B3: Sports competitions you took part in (Past)",
        "B4: A future sport + why (Future)",
        "Complex structures + 130–150 words"
      ],
      plan: {
        targetBand: "Band 13–16 (C&C) + Band 10–12 (LK&A)",
        questionTranslation: [
          { role: "Scenario", ar: "أَنْتَ تَرْغَبُ فِي أَنْ تَكُونَ عُضْواً فِي فَرِيقِ السِّبَاحَةِ بِالنَّادِي الرِّيَاضِيِّ.", en: "You wish to become a member of the swimming team at the sports club." },
          { role: "Task", ar: "اُكْتُبْ رِسَالَةً رَسْمِيَّةً إِلَى مُدِيرِ النَّادِي الرِّيَاضِيِّ.", en: "Write a formal letter to the manager of the sports club." },
          { role: "Intro", ar: "يَجِبُ أَنْ تَحْتَوِيَ هَذِهِ الرِّسَالَةُ عَلَى النِّقَاطِ التَّالِيَةِ:", en: "This letter must include the following points:" },
          { role: "Bullet 1", ar: "لِمَاذَا تُرِيدُ الِالْتِحَاقَ بِنَادِي السِّبَاحَةِ", en: "Why you want to join the swimming club" },
          { role: "Bullet 2", ar: "أَهَمِّيَّةُ السِّبَاحَةِ فِي رَأْيِكَ", en: "The importance of swimming in your opinion" },
          { role: "Bullet 3", ar: "مَا هِيَ الْمُسَابَقَاتُ الرِّيَاضِيَّةُ الَّتِي شَارَكْتَ فِيهَا", en: "What sports competitions you have participated in" },
          { role: "Bullet 4", ar: "رِيَاضَةٌ تُحِبُّ أَنْ تُمَارِسَهَا فِي الْمُسْتَقْبَلِ. وَلِمَاذَا؟", en: "A sport you would like to practise in the future, and why?" },
          { role: "Length", ar: "اُكْتُبْ مَا بَيْنَ 130 – 150 كَلِمَةً بِاللُّغَةِ الْعَرَبِيَّةِ.", en: "Write between 130–150 words in Arabic." },
          { role: "Opening", ar: "السَّيِّدُ مُدِيرُ النَّادِي الْمُحْتَرَمُ:", en: "Dear Respected Club Manager (pre-printed):" },
          { role: "Closing", ar: "وَلَكُمْ جَزِيلُ الشُّكْرِ وَالِاحْتِرَامِ", en: "With my deepest thanks and respect (pre-printed)" }
        ],
        registerGuide: "Write a <strong>persuasive formal application letter</strong> to the sports club manager (pre-printed: <strong>السَّيِّدُ مُدِيرُ النَّادِي الْمُحْتَرَمُ:</strong>). Use respectful formal language (أَتَقَدَّمُ بِطَلَبِي، حَضْرَتُكُمْ) and fully justify every opinion.",
        bullets: [
          {
            heading: "Bullet 1 · Why Join This Club",
            tense: "Present + Persuasion",
            arPrompt: "لِمَاذَا تُرِيدُ الِالْتِحَاقَ بِنَادِي السِّبَاحَةِ",
            enGuide: "Explain why you specifically want to join this club's swimming team.",
            ideas: "Excellent Olympic pool, experienced coaches, desire to improve speed & technique and represent the club."
          },
          {
            heading: "Bullet 2 · Importance of Swimming",
            tense: "Present + Justified Opinion",
            arPrompt: "أَهَمِّيَّةُ السِّبَاحَةِ فِي رَأْيِكَ",
            enGuide: "Give developed physical, mental, and practical reasons why swimming matters.",
            ideas: "Strengthens every muscle in the body, improves breathing & heart health, relieves stress, and is a vital life-saving skill."
          },
          {
            heading: "Bullet 3 · Past Competitions",
            tense: "Past Tense",
            arPrompt: "مَا هِيَ الْمُسَابَقَاتُ الرِّيَاضِيَّةُ الَّتِي شَارَكْتَ فِيهَا",
            enGuide: "Narrate specific past competitions you entered and any achievements.",
            ideas: "Last year I competed in the school swimming championship and a local city tournament, winning a silver medal in the 100m freestyle."
          },
          {
            heading: "Bullet 4 · Future Sport + Why",
            tense: "Future / Conditional",
            arPrompt: "رِيَاضَةٌ تُحِبُّ أَنْ تُمَارِسَهَا فِي الْمُسْتَقْبَلِ. وَلِمَاذَا؟",
            enGuide: "Name a different sport you want to try in the future and justify why.",
            ideas: "Horse riding (الْفُرُوسِيَّة) or Tennis (التَّنِس) or Rowing (التَّجْدِيف) — builds balance, focus, discipline, and patience."
          }
        ],
        vocab: [
          { ar: "الِالْتِحَاقُ بِفَرِيقِ السِّبَاحَةِ", en: "joining the swimming team" },
          { ar: "مُدَرِّبُونَ ذَوُو خِبْرَةٍ", en: "experienced coaches" },
          { ar: "تَطْوِيرُ مَهَارَاتِي", en: "developing my skills" },
          { ar: "تَقْوِيَةُ عَضَلَاتِ الْجِسْمِ", en: "strengthening body muscles" },
          { ar: "تَنْشِيطُ الدَّوْرَةِ الدَّمَوِيَّةِ", en: "boosting blood circulation" },
          { ar: "مَهَارَةٌ مُنْقِذَةٌ لِلْحَيَاةِ", en: "a life-saving skill" },
          { ar: "بُطُولَةُ الْمَدْرَسَةِ لِلسِّبَاحَةِ", en: "the school swimming championship" },
          { ar: "الْمِيدَالِيَّةُ الْفِضِّيَّةُ", en: "the silver medal" },
          { ar: "رِيَاضَةُ الْفُرُوسِيَّةِ / التَّنِسِ", en: "horse riding / tennis" },
          { ar: "التَّرْكِيزُ وَالِانْضِبَاطُ", en: "focus and discipline" }
        ],
        grammar: [
          {
            title: "Not Only ... But Also: لَا ... فَحَسْبُ، بَلْ ... أَيْضاً",
            band: "Band 10–12 LK&A",
            note: "Elevates your explanation of swimming's importance in Bullet 2.",
            ar: "السِّبَاحَةُ لَا تُقَوِّي عَضَلَاتِ الْجِسْمِ فَحَسْبُ، بَلْ تَزِيدُ أَيْضاً مِنَ اللِّيَاقَةِ وَتُزِيلُ التَّوَتُّرَ.",
            en: "Swimming not only strengthens body muscles, but also increases fitness and removes stress."
          },
          {
            title: "Relative Clause + Past Achievement (حَيْثُ / الَّتِي)",
            band: "Band 10–12 LK&A",
            note: "Connect past event details fluently without choppy sentences.",
            ar: "شَارَكْتُ فِي بُطُولَةِ الْمَدِينَةِ السَّنَوِيَّةِ، حَيْثُ فُزْتُ بِالْمِيدَالِيَّةِ الْفِضِّيَّةِ.",
            en: "I participated in the annual city championship, where I won the silver medal."
          },
          {
            title: "Formal Recommendation (يَنْبَغِي عَلَى ... أَنْ)",
            band: "Band 10–12 LK&A",
            note: "Authoritative formal phrasing for advising readers or schools in an article.",
            ar: "يَنْبَغِي عَلَى الْمَدَارِسِ أَنْ تُشَجِّعَ الطُّلَّابَ عَلَى مُمَارَسَةِ الرِّيَاضَةِ بِانْتِظَامٍ.",
            en: "Schools should encourage students to practise sport regularly."
          },
          {
            title: "Future Ambition with أَطْمَحُ إِلَى / سَأَسْعَى لِـ",
            band: "Band 13–16 C&C",
            note: "High-register future expressions ideal for Bullet 4 in a Higher Q2 article.",
            ar: "فِي الْمُسْتَقْبَلِ، سَأَسْعَى لِلِانْضِمَامِ إِلَى الْمُنْتَخَبِ الْوَطَنِيِّ وَتَمْثِيلِ بَلَدِي.",
            en: "In the future, I will strive to join the national team and represent my country."
          }
        ],
        upgrade: {
          midLabel: "Band 5–8 C&C",
          midAr: "السِّبَاحَةُ مُهِمَّةٌ لِأَنَّهَا جَيِّدَةٌ لِلصِّحَّةِ. شَارَكْتُ فِي سِبَاقٍ فِي الْمَدْرَسَةِ.",
          midEn: "Swimming is important because it is good for health. I took part in a race at school.",
          midWhy: "Generic vocabulary and minimal development of both opinion and past competition.",
          topLabel: "Band 13–16 C&C",
          topAr: "فِي اعْتِقَادِي، تُعَدُّ السِّبَاحَةُ مِنْ أَهَمِّ الرِّيَاضَاتِ؛ فَهِيَ لَا تُحَافِظُ عَلَى الصِّحَّةِ الْبَدَنِيَّةِ فَحَسْبُ، بَلْ تُعَدُّ أَيْضاً مَهَارَةً حَيَاتِيَّةً ضَرُورِيَّةً. وَقَدْ شَارَكْتُ الْعَامَ الْمَاضِيَ فِي بُطُولَةِ الْمَدْرَسَةِ حَيْثُ حَصَلْتُ عَلَى الْمِيدَالِيَّةِ الْفِضِّيَّةِ.",
          topEn: "In my belief, swimming is considered one of the most important sports; it not only maintains physical health, but is also an essential life skill. Last year I participated in the school championship where I won the silver medal.",
          topWhy: "Formal passive (تُعَدُّ), superlative (مِنْ أَهَمِّ), complex connective structure, and vivid past detail."
        }
      },
      model: {
        wordCount: 133,
        paragraphs: [
          { ar: "السَّيِّدُ مُدِيرُ النَّادِي الْمُحْتَرَمُ: تَحِيَّةً طَيِّبَةً وَبَعْدُ،", en: "Respected Club Manager, kind greetings.", tags: ["Formal Opening"] },
          { ar: "أَتَشَرَّفُ بِأَنْ أَتَقَدَّمَ لِحَضْرَتِكُمْ بِطَلَبِ الِالْتِحَاقِ بِفَرِيقِ السِّبَاحَةِ فِي نَادِيكُمُ الرِّيَاضِيِّ الْمَعْرُوفِ؛ لِأَنَّهُ يَتَمَيَّزُ بِمَسْبَحٍ أُولِمْبِيٍّ حَدِيثٍ وَمُدَرِّبِينَ ذَوِي خِبْرَةٍ عَالِيَةٍ سَيُسَاعِدُونَنِي عَلَى تَطْوِيرِ سُرْعَتِي وَمَهَارَاتِي وَتَمْثِيلِ النَّادِي بِفَخْرٍ فِي الْبُطُولَاتِ الْوَطَنِيَّةِ.", en: "I am honoured to submit to you my request to join the swimming team at your well-known sports club, because it features a modern Olympic pool and highly experienced coaches who will help me develop my speed and skills and represent the club with pride in national championships.", tags: ["Bullet 1", "Formal Register"] },
          { ar: "فِي رَأْيِي، تُعَدُّ السِّبَاحَةُ مِنْ أَهَمِّ الرِّيَاضَاتِ عَلَى الْإِطْلَاقِ؛ فَهِيَ لَا تُقَوِّي عَضَلَاتِ الْجِسْمِ وَتُنَشِّطُ الدَّوْرَةَ الدَّمَوِيَّةَ فَحَسْبُ، بَلْ تُخَفِّفُ أَيْضاً مِنَ التَّوَتُّرِ النَّفْسِيِّ وَضَغْطِ الدِّرَاسَةِ، كَمَا أَنَّهَا تُعْتَبَرُ مَهَارَةً حَيَاتِيَّةً ضَرُورِيَّةً وَمُنْقِذَةً لِلْحَيَاةِ.", en: "In my opinion, swimming is considered one of the most important sports of all; it not only strengthens body muscles and boosts blood circulation, but also relieves mental stress and study pressure, and is also considered an essential life-saving skill.", tags: ["Bullet 2", "لَا ... فَحَسْبُ بَلْ", "Passive تُعَدُّ"] },
          { ar: "لَقَدْ شَارَكْتُ الْعَامَ الْمَاضِيَ فِي بُطُولَةِ الْمَدَارِسِ السَّنَوِيَّةِ وَفِي مُسَابَقَةٍ مَحَلِّيَّةٍ كَبِيرَةٍ بِمَدِينَتِنَا، حَيْثُ فُزْتُ بِالْمِيدَالِيَّةِ الْفِضِّيَّةِ فِي سِبَاقِ الْمِائَةِ مِتْرٍ وَتَعَلَّمْتُ رُوحَ الْمُنَافَسَةِ الشَّرِيفَةِ وَالْعَمَلِ الْجَمَاعِيِّ الْمُثْمِرِ.", en: "Last year I took part in the annual schools championship and in a major local competition in our city, where I won the silver medal in the 100-metre race and learned the spirit of fair competition and fruitful teamwork.", tags: ["Bullet 3", "Past Tense + حَيْثُ"] },
          { ar: "أَمَّا فِي الْمُسْتَقْبَلِ، فَأَطْمَحُ إِلَى مُمَارَسَةِ رِيَاضَةِ الْفُرُوسِيَّةِ لِأَنَّهَا تُعَلِّمُ الصَّبْرَ وَالشَّجَاعَةَ وَالتَّوَازُنَ وَتَرْبِطُنَا بِتُرَاثِنَا الْعَرَبِيِّ الْأَصِيلِ. أَتَطَلَّعُ بِشَوْقٍ إِلَى رَدِّكُمُ الْكَرِيمِ وَإِلَى فُرْصَةِ التَّدَرُّبِ مَعَكُمْ قَرِيباً، وَلَكُمْ جَزِيلُ الشُّكْرِ وَالِاحْتِرَامِ.", en: "As for the future, I aspire to practise horse riding because it teaches patience, courage, and balance and connects us to our authentic Arab heritage. I eagerly look forward to your kind reply and to the opportunity to train with you soon, with my deepest thanks and respect.", tags: ["Bullet 4", "Future + Reason", "Formal Closing"] }
        ],
        enTranslation: "Respected Club Manager, kind greetings. I am honoured to submit to you my request to join the swimming team at your well-known sports club, because it features a modern Olympic pool and highly experienced coaches who will help me develop my speed and skills and represent the club with pride in national championships. In my opinion, swimming is considered one of the most important sports of all; it not only strengthens body muscles and boosts blood circulation, but also relieves mental stress and study pressure, and is also considered an essential life-saving skill. Last year I took part in the annual schools championship and in a major local competition in our city, where I won the silver medal in the 100-metre race and learned the spirit of fair competition. As for the future, I aspire to practise horse riding because it teaches patience, courage, and balance and connects us to our authentic Arab heritage. I look forward to your kind reply, with my deepest thanks and respect.",
        bandNote: "Hits 13–16 C&C & 10–12 LK&A: sustained formal register, rich topic vocabulary, passive voice (تُعَدُّ / تُعْتَبَرُ), complex clauses, all 4 bullets thoroughly developed, 135 Arabic words."
      },
      markScheme: {
        summary: "28 marks total: Communication & Content (16 marks) + Linguistic Knowledge & Accuracy (12 marks). Formal register required; approx. 130–150 words.",
        grids: [H24_Q2_CC_GRID, H24_Q2_LKA_GRID]
      },
      tip: "<strong>Examiner Tip (Q2a):</strong> Bullet 4 specifically ends with <strong>وَلِمَاذَا؟</strong> (and why?). Choose a sport different from swimming (e.g. horse riding, tennis, archery) and give 2–3 clear reasons so your justification shines."
    },

    /* ========================================================================
       QUESTION 2(b) — Volunteering in a care home (28 marks · 130–150 words)
       ======================================================================== */
    {
      id: "q2b",
      group: "Q2",
      shortLabel: "2(b)",
      label: "Question 2(b)",
      marks: 28,
      ao: "AO4 · Writing (16 C&C + 12 LK&A)",
      register: "Formal",
      topicCode: "T1/T5",
      topicName: "Community & Volunteering · Care Home",
      type: "Formal Letter · 130–150 words",
      choiceNote: "Alternative to Question 2(a). In the exam, answer only 2(a) OR 2(b).",
      englishTitle: "Volunteering in a care home",
      wordMin: 130,
      wordMax: 150,
      arScenario: "أَنْتَ تُرِيدُ أَنْ تُشَارِكَ فِي عَمَلٍ تَطَوُّعِيٍّ فِي دَارِ الْمُسِنِّينَ الْمَوْجُودَةِ فِي مَدِينَتِكَ وَذَلِكَ لِمُدَّةِ أُسْبُوعٍ.",
      arTask: "اُكْتُبْ رِسَالَةً رَسْمِيَّةً إِلَى مُدِيرِ دَارِ الْمُسِنِّينَ تَطْلُبُ مِنْهُ ذَلِكَ.",
      arBulletIntro: "يَجِبُ أَنْ تَحْتَوِيَ هَذِهِ الرِّسَالَةُ عَلَى النِّقَاطِ التَّالِيَةِ:",
      arBullets: [
        "خِبْرَتُكَ السَّابِقَةُ فِي التَّعَامُلِ مَعَ الْمُسِنِّينَ",
        "لِمَاذَا تُرِيدُ التَّطَوُّعَ فِي دَارِ الْمُسِنِّينَ",
        "أَهَمِّيَّةُ الْعَمَلِ التَّطَوُّعِيِّ لِلشَّبَابِ",
        "مَا الْجَدِيدُ الَّذِي سَتُقَدِّمُهُ لِكِبَارِ السِّنِّ."
      ],
      arWordInstruction: "اُكْتُبْ مَا بَيْنَ 130 – 150 كَلِمَةً بِاللُّغَةِ الْعَرَبِيَّةِ.",
      letterOpening: "السَّيِّدُ مُدِيرُ دَارِ الْمُسِنِّينَ الْمُحْتَرَمُ:",
      letterClosing: "وَلَكُمْ جَزِيلُ الشُّكْرِ وَالِاحْتِرَامِ",
      workspaceChecklist: [
        "Formal respectful letter to Care Home Manager",
        "B1: Previous experience with elderly (Past)",
        "B2: Why you want to volunteer there",
        "B3: Importance of volunteering for youth",
        "B4: What new activities you will offer (Future)",
        "Complex structures + 130–150 words"
      ],
      plan: {
        targetBand: "Band 13–16 (C&C) + Band 10–12 (LK&A)",
        questionTranslation: [
          { role: "Scenario", ar: "أَنْتَ تُرِيدُ أَنْ تُشَارِكَ فِي عَمَلٍ تَطَوُّعِيٍّ فِي دَارِ الْمُسِنِّينَ الْمَوْجُودَةِ فِي مَدِينَتِكَ وَذَلِكَ لِمُدَّةِ أُسْبُوعٍ.", en: "You want to take part in voluntary work at the care home for the elderly in your city for one week." },
          { role: "Task", ar: "اُكْتُبْ رِسَالَةً رَسْمِيَّةً إِلَى مُدِيرِ دَارِ الْمُسِنِّينَ تَطْلُبُ مِنْهُ ذَلِكَ.", en: "Write a formal letter to the manager of the care home asking him for this." },
          { role: "Intro", ar: "يَجِبُ أَنْ تَحْتَوِيَ هَذِهِ الرِّسَالَةُ عَلَى النِّقَاطِ التَّالِيَةِ:", en: "This letter must include the following points:" },
          { role: "Bullet 1", ar: "خِبْرَتُكَ السَّابِقَةُ فِي التَّعَامُلِ مَعَ الْمُسِنِّينَ", en: "Your previous experience in dealing with the elderly" },
          { role: "Bullet 2", ar: "لِمَاذَا تُرِيدُ التَّطَوُّعَ فِي دَارِ الْمُسِنِّينَ", en: "Why you want to volunteer at the care home" },
          { role: "Bullet 3", ar: "أَهَمِّيَّةُ الْعَمَلِ التَّطَوُّعِيِّ لِلشَّبَابِ", en: "The importance of voluntary work for young people" },
          { role: "Bullet 4", ar: "مَا الْجَدِيدُ الَّذِي سَتُقَدِّمُهُ لِكِبَارِ السِّنِّ.", en: "What new things you will offer to the elderly." },
          { role: "Length", ar: "اُكْتُبْ مَا بَيْنَ 130 – 150 كَلِمَةً بِاللُّغَةِ الْعَرَبِيَّةِ.", en: "Write between 130–150 words in Arabic." },
          { role: "Opening", ar: "السَّيِّدُ مُدِيرُ دَارِ الْمُسِنِّينَ الْمُحْتَرَمُ:", en: "Dear Respected Care Home Manager (pre-printed):" },
          { role: "Closing", ar: "وَلَكُمْ جَزِيلُ الشُّكْرِ وَالِاحْتِرَامِ", en: "With my deepest thanks and respect (pre-printed)" }
        ],
        registerGuide: "Write a compassionate, <strong>formal letter</strong> requesting a one-week voluntary placement at the care home (pre-printed: <strong>السَّيِّدُ مُدِيرُ دَارِ الْمُسِنِّينَ الْمُحْتَرَمُ:</strong>). Use respectful formal MSA and Higher-tier abstract vocabulary on community service.",
        bullets: [
          {
            heading: "Bullet 1 · Previous Experience",
            tense: "Past Tense",
            arPrompt: "خِبْرَتُكَ السَّابِقَةُ فِي التَّعَامُلِ مَعَ الْمُسِنِّينَ",
            enGuide: "Describe how you have cared for or helped elderly relatives/neighbours in the past.",
            ideas: "Helped my grandfather/grandmother daily (reading books, shopping, listening to their stories) and visited an elderly neighbour."
          },
          {
            heading: "Bullet 2 · Why Volunteer Here",
            tense: "Present + Justified Opinion",
            arPrompt: "لِمَاذَا تُرِيدُ التَّطَوُّعَ فِي دَارِ الْمُسِنِّينَ",
            enGuide: "Give sincere, well-justified reasons for wanting to volunteer at this care home for a week.",
            ideas: "Bring joy to residents, reduce their loneliness, show gratitude to the older generation who served society."
          },
          {
            heading: "Bullet 3 · Importance for Youth",
            tense: "Present / Abstract Analysis",
            arPrompt: "أَهَمِّيَّةُ الْعَمَلِ التَّطَوُّعِيِّ لِلشَّبَابِ",
            enGuide: "Discuss how volunteering shapes young people's character and skills.",
            ideas: "Teaches responsibility, patience, empathy, communication skills, and strengthens community solidarity."
          },
          {
            heading: "Bullet 4 · New Activities You Will Offer",
            tense: "Future Tense",
            arPrompt: "مَا الْجَدِيدُ الَّذِي سَتُقَدِّمُهُ لِكِبَارِ السِّنِّ",
            enGuide: "Propose creative, fresh activities you will introduce during your week.",
            ideas: "Teach them how to use smartphones/video calls to contact their grandchildren, organise storytelling/chess evenings and gentle garden walks."
          }
        ],
        vocab: [
          { ar: "الْعَمَلُ التَّطَوُّعِيُّ", en: "voluntary work" },
          { ar: "دَارُ الْمُسِنِّينَ / كِبَارُ السِّنِّ", en: "care home / the elderly" },
          { ar: "تَخْفِيفُ الشُّعُورِ بِالْوَحْدَةِ", en: "reducing feelings of loneliness" },
          { ar: "إِدْخَالُ السُّرُورِ عَلَى قُلُوبِهِمْ", en: "bringing joy to their hearts" },
          { ar: "الرِّعَايَةُ وَالِاهْتِمَامُ", en: "care and attention" },
          { ar: "تَحَمُّلُ الْمَسْؤُولِيَّةِ", en: "bearing responsibility" },
          { ar: "الصَّبْرُ وَالتَّعَاطُفُ", en: "patience and empathy" },
          { ar: "التَّكافُلُ الِاجْتِمَاعِيُّ", en: "social solidarity" },
          { ar: "اِسْتِخْدَامُ الْهَوَاتِفِ الذَّكِيَّةِ", en: "using smartphones" },
          { ar: "الْمُكَالَمَاتُ الْمَرْئِيَّةُ مَعَ الْأَحْفَادِ", en: "video calls with grandchildren" }
        ],
        grammar: [
          {
            title: "Expressing Moral Value: لَا شَكَّ أَنَّ ... يُعَزِّزُ",
            band: "Band 13–16 C&C",
            note: "Authoritative formal framing for Bullet 3.",
            ar: "لَا شَكَّ أَنَّ الْعَمَلَ التَّطَوُّعِيَّ يُعَزِّزُ رُوحَ الْمَسْؤُولِيَّةِ وَالتَّعَاطُفِ لَدَى الشَّبَابِ.",
            en: "There is no doubt that voluntary work fosters a spirit of responsibility and empathy among youth."
          },
          {
            title: "Future Purpose with سَـ ... حَتَّى + Subjunctive",
            band: "Band 10–12 LK&A",
            note: "Link your new idea in Bullet 4 to its positive impact.",
            ar: "سَأُعَلِّمُهُمْ كَيْفَ يَسْتَخْدِمُونَ الْهَوَاتِفَ الذَّكِيَّةَ حَتَّى يَتَوَاصَلُوا مَعَ أَحْفَادِهِمْ بِسُهُولَةٍ.",
            en: "I will teach them how to use smartphones so that they can communicate with their grandchildren easily."
          },
          {
            title: "Past Habit with كُنْتُ + Present Verb",
            band: "Band 10–12 LK&A",
            note: "Expresses repeated past actions ('I used to...') — a classic Band 10–12 structure.",
            ar: "كُنْتُ أَقْرَأُ لَهُمُ الصُّحُفَ وَأَتَحَدَّثُ مَعَهُمْ عَنْ ذِكْرَيَاتِهِمُ الْجَمِيلَةِ كُلَّ سَبْتٍ.",
            en: "I used to read the newspapers to them and chat with them about their fond memories every Saturday."
          },
          {
            title: "Contrastive Concession (عَلَى الرَّغْمِ مِنْ أَنَّ)",
            band: "Band 10–12 LK&A",
            note: "Balances a challenge with a rewarding outcome for nuanced C&C.",
            ar: "عَلَى الرَّغْمِ مِنْ أَنَّ الْعَمَلَ يَتَطَلَّبُ صَبْراً، إِلَّا أَنَّهُ يَمْنَحُنِي سَعَادَةً كَبِيرَةً.",
            en: "Although the work requires patience, it gives me great happiness."
          }
        ],
        upgrade: {
          midLabel: "Band 5–8 C&C",
          midAr: "أُرِيدُ أَنْ أُسَاعِدَ الْمُسِنِّينَ لِأَنَّ هَذَا عَمَلٌ جَيِّدٌ. سَأَقْرَأُ لَهُمْ كُتُباً.",
          midEn: "I want to help the elderly because this is good work. I will read books to them.",
          midWhy: "Predictable idea with basic vocabulary (عمل جيد).",
          topLabel: "Band 13–16 C&C",
          topAr: "أَرْغَبُ فِي التَّطَوُّعِ لَدَيْكُمْ لِأَنَّنِي أُؤْمِنُ بِوَاجِبِنَا فِي رِعَايَةِ كِبَارِ السِّنِّ وَتَخْفِيفِ شُعُورِهِمْ بِالْوَحْدَةِ. وَسَأُقَدِّمُ فِكْرَةً جَدِيدَةً، وَهِيَ تَدْرِيبُهُمْ عَلَى إِجْرَاءِ الْمُكَالَمَاتِ الْمَرْئِيَّةِ حَتَّى يَتَوَاصَلُوا مَعَ أَحْفَادِهِمْ.",
          topEn: "I wish to volunteer with you because I believe in our duty to care for senior citizens and ease their feeling of loneliness. I will introduce a new idea: training them to make video calls so they can stay in touch with their grandchildren.",
          topWhy: "Original, creative idea for Bullet 4, elevated formal vocabulary (أُؤْمِنُ بِوَاجِبِنَا، تَخْفِيفِ شُعُورِهِمْ بِالْوَحْدَةِ), and subjunctive purpose clause."
        }
      },
      model: {
        wordCount: 132,
        paragraphs: [
          { ar: "السَّيِّدُ مُدِيرُ دَارِ الْمُسِنِّينَ الْمُحْتَرَمُ: تَحِيَّةً طَيِّبَةً وَبَعْدُ،", en: "Respected Care Home Manager, kind greetings.", tags: ["Formal Opening"] },
          { ar: "أَتَشَرَّفُ بِأَنْ أَكْتُبَ لِحَضْرَتِكُمْ طَالِباً الْمُشَارَكَةَ فِي عَمَلٍ تَطَوُّعِيٍّ بِدَارِكُمْ لِمُدَّةِ أُسْبُوعٍ كَامِلٍ خِلَالَ الْعُطْلَةِ الْقَادِمَةِ. لَدَيَّ خِبْرَةٌ سَابِقَةٌ جَيِّدَةٌ فِي التَّعَامُلِ مَعَ كِبَارِ السِّنِّ، فَقَدِ اعْتَنَيْتُ بِجَدَّتِي لِسَنَوَاتٍ عَدِيدَةٍ وَكُنْتُ أَقْرَأُ لَهَا الصُّحُفَ وَأَسْتَمِعُ إِلَى قِصَصِهَا وَأُسَاعِدُهَا فِي قَضَاءِ حَاجَاتِهَا الْيَوْمِيَّةِ.", en: "I am honoured to write to you requesting to participate in voluntary work at your home for a full week during the coming holiday. I have good previous experience dealing with the elderly, as I cared for my grandmother for many years and used to read her the newspapers, listen to her stories, and help her with her daily needs.", tags: ["Bullet 1", "Past Habitual كُنْتُ + Present"] },
          { ar: "أَرْغَبُ بِشِدَّةٍ فِي التَّطَوُّعِ لَدَيْكُمْ لِأَنَّنِي أُؤْمِنُ بِوَاجِبِنَا الْإِنْسَانِيِّ فِي إِدْخَالِ السُّرُورِ عَلَى قُلُوبِ الْمُسِنِّينَ وَتَخْفِيفِ شُعُورِهِمْ بِالْوَحْدَةِ تَقْدِيراً لِعَطَائِهِمُ السَّابِقِ لِلْمُجْتَمَعِ وَرَغْبَةً فِي الِاسْتِفَادَةِ مِنْ حِكْمَتِهِمْ.", en: "I strongly wish to volunteer with you because I believe in our humanitarian duty to bring joy to the hearts of the elderly and reduce their feelings of loneliness in appreciation of their past contribution to society and out of a desire to benefit from their wisdom.", tags: ["Bullet 2", "Justified Opinion"] },
          { ar: "لَا شَكَّ أَنَّ الْعَمَلَ التَّطَوُّعِيَّ ضَرُورِيٌّ لِلشَّبَابِ، إِذْ يُعَلِّمُهُمُ الصَّبْرَ وَالتَّعَاطُفَ وَتَحَمُّلَ الْمَسْؤُولِيَّةِ، كَمَا يُقَوِّي التَّكَافُلَ الِاجْتِمَاعِيَّ بَيْنَ الْأَجْيَالِ الْمُخْتَلِفَةِ.", en: "There is no doubt that voluntary work is essential for young people, as it teaches them patience, empathy, and responsibility, and also strengthens social solidarity between different generations.", tags: ["Bullet 3", "Abstract Lexis"] },
          { ar: "أَمَّا الْجَدِيدُ الَّذِي سَأُقَدِّمُهُ لَهُمْ، فَسَأُدَرِّبُ النُّزَلَاءَ عَلَى اسْتِخْدَامِ الْهَوَاتِفِ الذَّكِيَّةِ حَتَّى يَتَوَاصَلُوا مَعَ أَحْفَادِهِمْ بِسُهُولَةٍ، وَسَأُنَظِّمُ أُمْسِيَاتٍ ثَقَافِيَّةً مُمْتِعَةً وَنُزُهَاتٍ قَصِيرَةً فِي الْحَدِيقَةِ. أَتَطَلَّعُ إِلَى رَدِّكُمُ الْكَرِيمِ، وَلَكُمْ جَزِيلُ الشُّكْرِ وَالِاحْتِرَامِ.", en: "As for the new thing I will offer them, I will train the residents to use smartphones so that they can communicate with their grandchildren easily, and I will organise enjoyable cultural evenings and short walks in the garden. I look forward to your kind reply, with my deepest thanks and respect.", tags: ["Bullet 4", "Future + حَتَّى", "Formal Closing"] }
        ],
        enTranslation: "Respected Care Home Manager, kind greetings. I am honoured to write to you requesting to participate in voluntary work at your home for a full week during the coming holiday. I have good previous experience dealing with the elderly, as I cared for my grandmother for many years and used to read her the newspapers, listen to her stories, and help her with her daily needs. I strongly wish to volunteer with you because I believe in our humanitarian duty to bring joy to the hearts of the elderly and reduce their feelings of loneliness in appreciation of their past contribution to society. There is no doubt that voluntary work is essential for young people, as it teaches them patience, empathy, and responsibility, and also strengthens social solidarity between generations. As for the new thing I will offer them, I will train the residents to use smartphones so that they can communicate with their grandchildren easily, and I will organise enjoyable cultural evenings. With my deepest thanks and respect.",
        bandNote: "Hits 13–16 C&C & 10–12 LK&A: polished formal register, past habitual (كُنْتُ أَقْرَأُ), rich abstract vocabulary, creative Bullet 4 idea, 134 Arabic words."
      },
      markScheme: {
        summary: "28 marks total: Communication & Content (16 marks) + Linguistic Knowledge & Accuracy (12 marks). Formal register required; approx. 130–150 words.",
        grids: [H24_Q2_CC_GRID, H24_Q2_LKA_GRID]
      },
      tip: "<strong>Examiner Tip (Q2b):</strong> Notice the prompt uses both <strong>الْمُسِنِّينَ</strong> and <strong>كِبَارِ السِّنِّ</strong> for 'the elderly' — alternating between both in your letter shows strong vocabulary variety!"
    },

    /* ========================================================================
       QUESTION 3 — Translation: Making our town greener (12 marks · Compulsory)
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
      topicCode: "T5",
      topicName: "Global Dimension · Environment",
      type: "Translation (EN → AR) · 12 marks",
      isTranslation: true,
      englishTitle: "Making our town greener",
      arInstruction: "تَرْجِمِ الْقِطْعَةَ التَّالِيَةَ إِلَى اللُّغَةِ الْعَرَبِيَّةِ:",
      enPassage: "My name is Nawal and I am very worried about global warming. My friends and family are hoping to make our town greener and cleaner. We recently started recycling, using bicycles or electric cars and eating more vegetables. I would like people in my area to have more information about climate change, to protect the environment.",
      workspaceChecklist: [
        "S1: My name is Nawal (fem!) & very worried about global warming.",
        "S2: My friends & family hope to make our town greener & cleaner.",
        "S3: Recently started recycling, bikes/electric cars, more vegetables (Past).",
        "S4: Would like people in my area to have more info on climate change, to protect environment."
      ],
      plan: {
        targetBand: "Band 10–12 (Full meaning + Consistent accuracy)",
        questionTranslation: [
          { role: "Task", ar: "تَرْجِمِ الْقِطْعَةَ التَّالِيَةَ إِلَى اللُّغَةِ الْعَرَبِيَّةِ:", en: "Translate the following passage into Arabic:" },
          { role: "Clause 1", ar: "اِسْمِي نَوَالُ وَأَنَا قَلِقَةٌ جِدّاً مِنْ ظَاهِرَةِ الِاحْتِبَاسِ الْحَرَارِيِّ.", en: "My name is Nawal and I am very worried about global warming." },
          { role: "Clause 2", ar: "يَأْمُلُ أَصْدِقَائِي وَعَائِلَتِي فِي جَعْلِ مَدِينَتِنَا أَكْثَرَ خُضْرَةً وَنَظَافَةً.", en: "My friends and family are hoping to make our town greener and cleaner." },
          { role: "Clause 3", ar: "بَدَأْنَا مُؤَخَّراً فِي إِعَادَةِ التَّدْوِيرِ، بِاسْتِخْدَامِ الدَّرَّاجَاتِ أَوِ السَّيَّارَاتِ الْكَهْرَبَائِيَّةِ وَتَنَاوُلِ الْمَزِيدِ مِنَ الْخَضْرَوَاتِ.", en: "We recently started recycling, using bicycles or electric cars and eating more vegetables." },
          { role: "Clause 4", ar: "أَوَدُّ أَنْ يَحْصُلَ النَّاسُ فِي مِنْطَقَتِي عَلَى الْمَزِيدِ مِنَ الْمَعْلُومَاتِ حَوْلَ تَغَيُّرِ الْمُنَاخِ لِحِمَايَةِ الْبِيئَةِ.", en: "I would like people in my area to have more information about climate change, to protect the environment." }
        ],
        registerGuide: "Watch out for <strong>feminine agreement</strong> right in Sentence 1 (<strong>نَوَال</strong> is a female name → <strong>قَلِقَةٌ</strong>, not قَلِقٌ!), key environment terms (<strong>الِاحْتِبَاسِ الْحَرَارِيِّ</strong>, <strong>إِعَادَةِ التَّدْوِيرِ</strong>, <strong>تَغَيُّرِ الْمُنَاخِ</strong>), and the past tense shift in Sentence 3 (<strong>بَدَأْنَا مُؤَخَّراً</strong>).",
        bullets: [
          {
            heading: "Sentence 1 · Nawal & Global Warming",
            tense: "Present (Fem.)",
            arPrompt: "اِسْمِي نَوَالُ وَأَنَا قَلِقَةٌ جِدّاً مِنْ ظَاهِرَةِ الِاحْتِبَاسِ الْحَرَارِيِّ.",
            enGuide: "\"My name is Nawal and I am very worried about global warming.\"",
            ideas: "Nawal = female → قَلِقَةٌ جِدّاً. Global warming = الِاحْتِبَاسِ الْحَرَارِيِّ."
          },
          {
            heading: "Sentence 2 · Greener & Cleaner",
            tense: "Present + Comparative",
            arPrompt: "يَأْمُلُ أَصْدِقَائِي وَعَائِلَتِي فِي جَعْلِ مَدِينَتِنَا أَكْثَرَ خُضْرَةً وَنَظَافَةً.",
            enGuide: "\"My friends and family are hoping to make our town greener and cleaner.\"",
            ideas: "Comparative with colour/noun: أَكْثَرَ خُضْرَةً وَنَظَافَةً (greener and cleaner)."
          },
          {
            heading: "Sentence 3 · Eco-Friendly Habits",
            tense: "Past Tense",
            arPrompt: "بَدَأْنَا مُؤَخَّراً فِي إِعَادَةِ التَّدْوِيرِ، بِاسْتِخْدَامِ الدَّرَّاجَاتِ أَوِ السَّيَّارَاتِ الْكَهْرَبَائِيَّةِ وَتَنَاوُلِ الْمَزِيدِ مِنَ الْخَضْرَوَاتِ.",
            enGuide: "\"We recently started recycling, using bicycles or electric cars and eating more vegetables.\"",
            ideas: "Recently = مُؤَخَّراً. Recycling = إِعَادَةِ التَّدْوِيرِ. Electric cars = السَّيَّارَاتِ الْكَهْرَبَائِيَّةِ."
          },
          {
            heading: "Sentence 4 · Climate Change & Environment",
            tense: "Present + Subjunctive",
            arPrompt: "أَوَدُّ أَنْ يَحْصُلَ النَّاسُ فِي مِنْطَقَتِي عَلَى الْمَزِيدِ مِنَ الْمَعْلُومَاتِ حَوْلَ تَغَيُّرِ الْمُنَاخِ لِحِمَايَةِ الْبِيئَةِ.",
            enGuide: "\"I would like people in my area to have more information about climate change, to protect the environment.\"",
            ideas: "More information = الْمَزِيدِ مِنَ الْمَعْلُومَاتِ. Climate change = تَغَيُّرِ الْمُنَاخِ. To protect the environment = لِحِمَايَةِ الْبِيئَةِ."
          }
        ],
        vocab: [
          { ar: "قَلِقَةٌ جِدّاً مِنْ", en: "very worried (f.) about" },
          { ar: "الِاحْتِبَاسُ الْحَرَارِيُّ", en: "global warming" },
          { ar: "أَكْثَرُ خُضْرَةً وَنَظَافَةً", en: "greener and cleaner" },
          { ar: "بَدَأْنَا مُؤَخَّراً", en: "we recently started" },
          { ar: "إِعَادَةُ التَّدْوِيرِ", en: "recycling" },
          { ar: "الدَّرَّاجَاتُ", en: "bicycles" },
          { ar: "السَّيَّارَاتُ الْكَهْرَبَائِيَّةُ", en: "electric cars" },
          { ar: "الْمَزِيدُ مِنَ الْخَضْرَوَاتِ", en: "more vegetables" },
          { ar: "تَغَيُّرُ الْمُنَاخِ", en: "climate change" },
          { ar: "لِحِمَايَةِ الْبِيئَةِ", en: "to protect the environment" }
        ],
        grammar: [
          {
            title: "Compound Comparative for Colours: أَكْثَرَ خُضْرَةً",
            band: "Band 10–12 Accuracy",
            note: "In Arabic, colours (أَخْضَر) cannot take a direct comparative — use أَكْثَرَ + masdar (خُضْرَةً — greenness).",
            ar: "جَعْلِ مَدِينَتِنَا أَكْثَرَ خُضْرَةً وَنَظَافَةً.",
            en: "making our town greener and cleaner."
          },
          {
            title: "Subjunctive Wish + Purpose: أَوَدُّ أَنْ ... لِـ",
            band: "Band 10–12 Accuracy",
            note: "Use أَوَدُّ أَنْ يَحْصُلَ النَّاسُ عَلَى (I would like people to obtain) + لِحِمَايَةِ (to protect).",
            ar: "أَوَدُّ أَنْ يَحْصُلَ النَّاسُ عَلَى الْمَزِيدِ مِنَ الْمَعْلُومَاتِ لِحِمَايَةِ الْبِيئَةِ.",
            en: "I would like people to have more information to protect the environment."
          },
          {
            title: "Past Time Frame + Plural Action (فِي الْأُسْبُوعِ الْمَاضِي)",
            band: "Band 10–12 Accuracy",
            note: "Keep 1st-person plural past verbs (جَمَعْنَا / زَرَعْنَا) consistent across linked clauses.",
            ar: "فِي الْأُسْبُوعِ الْمَاضِي جَمَعْنَا الْقُمَامَةَ مِنَ الْحَدِيقَةِ وَزَرَعْنَا أَشْجَاراً جَدِيدَةً.",
            en: "Last week we collected litter from the park and planted new trees."
          },
          {
            title: "Negating the Present & Future (لَا / لَنْ)",
            band: "Band 10–12 Accuracy",
            note: "Use لَا + present for general facts and لَنْ + subjunctive for strong future negation.",
            ar: "إِذَا لَمْ نَحْمِ الطَّبِيعَةَ الْآنَ، فَلَنْ تَبْقَى مَدِينَتُنَا نَظِيفَةً فِي الْمُسْتَقْبَلِ.",
            en: "If we do not protect nature now, our town will not remain clean in the future."
          }
        ],
        upgrade: {
          midLabel: "Band 4–6 (Errors / Interference)",
          midAr: "اِسْمِي نَوَالُ وَأَنَا قَلِقٌ مِنْ حَرَارَةِ الْعَالَمِ. نَبْدَأُ تَدْوِيرَ وَنَأْكُلُ خَضَارَ.",
          midEn: "My name is Nawal and I am worried (m.) about the world's heat. We start recycling and we eat vegetables.",
          midWhy: "Wrong gender (قَلِقٌ for Nawal), present instead of past (نَبْدَأُ instead of بَدَأْنَا), missing 'very', 'recently', 'electric cars', 'more'.",
          topLabel: "Band 10–12 (Official Standard)",
          topAr: "اِسْمِي نَوَالُ وَأَنَا قَلِقَةٌ جِدّاً مِنْ ظَاهِرَةِ الِاحْتِبَاسِ الْحَرَارِيِّ. بَدَأْنَا مُؤَخَّراً فِي إِعَادَةِ التَّدْوِيرِ بِاسْتِخْدَامِ الدَّرَّاجَاتِ أَوِ السَّيَّارَاتِ الْكَهْرَبَائِيَّةِ.",
          topEn: "My name is Nawal and I am very worried (f.) about the phenomenon of global warming. Recently we started recycling and using bicycles or electric cars.",
          topWhy: "Accurate feminine agreement, exact GCSE environmental vocabulary, correct past tense بَدَأْنَا مُؤَخَّراً."
        }
      },
      model: {
        wordCount: 47,
        paragraphs: [
          { ar: "اِسْمِي نَوَالُ وَأَنَا قَلِقَةٌ جِدّاً مِنْ ظَاهِرَةِ الِاحْتِبَاسِ الْحَرَارِيِّ.", en: "My name is Nawal and I am very worried about global warming.", tags: ["Sentence 1", "Feminine قَلِقَةٌ"] },
          { ar: "يَأْمُلُ أَصْدِقَائِي وَعَائِلَتِي فِي جَعْلِ مَدِينَتِنَا أَكْثَرَ خُضْرَةً وَنَظَافَةً.", en: "My friends and family are hoping to make our town greener and cleaner.", tags: ["Sentence 2", "Comparative"] },
          { ar: "بَدَأْنَا مُؤَخَّراً فِي إِعَادَةِ التَّدْوِيرِ، بِاسْتِخْدَامِ الدَّرَّاجَاتِ أَوِ السَّيَّارَاتِ الْكَهْرَبَائِيَّةِ وَتَنَاوُلِ الْمَزِيدِ مِنَ الْخَضْرَوَاتِ.", en: "We recently started recycling, using bicycles or electric cars and eating more vegetables.", tags: ["Sentence 3", "Past + Masdars"] },
          { ar: "أَوَدُّ أَنْ يَحْصُلَ النَّاسُ فِي مِنْطَقَتِي عَلَى الْمَزِيدِ مِنَ الْمَعْلُومَاتِ حَوْلَ تَغَيُّرِ الْمُنَاخِ لِحِمَايَةِ الْبِيئَةِ.", en: "I would like people in my area to have more information about climate change, to protect the environment.", tags: ["Sentence 4", "Subjunctive + Purpose"] }
        ],
        enTranslation: "My name is Nawal and I am very worried about global warming. My friends and family are hoping to make our town greener and cleaner. We recently started recycling, using bicycles or electric cars and eating more vegetables. I would like people in my area to have more information about climate change, to protect the environment.",
        bandNote: "Based directly on the official Pearson Edexcel Summer 2024 1AA0/4H Mark Scheme example response (page 13), fully vocalised."
      },
      markScheme: {
        summary: "12 marks total: assesses both Communication & Content and Linguistic Knowledge & Accuracy across the whole paragraph.",
        grids: [H24_Q3_TRANS_GRID],
        officialExampleAr: "اِسْمِي نَوَالُ وَأَنَا قَلِقَةٌ جِدّاً مِنْ ظَاهِرَةِ الِاحْتِبَاسِ الْحَرَارِيِّ. يَأْمُلُ أَصْدِقَائِي وَعَائِلَتِي فِي جَعْلِ مَدِينَتِنَا أَكْثَرَ خُضْرَةً وَنَظَافَةً. بَدَأْنَا مُؤَخَّراً فِي إِعَادَةِ التَّدْوِيرِ، بِاسْتِخْدَامِ الدَّرَّاجَاتِ أَوِ السَّيَّارَاتِ الْكَهْرَبَائِيَّةِ وَتَنَاوُلِ الْمَزِيدِ مِنَ الْخَضْرَوَاتِ. أَوَدُّ أَنْ يَحْصُلَ النَّاسُ فِي مِنْطَقَتِي عَلَى الْمَزِيدِ مِنَ الْمَعْلُومَاتِ حَوْلَ تَغَيُّرِ الْمُنَاخِ لِحِمَايَةِ الْبِيئَةِ."
      },
      tip: "<strong>Examiner Tip (Q3):</strong> Three classic GCSE Arabic traps in one paragraph: (1) <strong>نَوَال</strong> is feminine → <strong>قَلِقَةٌ</strong>; (2) 'greener' uses <strong>أَكْثَرَ خُضْرَةً</strong>; (3) don't miss the environment trio: <strong>الِاحْتِبَاسُ الْحَرَارِيُّ</strong> (global warming), <strong>إِعَادَةُ التَّدْوِيرِ</strong> (recycling), and <strong>تَغَيُّرُ الْمُنَاخِ</strong> (climate change)."
    }
  ]
};
