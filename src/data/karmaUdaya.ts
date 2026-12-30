// Karma timing according to Karmagranthas, and the eight karmas' occasions.
//
// This is the grounding for the karma dasha (lib/dashaEngine.ts). It separates
// what the texts say from what this app arranges:
//
//   ĀGAMA   sthiti maxima, ābādhā, niṣeka fall-off, the smallest share being
//           āyu's, all eight being in udaya together, each karma's nokarma
//           (outer occasion) and the causes that bind it.
//   SANKALITA (this app's arrangement) that a person's years are divided among
//           the karmas at all, the scale of half a year per koḍākoḍī sāgara,
//           and the birth-nakshatra choosing where the cycle begins. No
//           Digambar text states any of these three. Looked for in JainKosh
//           (नक्षत्र, कर्म, दशा, उदय), the Encyclopedia of Jainism, the
//           Bhadrabahu Samhita, Bharatiya Jyotish and the Trilokasara.
//
// Source: GKK §127 (sthiti), §155-162 (ābādhā, niṣeka), §192-193 (shares),
//         §21 (similes), §69-85 (nokarma)
// Source: TLP-1 ch. 4 (greatest human lifespan at the start of duṣamā: 120 yr)
// Source: Tattvarthasutra 6/10-27 (causes of influx), 9/3 (tapas and nirjarā)

export interface KarmaUdayaPrinciple {
  key: string;
  hindi: string;
  /** Greatest sthiti in koḍākoḍī sāgara. Null for āyu, which is 33 sāgara. */
  sthitiKodakodi: number | null;
  sthitiHindi: string;
  /** Ābādhā at the greatest sthiti. */
  abadhaHindi: string;
  /** What the karma does, by the classical simile. Source: GKK §21 */
  simileHindi: string;
  /** The outer things on whose occasion it bears fruit. Source: GKK §69-85 */
  nokarmaHindi: string;
  /** What binds it. Source: Tattvarthasutra ch. 6 */
  causeHindi: string;
  causeSource: string;
  /** How it is met in an ordinary day. */
  dailyHindi: string;
  /** Practice, with count and time. The practice answers the cause; the count
   *  is a suggested rule, not a dose. */
  sadhanaHindi: string;
}

