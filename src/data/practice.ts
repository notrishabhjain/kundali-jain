// Namokar, padastha meditation, the lotus, the five kalyanaks and the puja: the
// general practice, the same for every chart. The part that depends on a karma is
// in sadhana.ts and the 48 verses are in bhaktamar.ts.
//
// Source: read on 2026-12-29 and 30.
//  - Place, direction, posture, three times: JainKosh सामायिक and कृतिकर्म, from
//    Anagara Dharmamrita 8/79 and 8/83, Kartikeyanupreksha 354, Jnanarnava 28.
//  - Three breaths to one Namokar, nine times, and voiced against mental jaap:
//    Anagara Dharmamrita 9/22-24, quoted on JainKosh मंत्र and व्युत्सर्ग.
//  - Why 108: Tattvarthasutra 6/8, JainKosh अधिकरण.
//  - Mantras of 1 to 35 letters: Dravyasangraha 49 with commentary, Jnanarnava 38,
//    JainKosh पदस्थध्यान. The lotus: Vasunandi Shravakachara 466-468.
//  - Nine objects of worship: verse quoted at Ratnakaranda Shravakachara 119, JainKosh देव.
//  - The eight offerings and the five kalyanak arghyas: श्री आदिनाथ जिनपूजा,
//    encyclopediaofjainism.com, word for word.
//  - Sixteen causes: Tattvarthasutra 6/24.
//
// Until 2026-12-30 these screens gave each pada its own karma, a colour and a chakra,
// a ring of yakshas around the yantra, invented arghya mantras, and "108 = 4 x 27".
// None of that was found in any text.

import { b, type Bi } from './bi';

export const NAMOKAR = {
  lines: ['णमो अरिहंताणं', 'णमो सिद्धाणं', 'णमो आइरियाणं', 'णमो उवज्झायाणं', 'णमो लोए सव्वसाहूणं'],
  ending: ['एसो पंच णमोक्कारो', 'सव्वपावप्पणासणो', 'मंगलाणं च सव्वेसिं', 'पढमं हवइ मंगलं'],
  roman: ['ṇamo arihaṃtāṇaṃ', 'ṇamo siddhāṇaṃ', 'ṇamo āiriyāṇaṃ', 'ṇamo uvajjhāyāṇaṃ', 'ṇamo loe savvasāhūṇaṃ'],
  endingRoman: ['eso paṃca ṇamokkāro', 'savvapāvappaṇāsaṇo', 'maṃgalāṇaṃ ca savvesiṃ', 'paḍhamaṃ havai maṃgalaṃ'],
  meaning: b('अरिहन्तों को नमस्कार। सिद्धों को नमस्कार। आचार्यों को नमस्कार। उपाध्यायों को नमस्कार। लोक के सब साधुओं को नमस्कार।',
    'I bow to the Arihants. I bow to the Siddhas. I bow to the Acharyas. I bow to the Upadhyayas. I bow to all the sadhus in the world.'),
  endingMeaning: b('ये पाँच नमस्कार सब पापों को हटाने वाले हैं और सब मंगलों में पहला मंगल हैं।',
    'These five salutations clear all sins and are the first of all blessings.'),
};

