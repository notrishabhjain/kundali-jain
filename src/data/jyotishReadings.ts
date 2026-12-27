// Direct chart readings, Hindi and English side by side.
//
// Source: BJ-NCS (Dr. Nemichandra Shastri, Bharatiya Jyotish, 9th ed.)
//   graha in bhava ........ pp. 261-266   rashi nature ........ pp. 121-123
//   Moon and Sun in rashi . p. 258        rising sign ......... pp. 376-377
//   dignity ............... pp. 254-255   friendship .......... p. 195
//   aspects ............... p. 254        judging a bhava ..... p. 257
//   bhava subjects ........ pp. 255-256   Vimshottari ......... pp. 198-202
//   period results ........ pp. 379-385   rise of fortune ..... p. 366
// Extract: references/extracted/BJ-NCS__graha_bhava_dasha_phala.md
//
// These are paraphrases. The book also makes statements about disease, death,
// a spouse's or parent's harm, childlessness, caste, looks and sexual conduct.
// None of those is carried over, and an entry whose source line holds nothing
// else is left empty. The grahas stay nimitta: they indicate, they do not cause.

export interface Bi { hi: string; en: string }
const b = (hi: string, en: string): Bi => ({ hi, en });

export const GRAHA_KEYS = ['Surya', 'Chandra', 'Mangal', 'Budha', 'Guru', 'Shukra', 'Shani', 'Rahu', 'Ketu'] as const;
export type ReadingGraha = (typeof GRAHA_KEYS)[number];

export const GRAHA_NAME: Record<ReadingGraha, Bi> = {
  Surya: b('सूर्य', 'Sun'), Chandra: b('चन्द्र', 'Moon'), Mangal: b('मंगल', 'Mars'), Budha: b('बुध', 'Mercury'),
  Guru: b('गुरु', 'Jupiter'), Shukra: b('शुक्र', 'Venus'), Shani: b('शनि', 'Saturn'), Rahu: b('राहु', 'Rahu'), Ketu: b('केतु', 'Ketu'),
};

export const RASHI_NAME: Bi[] = [
  b('मेष', 'Aries'), b('वृष', 'Taurus'), b('मिथुन', 'Gemini'), b('कर्क', 'Cancer'), b('सिंह', 'Leo'), b('कन्या', 'Virgo'),
  b('तुला', 'Libra'), b('वृश्चिक', 'Scorpio'), b('धनु', 'Sagittarius'), b('मकर', 'Capricorn'), b('कुम्भ', 'Aquarius'), b('मीन', 'Pisces'),
];

/** Rows are "strength hi | strength en | caution hi | caution en", houses 1-12.
 *  Source: BJ-NCS pp. 261-266 */
