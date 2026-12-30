package com.jainkundali.app.domain.data

import com.jainkundali.app.domain.models.Graha

val GRAHAS: List<Graha> = listOf(
    Graha(
        id = 1, name = "Ketu", hindiName = "केतु",
        color = "कृष्ण (Black)", nature = "ashubha",
        vimshottariYears = 7,
        speedDescription = "राहु के विपरीत — सदा 180° के अंतर पर",
        jyotishiDevType = "ज्योतिषी देव (८८ ग्रहों में)",
        karmaConnection = "वेदनीय कर्म: भूख जैसे शरीर के कष्ट",
        sadhana = "नवकार मंत्र का 108 बार जाप, वैराग्य भावना",
        jainDescription = "तिलोयपण्णत्ती ७.२१-२२ केतु को ८८ ग्रहों में गिनती है। वह ज्योतिषी देव है।"
    ),
    Graha(
        id = 2, name = "Shukra", hindiName = "शुक्र",
        color = "श्याम-गौर (Dusky fair)", nature = "shubha",
        vimshottariYears = 20,
        speedDescription = "शीघ्र गति — सूर्य के पीछे, ~225 दिन का चक्र",
        jyotishiDevType = "तारग्रह (Jyotishi Dev)",
        karmaConnection = "मोहनीय कर्म: सांसारिक सुख और इच्छा",
        sadhana = "उत्तम त्याग भावना, परिग्रह का संयम",
        jainDescription = "तिलोयपण्णत्ती ७.८२-९९ के अनुसार शुक्र चित्रा पृथ्वी से ८९१ योजन ऊपर है।"
    ),
    Graha(
        id = 3, name = "Surya", hindiName = "सूर्य",
        color = "रक्त (Red)", nature = "mishra",
        vimshottariYears = 6,
        speedDescription = "मध्यम गति — वार्षिक नक्षत्र भ्रमण, 365 दिन",
        jyotishiDevType = "ज्योतिषी देव (Surya Dev — principal Jyotishi Dev)",
        karmaConnection = "दर्शनावरणीय कर्म: नेत्र और आत्मा",
        sadhana = "सूर्योदय पूर्व जागरण, देव-दर्शन, णमोकार स्मरण",
        jainDescription = "सूर्य ज्योतिषी देवों का प्रतीन्द्र है और चित्रा पृथ्वी से ८०० योजन ऊपर है।"
    ),
    Graha(
        id = 4, name = "Chandra", hindiName = "चन्द्र",
        color = "श्वेत (White)", nature = "shubha",
        vimshottariYears = 10,
        speedDescription = "शीघ्रतम गति — 27.3 दिन में सम्पूर्ण नक्षत्र चक्र",
        jyotishiDevType = "ज्योतिषी देव (Chandra Dev — नक्षत्रों का अधिपति)",
        karmaConnection = "वेदनीय कर्म: मन के सुख-दुःख",
        sadhana = "एकासन, अष्टमी-चतुर्दशी व्रत, भक्तामर स्तोत्र",
        jainDescription = "चन्द्र ज्योतिषी देवों का इन्द्र है और चित्रा पृथ्वी से ८८० योजन ऊपर है।"
    ),
    Graha(
        id = 5, name = "Mangal", hindiName = "मंगल",
        color = "रक्त (Red)", nature = "ashubha",
        vimshottariYears = 7,
        speedDescription = "मध्यम गति — नक्षत्र चक्र लगभग 687 दिन",
        jyotishiDevType = "तारग्रह (Jyotishi Dev)",
        karmaConnection = "मोहनीय कर्म: उत्तेजना और तृष्णा",
        sadhana = "उत्तम क्षमा भावना, क्षमापना, 9 बार णमोकार",
        jainDescription = "तिलोयपण्णत्ती ७.८२-९९ के अनुसार मंगल चित्रा पृथ्वी से ८९७ योजन ऊपर है।"
    ),
    Graha(
        id = 6, name = "Rahu", hindiName = "राहु",
        color = "कृष्ण (Black)", nature = "chaya",
        vimshottariYears = 18,
        speedDescription = "वक्री गति — अन्य ग्रहों के विपरीत दिशा में, 18 वर्ष का चक्र",
        jyotishiDevType = "ज्योतिषी देव (८८ ग्रहों में)",
        karmaConnection = "अन्तराय कर्म: जिस स्थान में हो उसकी उन्नति में रुकावट",
        sadhana = "सम्यक्दर्शन की साधना, तत्त्वार्थसूत्र श्रवण",
        jainDescription = "तिलोयपण्णत्ती ७.२०४ के अनुसार राहु नाम के देव बड़े परिवार सहित अपने नगरों में रहते हैं। दिन-राहु प्रतिदिन चन्द्र की एक कला ढकता है और पर्व-राहु ग्रहण के समय।"
    ),
    Graha(
        id = 7, name = "Guru", hindiName = "गुरु",
        color = "पीत (Yellow)", nature = "shubha",
        vimshottariYears = 16,
        speedDescription = "मंद गति — 12 वर्ष का नक्षत्र चक्र",
        jyotishiDevType = "तारग्रह (Jyotishi Dev)",
        karmaConnection = "ज्ञानावरणीय कर्म: बुद्धि और ज्ञान",
        sadhana = "गुरु-वंदना, शास्त्र-श्रवण, स्वाध्याय",
        jainDescription = "तिलोयपण्णत्ती ७.८२-९९ के अनुसार गुरु चित्रा पृथ्वी से ८९४ योजन ऊपर है।"
    ),
    Graha(
        id = 8, name = "Shani", hindiName = "शनि",
        color = "कृष्ण (Black)", nature = "ashubha",
        vimshottariYears = 19,
        speedDescription = "अति-मंद गति — सबसे धीमा, ~30 वर्ष का चक्र",
        jyotishiDevType = "तारग्रह (Jyotishi Dev)",
        karmaConnection = "अन्तराय कर्म: विपत्ति और शारीरिक बल",
        sadhana = "तप, परीषह-सहन, कर्म-झड़ाने की भावना",
        jainDescription = "तिलोयपण्णत्ती ७.८२-९९ के अनुसार शनि सबसे ऊपर है, चित्रा पृथ्वी से ९०० योजन।"
    ),
    Graha(
        id = 9, name = "Budha", hindiName = "बुध",
        color = "श्याम (Dark)", nature = "mishra",
        vimshottariYears = 17,
        speedDescription = "शीघ्र गति — सूर्य के निकट, ~88 दिन का चक्र",
        jyotishiDevType = "तारग्रह (Jyotishi Dev)",
        karmaConnection = "ज्ञानावरणीय कर्म: विद्या, विवेक और वाणी",
        sadhana = "स्वाध्याय, प्रतिक्रमण, सत्य-वचन का अभ्यास",
        jainDescription = "तिलोयपण्णत्ती ७.८२-९९ के अनुसार बुध चित्रा पृथ्वी से ८८८ योजन ऊपर है।"
    ),
)

val VIMSHOTTARI_ORDER: List<String> = listOf(
    "Ketu", "Shukra", "Surya", "Chandra", "Mangal", "Rahu", "Guru", "Shani", "Budha"
)

val VIMSHOTTARI_YEARS: Map<String, Int> = mapOf(
    "Ketu" to 7, "Shukra" to 20, "Surya" to 6, "Chandra" to 10,
    "Mangal" to 7, "Rahu" to 18, "Guru" to 16, "Shani" to 19, "Budha" to 17
)

val VIMSHOTTARI_HINDI: Map<String, String> = mapOf(
    "Ketu" to "केतु", "Shukra" to "शुक्र", "Surya" to "सूर्य", "Chandra" to "चन्द्र",
    "Mangal" to "मंगल", "Rahu" to "राहु", "Guru" to "गुरु", "Shani" to "शनि", "Budha" to "बुध"
)