export const KARMA_UDAYA: KarmaUdayaPrinciple[] = [
  {
    key: 'Gyanavaraniya', hindi: 'ज्ञानावरणीय', sthitiKodakodi: 30,
    sthitiHindi: '३० कोड़ाकोड़ी सागर', abadhaHindi: '३,००० वर्ष',
    simileHindi: 'मुख पर पड़े वस्त्र के समान — वस्तु है, पर दिखती नहीं।',
    nokarmaHindi: 'वस्तु को ढँकने वाले आवरण; श्रुतज्ञान के लिए इन्द्रिय-विषयों का आकर्षण (गाथा ७०)।',
    causeHindi: 'ज्ञान से द्वेष, गुरु या ग्रन्थ का नाम छिपाना, ईर्ष्या से न सिखाना, पढ़ने में विघ्न, ज्ञान का अनादर और दोष लगाना।',
    causeSource: 'तत्त्वार्थसूत्र ६/१०',
    dailyHindi: 'पढ़ा हुआ याद न रहना, ध्यान का मोबाइल या मनोरंजन की ओर खिंच जाना, समझ में देर लगना।',
    sadhanaHindi: 'प्रतिदिन प्रातः २० मिनट जिनवाणी-स्वाध्याय, उससे पहले ९ बार णमोकार; सप्ताह में एक बार किसी को निःस्वार्थ पढ़ाएँ।',
  },
  {
    key: 'Darshanavaraniya', hindi: 'दर्शनावरणीय', sthitiKodakodi: 30,
    sthitiHindi: '३० कोड़ाकोड़ी सागर', abadhaHindi: '३,००० वर्ष',
    simileHindi: 'द्वारपाल के समान — जो राजा के दर्शन से रोक देता है।',
    nokarmaHindi: 'पाँच निद्राओं के लिए भैंस का दही, लहसुन, खली आदि; चक्षु-अचक्षु दर्शन के लिए आड़ करने वाली वस्तुएँ (गाथा ७२)।',
    causeHindi: 'दर्शन के विषय में वही छह दोष — द्वेष, छिपाना, ईर्ष्या, विघ्न, अनादर और दूषण।',
    causeSource: 'तत्त्वार्थसूत्र ६/१०',
    dailyHindi: 'स्वाध्याय या जाप में नींद, आलस्य, इन्द्रियों से सामान्य बोध का मन्द होना। (श्रद्धा का डोलना इसका नहीं, दर्शन-मोहनीय का कार्य है।)',
    sadhanaHindi: 'रात्रि-भोजन का त्याग और निद्रा बढ़ाने वाले आहार की मर्यादा; प्रातः जागकर २७ बार णमोकार, फिर देव-दर्शन।',
  },
  {
    key: 'Vedaniya', hindi: 'वेदनीय', sthitiKodakodi: 30,
    sthitiHindi: '३० कोड़ाकोड़ी सागर', abadhaHindi: '३,००० वर्ष',
    simileHindi: 'शहद लगी तलवार की धार के समान — चाटने में मीठी, पर जीभ काटती है।',
    nokarmaHindi: 'साता के लिए रुचिकर और असाता के लिए अरुचिकर अन्न-पान आदि (गाथा ७३)।',
    causeHindi: 'असाता: स्वयं को या दूसरों को दुःख, शोक, ताप, रुदन, वध देना। साता: जीव-दया, व्रतियों पर अनुकम्पा, दान, क्षमा, शौच।',
    causeSource: 'तत्त्वार्थसूत्र ६/११-१२',
    dailyHindi: 'भोजन, मौसम और शरीर की छोटी-छोटी अनुकूलता-प्रतिकूलता में मन का सुखी या दुःखी हो जाना।',
    sadhanaHindi: 'प्रतिदिन एक जीव-दया का कार्य या दान; सायं १० मिनट समता-भावना और १०८ बार णमोकार। रोग में चिकित्सा अवश्य कराएँ।',
  },
  {
    key: 'Mohaniya', hindi: 'मोहनीय', sthitiKodakodi: 70,
    sthitiHindi: '७० कोड़ाकोड़ी सागर', abadhaHindi: '७,००० वर्ष',
    simileHindi: 'मदिरा के समान — हित-अहित का भान ही मिटा देती है।',
    nokarmaHindi: 'मिथ्यात्व के लिए कुदेव-कुशास्त्र आदि छह अनायतन; कषायों के लिए कुसंगति और विकार जगाने वाला साहित्य; शोक के लिए इष्ट-वियोग; भय के लिए सिंह आदि (गाथा ७४-७७)।',
    causeHindi: 'दर्शनमोह: केवली, श्रुत, संघ, धर्म और देव का अवर्णवाद। चारित्रमोह: कषाय के उदय से हुआ तीव्र परिणाम।',
    causeSource: 'तत्त्वार्थसूत्र ६/१३-१४',
    dailyHindi: 'बात-बात पर क्रोध, तुलना से मान, छिपाने की माया, और-और की चाह; अपनी भूल को ही सही मानना।',
    sadhanaHindi: 'प्रतिदिन सायं १० मिनट प्रतिक्रमण-चिन्तन; कषाय जागते ही ९ बार णमोकार और उत्तर देने से पहले मौन; नित्य देव-दर्शन।',
  },
  {
    key: 'Ayushya', hindi: 'आयु', sthitiKodakodi: null,
    sthitiHindi: '३३ सागर', abadhaHindi: 'स्थिति के अनुपात से नहीं — पूर्वकोटि के तीसरे भाग से असंक्षेपाद्धा तक',
    simileHindi: 'काठ के खोड़े (बेड़ी) के समान — एक भव में रोके रखती है।',
    nokarmaHindi: 'मनुष्य आदि तीन आयुओं के लिए इन्द्रियों को प्रिय अन्न-पान (गाथा ७८)।',
    causeHindi: 'नरकायु: बहुत आरम्भ-परिग्रह। तिर्यंचायु: माया। मनुष्यायु: अल्प आरम्भ-परिग्रह और स्वभाव की मृदुता।',
    causeSource: 'तत्त्वार्थसूत्र ६/१५-१८',
    dailyHindi: 'यह जन्म से मरण तक निरन्तर उदय में है। वर्तमान आयु कितनी है, यह कुण्डली नहीं बता सकती और यह ऐप नहीं बताता।',
    sadhanaHindi: 'परिग्रह की एक वस्तु या सीमा प्रतिमाह घटाएँ; रात्रि में सोने से पहले ९ बार णमोकार और बारह भावना में से एक का चिन्तन।',
  },
  {
    key: 'Naam', hindi: 'नाम', sthitiKodakodi: 20,
    sthitiHindi: '२० कोड़ाकोड़ी सागर', abadhaHindi: '२,००० वर्ष',
    simileHindi: 'चित्रकार के समान — शरीर के अनेक रूप रचता है।',
    nokarmaHindi: 'अपनी-अपनी गति का क्षेत्र, द्रव्येन्द्रियाँ और शरीर के पुद्गल (गाथा ७८-८३)।',
    causeHindi: 'अशुभ नाम: मन-वचन-काय की कुटिलता और विसंवाद। शुभ नाम: इसके विपरीत सरलता।',
    causeSource: 'तत्त्वार्थसूत्र ६/२२-२३',
    dailyHindi: 'रूप, स्वर, यश या अपयश को लेकर प्रसन्नता और संकोच; लोग क्या कहेंगे, इसकी चिन्ता।',
    sadhanaHindi: 'प्रतिदिन एक प्रसंग में मन, वचन और काय को एक रखने का संकल्प; प्रातः १०८ बार णमोकार, सायं उसी संकल्प की जाँच।',
  },
  {
    key: 'Gotra', hindi: 'गोत्र', sthitiKodakodi: 20,
    sthitiHindi: '२० कोड़ाकोड़ी सागर', abadhaHindi: '२,००० वर्ष',
    simileHindi: 'कुम्हार के समान — छोटे-बड़े पात्र बनाता है।',
    nokarmaHindi: 'लोक-पूजित या लोक-निन्दित कुल में प्राप्त शरीर (गाथा ८४)।',
    causeHindi: 'नीच गोत्र: पर-निन्दा, आत्म-प्रशंसा, दूसरे के गुण ढँकना और अपने न हुए गुण बताना। उच्च गोत्र: इसके विपरीत, नम्र वृत्ति और अनुत्सेक।',
    causeSource: 'तत्त्वार्थसूत्र ६/२५-२६',
    dailyHindi: 'कुल, पद या धन की तुलना से गर्व या हीनता; बातचीत में पर-निन्दा का रस।',
    sadhanaHindi: 'प्रतिदिन एक व्यक्ति के सच्चे गुण की प्रशंसा और पूरे दिन पर-निन्दा का त्याग; सायं २७ बार णमोकार।',
  },
  {
    key: 'Antaraya', hindi: 'अन्तराय', sthitiKodakodi: 30,
    sthitiHindi: '३० कोड़ाकोड़ी सागर', abadhaHindi: '३,००० वर्ष',
    simileHindi: 'भण्डारी के समान — राजा दे, फिर भी भण्डारी रोक ले।',
    nokarmaHindi: 'दान आदि में विघ्न करने वाले पर्वत, नदी, पुरुष आदि; वीर्यान्तराय के लिए रूखा आहार आदि बल घटाने वाले पदार्थ (गाथा ८४-८५)।',
    causeHindi: 'दूसरे के दान, लाभ, भोग, उपभोग और वीर्य में विघ्न करना।',
    causeSource: 'तत्त्वार्थसूत्र ६/२७',
    dailyHindi: 'देने की इच्छा होने पर भी न दे पाना, साधन होते हुए उपयोग न होना, उत्साह का टूट जाना।',
    sadhanaHindi: 'प्रतिदिन यथाशक्ति एक दान, चाहे छोटा हो; किसी के शुभ कार्य में बाधा न डालने का नियम; प्रातः १०८ बार णमोकार।',
  },
];