const ROWS: Record<ReadingGraha, string> = {
  Surya: `आप स्वाभिमानी और साहसी हैं; आगे रहकर काम करते हैं|You are self-respecting and brave, and you lead from the front|क्रोध जल्दी आता है और धन एक-सा नहीं टिकता|Your temper rises fast and money does not stay steady
आप सम्पत्ति जोड़ते हैं और भाग्य साथ देता है|You build wealth and fortune supports you|पैसे और परिवार की बात पर विवाद हो जाता है|Money and family matters turn into arguments
आप पराक्रमी हैं; अपने साहस से प्रतिष्ठा और सत्ता-पक्ष से मान पाते हैं|You are courageous and earn standing and official respect by your own effort|भाई-बन्धुओं का साथ कम मिलता है|You get little support from siblings and relatives
आपका मन विद्या में लगता है|You are drawn to learning|घर की चिन्ता रहती है, स्वभाव कठोर हो जाता है और पैतृक सम्पत्ति घटती है|Home weighs on you, you turn hard, and inherited property shrinks
आप बुद्धिमान और सदाचारी हैं|You are intelligent and principled|गुस्सा जल्दी आता है और निर्णय बिगाड़ता है|Quick anger spoils your judgement
आप विरोधियों पर भारी पड़ते हैं; तेजस्वी, न्यायप्रिय और समर्थ हैं|You overcome opponents; you are forceful, fair and capable||
आप सम्बन्धों में भी अपना स्वाभिमान नहीं छोड़ते|You keep your self-respect in every relationship|कठोरता से दाम्पत्य में तनाव और अधिकारियों से टकराव होता है|Hardness strains the marriage and brings friction with authority
आप धन और सुख के साधन जुटा लेते हैं|You manage to secure money and comfort|अधीरता और चिन्ता आपको थकाती है|Impatience and worry wear you down
आप साहसी, सदाचारी और स्वभाव से नेता हैं; तप और धर्म में रुचि है|You are bold, principled and a natural leader, with a pull towards austerity and dharma||
आप काम में कुशल और प्रतापी हैं; पद, मान और अधिकार आपका क्षेत्र है|You are skilled and commanding at work; position, respect and authority are your field||
आप धनवान, स्वाभिमानी और कम बोलने वाले हैं; आय मजबूत है|You are prosperous, self-respecting and sparing with words; income is strong||
आप घर से दूर भी अपना जीवन बना लेते हैं|You can build a life far from home|उदासीनता और आलस्य काम रोकते हैं; मित्रों से दूरी बनती है|Indifference and laziness hold you back, and friends drift away`,
  Chandra: `आप सुखी, समर्थ और व्यवसाय-कुशल हैं; संगीत प्रिय है|You are content, capable and good at business, and you love music||
आपकी वाणी मधुर है; आप सहनशील, शान्तिप्रिय और भाग्यवान हैं|You speak sweetly; you are patient, peace-loving and fortunate||
आप प्रसन्नचित्त, आस्तिक और मधुरभाषी हैं; लोग आपसे जुड़ते हैं|You are cheerful, devout and well-spoken, and people take to you||
आप उदार, दानी और बुद्धिमान हैं; घर का सुख है और विवाह के बाद भाग्य खुलता है|You are generous and wise, with a happy home; fortune opens after marriage||
आप सदाचारी और क्षमाशील हैं|You are principled and forgiving|मन चंचल है; सट्टे जैसे जोखिम की ओर खिंचता है|Your mind is restless and is drawn to speculative risk
आप सहायकों और सहकर्मियों से घिरे रहते हैं|You have helpers and co-workers around you|खर्च हाथ से निकल जाता है और मन एक बात से चिपक जाता है|Spending slips out of hand and your mind clings to one thing
आप सभ्य, धैर्यवान और विचारशील हैं; व्यापार, यात्रा और साझेदारी में नाम पाते हैं|You are courteous, patient and thoughtful, and make a name in trade, travel and partnership|अभिमान बीच में आ जाता है|Pride gets in the way
आप व्यापार से लाभ लेते हैं|You profit from business|ईर्ष्या और अधिक बोलना उलझन बढ़ाते हैं; बन्धन आपको दुखी करता है|Envy and over-talking create trouble, and restrictions make you unhappy
आप धर्मात्मा, न्यायी और विद्वान हैं; सम्पत्ति, यात्रा और विद्या तीनों साथ चलते हैं|You are devout, fair and learned; wealth, travel and study go together||
आप काम में कुशल और यशस्वी हैं; दयालु, सन्तोषी और जन-हित में लगे रहते हैं|You are skilled and well regarded at work; kind, content and concerned with public good|निर्णय में दृढ़ता कम पड़ती है|You are not firm enough when deciding
आप गुणी और लोकप्रिय हैं; सम्पत्ति, यश और राजकाज में दक्षता है|You are able and popular, with wealth, a good name and skill in administration|मन बार-बार बदलता है|You change your mind often
आप मृदुभाषी हैं और एकान्त में गहरा सोचते हैं|You are soft-spoken and think deeply in solitude|खर्च अधिक है; चिन्ता और भीतर का क्रोध शान्ति छीनते हैं|You overspend, and worry and hidden anger take away your peace`,
  Mangal: `आप साहसी और महत्त्वाकांक्षी हैं|You are daring and ambitious|बिना सोचे कदम उठाते हैं, इससे काम-धन्धे में हानि होती है|You act without thinking, and work suffers for it
आप धर्म से लगाव रखते हैं|You are attached to dharma|कटु वाणी से परिवार में कलह होता है और धन नहीं टिकता|Harsh speech brings family quarrels and money does not stay
आप शूरवीर, धैर्यवान और प्रसिद्ध हैं; अपने बल पर जीतते हैं|You are brave, patient and well known; you win by your own strength|वाणी कटु है और भाइयों से खिंचाव रहता है|Your speech is sharp and relations with siblings are tense
आप वाहन और भूमि का सुख पाते हैं और लाभ में रहते हैं|You enjoy vehicles and land and come out ahead|घर से दूर रहना पड़ता है और अपनों से विरोध होता है|You have to live away from home and clash with your own people
आपकी बुद्धि तेज और उग्र है|Your intellect is quick and fierce|चंचलता और बुरी आदतें पढ़ाई तथा सन्तान-सम्बन्ध में तनाव लाती हैं|Restlessness and bad habits strain studies and relations with children
आप बलवान और धैर्यशाली हैं; मुकाबले में विरोधी हारते हैं|You are strong and steady; rivals lose to you|ऋण और अधिक खर्च पर रोक जरूरी है|Debt and overspending need a firm limit
||तुरन्त क्रोध और कटु वाणी से दाम्पत्य में कलह तथा धन की हानि होती है|Instant anger and sharp words bring conflict in marriage and loss of money
|| कठोर वाणी, व्यसन और धन की चिन्ता आपके सबसे बड़े अवरोध हैं|Harsh speech, addictions and money worries are your biggest obstacles
आप नेता हैं; अधिकार और यश पाते हैं|You are a leader and gain authority and a name|अभिमान, ईर्ष्या और असन्तोष लाभ घटाते हैं|Pride, envy and discontent cut into your gains
आप धनवान, यशस्वी और स्वाभिमानी हैं; काम में सबसे आगे रहते हैं|You are prosperous, well known and self-respecting, and stay ahead at work||
आप साहस और धैर्य से लाभ कमाते हैं; न्याय का पक्ष लेते हैं|You earn through courage and patience, and side with what is fair|कटु वाणी और दिखावा झगड़ा कराते हैं|Sharp speech and showing off cause quarrels
||उग्रता, ऋण और फिजूलखर्ची आपकी कमाई बहा देते हैं|Aggression, debt and waste drain what you earn`,
  Budha: `आप गणित और तर्क में तेज, विनोदी और उदार हैं; मीठा बोलते हैं और सोचकर खर्च करते हैं|You are quick with numbers and logic, witty and generous; you speak pleasantly and spend carefully||
आप प्रभावशाली वक्ता हैं; बोलने, सलाह देने और सौदे कराने से कमाते हैं तथा बचत करते हैं|You are a persuasive speaker; you earn by speaking, advising and closing deals, and you save||
आप कार्य-दक्ष और परिश्रमी हैं; लेखन, सम्पादन, यात्रा और व्यवसाय आपके क्षेत्र हैं|You are efficient and hard-working; writing, editing, travel and business are your fields|मन चंचल है और निर्णायक समय पर संकोच होता है|Your mind wanders and you hesitate at the decisive moment
आप विद्वान, नीतिवान और उदार हैं; घर, वाहन और बन्धुओं का सुख है|You are learned, principled and generous, with the comfort of home, vehicles and family|आलस्य आपकी गति रोकता है|Laziness slows you down
आपकी बुद्धि कुशाग्र है; आप प्रसन्न, उद्यमी और सम्मानित हैं|Your mind is sharp; you are cheerful, enterprising and respected||
आप विवेकी और परिश्रमी हैं; तर्क से पक्ष रखते हैं|You are discerning and hard-working, and argue your case with logic|बहस झगड़ा बन जाती है; अभिमान और आलस्य नुकसान करते हैं|Debate turns into dispute; pride and laziness cost you
आप व्यवसाय-कुशल, उदार और सुखी हैं; लेखन और साझेदारी से धन आता है|You are good at business, generous and content; writing and partnership bring money||
आप प्रतिष्ठित, धनवान और धर्मात्मा हैं; बोलने तथा न्याय करने की क्षमता है|You are respected, prosperous and devout, able to speak and to judge fairly|मन के भीतर दुख और अभिमान रहता है|You carry inner sorrow and pride
आप सदाचारी, विद्वान और भाग्यवान हैं; लेखन, ज्योतिष और सम्पादन में नाम है|You are principled, learned and fortunate, with a name in writing, jyotish or editing||
आप सत्यवादी, व्यवहार-कुशल और लोक-मान्य हैं; बुद्धि से पद और मान पाते हैं|You are truthful, tactful and publicly respected; your intellect earns position and honour||
आप धनवान, ईमानदार और प्रसिद्ध हैं; विचार से लाभ कमाते हैं|You are prosperous, honest and well known; your ideas earn for you||
आप विद्वान, शास्त्र के जानकार और कम बोलने वाले हैं; लेखन तथा कानून में दक्ष हैं|You are learned, versed in scripture and sparing with words, able in writing and law|आलस्य अवसर छीनता है|Laziness costs you opportunities`,
  Guru: `आप विद्वान, कर्मठ, स्पष्टवक्ता और विनम्र हैं; धर्म और सम्मान आपके साथ हैं|You are learned, industrious, frank and humble; dharma and respect go with you||
आप मधुरभाषी, सदाचारी और लोक-मान्य हैं; सम्पत्ति अच्छे कर्म से आती है|You are well-spoken, principled and respected; wealth comes from good work||
आप संयमी, शास्त्र के जानकार और लेखन-कुशल हैं; यात्रा और व्यवसाय से बढ़ते हैं|You are self-controlled, versed in scripture and able in writing; travel and business help you grow||
आप कर्मठ और व्यवहार-कुशल हैं; माता-पिता के भक्त हैं तथा यश और राज-मान्यता पाते हैं|You are industrious and tactful, devoted to your parents, and gain a good name and official recognition|भोग-सुविधा की चाह बढ़ जाती है|The wish for comfort grows
आप आस्तिक, नीति-कुशल और लोकप्रिय हैं; कुल में श्रेष्ठ माने जाते हैं|You are devout, wise in conduct and popular, counted among the best of your family||
आप विवेकी, विद्वान और उदार हैं; मीठी वाणी से विरोधी भी शान्त होते हैं|You are discerning, learned and generous; your gentle speech calms even opponents||
आप भाग्यवान, नम्र और धैर्यवान हैं; अच्छे वक्ता और प्रमुख व्यक्ति हैं|You are fortunate, humble and patient, a good speaker and a leading figure||
आप शान्त, शीलवान और विवेकी हैं; गूढ़ विद्या और ग्रन्थ-रचना में रुचि है|You are calm, virtuous and discerning, drawn to deep study and writing|लोभ और मित्रों पर अन्धा भरोसा धन घटाते हैं|Greed and blind trust in friends reduce your money
आप भक्त, तपस्वी स्वभाव के, भाग्यवान और यशस्वी हैं; धर्म आपका सबसे बड़ा बल है|You are devoted, austere by nature, fortunate and renowned; dharma is your greatest strength||
आप सत्कर्मी, सत्यवादी और स्वतन्त्र विचारक हैं; पद, धन और राज-मान्यता पाते हैं|You act rightly, speak the truth and think independently; you gain position, wealth and official recognition||
आप लाभ कमाने वाले, सन्तोषी और विद्वान हैं; धन अच्छे काम में लगाते हैं|You earn well, are content and learned, and spend on good causes||
आप उदार, परोपकारी और मितव्ययी हैं; शास्त्र और योग में रुचि है|You are generous, helpful and thrifty, drawn to scripture and yoga|आलस्य और लोभ भीतर से रोकते हैं|Laziness and greed hold you back from within`,
  Shukra: `आप मधुरभाषी, विद्वान और सुख-सम्पन्न हैं|You are well-spoken, learned and live in comfort|विलास की चाह संयम तोड़ती है|The wish for luxury breaks your restraint
आप धनवान, यशस्वी और समय पहचानने वाले हैं; परिवार का सुख और लोकप्रियता है|You are prosperous, well regarded and a good judge of timing, with family happiness and popularity||
आप धनी, कलाप्रिय और पराक्रमी हैं; यात्रा से भाग्य बढ़ता है|You are well off, artistic and spirited; travel improves your fortune|कंजूसी और आलस्य रोकते हैं|Miserliness and laziness hold you back
आप परोपकारी, आस्तिक और व्यवहार-दक्ष हैं; घर का सुख भरपूर है|You are helpful, devout and tactful, with a very happy home|विलास पर ध्यान बँट जाता है|Luxury divides your attention
आप प्रतिभाशाली, उदार और न्यायप्रिय हैं; कला, वाणी और व्यवसाय से लाभ है|You are talented, generous and fair, and gain through art, speech and business||
आपके मित्र बहुत हैं और विरोधी टिकते नहीं; खर्च सँभालकर करते हैं|You have many friends, rivals do not last, and you spend carefully|सुख और वैभव में कमी खटकती है|You feel the lack of comfort and luxury
आप उदार और लोकप्रिय हैं; दाम्पत्य सुखी है और विवाह के बाद भाग्य खुलता है|You are generous and popular, the marriage is happy, and fortune opens after it|मन चंचल और विलासी हो जाता है|Your mind turns restless and pleasure-seeking
आप यात्रा-प्रिय और विद्या में गहरे उतरने वाले हैं|You like travel and go deep into study|क्रोध और रूखापन दुख बढ़ाते हैं|Anger and coldness add to your sorrow
आप आस्तिक, दयालु और गुणी हैं; तीर्थयात्रा और घर दोनों का सुख है|You are devout, kind and able, happy both at home and on pilgrimage||
आप ऐश्वर्यवान, न्यायप्रिय और विजयी हैं; काम में भाग्य साथ देता है|You are prosperous, fair and successful; fortune supports your work|लोभ बढ़ने न दें|Do not let greed grow
आपका धन टिकता है; लोकप्रिय, परोपकारी और गुणों के पारखी हैं|Your money stays; you are popular, helpful and a good judge of merit||
आप न्यायशील और मितव्ययी हैं; धन जुटा लेते हैं|You are fair and thrifty, and you do gather money|आलस्य और भोजन-भोग में अति से बचें|Avoid laziness and excess in food and pleasure`,
  Shani: `||साधन कम रहते हैं; जो मिलता है, परिश्रम से मिलता है|Means are short; what you get, you get by effort
आप लाभ कमा लेते हैं|You do earn|कटु वाणी परिवार से दूर करती है|Harsh speech distances you from family
आप विवेकी, विद्वान और फुर्तीले हैं; सभा में चतुर हैं और विरोधी हारते हैं|You are discerning, learned and quick, sharp in public, and rivals lose to you||
आप भाग्यवान हैं|You are fortunate|घर में उदासीनता और जल्दी क्रोध शान्ति छीनते हैं|Coldness at home and quick anger take away peace
आप विद्वान हैं और घूमकर सीखते हैं|You are learned and learn by moving about|आलस्य, उदासीनता और चंचलता पढ़ाई बीच में छुड़ाते हैं|Laziness, indifference and restlessness break your studies
आप बलवान हैं; विरोधी टिकते नहीं; लेखन और योग में रुचि है|You are strong and rivals do not last; you like writing and yoga|नियम और आचरण ढीले पड़ते हैं|Your discipline slips
आप बहुत घूमते हैं और जीवनसाथी से जुड़े रहते हैं|You travel a lot and stay attached to your spouse|क्रोध और आलस्य से साझेदारी तथा धन को हानि होती है|Anger and laziness damage partnership and money
आप विद्वान और भीतर से उदार हैं|You are learned and generous at heart|डर और बातों का घुमाव भरोसा घटाते हैं|Fear and evasive talk reduce people’s trust in you
आप धर्मात्मा और साहसी हैं; यात्राएँ बहुत हैं और विरोधी टिकते नहीं|You are devout and brave; you travel much and rivals do not last|अधिक बोलना और भाइयों से दूरी खलती है|Talking too much and distance from siblings hurt you
आप नेता, न्यायप्रिय और महत्त्वाकांक्षी हैं; परिश्रम से अधिकार और धन पाते हैं|You are a leader, fair and ambitious; hard work brings authority and wealth|काम के बीच में रुक जाना आपकी कमजोरी है|Stopping midway is your weakness
आप परिश्रमी, नीतिवान और व्यवसाय-कुशल हैं; लाभ स्थिर है|You are hard-working, principled and good at business; gains are steady|क्रोध और चंचलता से बचें|Guard against anger and restlessness
||व्यर्थ खर्च, कटु वाणी और आलस्य आपका सबसे बड़ा नुकसान हैं|Waste, harsh speech and laziness are your biggest losses`,
  Rahu: `आप मनस्वी हैं; अपनी राह स्वयं चुनते हैं|You are strong-minded and choose your own road|स्वार्थ और व्यवस्था से टकराव आपको अकेला करते हैं|Selfishness and conflict with authority isolate you
आप संग्रह करते हैं और घर से दूर जाकर बनते हैं|You save, and you make it far from home|कठोर वाणी और ईर्ष्या से परिवार दूर होता है|Harsh speech and envy push family away
आप दृढ़ विवेक वाले, बलवान और विद्वान हैं; यात्रा और व्यवसाय में सफल हैं|You have firm judgement, strength and learning, and succeed in travel and business||
||असन्तोष घर की शान्ति घटाता है; भीतर की बात छिपाने से दूरी बढ़ती है|Discontent reduces peace at home, and hiding what you feel adds distance
आप कर्मठ हैं; शास्त्र और अध्ययन प्रिय हैं|You are industrious and like scripture and study|उलझी सोच और पैतृक धन का खर्च सँभालें|Watch confused thinking and the spending of family money
आप पराक्रमी हैं; विरोधियों को हराकर बड़े काम करते हैं और बाहरी लोगों से लाभ पाते हैं|You are courageous; you beat rivals, take on big work and gain through outsiders||
आप चतुर हैं और बहुत घूमते हैं|You are clever and travel a lot|लोभ से व्यापार और साझेदारी में हानि होती है|Greed brings loss in business and partnership
||क्रोध और व्यर्थ की बातें उलझन बढ़ाती हैं|Anger and idle talk add to your troubles
आप धर्मात्मा हैं और तीर्थयात्रा करते हैं|You are devout and go on pilgrimage|मेहनत अधिक और फल देर से है|The effort is great and the result comes late
आप मितव्ययी हैं; चन्द्र साथ हो तो यह बड़े पद का योग है|You are thrifty; with the Moon alongside, this is a combination for high position|अनियमित काम और आलस्य पद को रोकते हैं|Irregular work and laziness block your rise
आप परिश्रमी हैं और हाथ में लिया काम पूरा करते हैं|You work hard and finish what you take up|लाभ अनियमित है|Gains are irregular
आप परिश्रमी हैं और सेवा में लगे रहते हैं|You work hard and stay in service|बिना विचार का खर्च और चिन्ता रोकें|Stop unthinking expense and worry`,
  Ketu: `||चंचलता और संकोच आपको रोकते हैं|Restlessness and timidity hold you back
||धन और अधिकारियों को लेकर भय रहता है; परिवार में विरोध होता है|You are anxious about money and authority, and meet opposition in the family
||मन चंचल है; व्यर्थ की बहस शक्ति खाती है|Your mind is restless, and pointless argument eats your energy
||घर के काम में उत्साह टूटता है; अधिक बोलना काम घटाता है|Enthusiasm for home matters breaks, and talking replaces doing
||गलत सलाह और भ्रम निर्णय बिगाड़ते हैं|Wrong advice and confusion spoil decisions
आप मितव्ययी और सुखी हैं; बाधाएँ हटती जाती हैं|You are thrifty and content, and obstacles keep clearing|झगड़े में न पड़ें|Stay out of quarrels
||साझेदारी में भ्रम और विरोधी का भय सुख घटाता है|Confusion in partnership and fear of rivals reduce happiness
आप चतुर हैं|You are clever|गलत संगति आपका तेज घटाती है|Bad company dims you
आप सुख की खोज में लगे रहते हैं|You keep looking for happiness|मेहनत व्यर्थ जाती है और श्रेय नहीं मिलता|Effort goes to waste and you do not get the credit
||अभिमान और बिना दिशा का परिश्रम पद को रोकते हैं; पिता से मतभेद रहता है|Pride and undirected effort block your rise, and you differ with your father
आपकी बड़ी बाधाएँ टल जाती हैं|Your larger obstacles pass|अपने ही निर्णय से अपना नुकसान होता है|Your own decisions cause your losses
||चंचल बुद्धि से खर्च बढ़ता है और भरोसा टूटता है|A restless mind raises expenses and breaks trust`,
};

