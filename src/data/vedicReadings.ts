// The Vedic side of the comparison screen: what the Phaladeepika says.
//
// Source: PD-VSS (Mantreswara, Phaladeepika, tr. V. Subrahmanya Sastri, 1950)
//   ch. 8 graha in bhava · ch. 9 rising sign · ch. 19 periods · ch. 6 yogas
// Extract: references/extracted/PD-VSS__phaladeepika_rules.md
//
// These are paraphrases of another tradition's claims, shown for comparison and
// never as this app's own reading or advice. Left out, as on the Jain side:
// disease, death, length of life, loss of children, harm to a spouse or parent,
// caste, looks and sexual conduct.
import type { Bi, PlacementReading, ReadingGraha } from './jyotishReadings';

const b = (hi: string, en: string): Bi => ({ hi, en });
const rows = (text: string): PlacementReading[] => text.trim().split('\n').map((line) => {
  const [ph, pe, mh, me] = line.split('|').map((s) => s.trim());
  return { plus: ph ? b(ph, pe) : null, minus: mh ? b(mh, me) : null };
});

/** "strength hi | en | caution hi | en", houses 1-12. The leaf with the
 *  Sun in houses 1-6 is missing from the scan; those rows come from a second copy
 *  of the same translation, checked against the Sanskrit of 8.1-3. */