export const PADAS: { name: Bi; who: Bi; dwell: Bi }[] = [
  { name: b('अरिहन्त', 'Arihant'), who: b('जिन्होंने चार घातिया कर्म नष्ट किए और जिनमें अनन्त ज्ञान, दर्शन, सुख और वीर्य प्रकट हैं।', 'Those who have destroyed the four obscuring karmas and in whom infinite knowledge, perception, bliss and energy have appeared.'),
    dwell: b('जो गुण उनमें प्रकट हैं वे मेरी आत्मा में भी हैं।', 'The virtues that have appeared in them are in my soul too.') },
  { name: b('सिद्ध', 'Siddha'), who: b('जो आठों कर्मों से रहित, शरीर से रहित और लोक के अग्रभाग पर स्थित हैं।', 'Those free of all eight karmas and of any body, who dwell at the summit of the universe.'),
    dwell: b('कर्म मेरा स्वभाव नहीं है।', 'Karma is not my nature.') },
  { name: b('आचार्य', 'Acharya'), who: b('जो दर्शन, ज्ञान, चारित्र, तप और वीर्य, इन पाँच आचारों का स्वयं पालन करते हैं और संघ से कराते हैं।', 'Those who practise the five conducts of faith, knowledge, conduct, austerity and energy, and lead the order in them.'),
    dwell: b('जो मैं दूसरों से चाहता हूँ उसे पहले स्वयं करूँ।', 'May I first do what I ask of others.') },
  { name: b('उपाध्याय', 'Upadhyaya'), who: b('जो जिन-आगम पढ़ते हैं और मुनियों को पढ़ाते हैं।', 'Those who study the scriptures and teach them to the monks.'),
    dwell: b('आज का स्वाध्याय न छूटे।', 'May today’s study not be missed.') },
  { name: b('साधु', 'Sadhu'), who: b('जो पाँच महाव्रत पालते हैं और रत्नत्रय से मोक्ष की साधना करते हैं।', 'Those who keep the five great vows and work for moksha through the three jewels.'),
    dwell: b('मेरा परिग्रह घटे।', 'May my possessions grow fewer.') },
];

export const NAMOKAR_FACTS: Bi[] = [
  b('भाषा प्राकृत है और पाँच पदों में 35 अक्षर हैं।', 'It is in Prakrit, and its five lines have 35 letters.'),
  b('आचार्य पुष्पदन्त ने षट्खण्डागम का आरम्भ इसी मंत्र से किया।', 'Acharya Pushpadanta opened the Shatkhandagama with it.'),
  b('नमस्कार किसी एक व्यक्ति को नहीं, पाँच परम पदों को है।', 'It bows to five supreme stations, not to any one person.'),
];

export const JAAP_STEPS: Bi[] = [
  b('शान्त और साफ स्थान चुनें और पूर्व या उत्तर की ओर मुख करें।', 'Choose a quiet, clean place and face east or north.'),
  b('पद्मासन में बैठें या कायोत्सर्ग में खड़े हों।', 'Sit in padmasana or stand in kayotsarga.'),
  b('साँस भीतर लेते हुए पहले दो पद पढ़ें, फिर अगले दो, और साँस छोड़ते हुए अन्तिम पद।', 'Recite the first two lines as you breathe in, then the next two, and the last as you breathe out.'),
  b('इस तरह पहले 9 बार पढ़ें, फिर 108 की माला करें।', 'Recite 9 times this way, then complete a mala of 108.'),
  b('साँस साधना कठिन हो तो धीमे स्वर में पढ़ें। मन में किया जाप अधिक श्रेष्ठ कहा गया है।', 'If the breathing is hard, recite in a low voice. Jaap in the mind is called the better one.'),
];

export const JAAP_TIMES = b('सुबह, दोपहर और शाम। कम से कम एक समय, रोज़ 108 बार।', 'Morning, midday and evening. At least once a day, 108 times.');

export const WHY_108 = b('पाप-आस्रव के 108 द्वार हैं: संरम्भ, समारम्भ और आरम्भ (3), मन, वचन और काय (3), करना, कराना और अनुमोदना (3), तथा चार कषाय (4)। 3 × 3 × 3 × 4 = 108। हर मोती एक द्वार बन्द करने की याद है।',
  'Sin enters by 108 doors: intending, preparing and doing (3), by mind, speech and body (3), oneself, through others or by approval (3), from four passions (4). 3 × 3 × 3 × 4 = 108. Each bead recalls closing one door.');

