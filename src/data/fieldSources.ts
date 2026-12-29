// What stands behind each heading and value on screen: how it was reached, what
// in it is this app's own, and where to check it. fieldDerivations.ts holds the
// longer explanations of the computed values; SOURCES_FOR adds their links.
// Source: the links themselves, built in sources.ts
import type { Bi } from './jyotishReadings';
import {
  ASTRONOMY, BACKTEST, BJ_GEMS, BKT, CALENDAR_TEST, EOJ, GKK, NGV, NOTE_GAP, NOTE_REPORT, PLANETS, SNG, TLP, VVS, bj, code, jk, pd,
  type SourceLink,
} from './sources';

/** ganita: can be recomputed. agama: stated in a Digambar text. grantha: from a
 *  book of jyotish, which is not agama. sankalita: this app's own arrangement.
 *  shesh: used, but the original text has not been seen yet. */
export type Basis = 'ganita' | 'agama' | 'grantha' | 'sankalita' | 'shesh';
export interface FieldSource {
  label: Bi;
  how: Bi;
  /** The part no text gives. */
  own?: Bi;
  basis: Basis;
  links: SourceLink[];
}

const b = (hi: string, en: string): Bi => ({ hi, en });

export const BASIS: Record<Basis, { name: Bi; note: Bi }> = {
  ganita: { name: b('गणना', 'Calculated'), note: b('आप इसे स्वयं गणना करके मिला सकते हैं।', 'You can recompute this and compare.') },
  agama: { name: b('आगम से', 'From the agama'), note: b('दिगम्बर जैन शास्त्र में लिखा है।', 'Stated in a Digambar Jain text.') },
  grantha: { name: b('ज्योतिष-ग्रंथ से', 'From a jyotish book'), note: b('यह ज्योतिष की पुस्तक का कथन है, आगम का नहीं।', 'A book of jyotish says this; it is not agama.') },
  sankalita: { name: b('ऐप की रचना', 'This app’s own'), note: b('किसी एक ग्रंथ में यह इस रूप में नहीं मिलता।', 'No single text gives it in this form.') },
  shesh: { name: b('ग्रंथ-मिलान शेष', 'Text not yet checked'), note: b('मूल ग्रंथ का पाठ अभी नहीं देखा गया। इसे प्रमाण न मानें।', 'The original text has not been seen yet. Do not take it as proven.') },
};

const JUDGE = b('भाव विचार के नियम', 'rules for judging a house');
const DIGNITY = b('उच्च, स्वराशि, मूलत्रिकोण और दृष्टि', 'exaltation, own sign, moolatrikona and aspects');
const READING = code('src/lib/readingEngine.ts', b('नियम एक-एक करके', 'rule by rule'));
const SADHANA = code('src/data/sadhana.ts', b('कर्म और साधना की जोड़ी', 'pairing of karma and practice'));
const UDAYA = code('src/data/karmaUdaya.ts', b('कर्म-तालिका और दशा-वर्ष', 'table of karmas and dasha years'));
const JAAP = [jk('मंत्र', 'mantra'), jk('णमोकार_मंत्र', 'the Namokar mantra')];
/** Each karma's page lists what binds it, from Tattvarthasutra 6. */
const CAUSES = [jk('ज्ञानावरण', 'what binds jnanavaraniya, Tattvarthasutra 6/10'), jk('वेदनीय', 'what binds vedaniya'), jk('मोहनीय', 'what binds mohaniya')];

