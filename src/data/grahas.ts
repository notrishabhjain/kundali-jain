// Nine grahas in the Jain frame. These are Jyotishi Devs — celestial beings of
// the Jyotishka order — NOT Vedic deities, and they are Nimitta (indicative),
// never causal: a graha does not cause a karma, it marks one already bound.
// Source: TLP-1 7.21-22, 7.82-99, 7.204-216 (devas and heights); BJ-NCS pp.
// 249-251 (colour, and what each indicates). The karma named beside each graha is
// this app's own applied reading; see GRAHA_KARMA_MAPPINGS in jainCosmology.ts.
export interface Graha {
  id: number;
  name: string;
  hindi_name: string;
  color: string;
  nature: 'shubha' | 'ashubha' | 'mishra' | 'chaya';
  vimshottari_years: number;
  speed_description: string;
  jyotishi_dev_type: string;
  karma_connection: string;
  sadhana: string;
  jain_description?: string;
}

export const GRAHAS: Graha[] = [
  {
    id: 1,
    name: "Ketu",
    hindi_name: "केतु",
    color: "कृष्ण (Black)",
    nature: "ashubha",
    vimshottari_years: 7,
    speed_description: "राहु के विपरीत — सदा 180° के अंतर पर",
    jyotishi_dev_type: "ज्योतिषी देव (८८ ग्रहों में)",
    karma_connection: "वेदनीय कर्म: भूख जैसे शरीर के कष्ट",
    sadhana: "नवकार मंत्र का 108 बार जाप, वैराग्य भावना",
    jain_description: "तिलोयपण्णत्ती ७.२१-२२ केतु को ८८ ग्रहों में गिनती है। वह ज्योतिषी देव है।"
  },
  {
    id: 2,
    name: "Shukra",
    hindi_name: "शुक्र",
    color: "श्याम-गौर (Dusky fair)",
    nature: "shubha",
    vimshottari_years: 20,
    speed_description: "शीघ्र गति — सूर्य के पीछे, ~225 दिन का चक्र",
    jyotishi_dev_type: "तारग्रह (Jyotishi Dev)",
    karma_connection: "मोहनीय कर्म: सांसारिक सुख और इच्छा",
    sadhana: "उत्तम त्याग भावना, परिग्रह का संयम",
    jain_description: "तिलोयपण्णत्ती ७.८२-९९ के अनुसार शुक्र चित्रा पृथ्वी से ८९१ योजन ऊपर है।"
  },
  {
    id: 3,
    name: "Surya",
    hindi_name: "सूर्य",
    color: "रक्त (Red)",
    nature: "mishra",
    vimshottari_years: 6,
    speed_description: "मध्यम गति — वार्षिक नक्षत्र भ्रमण, 365 दिन",
    jyotishi_dev_type: "ज्योतिषी देव (Surya Dev — principal Jyotishi Dev)",
    karma_connection: "दर्शनावरणीय कर्म: नेत्र और आत्मा",
    sadhana: "सूर्योदय पूर्व जागरण, देव-दर्शन, णमोकार स्मरण",
    jain_description: "सूर्य ज्योतिषी देवों का प्रतीन्द्र है और चित्रा पृथ्वी से ८०० योजन ऊपर है।"
  },
  {
    id: 4,
    name: "Chandra",
    hindi_name: "चन्द्र",
    color: "श्वेत (White)",
    nature: "shubha",
    vimshottari_years: 10,
    speed_description: "शीघ्रतम गति — 27.3 दिन में सम्पूर्ण नक्षत्र चक्र",
    jyotishi_dev_type: "ज्योतिषी देव (Chandra Dev — नक्षत्रों का अधिपति)",
    karma_connection: "वेदनीय कर्म: मन के सुख-दुःख",
    sadhana: "एकासन, अष्टमी-चतुर्दशी व्रत, भक्तामर स्तोत्र",
    jain_description: "चन्द्र ज्योतिषी देवों का इन्द्र है और चित्रा पृथ्वी से ८८० योजन ऊपर है।"
  },
  {
    id: 5,
    name: "Mangal",
    hindi_name: "मंगल",
    color: "रक्त (Red)",
    nature: "ashubha",
    vimshottari_years: 7,
    speed_description: "मध्यम गति — नक्षत्र चक्र लगभग 687 दिन",
    jyotishi_dev_type: "तारग्रह (Jyotishi Dev)",
    karma_connection: "मोहनीय कर्म: उत्तेजना और तृष्णा",
    sadhana: "उत्तम क्षमा भावना, क्षमापना, 9 बार णमोकार",
    jain_description: "तिलोयपण्णत्ती ७.८२-९९ के अनुसार मंगल चित्रा पृथ्वी से ८९७ योजन ऊपर है।"
  },
  {
    id: 6,
    name: "Rahu",
    hindi_name: "राहु",
    color: "कृष्ण (Black)",
    nature: "chaya",
    vimshottari_years: 18,
    speed_description: "वक्री गति — अन्य ग्रहों के विपरीत दिशा में, 18 वर्ष का चक्र",
    jyotishi_dev_type: "ज्योतिषी देव (८८ ग्रहों में)",
    karma_connection: "अन्तराय कर्म: जिस स्थान में हो उसकी उन्नति में रुकावट",
    sadhana: "सम्यक्दर्शन की साधना, तत्त्वार्थसूत्र श्रवण",
    jain_description: "तिलोयपण्णत्ती ७.२०४ के अनुसार राहु नाम के देव बड़े परिवार सहित अपने नगरों में रहते हैं। दिन-राहु प्रतिदिन चन्द्र की एक कला ढकता है और पर्व-राहु ग्रहण के समय।"
  },
  {
    id: 7,
    name: "Guru",
    hindi_name: "गुरु",
    color: "पीत (Yellow)",
    nature: "shubha",
    vimshottari_years: 16,
    speed_description: "मंद गति — 12 वर्ष का नक्षत्र चक्र",
    jyotishi_dev_type: "तारग्रह (Jyotishi Dev)",
    karma_connection: "ज्ञानावरणीय कर्म: बुद्धि और ज्ञान",
    sadhana: "गुरु-वंदना, शास्त्र-श्रवण, स्वाध्याय",
    jain_description: "तिलोयपण्णत्ती ७.८२-९९ के अनुसार गुरु चित्रा पृथ्वी से ८९४ योजन ऊपर है।"
  },
  {
    id: 8,
    name: "Shani",
    hindi_name: "शनि",
    color: "कृष्ण (Black)",
    nature: "ashubha",
    vimshottari_years: 19,
    speed_description: "अति-मंद गति — सबसे धीमा, ~30 वर्ष का चक्र",
    jyotishi_dev_type: "तारग्रह (Jyotishi Dev)",
    karma_connection: "अन्तराय कर्म: विपत्ति और शारीरिक बल",
    sadhana: "तप, परीषह-सहन, कर्म-झड़ाने की भावना",
    jain_description: "तिलोयपण्णत्ती ७.८२-९९ के अनुसार शनि सबसे ऊपर है, चित्रा पृथ्वी से ९०० योजन।"
  },
  {
    id: 9,
    name: "Budha",
    hindi_name: "बुध",
    color: "श्याम (Dark)",
    nature: "mishra",
    vimshottari_years: 17,
    speed_description: "शीघ्र गति — सूर्य के निकट, ~88 दिन का चक्र",
    jyotishi_dev_type: "तारग्रह (Jyotishi Dev)",
    karma_connection: "ज्ञानावरणीय कर्म: विद्या, विवेक और वाणी",
    sadhana: "स्वाध्याय, प्रतिक्रमण, सत्य-वचन का अभ्यास",
    jain_description: "तिलोयपण्णत्ती ७.८२-९९ के अनुसार बुध चित्रा पृथ्वी से ८८८ योजन ऊपर है।"
  }
];

export const VIMSHOTTARI_ORDER = ['Ketu', 'Shukra', 'Surya', 'Chandra', 'Mangal', 'Rahu', 'Guru', 'Shani', 'Budha'];
export const VIMSHOTTARI_YEARS: Record<string, number> = {
  Ketu: 7, Shukra: 20, Surya: 6, Chandra: 10, Mangal: 7, Rahu: 18, Guru: 16, Shani: 19, Budha: 17
};
export const VIMSHOTTARI_HINDI: Record<string, string> = {
  Ketu: 'केतु', Shukra: 'शुक्र', Surya: 'सूर्य', Chandra: 'चन्द्र',
  Mangal: 'मंगल', Rahu: 'राहु', Guru: 'गुरु', Shani: 'शनि', Budha: 'बुध'
};
