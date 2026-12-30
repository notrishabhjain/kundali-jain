package com.jainkundali.app.domain.data

import com.jainkundali.app.domain.models.IshtakaalResult
import com.jainkundali.app.domain.models.JainZodiacProjection
import kotlin.math.floor

/**
 * Jain Cosmological and Astrological Framework
 *
 * Sources (see references/sources.md):
 *  - Panch Samvay: JainKosh नियति, समवाय.
 *  - What a graha indicates: BJ-NCS pp. 249-252. Setting a karma beside it is this
 *    app's own reading; BDS introduction p. 19 has the grahas give notice, not results.
 *  - 28 nakshatras with unequal spans: TLP-1 7.470-472, Trilokasara 398-400.
 *  - Heights of the jyotish world: TLP-1 7.36-108.
 */

// ─── Panch Samvay (Five-fold Causality Matrix) ───────────────────────────────
// Governs all worldly occurrences. The kundali engine treats the first four vectors
// as a fixed coordinate system; Pursharth (free will) is the open interface for remedies.
// Source: JainKosh नियति, समवाय
data class PanchSamvayVector(
    val name: String,
    val hindiName: String,
    val description: String,
    val engineRole: String
)

val PANCH_SAMVAY = listOf(
    PanchSamvayVector(
        name = "Kaal", hindiName = "काल",
        description = "The chronological dimension — current Ara (Pancham Kaal), tithi, nakshatra, and dasha period.",
        engineRole = "Fixed input: birth time, the fifth ara, current panchang state."
    ),
    PanchSamvayVector(
        name = "Swabhav", hindiName = "स्वभाव",
        description = "A person's own nature, read from the birth star and rashi.",
        engineRole = "Fixed input: nakshatra nature classification, birth karma type."
    ),
    PanchSamvayVector(
        name = "Purakrit", hindiName = "पूरकृत",
        description = "Feedback loops from past karmic acquisitions — 8 karmas in Udaya/Satta/Nirjara state.",
        engineRole = "Fixed input: the karma to attend to, from KarmaEngine."
    ),
    PanchSamvayVector(
        name = "Niyati", hindiName = "नियति",
        description = "Inevitable progression of cosmological laws — planetary positions, dasha sequences, cosmic time cycles.",
        engineRole = "Fixed input: dasha lord, antardasha lord, birth chart coordinates."
    ),
    PanchSamvayVector(
        name = "Pursharth", hindiName = "पुरुषार्थ",
        description = "Conscious human exertion and free will — the only dynamic variable that can neutralize karmic configurations.",
        engineRole = "Open interface: sadhana, remedies, vratas, tapasya prescribed by RemedyEngine."
    )
)

// ─── Graha → karma pairing ────────────────────────────────────────────────────
// What each graha indicates is Source: BJ-NCS pp. 249-251. Its link to a karma is
// this app's own applied reading; no text read pairs them. Same table as
// src/data/jainCosmology.ts.
data class GrahaKarmaMapping(
    val graha: String,
    val grahaHindi: String,
    val indicatedKarma: String,
    val karmaHindi: String,
    val afflictionIndicator: String
)