export const FIELD_SOURCES = {
  // ── Chart and reading ──────────────────────────────────────────────────────
  lagnaChart: { label: b('लग्न कुण्डली', 'Birth chart'), basis: 'ganita',
    how: b('जन्म के समय और स्थान से नौ ग्रहों की राशि और उदित राशि निकाली गई है। हर राशि एक पूरा भाव है।', 'The rashi of the nine grahas and the rising sign are calculated from the time and place of birth. Each rashi is one whole house.'),
    links: [PLANETS, ASTRONOMY, bj(121, b('राशियों का परिचय', 'the rashis'))] },
  lagna: { label: b('लग्न', 'Rising sign'), basis: 'ganita',
    how: b('जन्म के क्षण पूर्व क्षितिज पर जो राशि उदित थी। यह समय और अक्षांश-देशान्तर से निकलती है और लगभग दो घंटे में बदल जाती है।', 'The rashi rising in the east at the moment of birth. It comes from the time, latitude and longitude, and changes about every two hours.'),
    links: [PLANETS] },
  westernSun: { label: b('पश्चिमी सूर्य राशि', 'Western Sun sign'), basis: 'ganita',
    how: b('सूर्य की सायन स्थिति, यानी अयनांश घटाए बिना। यह केवल इसलिए दिखाई गई है कि अखबार की राशि से भ्रम न हो।', 'The tropical position of the Sun, without subtracting the ayanamsa. It is shown only to clear up the difference from newspaper signs.'),
    links: [ASTRONOMY] },
  self: { label: b('आप कौन हैं', 'Who you are'), basis: 'grantha',
    how: b('पहला वाक्य लग्न राशि से, दूसरा चन्द्र राशि से और सावधानी चन्द्र राशि या पहले भाव से ली गई है।', 'The first sentence comes from the rising sign, the second from the Moon sign, and the caution from the Moon sign or the first house.'),
    own: b('मजबूत और कमजोर क्षेत्र का चुनाव इस ऐप की गिनती से है।', 'Which area is strongest or weakest comes from this app’s count.'),
    links: [bj(376, b('लग्न राशि का फल', 'results of the rising sign')), bj(377), bj(258, b('चन्द्र राशि का फल', 'results of the Moon sign')), bj(121, b('राशियों का स्वभाव', 'nature of the rashis')), READING] },
  areaVerdict: { label: b('मजबूत, मिला-जुला, प्रयास चाहिए', 'Strong, mixed, needs effort'), basis: 'grantha',
    how: b('भाव में बैठे ग्रह, भाव के स्वामी और दृष्टि के नियम पुस्तक से हैं।', 'The rules on the grahas in a house, its lord and its aspects come from the book.'),
    own: b('हर नियम का एक अंक है। पक्ष में दो अधिक हों तो मजबूत, विपक्ष में दो अधिक हों तो प्रयास चाहिए। यह गिनती इस ऐप की है।', 'Each rule is worth one point. Two more in favour means strong; two more against means needs effort. This count is the app’s own.'),
    links: [bj(257, JUDGE), bj(254, DIGNITY), bj(255), bj(195, b('ग्रहों की मैत्री', 'friendship of the grahas')), READING] },
  area: { label: b('जीवन का क्षेत्र', 'Area of life'), basis: 'grantha',
    how: b('भाव का विषय, उसमें बैठे ग्रह का फल और भाव विचार के नियम पुस्तक से हैं। नीचे इस भाव के ठीक पृष्ठ हैं।', 'What the house covers, the result of a graha in it and the rules for judging it come from the book. The exact pages for this house are below.'),
    own: b('शीर्षक-वाक्य और नियमों को बराबर गिनना इस ऐप का है। रोग, आयु, सन्तान-हानि और दाम्पत्य-हानि के कथन जान-बूझकर छोड़े गए हैं।', 'The headline sentence and the equal counting are this app’s own. What the book says on disease, lifespan and harm to family is left out on purpose.'),
    links: [bj(255, b('भावों के विषय', 'what the houses cover')), bj(256), bj(257, JUDGE)] },
  chalit: { label: b('चलित भाव', 'Chalit house'), basis: 'ganita',
    how: b('लग्न के अंश को पहले भाव का और दशम अंश को दसवें भाव का मध्य मानकर बारह भावों की सीमाएँ निकाली गई हैं। सीमा के पास का ग्रह अगले या पिछले भाव में गिना जाता है। गणना पुस्तक के हल किए उदाहरण से मिलाई गई है।', 'The rising degree is the middle of the first house and the meridian degree the middle of the tenth, and the boundaries of all twelve follow. A graha near a boundary counts in the next or previous house. The calculation matches the book’s worked example.'),
    own: b('पुस्तक कहती है कि चलित के बिना ग्रह का स्थान ठीक ज्ञात नहीं होता। इस ऐप का फल पूरी राशि को एक भाव मानकर पढ़ा गया है, और जहाँ चलित से अन्तर आता है वहाँ लिखा गया है।', 'The book says a graha’s place cannot be known properly without the chalit. This app reads each rashi as one whole house and says where the chalit differs.'),
    links: [bj(180, b('चलित चक्र का नियम', 'rule of the chalit')), bj(178, b('भाव निकालने की विधि और उदाहरण', 'how the houses are worked out, with an example')), bj(181, b('उदाहरण के ग्रह', 'the grahas of the example')), pd(8, '34-35'), code('src/lib/chalit.ts', b('पूरी गणना', 'the whole calculation'))] },
  bhavaPractice: { label: b('इस क्षेत्र की साधना', 'Practice for this area'), basis: 'sankalita',
    how: b('किस भाव से कौन-सा कर्म बँधता है, यह तत्त्वार्थसूत्र के छठे अध्याय में है। साधना उसी भाव का उलटा अभ्यास है।', 'Chapter 6 of the Tattvarthasutra says which conduct binds which karma. The practice is the opposite of that conduct.'),
    own: b('कुण्डली के भाव को कर्म से जोड़ना इस ऐप की व्याख्या है।', 'Linking a house of the chart to a karma is this app’s own reading.'),
    links: CAUSES },
  vimshottari: { label: b('विंशोत्तरी दशा', 'Vimshottari periods'), basis: 'grantha',
    how: b('जन्म-नक्षत्र को कृत्तिका से गिनकर पहला ग्रह, और नक्षत्र में चन्द्रमा जितना चल चुका उससे शेष वर्ष। ग्रहों के वर्ष ६, १०, ७, १८, १६, १९, १७, ७, २० हैं।', 'The first graha comes from counting the birth star from Krittika, and the years left from how far the Moon had crossed it. The grahas have 6, 10, 7, 18, 16, 19, 17, 7 and 20 years.'),
    links: [bj(198, b('दशा निकालने की विधि', 'how to work out the period')), bj(199), bj(200), pd(19, '2-4'), READING] },
  periodResult: { label: b('इस काल का फल', 'What this period brings'), basis: 'grantha',
    how: b('ग्रह की राशि से, और वह जिन भावों का स्वामी है उनसे।', 'From the rashi the graha holds and the houses it rules.'),
    own: b('कथन को सरल भाषा में लिखा गया है और निश्चित भविष्यवाणी की जगह रुझान के रूप में रखा गया है।', 'The statements are put in plain words and given as tendencies, not as certain events.'),
    links: [bj(379, b('दशाफल', 'results of the periods')), bj(383, b('भाव-स्वामी की दशा', 'periods of house lords')), bj(384, b('काल का कौन-सा भाग', 'which part of the period'))] },
  antarResult: { label: b('भीतर की अवधि का फल', 'What this sub-period brings'), basis: 'grantha',
    how: b('मुख्य और भीतर के ग्रह शुभ हैं या पाप, और दोनों की आपसी दूरी क्या है, इससे।', 'From whether the two grahas are benefic or malefic, and how far apart they stand.'),
    links: [bj(384, b('अन्तर्दशा के नियम', 'rules for sub-periods')), bj(385)] },
  fortune: { label: b('भाग्योदय का समय', 'When fortune rises'), basis: 'grantha',
    how: b('नौवें भाव के स्वामी से एक वर्ष और लग्न राशि से आयु की एक अवधि।', 'One year from the lord of the ninth house, and a span of ages from the rising sign.'),
    links: [bj(366, b('भाग्योदय काल', 'when fortune rises')), bj(376, b('लग्न राशि का फल', 'results of the rising sign')), bj(377)] },
  readingMethod: { label: b('फल की पद्धति', 'How the reading is made'), basis: 'grantha',
    how: b('डॉ. नेमिचन्द्र शास्त्री दिगम्बर विद्वान थे। उनकी पुस्तक भारतीय ज्योतिष का संकलन है और कई जगह वैदिक ग्रंथों को उद्धृत करती है।', 'Dr. Nemichandra Shastri was a Digambar scholar. His book is a compilation of Indian jyotish and cites Vedic texts in several places.'),
    links: [bj(257, JUDGE), bj(254), code('references/extracted/BJ-NCS__graha_bhava_dasha_phala.md', b('किस पृष्ठ से क्या लिया गया', 'what was taken from which page'))] },
  comparison: { label: b('वैदिक पद्धति से तुलना', 'Comparison with the Vedic method'), basis: 'grantha',
    how: b('वही जन्म-कुण्डली दो पुस्तकों से पढ़ी गई है: दिगम्बर विद्वान की “भारतीय ज्योतिष” और वैदिक “फलदीपिका”।', 'The same chart is read from two books: “Bharatiya Jyotish” by a Digambar scholar and the Vedic “Phaladeepika”.'),
    own: b('समान, आंशिक और भिन्न का निर्णय केवल इस पर है कि दोनों का कथन अनुकूल है या सावधानी का। यह तुलना इस ऐप की है।', 'Same, partly and different depend only on whether each statement is favourable or cautionary. The comparison is this app’s own.'),
    links: [code('references/extracted/PD-VSS__phaladeepika_rules.md', b('फलदीपिका से क्या लिया और क्या छोड़ा', 'what was taken from Phaladeepika and what was left out')), code('src/lib/vedicEngine.ts', b('तुलना के नियम', 'rules of the comparison'))] },
  compareCalculation: { label: b('गणना की तुलना', 'Comparing the calculations'), basis: 'ganita',
    how: b('हर पंक्ति में बताया गया है कि अन्तर परम्परा का है या केवल इस ऐप के चुने नियम का।', 'Each row says whether the difference is between the traditions or only a rule this app chose.'),
    links: [bj(195, b('मैत्री', 'friendship')), bj(254, DIGNITY), bj(180, b('चलित चक्र', 'the chalit')), bj(116, b('अभिजित सहित २८ नक्षत्र', '28 stars with Abhijit')), pd(2, '21-27, 35'), pd(8, '34-35')] },
  compareGraha: { label: b('नौ ग्रहों के फल', 'Results of the nine grahas'), basis: 'grantha',
    how: b('ग्रह जिस भाव में है, उसका फल दोनों पुस्तकों से।', 'The result of each graha in its house, from both books.'),
    links: [bj(261, b('भावों में ग्रह', 'grahas in the houses')), bj(262), bj(263), bj(264), bj(265), bj(266), pd(8, '1-33')] },
  compareArea: { label: b('बारह क्षेत्रों का निर्णय', 'Verdict on the twelve areas'), basis: 'grantha',
    how: b('फलदीपिका के अध्याय १५ के नियम उसी तरह गिने गए हैं जैसे जैन पुस्तक के।', 'The rules of Phaladeepika chapter 15 are counted the same way as those of the Jain book.'),
    own: b('दोनों ओर एक नियम का एक अंक इस ऐप की रीति है। षड्बल, अष्टकवर्ग, नवांश और अस्त ग्रह इसमें नहीं गिने गए।', 'One point per rule on both sides is this app’s way. Shadbala, Ashtakavarga, Navamsa and combustion are not counted.'),
    links: [bj(257, JUDGE), pd(15, '1-5, 9-10, 15-19, 25'), pd(2, '21-27'), code('src/lib/vedicEngine.ts', b('नियम एक-एक करके', 'rule by rule'))] },
  compareDasha: { label: b('वर्तमान काल की तुलना', 'Comparing the current period'), basis: 'grantha',
    how: b('दोनों पुस्तकों में विंशोत्तरी का क्रम, वर्ष और आरम्भ एक है, इसलिए तिथियाँ एक हैं। फल के कथन अलग-अलग हैं।', 'Both books give Vimshottari the same order, years and start, so the dates agree. What they say about the period differs.'),
    links: [bj(198), bj(379, b('दशाफल', 'results of the periods')), pd(19, '2-26')] },
  compareLagna: { label: b('लग्न और स्वभाव', 'Rising sign and nature'), basis: 'grantha',
    how: b('लग्न राशि का फल दोनों पुस्तकों से। फलदीपिका यही फल चन्द्र राशि पर भी लगाती है।', 'The result of the rising sign from both books. Phaladeepika applies the same to the Moon sign.'),
    links: [bj(376), bj(377), pd(9, '1-13')] },
  compareYoga: { label: b('योग', 'Yogas'), basis: 'grantha',
    how: b('योग तब बनता है जब ग्रह बताई गई स्थिति में हों। दोनों पुस्तकों की शर्त अलग-अलग जाँची गई है।', 'A yoga forms when the grahas stand in a given arrangement. Each book’s condition is tested separately.'),
    own: b('केन्द्र की शर्त चौथे, सातवें, दसवें और पहले भाव से ली गई है।', 'A kendra is taken as houses 1, 4, 7 and 10.'),
    links: [bj(305, b('शकट', 'Shakata')), bj(309, b('गजकेसरी, अमलकीर्ति', 'Gajakesari, Amalakirti')), bj(312, b('अधियोग, केमद्रुम', 'Adhiyoga, Kemadruma')), bj(324, b('सुनफा, अनफा, दुरधरा', 'Sunapha, Anapha, Durudhara')), bj(316, b('रुचक, भद्र', 'Ruchaka, Bhadra')), bj(317, b('हंस, मालव्य', 'Hamsa, Malavya')), pd(6, '1-20')] },
  compareFrame: { label: b('मान्यता का अन्तर', 'Where the beliefs differ'), basis: 'agama',
    how: b('जैन पक्ष जैनकोष में उद्धृत ग्रंथों से और वैदिक पक्ष फलदीपिका से।', 'The Jain side comes from texts quoted by JainKosh and the Vedic side from Phaladeepika.'),
    links: [jk('ज्योतिष_लोक', 'the world of the jyotishi devs'), jk('कारण', 'causes, upadana and nimitta'), jk('आयु', 'ayu karma'), pd(2, '27-29'), BJ_GEMS] },

  // ── Now ────────────────────────────────────────────────────────────────────
  todayPanchang: { label: b('आज की तिथि, वार और नक्षत्र', 'Today’s tithi, weekday and star'), basis: 'ganita',
    how: b('सूर्य और चन्द्रमा की दूरी से तिथि और चन्द्रमा की स्थिति से नक्षत्र, आपके उपकरण के समय पर।', 'The tithi comes from the distance between Sun and Moon and the star from the Moon’s position, at your device’s time.'),
    links: [ASTRONOMY, BACKTEST, bj(114, b('तिथियाँ', 'tithis')), bj(116, b('नक्षत्र', 'stars'))] },
  karmaPractice: { label: b('आज का अभ्यास', 'Today’s practice'), basis: 'sankalita',
    how: b('चुने हुए कर्म के बन्ध के कारण तत्त्वार्थसूत्र ६/१०-२७ में हैं। अभ्यास उन्हीं कारणों को रोकता है।', 'Tattvarthasutra 6/10-27 gives what binds the chosen karma. The practice holds back those causes.'),
    own: b('आज किस कर्म पर ध्यान दें, यह इस ऐप की अपनी दशा से चुना गया है।', 'Which karma to attend to today is chosen by this app’s own sequence.'),
    links: [...CAUSES, GKK('69-85'), UDAYA] },
  panchSamvay: { label: b('पंच समवाय', 'Five causes'), basis: 'agama',
    how: b('स्वभाव, निमित्त, नियति, पुरुषार्थ और भवितव्य, पाँचों मिलकर कार्य करते हैं।', 'Nature, instrument, order, effort and what is to be: the five act together.'),
    links: [jk('नियति', 'niyati and the five causes'), jk('पुरुषार्थ', 'effort')] },

  // ── Karma ──────────────────────────────────────────────────────────────────
  eightKarmas: { label: b('आठ कर्म', 'Eight karmas'), basis: 'agama',
    how: b('आठों के नाम, स्वभाव और घाती-अघाती भेद शास्त्र से हैं। आठों एक साथ सत्ता और उदय में रहते हैं।', 'The names, nature and the ghati and aghati division come from the texts. All eight are bound and in fruition together.'),
    own: b('नक्षत्र और दशा से “प्रमुख” चुनना इस ऐप का है। यह कर्म की मात्रा नहीं है।', 'Choosing a “main” one from the star and the period is this app’s own. It is not an amount of karma.'),
    links: [jk('कर्म', 'karma'), jk('उदय', 'udaya'), GKK('20-21, 192-195')] },
  karmaTiming: { label: b('कर्म कब फलता है', 'When karma bears fruit'), basis: 'agama',
    how: b('स्थिति, आबाधा, निषेक और नोकर्म के नियम गोम्मटसार कर्मकाण्ड से हैं।', 'The rules on duration, latency, release and outer causes come from the Gommatasara Karmakanda.'),
    own: b('१२० वर्ष को आठ कर्मों में बाँटना और जन्म-नक्षत्र से आरम्भ करना इस ऐप का है।', 'Dividing 120 years among the eight karmas and starting from the birth star is this app’s own.'),
    links: [GKK('127, 155-162, 192-195'), jk('स्थिति', 'duration of karma'), jk('उदय', 'udaya'), UDAYA] },
  panchamKaal: { label: b('पंचम काल', 'The fifth era'), basis: 'agama',
    how: b('पंचम काल २१,००० वर्ष का है। इसमें मोक्ष नहीं, पर सम्यग्दर्शन और पुण्य सम्भव हैं।', 'The fifth era lasts 21,000 years. Moksha is not possible in it, but right faith and merit are.'),
    links: [jk('काल', 'the eras of time'), jk('सम्यग्दर्शन', 'right faith')] },

  // ── Sadhana ────────────────────────────────────────────────────────────────
  dailyRoutine: { label: b('दैनिक चर्या', 'Daily routine'), basis: 'sankalita',
    how: b('देव-पूजा, गुरु-उपासना, स्वाध्याय, संयम, तप और दान गृहस्थ के छह नित्य कर्म हैं (पद्मनन्दि पंचविंशतिका ६/७)।', 'Worship, service to gurus, study, restraint, austerity and giving are the six daily duties of a householder (Padmanandi Panchavimshatika 6/7).'),
    own: b('किस कर्म के लिए किस पर अधिक ध्यान दें, यह जोड़ी इस ऐप की है।', 'Which of them to stress for which karma is this app’s pairing.'),
    links: [jk('श्रावक', 'the shravaka'), jk('आवश्यक', 'daily duties'), SADHANA] },
  navkarJaap: { label: b('णमोकार जाप', 'Namokar jaap'), basis: 'agama',
    how: b('णमोकार मंत्र जैन धर्म का मूल मंत्र है। माला में १०८ मोती होते हैं।', 'The Namokar is the root mantra of Jainism. A mala has 108 beads.'),
    own: b('दिनों की संख्या और अवधि का सुझाव इस ऐप का है।', 'The suggested number of days and length are this app’s own.'), links: JAAP },
  karmaMantra: { label: b('कर्म और दशा के मंत्र', 'Mantras for a karma or period'), basis: 'shesh',
    how: b('किस कर्म के लिए कौन-सा जाप और कितनी बार, यह संकलित सूची से है।', 'Which jaap to use for which karma, and how often, comes from a compiled list.'),
    own: b('यह जोड़ी किसी देखे हुए मूल ग्रंथ में नहीं मिली। णमोकार का जाप सदा पर्याप्त है।', 'This pairing was not found in any original text seen so far. The Namokar jaap is always enough.'),
    links: [jk('मंत्र', 'mantra'), NOTE_REPORT, SADHANA] },
  tirthankarMantra: { label: b('इष्ट तीर्थंकर', 'Your Tirthankara'), basis: 'sankalita',
    how: b('तीर्थंकरों के जन्म-नक्षत्र तिलोयपण्णत्ती से हैं।', 'The birth stars of the Tirthankaras come from the Tiloyapannatti.'),
    own: b('आपके नक्षत्र से आराध्य तीर्थंकर चुनना इस ऐप का है। चौबीसों समान रूप से पूज्य हैं।', 'Choosing a Tirthankara from your star is this app’s own. All twenty-four are equally worshipped.'),
    links: [TLP, jk('तीर्थंकर', 'the Tirthankaras, with a table')] },
  bhaktamar: { label: b('भक्तामर पद्य', 'Bhaktamar verses'), basis: 'agama',
    how: b('पद्यों का पाठ दिगम्बर ४८-पद्य पाठ से मिलाया गया है।', 'The verses are matched with the Digambar text of 48 verses.'),
    own: b('कर्म या नक्षत्र से पद्य चुनना परम्परा और इस ऐप का है, आगम का नहीं।', 'Choosing a verse from a karma or star is tradition and this app’s own, not agama.'),
    links: [BKT, jk('भक्तामर_स्तोत्र', 'the Bhaktamar Stotra')] },
  meditation: { label: b('ध्यान', 'Meditation'), basis: 'agama',
    how: b('पंच परमेष्ठी के आलम्बन का ध्यान पदस्थ ध्यान है।', 'Meditation resting on the five supreme beings is padastha dhyana.'),
    own: b('समय, चरण और दिनों की संख्या इस ऐप के सुझाव हैं।', 'The timings, steps and number of days are this app’s suggestions.'),
    links: [jk('ध्यान', 'meditation'), jk('पदस्थध्यान', 'padastha meditation'), jk('परमेष्ठी', 'the five supreme beings')] },
  yantra: { label: b('यंत्र', 'Yantra'), basis: 'agama',
    how: b('जैनकोष में प्रचलित यंत्रों के चित्र और नाम हैं।', 'JainKosh gives the names and figures of the yantras in use.'),
    own: b('यहाँ का चित्र ध्यान का सरल आलम्बन है, प्रतिष्ठित यंत्र नहीं।', 'The figure here is a simple aid to meditation, not a consecrated yantra.'),
    links: [jk('यंत्र', 'yantras'), jk('सिद्धचक्र_यंत्र', 'the Siddhachakra yantra')] },
  anushthaan: { label: b('साधना-क्रम', 'Course of practice'), basis: 'sankalita',
    how: b('जाप, ध्यान और नियम शास्त्रीय साधनाएँ हैं।', 'Jaap, meditation and vows are practices from the texts.'),
    own: b('१०८ या ४० दिन का क्रम और उसके चरण इस ऐप की रचना हैं।', 'The course of 108 or 40 days and its stages are this app’s own.'),
    links: [jk('मंत्र', 'mantra'), jk('ध्यान', 'meditation'), jk('पिंडस्थध्यान', 'pindastha meditation')] },
  puja: { label: b('पूजा', 'Puja'), basis: 'agama',
    how: b('अष्ट-द्रव्य पूजा और अभिषेक का वर्णन जैनकोष के पूजा पृष्ठ पर है। यहाँ तेरापन्थ के अनुसार केवल प्रासुक जल का अभिषेक लिखा है।', 'JainKosh describes worship with eight offerings and abhisheka. Following the Terapanth, only abhisheka with pure water is given here.'),
    own: b('किस कर्म के लिए कौन-सी पूजा, यह जोड़ी इस ऐप की है।', 'Which puja to do for which karma is this app’s pairing.'),
    links: [jk('पूजा', 'worship'), jk('अभिषेक', 'abhisheka')] },
  panchKalyanak: { label: b('पंच कल्याणक', 'Five kalyanaks'), basis: 'agama',
    how: b('गर्भ, जन्म, तप, ज्ञान और निर्वाण। तिथियाँ प्रकाशित दिगम्बर कैलेंडरों से मिलाई गई हैं।', 'Conception, birth, renunciation, omniscience and nirvana. Dates are matched with published Digambar calendars.'),
    links: [jk('कल्याणक', 'the kalyanaks'), EOJ, CALENDAR_TEST] },
  solahKaran: { label: b('सोलहकारण भावना', 'Sixteen causes'), basis: 'agama',
    how: b('दर्शनविशुद्धि आदि सोलह भावनाएँ तीर्थंकर नामकर्म के बन्ध का कारण हैं।', 'Sixteen contemplations beginning with purity of faith are the causes of Tirthankara naam karma.'),
    links: [jk('षोडशकारण_भावना', 'the sixteen contemplations'), VVS] },
  navagraha: { label: b('नवग्रह विधान', 'Navagraha vidhan'), basis: 'grantha',
    how: b('किस ग्रह के साथ किन जिनेन्द्र की पूजा, यह विधान और स्तोत्र के पाठ से है। पूजा जिनेन्द्र की है, ग्रह की नहीं।', 'The Jina worshipped with each graha comes from the text of the vidhan and stotra. The Jina is worshipped, not the graha.'),
    own: b('गोचर से सुझाया गया दिन इस ऐप का है।', 'The day suggested from the transits is this app’s own.'), links: [NGV] },
  dharmaMarg: { label: b('धर्म मार्ग', 'Dharma path'), basis: 'sankalita',
    how: b('स्वाध्याय, सामायिक, व्रत और दान श्रावकाचार से हैं।', 'Study, samayik, vows and giving come from the conduct texts for householders.'),
    own: b('महीनों और दिनों में बाँटना इस ऐप की योजना है।', 'Dividing them into months and days is this app’s plan.'),
    links: [jk('श्रावक', 'the shravaka'), jk('सामायिक', 'samayik'), jk('स्वाध्याय', 'study')] },
  shravakVrat: { label: b('बारह व्रत', 'Twelve vows'), basis: 'agama',
    how: b('पाँच अणुव्रत, तीन गुणव्रत और चार शिक्षाव्रत।', 'Five small vows, three supporting vows and four vows of training.'),
    links: [jk('व्रत', 'vows'), jk('अणुव्रत', 'the small vows'), jk('गुणव्रत', 'supporting vows'), jk('शिक्षाव्रत', 'vows of training')] },
  prayashchitta: { label: b('प्रायश्चित्त', 'Atonement'), basis: 'agama',
    how: b('आलोचना और प्रतिक्रमण सहित प्रायश्चित्त के भेद। दोष का निर्णय गुरु के सामने होता है।', 'The kinds of atonement, with confession and pratikraman. A fault is settled before a guru.'),
    links: [jk('प्रायश्चित्त', 'atonement'), jk('आलोचना', 'confession'), jk('प्रतिक्रमण', 'pratikraman')] },
  tracker: { label: b('साधना ट्रैकर', 'Practice tracker'), basis: 'sankalita',
    how: b('यह केवल आपके अपने नियम दर्ज करने का साधन है।', 'This is only a way to record your own practice.'),
    own: b('९० दिन की योजना इस ऐप की है। इससे कर्म की कोई मात्रा नहीं नापी जाती।', 'The 90-day plan is this app’s own. It does not measure any amount of karma.'),
    links: [jk('निर्जरा', 'nirjara'), SADHANA] },

  // ── Calendar ───────────────────────────────────────────────────────────────
  vratDates: { label: b('व्रत की तिथियाँ', 'Fasting days'), basis: 'ganita',
    how: b('अष्टमी और चतुर्दशी दोनों पक्षों की। सूर्योदय के बाद छह घड़ी रहने वाली तिथि मानी जाती है।', 'Ashtami and chaturdashi of both fortnights. A tithi counts when it lasts six ghatis after sunrise.'),
    own: b('छह घड़ी का नियम छपे कैलेंडरों के मिलान से निकाला गया है; इसका मूल श्लोक अभी नहीं मिला।', 'The six-ghati rule was worked out from printed calendars; its original verse has not been found yet.'),
    links: [jk('अष्टमी_व्रत', 'the ashtami fast'), jk('प्रोषधोपवास', 'fasting on parva days'), CALENDAR_TEST, SNG] },
  parva: { label: b('पर्व', 'Festivals'), basis: 'agama',
    how: b('पर्व का मास और तिथि व्रत विधान संग्रह और दिगम्बर कैलेंडरों से; इस वर्ष का दिन गणना से।', 'The month and tithi come from the Vrata Vidhana Sangraha and Digambar calendars; this year’s day is calculated.'),
    links: [VVS, SNG, CALENDAR_TEST] },
  bhavana: { label: b('बारह भावनाएँ', 'Twelve contemplations'), basis: 'agama',
    how: b('अनित्य, अशरण आदि बारह अनुप्रेक्षाएँ।', 'The twelve reflections, beginning with impermanence and helplessness.'), links: [jk('अनुप्रेक्षा', 'the twelve reflections')] },
  muhurta: { label: b('शुभ समय', 'Favourable days'), basis: 'sankalita',
    how: b('चौथी, नौवीं और चौदहवीं तिथि को रिक्ता कहा गया है।', 'The fourth, ninth and fourteenth tithis are called rikta (empty).'),
    own: b('दिन को उत्तम, साधारण या वर्जित कहने की गिनती और कर्म से जोड़ना इस ऐप का है। धर्म-साधना के लिए हर दिन शुभ है।', 'Scoring a day as best, ordinary or avoided, and linking it to a karma, is this app’s own. Every day is good for dharma.'),
    links: [bj(114, b('तिथियों की संज्ञाएँ', 'classes of tithi')), code('src/lib/muhurtaEngine.ts', b('गिनती के नियम', 'scoring rules'))] },
  navatara: { label: b('नवतारा', 'Navatara'), basis: 'shesh',
    how: b('जन्म-नक्षत्र से आज के नक्षत्र तक गिनकर नौ के चक्र में तारा।', 'The star reached by counting from the birth star to today’s star in cycles of nine.'),
    links: [NOTE_GAP, code('src/lib/navataraEngine.ts', b('गिनती', 'the count'))] },
  mahayoga: { label: b('पंचांग योग', 'Panchang yogas'), basis: 'shesh',
    how: b('वार और नक्षत्र के मेल से बनने वाले योग।', 'Yogas formed by a weekday and a star together.'), links: [NOTE_GAP, code('src/lib/calendarEngine.ts', b('योग की तालिका', 'table of yogas'))] },
  tirtha: { label: b('तीर्थ क्षेत्र', 'Places of pilgrimage'), basis: 'agama',
    how: b('तीर्थंकरों के कल्याणक-स्थान जैनकोष की तीर्थंकर तालिका में हैं।', 'The places of the kalyanaks are in the JainKosh table of Tirthankaras.'),
    own: b('आपके लिए क्रम और यात्रा का समय इस ऐप का सुझाव है।', 'The order for you and the time to travel are this app’s suggestions.'),
    links: [jk('तीर्थ', 'places of pilgrimage'), jk('तीर्थंकर', 'the Tirthankaras, with a table')] },
  birthDetails: { label: b('जन्म विवरण', 'Birth details'), basis: 'ganita',
    how: b('नाम, समय और स्थान आपके दिए हुए हैं। शेष पंक्तियाँ उन्हीं से निकली हैं और अपने-अपने पृष्ठ पर स्रोत सहित हैं।', 'The name, time and place are what you gave. The other rows are derived from them and appear with sources on their own screens.'),
    links: [ASTRONOMY, PLANETS, UDAYA] },
} satisfies Record<string, FieldSource>;