export const PD_GRAHA_IN_BHAVA: Record<ReadingGraha, PlacementReading[]> = {
  Surya: rows(`वीर, स्वाभिमानी और ऊँचे कद वाले|brave, proud and tall|क्रोधी, अधीर और काम शुरू करने में धीमे|angry, impatient and slow to begin work
||विद्या, विनय और धन की कमी, अटकती वाणी|little learning, modesty or wealth, and halting speech
बलवान, वीर, धनवान और उदार|strong, brave, wealthy and liberal|अपने लोगों से विरोध|at odds with their own people
शासन की सेवा|service of the state|सुख, मित्र और घर की कमी; पिता का धन खर्च|little comfort, few friends, no house; spends the father’s wealth
बुद्धिमान, वनों में घूमने वाले|intelligent, travelling in forests|सुख और धन की कमी|little comfort or wealth
राजा जैसा यश, गुण, धन और विजय|fame like a king, good qualities, wealth and victory||
||भटकना और अपमान|wandering and humiliation
||धन और मित्रों की हानि|loss of wealth and friends
सन्तान का सुख और बड़ों के प्रति आदर|happiness from children and respect for elders||
वाहन, प्रशंसा, बुद्धि, धन, बल और ऊँचा पद|vehicles, praise, intelligence, wealth, strength and a high position||
बहुत धन, शोक से मुक्ति और ऊँचा पद|great wealth, freedom from sorrow and a high position||
||पिता से विरोध और धन की कमी|opposition to the father and shortage of money`),
  Chandra: rows(`बलवान, निर्भय और धनवान|strong, fearless and wealthy||
धनी, विद्वान और मृदुभाषी|rich, learned and soft-spoken||
भाई-बहनों का साथ और बल|support of siblings and strength|बहुत कंजूसी|great miserliness
सुखी, उदार, मित्रों, वाहन और यश से युक्त|happy and generous, with friends, vehicles and fame||
अच्छी सन्तान, तीव्र बुद्धि और सलाहकार का पद|good children, a sharp mind and the role of adviser||
||अपमान|humiliation
सुन्दर स्वभाव और जीवनसाथी का प्रेम|a pleasing nature and a loving spouse||
|||
सम्पन्न, सदाचारी और सन्तान-सुख|prosperous and virtuous, with children||
आरम्भ से सफलता, विजय और अच्छे कर्म|success from the start, victory and good deeds||
उदार मन, धन, सन्तान और सेवक|a noble mind, wealth, children and helpers||
||अप्रियता, दुख, अपमान और आलस्य|being disliked, sorrow, insult and laziness`),
  Mangal: rows(`साहसी|adventurous|क्रूरता|cruelty
||विद्या और धन की कमी, गलत लोगों पर निर्भरता|lack of learning and wealth, dependence on the wrong people
गुणी, धनवान, वीर और सुखी|capable, wealthy, brave and happy|भाई-बहनों का साथ नहीं|no support from siblings
||मित्र, भूमि, घर और वाहन की कमी|lack of friends, land, house and vehicles
||दुख, उलटफेर और चुगली|unhappiness, reverses and backbiting
धनवान, प्रसिद्ध और विजयी|wealthy, famous and victorious||
||अनुचित काम और भटकना|improper acts and wandering
||गरीबी और निन्दा|poverty and blame
शासन से मित्रता|friendship with those in power|लोगों की अप्रियता|being disliked by others
राजा जैसा, उदार और प्रशंसित|ruler-like, generous and praised|क्रूरता|cruelty
धन, सुख, वीरता और अच्छा चरित्र|wealth, happiness, courage and good character||
||क्रूरता और परनिन्दा|cruelty and slander`),
  Budha: rows(`मधुर और चतुर वाणी, विद्या|sweet and clever speech, learning||
अपनी योग्यता से कमाई, कवित्व और अच्छा भोजन|earnings by one’s own talent, poetry and good food||
वीरता और अच्छे भाई-बहन|courage and good siblings|थकान और उदासी|tiredness and low spirits
विद्वान, विनोदी, सुखी; मित्र, भूमि और धन|learned, witty and happy, with friends, land and wealth||
विद्वान, सुखी, साहसी और सन्तान-सुख|learned, happy and brave, with children||
विरोधियों पर विजय|victory over opponents|विवाद में क्रोध, कठोर वाणी और आलस्य|anger in disputes, harsh words and idleness
विद्वान, प्रतिष्ठित और सम्पन्न परिवार से जीवनसाथी|learned and respected, with a spouse from a well-to-do family||
प्रसिद्ध, परिवार का सहारा और अधिकार|fame, support of the family and authority||
विद्या, धन, सदाचार और वक्तृत्व|learning, wealth, good conduct and eloquence||
सफलता, विद्या, बल, सुख और सत्य|success, learning, strength, happiness and truthfulness||
सत्यवादी, बहुत धनी, सुखी; सेवक|truthful, very rich and happy, with helpers||
||दुख, विद्या की कमी, अपमान और निष्क्रियता|misery, lack of learning, humiliation and inactivity`),
  Guru: rows(`भाग्यवान, निर्भय और सन्तान-सुख|fortunate and fearless, with children||
वक्ता, धनवान, विद्वान; अच्छा भोजन|eloquent, wealthy and learned, with good food||
प्रसिद्ध भाई|a renowned sibling|अनादर, कंजूसी और गलत काम|disrespect, miserliness and wrong acts
माता, मित्रों और परिवार के साथ सुख|happiness with mother, friends and family||
बुद्धिमान और शासन का सलाहकार|intelligent and an adviser to those in power|सन्तान की चिन्ता|worry over children
विरोधियों पर विजय, मंत्र में कुशल|victory over opponents, skill in mantra|आलस्य और अनादर|idleness and disrespect
अच्छा जीवनसाथी और सन्तान, मिलनसार और उदार|a good spouse and children, amiable and generous||
||धन की कमी, नौकरी से निर्वाह|little wealth, living by service
प्रसिद्ध मंत्री, धन, सन्तान और सदाचार|a famous minister, with wealth, children and virtue||
सही आचरण, यश, बहुत धन और शासन से मित्रता|right conduct, fame, great wealth and friends in power||
धनवान, निर्भय और वाहन-सुख|wealthy and fearless, with vehicles||
||अप्रियता, कटु वाणी और आलस्य|being disliked, foul speech and idleness`),
  Shukra: rows(`स्वस्थ, सुन्दर और सुखी|healthy, good-looking and happy||
कवि और अनेक प्रकार का धन|a poet, with wealth of many kinds||
||दुख, गरीबी, कंजूसी और अप्रियता|unhappiness, poverty, miserliness and unpopularity
वाहन, घर, आभूषण और वस्त्र|vehicles, a house, ornaments and clothes||
बहुत धन, दूसरों की रक्षा, बुद्धि और सन्तान|immense wealth, protecting others, wisdom and children||
शत्रु नहीं|no enemies|धन की कमी और शोक|lack of wealth, and grief
अच्छा जीवनसाथी और धन|a good spouse and wealth||
धनी और ऊँचा पद|rich, with a high position||
जीवनसाथी, मित्र, सन्तान और शासन की कृपा|spouse, friends, children and official favour||
बहुत प्रसिद्ध, मित्रों से युक्त, काम में सुखी|widely known, with friends and happiness in work||
धनी और अनेक सुख|rich, with many comforts||
सुख, धन और वैभव|pleasure, wealth and splendour||`),
  Shani: rows(`||शोक, अभाव, अस्त-व्यस्तता और आलस्य|sorrow, want, untidiness and laziness
बाद में घर से दूर वाहन और धन|vehicles and wealth later, away from home|आरम्भ में धन की कमी और गलत मार्ग|lack of wealth and wrong ways at first
बहुत बुद्धिमान, उदार और जीवनसाथी से सुखी|very intelligent, generous and happy with the spouse|निष्क्रियता और दुख|inactivity and sorrow
||दुख, घर और वाहन की कमी|unhappiness, no house or vehicles
||भटकना, भ्रम, धन और सुख की कमी|wandering, confusion, lack of wealth and happiness
धनवान और स्वाभिमानी|wealthy and self-respecting|हठ और विरोधियों से कष्ट|stubbornness and trouble from opponents
||गरीबी, भटकना और दुख|poverty, roaming and distress
||धन की कमी, कठोर मन और मित्रों से उपेक्षा|no wealth, a hard mind and neglect by friends
||भाग्य, धन और धर्म की कमी|lack of fortune, wealth and dharma
राजा या मंत्री, खेती, वीरता, धन और यश|a king or minister, farming, courage, wealth and fame||
स्थायी धन, अच्छी आय और वीरता|lasting wealth, good income and courage||
||ढिठाई, गरीबी और विरोधियों से हार|impudence, poverty and defeat by opponents`),
  Rahu: rows(`धन और बल|wealth and strength||
शासन से धन और सुख|wealth through those in power, and happiness|अस्पष्ट वाणी और क्रोध|unclear speech and anger
दृढ़ संकल्प और धन|strong will and wealth|अभिमान और भाई-बहनों से विरोध|pride and opposition to siblings
मित्र और कभी-कभी सुख|friends, and happiness at times|नासमझी, दूसरों को दुख देना|folly, causing sorrow
||कठोर हृदय|a hard heart
धनवान|wealthy|विरोधियों से कष्ट|trouble from opponents
||धन की हानि, मनमानी और अलगाव|loss of wealth, self-will and separation
||अशुद्ध काम|impure acts
परिवार या नगर का मुखिया|head of a family or town|उलटी बात और अधर्म के काम|contrary talk and unrighteous deeds
प्रसिद्ध और निर्भय|famous and fearless|दूसरों के काम में लगे रहना|being busy with other people’s work
सम्पन्न|prosperous||
||छिपा दोष और बहुत खर्च|hidden wrongdoing and heavy spending`),
  Ketu: rows(`||कृतघ्नता, दुख, चुगली और पद की हानि|ingratitude, unhappiness, tale-bearing and loss of position
||विद्या और धन की कमी, कटु वाणी|lack of learning and wealth, harsh speech
बल, धन, यश और जीवनसाथी से सुख|strength, wealth, fame and happiness with the spouse||
||भूमि, वाहन और सुख की हानि, परदेश में रहना|loss of land, vehicles and happiness, living away on others
||बुरे विचार|ill intentions
उदार, गुणी, स्थायी यश, अधिकार और इच्छा-पूर्ति|noble, with fine qualities, lasting fame, authority and wishes met||
||अनादर|disrespect
||झगड़े और निराशा|quarrels and disappointment
||अधर्म, गरीबी और सज्जनों की निन्दा|unrighteousness, poverty and slander of good people
उत्साही, साहसी और प्रसिद्ध|energetic, bold and renowned|अच्छे काम में बाधा|obstacles to good work
धन की बचत, अच्छे गुण और इच्छा-पूर्ति|savings, good qualities and wants met||
||छिपा दोष और धन की बर्बादी|hidden wrongdoing and wasted wealth`),
};