/** Mantras for padastha meditation, shortest first. */
export const DHYANA_MANTRAS: { text: string; letters: Bi }[] = [
  { text: 'णमो अरिहंताणं णमो सिद्धाणं णमो आइरियाणं णमो उवज्झायाणं णमो लोए सव्वसाहूणं', letters: b('35 अक्षर', '35 letters') },
  { text: 'अर्हत्सिद्धाचार्योपाध्यायसाधुभ्यो नमः', letters: b('16 अक्षर', '16 letters') },
  { text: 'अरहंतसिद्ध', letters: b('6 अक्षर', '6 letters') },
  { text: 'असिआउसा', letters: b('5 अक्षर', '5 letters') },
  { text: 'अरहंत', letters: b('4 अक्षर', '4 letters') },
  { text: 'सिद्ध', letters: b('2 अक्षर', '2 letters') },
  { text: 'ॐ', letters: b('1 अक्षर', '1 letter') },
];

export const DHYANA_STEPS: Bi[] = [
  b('आठ पंखुड़ी का कमल हृदय में सोचें।', 'Picture an eight-petalled lotus in the heart.'),
  b('बीच में अ रखें, चार दिशाओं में सि, आ, उ, सा और चार कोनों में द, ज्ञा, चा, त।', 'Place a in the centre, si, ā, u, sā in the four directions and da, jñā, cā, ta in the four corners.'),
  b('हर अक्षर पर एक साँस रुकें और उसका अर्थ सोचें।', 'Rest on each letter for one breath and think of its meaning.'),
  b('पहले दिन 5 मिनट करें, फिर हर सप्ताह 5 मिनट बढ़ाएँ। रोज़ 48 मिनट का एक मुहूर्त लक्ष्य रखें।', 'Begin with 5 minutes and add 5 each week. Aim for one muhurta, 48 minutes, a day.'),
];

/** The lotus: centre first, then the four directions, then the four corners. */
export const LOTUS: { letter: Bi; at: 'c' | 'n' | 'e' | 's' | 'w' | 'ne' | 'se' | 'sw' | 'nw'; name: Bi; meaning: Bi }[] = [
  { letter: b('अ', 'a'), at: 'c', name: b('अरिहन्त', 'Arihant'), meaning: b('णमो अरिहंताणं', 'I bow to the Arihants') },
  { letter: b('सि', 'si'), at: 'n', name: b('सिद्ध', 'Siddha'), meaning: b('णमो सिद्धाणं', 'I bow to the Siddhas') },
  { letter: b('आ', 'ā'), at: 'e', name: b('आचार्य', 'Acharya'), meaning: b('णमो आइरियाणं', 'I bow to the Acharyas') },
  { letter: b('उ', 'u'), at: 's', name: b('उपाध्याय', 'Upadhyaya'), meaning: b('णमो उवज्झायाणं', 'I bow to the Upadhyayas') },
  { letter: b('सा', 'sā'), at: 'w', name: b('साधु', 'Sadhu'), meaning: b('णमो लोए सव्वसाहूणं', 'I bow to all sadhus') },
  { letter: b('द', 'da'), at: 'ne', name: b('सम्यग्दर्शन', 'Right faith'), meaning: b('सम्यग्दर्शनाय नमः', 'I bow to right faith') },
  { letter: b('ज्ञा', 'jñā'), at: 'se', name: b('सम्यग्ज्ञान', 'Right knowledge'), meaning: b('सम्यग्ज्ञानाय नमः', 'I bow to right knowledge') },
  { letter: b('चा', 'cā'), at: 'sw', name: b('सम्यक्चारित्र', 'Right conduct'), meaning: b('सम्यक्चारित्राय नमः', 'I bow to right conduct') },
  { letter: b('त', 'ta'), at: 'nw', name: b('सम्यक्तप', 'Right austerity'), meaning: b('सम्यक्तपसे नमः', 'I bow to right austerity') },
];

export const NAV_DEVATA: Bi[] = [
  b('अरिहन्त', 'Arihant'), b('सिद्ध', 'Siddha'), b('आचार्य', 'Acharya'), b('उपाध्याय', 'Upadhyaya'), b('साधु', 'Sadhu'),
  b('जिन-धर्म', 'The Jina’s dharma'), b('जिन-वचन', 'The Jina’s word'), b('जिन-प्रतिमा', 'The Jina’s image'), b('जिन-मन्दिर', 'The Jina’s temple'),
];

