package com.jainkundali.app.domain.data

import com.jainkundali.app.domain.models.MantraEntry

// The Bhaktamar text is generated from the verified Digambar recension (BKT-DJW);
// the copy that stood here had verses that are not in the stotra.
// The Avashyaka sutras in their Svetambara wording (Logassa, Karemi bhante,
// Iriyavahiyam, Tassa uttari, Annattha, Icchami khamasamano, Arihanta ceiyanam) and a
// lengthened Uvasaggaharam are not here, nor is an unsourced modern prayer: this app follows Digambar practice.
// The full Samayik Path and short pratikraman are linked from the web screens (field recitations).
val MANTRAS: List<MantraEntry> = listOf(
    MantraEntry(
        text = "णमो अरिहंताणं\nणमो सिद्धाणं\nणमो आयरियाणं\nणमो उवज्झायाणं\nणमो लोए सव्व साहूणं\n\nएसो पंच णमोक्कारो\nसव्व पावप्पणासणो\nमंगलाणं च सव्वेसिं\nपढमं हवइ मंगलं",
        meaning = "अरिहंतों को मेरा नमस्कार। सिद्धों को मेरा नमस्कार। आचार्यों को मेरा नमस्कार। उपाध्यायों को मेरा नमस्कार। लोक के समस्त साधुओं को मेरा नमस्कार। ये पाँच नमस्कार सर्व पापों का नाश करने वाले हैं और समस्त मंगलों में यह प्रथम एवं सर्वोच्च मंगल है।",
        recommendedCount = 108,
        timing = "प्रातःकाल और सायंकाल, प्रतिदिन",
        category = "णमोकार मंत्र",
        karmaEffect = "पंच परमेष्ठी की भक्ति। शुद्ध भाव से किया जाप निर्जरा का निमित्त है।"
    ),
    MantraEntry(
        text = "चत्तारि मंगलं — अरिहंता मंगलं, सिद्धा मंगलं, साहू मंगलं, केवलि-पण्णत्तो धम्मो मंगलं।\nचत्तारि लोगुत्तमा — अरिहंता लोगुत्तमा, सिद्धा लोगुत्तमा, साहू लोगुत्तमा, केवलि-पण्णत्तो धम्मो लोगुत्तमो।\nचत्तारि सरणं पवज्जामि — अरिहंते सरणं पवज्जामि, सिद्धे सरणं पवज्जामि, साहू सरणं पवज्जामि, केवलि-पण्णत्तं धम्मं सरणं पवज्जामि।",
        meaning = "चार मंगल हैं — अरिहन्त मंगल, सिद्ध मंगल, साधु मंगल, और केवली-प्ररूपित धर्म मंगल। चार लोकोत्तम हैं — अरिहन्त, सिद्ध, साधु, और केवली-प्ररूपित धर्म। चार शरणों में मैं जाता हूँ — अरिहन्तों की शरण, सिद्धों की शरण, साधुओं की शरण, और केवली-प्ररूपित धर्म की शरण।",
        recommendedCount = 3,
        timing = "प्रातःकाल और सायंकाल, मंगल भावना से",
        category = "चत्तारि मंगलं सूत्र",
        karmaEffect = "चार मंगल, चार उत्तम और चार शरण का स्मरण श्रद्धा को दृढ़ करने का निमित्त है।"
    ),
    MantraEntry(
        text = "खम्मामि सव्वजीवाणं, सव्वे जीवा खमंतु मे।\nमित्ती मे सव्वभूदेसु, वेरं मज्झं ण केणवि।।",
        meaning = "मैं सब जीवों को क्षमा करता हूँ, सब जीव मुझे क्षमा करें। सब प्राणियों से मेरी मैत्री है, किसी से वैर नहीं।",
        recommendedCount = 3,
        timing = "सायंकाल प्रतिक्रमण में, और क्षमावाणी पर्व पर",
        category = "क्षमापना सूत्र",
        karmaEffect = "क्रोध और मान को शांत करने का अभ्यास; मोहनीय कर्म के उदय में विशेष सहायक।"
    ),
    MantraEntry(
        text = BHAKTAMAR_TEXT,
        meaning = "आचार्य मानतुंग की आदिनाथ भगवान की स्तुति, दिगम्बर परम्परा के 48 श्लोक।",
        recommendedCount = 1,
        timing = "प्रातःकाल, पूरा पाठ",
        category = "भक्तामर स्तोत्र",
        karmaEffect = "भगवान के गुणों में मन लगाने का पाठ; यह भक्ति है, किसी रोग या संकट का उपचार नहीं।"
    ),
    MantraEntry(
        text = "अर्हत्सिद्धाचार्योपाध्यायसाधुभ्यो नमः",
        meaning = "अरिहन्त, सिद्ध, आचार्य, उपाध्याय और साधु, पाँचों को नमस्कार।",
        recommendedCount = 108,
        timing = "ध्यान के समय, मन में",
        category = "16 अक्षर का मंत्र",
        karmaEffect = "पदस्थ ध्यान का मंत्र (द्रव्यसंग्रह 49, ज्ञानार्णव 38)।"
    )
)

/** Every mantra the app offers: the ones above, one for each karma, each Tirthankara and each Bhaktamar verse. */
val MANTRA_CATALOG: List<MantraEntry> by lazy {
    val karma = KARMA_SADHANA.values.map { s ->
        MantraEntry(
            text = s.primaryMantra.text, meaning = s.primaryMantra.meaning, recommendedCount = s.primaryMantra.count,
            timing = s.primaryMantra.timing, category = "कर्म मंत्र - ${s.karmaHindi}", karmaEffect = s.primaryMantra.karmaEffect
        )
    }
    val jina = TIRTHANKARAS.map { t ->
        MantraEntry(
            text = t.mantra, meaning = "श्री ${t.hindiName} भगवान को नमस्कार।", recommendedCount = 108,
            timing = "प्रातःकाल देव-दर्शन के समय", category = "तीर्थंकर मंत्र - ${t.hindiName}", karmaEffect = t.pujaBenefit
        )
    }
    val bhaktamar = BHAKTAMAR_VERSES.map { v ->
        MantraEntry(
            text = v.mantra, meaning = v.teaching, recommendedCount = BHAKTAMAR_COUNT,
            timing = BHAKTAMAR_VIDHI, category = "भक्तामर श्लोक ${v.number}: ${v.name}", karmaEffect = v.reflection
        )
    }
    (MANTRAS + karma + jina + bhaktamar).distinctBy { it.text }
}
