// Navagraha-arishta-nivaraka vidhan — the Digambar puja in which the
// twenty-four Jinas are worshipped with reference to the nine grahas.
//
// The mantras are transcribed from the published Hindi vidhan and the verses
// from the Sanskrit Navagraha-shanti stotra; the full text, the variant
// readings and what was left out are in the extraction file.
// Source: NGV §vidhan (mantras), §stotra 1-11 (Jina of each graha, 108 jaap)
//
// Two choices of practice, both per the household's Terapanth line:
//  - Only the Jinas are worshipped. The stotra (v. 7) also speaks of honouring
//    the grahas with them; the app does not prescribe that.
//  - Water only for abhisheka, and dry achitta dravya. The vidhan's verses that
//    name flowers, milk and curd are noted in the extraction, not shown.
// No gemstones, no yaksha-yakshi mantras, no assured result (CLAUDE.md rule 1,
// D12, D16).

export interface NavagrahaEntry {
  key: 'Surya' | 'Chandra' | 'Mangal' | 'Budha' | 'Guru' | 'Shukra' | 'Shani' | 'Rahu' | 'Ketu';
  hindi: string;
  /** Tirthankara ordinals. Together the nine rows hold all 24 once each. */
  jinas: number[];
  jinaHindi: string;
  arghyaMantra: string;
  /** Long jaap printed with the stotra. Other printings differ. */
  longJaap: number;
}

export const NAVAGRAHA_VIDHAN: NavagrahaEntry[] = [
  { key: 'Surya', hindi: 'सूर्य', jinas: [6], jinaHindi: 'श्री पद्मप्रभ', longJaap: 7000,
    arghyaMantra: 'ॐ ह्रीं श्री रवि-अरिष्ट-निवारक श्री पद्मप्रभ-जिनेन्द्राय अर्घ्यं निर्वपामीति स्वाहा' },
  { key: 'Chandra', hindi: 'चन्द्र', jinas: [8], jinaHindi: 'श्री चन्द्रप्रभ', longJaap: 11000,
    arghyaMantra: 'ॐ ह्रीं श्री चंद्रारिष्ट-निवारक श्री चंद्रप्रभ-जिनेन्द्राय अर्घ्यं निर्वपामीति स्वाहा' },
  { key: 'Mangal', hindi: 'मंगल', jinas: [12], jinaHindi: 'श्री वासुपूज्य', longJaap: 10000,
    arghyaMantra: 'ॐ ह्रीं श्री भौमारिष्ट-निवारक श्री वासुपूज्य-जिनेन्द्राय अर्घ्यं निर्वपामीति स्वाहा' },
  { key: 'Budha', hindi: 'बुध', jinas: [13, 14, 15, 16, 17, 18, 21, 24],
    jinaHindi: 'श्री विमल, अनन्त, धर्म, शान्ति, कुन्थु, अर, नमि, महावीर (अष्ट जिन)', longJaap: 8000,
    arghyaMantra: 'ॐ ह्रीं बुध-ग्रहारिष्ट-निवारक श्री अष्ट-जिनेन्द्रेभ्यः अर्घ्यं निर्वपामीति स्वाहा' },
  { key: 'Guru', hindi: 'गुरु', jinas: [1, 2, 3, 4, 5, 7, 10, 11],
    jinaHindi: 'श्री ऋषभ, अजित, सम्भव, अभिनन्दन, सुमति, सुपार्श्व, शीतल, श्रेयांस (अष्ट जिन)', longJaap: 19000,
    arghyaMantra: 'ॐ ह्रीं सुरगुरु-दोषनिवारक-वसु-जिनवरेभ्यः अर्घ्यं निर्वपामीति स्वाहा' },
  { key: 'Shukra', hindi: 'शुक्र', jinas: [9], jinaHindi: 'श्री पुष्पदन्त', longJaap: 11000,
    arghyaMantra: 'ॐ ह्रीं शुक्रारिष्ट-निवारक-पुष्पदंत-जिनेन्द्राय अर्घ्यं निर्वपामीति स्वाहा' },
  { key: 'Shani', hindi: 'शनि', jinas: [20], jinaHindi: 'श्री मुनिसुव्रत', longJaap: 23000,
    arghyaMantra: 'ॐ ह्रीं शनि-अरिष्ट-निवारक-मुनिसुव्रत-जिनेन्द्राय अर्घ्यं निर्वपामीति स्वाहा' },
  { key: 'Rahu', hindi: 'राहु', jinas: [22], jinaHindi: 'श्री नेमिनाथ', longJaap: 18000,
    arghyaMantra: 'ॐ ह्रीं राहु-अरिष्ट-निवारक-नेमिनाथ-जिनेन्द्राय अर्घ्यं निर्वपामीति स्वाहा' },
  { key: 'Ketu', hindi: 'केतु', jinas: [19, 23], jinaHindi: 'श्री मल्लिनाथ एवं श्री पार्श्वनाथ', longJaap: 7000,
    arghyaMantra: 'ॐ ह्रीं केतु-अरिष्ट-निवारक-मल्लि-पार्श्व-जिनाभ्याम् अर्घ्यं निर्वपामीति स्वाहा' },
];