export interface PlacementReading { plus: Bi | null; minus: Bi | null }
export const GRAHA_IN_BHAVA = Object.fromEntries(
  GRAHA_KEYS.map((g) => [g, ROWS[g].split('\n').map((row): PlacementReading => {
    const parts = row.split('|').map((s) => s.trim());
    // A row that opens with "||" has no strength in the source.
    const [ph, pe, mh, me] = parts;
    return { plus: ph ? b(ph, pe) : null, minus: mh ? b(mh, me) : null };
  })]),
) as Record<ReadingGraha, PlacementReading[]>;

/** Source: BJ-NCS pp. 255-256 */
export const BHAVA: { name: Bi; subject: Bi; strong: Bi; mixed: Bi; weak: Bi }[] = [
  { name: b('व्यक्तित्व', 'Personality'), subject: b('स्वभाव, विवेक और आत्मबल', 'nature, judgement and self-strength'),
    strong: b('आपका व्यक्तित्व मजबूत है। लोग आपकी बात सुनते हैं और आप अपने बल पर आगे बढ़ते हैं।', 'You have a strong personality. People listen to you and you move ahead on your own strength.'),
    mixed: b('आपमें क्षमता पूरी है, पर मन और निर्णय हर दिन एक-से नहीं रहते।', 'You have the ability, but your mood and decisions are not the same every day.'),
    weak: b('आत्मविश्वास आपका सबसे जरूरी काम है। आप अपनी क्षमता को कम आँकते हैं।', 'Confidence is your most important work. You underrate your own ability.') },
  { name: b('धन और वाणी', 'Money and speech'), subject: b('संचित धन, परिवार और वाणी', 'savings, family and speech'),
    strong: b('धन आपके पास टिकता है। आपकी वाणी और व्यवहार कमाई का साधन हैं।', 'Money stays with you. Your speech and manner help you earn.'),
    mixed: b('धन आता है और निकलता भी है। नियमित बचत से ही वह टिकता है।', 'Money comes and also goes. Only regular saving makes it stay.'),
    weak: b('बचत आपकी कमजोर कड़ी है। कठोर वाणी और बिना योजना का खर्च धन घटाते हैं।', 'Saving is your weak link. Harsh speech and unplanned spending reduce money.') },
  { name: b('साहस और भाई-बहन', 'Courage and siblings'), subject: b('साहस, परिश्रम और भाई-बहन', 'courage, effort and siblings'),
    strong: b('साहस और परिश्रम आपकी असली पूँजी हैं। आप स्वयं पहल करके सफल होते हैं।', 'Courage and effort are your real capital. You succeed by taking the first step.'),
    mixed: b('आप मेहनती हैं, पर निर्णायक समय पर रुक जाते हैं।', 'You work hard but pause at the decisive moment.'),
    weak: b('पहल करने में संकोच आपको पीछे रखता है। छोटे, रोज के कदम इसे बदलते हैं।', 'Hesitating to begin keeps you behind. Small daily steps change this.') },
  { name: b('घर, माता और सम्पत्ति', 'Home, mother and property'), subject: b('घर, माता, भूमि, वाहन और मन की शान्ति', 'home, mother, land, vehicles and peace of mind'),
    strong: b('घर और सम्पत्ति का पक्ष मजबूत है। परिवार आपको सहारा देता है।', 'Home and property are strong. Your family supports you.'),
    mixed: b('घर और सम्पत्ति का सुख है, पर उसके साथ दौड़-धूप और मतभेद भी हैं।', 'You have the comfort of home and property, along with rushing about and disagreements.'),
    weak: b('घर की शान्ति के लिए आपको अधिक प्रयास करना पड़ता है। दूरी और मतभेद बने रहते हैं।', 'You have to work harder for peace at home. Distance and disagreements persist.') },
  { name: b('बुद्धि, शिक्षा और सन्तान', 'Intellect, study and children'), subject: b('बुद्धि, विद्या और सन्तान', 'intellect, learning and children'),
    strong: b('आपकी बुद्धि तेज है। पढ़ाई, योजना और सलाह देना आपका बल है।', 'Your mind is sharp. Study, planning and advising are your strengths.'),
    mixed: b('समझ अच्छी है, पर ध्यान बँटता है। एक विषय पर टिकने से फल दुगुना होता है।', 'Your understanding is good but attention scatters. Staying with one subject doubles the result.'),
    weak: b('एकाग्रता टूटती है और निर्णय जल्दी में होते हैं। नियमित स्वाध्याय इसे सुधारता है।', 'Concentration breaks and decisions are rushed. Regular study improves this.') },
  { name: b('विरोधी, ऋण और सेवा', 'Rivals, debt and service'), subject: b('विरोधी, ऋण और संघर्ष', 'rivals, debt and struggle'),
    strong: b('मुकाबले में आप भारी पड़ते हैं। विरोधी और बाधाएँ आपको रोक नहीं पातीं।', 'You come out on top in a contest. Rivals and obstacles do not stop you.'),
    mixed: b('संघर्ष आते हैं और आप उनसे निकलते भी हैं, पर शक्ति खर्च होती है।', 'Struggles come and you get through them, but they cost you energy.'),
    weak: b('ऋण और विवाद आपको थकाते हैं। झगड़े से दूर रहना ही आपकी जीत है।', 'Debt and disputes tire you. Staying out of quarrels is your victory.') },
  { name: b('विवाह और साझेदारी', 'Marriage and partnership'), subject: b('दाम्पत्य, साझेदारी और व्यापार', 'marriage, partnership and trade'),
    strong: b('दाम्पत्य और साझेदारी आपको आगे बढ़ाते हैं। सही साथ से आपका भाग्य खुलता है।', 'Marriage and partnership move you forward. The right companion opens your fortune.'),
    mixed: b('सम्बन्ध में प्रेम है, पर अपेक्षाएँ टकराती हैं। खुलकर बात करने से वह निभता है।', 'There is affection, but expectations clash. Open talk keeps the bond going.'),
    weak: b('सम्बन्ध में धैर्य की परीक्षा है। क्रोध और चुप्पी दोनों दूरी बढ़ाते हैं।', 'Relationships test your patience. Anger and silence both create distance.') },
  { name: b('बदलाव और चिन्ता', 'Upheaval and worry'), subject: b('अचानक बदलाव, ऋण और मन की चिन्ता', 'sudden change, liabilities and inner worry'),
    strong: b('अचानक आए बदलाव में आप टूटते नहीं। गहरी खोज और शोध आपका बल है।', 'Sudden change does not break you. Deep inquiry and research are your strength.'),
    mixed: b('जीवन में अचानक मोड़ आते हैं। आप सँभलते हैं, पर चिन्ता देर तक रहती है।', 'Life takes sudden turns. You recover, but worry lingers.'),
    weak: b('चिन्ता आपकी शक्ति खाती है। उधार और अनिश्चित सौदों से दूरी आपके हित में है।', 'Worry eats your energy. Keeping away from borrowing and uncertain deals serves you.') },
  { name: b('भाग्य और धर्म', 'Fortune and dharma'), subject: b('भाग्य, धर्म, पिता और तीर्थयात्रा', 'fortune, dharma, father and pilgrimage'),
    strong: b('भाग्य आपके साथ है। धर्म, गुरु और यात्रा से आपके रास्ते खुलते हैं।', 'Fortune is with you. Dharma, teachers and travel open your way.'),
    mixed: b('भाग्य परिश्रम के पीछे चलता है। फल आता है, पर अपेक्षा से देर में।', 'Fortune follows effort. Results come, but later than you expect.'),
    weak: b('आपका भाग्य बना-बनाया नहीं है; आप उसे बनाते हैं। लगातार परिश्रम और धर्म ही आधार हैं।', 'Your fortune is not ready-made; you build it. Steady effort and dharma are the base.') },
  { name: b('काम और पद', 'Career and position'), subject: b('काम, पद, मान और अधिकार', 'work, position, respect and authority'),
    strong: b('काम और पद आपकी कुण्डली का मजबूत पक्ष है। जिम्मेदारी और मान दोनों आपके हिस्से आते हैं।', 'Career is a strong side of your chart. Responsibility and respect both come to you.'),
    mixed: b('काम में नाम है, पर दिशा बदलती रहती है। एक क्षेत्र में टिकने से पद बढ़ता है।', 'You have a name at work, but the direction keeps changing. Staying in one field raises your position.'),
    weak: b('काम में पहचान देर से आती है। अनुशासन और एक दिशा आपकी सबसे बड़ी जरूरत है।', 'Recognition at work comes late. Discipline and one direction are your greatest need.') },
  { name: b('आय और लाभ', 'Income and gains'), subject: b('आय, लाभ और मित्र', 'income, gains and friends'),
    strong: b('आय का पक्ष मजबूत है। एक से अधिक स्रोत और अच्छे सम्पर्क आपको लाभ देते हैं।', 'Income is strong. More than one source and good contacts bring you gains.'),
    mixed: b('आय है, पर एक-सी नहीं। कभी अधिक, कभी कम रहती है।', 'There is income, but it is uneven, sometimes high and sometimes low.'),
    weak: b('लाभ परिश्रम से कम मिलता है। जोखिम छोड़कर नियमित आय पर टिकना आपके हित में है।', 'Gains fall short of effort. Dropping risk and holding to regular income serves you.') },
  { name: b('खर्च और दूर देश', 'Spending and distant places'), subject: b('खर्च, दान और दूर देश', 'spending, giving and distant places'),
    strong: b('आप खर्च पर पकड़ रखते हैं और दान में सुख पाते हैं। दूर के स्थान आपको लाभ देते हैं।', 'You keep control of spending and enjoy giving. Distant places benefit you.'),
    mixed: b('खर्च आय के साथ चलता है। घर से दूर अवसर हैं, पर खर्च भी वहीं बढ़ता है।', 'Spending keeps pace with income. There are chances away from home, and expenses too.'),
    weak: b('खर्च आपके हाथ से निकलता है। बिना हिसाब का खर्च बन्द करना पहला उपाय है।', 'Spending slips out of your hands. Ending unaccounted spending is the first remedy.') },
];

