export interface Tirthankara {
  id: number;
  name: string;
  hindi_name: string;
  aka?: string;
  father: string;
  mother: string;
  birth_place: string;
  birth_nakshatra: string;
  birth_rashi: string;
  birth_tithi: string;
  nirvana_place: string;
  varna: string;
  hindi_varna: string;
  symbol: string;
  hindi_symbol: string;
  height: string;
  lifespan: string;
  yaksha: string;
  yakshini: string;
  tree: string;
  karma_addressed: string;
  puja_benefit: string;
  mantra: string;
  stotra: string;
  notes?: string;
}

// The 24 Tirthankaras of the current Avasarpiṇī kāla — full kalyanak data per Digambar tradition.
//
// Source: the JainKosh Tirthankara table, which gives verse numbers for each column.
//  - Parents, birthplace, birth star: TLP-1 4/526-549. Symbol 4/604. Lifespan 4/579-582.
//    Yaksha 4/934-936, yakshini 4/937-939. Tree of omniscience 4/679-701.
//    Nirvana place 4/1185-1208.
//  - Birth tithi: the reading the published Digambar calendars keep; the others are
//    listed in KALYANAK_VARIANTS.
//  - Mantra: the form printed in the Adinath puja, श्री...जिनेन्द्राय नमः.
//
// Corrected 2026-12-30: 18's lifespan is 84,000 years, not lakhs; 19 is golden; 7 is
// green with the nandyavarta; 10 has the swastika; and most yakshas, yakshinis and
// trees had come from another list. Heights were in uneven metres and are now as
// the text gives them.
//
// This app's own: birth_rashi, which follows from the star, and karma_addressed and
// puja_benefit. All twenty-four are free of all eight karmas.
export const TIRTHANKARAS: Tirthankara[] = [
  {
    id: 1, name: "Rishabhanatha", hindi_name: "ऋषभनाथ", aka: "Adinatha, Adishvara",
    father: "Nabhi Raja", mother: "Marudevi", birth_place: "विनिता (अयोध्या)",
    birth_nakshatra: "Uttara Ashadha", birth_rashi: "Dhanu (Sagittarius)",
    birth_tithi: "Chaitra Krishna 9", nirvana_place: "अष्टापद (कैलाश पर्वत)",
    varna: "Golden", hindi_varna: "सुवर्ण (स्वर्णिम)",
    symbol: "Bull", hindi_symbol: "बैल (वृषभ)",
    height: "500 धनुष", lifespan: "84 लाख पूर्व",
    yaksha: "Gomukha", yakshini: "Chakreshvari",
    tree: "वट (बरगद)", karma_addressed: "Darshanavaraniya, Mohaniya",
    puja_benefit: "सम्यक् दर्शन की जागृति के लिए निमित्त, मोहनीय कर्म की निर्जरा",
    mantra: "ॐ ह्रीं श्रीऋषभदेवजिनेन्द्राय नमः",
    stotra: "Rishabha Jinastavan",
    notes: "प्रथम तीर्थंकर। मानव सभ्यता के संस्थापक। 72 पुरुष कलाओं और 64 स्त्री कलाओं के प्रवर्तक।"
  },
  {
    id: 2, name: "Ajitanatha", hindi_name: "अजितनाथ",
    father: "Jitashatru", mother: "Vijayasena", birth_place: "अयोध्या",
    birth_nakshatra: "Rohini", birth_rashi: "Vrishabha (Taurus)",
    birth_tithi: "Magha Shukla 10", nirvana_place: "शिखरजी (सम्मेद शिखर)",
    varna: "Golden", hindi_varna: "सुवर्ण",
    symbol: "Elephant", hindi_symbol: "हाथी (गज)",
    height: "450 धनुष", lifespan: "72 लाख पूर्व",
    yaksha: "Mahayaksha", yakshini: "Rohini (Ajitabala)",
    tree: "सप्तपर्ण", karma_addressed: "Gyanavaraniya",
    puja_benefit: "ज्ञानावरण कर्म के क्षयोपशम में निमित्त, श्रुतज्ञान की वृद्धि",
    mantra: "ॐ ह्रीं श्रीअजितनाथजिनेन्द्राय नमः", stotra: "Ajita Jinastavan"
  },
  {
    id: 3, name: "Sambhavanatha", hindi_name: "सम्भवनाथ",
    father: "Jitari", mother: "Sena", birth_place: "श्रावस्ती",
    // Was Mrigashirsha, which is Mahapurana's variant. Tiloyapannatti gives
    // Jyeshtha (Padmapurana: Purva Ashadha). Source: TLP-1 4/526-549 via references/extracted/TLP-1__tirthankara_kalyanaka_nakshatras.md
    birth_nakshatra: "Jyeshtha", birth_rashi: "Vrishchika (Scorpio)",
    birth_tithi: "Kartika Shukla 15", nirvana_place: "शिखरजी",
    varna: "Golden", hindi_varna: "सुवर्ण",
    symbol: "Horse", hindi_symbol: "घोड़ा (अश्व)",
    height: "400 धनुष", lifespan: "60 लाख पूर्व",
    yaksha: "Trimukha", yakshini: "Prajnapti",
    tree: "शाल", karma_addressed: "Antaraya",
    puja_benefit: "अंतराय कर्म के क्षयोपशम हेतु उत्तम निमित्त, साधना में विघ्नों की निर्जरा",
    mantra: "ॐ ह्रीं श्रीसम्भवनाथजिनेन्द्राय नमः", stotra: "Sambhava Jinastavan"
  },
  {
    id: 4, name: "Abhinandananatha", hindi_name: "अभिनन्दननाथ",
    father: "Samvara", mother: "Siddhartha Devi", birth_place: "अयोध्या",
    birth_nakshatra: "Punarvasu", birth_rashi: "Karkata (Cancer)",
    birth_tithi: "Magha Shukla 12", nirvana_place: "शिखरजी",
    varna: "Golden", hindi_varna: "सुवर्ण",
    symbol: "Monkey", hindi_symbol: "बन्दर (वानर)",
    height: "350 धनुष", lifespan: "50 लाख पूर्व",
    yaksha: "Yaksheshvara", yakshini: "Vajrashrinkhala",
    tree: "सरल", karma_addressed: "Naam karma",
    puja_benefit: "अशुभ नाम कर्म की निर्जरा, साता वेदनीय कर्मबंध के उत्तम निमित्त",
    mantra: "ॐ ह्रीं श्रीअभिनन्दननाथजिनेन्द्राय नमः", stotra: "Abhinandana Jinastavan"
  },
  {
    id: 5, name: "Sumatinatha", hindi_name: "सुमतिनाथ",
    father: "Megharatha", mother: "Mangala", birth_place: "अयोध्या",
    birth_nakshatra: "Magha", birth_rashi: "Simha (Leo)",
    birth_tithi: "Chaitra Shukla 11", nirvana_place: "शिखरजी",
    varna: "Golden", hindi_varna: "सुवर्ण",
    symbol: "Chakravaka bird", hindi_symbol: "चकवा",
    height: "300 धनुष", lifespan: "40 लाख पूर्व",
    yaksha: "Tumburu", yakshini: "Vajrankusha",
    tree: "प्रियंगु", karma_addressed: "Gyanavaraniya",
    puja_benefit: "मतिज्ञानावरण कर्म के क्षयोपशम में सहायक, विवेक और आत्मज्ञान की जागृति",
    mantra: "ॐ ह्रीं श्रीसुमतिनाथजिनेन्द्राय नमः", stotra: "Sumati Jinastavan"
  },
  {
    id: 6, name: "Padmaprabhu", hindi_name: "पद्मप्रभु",
    father: "Dharana", mother: "Susima", birth_place: "कौशाम्बी",
    birth_nakshatra: "Chitra", birth_rashi: "Kanya / Tula",
    birth_tithi: "Kartika Krishna 13", nirvana_place: "शिखरजी",
    varna: "Red", hindi_varna: "लाल (रक्त वर्ण)",
    symbol: "Lotus", hindi_symbol: "कमल",
    height: "250 धनुष", lifespan: "30 लाख पूर्व",
    yaksha: "Matanga", yakshini: "Apratichakreshvari",
    tree: "प्रियंगु", karma_addressed: "Vedaniya",
    puja_benefit: "असाता वेदनीय कर्म की निर्जरा, कषायों की मंदता हेतु निमित्त",
    mantra: "ॐ ह्रीं श्रीपद्मप्रभुजिनेन्द्राय नमः", stotra: "Padmaprabha Jinastavan"
  },
  {
    id: 7, name: "Suparshvanatha", hindi_name: "सुपार्श्वनाथ",
    father: "Supratishtha", mother: "Prithvishena", birth_place: "वाराणसी",
    birth_nakshatra: "Vishakha", birth_rashi: "Tula (Libra)",
    birth_tithi: "Jyeshtha Shukla 12", nirvana_place: "शिखरजी",
    varna: "Green", hindi_varna: "हरित",
    symbol: "Nandyavarta", hindi_symbol: "नन्द्यावर्त",
    height: "200 धनुष", lifespan: "20 लाख पूर्व",
    yaksha: "Vijaya", yakshini: "Purushadatta",
    tree: "Shirisha", karma_addressed: "Mohaniya (charitra moha)",
    puja_benefit: "चारित्र मोहनीय कर्म की निर्जरा, वैराग्य और समता भाव की जागृति",
    mantra: "ॐ ह्रीं श्रीसुपार्श्वनाथजिनेन्द्राय नमः", stotra: "Suparshva Jinastavan"
  },
  {
    id: 8, name: "Chandraprabhu", hindi_name: "चन्द्रप्रभु",
    father: "Mahasena", mother: "Lakshmana", birth_place: "चन्द्रपुर",
    birth_nakshatra: "Anuradha", birth_rashi: "Vrischika (Scorpio)",
    birth_tithi: "Pausha Krishna 11", nirvana_place: "शिखरजी",
    varna: "White", hindi_varna: "श्वेत (सफ़ेद)",
    symbol: "Crescent Moon", hindi_symbol: "चन्द्र (अर्धचन्द्र)",
    height: "150 धनुष", lifespan: "10 लाख पूर्व",
    yaksha: "Ajita", yakshini: "Manovega",
    tree: "Naga", karma_addressed: "Darshanavaraniya (chakshu darshan)",
    puja_benefit: "दर्शनावरण कर्म की निर्जरा, आत्म-प्रकाश की प्राप्ति हेतु निमित्त",
    mantra: "ॐ ह्रीं श्रीचन्द्रप्रभुजिनेन्द्राय नमः", stotra: "Chandraprabha Jinastavan"
  },
  {
    id: 9, name: "Suvidhinatha", hindi_name: "सुविधिनाथ", aka: "Pushpadanta",
    father: "Sugriva", mother: "Rama", birth_place: "काकंदी",
    birth_nakshatra: "Mula", birth_rashi: "Dhanu (Sagittarius)",
    birth_tithi: "Margashirsha Shukla 1", nirvana_place: "शिखरजी",
    varna: "White", hindi_varna: "श्वेत",
    symbol: "Crocodile", hindi_symbol: "मकर (घड़ियाल)",
    height: "100 धनुष", lifespan: "2 लाख पूर्व",
    yaksha: "Brahma", yakshini: "Kali",
    tree: "अक्ष (बहेड़ा)", karma_addressed: "Gyanavaraniya (sarvavadhi gyan)",
    puja_benefit: "ज्ञानवरण कर्म के क्षयोपशम, आत्मिक अंतर्ज्ञान में निमित्त",
    mantra: "ॐ ह्रीं श्रीसुविधिनाथजिनेन्द्राय नमः", stotra: "Suvdhinath Jinastavan"
  },
  {
    id: 10, name: "Shitalanatha", hindi_name: "शीतलनाथ",
    father: "Dridharatha", mother: "Nanda", birth_place: "भद्रपुर",
    birth_nakshatra: "Purva Ashadha", birth_rashi: "Dhanu (Sagittarius)",
    birth_tithi: "Magha Krishna 12", nirvana_place: "शिखरजी",
    varna: "Golden", hindi_varna: "सुवर्ण",
    symbol: "Swastika", hindi_symbol: "स्वस्तिक",
    height: "90 धनुष", lifespan: "1 लाख पूर्व",
    yaksha: "Brahmeshvara", yakshini: "Jvalamalini",
    tree: "धूलीशाल", karma_addressed: "Antaraya (labha-antaraya)",
    puja_benefit: "लाभ-अंतराय कर्म के क्षयोपशम, साधना में स्थिरता हेतु निमित्त",
    mantra: "ॐ ह्रीं श्रीशीतलनाथजिनेन्द्राय नमः", stotra: "Shitala Jinastavan"
  },
  {
    id: 11, name: "Shreyansanatha", hindi_name: "श्रेयांसनाथ",
    father: "Vishnuraja", mother: "Venushri", birth_place: "सिंहपुरी",
    birth_nakshatra: "Shravana", birth_rashi: "Makara (Capricorn)",
    birth_tithi: "Phalguna Krishna 11", nirvana_place: "शिखरजी",
    varna: "Golden", hindi_varna: "सुवर्ण",
    symbol: "Rhinoceros", hindi_symbol: "गैंडा",
    height: "80 धनुष", lifespan: "84 लाख वर्ष",
    yaksha: "Kumara", yakshini: "Mahakali",
    tree: "Tanduka", karma_addressed: "Gyanavaraniya (shrutan gyan)",
    puja_benefit: "श्रुतज्ञानावरण कर्म के क्षयोपशम, शास्त्र स्वाध्याय में विशुद्धि हेतु निमित्त",
    mantra: "ॐ ह्रीं श्रीश्रेयांसनाथजिनेन्द्राय नमः", stotra: "Shreyansa Jinastavan"
  },
  {
    id: 12, name: "Vasupujya", hindi_name: "वासुपूज्य",
    father: "Vasupujya Sr.", mother: "Vijaya", birth_place: "चम्पापुरी",
    // Was Shatabhisha, the Padmapurana / Harivamshapurana variant. Tiloyapannatti
    // gives Vishakha for birth, diksha AND kevala alike. Source: TLP-1 4/526-549 via references/extracted/TLP-1__tirthankara_kalyanaka_nakshatras.md
    birth_nakshatra: "Vishakha", birth_rashi: "Tula (Libra)",
    birth_tithi: "Phalguna Krishna 14", nirvana_place: "चम्पापुरी (जन्मस्थान पर ही निर्वाण)",
    varna: "Red", hindi_varna: "लाल (रक्त)",
    symbol: "Buffalo", hindi_symbol: "भैंसा (महिष)",
    height: "70 धनुष", lifespan: "72 लाख वर्ष",
    yaksha: "Shanmukha", yakshini: "Gauri",
    tree: "Patala", karma_addressed: "Vedaniya (asata vedaniya)",
    puja_benefit: "असाता वेदनीय कर्म के उदय को समता से सहने का आत्मबल",
    mantra: "ॐ ह्रीं श्रीवासुपूज्यजिनेन्द्राय नमः", stotra: "Vasupujya Jinastavan"
  },
  {
    id: 13, name: "Vimalanatha", hindi_name: "विमलनाथ",
    father: "Kritavarma", mother: "Jayashyama", birth_place: "कम्पिल्यपुर",
    birth_nakshatra: "Purva Bhadrapada", birth_rashi: "Meena (Pisces)",
    birth_tithi: "Magha Shukla 4", nirvana_place: "शिखरजी",
    varna: "Golden", hindi_varna: "सुवर्ण",
    symbol: "Boar", hindi_symbol: "सूअर (वराह)",
    height: "60 धनुष", lifespan: "60 लाख वर्ष",
    yaksha: "Patala", yakshini: "Gandhari",
    tree: "Jambu", karma_addressed: "Darshanavaraniya",
    puja_benefit: "दर्शन मोह और दर्शनावरण की निर्जरा, आत्मिक निर्मलता की वृद्धि",
    mantra: "ॐ ह्रीं श्रीविमलनाथजिनेन्द्राय नमः", stotra: "Vimala Jinastavan"
  },
  {
    id: 14, name: "Anantanatha", hindi_name: "अनन्तनाथ",
    father: "Simhasena", mother: "Sarvashyama", birth_place: "अयोध्या",
    birth_nakshatra: "Revati", birth_rashi: "Meena (Pisces)",
    birth_tithi: "Jyeshtha Krishna 12", nirvana_place: "शिखरजी",
    varna: "Golden", hindi_varna: "सुवर्ण",
    symbol: "Porcupine", hindi_symbol: "साही",
    height: "50 धनुष", lifespan: "30 लाख वर्ष",
    yaksha: "Kinnara", yakshini: "Vairoti",
    tree: "पीपल", karma_addressed: "Mohaniya",
    puja_benefit: "संसार से वैराग्य की उत्पत्ति, मोहनीय कर्म के क्षय में निमित्त",
    mantra: "ॐ ह्रीं श्रीअनन्तनाथजिनेन्द्राय नमः", stotra: "Ananta Jinastavan"
  },
  {
    id: 15, name: "Dharmanatha", hindi_name: "धर्मनाथ",
    father: "Bhanu", mother: "Suvrata", birth_place: "रत्नपुरी",
    birth_nakshatra: "Pushya", birth_rashi: "Karkata (Cancer)",
    birth_tithi: "Magha Shukla 13", nirvana_place: "शिखरजी",
    varna: "Golden", hindi_varna: "सुवर्ण",
    symbol: "Vajra", hindi_symbol: "वज्र",
    height: "45 धनुष", lifespan: "10 लाख वर्ष",
    yaksha: "Kimpurusha", yakshini: "Solasa (Anantamati)",
    tree: "Dadhiparna", karma_addressed: "Charitra Mohaniya",
    puja_benefit: "धर्म में स्थिरता, चारित्र मोहनीय कर्म की निर्जरा में सहायक",
    mantra: "ॐ ह्रीं श्रीधर्मनाथजिनेन्द्राय नमः", stotra: "Dharmanath Jinastavan"
  },
  {
    id: 16, name: "Shantinatha", hindi_name: "शान्तिनाथ",
    father: "Vishvasena", mother: "Aira", birth_place: "हस्तिनापुर",
    birth_nakshatra: "Bharani", birth_rashi: "Mesha (Aries)",
    birth_tithi: "Jyeshtha Krishna 14", nirvana_place: "शिखरजी",
    varna: "Golden", hindi_varna: "सुवर्ण",
    symbol: "Deer", hindi_symbol: "हिरण (मृग)",
    height: "40 धनुष", lifespan: "1 लाख वर्ष",
    yaksha: "Garuda", yakshini: "Manasi",
    tree: "Nandi", karma_addressed: "Mohaniya (krodha shaman)",
    puja_benefit: "क्रोध कषाय का उपशम, आत्मा में शांति स्वरूप की जागृति",
    mantra: "ॐ ह्रीं श्रीशान्तिनाथजिनेन्द्राय नमः", stotra: "Shantinath Stavana",
    notes: "चक्रवर्ती सम्राट भी। उनका स्मरण मन को शान्ति की ओर ले जाता है।"
  },
  {
    id: 17, name: "Kunthunatha", hindi_name: "कुन्थुनाथ",
    father: "Surasena", mother: "Shrimati", birth_place: "हस्तिनापुर",
    birth_nakshatra: "Krittika", birth_rashi: "Mesha (Aries)",
    birth_tithi: "Vaishakha Shukla 1", nirvana_place: "शिखरजी",
    varna: "Golden", hindi_varna: "सुवर्ण",
    symbol: "Goat", hindi_symbol: "बकरा (अज)",
    height: "35 धनुष", lifespan: "95,000 वर्ष",
    yaksha: "Gandharva", yakshini: "Mahamanasi",
    tree: "तिलक", karma_addressed: "Gyanavaraniya",
    puja_benefit: "सूक्ष्म ज्ञान की प्राप्ति, अज्ञानता का शमन",
    mantra: "ॐ ह्रीं श्रीकुन्थुनाथजिनेन्द्राय नमः", stotra: "Kunthunath Jinastavan"
  },
  {
    id: 18, name: "Aranatha", hindi_name: "अरनाथ",
    father: "Sudarshana", mother: "Mitrasena", birth_place: "हस्तिनापुर",
    // Was Revati, which no source gives as Aranatha's BIRTH nakshatra — Revati
    // is his diksha and kevala nakshatra in Tiloyapannatti, so the earlier value
    // was a column slip. Birth is Rohini (Mahapurana: Pushya). Source: TLP-1 4/526-549 via references/extracted/TLP-1__tirthankara_kalyanaka_nakshatras.md
    birth_nakshatra: "Rohini", birth_rashi: "Vrishabha (Taurus)",
    birth_tithi: "Margashirsha Shukla 14", nirvana_place: "शिखरजी",
    varna: "Golden", hindi_varna: "सुवर्ण",
    symbol: "Fish", hindi_symbol: "मछली (मत्स्य)",
    height: "30 धनुष", lifespan: "84,000 वर्ष",
    yaksha: "Kubera", yakshini: "Jaya",
    tree: "Amba (Mango)", karma_addressed: "Ayushya karma",
    puja_benefit: "आयुष्य कर्म के उदय में समभाव, संयमपूर्ण जीवन की प्रेरणा",
    mantra: "ॐ ह्रीं श्रीअरनाथजिनेन्द्राय नमः", stotra: "Aranath Jinastavan"
  },
  {
    id: 19, name: "Mallinatha", hindi_name: "मल्लिनाथ",
    father: "Kumbharaja", mother: "Prabhavati", birth_place: "मिथिला",
    // Was Purva Ashadha, which no source supports. All four Digambar texts in
    // the comparison — Tiloyapannatti, Padmapurana, Harivamshapurana, Mahapurana —
    // agree on Ashvini, for birth, diksha and kevala. Source: TLP-1 4/526-549 via references/extracted/TLP-1__tirthankara_kalyanaka_nakshatras.md
    birth_nakshatra: "Ashvini", birth_rashi: "Mesha (Aries)",
    birth_tithi: "Margashirsha Shukla 11", nirvana_place: "शिखरजी",
    varna: "Golden", hindi_varna: "सुवर्ण",
    symbol: "Kalasha", hindi_symbol: "कलश",
    height: "25 धनुष", lifespan: "55,000 वर्ष",
    yaksha: "Varuna", yakshini: "Vijaya",
    tree: "Ashoka", karma_addressed: "Gotra karma",
    puja_benefit: "नीच गोत्र कर्म की निर्जरा, मान कषाय का शमन",
    mantra: "ॐ ह्रीं श्रीमल्लिनाथजिनेन्द्राय नमः", stotra: "Mallinath Jinastavan",
    notes: "दिगम्बर परंपरा: मल्लिनाथ पुरुष हैं (श्वेताम्बर से भिन्न)।"
  },
  {
    id: 20, name: "Munisuvrata", hindi_name: "मुनिसुव्रत",
    father: "Sumitraraja", mother: "Padmavati", birth_place: "राजगृह",
    birth_nakshatra: "Shravana", birth_rashi: "Makara (Capricorn)",
    birth_tithi: "Vaishakha Krishna 12", nirvana_place: "शिखरजी",
    varna: "Black", hindi_varna: "श्याम (काला)",
    symbol: "Tortoise", hindi_symbol: "कछुआ (कूर्म)",
    height: "20 धनुष", lifespan: "30,000 वर्ष",
    yaksha: "Bhrikuti", yakshini: "Aparajita",
    tree: "Champaka", karma_addressed: "Charitra Mohaniya",
    puja_benefit: "इंद्रिय निग्रह की शक्ति, चारित्र मोहनीय कर्म के शमन में निमित्त",
    mantra: "ॐ ह्रीं श्रीमुनिसुव्रतजिनेन्द्राय नमः", stotra: "Munisuvrata Jinastavan"
  },
  {
    id: 21, name: "Naminatha", hindi_name: "नमिनाथ",
    father: "Vijaya", mother: "Vaprila", birth_place: "मिथिला",
    birth_nakshatra: "Ashvini", birth_rashi: "Mesha (Aries)",
    birth_tithi: "Ashadha Krishna 10", nirvana_place: "शिखरजी (सम्मेद शिखर)",
    varna: "Golden", hindi_varna: "सुवर्ण",
    symbol: "Blue Water Lily", hindi_symbol: "नीलकमल",
    height: "15 धनुष", lifespan: "10,000 वर्ष",
    yaksha: "Gomedha", yakshini: "Bahurupini",
    tree: "Bakula", karma_addressed: "Darshanavaraniya",
    puja_benefit: "माया कषाय का नाश, सम्यक् दर्शन की उत्पत्ति हेतु निमित्त",
    mantra: "ॐ ह्रीं श्रीनमिनाथजिनेन्द्राय नमः", stotra: "Naminath Jinastavan"
  },
  {
    id: 22, name: "Neminatha", hindi_name: "नेमिनाथ", aka: "Aristanemi",
    father: "Samudravijaya", mother: "Shivadevi", birth_place: "सौरिपुर (द्वारका)",
    birth_nakshatra: "Chitra", birth_rashi: "Kanya / Tula",
    birth_tithi: "Shravana Shukla 6", nirvana_place: "गिरनार (उज्जयंत पर्वत)",
    varna: "Black", hindi_varna: "श्याम (काला)",
    symbol: "Conch", hindi_symbol: "शंख",
    height: "10 धनुष", lifespan: "1,000 वर्ष",
    yaksha: "Parshva", yakshini: "Kushmandi",
    tree: "मेषशृंग", karma_addressed: "Mohaniya (vairagya)",
    puja_benefit: "प्राणी मात्र पर दया भाव, राग-द्वेष का शमन, वैराग्य की दृढ़ता",
    mantra: "ॐ ह्रीं श्रीनेमिनाथजिनेन्द्राय नमः", stotra: "Neminath Jinastavan",
    notes: "कृष्ण के चचेरे भाई। अपने विवाह पर ही त्याग किया। पशु कल्याण के संरक्षक।"
  },
  {
    id: 23, name: "Parshvanatha", hindi_name: "पार्श्वनाथ",
    father: "Ashvasena", mother: "Varmila", birth_place: "वाराणसी (काशी)",
    birth_nakshatra: "Vishakha", birth_rashi: "Tula (Libra)",
    birth_tithi: "Pausha Krishna 11", nirvana_place: "शिखरजी (सम्मेद शिखर)",
    varna: "Green", hindi_varna: "हरित (हरा)",
    symbol: "Serpent", hindi_symbol: "नाग (साँप)",
    height: "9 हाथ", lifespan: "100 वर्ष",
    yaksha: "Matanga", yakshini: "Padmavati",
    tree: "धव", karma_addressed: "सभी 4 घाति कर्म, विशेषतः मोहनीय",
    puja_benefit: "उपसर्गों में समता धारण करने की शक्ति, मोहनीय कर्म की तीव्र निर्जरा",
    mantra: "ॐ ह्रीं श्रीपार्श्वनाथजिनेन्द्राय नमः", stotra: "Parshvanath Stavana, Parshvanath Ashtaka",
    notes: "23वें तीर्थंकर। ऐतिहासिक व्यक्तित्व ~872–772 ई.पू.। महावीर के बाद सर्वाधिक पूजनीय।"
  },
  {
    id: 24, name: "Mahavira", hindi_name: "महावीर स्वामी", aka: "Vardhamana, Vira, Ativira",
    father: "Siddhartha Raja", mother: "Priyakarini (Trishala)",
    birth_place: "कुण्डग्राम (वैशाली, बिहार)",
    birth_nakshatra: "Uttara Phalguni", birth_rashi: "Kanya (Virgo)",
    birth_tithi: "Chaitra Shukla 13", nirvana_place: "पावापुरी (बिहार)",
    varna: "Golden", hindi_varna: "सुवर्ण (पीतांबर)",
    symbol: "Lion", hindi_symbol: "सिंह",
    height: "7 हाथ", lifespan: "72 वर्ष",
    yaksha: "Guhyaka", yakshini: "Siddhayini",
    tree: "शाल", karma_addressed: "सभी 8 कर्म — सर्व कर्म विजेता",
    puja_benefit: "सर्व कर्मों की निर्जरा, मोक्ष मार्ग में अप्रतिहत गति हेतु निमित्त",
    mantra: "ॐ ह्रीं श्रीमहावीरजिनेन्द्राय नमः",
    stotra: "Mahavira Stavana",
    notes: "24वें और अंतिम तीर्थंकर। उनके निर्वाण के 3 वर्ष 8.5 माह बाद पंचम काल (5वाँ अरा) प्रारंभ हुआ।"
  }
];