/** The stotra's own count: a hundred and eight namaskaras before the Jina. */
export const NAVAGRAHA_JAAP_COUNT = 108;

const D = 'ॐ ह्रीं श्री सर्वग्रहारिष्ट-निवारक-श्रीचतुर्विंशति-तीर्थंकरेभ्यः';

export const NAVAGRAHA_STEPS: { title: string; text: string }[] = [
  { title: 'शुद्धि और अभिषेक', text: 'प्रातः स्नान कर शुद्ध वस्त्र में जिन-मन्दिर जाएँ। केवल प्रासुक (छने हुए, शुद्ध) जल से जिन-अभिषेक करें, फिर ९ बार णमोकार।' },
  { title: 'मंगल-दोहा', text: 'आद्य आदि जिनवर नमो, धर्म-प्रकाशनहार। भव्य विघ्न-उपशान्ति को, ग्रहपूजा चितधार॥' },
  { title: 'स्थापना', text: 'ॐ ह्रीं श्री सर्वग्रहारिष्टनिवारकाः श्री चतुर्विंशतिजिनाः! अत्र अवतर अवतर संवौषट्। अत्र तिष्ठ तिष्ठ ठः ठः। अत्र मम सन्निहितो भव भव वषट्।' },
  { title: 'जल', text: `क्षीरसिंधु समान उज्ज्वल, नीर-निर्मल लीजिये। चौबीस श्रीजिनराज आगे, धार त्रय शुभ दीजिये॥ ${D} जन्म-जरा-मृत्यु-विनाशनाय जलं निर्वपामीति स्वाहा।` },
  { title: 'शेष सात द्रव्य', text: 'इसी मंत्र से क्रमशः चन्दन, अक्षत, पुष्प (केसर-रंजित अक्षत), नैवेद्य (श्वेत गिरी), दीप (पीत गिरी), धूप और सूखे फल चढ़ाएँ। सभी द्रव्य प्रासुक और अचित्त रखें।' },
  { title: 'नौ अर्घ्य', text: 'नीचे दिए क्रम से प्रत्येक ग्रह के निमित्त उसके तीर्थंकर को अर्घ्य चढ़ाएँ।' },
  { title: 'समुच्चय अर्घ्य', text: 'ॐ ह्रीं सर्वग्रहारिष्ट-निवारक-चतुर्विंशति-जिनेभ्यः अर्घ्यं निर्वपामीति स्वाहा।' },
  { title: 'जाप और विसर्जन', text: 'जिन-प्रतिमा के सामने १०८ बार णमोकार, फिर शान्ति-पाठ और क्षमापना।' },
];

export const NAVAGRAHA_FRAME = {
  nimitta:
    'पूजा तीर्थंकर भगवान की है, ग्रह की नहीं। ग्रह ज्योतिषी देव हैं और केवल निमित्त हैं; सुख-दुःख अपने बाँधे कर्म से है। विधान स्वयं कहता है — “जिन-पूजा में ग्रहनि की, पूजा मिथ्या नाहिं”, अर्थात् यह जिन-पूजा ही है।',
  result:
    'इस पूजा से किसी घटना के टलने का आश्वासन नहीं है। भक्ति से परिणाम निर्मल होते हैं; रोग, कानून और धन के विषय में योग्य व्यक्ति की सहायता अवश्य लें।',
  verse: 'जन्मलग्नं च राशिश्च, यदि पीडयन्ति खेचराः। तदा सम्पूजयेद् धीमान्, खेचरान् सह तान् जिनान्॥७॥',
  verseMeaning:
    'जब ग्रह जन्म-लग्न और जन्म-राशि को पीड़ित करें, तब बुद्धिमान उनके साथ उन जिनेन्द्रों की पूजा करे। (इस ऐप में केवल जिनेन्द्र की पूजा दी है।)',
  selection:
    'ग्रन्थ “पीड़ा” की गणना नहीं बताता। यह ऐप केवल इतना देखता है कि आज कौन-से ग्रह आपके जन्म-लग्न या जन्म-राशि से गोचर कर रहे हैं। यह चयन संकलित है और अशुभ की सूचना नहीं; नौ अर्घ्य सभी के लिए समान हैं।',
  variant:
    'पाठ-भेद: जिनसागर सूरि की परम्परा में बुध के मल्लिनाथ, गुरु के वर्धमान और केतु के पार्श्वनाथ कहे गए हैं। दीर्घ जाप की संख्या भी अलग-अलग पुस्तकों में भिन्न है। यहाँ चौबीसों तीर्थंकर वाला प्रचलित पाठ लिया है।',
  source:
    'नवग्रह-अरिष्ट-निवारक विधान (हिन्दी) एवं नवग्रह-शान्ति स्तोत्र (संस्कृत; परम्परा से भद्रबाहु स्वामी के नाम से)',
};