/** Moon sign: the mind. Source: BJ-NCS pp. 121-123 (nature), p. 258 (Moon in rashi) */
export const MOON_SIGN: { nature: Bi; strength: Bi; watch: Bi | null }[] = [
  { nature: b('आप साहसी और स्वाभिमानी हैं; मित्रों के लिए खड़े रहते हैं।', 'You are bold and proud, and you stand by your friends.'), strength: b('निर्णय तुरन्त लेते हैं और डरते नहीं।', 'You decide at once and are not afraid.'), watch: b('उतावलापन', 'haste') },
  { nature: b('आप शान्त और प्रसन्न हैं; समझ-बूझकर काम करते हैं।', 'You are calm and cheerful, and act after thinking.'), strength: b('संसार के काम में दक्ष और दानी हैं।', 'You are capable in worldly affairs and generous.'), watch: b('स्वार्थ और सुख का मोह', 'self-interest and love of comfort') },
  { nature: b('आप पढ़ने और सीखने वाले हैं; बात का मर्म तुरन्त पकड़ते हैं।', 'You are a learner who grasps the heart of a matter at once.'), strength: b('शिल्प, भाषा और विद्या में निपुण हैं।', 'You are skilled in craft, language and study.'), watch: b('सुख-भोग में मन का बँटना', 'distraction by pleasure') },
  { nature: b('आप भावुक, लज्जाशील और कृतज्ञ हैं; समय के अनुसार ढल जाते हैं।', 'You are feeling, modest and grateful, and adapt to the times.'), strength: b('बुद्धि श्रेष्ठ है और उन्नति के लिए लगातार प्रयास करते हैं।', 'Your intellect is fine and you keep striving to progress.'), watch: b('भावना में बह जाना', 'being carried away by feeling') },
  { nature: b('आप गम्भीर, उदार और स्वतन्त्रता-प्रिय हैं।', 'You are serious, generous and love your freedom.'), strength: b('दृढ़ हैं और माता से गहरा लगाव है।', 'You are firm and deeply attached to your mother.'), watch: b('अभिमान', 'pride') },
  { nature: b('आप मधुरभाषी, धीर और सदाचारी हैं; अपनी उन्नति और मान का पूरा ध्यान रखते हैं।', 'You are well-spoken, patient and principled, and mind your progress and honour.'), strength: b('विद्वान हैं और विवरण नहीं छोड़ते।', 'You are learned and miss no detail.'), watch: b('मान की चिन्ता', 'worry about status') },
  { nature: b('आप विचारशील, नीति-कुशल और परोपकारी हैं।', 'You are thoughtful, wise in conduct and helpful.'), strength: b('काम पूरा करते हैं और राजनीति समझते हैं।', 'You finish the work and understand politics.'), watch: null },
  { nature: b('आप दृढ़प्रतिज्ञ और स्पष्टवादी हैं; जो ठान लेते हैं, करते हैं।', 'You are resolute and frank; what you decide, you do.'), strength: b('मन गहरा है और संकल्प नहीं टूटता।', 'Your mind is deep and your resolve does not break.'), watch: b('हठ और लोभ', 'stubbornness and greed') },
  { nature: b('आप करुणावान और मर्यादा-प्रिय हैं; अधिकार से बोलते हैं।', 'You are compassionate, value propriety and speak with authority.'), strength: b('अच्छे वक्ता हैं और विरोधी को शान्त कर देते हैं।', 'You are a good speaker and can silence an opponent.'), watch: b('अधिकार की चाह', 'love of authority') },
  { nature: b('आप ऊँचे लक्ष्य वाले और धार्मिक हैं।', 'You aim high and are religious.'), strength: b('काव्य और संगीत की समझ है; प्रसिद्धि पाते हैं।', 'You understand poetry and music, and become known.'), watch: b('क्रोध और लोभ', 'anger and greed') },
  { nature: b('आप शान्तचित्त और विचारशील हैं; नई बातें खोजते हैं।', 'You are calm and thoughtful, and discover new things.'), strength: b('धर्म पर दृढ़ हैं और शिल्प में कुशल हैं।', 'You are firm in dharma and skilled in craft.'), watch: b('आलस्य और मन का दुख', 'laziness and low spirits') },
  { nature: b('आप दयालु और दानशील हैं; मन कोमल और धर्म में लगा है।', 'You are kind and giving, with a tender mind drawn to dharma.'), strength: b('शास्त्र और शिल्प समझते हैं; चेहरे पर प्रसन्नता रहती है।', 'You understand scripture and craft, and carry a cheerful face.'), watch: b('मोह और भावुकता', 'attachment and sentiment') },
];