export function getTirthankaraByNakshatra(nakshatra: string): Tirthankara[] {
  return TIRTHANKARAS.filter(t =>
    t.birth_nakshatra.toLowerCase().replace(/\s+/g, ' ') === nakshatra.toLowerCase().replace(/\s+/g, ' ')
  );
}

// ─── Panch Kalyanaka database (blueprint-v3 §4) ──────────────────────────────
// Every date is given by at least one of: Tiloyapannatti 4, Harivamshapurana 60,
// Mahapurana/Uttarapurana (through the JainKosh Tirthankara table), or the
// Digambar kalyanak calendar EOJ-2024. 26 dates that none of them gives were
// replaced on 2026-12-27. Where texts differ, the reading kept in Digambar
// calendars is used and the others are listed in KALYANAK_VARIANTS.
// check-calendar fails the build on a date with no source.
// Source: references/golden/kalyanak-sources.json
export interface PanchKalyanaka {
  id: number;
  name: string;
  garbha: string;   // गर्भ कल्याणक
  janma: string;    // जन्म कल्याणक
  tap: string;      // तप (दीक्षा) कल्याणक
  jnan: string;     // ज्ञान (केवलज्ञान) कल्याणक
  moksha: string;   // मोक्ष (निर्वाण) कल्याणक
}

