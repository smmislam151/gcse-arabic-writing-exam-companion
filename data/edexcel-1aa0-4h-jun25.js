/* ============================================================================
   Pearson Edexcel GCSE (9–1) Arabic — 1AA0/4H (Higher Tier) — June 2025
   Full Paper Replication, Guided Band Planning, Vocab/Grammar, Models & MS
   ============================================================================ */

const Q1_CC_GRID = {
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
        <li><strong>Communicates information relevant to the task with expansion of key points and ideas</strong> (all 4 bullet points must be covered).</li>
        <li><strong>Effective adaptation of language</strong> to narrate, inform, interest and give convincing personal opinions.</li>
        <li><strong>Frequent examples of creative language use</strong> to express individual thoughts and ideas; a variety of vocabulary and expression, some examples of uncommon language.</li>
        <li><strong>Appropriate use of register and style throughout</strong> (informal), with minimal inconsistency.</li>
      </ul>`
    }
  ]
};

const Q1_LKA_GRID = {
  title: "Question 1: Linguistic Knowledge and Accuracy Mark Grid — Higher Tier (8 marks)",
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

const Q2_CC_GRID = {
  title: "Question 2: Communication and Content Mark Grid — Higher Tier (16 marks)",
  bands: [
    { mark: "0", descHTML: "No rewardable material." },
    {
      mark: "1–4",
      descHTML: `<ul>
        <li>Communicates occasionally detailed information relevant to the task with occasionally effective development of key points and ideas.</li>
        <li>Some effective adaptation of language to narrate, inform, interest/convince.</li>
        <li>Occasional examples of creative use of language to express individual thoughts, ideas and points of view, occasional justification; mainly common, familiar language.</li>
        <li>Appropriate use of register and style with the occasional inconsistency.</li>
      </ul>`
    },
    {
      mark: "5–8",
      descHTML: `<ul>
        <li>Communicates some detailed information relevant to the task, frequently effective development of key points and ideas.</li>
        <li>Frequently effective adaptation of language to narrate, inform, interest/convince.</li>
        <li>Examples of creative use of language to express some individual thoughts, ideas and points of view, some justified; some variation of vocabulary with some uncommon language.</li>
        <li>Appropriate use of register and style with few inconsistencies.</li>
      </ul>`
    },
    {
      mark: "9–12",
      descHTML: `<ul>
        <li>Communicates detailed information relevant to the task, with mostly effective development of key points and ideas.</li>
        <li>Mostly effective adaptation of language to narrate, inform, interest/convince.</li>
        <li>Creative use of language to express a range of individual thoughts, ideas and points of view, most justified; variety of vocabulary and expression, frequent uncommon language.</li>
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

const Q2_LKA_GRID = {
  title: "Question 2: Linguistic Knowledge and Accuracy Mark Grid — Higher Tier (12 marks)",
  bands: [
    { mark: "0", descHTML: "No rewardable material." },
    {
      mark: "1–3",
      descHTML: `<ul>
        <li>Uses a variety of mainly straightforward grammatical structures, occasional examples of repetitive complex language.</li>
        <li>Occasional sequences of fluent writing, occasionally extended, well-linked sentences.</li>
        <li>Straightforward structures largely accurate with occasional accurate complex language; some successful references to past, present and future; errors sometimes hinder clarity.</li>
      </ul>`
    },
    {
      mark: "4–6",
      descHTML: `<ul>
        <li>Some variation of grammatical structures, including some repetitive instances of complex language.</li>
        <li>Prolonged sequences of fluent writing, some extended, well-linked sentences.</li>
        <li>Generally accurate language and structures, frequently successful references to past, present and future events; errors occasionally hinder clarity.</li>
      </ul>`
    },
    {
      mark: "7–9",
      descHTML: `<ul>
        <li>Uses a variety of grammatical structures, including some different examples of complex language.</li>
        <li>Predominantly fluent response; frequent extended sentences, mostly well linked.</li>
        <li>Mostly accurate language and structures, mostly successful references to past, present and future events; errors rarely hinder clarity.</li>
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

const Q3_TRANS_GRID = {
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
  id: "edexcel-1aa0-4h-jun25",
  board: "Pearson Edexcel",
  title: "GCSE Arabic — Paper 4: Writing in Arabic (Higher Tier)",
  code: "1AA0/4H",
  series: "June 2025",
  examDate: "Tuesday 3 June 2025 · Morning · Time allowed: 1 hour 25 minutes · No dictionary",
  refCode: "P78897A / 1AA0_4H_2506_MS",
  totalMarks: 60,

  aoBreakdown: [
    { id: "Q1", label: "Q1 · Informal Writing (80–90w)", sub: "C&C 12m + LK&A 8m · Choose 1(a) or 1(b)", marks: 20, pct: 33 },
    { id: "Q2", label: "Q2 · Formal Writing (130–150w)", sub: "C&C 16m + LK&A 12m · Choose 2(a) or 2(b)", marks: 28, pct: 47 },
    { id: "Q3", label: "Q3 · Translation (EN → AR)", sub: "Combined C&C & LK&A · Approx. 15 mins", marks: 12, pct: 20 }
  ],

  topicBreakdown: [
    { code: "T1", name: "Identity & Culture (Cinema / Pets)", questions: "Q1(a) or Q1(b)", marks: 20, pct: 33 },
    { code: "T3/T4", name: "School & Future Aspirations (Sports / Jobs)", questions: "Q2(a) or Q2(b)", marks: 28, pct: 47 },
    { code: "T2", name: "Local Area, Holiday & Travel (Oman Trip)", questions: "Q3 (Compulsory)", marks: 12, pct: 20 }
  ],

  questions: [
    /* ========================================================================
       QUESTION 1(a) — Going to the cinema (20 marks · 80–90 words)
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
      topicName: "Identity & Culture · Cinema",
      type: "Informal Email · 80–90 words",
      choiceNote: "Choose either Question 1(a) or Question 1(b). Both options are included below for full revision.",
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
        "3 tenses + connectives"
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
        registerGuide: "Write an <strong>informal email</strong> to your friend Othman. Open warmly (e.g. أَهْلاً عُثْمَان / عَزِيزِي عُثْمَان), address him directly using 2nd-person masculine singular (أَنْتَ / كَ), ask him an engaging question to invite him, and sign off warmly (أَرَاكَ قَرِيباً).",
        bullets: [
          {
            heading: "Bullet 1 · Film & Day",
            tense: "Present / Future",
            arPrompt: "اِسْمُ الْفِيلْمِ وَيَوْمُ الْعَرْضِ",
            enGuide: "Give a clear film title (real or invented) and the exact day/time of the showing, and invite Othman.",
            ideas: "e.g. «رِحْلَةٌ إِلَى الصَّحْرَاءِ» (Journey to the Desert), showing next Saturday evening at 7 pm; ask if he wants to come."
          },
          {
            heading: "Bullet 2 · How You Heard",
            tense: "Past Tense",
            arPrompt: "كَيْفَ سَمِعْتَ عَنْ هَذَا الْفِيلْمِ",
            enGuide: "Narrate in the past tense how you discovered the film.",
            ideas: "Watched an exciting trailer on social media / my brother recommended it after watching it last week / read positive reviews online."
          },
          {
            heading: "Bullet 3 · Why You Love Cinema",
            tense: "Present + Opinion",
            arPrompt: "لِمَاذَا تُحِبُّ أَنْ تَذْهَبَ إِلَى السِّينَمَا",
            enGuide: "Give a justified personal opinion about going to the cinema rather than watching at home.",
            ideas: "Giant screen, clear surround sound, exciting atmosphere with friends, eating popcorn, escaping study stress."
          },
          {
            heading: "Bullet 4 · After the Film",
            tense: "Future Tense",
            arPrompt: "مَاذَا سَتَفْعَلُ بَعْدَ مُشَاهَدَةِ الْفِيلْمِ",
            enGuide: "State specific plans after the film using سَـ or سَوْفَ.",
            ideas: "Go to a nearby Arabic restaurant for dinner, discuss the ending over coffee/juice, then walk home."
          }
        ],
        vocab: [
          { ar: "تَذَاكِرُ السِّينَمَا", en: "cinema tickets" },
          { ar: "يَوْمُ الْعَرْضِ", en: "day of the showing" },
          { ar: "أَدْعُوكَ لِحُضُورِ", en: "I invite you to attend" },
          { ar: "شَاهَدْتُ إِعْلَاناً مُشَوِّقاً", en: "I watched an exciting trailer" },
          { ar: "وَسَائِلُ التَّوَاصُلِ الِاجْتِمَاعِيِّ", en: "social media" },
          { ar: "الشَّاشَةُ الْعِمْلَاقَةُ", en: "the giant screen" },
          { ar: "الصَّوْتُ النَّقِيُّ", en: "clear sound" },
          { ar: "الْأَجْوَاءُ الْحَمَاسِيَّةُ", en: "exciting atmosphere" },
          { ar: "تَنَاوُلُ الْفُشَارِ", en: "eating popcorn" },
          { ar: "مَطْعَمٌ قَرِيبٌ", en: "a nearby restaurant" },
          { ar: "سَنَتَنَاوَلُ الْعَشَاءَ", en: "we will have dinner" },
          { ar: "سَنُنَاقِشُ أَحْدَاثَ الْفِيلْمِ", en: "we will discuss the film's events" }
        ],
        grammar: [
          {
            title: "Subjunctive with أَنْ (Verb + to + Verb)",
            band: "Band 7–8 LK&A",
            note: "Use أُحِبُّ أَنْ / أُرِيدُ أَنْ / أَتَمَنَّى أَنْ followed by a present verb with fatha (مَنْصُوب).",
            ar: "أُرِيدُ أَنْ أَحْجِزَ تَذْكِرَتَيْنِ لِيَوْمِ السَّبْتِ الْقَادِمِ.",
            en: "I want to book two tickets for next Saturday."
          },
          {
            title: "Past Tense Narration with قَدْ / لَقَدْ",
            band: "Band 7–8 LK&A",
            note: "Strengthen past narration with لَقَدْ + past verb and a time marker (أَمْسِ / الْأُسْبُوعَ الْمَاضِيَ).",
            ar: "لَقَدْ سَمِعْتُ عَنْ هَذَا الْفِيلْمِ أَمْسِ عِنْدَمَا نَصَحَنِي بِهِ أَخِي.",
            en: "I heard about this film yesterday when my brother recommended it to me."
          },
          {
            title: "Justified Opinion + Comparative",
            band: "Band 10–12 C&C",
            note: "Compare cinema to home using أَكْثَرُ ... مِنْ or أَفْضَلُ مِنْ and justify with لِأَنَّ.",
            ar: "الذَّهَابُ إِلَى السِّينَمَا أَكْثَرُ مُتْعَةً مِنَ الْمُشَاهَدَةِ فِي الْبَيْتِ لِأَنَّ الشَّاشَةَ كَبِيرَةٌ.",
            en: "Going to the cinema is more enjoyable than watching at home because the screen is big."
          },
          {
            title: "Future Plan with سَـ / سَوْفَ + Connective",
            band: "Band 7–8 LK&A",
            note: "Link future actions smoothly with ثُمَّ (then) and وَبَعْدَ ذَلِكَ (after that).",
            ar: "وَبَعْدَ الْفِيلْمِ سَنَذْهَبُ إِلَى مَطْعَمٍ قَرِيبٍ ثُمَّ سَنَتَحَدَّثُ عَنِ النِّهَايَةِ.",
            en: "And after the film we will go to a nearby restaurant, then we will talk about the ending."
          }
        ],
        upgrade: {
          midLabel: "Band 4–6 C&C",
          midAr: "أَنَا أُحِبُّ السِّينَمَا لِأَنَّهَا جَمِيلَةٌ. أُشَاهِدُ أَفْلَاماً مَعَ أَصْدِقَائِي.",
          midEn: "I like the cinema because it is nice. I watch films with my friends.",
          midWhy: "Short, repetitive sentences with basic vocabulary (جَمِيلَة) and minimal development of the opinion.",
          topLabel: "Band 10–12 C&C",
          topAr: "فِي الْحَقِيقَةِ، أُفَضِّلُ الذَّهَابَ إِلَى السِّينَمَا عَلَى الْمُشَاهَدَةِ فِي الْبَيْتِ لِأَنَّ الشَّاشَةَ الْعِمْلَاقَةَ وَالصَّوْتَ النَّقِيَّ يَجْعَلَانِ التَّجْرِبَةَ لَا تُنْسَى!",
          topEn: "In fact, I prefer going to the cinema over watching at home because the giant screen and crisp sound make the experience unforgettable!",
          topWhy: "Engaging discourse marker (فِي الْحَقِيقَةِ), preference comparison (أُفَضِّلُ ... عَلَى), dual verb agreement (يَجْعَلَانِ), and idiomatic expression (لَا تُنْسَى — unforgettable)."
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
        bandNote: "Hits 10–12 C&C & 7–8 LK&A: all 4 bullets expanded, consistent friendly register to Othman, past/present/future handled accurately, comparative + connective variety, 85 Arabic words."
      },
      markScheme: {
        summary: "20 marks total: Communication & Content (12 marks) + Linguistic Knowledge & Accuracy (8 marks). Informal register required; approx. 80–90 words.",
        grids: [Q1_CC_GRID, Q1_LKA_GRID]
      },
      tip: "<strong>Examiner Tip (Q1a):</strong> Notice the prompt specifically names your friend <strong>عُثْمَان</strong> (masculine) — keep all greetings, verbs, and pronouns informal and masculine singular (أَدْعُوكَ، كَيْفَ حَالُكَ، هَلْ تُرِيدُ). Don't forget to actually <em>invite</em> him, not just describe the film!"
    },

    /* ========================================================================
       QUESTION 1(b) — Looking after my dog (20 marks · 80–90 words)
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
      topicName: "Identity & Culture · Pets & Travel",
      type: "Informal Message · 80–90 words",
      choiceNote: "Alternative to Question 1(a). In the exam, answer only 1(a) OR 1(b).",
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
        "3 tenses + connectives"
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
        registerGuide: "Write an <strong>informal email/message</strong> to your <strong>female neighbour (جَارَتِكِ / جَارَتِكَ)</strong>. Crucial grammar point: address her using <strong>feminine singular</strong> forms (عَزِيزَتِي جَارَتِي، شُكْراً لَكِ، أَعْتَمِدُ عَلَيْكِ، هَلْ يُمْكِنُكِ).",
        bullets: [
          {
            heading: "Bullet 1 · Dog's Meals",
            tense: "Present Tense",
            arPrompt: "وَجَبَاتُ طَعَامِ الْكَلْبِ",
            enGuide: "Explain clearly what and when the dog eats each day.",
            ideas: "Eats twice a day: dry food in the morning at 8 am, and meat with rice in the evening; needs fresh cold water always."
          },
          {
            heading: "Bullet 2 · Who Looked After Him Before",
            tense: "Past Tense",
            arPrompt: "مَنِ الَّذِي اهْتَمَّ بِهِ مِنْ قَبْلُ",
            enGuide: "Say in the past tense who took care of him previously (and why they can't this time).",
            ideas: "Last summer my cousin/uncle looked after him and took him to the park, but this week he is busy with exams/work."
          },
          {
            heading: "Bullet 3 · Why You Love Your Dog",
            tense: "Present + Opinion",
            arPrompt: "لِمَاذَا تُحِبُّ كَلْبَكَ",
            enGuide: "Express personal affection with reasons and descriptive adjectives.",
            ideas: "Loyal, playful, intelligent; waits for me every day after school and makes the whole family laugh."
          },
          {
            heading: "Bullet 4 · When You Will Return",
            tense: "Future Tense",
            arPrompt: "مَتَى سَتَرْجِعُ مِنَ السَّفَرِ",
            enGuide: "Give the exact return day/time in the future tense and thank her.",
            ideas: "I will return next Sunday afternoon and I will bring you a small souvenir gift from my trip."
          }
        ],
        vocab: [
          { ar: "جَارَتِي الْعَزِيزَةُ", en: "my dear (female) neighbour" },
          { ar: "شُكْراً جَزِيلاً لَكِ", en: "thank you very much (to a female)" },
          { ar: "الِاهْتِمَامُ بِكَلْبِي", en: "looking after my dog" },
          { ar: "مَرَّتَيْنِ فِي الْيَوْمِ", en: "twice a day" },
          { ar: "الطَّعَامُ الْجَافُّ", en: "dry food" },
          { ar: "مَاءٌ نَظِيفٌ وَبَارِدٌ", en: "clean, cold water" },
          { ar: "فِي السَّابِقِ / مِنْ قَبْلُ", en: "previously / before" },
          { ar: "وَفِيٌّ وَذَكِيٌّ وَمَرِحٌ", en: "loyal, clever, and playful" },
          { ar: "فَرْدٌ مِنَ الْعَائِلَةِ", en: "a member of the family" },
          { ar: "سَأَرْجِعُ مِنَ السَّفَرِ", en: "I will return from the trip" },
          { ar: "سَأُحْضِرُ لَكِ هَدِيَّةً", en: "I will bring you a gift" },
          { ar: "إِجَازَةٌ قَصِيرَةٌ", en: "a short holiday" }
        ],
        grammar: [
          {
            title: "Feminine Singular Pronouns (ـكِ)",
            band: "Band 7–8 LK&A",
            note: "Because the prompt says جَارَتِكَ (female neighbour), use كِ consistently to avoid gender mismatch.",
            ar: "أَشْكُرُكِ كَثِيراً عَلَى مُسَاعَدَتِكِ الطَّيِّبَةِ لِي.",
            en: "I thank you (f.) very much for your (f.) kind help to me."
          },
          {
            title: "Contrast with وَلَكِنَّ (Past + Present)",
            band: "Band 7–8 LK&A",
            note: "Link who looked after him in the past with why they can't now using وَلَكِنَّهُ.",
            ar: "فِي الصَّيْفِ الْمَاضِي اهْتَمَّ بِهِ ابْنُ عَمِّي، وَلَكِنَّهُ مَشْغُولٌ هَذَا الْأُسْبُوعَ.",
            en: "Last summer my cousin looked after him, but he is busy this week."
          },
          {
            title: "Relative Pronoun الَّذِي (Extended Sentence)",
            band: "Band 7–8 LK&A",
            note: "Extend descriptions of your dog naturally with الَّذِي.",
            ar: "أُحِبُّ كَلْبِي لِأَنَّهُ صَدِيقٌ وَفِيٌّ يَنْتَظِرُنِي كُلَّ يَوْمٍ.",
            en: "I love my dog because he is a loyal friend who waits for me every day."
          },
          {
            title: "Future Return + Polite Promise",
            band: "Band 10–12 C&C",
            note: "Combine سَـ future verbs with a warm personal touch.",
            ar: "سَأَرْجِعُ يَوْمَ الْأَحَدِ الْقَادِمِ وَسَأُحْضِرُ لَكِ هَدِيَّةً تَذْكَارِيَّةً.",
            en: "I will return next Sunday and I will bring you a souvenir gift."
          }
        ],
        upgrade: {
          midLabel: "Band 4–6 C&C",
          midAr: "كَلْبِي يَأْكُلُ فِي الصَّبَاحِ. أُحِبُّ كَلْبِي لِأَنَّهُ جَمِيلٌ وَلَطِيفٌ.",
          midEn: "My dog eats in the morning. I love my dog because he is pretty and gentle.",
          midWhy: "Brief and predictable; lacks specific meal details and original reasons for loving the dog.",
          topLabel: "Band 10–12 C&C",
          topAr: "يَتَنَاوَلُ كَلْبِي وَجْبَتَيْنِ يَوْمِيّاً: الطَّعَامَ الْجَافَّ صَبَاحاً وَاللَّحْمَ مَسَاءً، وَيَجِبُ تَغْيِيرُ مَائِهِ بِاسْتِمْرَارٍ. أُحِبُّهُ كَثِيراً لِأَنَّهُ وَفِيٌّ جِدّاً وَيُدْخِلُ السَّعَادَةَ عَلَى قَلْبِي كُلَّ يَوْمٍ.",
          topEn: "My dog eats two meals daily: dry food in the morning and meat in the evening, and his water must be changed regularly. I love him very much because he is very loyal and brings happiness to my heart every day.",
          topWhy: "Specific expanded details (dual وَجْبَتَيْنِ, adverbs صَبَاحاً/مَسَاءً), modal necessity (يَجِبُ), and expressive idiomatic Arabic (يُدْخِلُ السَّعَادَةَ عَلَى قَلْبِي)."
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
        bandNote: "Hits 10–12 C&C & 7–8 LK&A: consistent feminine singular address (ـكِ), all 4 bullets thoroughly expanded, accurate past/present/future, varied connectors (بِالنِّسْبَةِ لِـ، وَلَكِنَّ، فِي الْوَاقِعِ، كَمَا أَنَّ), 85 Arabic words."
      },
      markScheme: {
        summary: "20 marks total: Communication & Content (12 marks) + Linguistic Knowledge & Accuracy (8 marks). Informal register required; approx. 80–90 words.",
        grids: [Q1_CC_GRID, Q1_LKA_GRID]
      },
      tip: "<strong>Examiner Tip (Q1b):</strong> Watch out for the gender of the recipient! <strong>جَارَتِك</strong> is a <em>female</em> neighbour, so use <strong>كِ</strong> (e.g. أَشْكُرُكِ، عَزِيزَتِي) rather than masculine <strong>كَ</strong> — this shows strong linguistic accuracy."
    },

    /* ========================================================================
       QUESTION 2(a) — Sports at school (28 marks · 130–150 words)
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
      topicCode: "T3/T4",
      topicName: "School · Sports at School",
      type: "Formal Letter · 130–150 words",
      choiceNote: "Choose either Question 2(a) or Question 2(b). Both options are included below for full revision.",
      englishTitle: "Sports at school",
      wordMin: 130,
      wordMax: 150,
      arScenario: "طَلَبَ مِنْكَ مُدَرِّسُكَ أَنْ تَكْتُبَ عَنْ نَشَاطٍ رِيَاضِيٍّ فِي مَدْرَسَتِكَ.",
      arTask: "اُكْتُبْ رِسَالَةً رَسْمِيَّةً إِلَى مُدَرِّسِكَ عَنْ هَذَا النَّشَاطِ.",
      arBulletIntro: "يَجِبُ أَنْ تَحْتَوِيَ هَذِهِ الرِّسَالَةُ عَلَى النِّقَاطِ التَّالِيَةِ:",
      arBullets: [
        "رَأْيُكَ فِي الرِّيَاضَةِ فِي مَدْرَسَتِكَ",
        "نَشَاطٌ رِيَاضِيٌّ ذَهَبْتَ إِلَيْهِ مُؤَخَّراً فِي مَدْرَسَتِكَ",
        "لِمَاذَا يَهْتَمُّ الشَّبَابُ بِالرِّيَاضَةِ",
        "رِيَاضَةٌ تُرِيدُ أَنْ تُمَارِسَهَا فِي مَدْرَسَتِكَ فِي الْمُسْتَقْبَلِ."
      ],
      arJustify: "بَرِّرْ أَفْكَارَكَ وَآرَاءَكَ",
      arWordInstruction: "اُكْتُبْ مَا بَيْنَ 130 – 150 كَلِمَةً بِاللُّغَةِ الْعَرَبِيَّةِ.",
      letterOpening: "السَّيِّدُ الْمُدَرِّسُ:",
      letterClosing: "وَلَكُمْ جَزِيلُ الشُّكْرِ وَالِاحْتِرَامِ",
      workspaceChecklist: [
        "Formal tone (تَحِيَّةً طَيِّبَةً وَبَعْدُ)",
        "B1: Opinion on school sports + justification",
        "B2: Recent school sports activity (Past)",
        "B3: Why young people care about sports (Analysis)",
        "B4: Sport for the future + reason (Future)",
        "Complex structures + 130–150 words"
      ],
      plan: {
        targetBand: "Band 13–16 (C&C) + Band 10–12 (LK&A)",
        questionTranslation: [
          { role: "Scenario", ar: "طَلَبَ مِنْكَ مُدَرِّسُكَ أَنْ تَكْتُبَ عَنْ نَشَاطٍ رِيَاضِيٍّ فِي مَدْرَسَتِكَ.", en: "Your teacher asked you to write about a sports activity at your school." },
          { role: "Task", ar: "اُكْتُبْ رِسَالَةً رَسْمِيَّةً إِلَى مُدَرِّسِكَ عَنْ هَذَا النَّشَاطِ.", en: "Write a formal letter to your teacher about this activity." },
          { role: "Intro", ar: "يَجِبُ أَنْ تَحْتَوِيَ هَذِهِ الرِّسَالَةُ عَلَى النِّقَاطِ التَّالِيَةِ:", en: "This letter must include the following points:" },
          { role: "Bullet 1", ar: "رَأْيُكَ فِي الرِّيَاضَةِ فِي مَدْرَسَتِكَ", en: "Your opinion on sports at your school" },
          { role: "Bullet 2", ar: "نَشَاطٌ رِيَاضِيٌّ ذَهَبْتَ إِلَيْهِ مُؤَخَّراً فِي مَدْرَسَتِكَ", en: "A sports activity you recently attended at your school" },
          { role: "Bullet 3", ar: "لِمَاذَا يَهْتَمُّ الشَّبَابُ بِالرِّيَاضَةِ", en: "Why young people care about sports" },
          { role: "Bullet 4", ar: "رِيَاضَةٌ تُرِيدُ أَنْ تُمَارِسَهَا فِي مَدْرَسَتِكَ فِي الْمُسْتَقْبَلِ.", en: "A sport you want to practise at your school in the future." },
          { role: "Rule", ar: "بَرِّرْ أَفْكَارَكَ وَآرَاءَكَ", en: "Justify your ideas and opinions." },
          { role: "Length", ar: "اُكْتُبْ مَا بَيْنَ 130 – 150 كَلِمَةً بِاللُّغَةِ الْعَرَبِيَّةِ.", en: "Write between 130–150 words in Arabic." },
          { role: "Opening", ar: "السَّيِّدُ الْمُدَرِّسُ:", en: "Dear Teacher (pre-printed formal salutation):" },
          { role: "Closing", ar: "وَلَكُمْ جَزِيلُ الشُّكْرِ وَالِاحْتِرَامِ", en: "With my deepest thanks and respect (pre-printed formal sign-off)" }
        ],
        registerGuide: "Write a <strong>formal letter</strong> to your teacher (the paper pre-prints <strong>السَّيِّدُ الْمُدَرِّسُ:</strong> and <strong>وَلَكُمْ جَزِيلُ الشُّكْرِ وَالِاحْتِرَامِ</strong>). Avoid slang or chatty phrases. Use respectful plural/formal address (حَضْرَتُكُمْ / أَتَشَرَّفُ بِأَنْ أَكْتُبَ لَكُمْ / تَحِيَّةً طَيِّبَةً وَبَعْدُ) and justify every opinion (بَرِّرْ أَفْكَارَكَ وَآرَاءَكَ).",
        bullets: [
          {
            heading: "Bullet 1 · Opinion on School Sports",
            tense: "Present + Justified Opinion",
            arPrompt: "رَأْيُكَ فِي الرِّيَاضَةِ فِي مَدْرَسَتِكَ",
            enGuide: "Give a balanced, well-justified view of sports facilities and lessons at your school.",
            ideas: "Praise the variety of clubs and modern pitch, while adding a constructive point (e.g. wishing for longer PE hours or more indoor equipment)."
          },
          {
            heading: "Bullet 2 · Recent Sports Activity",
            tense: "Past Tense",
            arPrompt: "نَشَاطٌ رِيَاضِيٌّ ذَهَبْتَ إِلَيْهِ مُؤَخَّراً فِي مَدْرَسَتِكَ",
            enGuide: "Narrate a specific recent school sports event in detail.",
            ideas: "Annual sports day or inter-school football/basketball tournament last month; describe participation, teamwork, atmosphere, and outcome."
          },
          {
            heading: "Bullet 3 · Why Youth Care About Sports",
            tense: "Present / Abstract Analysis",
            arPrompt: "لِمَاذَا يَهْتَمُّ الشَّبَابُ بِالرِّيَاضَةِ",
            enGuide: "Discuss wider physical, mental, and social benefits for young people — great chance for Higher-tier abstract vocabulary!",
            ideas: "Physical fitness, relieving exam stress, building self-confidence, teamwork, discipline, and making new friendships."
          },
          {
            heading: "Bullet 4 · Future Sport at School",
            tense: "Future / Conditional",
            arPrompt: "رِيَاضَةٌ تُرِيدُ أَنْ تُمَارِسَهَا فِي مَدْرَسَتِكَ فِي الْمُسْتَقْبَلِ",
            enGuide: "Name a new sport you want to practise at school in the future and justify why it would benefit students.",
            ideas: "Swimming (السِّبَاحَة) or Martial Arts / Karate / Tennis; explain why (vital life skill, strengthens the whole body, builds focus)."
          }
        ],
        vocab: [
          { ar: "تَحِيَّةً طَيِّبَةً وَبَعْدُ", en: "formal greeting ('after greetings')" },
          { ar: "أَتَشَرَّفُ بِأَنْ أَكْتُبَ لَكُمْ", en: "I am honoured to write to you" },
          { ar: "الْمَرَافِقُ الرِّيَاضِيَّةُ", en: "sports facilities" },
          { ar: "الْيَوْمُ الرِّيَاضِيُّ السَّنَوِيُّ", en: "annual sports day" },
          { ar: "بُطُولَةٌ مَدْرَسِيَّةٌ", en: "a school tournament" },
          { ar: "رُوحُ الْفَرِيقِ وَالتَّعَاوُنِ", en: "team spirit and cooperation" },
          { ar: "اللِّيَاقَةُ الْبَدَنِيَّةُ", en: "physical fitness" },
          { ar: "تَخْفِيفُ ضَغْطِ الدِّرَاسَةِ", en: "relieving study stress" },
          { ar: "الصِّحَّةُ النَّفْسِيَّةُ وَالْجَسَدِيَّةُ", en: "mental and physical health" },
          { ar: "الثِّقَةُ بِالنَّفْسِ", en: "self-confidence" },
          { ar: "أَطْمَحُ إِلَى مُمَارَسَةِ", en: "I aspire to practise" },
          { ar: "مَهَارَةٌ حَيَاتِيَّةٌ ضَرُورِيَّةٌ", en: "an essential life skill" }
        ],
        grammar: [
          {
            title: "Concessive Clause: عَلَى الرَّغْمِ مِنْ أَنَّ (Although)",
            band: "Band 10–12 LK&A",
            note: "Creates a balanced, nuanced Higher-tier opinion.",
            ar: "عَلَى الرَّغْمِ مِنْ أَنَّ الْمَرَافِقَ الرِّيَاضِيَّةَ مُمْتَازَةٌ، فَإِنَّنِي أَتَمَنَّى زِيَادَةَ حِصَصِ الرِّيَاضَةِ.",
            en: "Although the sports facilities are excellent, I wish for more sports lessons."
          },
          {
            title: "Past Continuous / Background: كَانَ + Present Verb",
            band: "Band 10–12 LK&A",
            note: "Adds narrative fluency when describing the atmosphere of a past event.",
            ar: "كَانَ الطُّلَّابُ يُشَجِّعُونَ فَرِيقَهُمْ بِحَمَاسٍ كَبِيرٍ.",
            en: "The students were cheering their team with great enthusiasm."
          },
          {
            title: "Idiom / Proverb + Verbal Noun (مَصْدَر)",
            band: "Band 13–16 C&C",
            note: "Using the famous Arabic proverb or masdar structures elevates formal writing immediately.",
            ar: "تُسَاعِدُ الرِّيَاضَةُ عَلَى تَعْزِيزِ الصِّحَّةِ، فَالْعَقْلُ السَّلِيمُ فِي الْجِسْمِ السَّلِيمِ.",
            en: "Sport helps promote health, for a sound mind is in a sound body."
          },
          {
            title: "Conditional Future: إِذَا + Past ... فَـ + Future",
            band: "Band 10–12 LK&A",
            note: "A gold-standard Higher-tier complex structure for Bullet 4.",
            ar: "إِذَا وَفَّرَتِ الْمَدْرَسَةُ نَادِياً لِلسِّبَاحَةِ، فَسَيَسْتَفِيدُ مِنْهُ جَمِيعُ الطُّلَّابِ.",
            en: "If the school provides a swimming club, all students will benefit from it."
          }
        ],
        upgrade: {
          midLabel: "Band 5–8 C&C",
          midAr: "الشَّبَابُ يُحِبُّونَ الرِّيَاضَةَ لِأَنَّهَا مُفِيدَةٌ لِلْجِسْمِ وَمُمْتِعَةٌ جِدّاً.",
          midEn: "Young people like sport because it is useful for the body and very enjoyable.",
          midWhy: "Valid point, but generic vocabulary (مُفِيدَة، مُمْتِعَة) and only a single simple reason.",
          topLabel: "Band 13–16 C&C",
          topAr: "لَا شَكَّ أَنَّ الشَّبَابَ يَهْتَمُّونَ بِالرِّيَاضَةِ اهْتِمَاماً كَبِيراً؛ فَهِيَ لَا تُحَافِظُ عَلَى اللِّيَاقَةِ الْبَدَنِيَّةِ فَحَسْبُ، بَلْ تُخَفِّفُ أَيْضاً مِنْ ضَغْطِ الِامْتِحَانَاتِ وَتَغْرِسُ فِيهِمْ رُوحَ التَّعَاوُنِ وَالثِّقَةَ بِالنَّفْسِ.",
          topEn: "There is no doubt that young people take a great interest in sport; it not only maintains physical fitness, but also relieves exam stress and instils in them a spirit of teamwork and self-confidence.",
          topWhy: "Formal discourse opener (لَا شَكَّ أَنَّ), cognate accusative (يَهْتَمُّونَ ... اهْتِمَاماً كَبِيراً), 'not only ... but also' structure (لَا ... فَحَسْبُ، بَلْ ... أَيْضاً), and rich abstract nouns."
        }
      },
      model: {
        wordCount: 131,
        paragraphs: [
          { ar: "السَّيِّدُ الْمُدَرِّسُ: تَحِيَّةً طَيِّبَةً وَبَعْدُ،", en: "Dear Teacher, kind greetings.", tags: ["Formal Opening"] },
          { ar: "أَتَشَرَّفُ بِأَنْ أَكْتُبَ لِحَضْرَتِكُمْ حَوْلَ الرِّيَاضَةِ فِي مَدْرَسَتِنَا. فِي رَأْيِي، تَتَمَيَّزُ مَدْرَسَتُنَا بِمَرَافِقَ رِيَاضِيَّةٍ حَدِيثَةٍ وَأَنْدِيَةٍ مُتَنَوِّعَةٍ تُشَجِّعُ الطُّلَّابَ عَلَى النَّشَاطِ، وَعَلَى الرَّغْمِ مِنْ أَنَّ الْحِصَصَ الرِّيَاضِيَّةَ مُمْتِعَةٌ جِدّاً، فَإِنَّنِي أَعْتَقِدُ أَنَّنَا نَحْتَاجُ إِلَى مَزِيدٍ مِنَ الْوَقْتِ لِمُمَارَسَتِهَا أُسْبُوعِيّاً.", en: "I am honoured to write to you regarding sports in our school. In my opinion, our school stands out for its modern sports facilities and diverse clubs that encourage students to be active, and although the PE lessons are very enjoyable, I believe that we need more time to practise them weekly.", tags: ["Bullet 1", "Concessive عَلَى الرَّغْمِ مِنْ", "Justified Opinion"] },
          { ar: "مُؤَخَّراً، شَارَكْتُ فِي بُطُولَةِ كُرَةِ الْقَدَمِ الَّتِي نَظَّمَتْهَا الْمَدْرَسَةُ فِي الشَّهْرِ الْمَاضِي. كَانَ الْجَوُّ حَمَاسِيّاً لِلْغَايَةِ وَكَانَ الطُّلَّابُ يُشَجِّعُونَ فِرَقَهُمْ بِحَمَاسٍ، وَقَدْ فَازَ فَرِيقُنَا بِالْمَرْكَزِ الثَّانِي بِفَضْلِ التَّعَاوُنِ بَيْنَ اللَّاعِبِينَ.", en: "Recently, I took part in the football tournament that the school organised last month. The atmosphere was extremely exciting and the students were cheering their teams enthusiastically, and our team won second place thanks to cooperation among the players.", tags: ["Bullet 2", "Past + Relative الَّتِي", "Extended Narrative"] },
          { ar: "لَا شَكَّ أَنَّ الشَّبَابَ يَهْتَمُّونَ بِالرِّيَاضَةِ اهْتِمَاماً كَبِيراً لِأَنَّهَا لَا تُعَزِّزُ الصِّحَّةَ الْجَسَدِيَّةَ فَحَسْبُ، بَلْ تُخَفِّفُ أَيْضاً مِنْ ضَغْطِ الدِّرَاسَةِ وَتُقَوِّي الثِّقَةَ بِالنَّفْسِ، فَالْعَقْلُ السَّلِيمُ فِي الْجِسْمِ السَّلِيمِ.", en: "There is no doubt that young people care deeply about sports because it not only promotes physical health, but also relieves study stress and strengthens self-confidence, for a sound mind is in a sound body.", tags: ["Bullet 3", "لَا ... فَحَسْبُ بَلْ", "Proverb"] },
          { ar: "أَمَّا فِي الْمُسْتَقْبَلِ، فَأَطْمَحُ إِلَى مُمَارَسَةِ السِّبَاحَةِ فِي مَدْرَسَتِنَا؛ إِذَا وَفَّرَتِ الْمَدْرَسَةُ نَادِياً لِلسِّبَاحَةِ، فَسَتُسَاعِدُ جَمِيعَ الطُّلَّابِ عَلَى تَعَلُّمِ مَهَارَةٍ حَيَاتِيَّةٍ ضَرُورِيَّةٍ تَحْمِيهِمْ وَتُقَوِّي أَجْسَامَهُمْ.", en: "As for the future, I aspire to practise swimming at our school; if the school provides a swimming club, it will help all students learn an essential life skill that protects them and strengthens their bodies.", tags: ["Bullet 4", "Conditional Future إِذَا"] },
          { ar: "وَلَكُمْ جَزِيلُ الشُّكْرِ وَالِاحْتِرَامِ.", en: "With my deepest thanks and respect.", tags: ["Formal Closing"] }
        ],
        enTranslation: "Dear Teacher, kind greetings. I am honoured to write to you regarding sports in our school. In my opinion, our school stands out for its modern sports facilities and diverse clubs that encourage students to be active, and although the PE lessons are very enjoyable, I believe that we need more time to practise them weekly. Recently, I took part in the football tournament that the school organised last month. The atmosphere was extremely exciting and the students were cheering their teams enthusiastically, and our team won second place thanks to cooperation among the players. There is no doubt that young people care deeply about sports because it not only promotes physical health, but also relieves study stress and strengthens self-confidence, for a sound mind is in a sound body. As for the future, I aspire to practise swimming at our school; if the school provides a swimming club, it will help all students learn an essential life skill that protects them and strengthens their bodies. With my deepest thanks and respect.",
        bandNote: "Hits 13–16 C&C & 10–12 LK&A: consistent formal register throughout, every opinion justified, wide range of complex structures (concessive, relative, not-only-but-also, conditional future, proverb), 138 Arabic words."
      },
      markScheme: {
        summary: "28 marks total: Communication & Content (16 marks) + Linguistic Knowledge & Accuracy (12 marks). Formal register required; approx. 130–150 words; opinions must be justified.",
        grids: [Q2_CC_GRID, Q2_LKA_GRID]
      },
      tip: "<strong>Examiner Tip (Q2a):</strong> The prompt ends with <strong>بَرِّرْ أَفْكَارَكَ وَآرَاءَكَ</strong> (justify your ideas and opinions). Never state an opinion without a <em>because / so that / therefore</em> clause. Also use the pre-printed formal opening and closing to anchor your formal register from the very first word."
    },

    /* ========================================================================
       QUESTION 2(b) — Job application (28 marks · 130–150 words)
       ======================================================================== */
    {
      id: "q2b",
      group: "Q2",
      shortLabel: "2(b)",
      label: "Question 2(b)",
      marks: 28,
      ao: "AO4 · Writing (16 C&C + 12 LK&A)",
      register: "Formal",
      topicCode: "T3/T4",
      topicName: "Future Aspirations · Job Application",
      type: "Formal Letter · 130–150 words",
      choiceNote: "Alternative to Question 2(a). In the exam, answer only 2(a) OR 2(b).",
      englishTitle: "Job application",
      wordMin: 130,
      wordMax: 150,
      arScenario: "أَنْتَ تُرِيدُ أَنْ تَتَقَدَّمَ لِلْحُصُولِ عَلَى وَظِيفَةٍ فِي شَرِكَةٍ عَرَبِيَّةٍ مَعْرُوفَةٍ.",
      arTask: "اُكْتُبْ رِسَالَةً رَسْمِيَّةً إِلَى مُدِيرِ الشَّرِكَةِ.",
      arBulletIntro: "يَجِبُ أَنْ تَحْتَوِيَ هَذِهِ الرِّسَالَةُ عَلَى النِّقَاطِ التَّالِيَةِ:",
      arBullets: [
        "الْمُؤَهِّلُ الْعِلْمِيُّ لَكَ",
        "خِبْرَتُكَ السَّابِقَةُ",
        "لِمَاذَا تُرِيدُ الْعَمَلَ فِي هَذِهِ الشَّرِكَةِ",
        "مَا الْجَدِيدُ الَّذِي سَتُقَدِّمُهُ لِهَذِهِ الشَّرِكَةِ."
      ],
      arJustify: "بَرِّرْ أَفْكَارَكَ وَآرَاءَكَ",
      arWordInstruction: "اُكْتُبْ مَا بَيْنَ 130 – 150 كَلِمَةً بِاللُّغَةِ الْعَرَبِيَّةِ.",
      letterOpening: "السَّيِّدُ مُدِيرُ الشَّرِكَةِ الْمُحْتَرَمُ:",
      letterClosing: "وَلَكُمْ جَزِيلُ الشُّكْرِ وَالِاحْتِرَامِ",
      workspaceChecklist: [
        "Formal business tone to Manager",
        "B1: Academic qualification (Present/Past)",
        "B2: Previous work experience (Past)",
        "B3: Why this Arab company + reasons",
        "B4: What new value you will bring (Future)",
        "Complex structures + 130–150 words"
      ],
      plan: {
        targetBand: "Band 13–16 (C&C) + Band 10–12 (LK&A)",
        questionTranslation: [
          { role: "Scenario", ar: "أَنْتَ تُرِيدُ أَنْ تَتَقَدَّمَ لِلْحُصُولِ عَلَى وَظِيفَةٍ فِي شَرِكَةٍ عَرَبِيَّةٍ مَعْرُوفَةٍ.", en: "You want to apply for a job at a well-known Arab company." },
          { role: "Task", ar: "اُكْتُبْ رِسَالَةً رَسْمِيَّةً إِلَى مُدِيرِ الشَّرِكَةِ.", en: "Write a formal letter to the company manager." },
          { role: "Intro", ar: "يَجِبُ أَنْ تَحْتَوِيَ هَذِهِ الرِّسَالَةُ عَلَى النِّقَاطِ التَّالِيَةِ:", en: "This letter must include the following points:" },
          { role: "Bullet 1", ar: "الْمُؤَهِّلُ الْعِلْمِيُّ لَكَ", en: "Your academic qualification" },
          { role: "Bullet 2", ar: "خِبْرَتُكَ السَّابِقَةُ", en: "Your previous experience" },
          { role: "Bullet 3", ar: "لِمَاذَا تُرِيدُ الْعَمَلَ فِي هَذِهِ الشَّرِكَةِ", en: "Why you want to work at this company" },
          { role: "Bullet 4", ar: "مَا الْجَدِيدُ الَّذِي سَتُقَدِّمُهُ لِهَذِهِ الشَّرِكَةِ.", en: "What new things you will bring/offer to this company." },
          { role: "Rule", ar: "بَرِّرْ أَفْكَارَكَ وَآرَاءَكَ", en: "Justify your ideas and opinions." },
          { role: "Length", ar: "اُكْتُبْ مَا بَيْنَ 130 – 150 كَلِمَةً بِاللُّغَةِ الْعَرَبِيَّةِ.", en: "Write between 130–150 words in Arabic." },
          { role: "Opening", ar: "السَّيِّدُ مُدِيرُ الشَّرِكَةِ الْمُحْتَرَمُ:", en: "Dear Respected Company Manager (pre-printed formal salutation):" },
          { role: "Closing", ar: "وَلَكُمْ جَزِيلُ الشُّكْرِ وَالِاحْتِرَامِ", en: "With my deepest thanks and respect (pre-printed formal sign-off)" }
        ],
        registerGuide: "Write a <strong>persuasive formal job application letter</strong> to the company manager (pre-printed: <strong>السَّيِّدُ مُدِيرُ الشَّرِكَةِ الْمُحْتَرَمُ:</strong>). Use polished, professional MSA (أَتَقَدَّمُ بِطَلَبِي هَذَا، حَضْرَتُكُمْ، يَسُرُّنِي، أَتَطَلَّعُ إِلَى) and aim to <em>convince</em> the reader.",
        bullets: [
          {
            heading: "Bullet 1 · Academic Qualification",
            tense: "Past / Present",
            arPrompt: "الْمُؤَهِّلُ الْعِلْمِيُّ لَكَ",
            enGuide: "State your degree/certificate, subject, and academic distinction.",
            ideas: "Graduated with a Bachelor's degree in Computer Science / Business Administration / Translation with high honours; fluent in Arabic and English."
          },
          {
            heading: "Bullet 2 · Previous Experience",
            tense: "Past Tense",
            arPrompt: "خِبْرَتُكَ السَّابِقَةُ",
            enGuide: "Describe a previous role or internship and the skills you gained.",
            ideas: "Worked for two years at an international company / volunteered in customer service & digital marketing; managed projects and solved client problems."
          },
          {
            heading: "Bullet 3 · Why This Company",
            tense: "Present + Persuasive Justification",
            arPrompt: "لِمَاذَا تُرِيدُ الْعَمَلَ فِي هَذِهِ الشَّرِكَةِ",
            enGuide: "Give convincing, specific reasons why you want to join this well-known Arab company.",
            ideas: "Strong reputation in the Arab world, innovative projects, supportive professional environment, opportunity to develop my career."
          },
          {
            heading: "Bullet 4 · What New Value You Will Bring",
            tense: "Future Tense",
            arPrompt: "مَا الْجَدِيدُ الَّذِي سَتُقَدِّمُهُ لِهَذِهِ الشَّرِكَةِ",
            enGuide: "Explain concretely what fresh ideas, skills, or improvements you will bring.",
            ideas: "Develop creative digital marketing campaigns, attract international clients using my bilingual skills, and introduce modern technological solutions."
          }
        ],
        vocab: [
          { ar: "أَتَقَدَّمُ بِطَلَبِي هَذَا", en: "I submit this application of mine" },
          { ar: "شَهَادَةُ الْبَكَالُورْيُوسِ", en: "Bachelor's degree" },
          { ar: "إِدَارَةُ الْأَعْمَالِ", en: "business administration" },
          { ar: "بِتَقْدِيرِ امْتِيَازٍ", en: "with distinction / honours" },
          { ar: "خِبْرَةٌ عَمَلِيَّةٌ", en: "practical experience" },
          { ar: "خِدْمَةُ الْعُمَلَاءِ", en: "customer service" },
          { ar: "سُمْعَةٌ مُمْتَازَةٌ", en: "an excellent reputation" },
          { ar: "الِابْتِكَارُ وَالتَّطْوِيرُ", en: "innovation and development" },
          { ar: "الْعَمَلُ ضِمْنَ فَرِيقٍ", en: "working within a team" },
          { ar: "أَفْكَارٌ إِبْدَاعِيَّةٌ", en: "creative ideas" },
          { ar: "حُلُولٌ تِقْنِيَّةٌ حَدِيثَةٌ", en: "modern technical solutions" },
          { ar: "أَتَطَلَّعُ إِلَى الْمُقَابَلَةِ الشَّخْصِيَّةِ", en: "I look forward to an interview" }
        ],
        grammar: [
          {
            title: "Form V & X Professional Verbs (تَخَرَّجْتُ / اِكْتَسَبْتُ)",
            band: "Band 10–12 LK&A",
            note: "Derived verb forms sound natural and authoritative in formal applications.",
            ar: "تَخَرَّجْتُ فِي الْجَامِعَةِ بِتَقْدِيرِ امْتِيَازٍ وَاكْتَسَبْتُ مَهَارَاتِ التَّوَاصُلِ.",
            en: "I graduated from university with distinction and acquired communication skills."
          },
          {
            title: "Passive / Impressive Framing: تَتَمَتَّعُ بِـ (Enjoys / Boasts)",
            band: "Band 13–16 C&C",
            note: "A classic formal Arabic collocation for praising a company.",
            ar: "أَرْغَبُ فِي الْعَمَلِ لَدَيْكُمْ لِأَنَّ شَرِكَتَكُمْ تَتَمَتَّعُ بِسُمْعَةٍ عَالَمِيَّةٍ مُمْتَازَةٍ.",
            en: "I wish to work with you because your company enjoys an excellent global reputation."
          },
          {
            title: "Purpose Clause with لِـ / مِنْ أَجْلِ + Verbal Noun",
            band: "Band 10–12 LK&A",
            note: "Expresses clear professional goals in extended sentences.",
            ar: "سَأَسْتَخْدِمُ إِتْقَانِي لِلُّغَتَيْنِ مِنْ أَجْلِ جَذْبِ عُمَلَاءَ جُدُدٍ.",
            en: "I will use my mastery of both languages in order to attract new clients."
          },
          {
            title: "Conditional Persuasion: إِذَا مَنَحْتُمُونِي هَذِهِ الْفُرْصَةَ",
            band: "Band 10–12 LK&A",
            note: "High-impact formal conditional to close a persuasive letter.",
            ar: "إِذَا مَنَحْتُمُونِي هَذِهِ الْفُرْصَةَ، فَسَأَبْذُلُ قُصَارَى جُهْدِي لِنَجَاحِ الشَّرِكَةِ.",
            en: "If you grant me this opportunity, I will do my utmost for the company's success."
          }
        ],
        upgrade: {
          midLabel: "Band 5–8 C&C",
          midAr: "أُرِيدُ أَنْ أَعْمَلَ فِي شَرِكَتِكُمْ لِأَنَّهَا كَبِيرَةٌ وَمَشْهُورَةٌ وَسَأَعْمَلُ جَيِّداً.",
          midEn: "I want to work in your company because it is big and famous and I will work well.",
          midWhy: "Simple, repetitive adjectives (كَبِيرَة، مَشْهُورَة) and vague future promise (سَأَعْمَلُ جَيِّداً).",
          topLabel: "Band 13–16 C&C",
          topAr: "أَرْغَبُ بِشِدَّةٍ فِي الِانْضِمَامِ إِلَى شَرِكَتِكُمُ الرَّائِدَةِ لِأَنَّهَا تَتَمَتَّعُ بِسُمْعَةٍ مَرْمُوقَةٍ وَتُشَجِّعُ الِابْتِكَارَ. وَبِفَضْلِ إِتْقَانِي لِلْعَرَبِيَّةِ وَالْإِنْجِلِيزِيَّةِ، سَأُطَوِّرُ حَمَلَاتٍ تَسْوِيقِيَّةً إِبْدَاعِيَّةً تَجْذِبُ عُمَلَاءَ جُدُداً.",
          topEn: "I strongly wish to join your leading company because it enjoys a prestigious reputation and encourages innovation. Thanks to my fluency in Arabic and English, I will develop creative marketing campaigns that attract new clients.",
          topWhy: "Uncommon formal lexis (الرَّائِدَة، مَرْمُوقَة، الِابْتِكَار), concrete persuasive value proposition, and smooth extended syntax."
        }
      },
      model: {
        wordCount: 131,
        paragraphs: [
          { ar: "السَّيِّدُ مُدِيرُ الشَّرِكَةِ الْمُحْتَرَمُ: تَحِيَّةً طَيِّبَةً وَبَعْدُ،", en: "Respected Company Manager, kind greetings.", tags: ["Formal Opening"] },
          { ar: "يَسُرُّنِي أَنْ أَتَقَدَّمَ بِطَلَبِي هَذَا لِلْحُصُولِ عَلَى وَظِيفَةٍ فِي شَرِكَتِكُمُ الْمَعْرُوفَةِ. لَقَدْ تَخَرَّجْتُ فِي الْجَامِعَةِ الْعَامَ الْمَاضِي حَاصِلاً عَلَى شَهَادَةِ الْبَكَالُورْيُوسِ فِي إِدَارَةِ الْأَعْمَالِ بِتَقْدِيرِ امْتِيَازٍ، كَمَا أُتْقِنُ اللُّغَتَيْنِ الْعَرَبِيَّةَ وَالْإِنْجِلِيزِيَّةَ تَحَدُّثاً وَكِتَابَةً.", en: "I am pleased to submit this application to obtain a position at your well-known company. I graduated from university last year holding a Bachelor's degree in Business Administration with distinction, and I am also fluent in both Arabic and English, spoken and written.", tags: ["Bullet 1", "Formal Register", "Dual اللُّغَتَيْنِ"] },
          { ar: "بِالنِّسْبَةِ لِخِبْرَتِي السَّابِقَةِ، فَقَدْ عَمِلْتُ لِمُدَّةِ سَنَتَيْنِ فِي قِسْمِ خِدْمَةِ الْعُمَلَاءِ بِشَرِكَةٍ دَوْلِيَّةٍ كَبِيرَةٍ، حَيْثُ اكْتَسَبْتُ مَهَارَاتِ حَلِّ الْمُشْكِلَاتِ وَتَنْظِيمِ الْمَشَارِيعِ وَالْعَمَلِ بِكَفَاءَةٍ ضِمْنَ فَرِيقٍ مُتَنَوِّعٍ.", en: "Regarding my previous experience, I worked for two years in the customer service department of a major international company, where I acquired problem-solving, project organisation, and efficient teamwork skills within a diverse team.", tags: ["Bullet 2", "Past Tense", "Relative حَيْثُ"] },
          { ar: "أَرْغَبُ بِشِدَّةٍ فِي الْعَمَلِ لَدَيْكُمْ لِأَنَّ شَرِكَتَكُمْ تَتَمَتَّعُ بِسُمْعَةٍ مَرْمُوقَةٍ فِي الْعَالَمِ الْعَرَبِيِّ وَتُشَجِّعُ الْمُوَظَّفِينَ عَلَى الِابْتِكَارِ وَالتَّطْوِيرِ الْمُسْتَمِرِّ، مِمَّا يَتَمَاشَى تَمَاماً مَعَ طُمُوحِي الْمِهْنِيِّ.", en: "I strongly wish to work with you because your company enjoys a prestigious reputation in the Arab world and encourages employees towards innovation and continuous development, which aligns completely with my career ambition.", tags: ["Bullet 3", "Justified Opinion", "Complex مِمَّا"] },
          { ar: "إِذَا مَنَحْتُمُونِي هَذِهِ الْفُرْصَةَ الثَّمِينَةَ، فَسَأُقَدِّمُ أَفْكَاراً إِبْدَاعِيَّةً فِي التَّسْوِيقِ الرَّقْمِيِّ وَسَأُطَوِّرُ حُلُولاً تِقْنِيَّةً حَدِيثَةً تُسَاعِدُ عَلَى جَذْبِ عُمَلَاءَ جُدُدٍ مِنْ خَارِجِ الْبِلَادِ وَزِيَادَةِ نَجَاحِ الشَّرِكَةِ. أَتَطَلَّعُ بِشَوْقٍ إِلَى الْمُقَابَلَةِ الشَّخْصِيَّةِ وَإِلَى رَدِّكُمُ الْكَرِيمِ.", en: "If you grant me this valuable opportunity, I will offer creative ideas in digital marketing and develop modern technical solutions that help attract new clients from abroad and increase the company's success. I eagerly look forward to a personal interview and your kind reply.", tags: ["Bullet 4", "Conditional Future إِذَا"] },
          { ar: "وَلَكُمْ جَزِيلُ الشُّكْرِ وَالِاحْتِرَامِ.", en: "With my deepest thanks and respect.", tags: ["Formal Closing"] }
        ],
        enTranslation: "Respected Company Manager, kind greetings. I am pleased to submit this application to obtain a position at your well-known company. I graduated from university last year holding a Bachelor's degree in Business Administration with distinction, and I am also fluent in both Arabic and English, spoken and written. Regarding my previous experience, I worked for two years in the customer service department of a major international company, where I acquired problem-solving, project organisation, and efficient teamwork skills within a diverse team. I strongly wish to work with you because your company enjoys a prestigious reputation in the Arab world and encourages employees towards innovation and continuous development, which aligns completely with my career ambition. If you grant me this opportunity, I will offer creative ideas in digital marketing and strive wholeheartedly to attract new clients from abroad. I eagerly look forward to a personal interview and your kind reply. With my deepest thanks and respect.",
        bandNote: "Hits 13–16 C&C & 10–12 LK&A: authoritative business register, all 4 bullets thoroughly developed and justified, complex clauses (حَيْثُ، مِمَّا، إِذَا...فَسَـ), rich formal vocabulary, 138 Arabic words."
      },
      markScheme: {
        summary: "28 marks total: Communication & Content (16 marks) + Linguistic Knowledge & Accuracy (12 marks). Formal register required; approx. 130–150 words; opinions must be justified.",
        grids: [Q2_CC_GRID, Q2_LKA_GRID]
      },
      tip: "<strong>Examiner Tip (Q2b):</strong> Even if you are a GCSE student in real life, you are allowed (and expected!) to <strong>invent realistic qualifications and work experience</strong> to answer Bullets 1 & 2 convincingly. Keep your tone respectful and persuasive throughout."
    },

    /* ========================================================================
       QUESTION 3 — Translation: A trip with friends (12 marks · Compulsory)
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
      topicCode: "T2",
      topicName: "Local Area, Holiday & Travel · Oman",
      type: "Translation (EN → AR) · 12 marks",
      isTranslation: true,
      englishTitle: "A trip with friends",
      arInstruction: "تَرْجِمِ الْقِطْعَةَ التَّالِيَةَ إِلَى اللُّغَةِ الْعَرَبِيَّةِ:",
      enPassage: "My friends and I always like to visit a new holiday destination. Last spring, we chose to visit Oman. We took a taxi from the airport to the hotel and decided to go to tourist attractions. It was exciting to see the beautiful places there and I do not know where we will go to next time!",
      workspaceChecklist: [
        "S1: My friends and I always like to visit a new holiday destination.",
        "S2: Last spring, we chose to visit Oman. (Past)",
        "S3: We took a taxi from airport to hotel & decided to go to tourist attractions.",
        "S4: It was exciting to see the beautiful places there...",
        "S4b: ...and I do not know where we will go next time! (Future + Negation)"
      ],
      plan: {
        targetBand: "Band 10–12 (Full meaning + Consistent accuracy)",
        questionTranslation: [
          { role: "Task", ar: "تَرْجِمِ الْقِطْعَةَ التَّالِيَةَ إِلَى اللُّغَةِ الْعَرَبِيَّةِ:", en: "Translate the following passage into Arabic:" },
          { role: "Clause 1", ar: "أُحِبُّ أَنَا وَأَصْدِقَائِي دَائِماً زِيَارَةَ وِجْهَةٍ جَدِيدَةٍ لِقَضَاءِ الْعُطُلَاتِ.", en: "My friends and I always like to visit a new holiday destination." },
          { role: "Clause 2", ar: "فِي الرَّبِيعِ الْمَاضِي، اخْتَرْنَا زِيَارَةَ عُمَانَ.", en: "Last spring, we chose to visit Oman." },
          { role: "Clause 3", ar: "أَخَذْنَا سَيَّارَةَ أُجْرَةٍ مِنَ الْمَطَارِ إِلَى الْفُنْدُقِ وَقَرَّرْنَا الذَّهَابَ إِلَى مَنَاطِقِ الْجَذْبِ السِّيَاحِيِّ.", en: "We took a taxi from the airport to the hotel and decided to go to tourist attractions." },
          { role: "Clause 4", ar: "لَقَدْ كَانَ مِنَ الْمُثِيرِ رُؤْيَةُ الْأَمَاكِنِ الْجَمِيلَةِ هُنَاكَ وَلَا أَعْرِفُ أَيْنَ سَنَذْهَبُ فِي الْمَرَّةِ الْقَادِمَةِ!", en: "It was exciting to see the beautiful places there and I do not know where we will go to next time!" }
        ],
        registerGuide: "Translate the <strong>whole paragraph faithfully</strong> into natural Modern Standard Arabic without omitting any detail (watch out for small words like <em>always</em>, <em>last spring</em>, <em>there</em>, and <em>next time</em>!). Check tense shifts carefully: <strong>Present → Past → Past → Past + Present Negative + Future</strong>.",
        bullets: [
          {
            heading: "Sentence 1 · Habitual Present",
            tense: "Present",
            arPrompt: "أُحِبُّ أَنَا وَأَصْدِقَائِي دَائِماً زِيَارَةَ وِجْهَةٍ جَدِيدَةٍ لِقَضَاءِ الْعُطُلَاتِ.",
            enGuide: "\"My friends and I always like to visit a new holiday destination.\"",
            ideas: "Use نُحِبُّ (we like) or أُحِبُّ أَنَا وَأَصْدِقَائِي. Don't forget دَائِماً (always) and feminine agreement: وِجْهَةً جَدِيدَةً."
          },
          {
            heading: "Sentence 2 · Past Event",
            tense: "Past",
            arPrompt: "فِي الرَّبِيعِ الْمَاضِي، اخْتَرْنَا زِيَارَةَ عُمَانَ.",
            enGuide: "\"Last spring, we chose to visit Oman.\"",
            ideas: "Watch the hollow Form VIII verb اِخْتَارَ → with نَحْنُ it shortens to اخْتَرْنَا (not اخْتَارْنَا!). Oman = عُمَانَ (with damma on ع)."
          },
          {
            heading: "Sentence 3 · Past Actions",
            tense: "Past",
            arPrompt: "أَخَذْنَا سَيَّارَةَ أُجْرَةٍ مِنَ الْمَطَارِ إِلَى الْفُنْدُقِ وَقَرَّرْنَا الذَّهَابَ إِلَى مَنَاطِقِ الْجَذْبِ السِّيَاحِيِّ.",
            enGuide: "\"We took a taxi from the airport to the hotel and decided to go to tourist attractions.\"",
            ideas: "Taxi = سَيَّارَةَ أُجْرَةٍ (or تَاكْسِي). Tourist attractions = مَنَاطِقِ الْجَذْبِ السِّيَاحِيِّ or الْمَعَالِمِ السِّيَاحِيَّةِ."
          },
          {
            heading: "Sentence 4 · Past + Negation + Future",
            tense: "Past + Present Neg + Future",
            arPrompt: "لَقَدْ كَانَ مِنَ الْمُثِيرِ رُؤْيَةُ الْأَمَاكِنِ الْجَمِيلَةِ هُنَاكَ وَلَا أَعْرِفُ أَيْنَ سَنَذْهَبُ فِي الْمَرَّةِ الْقَادِمَةِ!",
            enGuide: "\"It was exciting to see the beautiful places there and I do not know where we will go to next time!\"",
            ideas: "It was exciting to... = كَانَ مِنَ الْمُثِيرِ + masdar (رُؤْيَةُ) or أَنْ نَرَى. Non-human plural الْأَمَاكِنِ takes feminine singular adjective الْجَمِيلَةِ! Future: سَنَذْهَبُ."
          }
        ],
        vocab: [
          { ar: "وِجْهَةٌ جَدِيدَةٌ لِقَضَاءِ الْعُطُلَاتِ", en: "a new holiday destination" },
          { ar: "فِي الرَّبِيعِ الْمَاضِي", en: "last spring" },
          { ar: "اِخْتَرْنَا", en: "we chose" },
          { ar: "عُمَانُ", en: "Oman" },
          { ar: "سَيَّارَةُ أُجْرَةٍ", en: "a taxi" },
          { ar: "مِنَ الْمَطَارِ إِلَى الْفُنْدُقِ", en: "from the airport to the hotel" },
          { ar: "قَرَّرْنَا الذَّهَابَ", en: "we decided to go" },
          { ar: "مَنَاطِقُ الْجَذْبِ السِّيَاحِيِّ", en: "tourist attractions" },
          { ar: "كَانَ مِنَ الْمُثِيرِ", en: "it was exciting" },
          { ar: "الْأَمَاكِنُ الْجَمِيلَةُ هُنَاكَ", en: "the beautiful places there" },
          { ar: "لَا أَعْرِفُ أَيْنَ سَنَذْهَبُ", en: "I do not know where we will go" },
          { ar: "فِي الْمَرَّةِ الْقَادِمَةِ", en: "next time" }
        ],
        grammar: [
          {
            title: "Hollow Verb Contraction: اِخْتَارَ → اِخْتَرْنَا",
            band: "Band 10–12 Accuracy",
            note: "In past tense with ـنَا / ـتُ, hollow verbs drop the long alif (اِخْتَرْنَا, not اِخْتَارْنَا).",
            ar: "فِي الرَّبِيعِ الْمَاضِي، اخْتَرْنَا زِيَارَةَ عُمَانَ.",
            en: "Last spring, we chose to visit Oman."
          },
          {
            title: "Non-Human Plural Agreement",
            band: "Band 10–12 Accuracy",
            note: "Non-human plurals (الْأَمَاكِن — places) ALWAYS take feminine singular adjectives (الْجَمِيلَة).",
            ar: "رُؤْيَةُ الْأَمَاكِنِ الْجَمِيلَةِ هُنَاكَ.",
            en: "seeing the beautiful places there."
          },
          {
            title: "\"It was [adj] to [verb]\" Construction",
            band: "Band 10–12 Accuracy",
            note: "Translate English 'It was exciting to see' with كَانَ مِنَ الْمُثِيرِ + masdar (رُؤْيَةُ) or أَنْ نَرَى.",
            ar: "لَقَدْ كَانَ مِنَ الْمُثِيرِ رُؤْيَةُ الْأَمَاكِنِ الْجَمِيلَةِ.",
            en: "It was exciting to see the beautiful places."
          },
          {
            title: "Present Negation + Future Question Clause",
            band: "Band 10–12 Accuracy",
            note: "Use لَا + present verb (لَا أَعْرِفُ) followed by أَيْنَ (or إِلَى أَيْنَ) + سَنَذْهَبُ.",
            ar: "وَلَا أَعْرِفُ أَيْنَ سَنَذْهَبُ فِي الْمَرَّةِ الْقَادِمَةِ!",
            en: "and I do not know where we will go next time!"
          }
        ],
        upgrade: {
          midLabel: "Band 4–6 (Literal / Errors)",
          midAr: "أَصْدِقَائِي وَأَنَا أُحِبُّ زِيَارَةُ مَكَانٌ جَدِيدٌ. الرَّبِيعُ الْمَاضِي اخْتَارْنَا عُمَانَ. كَانَ مُثِيرٌ لِرُؤْيَةِ أَمَاكِنَ جَمِيلِينَ.",
          midEn: "My friends and I likes visiting a new place. Last spring we chose (misspelled) Oman. It was exciting to see beautiful (wrong plural) places.",
          midWhy: "Missing 'always' & 'holiday', wrong verb form (اخْتَارْنَا), mother-tongue interference (مُثِيرٌ لِرُؤْيَةِ), and wrong plural agreement (جَمِيلِينَ for non-human plural).",
          topLabel: "Band 10–12 (Official Standard)",
          topAr: "أُحِبُّ أَنَا وَأَصْدِقَائِي دَائِماً زِيَارَةَ وِجْهَةٍ جَدِيدَةٍ لِقَضَاءِ الْعُطُلَاتِ. فِي الرَّبِيعِ الْمَاضِي، اخْتَرْنَا زِيَارَةَ عُمَانَ. لَقَدْ كَانَ مِنَ الْمُثِيرِ رُؤْيَةُ الْأَمَاكِنِ الْجَمِيلَةِ هُنَاكَ!",
          topEn: "My friends and I always love visiting a new destination for holidays. Last spring, we chose to visit Oman. It was exciting to see the beautiful places there!",
          topWhy: "Natural Arabic idiom, accurate hollow verb (اخْتَرْنَا), proper non-human plural agreement (الْأَمَاكِنِ الْجَمِيلَةِ), and zero omissions."
        }
      },
      model: {
        wordCount: 43,
        paragraphs: [
          { ar: "أُحِبُّ أَنَا وَأَصْدِقَائِي دَائِماً زِيَارَةَ وِجْهَةٍ جَدِيدَةٍ لِقَضَاءِ الْعُطُلَاتِ.", en: "My friends and I always like to visit a new holiday destination.", tags: ["Sentence 1", "Habitual Present"] },
          { ar: "فِي الرَّبِيعِ الْمَاضِي، اخْتَرْنَا زِيَارَةَ عُمَانَ.", en: "Last spring, we chose to visit Oman.", tags: ["Sentence 2", "Past Tense"] },
          { ar: "أَخَذْنَا سَيَّارَةَ أُجْرَةٍ مِنَ الْمَطَارِ إِلَى الْفُنْدُقِ وَقَرَّرْنَا الذَّهَابَ إِلَى مَنَاطِقِ الْجَذْبِ السِّيَاحِيِّ.", en: "We took a taxi from the airport to the hotel and decided to go to tourist attractions.", tags: ["Sentence 3", "Idafa + Past"] },
          { ar: "لَقَدْ كَانَ مِنَ الْمُثِيرِ رُؤْيَةُ الْأَمَاكِنِ الْجَمِيلَةِ هُنَاكَ وَلَا أَعْرِفُ أَيْنَ سَنَذْهَبُ فِي الْمَرَّةِ الْقَادِمَةِ!", en: "It was exciting to see the beautiful places there and I do not know where we will go to next time!", tags: ["Sentence 4", "Negation + Future"] }
        ],
        enTranslation: "My friends and I always like to visit a new holiday destination. Last spring, we chose to visit Oman. We took a taxi from the airport to the hotel and decided to go to tourist attractions. It was exciting to see the beautiful places there and I do not know where we will go to next time!",
        bandNote: "Based directly on the official Pearson Edexcel June 2025 Mark Scheme example response (page 13), fully vocalised for study."
      },
      markScheme: {
        summary: "12 marks total: assesses both Communication & Content and Linguistic Knowledge & Accuracy across the whole paragraph.",
        grids: [Q3_TRANS_GRID],
        officialExampleAr: "أُحِبُّ أَنَا وَأَصْدِقَائِي دَائِماً زِيَارَةَ وِجْهَةٍ جَدِيدَةٍ لِقَضَاءِ الْعُطُلَاتِ. فِي الرَّبِيعِ الْمَاضِي، اخْتَرْنَا زِيَارَةَ عُمَانَ. أَخَذْنَا سَيَّارَةَ أُجْرَةٍ مِنَ الْمَطَارِ إِلَى الْفُنْدُقِ وَقَرَّرْنَا الذَّهَابَ إِلَى مَنَاطِقِ الْجَذْبِ السِّيَاحِيِّ. لَقَدْ كَانَ مِنَ الْمُثِيرِ رُؤْيَةُ الْأَمَاكِنِ الْجَمِيلَةِ هُنَاكَ وَلَا أَعْرِفُ أَيْنَ سَنَذْهَبُ فِي الْمَرَّةِ الْقَادِمَةِ!"
      },
      tip: "<strong>Examiner Tip (Q3):</strong> Read the English passage phrase-by-phrase and tick off every single word so nothing is omitted (especially <em>always</em>, <em>there</em>, <em>next time</em>). Remember that <strong>الْأَمَاكِن</strong> (places) is a non-human plural, so its adjective MUST be feminine singular (<strong>الْجَمِيلَة</strong>)."
    }
  ]
};