export const KARMA_DAHAN_YANTRA = b('कर्म-दहन यंत्र मन्दिरों में प्रचलित यंत्रों में है और आठों कर्मों के क्षय की भावना से रखा जाता है। आठ कर्मों के लिए अलग-अलग यंत्र किसी देखे हुए ग्रंथ में नहीं हैं। प्रतिष्ठित यंत्र मन्दिर में विद्वान से ही विराजमान कराएँ। घर में ऊपर का कमल ध्यान के लिए पर्याप्त है।',
  'The Karma-dahan yantra is among those in use in temples and stands for the ending of all eight karmas. No text read gives a separate yantra for each karma. Have a consecrated yantra installed only in a temple, by a scholar. At home the lotus above is enough for meditation.');

export const KALYANAKS: { name: Bi; event: Bi; reflect: Bi; arghya: string }[] = [
  { name: b('गर्भ', 'Conception'), event: b('तीर्थंकर की माता सोलह स्वप्न देखती हैं और देव रत्न बरसाते हैं।', 'The mother sees sixteen dreams and the gods rain jewels.'),
    reflect: b('अच्छे संस्कार जन्म से पहले आरम्भ होते हैं।', 'Good formation begins before birth.'), arghya: 'ॐ ह्रीं आषाढ़कृष्णद्वितीयायां गर्भकल्याणकप्राप्ताय श्री आदिनाथजिनेन्द्राय अर्घ्यं निर्वपामीति स्वाहा' },
  { name: b('जन्म', 'Birth'), event: b('इन्द्र बालक तीर्थंकर का मेरु पर्वत पर क्षीरसागर के जल से अभिषेक करते हैं।', 'The Indras bathe the infant on Mount Meru with water from the ocean of milk.'),
    reflect: b('यह मनुष्य जन्म धर्म के लिए मिला है।', 'This human birth was given for dharma.'), arghya: 'ॐ ह्रीं चैत्रकृष्णनवम्यां जन्मकल्याणकप्राप्ताय श्री आदिनाथजिनेन्द्राय अर्घ्यं निर्वपामीति स्वाहा' },
  { name: b('तप', 'Renunciation'), event: b('तीर्थंकर सब परिग्रह छोड़कर केशलोंच करते हैं और दिगम्बर दीक्षा लेते हैं।', 'He gives up every possession, plucks out his hair and takes Digambar initiation.'),
    reflect: b('आज एक वस्तु का त्याग करें।', 'Give up one thing today.'), arghya: 'ॐ ह्रीं चैत्रकृष्णनवम्यां तपःकल्याणकप्राप्ताय श्री आदिनाथजिनेन्द्राय अर्घ्यं निर्वपामीति स्वाहा' },
  { name: b('ज्ञान', 'Omniscience'), event: b('चार घातिया कर्म नष्ट होते हैं, केवलज्ञान प्रकट होता है और समवसरण रचा जाता है।', 'The four obscuring karmas end, omniscience appears and the samavasarana is built.'),
    reflect: b('आज का स्वाध्याय इसी ज्ञान की दिशा में एक कदम है।', 'Today’s study is one step towards that knowledge.'), arghya: 'ॐ ह्रीं फाल्गुनकृष्णएकादश्यां ज्ञानकल्याणकप्राप्ताय श्री आदिनाथजिनेन्द्राय अर्घ्यं निर्वपामीति स्वाहा' },
  { name: b('मोक्ष', 'Moksha'), event: b('शेष चार कर्म भी नष्ट होते हैं और आत्मा सिद्धलोक में स्थित होती है।', 'The last four karmas end and the soul rests in the abode of the Siddhas.'),
    reflect: b('यही हर भव्य आत्मा का लक्ष्य है।', 'This is the goal of every capable soul.'), arghya: 'ॐ ह्रीं माघकृष्णचतुर्दश्यां मोक्षकल्याणकप्राप्ताय श्री आदिनाथजिनेन्द्राय अर्घ्यं निर्वपामीति स्वाहा' },
];