export const PANCH_KALYANAKAS: PanchKalyanaka[] = [
  { id: 1,  name: 'Adinatha',       garbha: 'Ashadha K2',      janma: 'Chaitra K9',        tap: 'Chaitra K9',         jnan: 'Phalguna K11',      moksha: 'Magha K14' },
  { id: 2,  name: 'Ajitnath',       garbha: 'Jyeshtha K30',    janma: 'Magha S10',         tap: 'Magha S9',          jnan: 'Pausha S11',        moksha: 'Chaitra S5' },
  { id: 3,  name: 'Sambhavanath',   garbha: 'Phalguna S8',     janma: 'Kartika S15',       tap: 'Margashirsha S15',   jnan: 'Kartika K4',        moksha: 'Chaitra S6' },
  { id: 4,  name: 'Abhinandananatha',garbha: 'Vaishakha S6',   janma: 'Magha S12',         tap: 'Magha S12',          jnan: 'Pausha S14',        moksha: 'Vaishakha S6' },
  { id: 5,  name: 'Sumatinatha',    garbha: 'Shravana S2',   janma: 'Chaitra S11',       tap: 'Vaishakha S9',      jnan: 'Chaitra S11',       moksha: 'Chaitra S11' },
  { id: 6,  name: 'Padmaprabhu',    garbha: 'Magha K6',        janma: 'Kartika K13',       tap: 'Kartika K13',        jnan: 'Chaitra S15',       moksha: 'Phalguna K4' },
  { id: 7,  name: 'Suparshvanatha', garbha: 'Bhadrapada S6',   janma: 'Jyeshtha S12',      tap: 'Jyeshtha S12',       jnan: 'Phalguna K7',       moksha: 'Phalguna K6' },
  { id: 8,  name: 'Chandraprabhu',  garbha: 'Chaitra K5',      janma: 'Pausha K11',        tap: 'Pausha K11',         jnan: 'Phalguna K7',       moksha: 'Phalguna S7' },
  { id: 9,  name: 'Pushpadanta',    garbha: 'Phalguna K9',     janma: 'Margashirsha S1',   tap: 'Margashirsha S1',    jnan: 'Kartika S2',        moksha: 'Bhadrapada S8' },
  { id: 10, name: 'Shitalanatha',   garbha: 'Chaitra K8',    janma: 'Magha K12',         tap: 'Margashirsha K12',          jnan: 'Pausha K14',        moksha: 'Ashvina S8' },
  { id: 11, name: 'Shreyansanatha', garbha: 'Jyeshtha K6',     janma: 'Phalguna K11',      tap: 'Phalguna K11',       jnan: 'Magha K30',         moksha: 'Shravana S15' },
  { id: 12, name: 'Vasupujya',      garbha: 'Ashadha K6',     janma: 'Phalguna K14',      tap: 'Phalguna K14',       jnan: 'Magha S2',          moksha: 'Bhadrapada S14' },
  { id: 13, name: 'Vimalanatha',    garbha: 'Jyeshtha K10',    janma: 'Magha S4',          tap: 'Magha S4',           jnan: 'Magha S6',          moksha: 'Ashadha K8' },
  { id: 14, name: 'Anantanatha',    garbha: 'Kartika K1',      janma: 'Jyeshtha K12',      tap: 'Jyeshtha K12',       jnan: 'Chaitra K30',       moksha: 'Chaitra K30' },
  { id: 15, name: 'Dharmanatha',    garbha: 'Vaishakha S13',    janma: 'Magha S13',         tap: 'Magha S13',          jnan: 'Pausha S15',        moksha: 'Jyeshtha S4' },
  { id: 16, name: 'Shantinatha',    garbha: 'Bhadrapada K7',   janma: 'Jyeshtha K14',      tap: 'Jyeshtha K14',       jnan: 'Pausha S10',  moksha: 'Jyeshtha K14' },
  { id: 17, name: 'Kunthunatha',    garbha: 'Shravana K10',    janma: 'Vaishakha S1',      tap: 'Vaishakha S1',       jnan: 'Chaitra S3',        moksha: 'Vaishakha S1' },
  { id: 18, name: 'Aranatha',       garbha: 'Phalguna K3',      janma: 'Margashirsha S14',  tap: 'Margashirsha S10',   jnan: 'Kartika S12',       moksha: 'Chaitra K30' },
  { id: 19, name: 'Mallinatha',     garbha: 'Chaitra S1',      janma: 'Margashirsha S11',  tap: 'Margashirsha S11',   jnan: 'Pausha K2',         moksha: 'Phalguna K5' },
  { id: 20, name: 'Munisuvrata',    garbha: 'Shravana K2',      janma: 'Vaishakha K12',     tap: 'Vaishakha K10',      jnan: 'Vaishakha K9',      moksha: 'Phalguna K12' },
  { id: 21, name: 'Naminatha',      garbha: 'Ashvina K2',      janma: 'Ashadha K10',       tap: 'Ashadha K10',        jnan: 'Margashirsha S11',  moksha: 'Vaishakha K14' },
  { id: 22, name: 'Neminatha',      garbha: 'Kartika S6',      janma: 'Shravana S6',       tap: 'Shravana S6',        jnan: 'Ashvina S1',        moksha: 'Ashadha S7' },
  { id: 23, name: 'Parshvanatha',   garbha: 'Vaishakha K2',    janma: 'Pausha K11',        tap: 'Pausha K11',         jnan: 'Chaitra K4',        moksha: 'Shravana S7' },
  { id: 24, name: 'Mahavira',       garbha: 'Ashadha S6',      janma: 'Chaitra S13',       tap: 'Margashirsha K10',        jnan: 'Vaishakha S10',     moksha: 'Kartika K30 (Deepavali)' }
];