/** Rising sign: how others meet you and how life unfolds. Source: BJ-NCS pp. 376-377
 *  `rise` = the ages the book gives for fortune's rise with this lagna. */
export const LAGNA_SIGN: { nature: Bi; course: Bi | null; rise: [number, number] | null }[] = [
  { nature: b('उदार, साहसी और कुल का नाम बढ़ाने वाले', 'generous, bold and a credit to your family'), course: null, rise: null },
  { nature: b('मधुरभाषी, उदार और अच्छी संगति पसन्द करने वाले', 'well-spoken, generous and fond of good company'), course: null, rise: null },
  { nature: b('चतुर, विनोदी, परोपकारी और गणित-शिल्प में निपुण', 'clever, witty, helpful and skilled with numbers and craft'), course: b('जीवन का आरम्भ सुखी, बीच का समय संघर्ष का और बाद का समय सुख का है।', 'The early years are happy, the middle years are a struggle and the later years are happy.'), rise: [32, 35] },
  { nature: b('व्यापार-कुशल, धन जोड़ने वाले और नए स्थान में बसने वाले', 'good at business, able to gather wealth and to settle in a new place'), course: null, rise: [16, 17] },
  { nature: b('पराक्रमी, उदार, तेज स्वभाव और साधु-सेवा में रुचि वाले', 'courageous, generous, quick-tempered and drawn to serving sadhus'), course: b('जीवन का आरम्भ सुखी, बीच का समय संघर्ष का और बाद का समय पूर्ण सुख का है।', 'The early years are happy, the middle years are a struggle and the later years are fully happy.'), rise: [21, 28] },
  { nature: b('गम्भीर, कम बोलने वाले, गणित में चतुर और धर्म में रुचि वाले; मन की बात किसी से नहीं कहते', 'serious, sparing with words, clever with numbers and drawn to dharma; you keep your thoughts to yourself'), course: b('आरम्भ के वर्ष सुखी हैं; बाद के वर्षों के लिए तैयारी पहले से करनी होती है।', 'The early years are happy; the later years need preparation in advance.'), rise: [23, 36] },
  { nature: b('परोपकारी, निर्लोभ, प्रिय बोलने वाले और तीर्थ-प्रेमी', 'helpful, free of greed, pleasant in speech and fond of pilgrimage'), course: b('जीवन का आरम्भ संघर्ष का और बीच का समय सुख का है।', 'The early years are a struggle and the middle years are happy.'), rise: [31, 32] },
  { nature: b('दूसरे के मन की बात भाँपने वाले; सेवा के काम में लगने वाले', 'quick to read other minds and given to service work'), course: b('जीवन का आरम्भ संघर्ष का और बीच का समय सुख का है।', 'The early years are a struggle and the middle years are happy.'), rise: [20, 24] },
  { nature: b('विद्वान, प्रतिभावान, लेखन-कुशल और महात्माओं की सेवा करने वाले', 'learned, talented, able in writing and given to serving great souls'), course: b('जीवन का आरम्भ सुखी और बाद का समय धन-ऐश्वर्य से भरा है।', 'The early years are happy and the later years are full of wealth.'), rise: [22, 23] },
  { nature: b('काव्य-प्रेमी, खर्चीले और भीतर से संकोची', 'fond of poetry, free-spending and shy within'), course: b('बीच का समय संघर्ष का है; ३२ वर्ष की आयु के बाद सुख बढ़ता है।', 'The middle years are a struggle; happiness grows after the age of 32.'), rise: [32, 32] },
  { nature: b('स्वाभिमानी; भूमि और धन जोड़ने वाले', 'proud, one who gathers land and wealth'), course: b('जीवन का आरम्भ संघर्ष का, बीच का समय सुख का और बाद का समय भूमि-धन के सुख का है।', 'The early years are a struggle, the middle years are happy and the later years bring the comfort of land and wealth.'), rise: [24, 25] },
  { nature: b('स्नेही, सात्त्विक और विशाल मस्तिष्क वाले', 'affectionate, pure-minded and broad in intellect'), course: b('आरम्भ सामान्य, बीच का समय संघर्ष का और बाद का समय सुख का है।', 'The early years are ordinary, the middle years are a struggle and the later years are happy.'), rise: [21, 22] },
];