/** Ch. 8.5: a waning Moon rising gives the reverse. */
export const PD_WANING_MOON_RISING: PlacementReading = { plus: null, minus: b('ऊपर कहे बल, निर्भयता और धन का उलटा', 'the reverse: little strength, courage or wealth') };
/** Ch. 8.20: Saturn rising in its own or exaltation sign. */
export const PD_SATURN_RISING_WELL: PlacementReading = { plus: b('राजा जैसा, नगर का मुखिया', 'like a king, head of a town'), minus: null };

export const PD_BHAVA_VERSES: Record<ReadingGraha, string> = {
  Surya: '1-4', Chandra: '5-7', Mangal: '8-10', Budha: '11-13', Guru: '14-16', Shukra: '17-19', Shani: '20-24', Rahu: '25-27', Ketu: '28-33',
};

/** Ch. 19, results of the main period of each graha. */
export const PD_PERIOD: Record<ReadingGraha, PlacementReading & { verses: string }> = {
  Surya: { verses: '5-6', plus: b('अच्छी स्थिति में: धन, यात्रा, यश, सफलता और कर्तव्य में निष्ठा', 'when well placed: wealth, travel, fame, success and devotion to duty'), minus: b('कमजोर स्थिति में: झगड़े, अधिकारियों की नाराजगी, भटकना और मन का कष्ट', 'when badly placed: quarrels, displeasure of those in authority, wandering and anguish') },
  Chandra: { verses: '7, 19', plus: b('शान्त मन, सफलता, भोजन, परिवार, भूमि और धन', 'a calm mind, success, food, family, land and wealth'), minus: b('गलतफहमी और कुछ धन-हानि', 'misunderstandings and some loss of money') },
  Mangal: { verses: '9, 20', plus: b('शासन, संघर्ष, भूमि और पशुधन से धन', 'money through those in power, struggle, land and cattle'), minus: b('परिवार से झगड़े, झूठ और हानि', 'quarrels with family, falsehood and loss') },
  Budha: { verses: '10, 24', plus: b('मित्र, सुख, विद्वानों की प्रशंसा, बड़ों की सहायता, भूमि और धन', 'friends, comfort, praise by the learned, help from elders, land and wealth'), minus: null },
  Guru: { verses: '11, 22', plus: b('अच्छे कर्म, सन्तान, मान, वाहन और इच्छा-पूर्ति', 'good deeds, children, honour, vehicles and wishes fulfilled'), minus: b('बड़ों से दूरी', 'separation from elders') },
  Shukra: { verses: '12, 26', plus: b('सुख, वाहन, आभूषण, विद्या और व्यापार में लाभ', 'comforts, vehicles, ornaments, learning and gains in trade'), minus: b('चिन्ता और बड़ों से दूरी', 'worry and separation from elders') },
  Shani: { verses: '13, 23', plus: b('कुछ धन और सेवक', 'some wealth and helpers'), minus: b('खेती-पशुधन की हानि, साथ छूटना, घर से दूर रहना और अचानक हानि', 'loss in farming, being left alone, living away and sudden losses') },
  Rahu: { verses: '14, 21', plus: null, minus: b('शासन और चोरों से कष्ट, अपमान, पद की हानि और असफलता', 'trouble from authorities and thieves, insult, loss of post and failure') },
  Ketu: { verses: '17, 25', plus: null, minus: b('विरोधी, झूठे आरोप, हानि और घर से दूरी', 'opponents, false accusations, loss and being away from home') },
};
/** Ch. 19.16: Rahu in Virgo, Scorpio or Pisces. */
export const PD_RAHU_GOOD_SIGNS = [5, 7, 11];
export const PD_RAHU_GOOD_PERIOD: PlacementReading & { verses: string } = {
  verses: '16', plus: b('मान और अधिकार', 'honour and authority'), minus: b('काल के अन्त में वह छूट जाता है', 'lost again at the end of the period'),
};