/** The eight offerings and what each is offered for, in the puja's own words. */
export const EIGHT_OFFERINGS: { item: Bi; purpose: string; meaning: Bi }[] = [
  { item: b('जल', 'Water'), purpose: 'जन्मजरामृत्युविनाशनाय', meaning: b('जन्म, बुढ़ापे और मृत्यु से छूटने की भावना', 'to be free of birth, age and death') },
  { item: b('चन्दन', 'Sandal'), purpose: 'संसारतापविनाशनाय', meaning: b('संसार के ताप से छूटने की भावना', 'to be free of the heat of worldly life') },
  { item: b('अक्षत', 'Rice'), purpose: 'अक्षयपदप्राप्तये', meaning: b('अविनाशी पद की भावना', 'for the unfading state') },
  { item: b('पुष्प', 'Flowers'), purpose: 'कामबाणविध्वंसनाय', meaning: b('काम-विकार जीतने की भावना', 'to overcome sensual desire') },
  { item: b('नैवेद्य', 'Food'), purpose: 'क्षुधारोगविनाशनाय', meaning: b('आहार की आसक्ति से छूटने की भावना', 'to be free of attachment to food') },
  { item: b('दीप', 'Lamp'), purpose: 'मोहान्धकारविनाशनाय', meaning: b('मोह का अँधेरा हटाने की भावना', 'to clear the dark of delusion') },
  { item: b('धूप', 'Incense'), purpose: 'अष्टकर्मदहनाय', meaning: b('आठ कर्मों के क्षय की भावना', 'to end the eight karmas') },
  { item: b('फल', 'Fruit'), purpose: 'मोक्षफलप्राप्तये', meaning: b('मोक्ष-फल की भावना', 'for the fruit of moksha') },
];

export const PUJA_STEPS: Bi[] = [
  b('शुद्ध वस्त्र पहनें, मन्दिर की तीन प्रदक्षिणा दें और देव, शास्त्र, गुरु को नमस्कार करें।', 'Wear clean clothes, walk round the temple three times and bow to deity, scripture and guru.'),
  b('प्रासुक जल से अभिषेक करें।', 'Do abhisheka with prasuk water.'),
  b('आठों द्रव्य क्रम से चढ़ाएँ और हर बार उसकी भावना करें।', 'Offer the eight things in order, holding the intent of each.'),
  b('पाँचों कल्याणकों के अर्घ्य चढ़ाएँ। दूसरे तीर्थंकर के लिए उनका नाम और उनकी तिथि बोलें।', 'Offer an arghya for each of the five kalyanaks. For another Tirthankara say his name and his tithi.'),
  b('णमोकार 108 बार पढ़ें, जयमाला और शान्तिपाठ करें, फिर क्षमा माँगें।', 'Recite the Namokar 108 times, then the jayamala and shanti-path, and ask forgiveness.'),
];

export const SOLAH_KARAN: Bi[] = [
  b('दर्शन की विशुद्धि', 'Purity of faith'), b('विनय', 'Reverence'), b('शील और व्रत में दोष न लगाना', 'Faultless vows and virtues'), b('ज्ञान में निरन्तर उपयोग', 'Constant attention to knowledge'),
  b('संवेग', 'Dread of worldly bondage'), b('शक्ति अनुसार त्याग', 'Giving within one’s strength'), b('शक्ति अनुसार तप', 'Austerity within one’s strength'), b('साधु-समाधि', 'Removing obstacles for the sadhus'),
  b('वैयावृत्त्य', 'Service to the virtuous'), b('अरिहन्त-भक्ति', 'Devotion to the Arihant'), b('आचार्य-भक्ति', 'Devotion to the Acharya'), b('बहुश्रुत-भक्ति', 'Devotion to the learned'),
  b('प्रवचन-भक्ति', 'Devotion to scripture'), b('आवश्यक क्रिया न छोड़ना', 'Never missing the daily duties'), b('मार्ग-प्रभावना', 'Spreading the path'), b('प्रवचन-वात्सल्य', 'Affection for fellow followers'),
];