/**
 * Readings in other Digambar texts, keyed `<tirthankara id>-<kalyanak>`. Shown
 * beside the date so a reader whose book differs can see why.
 * Source: references/golden/kalyanak-sources.json (JainKosh Tirthankara table).
 */
export const KALYANAK_VARIANTS: Record<string, string> = {
  '2-jnan': 'तिलोयपण्णत्ति: पौष शुक्ल १४; हरिवंशपुराण: फाल्गुन कृष्ण ११',
  '3-janma': 'तिलोयपण्णत्ति, हरिवंशपुराण: मार्गशीर्ष शुक्ल १५',
  '3-jnan': 'तिलोयपण्णत्ति, हरिवंशपुराण: कार्तिक कृष्ण ५',
  '4-jnan': 'तिलोयपण्णत्ति: कार्तिक शुक्ल ५; हरिवंशपुराण: पौष शुक्ल १५',
  '4-moksha': 'तिलोयपण्णत्ति, हरिवंशपुराण: वैशाख शुक्ल ७',
  '5-janma': 'तिलोयपण्णत्ति, हरिवंशपुराण: श्रावण शुक्ल ११',
  '5-jnan': 'तिलोयपण्णत्ति: पौष शुक्ल १५; हरिवंशपुराण: चैत्र शुक्ल १०',
  '5-moksha': 'तिलोयपण्णत्ति, हरिवंशपुराण: चैत्र शुक्ल १०',
  '6-janma': 'तिलोयपण्णत्ति: आश्विन कृष्ण १३',
  '6-jnan': 'तिलोयपण्णत्ति: वैशाख शुक्ल १०; हरिवंशपुराण: चैत्र शुक्ल १०',
  '7-jnan': 'उत्तरपुराण: फाल्गुन कृष्ण ६',
  '7-moksha': 'उत्तरपुराण: फाल्गुन शुक्ल ७',
  '8-moksha': 'तिलोयपण्णत्ति, हरिवंशपुराण: भाद्रपद शुक्ल ७',
  '9-tap': 'तिलोयपण्णत्ति: पौष शुक्ल ११',
  '9-jnan': 'तिलोयपण्णत्ति, हरिवंशपुराण: कार्तिक शुक्ल ३',
  '9-moksha': 'तिलोयपण्णत्ति: आश्विन शुक्ल ८',
  '10-moksha': 'तिलोयपण्णत्ति: कार्तिक शुक्ल ५; हरिवंशपुराण: आश्विन शुक्ल ५',
  '12-janma': 'तिलोयपण्णत्ति: फाल्गुन शुक्ल १४',
  '12-moksha': 'तिलोयपण्णत्ति, हरिवंशपुराण: फाल्गुन कृष्ण ५',
  '13-janma': 'तिलोयपण्णत्ति, हरिवंशपुराण: माघ शुक्ल १४',
  '13-jnan': 'तिलोयपण्णत्ति, हरिवंशपुराण: पौष शुक्ल १०',
  '13-moksha': 'तिलोयपण्णत्ति, हरिवंशपुराण, उत्तरपुराण: आषाढ़ शुक्ल ८',
  '15-tap': 'तिलोयपण्णत्ति: भाद्रपद शुक्ल १३',
  '15-moksha': 'तिलोयपण्णत्ति: ज्येष्ठ कृष्ण १४',
  '16-janma': 'तिलोयपण्णत्ति: ज्येष्ठ शुक्ल १२',
  '16-tap': 'हरिवंशपुराण: ज्येष्ठ कृष्ण १३',
  '16-jnan': 'तिलोयपण्णत्ति, हरिवंशपुराण: पौष शुक्ल ११',
  '19-tap': 'हरिवंशपुराण: मार्गशीर्ष शुक्ल १',
  '19-jnan': 'तिलोयपण्णत्ति, हरिवंशपुराण: फाल्गुन कृष्ण १२; उत्तरपुराण: मार्गशीर्ष शुक्ल ११',
  '19-moksha': 'उत्तरपुराण: फाल्गुन शुक्ल ७',
  '20-janma': 'तिलोयपण्णत्ति: आश्विन शुक्ल १२; हरिवंशपुराण: माघ कृष्ण १२',
  '20-tap': 'हरिवंशपुराण: श्रावण शुक्ल ७; हरिवंशपुराण: वैशाख कृष्ण ९',
  '20-jnan': 'तिलोयपण्णत्ति: फाल्गुन कृष्ण ६; हरिवंशपुराण: मार्गशीर्ष शुक्ल ५; उत्तरपुराण: चैत्र कृष्ण १०',
  '20-moksha': 'हरिवंशपुराण, उत्तरपुराण: माघ शुक्ल १३',
  '21-janma': 'तिलोयपण्णत्ति: आषाढ़ शुक्ल १०',
  '21-tap': 'हरिवंशपुराण: श्रावण शुक्ल ४',
  '21-jnan': 'तिलोयपण्णत्ति, हरिवंशपुराण: चैत्र शुक्ल ३',
  '22-janma': 'तिलोयपण्णत्ति, हरिवंशपुराण: वैशाख शुक्ल १३',
  '22-tap': 'तिलोयपण्णत्ति: माघ शुक्ल ११',
  '22-jnan': 'उत्तरपुराण: आश्विन कृष्ण १',
  '22-moksha': 'तिलोयपण्णत्ति: आषाढ़ कृष्ण ८; हरिवंशपुराण: आषाढ़ शुक्ल ८',
  '23-jnan': 'उत्तरपुराण: चैत्र कृष्ण १३',
};