val GRAHA_KARMA_MAPPINGS = listOf(
    GrahaKarmaMapping("Mercury", "बुध", "Gyanavaraniya", "ज्ञानावरणीय",
        "बुध से विद्या, विवेक और वाणी देखी जाती है। ज्ञान ढकने वाला कर्म यहीं दिखता है: याद न रहना या बात न समझा पाना।"),
    GrahaKarmaMapping("Jupiter", "बृहस्पति", "Gyanavaraniya", "ज्ञानावरणीय",
        "गुरु से बुद्धि और ज्ञान देखा जाता है। ज्ञान ढकने वाला कर्म यहाँ शास्त्र और गुरु से दूरी के रूप में दिखता है।"),
    GrahaKarmaMapping("Sun", "सूर्य", "Darshanavaraniya", "दर्शनावरणीय",
        "सूर्य से नेत्र और आत्मा का विचार होता है। दर्शन ढकने वाला कर्म यहाँ आलस्य, नींद और अनदेखी के रूप में दिखता है।"),
    GrahaKarmaMapping("Moon", "चन्द्र", "Vedaniya", "वेदनीय",
        "चन्द्र से मन और चित्त की दशा देखी जाती है। वेदनीय कर्म यहाँ मन के सुख-दुःख के रूप में दिखता है।"),
    GrahaKarmaMapping("Venus", "शुक्र", "Mohaniya", "मोहनीय",
        "शुक्र से सांसारिक सुख और इच्छा देखी जाती है। मोहनीय कर्म यहाँ वस्तु और सम्बन्ध के लगाव के रूप में दिखता है।"),
    GrahaKarmaMapping("Mars", "मंगल", "Mohaniya", "मोहनीय",
        "मंगल उत्तेजना और तृष्णा का सूचक है। मोहनीय कर्म यहाँ क्रोध और उतावलेपन के रूप में दिखता है।"),
    GrahaKarmaMapping("Saturn", "शनि", "Antaraya", "अंतराय",
        "शनि से विपत्ति और शारीरिक बल देखा जाता है। अन्तराय कर्म यहाँ देर, रुकावट और थकान के रूप में दिखता है।"),
    GrahaKarmaMapping("Rahu", "राहु", "Antaraya", "अंतराय",
        "राहु जिस स्थान में हो उसकी उन्नति रोकता है, ऐसा पुस्तक कहती है। अन्तराय कर्म भी लाभ और प्रयत्न में रुकावट से पहचाना जाता है।"),
    GrahaKarmaMapping("Ketu", "केतु", "Vedaniya", "वेदनीय",
        "केतु से भूख जैसे कष्ट देखे जाते हैं। वेदनीय कर्म का असाता रूप यहाँ शरीर की असुविधा में दिखता है।"),
    GrahaKarmaMapping("Ascendant (Lagna)", "लग्न", "Naam", "नाम",
        "लग्न से शरीर और रूप देखा जाता है। शरीर की रचना नाम कर्म का कार्य है; यह अपने रूप की चिन्ता के रूप में दिखता है।"),
    GrahaKarmaMapping("Sun (10th house)", "सूर्य (दशम भाव)", "Gotra", "गोत्र",
        "दसवें भाव से मान-प्रतिष्ठा देखी जाती है और सूर्य उसका एक कारक है। गोत्र कर्म यहाँ पद के अभिमान या हीनता के रूप में दिखता है।"),
    GrahaKarmaMapping("Saturn (longevity)", "शनि (आयु-कारक)", "Ayushya", "आयुष्य",
        "पुस्तक शनि से आयु का विचार करती है। यह ऐप आयु की लम्बाई नहीं बताता; यह समय का सदुपयोग करने का स्मरण है।")
)

// ─── Jain Sidereal Geometry — Nakshatra Span Classes ─────────────────────────
// Source: TLP-1 7.470-472; Trilokasara 398-400.
// Total zodiacal circumference: 819 + 27/67 muhurtas ≈ 819.402985 muhurtas.
// Verification: (1 × 9+27/67) + (6 × 15) + (6 × 45) + (15 × 30) = 819 + 27/67 ✓

const val JAIN_ZODIAC_TOTAL_MUHURTAS = 819.0 + 27.0 / 67.0

data class JainNakshatraSpan(
    val name: String,
    val spanClass: String,           // "abhijit" | "short_span" | "long_span" | "standard_span"
    val zodiacStretchMuhurtas: Double,
    val solarConjunctionDays: Int,
    val solarConjunctionMuhurtas: Int
)

// Shravana-first ordering per SP-1 (epoch ~500 BCE).
// Source: Research Report §4 + SP-1 ch. 3.
val JAIN_NAKSHATRAS_ORDERED = listOf(
    JainNakshatraSpan("Shravana",         "standard_span", 30.0, 13, 12),
    JainNakshatraSpan("Dhanistha",        "standard_span", 30.0, 13, 12),
    JainNakshatraSpan("Satabhisha",       "short_span",    15.0, 6,  21),
    JainNakshatraSpan("Purvabhadrapada",  "standard_span", 30.0, 13, 12),
    JainNakshatraSpan("Uttarabhadrapada", "long_span",     45.0, 20, 3),
    JainNakshatraSpan("Revati",           "standard_span", 30.0, 13, 12),
    JainNakshatraSpan("Ashwini",          "standard_span", 30.0, 13, 12),
    JainNakshatraSpan("Bharani",          "short_span",    15.0, 6,  21),
    JainNakshatraSpan("Krittika",         "standard_span", 30.0, 13, 12),
    JainNakshatraSpan("Rohini",           "long_span",     45.0, 20, 3),
    JainNakshatraSpan("Mrigashira",       "standard_span", 30.0, 13, 12),
    JainNakshatraSpan("Ardra",            "short_span",    15.0, 6,  21),
    JainNakshatraSpan("Punarvasu",        "long_span",     45.0, 20, 3),
    JainNakshatraSpan("Pushya",           "standard_span", 30.0, 13, 12),
    JainNakshatraSpan("Aslesha",          "short_span",    15.0, 6,  21),
    JainNakshatraSpan("Magha",            "standard_span", 30.0, 13, 12),
    JainNakshatraSpan("Purvaphalguni",    "standard_span", 30.0, 13, 12),
    JainNakshatraSpan("Uttaraphalguni",   "long_span",     45.0, 20, 3),
    JainNakshatraSpan("Hasta",            "standard_span", 30.0, 13, 12),
    JainNakshatraSpan("Chitra",           "standard_span", 30.0, 13, 12),
    JainNakshatraSpan("Svati",            "short_span",    15.0, 6,  21),
    JainNakshatraSpan("Vishakha",         "long_span",     45.0, 20, 3),
    JainNakshatraSpan("Anuradha",         "standard_span", 30.0, 13, 12),
    JainNakshatraSpan("Jyestha",          "short_span",    15.0, 6,  21),
    JainNakshatraSpan("Mula",             "standard_span", 30.0, 13, 12),
    JainNakshatraSpan("Poorvashadha",     "standard_span", 30.0, 13, 12),
    JainNakshatraSpan("Uttarashadha",     "long_span",     45.0, 20, 3),
    JainNakshatraSpan("Abhijit",          "abhijit",       9.0 + 27.0 / 67.0, 4, 6)
)