/** Year of life in which fortune rises, by the lord of the ninth. Source: BJ-NCS p. 366 */
export const FORTUNE_YEAR: Partial<Record<ReadingGraha, number>> = {
  Surya: 22, Chandra: 24, Mangal: 28, Budha: 32, Guru: 16, Shukra: 25, Shani: 36,
};

/** What a graha's major period brings, by the rashi it holds at birth.
 *  "good hi | good en | hard hi | hard en", Mesha to Meena.
 *  Source: BJ-NCS pp. 379-383. Tula is missing for Mercury and Capricorn is
 *  incomplete for Rahu in the scan; those rows stay empty. */
const DASHA_ROWS: Record<ReadingGraha, string> = {
  Surya: `||धन और अधिकारियों से जुड़ी चिन्ता|worry over money and authority
||मित्रों से विरोध|friction with friends
धन, शास्त्र और काव्य का आनन्द|money and the joy of study and poetry||
सत्ता-पक्ष से सम्मान और धन|official honour and money|अपनों से दूरी|distance from your own people
सम्मान, ऊँचा पद और प्रसन्नता|respect, a high position and happiness||
धर्म में रुचि|a pull towards dharma||
दूर देश की यात्रा|travel to distant places|परिवार की चिन्ता|worry about family
प्रभाव में वृद्धि|growing influence||
प्रतिष्ठा और विद्या|standing and learning||
दूसरों के काम आने की इच्छा|a wish to be of use to others|परिवार और धन की चिन्ता|worry about family and money
||धन की कमी और परिवार से मतभेद|shortage of money and differences in the family
वाहन, प्रतिष्ठा, धन और मान|vehicles, standing, money and respect||`,
  Chandra: `दूर देश से लगाव|a tie with distant places|कलह|quarrels
धन और वाहन का लाभ|gain of money and vehicles||
सम्पत्ति का लाभ और स्थान-परिवर्तन|gain of property and a change of place||
धन-वृद्धि और कला से प्रेम|growing wealth and love of art||
सम्मान और धन-लाभ|respect and gain of money||
दूर की यात्रा, काव्य-प्रेम और धन-लाभ|distant travel, love of poetry and gain of money||
व्यापार से धन-लाभ|gain through business|विरोध और चिन्ता|opposition and worry
साधारण धन-लाभ|modest gain|चिन्ता और धर्म में शिथिलता|worry and slackness in dharma
वाहन का लाभ|gain of a vehicle|धन का खर्च|outflow of money
सुख, परिवार और धन|happiness, family and money||
||व्यसन और ऋण|bad habits and debt
धन का आगमन, बचत और विरोधियों पर विजय|income, savings and victory over rivals||`,
  Mangal: `धन-लाभ और ख्याति|gain of money and fame||
परोपकार और दूसरों से धन-लाभ|helping others and gain through them||
दूर देश में निवास|living in a distant place|अधिक खर्च|high expenses
धन|money|परिवार से दूर रहना|living away from family
शासन या अधिकार का लाभ|gain of authority|धन का खर्च|outflow of money
भूमि, धन और परिवार का सुख|land, money and family happiness||
||झंझट और क्लेश|complications and distress
धन-धान्य की पूर्णता|plenty in the house||
राज-मान्यता, विजय और धन|official recognition, victory and money||
अधिकार, सम्पत्ति और कार्य-सिद्धि|authority, property and success in work||
||अधिक खर्च और चिन्ता|high expenses and worry
||ऋण और चिन्ता|debt and worry`,
  Budha: `||धन की हानि; सौदों में सीधापन छूटता है|loss of money and crooked dealings
धन और यश|money and a good name|परिवार की चिन्ता|worry about family
माता का सुख|happiness through your mother|लाभ कम|small gains
धन, रचनात्मक प्रतिभा और दूर देश|money, creative talent and distant places||
ज्ञान और यश|knowledge and a good name|धन का खर्च|outflow of money
लेखन, प्रतिभा और धन-ऐश्वर्य|writing, talent and prosperity||
||||
||अधिक खर्च और नियम में ढील|high expenses and loose discipline
शासन, सलाह और नेतृत्व का पद|a post of governance, counsel and leadership||
||गलत मित्र और धन की हानि|wrong friends and loss of money
||धन की कमी और अपनों का कष्ट|shortage of money and trouble among relatives
||नाना प्रकार की झंझटें और छोटी हानि|many complications and small losses`,
  Guru: `पद, विद्या, धन और सम्मान|position, learning, money and respect||
दूर देश में निवास|living in a distant place|धन की हानि|loss of money
||विरोध और धन की हानि|opposition and loss of money
राज्य से लाभ, ऐश्वर्य, ख्याति और ऊँचा पद|official gains, prosperity, fame and a high position||
राज-सम्मान, परिवार का सुख और समृद्धि|official honour, family happiness and plenty||
शासन के काम में योगदान, धन-लाभ और भ्रमण|a part in administration, gain of money and travel|विवाद|disputes
||अपमान और शत्रुता|insult and enmity
धन-लाभ और ऋण से मुक्ति|gain of money and freedom from debt||
ऊँचा पद और नेतृत्व|a high position and leadership|लाभ कम|small gains
||आर्थिक कष्ट|money trouble
सम्मान, विद्या और धन|respect, learning and money||
विद्या, धन, परिवार और प्रसन्नता|learning, money, family and joy||`,
  Shukra: `दूर देश का भ्रमण|travel to distant places|मन की चंचलता और धन की हानि|a restless mind and loss of money
विद्या, धन और सुख|learning, money and happiness||
धन-लाभ, व्यवसाय में उन्नति और दूर की यात्रा|gain of money, growth in business and distant travel||
अपने उद्यम से धन और आभूषण|money and ornaments by your own enterprise||
जीवनसाथी के माध्यम से धन|money through your spouse|थोड़ा आर्थिक कष्ट|some money trouble
दूर की यात्रा|distant travel|आर्थिक कष्ट और घर में विरोध|money trouble and opposition at home
ख्याति और भ्रमण|fame and travel|अपमान के अवसर|moments of insult
प्रभाव, धन और सुख|influence, money and happiness|चिन्ता|worry
प्रतिभा का विकास और राज-सम्मान|growing talent and official honour||
||चिन्ता और कष्ट|worry and hardship
||व्यसन और धन की हानि|bad habits and loss of money
राज्य और व्यापार से लाभ, नेतृत्व|gains from government and business, and leadership||`,
  Shani: `स्वतन्त्रता और प्रवास|independence and living away|बन्धुओं से दूरी|distance from relatives
राज-सम्मान और विजय|official honour and victory|काम में रुकावट और कलह|stalled work and quarrels
||ऋण, चिन्ता और पराधीनता|debt, worry and dependence
||बन्धुओं से दूरी और धन की कमी|distance from relatives and shortage of money
||कलह और आर्थिक कष्ट|quarrels and money trouble
मकान, भूमि और सुख|a house, land and happiness||
धन-धान्य, विजय और सुख-साधन|plenty, victory and comforts||
भ्रमण|travel|गलत संगति और आर्थिक तंगी|wrong company and tight money
सम्मान, ख्याति और प्रसन्नता|respect, fame and happiness||
||आर्थिक संकट और भरोसा टूटना|a money crisis and broken trust
धन, परिवार, कीर्ति और विजय|money, family, fame and victory||
अधिकार, सुख, सम्मान और उन्नति|authority, happiness, respect and progress||`,
  Rahu: `धन-लाभ और साधारण सफलता|gain of money and modest success|घरेलू झगड़े|quarrels at home
राज्य से लाभ, अधिकार और सफलता|official gains, authority and success||
बीच के वर्षों में सुख|happiness in the middle years|आरम्भ में कष्ट|a hard beginning
धन, नया काम और बचत|money, new work and savings||
सम्मान और काम में सफलता|respect and success in work|ईर्ष्या|envy
व्यापार से लाभ और सन्तोष|gain through business and contentment|व्यसन से हानि|loss through bad habits
धन, यश और प्रतिष्ठा|money, a good name and standing|अचानक झंझट|sudden complications
||आर्थिक कष्ट और विरोधियों से हानि|money trouble and loss through rivals
यश, प्रतिष्ठा और ऊँचा पद|a good name, standing and a high position||
||||
धन-लाभ|gain of money||
थोड़ा लाभ|small gains|विरोध और झगड़ा|opposition and quarrels`,
  Ketu: `धन और यश|money and a good name||
थोड़ा लाभ|small gains|हानि और चिन्ता|loss and worry
कीर्ति|fame|बन्धुओं से विरोध|conflict with relatives
सुख, कल्याण और मित्रता|happiness, well-being and friendship||
धन-लाभ|gain of money|सुख कम|little comfort
प्रसिद्धि, सत्कार्य और नया काम|recognition, good works and new work||
थोड़ा लाभ|small gains|व्यसन और काम की हानि|bad habits and loss of work
धन, सम्मान और परिवार का सुख|money, respect and family happiness||
||भय और झगड़े|fear and quarrels
साधारण व्यापार से लाभ|gain through ordinary trade|नए काम में असफलता|failure in new ventures
||आर्थिक संकट और अपनों से दूरी|a money crisis and distance from your own people
अचानक धन, ख्याति और विद्या|sudden money, fame and learning||`,
};