export const getKarmaUdaya = (key: string): KarmaUdayaPrinciple | undefined =>
  KARMA_UDAYA.find((k) => k.key === key);

// ── The year scale ──────────────────────────────────────────────────────────

/** Greatest human lifespan at the opening of the fifth ara. Source: TLP-1 ch. 4 */
export const DASHA_CYCLE_YEARS = 120;

/** Sankalita: one koḍākoḍī sāgara of greatest sthiti = half a year of dasha.
 *  The seven karmas total 230 koḍākoḍī, so they take 115 of the 120 years and
 *  5 are left for āyu. Āyu must come out smallest (GKK §192); it does. */
export const DASHA_YEARS_PER_KODAKODI = 0.5;

/** Years per karma in one 120-year cycle. Derived, never typed in. */
export const DASHA_YEARS: Record<string, number> = (() => {
  const out: Record<string, number> = {};
  let seven = 0;
  for (const k of KARMA_UDAYA) {
    if (k.sthitiKodakodi === null) continue;
    out[k.key] = k.sthitiKodakodi * DASHA_YEARS_PER_KODAKODI;
    seven += out[k.key];
  }
  for (const k of KARMA_UDAYA) {
    if (k.sthitiKodakodi === null) out[k.key] = DASHA_CYCLE_YEARS - seven;
  }
  return out;
})();