// ─── Coordinate Transformation: Standard Longitude → Jain Zodiac ─────────────
// Counted from Ashwini, where sidereal longitude begins. Setting the spans against
// a longitude is this app's own step.
private val FROM_ASHWINI = JAIN_NAKSHATRAS_ORDERED.indexOfFirst { it.name == "Ashwini" }
    .let { JAIN_NAKSHATRAS_ORDERED.drop(it) + JAIN_NAKSHATRAS_ORDERED.take(it) }

fun calculateJainZodiacProjection(standardLongitude: Double): JainZodiacProjection {
    val normalized = ((standardLongitude % 360.0) + 360.0) % 360.0
    val gradMuhurtas = normalized / 360.0 * JAIN_ZODIAC_TOTAL_MUHURTAS

    var accumulated = 0.0
    for (n in FROM_ASHWINI) {
        val end = accumulated + n.zodiacStretchMuhurtas
        if (gradMuhurtas >= accumulated && gradMuhurtas < end) {
            return JainZodiacProjection(
                graduatedMuhurtas = gradMuhurtas,
                activeNakshatra = n.name,
                balanceWithinNakshatraMuhurtas = end - gradMuhurtas,
                spanClass = n.spanClass
            )
        }
        accumulated = end
    }
    val last = FROM_ASHWINI.last()
    return JainZodiacProjection(gradMuhurtas, last.name, 0.0, last.spanClass)
}

// ─── Ishtakaal Calculation ────────────────────────────────────────────────────
// Elapsed time from the APPARENT astronomical sunrise (Meeus Ch. 15 — see
// SunriseEngine) to the precise birth moment.
// Source: BJ-NCS p. 128 (units), pp. 146-147 (rules).
// The agama's units: 7 ucchvasa = 1 stoka, 7 stoka = 1 lava, 77 lava = 1 muhurta.
// Source: JainKosh गणित, table of time
fun calculateIshtakaal(birthTimeHHMM: String, sunriseTimeHHMM: String): IshtakaalResult {
    fun toDecimalHours(hhmm: String): Double {
        val parts = hhmm.split(":").mapNotNull { it.toDoubleOrNull() }
        return (parts.getOrNull(0) ?: 0.0) + (parts.getOrNull(1) ?: 0.0) / 60.0 +
                (parts.getOrNull(2) ?: 0.0) / 3600.0
    }

    val birthH = toDecimalHours(birthTimeHHMM.ifEmpty { "12:00" })
    val sunriseH = toDecimalHours(sunriseTimeHHMM.ifEmpty { "06:00" })
    // Birth before sunrise belongs to the preceding astronomical day.
    val deltaT = if (birthH >= sunriseH) birthH - sunriseH else (birthH + 24.0) - sunriseH

    val ishtakaalGhatis = deltaT * 2.5
    val g = floor(ishtakaalGhatis).toInt()
    val p = floor((ishtakaalGhatis - g) * 60.0).toInt()
    val v = floor(((ishtakaalGhatis - g) * 60.0 - p) * 60.0).toInt()
    val equivalentMuhurtas = ishtakaalGhatis / 2.0

    val inStoka = floor(equivalentMuhurtas * 539.0 + 1e-9).toInt()

    return IshtakaalResult(
        ghatis = g,
        palas = p,
        vipalas = v,
        equivalentMuhurtas = Math.round(equivalentMuhurtas * 100.0) / 100.0,
        muhurtas = inStoka / 539,
        lavas = (inStoka % 539) / 7,
        stokas = inStoka % 7,
        formatted = "$g घटी $p पल $v विपल (${Math.round(equivalentMuhurtas * 10.0) / 10.0} मुहूर्त)"
    )
}