const KALYANAK_MONTH_MAP: Record<string, string> = {
  'चैत्र': 'Chaitra',
  'वैशाख': 'Vaishakha',
  'ज्येष्ठ': 'Jyeshtha',
  'आषाढ़': 'Ashadha',
  'श्रावण': 'Shravana',
  'भाद्रपद': 'Bhadrapada',
  'आश्विन': 'Ashvina',
  'कार्तिक': 'Kartika',
  'मार्गशीर्ष': 'Margashirsha',
  'पौष': 'Pausha',
  'माघ': 'Magha',
  'फाल्गुन': 'Phalguna'
};

export interface KalyanakMatch {
  id: number;
  tirthankara: string;
  eventHindi: string;
  variantHindi?: string;
}

/**
 * Find kalyanaka anniversaries matching a lunar date.
 * @param month  Hindi masa, e.g. 'चैत्र'
 * @param paksha 'शुक्ल' | 'कृष्ण'
 * @param tithiNum 1-15 within the paksha; krishna 15 is Amavasya
 */
export function getKalyanakasForTithi(month: string, paksha: string, tithiNum: number): KalyanakMatch[] {
  const monthEn = KALYANAK_MONTH_MAP[month.trim()];
  if (!monthEn) return [];
  const pakshaCode = paksha.includes('शुक्ल') ? 'S' : 'K';
  // The table writes Amavasya as K30; a panchang gives it as krishna 15.
  const t = pakshaCode === 'K' && tithiNum >= 15 ? 30 : tithiNum;

  const out: KalyanakMatch[] = [];
  const events: [keyof PanchKalyanaka, string][] = [
    ['garbha', 'गर्भ कल्याणक'], ['janma', 'जन्म कल्याणक'], ['tap', 'तप कल्याणक'],
    ['jnan', 'ज्ञान कल्याणक'], ['moksha', 'मोक्ष कल्याणक']
  ];
  for (const pk of PANCH_KALYANAKAS) {
    for (const [key, label] of events) {
      const m = String(pk[key]).match(/^([A-Za-z]+)\s+([KS])(\d+)/);
      if (!m) continue;
      if (m[1] === monthEn && m[2] === pakshaCode && parseInt(m[3], 10) === t) {
        out.push({ id: pk.id, tirthankara: pk.name, eventHindi: label, variantHindi: KALYANAK_VARIANTS[`${pk.id}-${key}`] });
      }
    }
  }
  return out;
}
