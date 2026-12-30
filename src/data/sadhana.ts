import { KARMA_UDAYA, type KarmaUdayaPrinciple } from './karmaUdaya';

// Practice for each of the eight karmas.
//
// Source: read on 2026-12-29 and 30.
//  - Mantras: the Karma-dahan vrat-katha (jainender-vrat-katha, Marathi, no. 91),
//    encyclopediaofjainism.com, one mantra per karma, 108 times. The page prints
//    four words faultily: सिद्धादिपतये in the mohaniya mantra, चतुविधायुः in the
//    ayu one, त्रिनवविविध in the naam one. They are set right here from the other
//    mantras and the count of 93 naam prakritis. The same page prescribes
//    panchamrit and yaksha worship, which this app leaves out (rule 5, D17).
//  - What binds each karma, and so what to leave: Tattvarthasutra 6/10-27.
//  - Tirthankara and days: the eight karma-nivaran vrat-kathas, nos. 176-183 of the
//    same collection. It fasts for vedaniya on the eleventh tithi; the app keeps
//    ashtami and chaturdashi there (rule 6).
//  - The three times of recitation: Kartikeyanupreksha 354, Anagara Dharmamrita 8/79.
//
// This app's own: the morning and evening rules, which turn each sutra into one
// daily act. Until 2026-12-29 this table named a Parameshthi or Tirthankara, a
// yantra, a bead, a weekday and a count of 21 or 27 for each karma. No text read
// gives any of those, and two lines it called Bhaktamar 29 and 35 are not in it.

export interface KarmaSadhana {
  karmaEn: string;
  karmaHindi: string;
  isGhatiya: boolean;
  dailyManifestation: string;
  samanyaUpaya: string;
  visheshUpaya: string;
  pratahNiyam: string;
  saayamNiyam: string;
  primaryMantra: { text: string; meaning: string; count: number; timing: string; karmaEffect: string };
  /** The sutra on what brings this karma in. */
  sutra: { name: string; text: string; meaning: string; timing: string };
  puja: { name: string; tirthankara: string; vidhi: string; benefit: string; tithi: string };
  tapasya: { name: string; description: string; tithi: string };
}

export interface DashaSadhana {
  lord: string;
  lord_hindi: string;
  nature_description: string;
  dashaEffect: string;
  dashaSadhana: string;
  bestTithi: string;
}

// The parva table lives in jainFestivals.ts.
export { JAIN_ANNUAL_FESTIVALS, type JainFestival } from './jainFestivals';

interface PracticeRow {
  karmaEn: string; karmaHindi: string; isGhatiya: boolean; dailyManifestation: string;
  mantra: string; freeFrom: string; sutraNo: string; sutra: string; sutraMeaning: string;
  morning: string; evening: string; general: string; tirthankara: string; vratDays: string;
}

const ALL_KARMAS = 'Sarva karma kshay';

function practice(r: PracticeRow): KarmaSadhana {
  const whole = r.karmaEn === ALL_KARMAS;
  const vrat = whole ? 'कर्मदहन व्रत' : `${r.karmaHindi} कर्म निवारण व्रत`;
  return {
    karmaEn: r.karmaEn, karmaHindi: r.karmaHindi, isGhatiya: r.isGhatiya, dailyManifestation: r.dailyManifestation,
    samanyaUpaya: r.general,
    visheshUpaya: `व्रत के दिन "${r.mantra}" 108 बार और णमोकार 108 बार पढ़ें, और शक्ति अनुसार उपवास या एकासन करें।`,
    pratahNiyam: r.morning,
    saayamNiyam: r.evening,
    primaryMantra: {
      text: r.mantra,
      meaning: `${r.freeFrom} से रहित सिद्ध भगवान को नमस्कार।`,
      count: 108,
      timing: 'सुबह, दोपहर या शाम की सामायिक के समय',
      karmaEffect: `जाप में सिद्ध भगवान को इसी कर्म से रहित देखकर नमस्कार है। ${r.sutraMeaning}`,
    },
    sutra: { name: `तत्त्वार्थसूत्र ${r.sutraNo}`, text: r.sutra, meaning: r.sutraMeaning, timing: 'दिन में 1 बार, अर्थ सहित, शाम को' },
    puja: {
      name: whole ? 'सिद्ध भगवान की पूजा' : `${vrat} की पूजा`,
      tirthankara: whole ? 'सिद्ध भगवान' : `श्री ${r.tirthankara} भगवान`,
      vidhi: 'मन्दिर की तीन प्रदक्षिणा दें, नमस्कार करें, प्रासुक जल से अभिषेक करें, अष्टद्रव्य से पूजा करें, फिर 108 बार मंत्र और 108 बार णमोकार पढ़ें।',
      benefit: 'यह पूजा इस कर्म के कारणों से बचने का संकल्प है। फल भावों से है, गारंटी नहीं।',
      tithi: r.vratDays,
    },
    tapasya: {
      name: vrat,
      description: 'एक दिन पहले एक बार भोजन। व्रत के दिन शक्ति अनुसार उपवास या एकासन। अगले दिन पूजा और दान के बाद पारणा। रोग, गर्भ या दवा की स्थिति में पहले चिकित्सक से पूछें।',
      tithi: r.vratDays,
    },
  };
}