// ── Ābādhā and niṣeka ───────────────────────────────────────────────────────

/** Ābādhā of the seven karmas: 100 years per koḍākoḍī sāgara of sthiti, in
 *  proportion. Does not apply to āyu (GKK §158); below one koḍākoḍī it is an
 *  antarmuhūrta (GKK §157), returned here as 0 years.
 *  Source: GKK §156-158 */
export function abadhaYears(karmaKey: string, sthitiKodakodi: number): number | null {
  const k = getKarmaUdaya(karmaKey);
  if (!k || k.sthitiKodakodi === null) return null;
  if (sthitiKodakodi < 1) return 0;
  return Math.min(sthitiKodakodi, k.sthitiKodakodi) * 100;
}

/** Karma matter falling due at each step after ābādhā: greatest first, falling
 *  by a fixed chaya within a guṇahāni, and first niṣeka and chaya both halving
 *  from one guṇahāni to the next.
 *  Source: GKK §161-162 */
export function nishekaSeries(firstNisheka: number, stepsPerGunahani: number, gunahanis: number): number[] {
  const out: number[] = [];
  let first = firstNisheka;
  for (let g = 0; g < gunahanis; g++) {
    const chaya = first / (2 * stepsPerGunahani);
    for (let i = 0; i < stepsPerGunahani; i++) out.push(first - i * chaya);
    first /= 2;
  }
  return out;
}

// ── What the reader is told ─────────────────────────────────────────────────

export const KARMA_TIMING_RULES: { title: string; text: string; source: string }[] = [
  {
    title: 'आठों कर्म साथ-साथ उदय में हैं',
    text: 'संसारी जीव के आठों मूल कर्म प्रतिसमय उदय में रहते हैं। दशा का कर्म अकेला फल नहीं दे रहा; वह इस काल में आपके चिन्तन का प्रमुख विषय है।',
    source: 'गोम्मटसार कर्मकाण्ड, उदय-प्रकरण',
  },
  {
    title: 'आबाधा — बँधने और फलने के बीच का काल',
    text: 'सात कर्मों में एक कोड़ाकोड़ी सागर की स्थिति पर सौ वर्ष की आबाधा है, शेष उसी अनुपात से। अन्तःकोड़ाकोड़ी स्थिति की आबाधा अन्तर्मुहूर्त है। आयु पर यह अनुपात लागू नहीं।',
    source: 'गोम्मटसार कर्मकाण्ड १५५-१५८',
  },
  {
    title: 'निषेक — फल पहले अधिक, फिर घटता हुआ',
    text: 'आबाधा बीतते ही पहले निषेक में सबसे अधिक कर्म-द्रव्य आता है, फिर क्रम से घटता है और प्रत्येक गुणहानि में आधा रह जाता है।',
    source: 'गोम्मटसार कर्मकाण्ड १६१-१६२',
  },
  {
    title: 'उदय के लिए निमित्त चाहिए',
    text: 'कर्म द्रव्य, क्षेत्र, काल और भाव का निमित्त पाकर फल देता है। इसलिए संगति, आहार और स्थान बदलना भी साधना का अंग है।',
    source: 'गोम्मटसार कर्मकाण्ड ६९-८५',
  },
  {
    title: 'तप से कर्म समय से पहले भी झड़ता है',
    text: 'सात कर्मों की उदीरणा एक आवली के बाद सम्भव है, और तप से संवर तथा निर्जरा दोनों होते हैं। इसी से पुरुषार्थ का मार्ग सदा खुला है।',
    source: 'गोम्मटसार कर्मकाण्ड १५९; तत्त्वार्थसूत्र ९/३',
  },
];

export const DASHA_BASIS_HINDI = {
  agama:
    'आगम से: कर्मों की उत्कृष्ट स्थिति (ज्ञानावरण, दर्शनावरण, वेदनीय, अन्तराय ३०; मोहनीय ७०; नाम, गोत्र २० कोड़ाकोड़ी सागर), आयु का सबसे छोटा भाग, और दुषमा काल के आरम्भ की उत्कृष्ट आयु १२० वर्ष।',
  sankalita:
    'इस ऐप की रचना: इन्हीं अनुपातों को १२० वर्षों में बाँटना (एक कोड़ाकोड़ी सागर = छह मास) और जन्म-नक्षत्र से पहला कर्म चुनना। इन दोनों का विधान अब तक किसी दिगम्बर ग्रन्थ में नहीं मिला, इसलिए तिथियाँ चिन्तन का क्रम हैं, भविष्यवाणी नहीं।',
};