export const DASHA_BY_RASHI = Object.fromEntries(
  GRAHA_KEYS.map((g) => [g, DASHA_ROWS[g].split('\n').map((row): PlacementReading => {
    const [ph, pe, mh, me] = row.split('|').map((s) => s.trim());
    return { plus: ph ? b(ph, pe) : null, minus: mh ? b(mh, me) : null };
  })]),
) as Record<ReadingGraha, PlacementReading[]>;

/** What the period of a bhava's lord is about. Source: BJ-NCS pp. 383-384 */
export const LORD_PERIOD: Bi[] = [
  b('अपना विकास और धन का आगमन', 'your own growth and income'),
  b('धन और परिवार', 'money and family'),
  b('परिश्रम, चिन्ता और साधारण आय', 'effort, worry and modest income'),
  b('घर, वाहन, भूमि, विद्या और उससे मिला यश', 'home, vehicles, land, study and the name it brings'),
  b('विद्या, सम्मान और अच्छी बुद्धि', 'learning, respect and good judgement'),
  b('विरोधियों से सावधानी', 'care with rivals'),
  b('साझेदारी में धैर्य और खर्च पर रोक', 'patience in partnership and a check on spending'),
  b('बदलाव और परिवार के बड़े निर्णय', 'change and large family decisions'),
  b('तीर्थयात्रा, भाग्य की वृद्धि, दान और बड़े काम में सफलता', 'pilgrimage, rising fortune, giving and success in a large task'),
  b('पद, धन और सम्मान', 'position, money and respect'),
  b('धन-लाभ, ख्याति और व्यापार की वृद्धि', 'gain of money, fame and growing business'),
  b('खर्च पर नियन्त्रण और धैर्य', 'control of spending and patience'),
];