/** Ch. 9.1-12, rising sign; 9.13 applies the same to the Moon sign. */
export const PD_LAGNA_SIGN: Bi[] = [
  b('तेज स्वभाव, सदा चलने वाले और चंचल', 'fierce, always on the move and fickle'),
  b('खेती से जुड़े, उदार, क्षमाशील, सहनशील; जीवन का मध्य और अन्त सुखी', 'tied to the land, generous, forgiving and patient; happy in the middle and later years'),
  b('दूसरों का मन समझने वाले, संगीत-नृत्य और घर के प्रेमी', 'able to read others, fond of music, dance and home'),
  b('मित्रों और घरों वाले, धनी, बुद्धिमान और फुर्तीले', 'with friends and houses, rich, intelligent and quick'),
  b('स्वाभिमानी, प्रभावशाली, दृढ़, छोटी बात पर क्रोधी, माता के आज्ञाकारी', 'proud, powerful and firm, angry at trifles, obedient to the mother'),
  b('विनम्र, सत्यवादी, मधुरभाषी और शास्त्रों के जानकार', 'modest, truthful, kind in speech and versed in the scriptures'),
  b('पूजा करने वाले, घुमक्कड़, व्यापार में चतुर, वीर और निष्पक्ष', 'given to worship, fond of travel, clever in trade, brave and impartial'),
  b('शासन से मान पाने वाले, पर कठोर काम करने वाले', 'honoured by those in power, but given to harsh acts'),
  b('काम में लगे, वक्ता, उदार, विरोधियों पर विजयी; केवल स्नेह से वश में आने वाले', 'devoted to work, eloquent, generous, victorious; won over only by kindness'),
  b('काम पूरा करने वाले, साहसी और भाग्यवान, पर आलसी और धर्म का दिखावा करने वाले', 'able to finish work, brave and fortunate, but lazy and showy in religion'),
  b('लम्बी यात्रा सहने वाले, लाभ-हानि दोनों वाले, लोभी और कम साधन वाले', 'able to bear long journeys, with gains and losses, covetous and of small means'),
  b('विद्वान, कृतज्ञ, विरोधियों पर विजयी, भाग्यवान और समुद्री व्यापार वाले', 'learned, grateful, victorious, fortunate and suited to sea trade'),
];