export const KARMA_SADHANA: Record<string, KarmaSadhana> = {
  Gyanavaraniya: practice({
    karmaEn: 'Gyanavaraniya', karmaHindi: 'ज्ञानावरणीय', isGhatiya: true,
    dailyManifestation: 'पढ़ा हुआ याद न रहना, ध्यान का मोबाइल या मनोरंजन की ओर खिंच जाना, समझ में देर लगना।',
    mantra: 'ॐ ह्रीं अर्हं पंचविध ज्ञानावरणीय कर्मरहिताय श्रीसिद्धाधिपतये नमः स्वाहा',
    freeFrom: 'पाँच प्रकार के ज्ञानावरणीय कर्म',
    sutraNo: '6/10',
    sutra: 'तत्प्रदोषनिह्नवमात्सर्यान्तरायासादनोपघाता ज्ञानदर्शनावरणयोः',
    sutraMeaning: 'सच्चे ज्ञान से द्वेष करना, ज्ञान छिपाना, ईर्ष्या करना, पढ़ने में विघ्न डालना, ज्ञान का अनादर करना और सही ज्ञान में दोष निकालना: इनसे ज्ञानावरण और दर्शनावरण कर्म आते हैं।',
    morning: 'सुबह 20 मिनट स्वाध्याय करें। शास्त्र को आदर से खोलें और आदर से रखें।',
    evening: 'शाम को 5 मिनट देखें: आज किसी के पढ़ने में विघ्न तो नहीं डाला, जानी हुई बात छिपाई तो नहीं?',
    general: 'जो आता है वह सप्ताह में एक बार किसी को सिखाएँ। गुरु, शास्त्र और पढ़ने वाले का आदर करें।',
    tirthankara: 'आदिनाथ',
    vratDays: 'किसी भी अष्टाह्निका की शुक्ल अष्टमी',
  }),
  Darshanavaraniya: practice({
    karmaEn: 'Darshanavaraniya', karmaHindi: 'दर्शनावरणीय', isGhatiya: true,
    dailyManifestation: 'स्वाध्याय या जाप में नींद, आलस्य, इन्द्रियों से सामान्य बोध का मन्द होना। (श्रद्धा का डोलना इसका नहीं, दर्शन-मोहनीय का कार्य है।)',
    mantra: 'ॐ ह्रीं अर्हं नवविधदर्शनावरणीय कर्मरहिताय श्रीसिद्धाधिपतये नमः स्वाहा',
    freeFrom: 'नौ प्रकार के दर्शनावरणीय कर्म',
    sutraNo: '6/10',
    sutra: 'तत्प्रदोषनिह्नवमात्सर्यान्तरायासादनोपघाता ज्ञानदर्शनावरणयोः',
    sutraMeaning: 'सच्चे ज्ञान से द्वेष करना, ज्ञान छिपाना, ईर्ष्या करना, पढ़ने में विघ्न डालना, ज्ञान का अनादर करना और सही ज्ञान में दोष निकालना: इनसे ज्ञानावरण और दर्शनावरण कर्म आते हैं।',
    morning: 'सुबह तय समय पर उठें और 10 मिनट देव-दर्शन करें।',
    evening: 'शाम का स्वाध्याय 15 मिनट बैठकर करें, लेटकर नहीं। नींद आए तो खड़े होकर पढ़ें।',
    general: 'देव-दर्शन और स्वाध्याय का एक ही समय रखें। किसी के दर्शन या पढ़ने में बाधा न बनें।',
    tirthankara: 'अजितनाथ',
    vratDays: 'आषाढ़ शुक्ल अष्टमी से चार मास, हर अष्टमी और चतुर्दशी',
  }),
  Vedaniya: practice({
    karmaEn: 'Vedaniya', karmaHindi: 'वेदनीय', isGhatiya: false,
    dailyManifestation: 'भोजन, मौसम और शरीर की छोटी-छोटी अनुकूलता-प्रतिकूलता में मन का सुखी या दुःखी हो जाना।',
    mantra: 'ॐ ह्रीं अर्हं द्विविधवेदनीयकर्मरहिताय श्रीसिद्धाधिपतये नमः स्वाहा',
    freeFrom: 'दो प्रकार के वेदनीय कर्म',
    sutraNo: '6/11-12',
    sutra: 'दुःखशोकतापाक्रन्दनवधपरिदेवनान्यात्मपरोभयस्थानान्यसद्वेद्यस्य। भूतव्रत्यनुकम्पादानसरागसंयमादियोगः क्षान्तिः शौचमिति सद्वेद्यस्य',
    sutraMeaning: 'अपने को या दूसरे को दुःख, शोक और सन्ताप देना असाता के कारण हैं। जीवों पर दया, दान, संयम, क्षमा और सन्तोष साता के कारण हैं।',
    morning: 'सुबह एक दया का काम तय करें: किसी को भोजन, दवा या 15 मिनट का समय दें।',
    evening: 'शाम को 5 मिनट देखें: आज मेरे कारण किसे दुःख पहुँचा? उससे क्षमा माँगें।',
    general: 'सुख और दुःख दोनों में मन को सम रखें। सप्ताह में एक बार दान करें।',
    tirthankara: 'संभवनाथ',
    vratDays: 'हर अष्टमी और चतुर्दशी',
  }),
  Mohaniya: practice({
    karmaEn: 'Mohaniya', karmaHindi: 'मोहनीय', isGhatiya: true,
    dailyManifestation: 'बात-बात पर क्रोध, तुलना से मान, छिपाने की माया, और-और की चाह; अपनी भूल को ही सही मानना।',
    mantra: 'ॐ ह्रीं अर्हं अष्टाविंशतिविधमोहनीयकर्मरहिताय श्रीसिद्धाधिपतये नमः स्वाहा',
    freeFrom: 'अट्ठाईस प्रकार के मोहनीय कर्म',
    sutraNo: '6/13-14',
    sutra: 'केवलिश्रुतसंघधर्मदेवावर्णवादो दर्शनमोहस्य। कषायोदयात्तीव्रपरिणामश्चारित्रमोहस्य',
    sutraMeaning: 'केवली, शास्त्र, संघ, धर्म और देव की झूठी निन्दा दर्शन-मोह के कारण हैं। कषाय के उदय से हुए तीव्र परिणाम चारित्र-मोह के कारण हैं।',
    morning: 'सुबह 5 मिनट संकल्प करें: आज क्रोध आने पर उत्तर देने से पहले एक बार णमोकार पढ़ूँगा।',
    evening: 'शाम को 10 मिनट गिनें कि आज क्रोध, मान, माया और लोभ कितनी बार आए। जिनसे कटु बोले उनसे क्षमा माँगें।',
    general: 'देव, शास्त्र और गुरु की निन्दा न करें, न सुनें। जिस कषाय की आदत है उसके अवसर घटाएँ।',
    tirthankara: 'अभिनन्दननाथ',
    vratDays: 'किसी भी अष्टाह्निका की शुक्ल अष्टमी से चार मास, हर अष्टमी और चतुर्दशी',
  }),
  'Charitra Mohaniya': practice({
    karmaEn: 'Charitra Mohaniya', karmaHindi: 'चारित्र मोहनीय', isGhatiya: true,
    dailyManifestation: 'व्रत और नियम बार-बार टूटना, संकल्प कमज़ोर पड़ना — आप जानते हैं क्या करना है पर आचरण में न उतर पाना।',
    mantra: 'ॐ ह्रीं अर्हं अष्टाविंशतिविधमोहनीयकर्मरहिताय श्रीसिद्धाधिपतये नमः स्वाहा',
    freeFrom: 'अट्ठाईस प्रकार के मोहनीय कर्म',
    sutraNo: '6/14',
    sutra: 'कषायोदयात्तीव्रपरिणामश्चारित्रमोहस्य',
    sutraMeaning: 'कषाय के उदय से हुए तीव्र परिणाम चारित्र-मोह के कारण हैं।',
    morning: 'सुबह दिन भर के लिए एक छोटा नियम लें और उसे निभाएँ।',
    evening: 'शाम को 10 मिनट प्रतिक्रमण करें: आज का नियम कहाँ टूटा?',
    general: 'एक समय में एक ही नियम लें। 30 दिन निभ जाए तब दूसरा जोड़ें।',
    tirthankara: 'अभिनन्दननाथ',
    vratDays: 'किसी भी अष्टाह्निका की शुक्ल अष्टमी से चार मास, हर अष्टमी और चतुर्दशी',
  }),
  Antaraya: practice({
    karmaEn: 'Antaraya', karmaHindi: 'अन्तराय', isGhatiya: true,
    dailyManifestation: 'देने की इच्छा होने पर भी न दे पाना, साधन होते हुए उपयोग न होना, उत्साह का टूट जाना।',
    mantra: 'ॐ ह्रीं अर्हं पंचविधांतराय कर्मरहिताय श्रीसिद्धाधिपतये नमः स्वाहा',
    freeFrom: 'पाँच प्रकार के अन्तराय कर्म',
    sutraNo: '6/27',
    sutra: 'विघ्नकरणमन्तरायस्य',
    sutraMeaning: 'दूसरे के दान, लाभ, भोग, उपभोग और शक्ति में विघ्न डालना अन्तराय कर्म का कारण है।',
    morning: 'सुबह तय करें कि आज किसके काम में सहायता करेंगे, और 15 मिनट उसे दें।',
    evening: 'शाम को 5 मिनट देखें: आज किसी का दान, लाभ या काम मेरे कारण रुका तो नहीं?',
    general: 'किसी को दान देने या आगे बढ़ने से न रोकें। अपनी शक्ति अनुसार नियमित दान करें।',
    tirthankara: 'चन्द्रप्रभ',
    vratDays: 'आषाढ़ शुक्ल अष्टमी से कार्तिक तक, दोनों पक्षों की अष्टमी',
  }),
  Naam: practice({
    karmaEn: 'Naam', karmaHindi: 'नाम', isGhatiya: false,
    dailyManifestation: 'रूप, स्वर, यश या अपयश को लेकर प्रसन्नता और संकोच; लोग क्या कहेंगे, इसकी चिन्ता।',
    mantra: 'ॐ ह्रीं अर्हं त्रिनवतिविधनामकर्मरहिताय श्रीसिद्धाधिपतये नमः स्वाहा',
    freeFrom: 'तिरानवे प्रकार के नाम कर्म',
    sutraNo: '6/22-23',
    sutra: 'योगवक्रता विसंवादनं चाशुभस्य नाम्नः। तद्विपरीतं शुभस्य',
    sutraMeaning: 'मन, वचन और काय की कुटिलता तथा दूसरे को भटकाना अशुभ नाम के कारण हैं। इनका उल्टा, यानी सरलता और सच्चाई, शुभ नाम का कारण है।',
    morning: 'सुबह 5 मिनट संकल्प करें: आज जो मन में है वही कहूँगा और वही करूँगा।',
    evening: 'शाम को 5 मिनट देखें: आज कहाँ बात घुमाई या किसी को गलत राह बताई?',
    general: 'सीधा बोलें और सीधा व्यवहार करें। रूप या प्रसिद्धि के लिए दिखावा न करें।',
    tirthankara: 'पद्मप्रभ',
    vratDays: 'आषाढ़ शुक्ल षष्ठी से कार्तिक तक, दोनों पक्षों की षष्ठी',
  }),
  Gotra: practice({
    karmaEn: 'Gotra', karmaHindi: 'गोत्र', isGhatiya: false,
    dailyManifestation: 'कुल, पद या धन की तुलना से गर्व या हीनता; बातचीत में पर-निन्दा का रस।',
    mantra: 'ॐ ह्रीं अर्हं द्विविधगोत्रकर्मरहिताय श्रीसिद्धाधिपतये नमः स्वाहा',
    freeFrom: 'दो प्रकार के गोत्र कर्म',
    sutraNo: '6/25-26',
    sutra: 'परात्मनिन्दाप्रशंसे सदसद्गुणोच्छादनोद्भावने च नीचैर्गोत्रस्य। तद्विपर्ययो नीचैर्वृत्त्यनुत्सेकौ चोत्तरस्य',
    sutraMeaning: 'दूसरे की निन्दा और अपनी प्रशंसा, दूसरे के गुण छिपाना और अपने झूठे गुण बताना नीच गोत्र के कारण हैं। इनका उल्टा, विनय और अभिमान न करना उच्च गोत्र के कारण हैं।',
    morning: 'सुबह तय करें कि आज किसी एक व्यक्ति के गुण की प्रशंसा उसके सामने करेंगे।',
    evening: 'शाम को 5 मिनट देखें: आज किसकी निन्दा की, अपनी बड़ाई कहाँ की?',
    general: 'बड़ों की विनय करें। कुल, धन या पद का अभिमान न करें।',
    tirthankara: 'सुपार्श्वनाथ',
    vratDays: 'आषाढ़ शुक्ल सप्तमी से कार्तिक तक, दोनों पक्षों की सप्तमी',
  }),
  Ayushya: practice({
    karmaEn: 'Ayushya', karmaHindi: 'आयु', isGhatiya: false,
    dailyManifestation: 'यह जन्म से मरण तक निरन्तर उदय में है। वर्तमान आयु कितनी है, यह कुण्डली नहीं बता सकती और यह ऐप नहीं बताता।',
    mantra: 'ॐ ह्रीं अर्हं चतुर्विधायुःकर्मरहिताय श्रीसिद्धाधिपतये नमः स्वाहा',
    freeFrom: 'चार प्रकार के आयु कर्म',
    sutraNo: '6/15-20',
    sutra: 'बह्वारम्भपरिग्रहत्वं नारकस्यायुषः। माया तैर्यग्योनस्य। अल्पारम्भपरिग्रहत्वं मानुषस्य। स्वभावमार्दवं च',
    sutraMeaning: 'बहुत आरम्भ और परिग्रह नरक आयु के, छल तिर्यंच आयु के, और थोड़ा आरम्भ-परिग्रह तथा स्वभाव की कोमलता मनुष्य आयु के कारण हैं।',
    morning: 'सुबह 5 मिनट सोचें: आज का समय धर्म में कहाँ लगाऊँगा?',
    evening: 'शाम को 5 मिनट देखें: आज कितना समय व्यर्थ गया और कहाँ छल किया?',
    general: 'वस्तुओं की संख्या बाँधें और हर मास एक वस्तु घटाएँ। व्यवहार में छल न करें।',
    tirthankara: 'सुमतिनाथ',
    vratDays: 'आषाढ़ शुक्ल पंचमी से कार्तिक तक, दोनों पक्षों की पंचमी',
  }),
  'Sarva karma kshay': practice({
    karmaEn: 'Sarva karma kshay', karmaHindi: 'सर्व कर्म', isGhatiya: false,
    dailyManifestation: 'यह अवस्था सिद्ध-भगवान की है — संसार में इस अवस्था का साधक केवल मोक्ष-मार्ग पर आरूढ़ होने की भावना कर सकता है।',
    mantra: 'ॐ ह्रीं अर्हं अष्टविधमूलकर्मप्रकृतिरहिताय श्रीसिद्धाधिपतये नमः स्वाहा',
    freeFrom: 'आठ प्रकार के मूल कर्म',
    sutraNo: '9/3',
    sutra: 'तपसा निर्जरा च',
    sutraMeaning: 'तप से संवर भी होता है और निर्जरा भी।',
    morning: 'सुबह 5 मिनट सिद्धों का स्मरण करें।',
    evening: 'शाम को 10 मिनट सामायिक करें।',
    general: 'अपनी शक्ति अनुसार एक बाहरी तप और एक भीतरी तप चुनें।',
    tirthankara: '',
    vratDays: 'हर अष्टमी और चतुर्दशी',
  }),
};