/** Rashi lords. Source: BJ-NCS p. 123 */
export const RASHI_LORD: ReadingGraha[] = ['Mangal', 'Shukra', 'Budha', 'Chandra', 'Surya', 'Budha', 'Shukra', 'Mangal', 'Guru', 'Shani', 'Shani', 'Guru'];
/** Exaltation rashi; debility is the seventh from it. Source: BJ-NCS p. 254 */
export const EXALTED: Record<ReadingGraha, number> = { Surya: 0, Chandra: 1, Mangal: 9, Budha: 5, Guru: 3, Shukra: 11, Shani: 6, Rahu: 1, Ketu: 7 };
/** Natural friendship. Source: BJ-NCS p. 195. None is given for Rahu and Ketu. */
export const FRIENDS: Partial<Record<ReadingGraha, { friend: ReadingGraha[]; enemy: ReadingGraha[] }>> = {
  Surya: { friend: ['Mangal', 'Chandra', 'Guru'], enemy: ['Shukra', 'Shani'] },
  Chandra: { friend: ['Surya', 'Budha'], enemy: [] },
  Mangal: { friend: ['Surya', 'Chandra', 'Guru'], enemy: ['Budha'] },
  Budha: { friend: ['Surya', 'Shukra'], enemy: ['Chandra'] },
  Guru: { friend: ['Surya', 'Mangal', 'Chandra'], enemy: ['Shukra', 'Budha'] },
  Shukra: { friend: ['Shani', 'Budha'], enemy: ['Chandra', 'Surya'] },
  Shani: { friend: ['Shukra', 'Budha'], enemy: ['Surya', 'Chandra', 'Mangal'] },
};
/** Ketu is benefic by class but "in practice read as malefic". Source: BJ-NCS p. 257 */
export const BENEFIC: ReadingGraha[] = ['Chandra', 'Budha', 'Guru', 'Shukra'];
/** Houses seen with full sight, counted from the graha. Source: BJ-NCS p. 254 */
export const FULL_SIGHT: Partial<Record<ReadingGraha, number[]>> = { Mangal: [4, 7, 8], Guru: [5, 7, 9], Shani: [3, 7, 10] };

/** Vimshottari order from Krittika, and years. Source: BJ-NCS pp. 198-199 */
export const VIMSHOTTARI: [ReadingGraha, number][] = [
  ['Surya', 6], ['Chandra', 10], ['Mangal', 7], ['Rahu', 18], ['Guru', 16], ['Shani', 19], ['Budha', 17], ['Ketu', 7], ['Shukra', 20],
];

/** Which karma to work on for each bhava, and the practice. The practice texts
 *  answer the causes of bondage in Tattvarthasutra 6/10-27; pairing a bhava with
 *  a karma is this app's own applied interpretation. */
export const BHAVA_PRACTICE: { karma: Bi; practice: Bi }[] = [
  { karma: b('मोहनीय', 'Mohaniya'), practice: b('सोने से पहले १० मिनट प्रतिक्रमण करें: आज का एक क्रोध या मान याद करें और छोड़ें।', 'Do 10 minutes of pratikraman before sleep: recall one moment of anger or pride and let it go.') },
  { karma: b('अन्तराय', 'Antaraya'), practice: b('प्रतिदिन प्रातः आय का एक अंश दान के लिए अलग रखें और ९ बार णमोकार पढ़ें।', 'Every morning set aside a part of your income for giving and recite Namokar 9 times.') },
  { karma: b('वीर्यान्तराय', 'Viryantaraya'), practice: b('प्रतिदिन सुबह एक कठिन काम सबसे पहले करें; उससे पहले ९ बार णमोकार।', 'Each morning do one hard task first, after 9 recitations of Namokar.') },
  { karma: b('वेदनीय', 'Vedaniya'), practice: b('प्रतिदिन शाम १५ मिनट परिवार के साथ जिनवाणी पढ़ें और एक सेवा-कार्य करें।', 'Read Jinvani with your family for 15 minutes each evening and do one act of service.') },
  { karma: b('ज्ञानावरणीय', 'Gyanavaraniya'), practice: b('प्रतिदिन प्रातः २० मिनट स्वाध्याय करें; सप्ताह में एक बार किसी को निःशुल्क पढ़ाएँ।', 'Study scripture for 20 minutes each morning, and teach someone for free once a week.') },
  { karma: b('मोहनीय (क्रोध)', 'Mohaniya (anger)'), practice: b('विवाद में उत्तर देने से पहले ९ बार णमोकार पढ़ें; रात को १० मिनट क्षमा-भावना करें।', 'In a dispute recite Namokar 9 times before you reply; at night practise forgiveness for 10 minutes.') },
  { karma: b('चारित्र-मोहनीय', 'Charitra Mohaniya'), practice: b('सप्ताह में एक दिन, शाम को, साथी से बिना टोके १५ मिनट उनकी बात सुनें और क्षमा माँगें।', 'One evening a week listen to your partner for 15 minutes without interrupting, and ask forgiveness.') },
  { karma: b('असाता-वेदनीय', 'Asata Vedaniya'), practice: b('प्रतिदिन प्रातः १० मिनट अनित्य-भावना का चिन्तन करें; नया उधार न लें।', 'Reflect on impermanence for 10 minutes each morning, and take no new loan.') },
  { karma: b('दर्शन-मोहनीय', 'Darshana Mohaniya'), practice: b('प्रतिदिन प्रातः देव-दर्शन करें और १०८ बार णमोकार पढ़ें; वर्ष में एक तीर्थयात्रा करें।', 'Have Jina darshan each morning and recite Namokar 108 times; make one pilgrimage a year.') },
  { karma: b('गोत्र', 'Gotra'), practice: b('प्रतिदिन काम शुरू करने से पहले ९ बार णमोकार पढ़ें और सहकर्मी के एक गुण की प्रशंसा करें।', 'Before work each day recite Namokar 9 times and praise one good quality of a colleague.') },
  { karma: b('लाभान्तराय', 'Labhantaraya'), practice: b('हर आय पर उसी दिन दान निकालें; किसी के लाभ में बाधा न डालें; प्रातः २७ बार णमोकार।', 'Give from every income the same day, never block another person’s gain, and recite Namokar 27 times each morning.') },
  { karma: b('लोभ-कषाय', 'Greed (lobha)'), practice: b('हर रात ५ मिनट दिन का खर्च लिखें; सप्ताह में एक दिन अनावश्यक खरीद का त्याग करें।', 'Write down the day’s spending for 5 minutes each night, and give up needless buying one day a week.') },
];