/** Texts for daily recitation. */
export const RECITATIONS: { name: Bi; by: Bi; how: Bi; why: Bi }[] = [
  { name: b('णमोकार महामंत्र', 'Namokar mantra'), by: b('षट्खण्डागम का मंगलाचरण', 'Opening of the Shatkhandagama'), how: b('रोज़ 108 बार', '108 times daily'), why: b('पाँच परमेष्ठी का स्मरण', 'Remembering the five supreme beings') },
  { name: b('सामायिक पाठ (भावना द्वात्रिंशतिका)', 'Samayika path (Bhavana Dvatrimshatika)'), by: b('आचार्य अमितगति, 32 श्लोक', 'Acharya Amitagati, 32 verses'), how: b('शाम को 1 बार', 'Once in the evening'), why: b('मैत्री, प्रमोद, करुणा और माध्यस्थ भाव', 'Friendliness, joy, compassion and equanimity') },
  { name: b('कल्याणमन्दिर स्तोत्र', 'Kalyanamandira Stotra'), by: b('आचार्य कुमुदचन्द्र, 44 श्लोक', 'Acharya Kumudachandra, 44 verses'), how: b('सुबह 1 बार', 'Once in the morning'), why: b('पार्श्वनाथ की भक्ति और उपसर्ग में धैर्य', 'Devotion to Parshvanatha and patience in trouble') },
];

/** This app's own 108-day arrangement of the practices above. */
export const PLAN: { days: Bi; aim: Bi; work: Bi }[] = [
  { days: b('दिन 1 से 10', 'Days 1 to 10'), aim: b('आदत बनाना', 'Build the habit'), work: b('एक ही समय पर रोज़ 108 णमोकार।', '108 Namokar at the same time each day.') },
  { days: b('दिन 11 से 20', 'Days 11 to 20'), aim: b('अर्थ जोड़ना', 'Add the meaning'), work: b('हर पद पर उसके अर्थ को सोचते हुए 108 णमोकार।', '108 Namokar, dwelling on the meaning of each line.') },
  { days: b('दिन 21 से 40', 'Days 21 to 40'), aim: b('कर्म-मंत्र जोड़ना', 'Add the karma mantra'), work: b('108 णमोकार, फिर अपने कर्म का मंत्र 108 बार। 40वें दिन शक्ति अनुसार एकासन।', '108 Namokar, then your karma’s mantra 108 times. On day 40, ekasana if you are able.') },
  { days: b('दिन 41 से 80', 'Days 41 to 80'), aim: b('मन का जाप', 'Jaap in the mind'), work: b('वही जाप मन में करें और रोज़ 10 मिनट कमल का ध्यान करें।', 'Do the same jaap in the mind and meditate on the lotus for 10 minutes daily.') },
  { days: b('दिन 81 से 107', 'Days 81 to 107'), aim: b('आचरण बदलना', 'Change conduct'), work: b('जाप के साथ सुबह और शाम के नियम एक दिन भी न छोड़ें।', 'Along with the jaap, do not miss the morning and evening rules even once.') },
  { days: b('दिन 108', 'Day 108'), aim: b('समापन', 'Completion'), work: b('मन्दिर में पूजा और दान करें। जो नियम निभा उसे आगे भी रखें।', 'Do puja in the temple and give in charity. Keep the rule you managed to hold.') },
];

export const PLAN_RULES: Bi[] = [
  b('सूर्यास्त से पहले भोजन करें।', 'Eat before sunset.'),
  b('रोज़ शाम को प्रतिक्रमण करें।', 'Do pratikramana every evening.'),
  b('एक दिन छूटे तो अगले दिन से आगे बढ़ें, आरम्भ से नहीं।', 'If you miss a day, carry on the next day; do not start over.'),
  b('उपवास शक्ति अनुसार रखें। रोग, गर्भ या दवा की स्थिति में पहले चिकित्सक से पूछें।', 'Fast within your strength. If ill, pregnant or on medicine, ask a doctor first.'),
];