/** Karma Milan exists only in the Android app, so it stays out of the web list. */
export const MILAN_SOURCE: FieldSource = {
  label: b('कर्म मिलान', 'Karma Milan'), basis: 'sankalita',
  how: b('दोनों कुण्डलियों की राशि, नक्षत्र, मुख्य कर्म, कर्म-दशा और तीर्थंकर आमने-सामने रखे गए हैं।', 'The rashi, star, main karma, karma period and Tirthankara of both charts are placed side by side.'),
  own: b('यह मिलान इस ऐप का अपना है। किसी ग्रंथ का गुण-मिलान यहाँ नहीं है और कोई अंक नहीं दिया जाता।', 'This comparison is the app’s own. It is not the point-matching of any text, and no score is given.'),
  links: [ASTRONOMY, TLP, UDAYA, NOTE_REPORT],
};

export type FieldSourceKey = keyof typeof FIELD_SOURCES;

/** Links for the longer explanations in fieldDerivations.ts. */
export const DERIVATION_LINKS: Record<string, SourceLink[]> = {
  moonLongitude: [ASTRONOMY, BACKTEST],
  birthNakshatra: [ASTRONOMY, bj(116, b('नक्षत्र', 'stars')), jk('नक्षत्र', 'the stars')],
  nakshatraPada: [ASTRONOMY, bj(121, b('चरण से राशि', 'rashi from the quarter'))],
  birthRashi: [ASTRONOMY, bj(121, b('राशियाँ', 'the rashis'))],
  ishtakaal: [ASTRONOMY, NOTE_REPORT],
  jainZodiacProjection: [jk('नक्षत्र', 'the stars'), jk('ज्योतिष_लोक', 'the world of the jyotishi devs'), NOTE_REPORT],
  tirthankarAffinity: [TLP, jk('तीर्थंकर', 'the Tirthankaras, with a table')],
  nakshatraNature: [bj(117, b('ध्रुव, चर, उग्र आदि संज्ञाएँ', 'classes of the stars'))],
  grahaPositions: [PLANETS, ASTRONOMY],
  bhavaSystem: [PLANETS, bj(255, b('भाव', 'houses')), bj(180, b('चलित चक्र', 'the chalit'))],
  nakshatraBirthSanctity: [TLP, jk('तीर्थंकर', 'the Tirthankaras, with a table')],
  dominantKarma: [jk('कर्म', 'karma'), NOTE_REPORT],
  mahadasha: [GKK('127, 192'), UDAYA],
  antardasha: [GKK('127'), UDAYA],
  pratyantardasha: [GKK('127'), UDAYA],
  gunasthana: [jk('गुणस्थान', 'the fourteen stages'), jk('सम्यग्दर्शन', 'right faith')],
  karmaIntensity: [GKK('192-193'), jk('उदय', 'udaya')],
  gandant: [bj(117, b('मूलसंज्ञक नक्षत्र', 'moola stars')), NOTE_GAP],
};