/** Ch. 15.17, the significators of the twelve houses. */
export const PD_KARAKA: ReadingGraha[][] = [
  ['Surya'], ['Guru'], ['Mangal'], ['Chandra', 'Budha'], ['Guru'], ['Shani', 'Mangal'], ['Shukra'], ['Shani'],
  ['Surya', 'Guru'], ['Guru', 'Surya', 'Budha', 'Shani'], ['Guru'], ['Shani'],
];

/** Ch. 2.21-22. */
export const PD_FRIENDS: Partial<Record<ReadingGraha, { friend: ReadingGraha[]; enemy: ReadingGraha[] }>> = {
  Surya: { friend: ['Chandra', 'Mangal', 'Guru'], enemy: ['Shukra', 'Shani'] },
  Chandra: { friend: ['Surya', 'Budha'], enemy: [] },
  Mangal: { friend: ['Surya', 'Chandra', 'Guru'], enemy: ['Budha'] },
  Budha: { friend: ['Surya', 'Shukra'], enemy: ['Chandra'] },
  Guru: { friend: ['Surya', 'Chandra', 'Mangal'], enemy: ['Budha', 'Shukra'] },
  Shukra: { friend: ['Budha', 'Shani'], enemy: ['Surya', 'Chandra'] },
  Shani: { friend: ['Budha', 'Shukra'], enemy: ['Surya', 'Chandra', 'Mangal'] },
};
