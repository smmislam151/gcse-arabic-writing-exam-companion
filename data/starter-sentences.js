/* ============================================================================
   GCSE Arabic Writing — Interactive Workspace Starter Sentences (Ar / En)
   3 click-to-insert vocalised starter sentences per bullet point
   Covers all 45 writing tasks across Summer 2022 – Summer 2026 (4H & 4F)
   ============================================================================ */

(function () {
  const S = {};

  /* ==========================================================================
     SUMMER 2026 (Higher 4H & Foundation 4F)
     ========================================================================== */

  // 2026 Overlap: Moving home (4H Q1a / 4F Q3a)
  const Y26_MOVING_HOME = [
    {
      bullet: "Bullet 1 · Your New Home",
      items: [
        { ar: "اِنْتَقَلْنَا مُؤَخَّراً إِلَى مَنْزِلٍ جَدِيدٍ وَاسِعٍ وَحَدِيثٍ...", en: "We recently moved into a spacious, modern new house..." },
        { ar: "يَتَكَوَّنُ مَنْزِلُنَا الْجَدِيدُ مِنْ أَرْبَعِ غُرَفٍ مُشْرِقَةٍ وَ...", en: "Our new house consists of four bright rooms and..." },
        { ar: "بَيْتُنَا الْجَدِيدُ أَكْبَرُ وَأَهْدَأُ بِكَثِيرٍ مِنْ بَيْتِنَا الْقَدِيمِ لِأَنَّ...", en: "Our new house is much bigger and quieter than our old house because..." }
      ]
    },
    {
      bullet: "Bullet 2 · Neighbours' Welcome",
      items: [
        { ar: "كَانَ اسْتِقْبَالُ الْجِيرَانِ لَنَا حَارّاً وَكَرِيماً لِلْغَايَةِ...", en: "The neighbours' welcome to us was extremely warm and generous..." },
        { ar: "فِي الْيَوْمِ الْأَوَّلِ، زَارَنَا الْجِيرَانُ وَأَحْضَرُوا لَنَا...", en: "On the first day, the neighbours visited us and brought us..." },
        { ar: "رَحَّبَ بِنَا الْجِيرَانُ بِحَرَارَةٍ وَعَرَضُوا عَلَيْنَا الْمُسَاعَدَةَ فِي...", en: "The neighbours welcomed us warmly and offered to help us with..." }
      ]
    },
    {
      bullet: "Bullet 3 · New Friends",
      items: [
        { ar: "أَمَّا أَصْدِقَائِي الْجُدُدُ فِي الْمِنْطَقَةِ فَهُمْ لُطَفَاءُ وَمُتَعَاوِنُونَ...", en: "As for my new friends in the area, they are kind and helpful..." },
        { ar: "فِي رَأْيِي، أَصْدِقَائِي الْجُدُدُ رَائِعُونَ جِدّاً لِأَنَّنَا نُشَارِكُ...", en: "In my opinion, my new friends are very wonderful because we share..." },
        { ar: "تَعَرَّفْتُ عَلَى أَصْدِقَاءَ مَرِحِينَ وَأَشْعُرُ مَعَهُمْ بِالسَّعَادَةِ لِأَنَّ...", en: "I met cheerful friends and I feel happy with them because..." }
      ]
    },
    {
      bullet: "Bullet 4 · Future Activities",
      items: [
        { ar: "قَرِيباً سَأَنْضَمُّ إِلَى النَّادِي الرِّيَاضِيِّ الْمَحَلِّيِّ لِأُمَارِسَ...", en: "Soon I will join the local sports club to practise..." },
        { ar: "فِي عُطْلَةِ نِهَايَةِ الْأُسْبُوعِ، سَأَرْكَبُ الدَّرَّاجَةَ فِي الْمُتَنَزَّهِ...", en: "At the weekend, I will cycle in the park..." },
        { ar: "أُخَطِّطُ لِزِيَارَةِ الْمَكْتَبَةِ الْعَامَّةِ وَأَتَمَنَّى أَنْ تَزُورَنِي...", en: "I plan to visit the public library and I hope you visit me..." }
      ]
    }
  ];

  // 2026 Overlap: A summer job (4H Q1b / 4F Q3b)
  const Y26_SUMMER_JOB = [
    {
      bullet: "Bullet 1 · Job You Want",
      items: [
        { ar: "أَبْحَثُ عَنْ عَمَلٍ صَيْفِيٍّ مُنَاسِبٍ فِي مَكْتَبَةٍ أَوْ...", en: "I am looking for a suitable summer job in a bookshop or..." },
        { ar: "أَكْتُبُ لَكَ يَا عَمِّي لِأَطْلُبَ مُسَاعَدَتَكَ فِي إِيجَادِ عَمَلٍ...", en: "I am writing to you, Uncle, to ask for your help finding a job..." },
        { ar: "أَتَمَنَّى أَنْ أَعْمَلَ خِلَالَ عُطْلَةِ الصَّيْفِ فِي مَقْهىً أَوْ...", en: "I hope to work during the summer holiday in a café or..." }
      ]
    },
    {
      bullet: "Bullet 2 · Opinion on Teamwork",
      items: [
        { ar: "فِي رَأْيِي، الْعَمَلُ الْجَمَاعِيُّ مُهِمٌّ وَمُمْتِعٌ جِدّاً لِأَنَّهُ...", en: "In my opinion, teamwork is very important and enjoyable because it..." },
        { ar: "أُحِبُّ الْعَمَلَ ضِمْنَ فَرِيقٍ لِأَنَّهُ يُسَاعِدُنَا عَلَى تَبَادُلِ...", en: "I love working in a team because it helps us exchange..." },
        { ar: "أَعْتَقِدُ أَنَّ الْعَمَلَ الْجَمَاعِيَّ يُسَهِّلُ إِنْجَازَ الْمَهَامِّ بِسُرْعَةٍ...", en: "I believe that teamwork makes completing tasks faster..." }
      ]
    },
    {
      bullet: "Bullet 3 · Past Work Place",
      items: [
        { ar: "فِي الصَّيْفِ الْمَاضِي، عَمِلْتُ فِي مَقْهىً صَغِيرٍ حَيْثُ...", en: "Last summer, I worked in a small café where..." },
        { ar: "سَبَقَ أَنْ عَمِلْتُ فِي مَتْجَرٍ مَحَلِّيٍّ وَتَعَلَّمْتُ فِيهِ...", en: "Previously I worked in a local shop and learned there..." },
        { ar: "خِلَالَ الْعُطْلَةِ السَّابِقَةِ، سَاعَدْتُ فِي مَكْتَبَةِ الْمَدِينَةِ وَ...", en: "During the previous holiday, I helped at the city library and..." }
      ]
    },
    {
      bullet: "Bullet 4 · Spending / Saving the Money",
      items: [
        { ar: "بِالنُّقُودِ الَّتِي سَأَحْصُلُ عَلَيْهَا، سَأَدَّخِرُ نِصْفَهَا لِ...", en: "With the money I will earn, I will save half of it for..." },
        { ar: "سَأَشْتَرِي حَاسُوباً مَحْمُولاً جَدِيداً لِلدِّرَاسَةِ وَ...", en: "I will buy a new laptop for studying and..." },
        { ar: "أُخَطِّطُ أَيْضاً لِشِرَاءِ هَدِيَّةٍ جَمِيلَةٍ لِوَالِدَيَّ لِأَنَّ...", en: "I also plan to buy a lovely gift for my parents because..." }
      ]
    }
  ];

  S["edexcel-1aa0-4h-jun26:q1a"] = Y26_MOVING_HOME;
  S["edexcel-1aa0-4f-jun26:q3a"] = Y26_MOVING_HOME;
  S["edexcel-1aa0-4h-jun26:q1b"] = Y26_SUMMER_JOB;
  S["edexcel-1aa0-4f-jun26:q3b"] = Y26_SUMMER_JOB;

  // 2026 4H Q2a: Protecting the environment
  S["edexcel-1aa0-4h-jun26:q2a"] = [
    {
      bullet: "Bullet 1 · Describe the Project",
      items: [
        { ar: "أَكْتُبُ إِلَى حَضْرَتِكُمْ لِأُطْلِعَكُمْ عَلَى مَشْرُوعِنَا لِحِمَايَةِ الْبِيئَةِ...", en: "I am writing to inform you about our project to protect the environment..." },
        { ar: "يَهْدِفُ هَذَا الْمَشْرُوعُ التَّطَوُّعِيُّ إِلَى تَنْظِيفِ الْحَدَائِقِ وَ...", en: "This voluntary project aims to clean the parks and..." },
        { ar: "نُرَكِّزُ فِي مَشْرُوعِنَا عَلَى إِعَادَةِ التَّدْوِيرِ وَزِرَاعَةِ الْأَشْجَارِ...", en: "In our project we focus on recycling and planting trees..." }
      ]
    },
    {
      bullet: "Bullet 2 · Your Past Contribution",
      items: [
        { ar: "لَقَدْ قُمْتُ فِي الْأُسْبُوعِ الْمَاضِي بِتَنْظِيمِ حَمْلَةِ...", en: "Last week I carried out a campaign to..." },
        { ar: "مِنْ أَجْلِ نَجَاحِ الْمَشْرُوعِ، وَزَّعْتُ مَنْشُورَاتٍ تَوْعَوِيَّةً وَ...", en: "For the project's success, I distributed awareness leaflets and..." },
        { ar: "شَارَكْتُ مَعَ أَصْدِقَائِي فِي جَمْعِ النُّفَايَاتِ الْبِلَاسْتِيكِيَّةِ وَ...", en: "I took part with my friends in collecting plastic waste and..." }
      ]
    },
    {
      bullet: "Bullet 3 · Your Family's Opinion",
      items: [
        { ar: "تَرَى عَائِلَتِي أَنَّ هَذَا الْمَشْرُوعَ ضَرُورِيٌّ جِدّاً لِأَنَّهُ...", en: "My family sees that this project is very necessary because it..." },
        { ar: "تُشِيدُ أُسْرَتِي بِمُبَادَرَتِنَا وَتَعْتَقِدُ أَنَّهَا خُطْوَةٌ مُهِمَّةٌ...", en: "My family praises our initiative and believes it is an important step..." },
        { ar: "يَشْعُرُ وَالِدَايَ بِالْفَخْرِ لِأَنَّ هَذَا الْعَمَلَ يُقَلِّلُ مِنَ التَّلَوُّثِ...", en: "My parents feel proud because this work reduces pollution..." }
      ]
    },
    {
      bullet: "Bullet 4 · Encouraging Youth",
      items: [
        { ar: "فِي الْمُسْتَقْبَلِ، سَأُطْلِقُ حَمْلَةً رَقْمِيَّةً عَبْرَ وَسَائِلِ التَّوَاصُلِ...", en: "In the future, I will launch a digital campaign on social media..." },
        { ar: "سَأُنَظِّمُ وَرَشَ عَمَلٍ فِي الْمَدَارِسِ لِتَشْجِيعِ الشَّبَابِ عَلَى...", en: "I will organise workshops in schools to encourage young people to..." },
        { ar: "إِذَا تَعَاوَنَ الشَّبَابُ جَمِيعاً، فَسَنَجْعَلُ مَدِينَتَنَا أَكْثَرَ نَظَافَةً...", en: "If all young people cooperate, we will make our city cleaner..." }
      ]
    }
  ];

  // 2026 4H Q2b: School trips
  S["edexcel-1aa0-4h-jun26:q2b"] = [
    {
      bullet: "Bullet 1 · Why You Chose This Trip",
      items: [
        { ar: "اِخْتَرْتُ الْمُشَارَكَةَ فِي هَذِهِ الرِّحْلَةِ الْمَدْرَسِيَّةِ لِأَنَّهَا...", en: "I chose to participate in this school trip because it..." },
        { ar: "لَنْ أَنْسَى أَبَداً رِحْلَتَنَا إِلَى الْمَتْحَفِ التَّارِيخِيِّ حَيْثُ...", en: "I will never forget our trip to the historical museum where..." },
        { ar: "أَرَدْتُ الِانْضِمَامَ إِلَى هَذِهِ الرِّحْلَةِ لِأَتَعَرَّفَ عَلَى...", en: "I wanted to join this trip in order to learn about..." }
      ]
    },
    {
      bullet: "Bullet 2 · What You Take With You",
      items: [
        { ar: "عَادَةً آخُذُ مَعِي فِي الرِّحْلَةِ حَقِيبَةَ ظَهْرٍ تَحْتَوِي عَلَى...", en: "Usually I take a backpack with me on the trip containing..." },
        { ar: "أَحْرِصُ دَائِماً عَلَى إِحْضَارِ الْمَاءِ وَالطَّعَامِ الصِّحِّيِّ وَ...", en: "I always make sure to bring water, healthy food, and..." },
        { ar: "لَا أَنْسَى أَبَداً أَخْذَ دَفْتَرِ مُلَاحَظَاتٍ وَكَامِيرَا لِ...", en: "I never forget to take a notebook and a camera to..." }
      ]
    },
    {
      bullet: "Bullet 3 · Importance of School Trips",
      items: [
        { ar: "مِمَّا لَا شَكَّ فِيهِ أَنَّ الرِّحْلَاتِ الْمَدْرَسِيَّةَ تَلْعَبُ دَوْراً...", en: "Undoubtedly, school trips play a role..." },
        { ar: "لَا تَقْتَصِرُ فَائِدَةُ الرِّحْلَاتِ عَلَى التَّرْفِيهِ فَحَسْبُ، بَلْ...", en: "The benefit of trips is not limited to entertainment only, but..." },
        { ar: "تُسَاهِمُ الرِّحْلَاتُ فِي تَعْزِيزِ الِاعْتِمَادِ عَلَى النَّفْسِ وَ...", en: "Trips contribute to strengthening self-reliance and..." }
      ]
    },
    {
      bullet: "Bullet 4 · Future School Activity",
      items: [
        { ar: "فِي الْمُسْتَقْبَلِ، أَقْتَرِحُ أَنْ تُنَظِّمَ مَدْرَسَتُنَا رِحْلَةً إِلَى...", en: "In the future, I suggest that our school organise a trip to..." },
        { ar: "فِي الْعَامِ الْقَادِمِ، سَأُشَارِكُ فِي نَشَاطٍ مَدْرَسِيٍّ جَدِيدٍ...", en: "Next year, I will take part in a new school activity..." },
        { ar: "أَتَمَنَّى أَنْ نَزُورَ مَرْكَزاً عِلْمِيّاً حَتَّى يَسْتَفِيدَ الطُّلَّابُ...", en: "I hope we visit a science centre so that students benefit..." }
      ]
    }
  ];

  // 2026 4F Q1: At a restaurant
  S["edexcel-1aa0-4f-jun26:q1"] = [
    {
      bullet: "Part 1 · People & Actions",
      items: [
        { ar: "فِي هَذِهِ الصُّورَةِ أَرَى أَرْبَعَةَ أَصْدِقَاءَ يَجْلِسُونَ...", en: "In this photo I see four friends sitting..." },
        { ar: "يَتَحَدَّثُ الْأَصْدِقَاءُ مَعاً وَيَبْتَسِمُونَ بِسَعَادَةٍ...", en: "The friends are talking together and smiling happily..." },
        { ar: "هُنَاكَ ثَلَاثُ فَتَيَاتٍ وَشَابٌّ يَقْضُونَ وَقْتاً جَمِيلاً...", en: "There are three young women and a young man having a lovely time..." }
      ]
    },
    {
      bullet: "Part 2 · Table & Atmosphere",
      items: [
        { ar: "يَأْكُلُونَ طَعَاماً لَذِيذاً حَوْلَ طَاوِلَةٍ كَبِيرَةٍ...", en: "They are eating delicious food around a big table..." },
        { ar: "عَلَى الطَّاوِلَةِ تُوجَدُ أَطْبَاقٌ شَهِيَّةٌ وَمَشْرُوبَاتٌ...", en: "On the table there are tasty dishes and drinks..." },
        { ar: "الْأَجْوَاءُ فِي الْمَطْعَمِ دَافِئَةٌ وَمُرِيحَةٌ جِدّاً...", en: "The atmosphere in the restaurant is very warm and comfortable..." }
      ]
    },
    {
      bullet: "Part 3 · Opinion on the Restaurant",
      items: [
        { ar: "فِي رَأْيِي، هَذَا الْمَطْعَمُ رَائِعٌ لِأَنَّ الطَّعَامَ...", en: "In my opinion, this restaurant is wonderful because the food..." },
        { ar: "أُحِبُّ هَذَا الْمَطْعَمَ كَثِيراً لِأَنَّهُ نَظِيفٌ وَالْخِدْمَةُ...", en: "I like this restaurant very much because it is clean and the service..." },
        { ar: "أَعْتَقِدُ أَنَّ الْمَطْعَمَ مُمْتَازٌ وَأَسْعَارَهُ مُنَاسِبَةٌ...", en: "I think the restaurant is excellent and its prices are reasonable..." }
      ]
    }
  ];

  // 2026 4F Q2a: A wedding invitation
  S["edexcel-1aa0-4f-jun26:q2a"] = [
    {
      bullet: "Bullet 1 · Wedding Location",
      items: [
        { ar: "يَسُرُّنِي أَنْ أَدْعُوَكُمْ لِحُضُورِ حَفْلِ زَوَاجِ أُخْتِي فِي...", en: "I am pleased to invite you to attend my sister's wedding party at..." },
        { ar: "سَيُقَامُ حَفْلُ الزَّوَاجِ فِي فُنْدُقِ السَّلَامِ بِوَسَطِ الْمَدِينَةِ...", en: "The wedding party will be held at Al-Salam Hotel in the city centre..." },
        { ar: "اِخْتَرْنَا قَاعَةً جَمِيلَةً وَوَاسِعَةً لِإِقَامَةِ الْحَفْلِ فِي...", en: "We chose a lovely, spacious hall to hold the party in..." }
      ]
    },
    {
      bullet: "Bullet 2 · Start Time",
      items: [
        { ar: "سَيَبْدَأُ الْحَفْلُ يَوْمَ السَّبْتِ الْقَادِمِ فِي السَّاعَةِ...", en: "The party will start next Saturday at..." },
        { ar: "مَوْعِدُ بِدَايَةِ الْحَفْلِ هُوَ السَّاعَةُ السَّادِسَةُ مَسَاءً...", en: "The start time of the party is six o'clock in the evening..." },
        { ar: "نَرْجُو حُضُورَكُمْ فِي السَّاعَةِ السَّادِسَةِ مَسَاءً...", en: "We hope for your attendance at six o'clock in the evening..." }
      ]
    },
    {
      bullet: "Bullet 3 · Guests' Dinner",
      items: [
        { ar: "سَنُقَدِّمُ لِلضُّيُوفِ وَجْبَةَ عَشَاءٍ لَذِيذَةً تَشْمَلُ...", en: "We will serve the guests a delicious dinner including..." },
        { ar: "تَتَضَمَّنُ وَجْبَةُ الْعَشَاءِ أَطْبَاقاً عَرَبِيَّةً تَقْلِيدِيَّةً وَ...", en: "The dinner meal includes traditional Arabic dishes and..." },
        { ar: "سَيَسْتَمْتِعُ الضُّيُوفُ بِالْمَشْوِيَّاتِ وَالسَّلَطَاتِ وَالْحَلْوَيَاتِ...", en: "The guests will enjoy grilled dishes, salads, and sweets..." }
      ]
    },
    {
      bullet: "Bullet 4 · Musical Band",
      items: [
        { ar: "كَمَا سَتُغَنِّي فِرْقَةٌ مُوسِيقِيَّةٌ مَشْهُورَةٌ أَجْمَلَ...", en: "Also, a famous musical band will sing the loveliest..." },
        { ar: "سَتَقُومُ فِرْقَةٌ شَعْبِيَّةٌ بِالْغِنَاءِ وَالْعَزْفِ طَوَالَ...", en: "A folk band will sing and play music throughout..." },
        { ar: "أَتَمَنَّى حُضُورَكُمْ جَمِيعاً لِلِاسْتِمْتَاعِ بِالْمُوسِيقَى...", en: "I hope you all attend to enjoy the music..." }
      ]
    }
  ];

  // 2026 4F Q2b: A basketball match
  S["edexcel-1aa0-4f-jun26:q2b"] = [
    {
      bullet: "Bullet 1 · Match Date & Time",
      items: [
        { ar: "أَتَشَرَّفُ بِدَعْوَةِ حَضْرَتِكَ لِحُضُورِ مُبَارَاةِ كُرَةِ السَّلَّةِ يَوْمَ...", en: "I am honoured to invite you to attend the basketball match on..." },
        { ar: "سَتُقَامُ الْمُبَارَاةُ يَوْمَ الْأَرْبِعَاءِ الْقَادِمِ فِي السَّاعَةِ...", en: "The match will be held next Wednesday at..." },
        { ar: "مَوْعِدُ الْمُبَارَاةِ بَيْنَ مَدْرَسَتِنَا وَالْمَدْرَسَةِ الْأُخْرَى هُوَ...", en: "The time of the match between our school and the other school is..." }
      ]
    },
    {
      bullet: "Bullet 2 · Why It Matters to You",
      items: [
        { ar: "هَذِهِ الْمُبَارَاةُ مُهِمَّةٌ جِدّاً لِي لِأَنَّهَا أَوَّلُ...", en: "This match is very important to me because it is my first..." },
        { ar: "تُعَدُّ هَذِهِ الْمُبَارَاةُ فُرْصَةً رَائِعَةً لِتَمْثِيلِ مَدْرَسَتِنَا...", en: "This match is a wonderful opportunity to represent our school..." },
        { ar: "أَتَمَنَّى الْفَوْزَ فِي هَذِهِ الْمُبَارَاةِ لِأَجْعَلَ مَدْرَسَتَنَا...", en: "I hope to win this match to make our school..." }
      ]
    },
    {
      bullet: "Bullet 3 · Where You Train",
      items: [
        { ar: "أَتَدَرَّبُ بِجِدٍّ كُلَّ يَوْمٍ فِي الصَّالَةِ الرِّيَاضِيَّةِ...", en: "I train hard every day in the sports hall..." },
        { ar: "أَتَدَرَّبُ مَعَ فَرِيقِي ثَلَاثَ مَرَّاتٍ أُسْبُوعِيّاً فِي...", en: "I train with my team three times a week at..." },
        { ar: "يَتَدَرَّبُ فَرِيقُنَا بَعْدَ الدَّوَامِ الْمَدْرَسِيِّ فِي مَلْعَبِ...", en: "Our team trains after school hours at the court of..." }
      ]
    },
    {
      bullet: "Bullet 4 · Future Sport",
      items: [
        { ar: "وَفِي الْمُسْتَقْبَلِ، سَأُشَارِكُ فِي رِيَاضَةِ السِّبَاحَةِ...", en: "And in the future, I will take part in swimming..." },
        { ar: "أُخَطِّطُ فِي الْعَامِ الْقَادِمِ لِلِانْضِمَامِ إِلَى فَرِيقِ...", en: "Next year I plan to join the team of..." },
        { ar: "سَأُجَرِّبُ أَيْضاً رِيَاضَةَ كُرَةِ الطَّائِرَةِ لِأَنَّهَا...", en: "I will also try volleyball because it is..." }
      ]
    }
  ];

  /* ==========================================================================
     SUMMER 2025 (Higher 4H & Foundation 4F)
     ========================================================================== */

  // 2025 Overlap: Going to the cinema (4H Q1a / 4F Q3a)
  const Y25_CINEMA = [
    {
      bullet: "Bullet 1 · Film & Day",
      items: [
        { ar: "مَا رَأْيُكَ أَنْ نَذْهَبَ إِلَى السِّينَمَا يَوْمَ السَّبْتِ لِمُشَاهَدَةِ...", en: "What do you think about going to the cinema on Saturday to watch..." },
        { ar: "أَدْعُوكَ يَا صَدِيقِي لِمُشَاهَدَةِ فِيلْمِ مُغَامَرَاتٍ جَدِيدٍ...", en: "I invite you, my friend, to watch a new adventure film..." },
        { ar: "سَيُعْرَضُ فِيلْمٌ رَائِعٌ يَوْمَ الْجُمُعَةِ مَسَاءً...", en: "A wonderful film will be shown on Friday evening..." }
      ]
    },
    {
      bullet: "Bullet 2 · How You Heard",
      items: [
        { ar: "سَمِعْتُ عَنْ هَذَا الْفِيلْمِ أَمْسِ مِنْ خِلَالِ...", en: "I heard about this film yesterday through..." },
        { ar: "شَاهَدْتُ إِعْلَانَ الْفِيلْمِ عَلَى الْإِنْتَرْنِت وَأَعْجَبَنِي...", en: "I watched the film's trailer online and liked..." },
        { ar: "نَصَحَنِي أَخِي بِمُشَاهَدَتِهِ لِأَنَّهُ قَالَ إِنَّ...", en: "My brother advised me to watch it because he said that..." }
      ]
    },
    {
      bullet: "Bullet 3 · Why You Love Cinema",
      items: [
        { ar: "أُحِبُّ الذَّهَابَ إِلَى السِّينَمَا لِأَنَّ الشَّاشَةَ الْكَبِيرَةَ...", en: "I love going to the cinema because the big screen..." },
        { ar: "فِي رَأْيِي، السِّينَمَا أَفْضَلُ بِكَثِيرٍ مِنَ الْبَيْتِ لِأَنَّ...", en: "In my opinion, the cinema is much better than home because..." },
        { ar: "أَسْتَمْتِعُ بِالْأَجْوَاءِ الْحَمَاسِيَّةِ وَالصَّوْتِ النَّقِيِّ وَتَنَاوُلِ...", en: "I enjoy the exciting atmosphere, crisp sound, and eating..." }
      ]
    },
    {
      bullet: "Bullet 4 · After the Film",
      items: [
        { ar: "بَعْدَ الْفِيلْمِ، سَنَذْهَبُ إِلَى مَطْعَمٍ عَرَبِيٍّ قَرِيبٍ لِ...", en: "After the film, we will go to a nearby Arabic restaurant to..." },
        { ar: "ثُمَّ سَنَتَنَاوَلُ الْعَشَاءَ وَالْمُثَلَّجَاتِ وَنَتَحَدَّثُ عَنْ...", en: "Then we will have dinner and ice cream and talk about..." },
        { ar: "وَبَعْدَ ذَلِكَ سَنَتَجَوَّلُ فِي الْمَرْكَزِ التِّجَارِيِّ قَلِيلاً...", en: "And after that we will stroll around the shopping centre a little..." }
      ]
    }
  ];

  // 2025 Overlap: Looking after my dog (4H Q1b / 4F Q3b)
  const Y25_DOG = [
    {
      bullet: "Bullet 1 · Dog's Meals",
      items: [
        { ar: "يَتَنَاوَلُ كَلْبِي وَجْبَتَيْنِ يَوْمِيّاً: فِي الصَّبَاحِ يَأْكُلُ...", en: "My dog eats two meals daily: in the morning he eats..." },
        { ar: "أَشْكُرُكِ كَثِيراً يَا جَارَتِي؛ يُحِبُّ كَلْبِي الطَّعَامَ الْجَافَّ وَ...", en: "Thank you (f.) very much, neighbour; my dog likes dry food and..." },
        { ar: "مِنْ فَضْلِكِ، ضَعِي لَهُ الْمَاءَ النَّظِيفَ كُلَّ يَوْمٍ وَ...", en: "Please (f.), put fresh water out for him every day and..." }
      ]
    },
    {
      bullet: "Bullet 2 · Who Looked After Him Before",
      items: [
        { ar: "فِي الْعُطْلَةِ الْمَاضِيَةِ، اهْتَمَّ بِهِ ابْنُ عَمِّي، وَلَكِنَّهُ...", en: "During the last holiday, my cousin looked after him, but he..." },
        { ar: "سَابِقاً كَانَ صَدِيقِي يَعْتَنِي بِكَلْبِي عِنْدَمَا نُسَافِرُ...", en: "Previously my friend used to look after my dog when we travelled..." },
        { ar: "فِي الصَّيْفِ الْمَاضِي تَرَكْتُهُ عِنْدَ خَالِي الَّذِي يُحِبُّ...", en: "Last summer I left him with my uncle who loves..." }
      ]
    },
    {
      bullet: "Bullet 3 · Why You Love Your Dog",
      items: [
        { ar: "أُحِبُّ كَلْبِي كَثِيراً لِأَنَّهُ ذَكِيٌّ وَوَفِيٌّ جِدّاً...", en: "I love my dog very much because he is very clever and loyal..." },
        { ar: "هُوَ هَادِئٌ وَلَطِيفٌ وَيُدْخِلُ السَّعَادَةَ عَلَى قَلْبِي كُلَّ يَوْمٍ...", en: "He is calm and gentle and brings joy to my heart every day..." },
        { ar: "أَسْتَمْتِعُ بِاللَّعِبِ وَالْمَشْيِ مَعَهُ فِي الْحَدِيقَةِ لِأَنَّهُ...", en: "I enjoy playing and walking with him in the park because he..." }
      ]
    },
    {
      bullet: "Bullet 4 · When You Will Return",
      items: [
        { ar: "سَأَعُودُ مِنَ السَّفَرِ يَوْمَ الْأَحَدِ الْقَادِمِ مَسَاءً...", en: "I will return from my trip next Sunday evening..." },
        { ar: "عِنْدَمَا أَرْجِعُ، سَأُحْضِرُ لَكِ هَدِيَّةً جَمِيلَةً شُكْراً...", en: "When I return, I will bring you (f.) a lovely gift as thanks..." },
        { ar: "سَنَصِلُ إِلَى الْبَيْتِ فِي السَّاعَةِ السَّابِعَةِ وَسَأَمُرُّ...", en: "We will arrive home at seven o'clock and I will pop over..." }
      ]
    }
  ];

  S["edexcel-1aa0-4h-jun25:q1a"] = Y25_CINEMA;
  S["edexcel-1aa0-4f-jun25:q3a"] = Y25_CINEMA;
  S["edexcel-1aa0-4h-jun25:q1b"] = Y25_DOG;
  S["edexcel-1aa0-4f-jun25:q3b"] = Y25_DOG;

  // 2025 4H Q2a: Sports at school
  S["edexcel-1aa0-4h-jun25:q2a"] = [
    {
      bullet: "Bullet 1 · Opinion on School Sports",
      items: [
        { ar: "فِي رَأْيِي، تُعَدُّ الرِّيَاضَةُ الْمَدْرَسِيَّةُ ضَرُورِيَّةً جِدّاً لِأَنَّهَا...", en: "In my opinion, school sport is very necessary because it..." },
        { ar: "أَرَى أَنَّ حِصَصَ الرِّيَاضَةِ فِي الْمَدْرَسَةِ مُفِيدَةٌ لِأَنَّهَا...", en: "I believe PE lessons at school are useful because they..." },
        { ar: "تُسَاعِدُ الرِّيَاضَةُ الْمَدْرَسِيَّةُ الطُّلَّابَ عَلَى تَجْدِيدِ النَّشَاطِ وَ...", en: "School sport helps students refresh their energy and..." }
      ]
    },
    {
      bullet: "Bullet 2 · Recent Sports Activity",
      items: [
        { ar: "فِي الشَّهْرِ الْمَاضِي، شَارَكْتُ فِي يَوْمٍ رِيَاضِيٍّ مَدْرَسِيٍّ...", en: "Last month, I took part in a school sports day..." },
        { ar: "مُؤَخَّراً لَعِبْتُ فِي مُبَارَاةِ كُرَةِ الْقَدَمِ بَيْنَ...", en: "Recently I played in a football match between..." },
        { ar: "لَقَدْ كَانَتْ تَجْرِبَةً رَائِعَةً حَيْثُ فَازَ فَرِيقُنَا بِـ...", en: "It was a wonderful experience where our team won..." }
      ]
    },
    {
      bullet: "Bullet 3 · Why Youth Care About Sports",
      items: [
        { ar: "لَا شَكَّ أَنَّ الشَّبَابَ يَهْتَمُّونَ بِالرِّيَاضَةِ لِأَنَّهَا...", en: "There is no doubt that young people care about sport because it..." },
        { ar: "الرِّيَاضَةُ لَا تُحَافِظُ عَلَى اللِّيَاقَةِ فَحَسْبُ، بَلْ تُخَفِّفُ...", en: "Sport not only maintains fitness, but also relieves..." },
        { ar: "تَغْرِسُ الرِّيَاضَةُ فِي نُفُوسِ الشَّبَابِ رُوحَ التَّعَاوُنِ وَ...", en: "Sport instils in youth a spirit of cooperation and..." }
      ]
    },
    {
      bullet: "Bullet 4 · Future Sport at School",
      items: [
        { ar: "فِي الْمُسْتَقْبَلِ، أَقْتَرِحُ إِضَافَةَ رِيَاضَةِ السِّبَاحَةِ إِلَى...", en: "In the future, I suggest adding swimming to..." },
        { ar: "أَتَمَنَّى أَنْ نُؤَسِّسَ نَادِياً لِكُرَةِ التِّنِسِ فِي الْمَدْرَسَةِ...", en: "I hope we establish a tennis club at school..." },
        { ar: "سَأُشَارِكُ الْعَامَ الْقَادِمَ فِي أَلْعَابِ الْقُوَى لِأَنَّ...", en: "Next year I will take part in athletics because..." }
      ]
    }
  ];

  // 2025 4H Q2b: Job application
  S["edexcel-1aa0-4h-jun25:q2b"] = [
    {
      bullet: "Bullet 1 · Academic Qualification",
      items: [
        { ar: "أَتَقَدَّمُ إِلَى حَضْرَتِكُمْ بِطَلَبِ الْعَمَلِ بَعْدَ أَنْ حَصَلْتُ عَلَى...", en: "I apply to you for the job after obtaining..." },
        { ar: "تَخَرَّجْتُ مِنَ الْجَامِعَةِ بِتَقْدِيرِ امْتِيَازٍ فِي تَخَصُّصِ...", en: "I graduated from university with distinction in..." },
        { ar: "أُتْقِنُ اللُّغَتَيْنِ الْعَرَبِيَّةَ وَالْإِنْجِلِيزِيَّةَ بِطَلَاقَةٍ وَلَدَيَّ شَهَادَةٌ...", en: "I am fluent in Arabic and English and hold a qualification..." }
      ]
    },
    {
      bullet: "Bullet 2 · Previous Experience",
      items: [
        { ar: "فِي الصَّيْفِ الْمَاضِي، عَمِلْتُ مُتَدَرِّباً فِي شَرِكَةٍ...", en: "Last summer, I worked as an intern at a company..." },
        { ar: "اِكْتَسَبْتُ خِبْرَةً عَمَلِيَّةً قَيِّمَةً فِي خِدْمَةِ الْعُمَلَاءِ وَ...", en: "I gained valuable practical experience in customer service and..." },
        { ar: "سَبَقَ أَنْ تَطَوَّعْتُ فِي تَنْظِيمِ الْفَعَالِيَّاتِ حَيْثُ طَوَّرْتُ...", en: "Previously I volunteered in organising events where I developed..." }
      ]
    },
    {
      bullet: "Bullet 3 · Why This Company",
      items: [
        { ar: "أَرْغَبُ بِشِدَّةٍ فِي الِانْضِمَامِ إِلَى شَرِكَتِكُمْ لِأَنَّهَا...", en: "I strongly wish to join your company because it..." },
        { ar: "تَتَمَتَّعُ شَرِكَتُكُمُ الرَّائِدَةُ بِسُمْعَةٍ مَرْمُوقَةٍ وَتُشَجِّعُ...", en: "Your leading company enjoys a prestigious reputation and encourages..." },
        { ar: "أُعْجِبْتُ كَثِيراً بِمَشَارِيعِكُمُ الْحَدِيثَةِ وَبِيئَةِ الْعَمَلِ...", en: "I was very impressed by your modern projects and work environment..." }
      ]
    },
    {
      bullet: "Bullet 4 · What New Value You Will Bring",
      items: [
        { ar: "بِفَضْلِ مَهَارَاتِي الرَّقْمِيَّةِ، سَأُطَوِّرُ حَمَلَاتٍ تَسْوِيقِيَّةً...", en: "Thanks to my digital skills, I will develop marketing campaigns..." },
        { ar: "سَأُسَاهِمُ فِي جَذْبِ عُمَلَاءَ جُدُدٍ مِنَ الْعَالَمِ الْعَرَبِيِّ...", en: "I will help attract new clients from the Arab world..." },
        { ar: "سَوْفَ أَعْمَلُ بِاجْتِهَادٍ وَإِبْدَاعٍ لِتَحْقِيقِ أَهْدَافِ الشَّرِكَةِ...", en: "I will work diligently and creatively to achieve the company's goals..." }
      ]
    }
  ];

  // 2025 4F Q1: Travel and tourism
  S["edexcel-1aa0-4f-jun25:q1"] = [
    {
      bullet: "Part 1 · Place & Building",
      items: [
        { ar: "فِي هَذِهِ الصُّورَةِ أَرَى مَكَاناً تَارِيخِيّاً قَدِيماً...", en: "In this photo I see an ancient historical place..." },
        { ar: "تُوجَدُ فِي الصُّورَةِ آثَارٌ جَمِيلَةٌ وَأَعْمِدَةٌ عَالِيَةٌ...", en: "In the photo there are beautiful ruins and tall columns..." },
        { ar: "هَذَا مَعْلَمٌ سِيَاحِيٌّ مَشْهُورٌ فِي الْبِلَادِ الْعَرَبِيَّةِ...", en: "This is a famous tourist landmark in the Arab world..." }
      ]
    },
    {
      bullet: "Part 2 · People & Weather",
      items: [
        { ar: "هُنَاكَ سَائِحٌ يَمْشِي وَيَلْبَسُ قُبَّعَةً تَحْتَ الشَّمْسِ...", en: "There is a tourist walking and wearing a hat under the sun..." },
        { ar: "السَّمَاءُ زَرْقَاءُ وَصَافِيَةٌ وَالطَّقْسُ مُشْمِسٌ وَدَافِئٌ...", en: "The sky is blue and clear and the weather is sunny and warm..." },
        { ar: "يَسْتَمْتِعُ الزُّوَّارُ بِالتَّجَوُّلِ وَالْتِقَاطِ الصُّوَرِ...", en: "Visitors enjoy strolling around and taking photos..." }
      ]
    },
    {
      bullet: "Part 3 · Opinion on Tourism",
      items: [
        { ar: "فِي رَأْيِي، السِّيَاحَةُ رَائِعَةٌ لِأَنَّنَا نَتَعَلَّمُ التَّارِيخَ...", en: "In my opinion, tourism is wonderful because we learn history..." },
        { ar: "أُحِبُّ السِّيَاحَةَ كَثِيراً لِأَنَّهَا مُمْتِعَةٌ وَمُفِيدَةٌ...", en: "I love tourism very much because it is enjoyable and useful..." },
        { ar: "أَعْتَقِدُ أَنَّ زِيَارَةَ الْأَمَاكِنِ التَّارِيخِيَّةِ تَجْرِبَةٌ جَمِيلَةٌ...", en: "I think visiting historical places is a lovely experience..." }
      ]
    }
  ];

  // 2025 4F Q2a: Booking a birthday party
  S["edexcel-1aa0-4f-jun25:q2a"] = [
    {
      bullet: "Bullet 1 · Date & Time",
      items: [
        { ar: "أَوَدُّ أَنْ أَحْجِزَ قَاعَةً فِي مَطْعَمِكُمْ يَوْمَ السَّبْتِ...", en: "I would like to book a hall at your restaurant on Saturday..." },
        { ar: "سَتُقَامُ حَفْلَةُ عِيدِ الْمِيلَادِ فِي السَّاعَةِ السَّادِسَةِ مَسَاءً...", en: "The birthday party will be held at six o'clock in the evening..." },
        { ar: "سَنَصِلُ إِلَى الْمَطْعَمِ يَوْمَ الْجُمُعَةِ الْقَادِمِ السَّاعَةَ...", en: "We will arrive at the restaurant next Friday at..." }
      ]
    },
    {
      bullet: "Bullet 2 · Number of Friends",
      items: [
        { ar: "سَيَحْضُرُ الْحَفْلَةَ عِشْرُونَ صَدِيقاً مِنْ زُمَلَائِي...", en: "Twenty friends from my classmates will attend the party..." },
        { ar: "عَدَدُ الضُّيُوفِ هُوَ خَمْسَةَ عَشَرَ شَخْصاً...", en: "The number of guests is fifteen people..." },
        { ar: "سَيَأْتِي مَعِي عَشَرَةُ أَصْدِقَاءَ لِلِاحْتِفَالِ مَعاً...", en: "Ten friends will come with me to celebrate together..." }
      ]
    },
    {
      bullet: "Bullet 3 · Food & Drinks",
      items: [
        { ar: "نُفَضِّلُ أَنْ نَطْلُبَ دَجَاجاً مَشْوِيّاً وَأَرُزّاً وَ...", en: "We prefer to order grilled chicken, rice, and..." },
        { ar: "نُرِيدُ أَطْبَاقاً عَرَبِيَّةً لَذِيذَةً وَعَصِيرَ بُرْتُقَالٍ طَازَجاً...", en: "We would like delicious Arabic dishes and fresh orange juice..." },
        { ar: "هَلْ يُمْكِنُ تَحْضِيرُ كَعْكَةِ عِيدِ مِيلَادٍ وَمَشْرُوبَاتٍ بَارِدَةٍ؟", en: "Could you prepare a birthday cake and cold drinks?" }
      ]
    },
    {
      bullet: "Bullet 4 · Payment Method",
      items: [
        { ar: "سَأَدْفَعُ فَاتُورَةَ الْحِسَابِ بِالْبِطَاقَةِ الْبَنْكِيَّةِ...", en: "I will pay the bill by bank card..." },
        { ar: "سَوْفَ أَدْفَعُ نَقْداً بَعْدَ انْتِهَاءِ الْحَفْلَةِ...", en: "I will pay in cash after the party ends..." },
        { ar: "هَلْ يُمْكِنُنِي الدَّفْعُ عَبْرَ الْإِنْتَرْنِت قَبْلَ مَوْعِدِ الْحَفْلَةِ؟", en: "Can I pay online before the date of the party?" }
      ]
    }
  ];

  // 2025 4F Q2b: Charity fair
  S["edexcel-1aa0-4f-jun25:q2b"] = [
    {
      bullet: "Bullet 1 · Opening Date & Time",
      items: [
        { ar: "يَسُرُّنِي أَنْ أَدْعُوَكُمْ إِلَى الْمَعْرِضِ الْخَيْرِيِّ يَوْمَ...", en: "I am pleased to invite you to the charity fair on..." },
        { ar: "سَيُفْتَتَحُ الْمَعْرِضُ يَوْمَ الْأَحَدِ الْقَادِمِ فِي السَّاعَةِ...", en: "The fair will open next Sunday at..." },
        { ar: "سَيَبْدَأُ الْمَعْرِضُ السَّاعَةَ الْعَاشِرَةَ صَبَاحاً وَيَنْتَهِي...", en: "The fair will start at 10:00 am and finish..." }
      ]
    },
    {
      bullet: "Bullet 2 · Location",
      items: [
        { ar: "سَيُقَامُ الْمَعْرِضُ فِي الْقَاعَةِ الْكَبِيرَةِ بِالْمَدْرَسَةِ...", en: "The fair will be held in the large hall at school..." },
        { ar: "مَكَانُ الْمَعْرِضِ هُوَ حَدِيقَةُ الْمَدْرَسَةِ بِقُرْبِ...", en: "The location of the fair is the school garden near..." },
        { ar: "نَسْتَقْبِلُ الزُّوَّارَ فِي مَبْنَى الْمَدْرَسَةِ الرَّئِيسِيِّ...", en: "We welcome visitors in the main school building..." }
      ]
    },
    {
      bullet: "Bullet 3 · Ticket Price",
      items: [
        { ar: "سِعْرُ تَذْكِرَةِ الدُّخُولِ خَمْسَةُ جُنَيْهَاتٍ فَقَطْ...", en: "The entry ticket price is only five pounds..." },
        { ar: "تُكَلِّفُ التَّذْكِرَةُ ثَلَاثَةَ جُنَيْهَاتٍ لِلْكِبَارِ وَمَجَّاناً لِلْأَطْفَالِ...", en: "The ticket costs three pounds for adults and is free for children..." },
        { ar: "جَمِيعُ أَرْبَاحِ التَّذَاكِرِ سَتَذْهَبُ لِمُسَاعَدَةِ الْفُقَرَاءِ...", en: "All ticket proceeds will go to helping the poor..." }
      ]
    },
    {
      bullet: "Bullet 4 · Items Displayed",
      items: [
        { ar: "سَنَعْرِضُ هَذِهِ السَّنَةَ كُتُباً وَحَلْوَيَاتٍ عَرَبِيَّةً وَ...", en: "This year we will display books, Arabic sweets, and..." },
        { ar: "سَيَجِدُ الزُّوَّارُ مَلَابِسَ تَقْلِيدِيَّةً وَلَوْحَاتٍ فَنِّيَّةً...", en: "Visitors will find traditional clothes and art paintings..." },
        { ar: "سَنَبِيعُ أَلْعَاباً وَمَأْكُولَاتٍ مَنْزِلِيَّةً لِجَمْعِ التَّبَرُّعَاتِ...", en: "We will sell toys and homemade food to raise donations..." }
      ]
    }
  ];

  /* ==========================================================================
     SUMMER 2024 (Higher 4H & Foundation 4F)
     ========================================================================== */

  // 2024 Overlap: Selling your mobile phone (4H Q1a / 4F Q3a)
  const Y24_PHONE = [
    {
      bullet: "Bullet 1 · Description & Condition",
      items: [
        { ar: "فُرْصَةٌ رَائِعَةٌ! أَعْرِضُ لِلْبَيْعِ هَاتِفِي الذَّكِيَّ الْأَسْوَدَ...", en: "A wonderful opportunity! I am offering my black smartphone for sale..." },
        { ar: "الْهَاتِفُ فِي حَالَةٍ مُمْتَازَةٍ كَالْجَدِيدِ تَمَاماً دُونَ أَيِّ خَدْشٍ...", en: "The phone is in excellent condition just like new without any scratch..." },
        { ar: "يَتَمَيَّزُ الْهَاتِفُ بِشَاشَةٍ وَاضِحَةٍ وَكَامِيرَا رَائِعَةٍ وَبَطَّارِيَّةٍ قَوِيَّةٍ...", en: "The phone features a clear screen, a great camera, and a strong battery..." }
      ]
    },
    {
      bullet: "Bullet 2 · Price",
      items: [
        { ar: "أَبِيعُهُ بِسِعْرٍ مُنَاسِبٍ هُوَ مِائَتَا جُنَيْهٍ فَقَطْ...", en: "I am selling it at a reasonable price of only £200..." },
        { ar: "السِّعْرُ مَعْقُولٌ جِدّاً وَيَشْمَلُ الشَّاحِنَ الْأَصْلِيَّ وَالْعُلْبَةَ...", en: "The price is very reasonable and includes the original charger and box..." },
        { ar: "يُمْكِنُنَا التَّفَاوُضُ قَلِيلاً حَوْلَ السِّعْرِ لِلْمُشْتَرِي الْجَادِّ...", en: "We can negotiate a little on the price for a serious buyer..." }
      ]
    },
    {
      bullet: "Bullet 3 · Where You Bought It",
      items: [
        { ar: "اِشْتَرَيْتُهُ فِي الصَّيْفِ الْمَاضِي مِنْ مَتْجَرٍ مَشْهُورٍ...", en: "I bought it last summer from a famous shop..." },
        { ar: "حَصَلْتُ عَلَيْهِ الْعَامَ الْمَاضِيَ مِنَ الْمَتْجَرِ الرَّسْمِيِّ بِوَسَطِ الْمَدِينَةِ...", en: "I got it last year from the official store in the city centre..." },
        { ar: "لَا يَزَالُ الضَّمَانُ سَارِياً وَأَبِيعُهُ الْآنَ لِأَنَّنِي...", en: "The warranty is still valid and I am selling it now because I..." }
      ]
    },
    {
      bullet: "Bullet 4 · Delivery / Sending",
      items: [
        { ar: "إِذَا أَرَدْتَ شِرَاءَهُ، فَسَأُرْسِلُهُ إِلَيْكَ عَبْرَ الْبَرِيدِ السَّرِيعِ...", en: "If you want to buy it, I will send it to you via express post..." },
        { ar: "سَأَضَعُهُ فِي عُلْبَتِهِ الْأَصْلِيَّةِ وَسَيَصِلُكَ خِلَالَ يَوْمَيْنِ...", en: "I will put it in its original box and it will reach you within two days..." },
        { ar: "أَوْ يُمْكِنُنَا أَنْ نَتَقَابَلَ فِي وَسَطِ الْمَدِينَةِ لِلتَّسْلِيمِ...", en: "Or we can meet in the city centre for handover..." }
      ]
    }
  ];

  // 2024 Overlap: Invitation to a party in Qatar (4H Q1b / 4F Q3b)
  const Y24_QATAR = [
    {
      bullet: "Bullet 1 · Congratulations",
      items: [
        { ar: "أَلْفُ مَبْرُوكٍ يَا صَدِيقِي الْعَزِيزَ عِصَامُ عَلَى تَخَرُّجِكَ...", en: "A thousand congratulations my dear friend Issam on your graduation..." },
        { ar: "أُهَنِّئُكَ مِنْ كُلِّ قَلْبِي بِنَجَاحِكَ الرَّائِعِ وَتَفَوُّقِكَ...", en: "I congratulate you from all my heart on your wonderful success and excellence..." },
        { ar: "أَنَا سَعِيدٌ وَفَخُورٌ جِدّاً بِكَ، فَأَنْتَ تَسْتَحِقُّ كُلَّ خَيْرٍ...", en: "I am very happy and proud of you; you deserve all the best..." }
      ]
    },
    {
      bullet: "Bullet 2 · Reason for Apology",
      items: [
        { ar: "لِلْأَسَفِ الشَّدِيدِ، أَعْتَذِرُ عَنْ عَدَمِ حُضُورِ حَفْلِكَ لِأَنَّ...", en: "Very unfortunately, I apologise for not attending your party because..." },
        { ar: "لَا أَسْتَطِيعُ السَّفَرَ إِلَى قَطَرَ هَذَا الشَّهْرَ بِسَبَبِ...", en: "I cannot travel to Qatar this month because of..." },
        { ar: "كُنْتُ أَتَمَنَّى الْحُضُورَ، وَلَكِنَّ لَدَيَّ امْتِحَانَاتٍ مُهِمَّةً...", en: "I wished to attend, but I have important exams..." }
      ]
    },
    {
      bullet: "Bullet 3 · Last Year's Celebration",
      items: [
        { ar: "عِنْدَمَا نَجَحْتُ الْعَامَ الْمَاضِيَ، احْتَفَلْتُ مَعَ عَائِلَتِي فِي...", en: "When I succeeded last year, I celebrated with my family at..." },
        { ar: "فِي السَّنَةِ الْمَاضِيَةِ، أَقَمْنَا حَفْلَةً جَمِيلَةً وَتَنَاوَلْنَا...", en: "Last year, we held a lovely party and ate..." },
        { ar: "اِجْتَمَعَ أَصْدِقَائِي فِي بَيْتِنَا وَقَدَّمُوا لِي هَدَايَا رَائِعَةً...", en: "My friends gathered at our house and gave me wonderful gifts..." }
      ]
    },
    {
      bullet: "Bullet 4 · Future Meeting",
      items: [
        { ar: "سَأُسَافِرُ إِلَى قَطَرَ فِي الصَّيْفِ الْقَادِمِ حَتَّى نَحْتَفِلَ...", en: "I will travel to Qatar next summer so that we can celebrate..." },
        { ar: "بَعْدَ الِامْتِحَانَاتِ، سَنَتَقَابَلُ وَنَقْضِي وَقْتاً لَا يُنْسَى...", en: "After the exams, we will meet and spend an unforgettable time..." },
        { ar: "سَأُحْضِرُ لَكَ هَدِيَّةً خَاصَّةً عِنْدَمَا أَزُورُكَ قَرِيباً...", en: "I will bring you a special gift when I visit you soon..." }
      ]
    }
  ];

  S["edexcel-1aa0-4h-jun24:q1a"] = Y24_PHONE;
  S["edexcel-1aa0-4f-jun24:q3a"] = Y24_PHONE;
  S["edexcel-1aa0-4h-jun24:q1b"] = Y24_QATAR;
  S["edexcel-1aa0-4f-jun24:q3b"] = Y24_QATAR;

  // 2024 4H Q2a: Participating in sport
  S["edexcel-1aa0-4h-jun24:q2a"] = [
    {
      bullet: "Bullet 1 · Why Join This Club",
      items: [
        { ar: "أَتَقَدَّمُ بِطَلَبِ الِانْضِمَامِ إِلَى نَادِي السِّبَاحَةِ لِأَنَّهُ...", en: "I apply to join the swimming club because it..." },
        { ar: "أَرْغَبُ فِي الِاشْتِرَاكِ فِي نَادِيكُمْ بِسَبَبِ مُدَرِّبِيهِ الْمُحْتَرِفِينَ...", en: "I wish to join your club because of its professional coaches..." },
        { ar: "تُعَدُّ مَرَافِقُ النَّادِي الْحَدِيثَةُ مِثَالِيَّةً لِتَطْوِيرِ مُسْتَوَايَ...", en: "The club's modern facilities are ideal for developing my level..." }
      ]
    },
    {
      bullet: "Bullet 2 · Importance of Swimming",
      items: [
        { ar: "السِّبَاحَةُ لَا تُقَوِّي عَضَلَاتِ الْجِسْمِ فَحَسْبُ، بَلْ...", en: "Swimming not only strengthens body muscles, but..." },
        { ar: "فِي اعْتِقَادِي، تُعَدُّ السِّبَاحَةُ مَهَارَةً حَيَاتِيَّةً ضَرُورِيَّةً لِأَنَّهَا...", en: "In my belief, swimming is an essential life skill because it..." },
        { ar: "تُسَاعِدُ السِّبَاحَةُ عَلَى تَخْفِيفِ التَّوَتُّرِ وَتَحْسِينِ اللِّيَاقَةِ...", en: "Swimming helps relieve stress and improve fitness..." }
      ]
    },
    {
      bullet: "Bullet 3 · Past Competitions",
      items: [
        { ar: "فِي الْعَامِ الْمَاضِي، شَارَكْتُ فِي بُطُولَةِ الْمَدِينَةِ حَيْثُ...", en: "Last year, I took part in the city championship where..." },
        { ar: "فُزْتُ بِالْمِيدَالِيَّةِ الْفِضِّيَّةِ فِي سِبَاقِ الْمَدْرَسَةِ السَّنَوِيِّ...", en: "I won the silver medal in the annual school race..." },
        { ar: "مَنَحَتْنِي الْمُسَابَقَاتُ السَّابِقَةُ ثِقَةً كَبِيرَةً بِالنَّفْسِ...", en: "Previous competitions gave me great self-confidence..." }
      ]
    },
    {
      bullet: "Bullet 4 · Future Sport + Why",
      items: [
        { ar: "فِي الْمُسْتَقْبَلِ، سَأَسْعَى لِمُمَارَسَةِ رِيَاضَةِ التَّجْدِيفِ لِأَنَّهَا...", en: "In the future, I will strive to practise rowing because it..." },
        { ar: "أُخَطِّطُ أَيْضاً لِلِانْضِمَامِ إِلَى فَرِيقِ كُرَةِ السَّلَّةِ لِأَنَّ...", en: "I also plan to join the basketball team because..." },
        { ar: "يَنْبَغِي عَلَى الشَّبَابِ تَجْرِبَةُ رِيَاضَاتٍ مُتَنَوِّعَةٍ حَتَّى...", en: "Young people should try diverse sports so that..." }
      ]
    }
  ];

  // 2024 4H Q2b: Volunteering in a care home
  S["edexcel-1aa0-4h-jun24:q2b"] = [
    {
      bullet: "Bullet 1 · Previous Experience",
      items: [
        { ar: "فِي الْعَامِ الْمَاضِي، تَطَوَّعْتُ فِي مَرْكَزٍ اجْتِمَاعِيٍّ حَيْثُ...", en: "Last year, I volunteered at a community centre where..." },
        { ar: "كُنْتُ أَقْرَأُ لِكِبَارِ السِّنِّ الصُّحُفَ وَأَتَحَدَّثُ مَعَهُمْ عَنْ...", en: "I used to read newspapers to the elderly and chat with them about..." },
        { ar: "سَبَقَ أَنْ سَاعَدْتُ جَدَّيَّ فِي الْبَيْتِ وَاكْتَسَبْتُ صَبْراً...", en: "Previously I helped my grandparents at home and gained patience..." }
      ]
    },
    {
      bullet: "Bullet 2 · Why Volunteer Here",
      items: [
        { ar: "أَرْغَبُ فِي التَّطَوُّعِ فِي دَارِ الرِّعَايَةِ لِأَنَّنِي أُؤْمِنُ...", en: "I wish to volunteer at the care home because I believe..." },
        { ar: "أُرِيدُ أَنْ أُدْخِلَ الْبَهْجَةَ عَلَى قُلُوبِ الْمُسِنِّينَ وَأُخَفِّفَ...", en: "I want to bring joy to the hearts of the elderly and ease..." },
        { ar: "عَلَى الرَّغْمِ مِنْ أَنَّ الْعَمَلَ يَتَطَلَّبُ صَبْراً، إِلَّا أَنَّهُ...", en: "Although the work requires patience, it..." }
      ]
    },
    {
      bullet: "Bullet 3 · Importance for Youth",
      items: [
        { ar: "لَا شَكَّ أَنَّ الْعَمَلَ التَّطَوُّعِيَّ يُعَزِّزُ رُوحَ الْمَسْؤُولِيَّةِ...", en: "There is no doubt that volunteering fosters a spirit of responsibility..." },
        { ar: "يَتَعَلَّمُ الشَّبَابُ مِنَ الْمُسِنِّينَ الْحِكْمَةَ وَخِبْرَةَ الْحَيَاةِ...", en: "Young people learn wisdom and life experience from the elderly..." },
        { ar: "تُسَاهِمُ هَذِهِ الْأَعْمَالُ فِي تَقْوِيَةِ التَّرَابُطِ بَيْنَ الْأَجْيَالِ...", en: "These efforts contribute to strengthening bonds between generations..." }
      ]
    },
    {
      bullet: "Bullet 4 · New Activities You Will Offer",
      items: [
        { ar: "سَأُعَلِّمُهُمْ كَيْفَ يَسْتَخْدِمُونَ الْهَوَاتِفَ الذَّكِيَّةَ حَتَّى...", en: "I will teach them how to use smartphones so that..." },
        { ar: "سَأُنَظِّمُ جَلَسَاتٍ لِلرَّسْمِ وَالشِّطْرَنْجِ وَالْأَلْعَابِ الْجَمَاعِيَّةِ...", en: "I will organise painting, chess, and group game sessions..." },
        { ar: "أَقْتَرِحُ إِقَامَةَ أُمْسِيَةٍ ثَقَافِيَّةٍ أُسْبُوعِيَّةٍ لِسَمَاعِ قِصَصِهِمْ...", en: "I suggest holding a weekly cultural evening to hear their stories..." }
      ]
    }
  ];

  // 2024 4F Q1: An exhibition in Jordan
  S["edexcel-1aa0-4f-jun24:q1"] = [
    {
      bullet: "Part 1 · Person & Stall",
      items: [
        { ar: "فِي هَذِهِ الصُّورَةِ أَرَى فَتَاةً تَبْتَسِمُ فِي مَعْرِضٍ...", en: "In this photo I see a smiling young woman at an exhibition..." },
        { ar: "تَقِفُ الْفَتَاةُ بِسَعَادَةٍ بَيْنَ مَلَابِسَ تَقْلِيدِيَّةٍ جَمِيلَةٍ...", en: "The girl stands happily among beautiful traditional clothes..." },
        { ar: "تُسَاعِدُ الشَّابَّةُ فِي بَيْعِ الْمَلَابِسِ فِي الْأُرْدُنِّ...", en: "The young woman is helping to sell clothes in Jordan..." }
      ]
    },
    {
      bullet: "Part 2 · Extra Details",
      items: [
        { ar: "وَهُنَاكَ عَلَمُ الْأُرْدُنِّ مُعَلَّقٌ عَلَى الْحَائِطِ خَلْفَهَا...", en: "And there is the Jordanian flag hanging on the wall behind her..." },
        { ar: "تُوجَدُ أَقْمِشَةٌ مُلَوَّنَةٌ وَمَلَابِسُ تَقْلِيدِيَّةٌ كَثِيرَةٌ...", en: "There are many colourful fabrics and traditional clothes..." },
        { ar: "الْمَكَانُ مُرَتَّبٌ وَجَمِيلٌ وَيَظْهَرُ التُّرَاثُ الْأُرْدُنِيُّ...", en: "The place is tidy and lovely and shows Jordanian heritage..." }
      ]
    },
    {
      bullet: "Part 3 · Opinion on the Work",
      items: [
        { ar: "فِي رَأْيِي، هَذَا الْعَمَلُ مُمْتِعٌ جِدّاً لِأَنَّنِي أُقَابِلُ...", en: "In my opinion, this work is very enjoyable because I meet..." },
        { ar: "أُحِبُّ الْمُسَاعَدَةَ فِي الْمَعْرِضِ لِأَنَّهَا مُفِيدَةٌ وَمُشَوِّقَةٌ...", en: "I like helping at the exhibition because it is useful and interesting..." },
        { ar: "أَعْتَقِدُ أَنَّ بَيْعَ الْمَلَابِسِ التَّقْلِيدِيَّةِ تَجْرِبَةٌ رَائِعَةٌ...", en: "I think selling traditional clothes is a wonderful experience..." }
      ]
    }
  ];

  // 2024 4F Q2a: A class visit to a factory in Cairo
  S["edexcel-1aa0-4f-jun24:q2a"] = [
    {
      bullet: "Bullet 1 · Arrival & Departure",
      items: [
        { ar: "أَوَدُّ أَنْ أَطْلُبَ إِذْنَكُمْ لِزِيَارَةِ مَصْنَعِكُمْ يَوْمَ...", en: "I would like to ask your permission to visit your factory on..." },
        { ar: "سَنَصِلُ فِي السَّاعَةِ التَّاسِعَةِ صَبَاحاً وَسَنُغَادِرُ السَّاعَةَ...", en: "We will arrive at 9:00 am and leave at..." },
        { ar: "سَتَسْتَمِرُّ زِيَارَتُنَا مِنْ الصَّبَاحِ حَتَّى الثَّانِيَةِ ظُهْراً...", en: "Our visit will last from the morning until 2:00 pm..." }
      ]
    },
    {
      bullet: "Bullet 2 · Students & Teachers",
      items: [
        { ar: "سَيُشَارِكُ فِي هَذِهِ الرِّحْلَةِ ثَلَاثُونَ طَالِباً وَمُعَلِّمَانِ...", en: "Thirty students and two teachers will take part in this trip..." },
        { ar: "سَيَحْضُرُ عِشْرُونَ تِلْمِيذاً مَعَ ثَلَاثَةِ مُعَلِّمِينَ...", en: "Twenty students will attend with three teachers..." },
        { ar: "نَحْنُ مَجْمُوعَةٌ مِنْ طُلَّابِ الصَّفِّ الْعَاشِرِ وَمُدَرِّسِينَا...", en: "We are a group of Year 10 students and our teachers..." }
      ]
    },
    {
      bullet: "Bullet 3 · Why This Factory",
      items: [
        { ar: "اِخْتَرْنَا مَصْنَعَكُمْ فِي الْقَاهِرَةِ لِأَنَّهُ حَدِيثٌ وَمَشْهُورٌ...", en: "We chose your factory in Cairo because it is modern and famous..." },
        { ar: "سَمِعْنَا أَنَّ مَصْنَعَكُمْ يَسْتَخْدِمُ أَحْدَثَ التِّقْنِيَّاتِ...", en: "We heard that your factory uses the latest technologies..." },
        { ar: "نُعْجَبُ كَثِيراً بِجَوْدَةِ مُنْتَجَاتِكُمْ فِي مِصْرَ...", en: "We greatly admire the quality of your products in Egypt..." }
      ]
    },
    {
      bullet: "Bullet 4 · How Students Will Benefit",
      items: [
        { ar: "سَيَتَعَلَّمُ التَّلَامِيذُ كَيْفَ تَعْمَلُ الْآلَاتُ الْحَدِيثَةُ...", en: "The students will learn how modern machines work..." },
        { ar: "سَيَسْتَفِيدُ الطُّلَّابُ كَثِيراً فِي دِرَاسَتِهِمْ لِلْعُلُومِ وَ...", en: "The students will benefit greatly in their studies of science and..." },
        { ar: "سَتُسَاعِدُهُمْ هَذِهِ الزِّيَارَةُ عَلَى فَهْمِ عَالَمِ الصِّنَاعَةِ...", en: "This visit will help them understand the world of industry..." }
      ]
    }
  ];

  // 2024 4F Q2b: Time off school for a football match
  S["edexcel-1aa0-4f-jun24:q2b"] = [
    {
      bullet: "Bullet 1 · Date & Venue",
      items: [
        { ar: "أَرْجُو الْمُوَافَقَةَ عَلَى حُضُورِي مُبَارَاةَ كُرَةِ الْقَدَمِ يَوْمَ...", en: "I kindly ask for approval to attend the football match on..." },
        { ar: "سَتُقَامُ الْمُبَارَاةُ يَوْمَ الْجُمُعَةِ الْقَادِمِ فِي الْمَلْعَبِ الْكَبِيرِ...", en: "The match will be held next Friday at the big stadium..." },
        { ar: "سَتُجْرَى الْمُبَارَاةُ بَيْنَ فَرِيقِ الْمَغْرِبِ وَتُونِسَ فِي...", en: "The match between Morocco and Tunisia will take place at..." }
      ]
    },
    {
      bullet: "Bullet 2 · Number of Days",
      items: [
        { ar: "أَرْجُو مَنْحِي إِجَازَةً لِمُدَّةِ يَوْمَيْنِ فَقَطْ...", en: "I kindly ask you to grant me leave for only two days..." },
        { ar: "سَأَغِيبُ عَنِ الْمَدْرَسَةِ يَوْمَ الْخَمِيسِ وَالْجُمُعَةِ...", en: "I will be absent from school on Thursday and Friday..." },
        { ar: "أَحْتَاجُ إِلَى يَوْمٍ وَاحِدٍ فَقَطْ وَسَأَعُودُ صَبَاحَ الْإِثْنَيْنِ...", en: "I need only one day and I will return on Monday morning..." }
      ]
    },
    {
      bullet: "Bullet 3 · Importance of the Match",
      items: [
        { ar: "هَذِهِ الْمُبَارَاةُ مُهِمَّةٌ جِدّاً لِي لِأَنَّنِي أُشَجِّعُ...", en: "This match is very important to me because I support..." },
        { ar: "إِنَّهَا فُرْصَةٌ نَادِرَةٌ لِمُشَاهَدَةِ فَرِيقِي الْمُفَضَّلِ مَعَ أَبِي...", en: "It is a rare opportunity to watch my favourite team with my father..." },
        { ar: "أُحِبُّ كُرَةَ الْقَدَمِ كَثِيراً وَهَذِهِ أَهَمُّ مُبَارَاةٍ فِي السَّنَةِ...", en: "I love football very much and this is the most important match of the year..." }
      ]
    },
    {
      bullet: "Bullet 4 · Catching Up on Lessons",
      items: [
        { ar: "سَأَسْأَلُ زُمَلَائِي عَنِ الدُّرُوسِ الَّتِي فَاتَتْنِي...", en: "I will ask my classmates about the lessons I missed..." },
        { ar: "سَأَكْتُبُ جَمِيعَ الْوَاجِبَاتِ الْمَنْزِلِيَّةِ فِي عُطْلَةِ نِهَايَةِ الْأُسْبُوعِ...", en: "I will write all the homework during the weekend..." },
        { ar: "أَعِدُكَ بِأَنَّنِي سَأَدْرُسُ بِجِدٍّ فِي الْبَيْتِ لِتَعْوِيضِ الدُّرُوسِ...", en: "I promise you I will study hard at home to make up the lessons..." }
      ]
    }
  ];

  /* ==========================================================================
     SUMMER 2023 (Higher 4H & Foundation 4F)
     ========================================================================== */

  // 2023 Overlap: Eid invitation (4H Q1a / 4F Q3a)
  const Y23_EID = [
    {
      bullet: "Bullet 1 · Social Celebrations",
      items: [
        { ar: "تَشْمَلُ أَهَمُّ احْتِفَالَاتِ الْعِيدِ صَلَاةَ الْعِيدِ وَزِيَارَةَ...", en: "The main Eid celebrations include Eid prayer and visiting..." },
        { ar: "فِي الْعِيدِ تَجْتَمِعُ الْعَائِلَاتُ لِتَبَادُلِ التَّهَانِي وَالْحَلْوَيَاتِ...", en: "At Eid families gather to exchange greetings and sweets..." },
        { ar: "نَزُورُ أَقَارِبَنَا وَجِيرَانَنَا وَنَتَنَاوَلُ أَطْبَاقاً تَقْلِيدِيَّةً...", en: "We visit our relatives and neighbours and eat traditional dishes..." }
      ]
    },
    {
      bullet: "Bullet 2 · Your Preparations So Far",
      items: [
        { ar: "حَتَّى الْآنَ، اشْتَرَيْتُ مَلَابِسَ جَدِيدَةً وَزَيَّنْتُ الْبَيْتَ...", en: "So far, I have bought new clothes and decorated the house..." },
        { ar: "لَقَدْ سَاعَدْتُ أُمِّي فِي تَحْضِيرِ كَعْكِ الْعِيدِ وَتَنْظِيفِ...", en: "I have helped my mother prepare Eid cakes and clean..." },
        { ar: "جَهَّزْتُ الْهَدَايَا لِإِخْوَتِي الصِّغَارِ قَبْلَ مَوْعِدِ الْعِيدِ...", en: "I prepared gifts for my younger siblings before Eid..." }
      ]
    },
    {
      bullet: "Bullet 3 · Children's Feelings",
      items: [
        { ar: "عَادَةً يَشْعُرُ الْأَطْفَالُ بِفَرْحَةٍ غَامِرَةٍ عِنْدَمَا يَحْصُلُونَ عَلَى...", en: "Usually children feel overwhelming joy when they receive..." },
        { ar: "يَفْرَحُ الصِّغَارُ كَثِيراً بِالْعِيدِيَّةِ وَالْهَدَايَا وَيَبْتَسِمُونَ...", en: "Little ones are very happy with Eid money and gifts and smile..." },
        { ar: "يَتَحَمَّسُ الْأَطْفَالُ لِشِرَاءِ الْأَلْعَابِ وَالْحَلْوَيَاتِ بِأَمْوَالِ الْعِيدِ...", en: "Children get excited to buy toys and sweets with their Eid money..." }
      ]
    },
    {
      bullet: "Bullet 4 · Celebrating with Ahmed",
      items: [
        { ar: "أَدْعُوكَ بِكُلِّ سُرُورٍ يَا أَحْمَدُ؛ سَنُصَلِّي صَلَاةَ الْعِيدِ مَعاً...", en: "I gladly invite you Ahmed; we will pray Eid prayer together..." },
        { ar: "ثُمَّ سَنَتَنَاوَلُ وَلِيمَةً شَهِيَّةً فِي بَيْتِنَا وَنَزُورُ...", en: "Then we will eat a delicious feast at our house and visit..." },
        { ar: "وَفِي الْمَسَاءِ سَنَخْرُجُ مَعَ أَصْدِقَائِنَا إِلَى الْمُتَنَزَّهِ...", en: "And in the evening we will go out with our friends to the park..." }
      ]
    }
  ];

  // 2023 Overlap: Balanced diet (4H Q1b / 4F Q3b)
  const Y23_DIET = [
    {
      bullet: "Bullet 1 · Benefits of Healthy Eating",
      items: [
        { ar: "الْأَكْلُ الصِّحِّيُّ يَمْنَحُ الْجِسْمَ طَاقَةً كَبِيرَةً وَيُقَوِّي...", en: "Healthy eating gives the body great energy and strengthens..." },
        { ar: "يُسَاعِدُ الْغِذَاءُ الْمُتَوَازِنُ عَلَى تَحْسِينِ التَّرْكِيزِ وَالْمِزَاجِ...", en: "A balanced diet helps improve focus and mood..." },
        { ar: "يُمْكِنُنَا الْحِفَاظُ عَلَى صِحَّتِنَا بِسُهُولَةٍ دُونَ نِظَامٍ صَعْبٍ...", en: "We can look after our health easily without a difficult diet..." }
      ]
    },
    {
      bullet: "Bullet 2 · Personal Experience",
      items: [
        { ar: "مِنْ تَجْرِبَتِي الشَّخْصِيَّةِ، قَلَّلْتُ الْعَامَ الْمَاضِيَ مِنَ السُّكَّرِ...", en: "From my personal experience, last year I cut down on sugar..." },
        { ar: "بَدَأْتُ آكُلُ فَوَاكِهَ وَخَضْرَاوَاتٍ طَازَجَةً كُلَّ يَوْمٍ فَشَعَرْتُ...", en: "I started eating fresh fruits and vegetables every day so I felt..." },
        { ar: "تَوَقَّفْتُ عَنِ الْوَجَبَاتِ السَّرِيعَةِ وَلَاحَظْتُ فَرْقاً كَبِيراً...", en: "I stopped eating fast food and noticed a big difference..." }
      ]
    },
    {
      bullet: "Bullet 3 · Fewer Future Doctor Visits",
      items: [
        { ar: "فِي الْمُسْتَقْبَلِ، سَيَحْمِينِي هَذَا الْغِذَاءُ مِنَ الْأَمْرَاضِ...", en: "In the future, this diet will protect me from illnesses..." },
        { ar: "وَلِذَلِكَ لَنْ أَحْتَاجَ إِلَى زِيَارَةِ الطَّبِيبِ كَثِيراً...", en: "Therefore I will not need to visit the doctor often..." },
        { ar: "سَيَبْقَى جِسْمِي قَوِيّاً وَنَشِيطاً طَوَالَ حَيَاتِي...", en: "My body will stay strong and active throughout my life..." }
      ]
    },
    {
      bullet: "Bullet 4 · Avoiding Red Meat",
      items: [
        { ar: "أَحْتَرِمُ مَنْ يَبْتَعِدُ عَنِ اللُّحُومِ الْحَمْرَاءِ لِأَنَّ الْإِكْثَارَ...", en: "I respect those who avoid red meat because eating too much..." },
        { ar: "فِي رَأْيِي، الِاعْتِدَالُ هُوَ الْأَفْضَلُ، فَيُمْكِنُ تَنَاوُلُهَا...", en: "In my opinion, moderation is best, so it can be eaten..." },
        { ar: "أَعْتَقِدُ أَنَّ تَنَاوُلَ السَّمَكِ وَالْخَضْرَاوَاتِ بَدِيلٌ صِحِّيٌّ...", en: "I believe eating fish and vegetables is a healthy alternative..." }
      ]
    }
  ];

  S["edexcel-1aa0-4h-jun23:q1a"] = Y23_EID;
  S["edexcel-1aa0-4f-jun23:q3a"] = Y23_EID;
  S["edexcel-1aa0-4h-jun23:q1b"] = Y23_DIET;
  S["edexcel-1aa0-4f-jun23:q3b"] = Y23_DIET;

  // 2023 4H Q2a: Tennis club
  S["edexcel-1aa0-4h-jun23:q2a"] = [
    {
      bullet: "Bullet 1 · Previous Tennis Experience",
      items: [
        { ar: "أُمَارِسُ كُرَةَ التِّنِسِ بِانْتِظَامٍ مُنْذُ سِتِّ سَنَوَاتٍ...", en: "I have been playing tennis regularly for six years..." },
        { ar: "شَارَكْتُ فِي عِدَّةِ مُسَابَقَاتٍ وَفُزْتُ بِبُطُولَتَيْنِ مَحَلِّيَّتَيْنِ...", en: "I participated in several competitions and won two local championships..." },
        { ar: "سَاعَدْتُ مُدَرِّبِي سَابِقاً فِي تَدْرِيبِ اللَّاعِبِينَ الصِّغَارِ...", en: "Previously I helped my coach train junior players..." }
      ]
    },
    {
      bullet: "Bullet 2 · How You Heard About the Club",
      items: [
        { ar: "سَمِعْتُ عَنْ نَادِيكُمُ الْعَرِيقِ مِنْ خِلَالِ مَقَالٍ رِيَاضِيٍّ...", en: "I heard about your prestigious club through a sports article..." },
        { ar: "أَشَادَ مُدَرِّبِي السَّابِقُ بِمَلَاعِبِ النَّادِي الْحَدِيثَةِ فِي الرِّيَاضِ...", en: "My former coach praised the club's modern courts in Riyadh..." },
        { ar: "قَرَأْتُ تَقْيِيمَاتٍ مُمْتَازَةً عَنْ نَادِيكُمْ عَلَى الْإِنْتَرْنِت...", en: "I read excellent reviews about your club on the internet..." }
      ]
    },
    {
      bullet: "Bullet 3 · Why You Want to Join",
      items: [
        { ar: "أَرْغَبُ فِي الِانْضِمَامِ لَدَيْكُمْ لِأَنَّ بِيئَةَ النَّادِي الِاحْتِرَافِيَّةَ...", en: "I wish to join you because the club's professional environment..." },
        { ar: "سَيُسَاعِدُنِي مُدَرِّبُو النَّادِي عَلَى تَطْوِيرِ أَدَائِي وَ...", en: "The club's coaches will help me develop my performance and..." },
        { ar: "لَا أَسْعَى لِتَحْسِينِ لِيَاقَتِي فَحَسْبُ، بَلْ لِخِدْمَةِ النَّادِي...", en: "I seek not only to improve my fitness, but also to serve the club..." }
      ]
    },
    {
      bullet: "Bullet 4 · What New Things You Will Bring",
      items: [
        { ar: "سَوْفَ أُنَظِّمُ مُبَارَيَاتٍ وُدِّيَّةً لِلشَّبَابِ فِي عُطْلَةِ الْأُسْبُوعِ...", en: "I will organise friendly matches for youth on the weekend..." },
        { ar: "سَأُسَاهِمُ فِي تَدْرِيبِ الْمُبْتَدِئِينَ حَتَّى نَجْذِبَ مَوَاهِبَ...", en: "I will help train beginners so that we attract new talent..." },
        { ar: "سَأُرَوِّجُ لِلنَّادِي عَبْرَ وَسَائِلِ التَّوَاصُلِ لِرَفْعِ مَكَانَتِهِ...", en: "I will promote the club on social media to elevate its standing..." }
      ]
    }
  ];

  // 2023 4H Q2b: A New Library
  S["edexcel-1aa0-4h-jun23:q2b"] = [
    {
      bullet: "Bullet 1 · Old Library Hall Size",
      items: [
        { ar: "فِي السَّابِقِ، كَانَتْ قَاعَةُ الْمَكْتَبَةِ الْقَدِيمَةِ ضَيِّقَةً جِدّاً...", en: "Previously, the old library hall was very narrow..." },
        { ar: "لَمْ تَكُنِ الْقَاعَةُ تَتَّسِعُ إِلَّا لِعَدَدٍ قَلِيلٍ مِنَ الطُّلَّابِ...", en: "The hall could only fit a small number of students..." },
        { ar: "أَدَّى الِازْدِحَامُ فِي الْمَكْتَبَةِ الْقَدِيمَةِ إِلَى صُعُوبَةِ التَّرْكِيزِ...", en: "Crowding in the old library led to difficulty concentrating..." }
      ]
    },
    {
      bullet: "Bullet 2 · Window Sizes for New Building",
      items: [
        { ar: "أَرَى أَنَّهُ مِنَ الضَّرُورِيِّ أَنْ تَكُونَ النَّوَافِذُ كَبِيرَةً...", en: "I believe it is essential that the windows be large..." },
        { ar: "تُسَاعِدُ النَّوَافِذُ الْوَاسِعَةُ عَلَى إِدْخَالِ الضَّوْءِ الطَّبِيعِيِّ...", en: "Wide windows help let in natural light..." },
        { ar: "كَمَا تُسَاهِمُ الْإِضَاءَةُ الطَّبِيعِيَّةُ فِي تَوْفِيرِ الطَّاقَةِ الْكَهْرَبَائِيَّةِ...", en: "Natural lighting also helps save electrical energy..." }
      ]
    },
    {
      bullet: "Bullet 3 · Essential Electronic Equipment",
      items: [
        { ar: "تَحْتَاجُ الْمَكْتَبَةُ الْجَدِيدَةُ إِلَى حَوَاسِيبَ حَدِيثَةٍ وَإِنْتَرْنِت سَرِيعٍ...", en: "The new library needs modern computers and fast internet..." },
        { ar: "أَقْتَرِحُ تَوْفِيرَ طَابِعَاتٍ وَأَجْهِزَةٍ لَوْحِيَّةٍ لِتَمْكِينِ الطُّلَّابِ...", en: "I suggest providing printers and tablets to enable students..." },
        { ar: "تُسَهِّلُ هَذِهِ الْمُعَدَّاتُ الْبَحْثَ الْعِلْمِيَّ وَإِنْجَازَ الْوَاجِبَاتِ...", en: "This equipment makes academic research and homework easier..." }
      ]
    },
    {
      bullet: "Bullet 4 · Required Furniture",
      items: [
        { ar: "سَيَكُونُ الْأَثَاثُ الْمَطْلُوبُ عَصْرِيّاً وَمُرِيحاً لِلطُّلَّابِ...", en: "The required furniture will be modern and comfortable for students..." },
        { ar: "سَيَضُمُّ طَاوِلَاتٍ وَاسِعَةً وَكَرَاسِيَ صِحِّيَّةً وَرُفُوفاً مُنَظَّمَةً...", en: "It will include wide tables, ergonomic chairs, and organised shelves..." },
        { ar: "وَسَنُخَصِّصُ زَوَايَا هَادِئَةً لِلْقِرَاءَةِ حَتَّى تَكُونَ جَاذِبَةً...", en: "And we will dedicate quiet reading corners so that it is inviting..." }
      ]
    }
  ];

  // 2023 4F Q1: Arabic lessons
  S["edexcel-1aa0-4f-jun23:q1"] = [
    {
      bullet: "Part 1 · Teacher & Classroom",
      items: [
        { ar: "فِي هَذِهِ الصُّورَةِ أَرَى مُعَلِّمَةً تَقِفُ وَتَبْتَسِمُ فِي الْفَصْلِ...", en: "In this photo I see a female teacher standing and smiling in class..." },
        { ar: "تَشْرَحُ الْمُعَلِّمَةُ دَرْسَ اللُّغَةِ الْعَرَبِيَّةِ بِحَمَاسٍ...", en: "The teacher is explaining the Arabic lesson enthusiastically..." },
        { ar: "الْفَصْلُ الدِّرَاسِيُّ نَظِيفٌ وَمُنَظَّمٌ وَالْأَجْوَاءُ إِيجَابِيَّةٌ...", en: "The classroom is clean and tidy and the atmosphere is positive..." }
      ]
    },
    {
      bullet: "Part 2 · Students & Table",
      items: [
        { ar: "يَجْلِسُ الطُّلَّابُ حَوْلَ طَاوِلَةٍ وَيَسْتَمِعُونَ بِاهْتِمَامٍ...", en: "The students sit around a table and listen attentively..." },
        { ar: "أَمَامَ الطُّلَّابِ كُتُبٌ وَأَوْرَاقٌ وَأَكْوَابٌ عَلَى الطَّاوِلَةِ...", en: "In front of the students are books, papers, and cups on the table..." },
        { ar: "يَتَعَلَّمُ الزُّمَلَاءُ مَعاً وَيَتَعَاوَنُونَ فِي الدَّرْسِ...", en: "The classmates are learning together and cooperating in the lesson..." }
      ]
    },
    {
      bullet: "Part 3 · Importance of Learning Arabic",
      items: [
        { ar: "فِي رَأْيِي، تَعَلُّمُ اللُّغَةِ الْعَرَبِيَّةِ مُهِمٌّ جِدّاً لِأَنَّهَا...", en: "In my opinion, learning Arabic is very important because it is..." },
        { ar: "اللُّغَةُ الْعَرَبِيَّةُ لُغَةٌ جَمِيلَةٌ وَمُفِيدَةٌ لِلْمُسْتَقْبَلِ وَالسَّفَرِ...", en: "Arabic is a beautiful language and useful for the future and travel..." },
        { ar: "أُحِبُّ دِرَاسَةَ الْعَرَبِيَّةِ لِأَنَّهَا تَفْتَحُ لَنَا أَبْوَابَ الثَّقَافَةِ...", en: "I love studying Arabic because it opens doors to culture for us..." }
      ]
    }
  ];

  // 2023 4F Q2a: The Beirut Music Festival
  S["edexcel-1aa0-4f-jun23:q2a"] = [
    {
      bullet: "Bullet 1 · How You Heard About It",
      items: [
        { ar: "سَمِعْتُ عَنْ مِهْرَجَانِ الشَّرْقِ لِلْمُوسِيقَى عَبْرَ الْإِنْتَرْنِت...", en: "I heard about the Al-Sharq Music Festival via the internet..." },
        { ar: "قَرَأْتُ إِعْلَاناً عَنِ الْمِهْرَجَانِ فِي الصَّحِيفَةِ الْأُسْبُوعَ الْمَاضِيَ...", en: "I read an advert about the festival in the newspaper last week..." },
        { ar: "أَخْبَرَنِي صَدِيقِي عَنْ هَذَا الْمِهْرَجَانِ الْمَشْهُورِ فِي بَيْرُوتَ...", en: "My friend told me about this famous festival in Beirut..." }
      ]
    },
    {
      bullet: "Bullet 2 · Who Will Accompany You",
      items: [
        { ar: "سَيُرَافِقُنِي وَالِدِي وَوَالِدَتِي فِي هَذِهِ الرِّحْلَةِ إِلَى بَيْرُوتَ...", en: "My father and mother will accompany me on this trip to Beirut..." },
        { ar: "سَأُسَافِرُ مَعَ وَالِدَيَّ لِحُضُورِ الْحَفَلَاتِ مَعاً...", en: "I will travel with my parents to attend the concerts together..." },
        { ar: "وَالِدَايَ مُتَحَمِّسَانِ جِدّاً لِمُرَافَقَتِي إِلَى لُبْنَانَ...", en: "My parents are very excited to accompany me to Lebanon..." }
      ]
    },
    {
      bullet: "Bullet 3 · Arrival & Accommodation",
      items: [
        { ar: "سَنَصِلُ يَوْمَ الْجُمُعَةِ الْقَادِمِ صَبَاحاً وَسَنُقِيمُ فِي...", en: "We will arrive next Friday morning and we will stay at..." },
        { ar: "حَجَزْنَا غُرَفاً فِي فُنْدُقٍ جَمِيلٍ بِقُرْبِ الْبَحْرِ...", en: "We booked rooms in a lovely hotel near the sea..." },
        { ar: "مَوْعِدُ وُصُولِنَا هُوَ السَّاعَةُ الْعَاشِرَةُ وَإِقَامَتُنَا فِي فُنْدُقِ...", en: "Our arrival time is 10:00 and our stay is at the hotel of..." }
      ]
    },
    {
      bullet: "Bullet 4 · Why You Want to Attend",
      items: [
        { ar: "أَرْغَبُ كَثِيراً فِي حُضُورِ الْمِهْرَجَانِ لِأَنَّنِي أُحِبُّ...", en: "I very much wish to attend the festival because I love..." },
        { ar: "أَتَمَنَّى الِاسْتِمْتَاعَ بِالْمُوسِيقَى الْعَرَبِيَّةِ التَّقْلِيدِيَّةِ وَ...", en: "I hope to enjoy traditional Arabic music and..." },
        { ar: "إِنَّهَا فُرْصَةٌ رَائِعَةٌ لِلتَّعَرُّفِ عَلَى الثَّقَافَةِ اللُّبْنَانِيَّةِ...", en: "It is a wonderful opportunity to experience Lebanese culture..." }
      ]
    }
  ];

  // 2023 4F Q2b: Painting Exhibition in the Town Hall
  S["edexcel-1aa0-4f-jun23:q2b"] = [
    {
      bullet: "Bullet 1 · Start Date & Time",
      items: [
        { ar: "أَوَدُّ أَنْ أَسْتَفْسِرَ عَنْ مَوْعِدِ بَدْءِ مَعْرِضِ الْفُنُونِ...", en: "I would like to enquire about the start date of the art exhibition..." },
        { ar: "مِنْ فَضْلِكَ، مَتَى سَيَبْدَأُ الْمَعْرِضُ فِي قَاعَةِ الْمَدِينَةِ؟", en: "Please, when will the exhibition start at the Town Hall?" },
        { ar: "هَلْ يُمْكِنُ إِخْبَارِي بِتَارِيخِ وَسَاعَةِ افْتِتَاحِ الْمَعْرِضِ؟", en: "Could you tell me the date and opening hour of the exhibition?" }
      ]
    },
    {
      bullet: "Bullet 2 · Participating Yourself",
      items: [
        { ar: "هَلْ يُمْكِنُنِي الْمُشَارَكَةُ فِي الْمَعْرِضِ بِإِحْدَى لَوْحَاتِي؟", en: "Can I participate in the exhibition with one of my paintings?" },
        { ar: "أَنَا أُحِبُّ الرَّسْمَ كَثِيراً، فَهَلْ يُسْمَحُ لِلطُّلَّابِ بِالْمُشَارَكَةِ؟", en: "I love painting very much, so are students allowed to take part?" },
        { ar: "كَيْفَ يُمْكِنُنِي التَّسْجِيلُ لِعَرْضِ لَوْحَتِي فِي الْمَعْرِضِ؟", en: "How can I register to display my painting at the exhibition?" }
      ]
    },
    {
      bullet: "Bullet 3 · Participating Artists",
      items: [
        { ar: "مَنِ الْفَنَّانُونَ الَّذِينَ سَيُشَارِكُونَ فِي الْمَعْرِضِ هَذَا الشَّهْرَ؟", en: "Who are the artists who will participate in the exhibition this month?" },
        { ar: "كَمَا أَرْغَبُ فِي مَعْرِفَةِ أَسْمَاءِ الْفَنَّانِينَ الْمُشَارِكِينَ...", en: "I would also like to know the names of the participating artists..." },
        { ar: "هَلْ سَيَحْضُرُ فَنَّانُونَ مَشْهُورُونَ مِنَ الْمَدِينَةِ؟", en: "Will famous artists from the city attend?" }
      ]
    },
    {
      bullet: "Bullet 4 · Sharing Photos on Facebook",
      items: [
        { ar: "أَخِيراً، هَلْ أَسْتَطِيعُ نَشْرَ صُوَرِ الْمَعْرِضِ عَلَى الْفِيسْبُوك؟", en: "Finally, can I post photos of the exhibition on Facebook?" },
        { ar: "هَلْ يُسْمَحُ بِالْتِقَاطِ الصُّوَرِ وَمُشَارَكَتِهَا عَلَى صَفْحَتِي؟", en: "Is taking photos and sharing them on my page allowed?" },
        { ar: "أَوَدُّ مُشَارَكَةَ الصُّوَرِ مَعَ أَصْدِقَائِي لِتَشْجِيعِهِمْ عَلَى الزِّيَارَةِ...", en: "I would like to share the photos with my friends to encourage them to visit..." }
      ]
    }
  ];

  /* ==========================================================================
     SUMMER 2022 (Higher 4H & Foundation 4F)
     ========================================================================== */

  // 2022 Overlap: A book club (4H Q1a / 4F Q3a)
  const Y22_BOOK_CLUB = [
    {
      bullet: "Bullet 1 · Story You're Reading Now",
      items: [
        { ar: "أَقْرَأُ حَالِيّاً قِصَّةً عَرَبِيَّةً شَيِّقَةً بِعُنْوَانِ...", en: "I am currently reading an exciting Arabic story titled..." },
        { ar: "فِكْرَةُ نَادِي الْكِتَابِ رَائِعَةٌ! أَنَا أَقْرَأُ الْآنَ رِوَايَةً عَنْ...", en: "The book club idea is wonderful! Right now I am reading a novel about..." },
        { ar: "بَدَأْتُ هَذَا الْأُسْبُوعَ قِرَاءَةَ قِصَّةِ \"مُغَامَرَاتِ السِّنْدِبَادِ\"...", en: "This week I started reading 'The Adventures of Sindbad'..." }
      ]
    },
    {
      bullet: "Bullet 2 · Why You Chose It",
      items: [
        { ar: "اِخْتَرْتُ هَذِهِ الْقِصَّةَ لِأَنَّ مُعَلِّمِي نَصَحَنِي بِهَا...", en: "I chose this story because my teacher recommended it to me..." },
        { ar: "جَذَبَ عُنْوَانُهَا انْتِبَاهِي وَقَرَأْتُ عَنْهَا تَعْلِيقَاتٍ مُمْتَازَةً...", en: "Its title caught my attention and I read excellent reviews about it..." },
        { ar: "اِخْتَرْتُهَا لِأَنَّنِي أُحِبُّ قِصَصَ الْمُغَامَرَاتِ وَلُغَتُهَا سَهْلَةٌ...", en: "I chose it because I love adventure stories and its language is clear..." }
      ]
    },
    {
      bullet: "Bullet 3 · Why Youssef Should Read It",
      items: [
        { ar: "أَعْتَقِدُ أَنَّكَ يَجِبُ أَنْ تَقْرَأَ نَفْسَ الْقِصَّةِ لِأَنَّكَ...", en: "I think you should read the same story because you..." },
        { ar: "أَنَا مُتَأَكِّدٌ أَنَّكَ سَتَسْتَمْتِعُ بِأَحْدَاثِهَا الْمُثِيرَةِ وَ...", en: "I am sure you will enjoy its thrilling events and..." },
        { ar: "تُقَدِّمُ الْقِصَّةُ دُرُوساً رَائِعَةً عَنِ الشَّجَاعَةِ وَالصَّدَاقَةِ...", en: "The story offers wonderful lessons about courage and friendship..." }
      ]
    },
    {
      bullet: "Bullet 4 · Future Story Genres",
      items: [
        { ar: "بَعْدَ ذَلِكَ، سَأُخَطِّطُ لِقِرَاءَةِ الْقِصَصِ الْبُولِيسِيَّةِ وَ...", en: "After that, I will plan to read detective stories and..." },
        { ar: "فِي الشَّهْرِ الْقَادِمِ، سَأَقْرَأُ رِوَايَاتِ الْخَيَالِ الْعِلْمِيِّ...", en: "Next month, I will read science-fiction novels..." },
        { ar: "أَرْغَبُ أَيْضاً فِي قِرَاءَةِ الْقِصَصِ التَّارِيخِيَّةِ لِنُنَاقِشَهَا...", en: "I also want to read historical stories so we can discuss them..." }
      ]
    }
  ];

  // 2022 Overlap: The pets (4H Q1b / 4F Q3b)
  const Y22_PETS = [
    {
      bullet: "Bullet 1 · Your First Pet",
      items: [
        { ar: "لَقَدْ كَانَ حَيَوَانِي الْأَوَّلُ قِطَّةً بَيْضَاءَ صَغِيرَةً...", en: "My first pet was a small white cat..." },
        { ar: "أَنْصَحُكِ يَا أَمِيرَةُ بِشِرَاءِ قِطَّةٍ؛ كَانَتْ قِطَّتِي هَادِئَةً وَ...", en: "I advise you (f.), Amira, to buy a cat; my cat was calm and..." },
        { ar: "كَانَتْ ذَاتَ عَيْنَيْنِ زَرْقَاوَيْنِ وَتُحِبُّ اللَّعِبَ فِي الْبَيْتِ...", en: "She had blue eyes and loved playing in the house..." }
      ]
    },
    {
      bullet: "Bullet 2 · Where You Found Pets",
      items: [
        { ar: "وَجَدْتُهَا فِي مَتْجَرٍ مَوْثُوقٍ لِلْحَيَوَانَاتِ الْمَنْزِلِيَّةِ...", en: "I found her in a reliable pet shop..." },
        { ar: "تُوجَدُ حَيَوَانَاتٌ أَلِيفَةٌ جَمِيلَةٌ فِي السُّوقِ الْمَحَلِّيِّ وَ...", en: "There are lovely pets at the local market and..." },
        { ar: "يُمْكِنُكِ أَيْضاً تَبَنِّي حَيَوَانٍ مِنْ مَلْجَأِ الْحَيَوَانَاتِ...", en: "You (f.) can also adopt an animal from the animal shelter..." }
      ]
    },
    {
      bullet: "Bullet 3 · Difficulties of Getting a Pet",
      items: [
        { ar: "وَلَكِنْ مِنْ صُعُوبَاتِ الْحُصُولِ عَلَى حَيَوَانٍ أَلِيفٍ أَنَّهُ...", en: "However, one of the difficulties of getting a pet is that it..." },
        { ar: "يَحْتَاجُ الْحَيَوَانُ إِلَى وَقْتٍ يَوْمِيٍّ لِلتَّغْذِيَةِ وَالتَّنْظِيفِ...", en: "A pet needs daily time for feeding and cleaning..." },
        { ar: "كَمَا أَنَّ تَكَالِيفَ الطَّعَامِ وَالطَّبِيبِ الْبَيْطَرِيِّ مُرْتَفِعَةٌ...", en: "Also, the costs of food and the vet are high..." }
      ]
    },
    {
      bullet: "Bullet 4 · Why You Must Care for It",
      items: [
        { ar: "يَجِبُ أَنْ نَعْتَنِيَ بِالْحَيَوَانِ لِأَنَّهُ كَائِنٌ حَيٌّ يَحْتَاجُ...", en: "We must care for the animal because it is a living creature that needs..." },
        { ar: "إِذَا اعْتَنَيْتِ بِهَا جَيِّداً، فَسَتَسْتَمْتِعِينَ مَعَهَا كَثِيراً...", en: "If you (f.) care for her well, you will enjoy being with her very much..." },
        { ar: "سَتَجِدِينَ فِيهَا صَدِيقاً وَفِيّاً يُدْخِلُ السَّعَادَةَ عَلَى بَيْتِكِ...", en: "You (f.) will find in her a loyal friend who brings joy to your home..." }
      ]
    }
  ];

  S["edexcel-1aa0-4h-jun22:q1a"] = Y22_BOOK_CLUB;
  S["edexcel-1aa0-4f-jun22:q3a"] = Y22_BOOK_CLUB;
  S["edexcel-1aa0-4h-jun22:q1b"] = Y22_PETS;
  S["edexcel-1aa0-4f-jun22:q3b"] = Y22_PETS;

  // 2022 4H Q2a: Coastal resort
  S["edexcel-1aa0-4h-jun22:q2a"] = [
    {
      bullet: "Bullet 1 · Why You Chose This Resort",
      items: [
        { ar: "لَقَدِ اخْتَرْتُ هَذَا الْمُنْتَجَعَ فِي الشَّارِقَةِ بِنَاءً عَلَى...", en: "I chose this resort in Sharjah based on..." },
        { ar: "أَعْجَبَنِي مَوْقِعُهُ الْهَادِئُ الْمُطِلُّ عَلَى الْبَحْرِ وَأَسْعَارُهُ...", en: "I liked its quiet sea-view location and its prices..." },
        { ar: "نَصَحَنِي أَصْدِقَائِي بِمُنْتَجَعِكُمْ لِأَنَّهُ مُنَاسِبٌ لِلْعَائِلَاتِ...", en: "My friends recommended your resort because it is suitable for families..." }
      ]
    },
    {
      bullet: "Bullet 2 · Best Thing on the Beach",
      items: [
        { ar: "كَانَ أَكْثَرُ مَا اسْتَمْتَعْتُ بِهِ عَلَى الشَّاطِئِ هُوَ...", en: "What I enjoyed most on the beach was..." },
        { ar: "أَحْبَبْتُ السِّبَاحَةَ فِي الْمِيَاهِ الصَّافِيَةِ وَمُشَاهَدَةَ الْغُرُوبِ...", en: "I loved swimming in the clear water and watching the sunset..." },
        { ar: "كَمَا اسْتَمْتَعْتُ بِالْمَشْيِ عَلَى الرِّمَالِ الذَّهَبِيَّةِ وَالرِّيَاضَاتِ...", en: "I also enjoyed walking on the golden sands and the sports..." }
      ]
    },
    {
      bullet: "Bullet 3 · Staff Welcome",
      items: [
        { ar: "اِسْتَقْبَلَنِي الْعَامِلُونَ فِي الْفُنْدُقِ بِحَفَاوَةٍ وَابْتِسَامَةٍ دَافِئَةٍ...", en: "The hotel staff welcomed me with warmth and a friendly smile..." },
        { ar: "قَدَّمُوا لِيَ الْقَهْوَةَ الْعَرَبِيَّةَ وَالتَّمْرَ فَوْرَ وُصُولِي...", en: "They served me Arabic coffee and dates as soon as I arrived..." },
        { ar: "كَانَ جَمِيعُ الْمُوَظَّفِينَ مُتَعَاوِنِينَ وَمُهَذَّبِينَ طَوَالَ إِقَامَتِي...", en: "All the staff were helpful and polite throughout my stay..." }
      ]
    },
    {
      bullet: "Bullet 4 · Improvements for Next Stay",
      items: [
        { ar: "عَلَى الرَّغْمِ مِنْ رَوْعَةِ الْإِقَامَةِ، إِلَّا أَنَّنِي أَقْتَرِحُ...", en: "Despite the wonderful stay, I suggest..." },
        { ar: "أَتَمَنَّى تَحْسِينَ سُرْعَةِ الْإِنْتَرْنِت وَتَنْوِيعَ وَجْبَةِ الْإِفْطَارِ...", en: "I hope to see faster internet and a more varied breakfast..." },
        { ar: "إِذَا تَمَّ تَوْفِيرُ مِظَلَّاتٍ إِضَافِيَّةٍ، فَسَتَكُونُ إِقَامَتِي الْقَادِمَةُ...", en: "If extra umbrellas are provided, my next stay will be..." }
      ]
    }
  ];

  // 2022 4H Q2b: A school assembly
  S["edexcel-1aa0-4h-jun22:q2b"] = [
    {
      bullet: "Bullet 1 · Arab Celebrity You Recommend",
      items: [
        { ar: "أَقْتَرِحُ بِكُلِّ احْتِرَامٍ دَعْوَةَ اللَّاعِبِ الْمِصْرِيِّ مُحَمَّدِ صَلَاح...", en: "I respectfully suggest inviting the Egyptian player Mohamed Salah..." },
        { ar: "أَرْغَبُ فِي دَعْوَةِ شَخْصِيَّةٍ عَرَبِيَّةٍ مُلْهِمَةٍ مِثْلِ...", en: "I wish to invite an inspiring Arab figure such as..." },
        { ar: "أَثِقُ بِأَنَّ زِيَارَتَهُ لِلِاجْتِمَاعِ الْمَدْرَسِيِّ سَتُحَفِّزُ الطُّلَّابَ...", en: "I am confident his visit to the school assembly will motivate students..." }
      ]
    },
    {
      bullet: "Bullet 2 · How They Became Your Role Model",
      items: [
        { ar: "أَصْبَحَ قُدْوَةً وَمِثَالاً أَعْلَى لِي عِنْدَمَا قَرَأْتُ عَنْ...", en: "He became a role model and ideal example for me when I read about..." },
        { ar: "لَمْ يَسْتَسْلِمْ أَبَداً لِلصُّعُوبَاتِ، بَلْ وَاصَلَ الْعَمَلَ الْجَادَّ...", en: "He never gave up in the face of difficulties, but kept working hard..." },
        { ar: "أُعْجِبُ كَثِيراً بِتَوَاضُعِهِ وَأَخْلَاقِهِ الْعَالِيَةِ رَغْمَ الشُّهْرَةِ...", en: "I greatly admire his humility and high morals despite fame..." }
      ]
    },
    {
      bullet: "Bullet 3 · Past Achievements",
      items: [
        { ar: "حَقَّقَ إِنْجَازَاتٍ عَالَمِيَّةً مِثْلَ الْفَوْزِ بِدَوْرِي أَبْطَالِ أُورُوبَّا...", en: "He achieved global accomplishments such as winning the Champions League..." },
        { ar: "لَمْ تَقْتَصِرْ إِنْجَازَاتُهُ عَلَى الرِّيَاضَةِ فَحَسْبُ، بَلْ...", en: "His achievements were not limited to sport only, but..." },
        { ar: "سَاهَمَ فِي أَعْمَالٍ خَيْرِيَّةٍ كَبِنَاءِ مَدْرَسَةٍ وَمُسْتَشْفًى...", en: "He contributed to charitable works like building a school and hospital..." }
      ]
    },
    {
      bullet: "Bullet 4 · Your Reaction When Meeting Him",
      items: [
        { ar: "عِنْدَمَا أُقَابِلُهُ، سَأَشْعُرُ بِفَخْرٍ وَسَعَادَةٍ غَامِرَةٍ...", en: "When I meet him, I will feel overwhelming pride and joy..." },
        { ar: "سَأَشْكُرُهُ عَلَى إِلْهَامِ الشَّبَابِ وَسَأَسْأَلُهُ كَيْفَ...", en: "I will thank him for inspiring youth and ask him how..." },
        { ar: "لَنْ أَنْسَى تِلْكَ اللَّحْظَةَ التَّارِيخِيَّةَ وَسَأَلْتَقِطُ مَعَهُ صُورَةً...", en: "I will never forget that historic moment and I will take a photo with him..." }
      ]
    }
  ];

  // 2022 4F Q1: My tourist guide
  S["edexcel-1aa0-4f-jun22:q1"] = [
    {
      bullet: "Part 1 · Camels & Guide",
      items: [
        { ar: "فِي هَذِهِ الصُّورَةِ أَرَى عَائِلَتِي تَرْكَبُ الْجِمَالَ فِي الصَّحْرَاءِ...", en: "In this photo I see my family riding camels in the desert..." },
        { ar: "يَمْشِي الْمُرْشِدُ السِّيَاحِيُّ أَمَامَ الْجِمَالِ لِيَقُودَ الرِّحْلَةَ...", en: "The tourist guide walks in front of the camels to lead the trip..." },
        { ar: "هُنَاكَ أَرْبَعَةُ جِمَالٍ تَسِيرُ عَلَى الرِّمَالِ فِي مِصْرَ...", en: "There are four camels walking on the sands in Egypt..." }
      ]
    },
    {
      bullet: "Part 2 · Background Pyramids",
      items: [
        { ar: "وَفِي الْخَلْفِيَّةِ يَظْهَرُ هَرَمٌ كَبِيرٌ تَحْتَ السَّمَاءِ...", en: "And in the background a large pyramid appears under the sky..." },
        { ar: "تُوجَدُ الْأَهْرَامَاتُ الْمِصْرِيَّةُ الْمَشْهُورَةُ خَلْفَ الْعَائِلَةِ...", en: "The famous Egyptian pyramids are behind the family..." },
        { ar: "الْمَنْظَرُ فِي الصَّحْرَاءِ جَمِيلٌ وَتَارِيخِيٌّ جِدّاً...", en: "The view in the desert is very beautiful and historic..." }
      ]
    },
    {
      bullet: "Part 3 · Opinion on Trip with Guide",
      items: [
        { ar: "فِي رَأْيِي، الرِّحْلَةُ مَعَ الْمُرْشِدِ رَائِعَةٌ لِأَنَّهُ لَطِيفٌ...", en: "In my opinion, the trip with the guide is wonderful because he is kind..." },
        { ar: "أُحِبُّ هَذِهِ الرِّحْلَةَ كَثِيراً لِأَنَّ الْمُرْشِدَ يَشْرَحُ التَّارِيخَ...", en: "I love this trip very much because the guide explains history..." },
        { ar: "أَعْتَقِدُ أَنَّ الْمُرْشِدَ مُتَعَاوِنٌ وَجَعَلَ رِحْلَتَنَا مُمْتِعَةً...", en: "I think the guide is helpful and made our trip enjoyable..." }
      ]
    }
  ];

  // 2022 4F Q2a: Arabic song festival
  S["edexcel-1aa0-4f-jun22:q2a"] = [
    {
      bullet: "Bullet 1 · Why You Love Arabic Songs",
      items: [
        { ar: "أَرْغَبُ فِي الِاشْتِرَاكِ فِي الْمِهْرَجَانِ لِأَنَّنِي أُحِبُّ الْأَغَانِيَ...", en: "I wish to participate in the festival because I love songs..." },
        { ar: "أُحِبُّ غِنَاءَ الْأَغَانِي الْعَرَبِيَّةِ لِأَنَّ أَلْحَانَهَا جَمِيلَةٌ...", en: "I love singing Arabic songs because their melodies are beautiful..." },
        { ar: "تُعَبِّرُ الْأَغَانِي الْعَرَبِيَّةُ عَنْ ثَقَافَتِنَا وَتُرَاثِنَا الْغَنِيِّ...", en: "Arabic songs express our culture and rich heritage..." }
      ]
    },
    {
      bullet: "Bullet 2 · Favourite Arab Singers",
      items: [
        { ar: "الْمُطْرِبُونَ الْعَرَبُ الْمُفَضَّلُونَ لَدَيَّ هُمْ فَيْرُوزُ وَ...", en: "My favourite Arab singers are Fairuz and..." },
        { ar: "أُفَضِّلُ الِاسْتِمَاعَ إِلَى فَيْرُوزَ وَمَاهِرِ زَيْن لِأَنَّ...", en: "I prefer listening to Fairuz and Maher Zain because..." },
        { ar: "أُعْجَبُ كَثِيراً بِأَصْوَاتِ الْمُطْرِبِينَ الْعَرَبِ مِثْلِ...", en: "I greatly admire the voices of Arab singers such as..." }
      ]
    },
    {
      bullet: "Bullet 3 · Years of Singing Practice",
      items: [
        { ar: "لَقَدْ مَارَسْتُ الْغِنَاءَ لِمُدَّةِ خَمْسِ سَنَوَاتٍ فِي الْمَدْرَسَةِ...", en: "I have practised singing for five years at school..." },
        { ar: "أُغَنِّي مُنْذُ أَرْبَعِ سَنَوَاتٍ فِي النَّادِي الْمُوسِيقِيِّ...", en: "I have been singing for four years in the music club..." },
        { ar: "تَدَرَّبْتُ عَلَى الْغِنَاءِ الْعَرَبِيِّ ثَلَاثَ سَنَوَاتٍ مَعَ أُسْتَاذِي...", en: "I trained in Arabic singing for three years with my teacher..." }
      ]
    },
    {
      bullet: "Bullet 4 · Song You Will Choose",
      items: [
        { ar: "فِي الْمِهْرَجَانِ، سَأَخْتَارُ أُغْنِيَةً مَشْهُورَةً عَنِ السَّلَامِ...", en: "At the festival, I will choose a famous song about peace..." },
        { ar: "سَأُغَنِّي أُغْنِيَةً تَقْلِيدِيَّةً جَمِيلَةً عَنِ الْوَطَنِ...", en: "I will sing a lovely traditional song about the homeland..." },
        { ar: "اِخْتَرْتُ أُغْنِيَةً لِفَيْرُوزَ وَأَتَمَنَّى أَنْ تُعْجِبَ الْجُمْهُورَ...", en: "I chose a song by Fairuz and hope the audience likes it..." }
      ]
    }
  ];

  // 2022 4F Q2b: Booking a room at a hotel
  S["edexcel-1aa0-4f-jun22:q2b"] = [
    {
      bullet: "Bullet 1 · Number of Nights",
      items: [
        { ar: "أَوَدُّ حَجْزَ غُرْفَةِ نَوْمٍ فِي فُنْدُقِكُمْ لِمُدَّةِ لَيْلَتَيْنِ...", en: "I would like to book a bedroom at your hotel for two nights..." },
        { ar: "أُرِيدُ حَجْزَ غُرْفَةٍ مُفْرَدَةٍ لِثَلَاثِ لَيَالٍ الْأُسْبُوعَ الْقَادِمَ...", en: "I want to book a single room for three nights next week..." },
        { ar: "سَأُقِيمُ فِي فُنْدُقِكُمْ يَوْمَ الْجُمُعَةِ وَالسَّبْتِ لِمُشَاهَدَةِ...", en: "I will stay at your hotel on Friday and Saturday to watch..." }
      ]
    },
    {
      bullet: "Bullet 2 · Meals Included?",
      items: [
        { ar: "مِنْ فَضْلِكَ، هَلْ يَشْمَلُ ثَمَنُ الْغُرْفَةِ الْإِفْطَارَ وَالْعَشَاءَ؟", en: "Please, does the room price include breakfast and dinner?" },
        { ar: "أَوَدُّ أَنْ أَعْرِفَ إِنْ كَانَتْ وَجْبَتَا الْإِفْطَارِ وَالْعَشَاءِ مَشْمُولَتَيْنِ...", en: "I would like to know if breakfast and dinner are included..." },
        { ar: "كَمْ سِعْرُ الْغُرْفَةِ مَعَ الْإِفْطَارِ وَالْعَشَاءِ لِلَّيْلَةِ الْوَاحِدَةِ؟", en: "How much is the room with breakfast and dinner per night?" }
      ]
    },
    {
      bullet: "Bullet 3 · Getting to Boxing Hall",
      items: [
        { ar: "وَكَيْفَ أَصِلُ مِنَ الْفُنْدُقِ إِلَى قَاعَةِ الْمُلَاكَمَةِ؟", en: "And how do I get from the hotel to the boxing hall?" },
        { ar: "هَلْ يُمْكِنُنِي الذَّهَابُ إِلَى النَّادِي سَيْراً عَلَى الْأَقْدَامِ أَمْ...", en: "Can I go to the club on foot or..." },
        { ar: "كَمْ تَسْتَغْرِقُ الْمَسَافَةُ إِلَى قَاعَةِ الْمُلَاكَمَةِ بِالْحَافِلَةِ؟", en: "How long does the journey to the boxing hall take by bus?" }
      ]
    },
    {
      bullet: "Bullet 4 · Other Local Places Visited",
      items: [
        { ar: "فِي الشَّهْرِ الْمَاضِي زُرْتُ الْمَتْحَفَ الْمَحَلِّيَّ وَكَانَ رَائِعاً...", en: "Last month I visited the local museum and it was wonderful..." },
        { ar: "زُرْتُ سَابِقاً السُّوقَ التَّقْلِيدِيَّ وَالْحَدِيقَةَ الْكَبِيرَةَ فِي الْمِنْطَقَةِ...", en: "Previously I visited the traditional market and the big park in the area..." },
        { ar: "أَعْجَبَتْنِي الْمَطَاعِمُ الْعَرَبِيَّةُ الْقَرِيبَةُ مِنْ فُنْدُقِكُمْ كَثِيراً...", en: "I really liked the Arabic restaurants near your hotel..." }
      ]
    }
  ];

  window.STARTER_SENTENCES = S;
})();