/** Ashtami and chaturdashi are the parva days of the Digambar shravaka.
 *  Source: Ratnakaranda Shravakachara §106 */
const KARMA_DASHA_TITHI = 'अष्टमी और चतुर्दशी (पर्व-तिथियाँ)';

function karmaDashaRow(k: KarmaUdayaPrinciple): DashaSadhana {
  return {
    lord: k.key,
    lord_hindi: k.hindi,
    nature_description: k.simileHindi,
    dashaEffect: `इस काल में आपके चिन्तन का प्रमुख विषय ${k.hindi} कर्म है; उदय आठों कर्मों का साथ-साथ है। दैनिक जीवन में यह ऐसे दिखता है — ${k.dailyHindi}`,
    dashaSadhana: k.sadhanaHindi,
    bestTithi: KARMA_DASHA_TITHI,
  };
}

/** One row for each karma dasha, built from the sourced karma table so that the
 *  dasha text and the karma doctrine cannot disagree. What a graha's own period
 *  brings is in readingEngine.ts. */
export const DASHA_SADHANA: Record<string, DashaSadhana> = Object.fromEntries(KARMA_UDAYA.map((k) => [k.key, karmaDashaRow(k)]));

export function getKarmaSadhana(karmaEn: string): KarmaSadhana {
  return KARMA_SADHANA[karmaEn] || KARMA_SADHANA['Mohaniya'];
}

export function getDashaSadhana(dashLord: string): DashaSadhana {
  return DASHA_SADHANA[dashLord] || DASHA_SADHANA['Mohaniya'];
}
