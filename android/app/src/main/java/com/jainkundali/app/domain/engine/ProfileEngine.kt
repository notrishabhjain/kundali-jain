package com.jainkundali.app.domain.engine

import com.jainkundali.app.domain.models.*
import com.jainkundali.app.domain.data.*
import java.util.Calendar
import kotlin.math.roundToInt

object ProfileEngine {

    private val KARMA_HINDI: Map<String, String> = mapOf(
        "Gyanavaraniya" to "ज्ञानावरणीय",
        "Darshanavaraniya" to "दर्शनावरणीय",
        "Vedaniya" to "वेदनीय",
        "Mohaniya" to "मोहनीय",
        "Charitra Mohaniya" to "चारित्र मोहनीय",
        "Ayushya" to "आयुष्य",
        "Naam" to "नाम",
        "Gotra" to "गोत्र",
        "Antaraya" to "अंतराय",
        "Sarva karma kshay" to "सर्व कर्म क्षय"
    )

    private val NATURE_HINDI: Map<String, String> = mapOf(
        "param_shubha" to "परम शुभ",
        "shubha" to "शुभ",
        "mishra" to "मिश्र",
        "ashubha" to "अशुभ"
    )

    fun getTirthankarAffinity(nakshatra: Nakshatra): Pair<String, String> {
        if (nakshatra.tirthankarasBorn.isNotEmpty()) {
            val first = nakshatra.tirthankarasBorn[0]
            val hi = first.replace(Regex("\\([^)]*\\)"), "").trim()
            val en = TIRTHANKARAS.find { it.hindiName == hi }?.name ?: hi
            return Pair(en, hi)
        }
        val defaults: Map<String, Pair<String, String>> = mapOf(
            "Gyanavaraniya" to Pair("Kunthunatha", "कुन्थुनाथ"),
            "Darshanavaraniya" to Pair("Naminatha", "नमिनाथ"),
            "Mohaniya" to Pair("Parshvanatha", "पार्श्वनाथ"),
            "Charitra Mohaniya" to Pair("Dharmanatha", "धर्मनाथ"),
            "Vedaniya" to Pair("Padmaprabhu", "पद्मप्रभु"),
            "Antaraya" to Pair("Sambhavanatha", "सम्भवनाथ"),
            "Naam" to Pair("Abhinandananatha", "अभिनन्दननाथ"),
            "Gotra" to Pair("Mallinatha", "मल्लिनाथ"),
            "Ayushya" to Pair("Aranatha", "अरनाथ")
        )
        return defaults[nakshatra.karmaType.key] ?: Pair("Mahavira", "महावीर स्वामी")
    }

    /**
     * Raised when the birth date/time cannot be parsed into a valid ephemeris epoch.
     * Source: PARITY-REPORT-2026 §"Deprecation of Fallback Charts" — the name-hash
     * fallback chart is deprecated; parsing failures must be fatal and explicit.
     */
    class InvalidEphemerisEpochException(message: String) : Exception(message)

    fun generateUserProfile(data: BirthFormData): UserProfile {
        // Source: PARITY-REPORT-2026 — no fabricated chart on parse failure.
        val siderealDeg: Double = try {
            val jde = AstronomyUtils.toJulianDay(data.dob, data.time.ifEmpty { "12:00" })
            val deg = AstronomyUtils.getSiderealLongitude(jde)
            require(deg.isFinite()) { "non-finite longitude" }
            deg
        } catch (e: Exception) {
            throw InvalidEphemerisEpochException(
                "जन्म तिथि या समय अमान्य है। कृपया जन्म-विवरण (YYYY-MM-DD और HH:MM) पुनः जाँच कर भरें — बिना सही जन्म-क्षण के प्रामाणिक कुंडली की गणना संभव नहीं है।"
            )
        }

        return try {
            val nakshatra = getNakshatraByDegree(siderealDeg)
            val pada = getNakshatraPada(siderealDeg)
            val rashi = AstronomyUtils.getRashi(siderealDeg)

            // Birth Moon-Sun elongation — feeds the LAYER 2 Tithi Pravāh phase coefficient
            // (PARITY-REPORT-2026) and the birth tithi. −1.0 = unknown (neutral coefficient).
            val birthElongation: Double = try {
                val jde = AstronomyUtils.toJulianDay(data.dob, data.time.ifEmpty { "12:00" })
                AstronomyUtils.normDeg(
                    AstronomyUtils.getMoonTropicalLongitude(jde) - AstronomyUtils.getSunLongitude(jde)
                )
            } catch (e: Exception) {
                -1.0
            }

            val dasha = DashaEngine.calculateDasha(siderealDeg, data.dob.ifEmpty { "2000-01-01" })
            val tirthankar = getTirthankarAffinity(nakshatra)

            // Birth tithi (1..30) — drives the daily karma-peak / nirjarā status layer.
            val birthTithi: Int = if (birthElongation >= 0.0) (birthElongation / 12.0).toInt() + 1 else 0

            val karmaType = nakshatra.karmaType.key
            val dominantKarmaHindi = KARMA_HINDI[karmaType] ?: karmaType

            // Ishtakaal: elapsed time from the APPARENT astronomical sunrise to birth.
            // Source: PARITY-REPORT-2026 (Meeus Ch. 15 sunrise + Precise Ishtakaal Conversion).
            val sunriseTime = SunriseEngine.apparentSunriseHHMM(data.lat, data.lng, data.dob)
            val ishtakaal = calculateIshtakaal(data.time.ifEmpty { "12:00" }, sunriseTime)

            // Jain sidereal zodiac projection — unequal muhurta spans.
            // Source: Research Report §4 + SP-1.
            val jainZodiac = calculateJainZodiacProjection(siderealDeg)

            UserProfile(
                name = data.fullName,
                gender = data.gender,
                birthNakshatra = nakshatra.name,
                birthNakshatraHindi = nakshatra.hindiName,
                nakshatraPada = pada,
                birthRashi = rashi,
                moonLongitude = (siderealDeg * 100).roundToInt() / 100.0,
                tirthankarAffinity = tirthankar.second,
                tirthankarAffinityHindi = tirthankar.second,
                nakshatraKarmaType = karmaType,
                nakshatraNature = nakshatra.nature.key,
                nakshatraNatureHindi = NATURE_HINDI[nakshatra.nature.key] ?: nakshatra.nature.key,
                currentDasha = dasha,
                dominantKarma = dominantKarmaHindi,
                dominantKarmaEn = karmaType,
                formData = data,
                birthTithiNum = birthTithi,
                ishtakaal = ishtakaal,
                jainZodiacProjection = jainZodiac
            )
        } catch (e: Exception) {
            // Safe fallback profile
            val fallbackNakshatra = NAKSHATRAS[0]
            val fallbackDasha = DashaEngine.calculateDasha(0.0, data.dob.ifEmpty { "2000-01-01" })
            UserProfile(
                name = data.fullName.ifEmpty { "\u0905\u091C\u094D\u091E\u093E\u0924" },
                gender = data.gender.ifEmpty { "\u092A\u0941\u0930\u0941\u0937" },
                birthNakshatra = fallbackNakshatra.name,
                birthNakshatraHindi = fallbackNakshatra.hindiName,
                nakshatraPada = 1,
                birthRashi = "\u092E\u0947\u0937 (Aries)",
                moonLongitude = 0.0,
                tirthankarAffinity = "\u092E\u0939\u093E\u0935\u0940\u0930 \u0938\u094D\u0935\u093E\u092E\u0940",
                tirthankarAffinityHindi = "\u092E\u0939\u093E\u0935\u0940\u0930 \u0938\u094D\u0935\u093E\u092E\u0940",
                nakshatraKarmaType = fallbackNakshatra.karmaType.key,
                nakshatraNature = fallbackNakshatra.nature.key,
                nakshatraNatureHindi = "\u0936\u0941\u092D",
                currentDasha = fallbackDasha,
                dominantKarma = "\u091C\u094D\u091E\u093E\u0928\u093E\u0935\u0930\u0923\u0940\u092F",
                dominantKarmaEn = "Gyanavaraniya",
                formData = data
            )
        }
    }

    fun getTodayContext(): DayContext {
        val now = Calendar.getInstance()
        val varas = listOf("रविवार", "सोमवार", "मंगलवार", "बुधवार", "गुरुवार", "शुक्रवार", "शनिवार")
        val vara = varas[now.get(Calendar.DAY_OF_WEEK) - 1]

        val dateStr = "${now.get(Calendar.YEAR)}-${(now.get(Calendar.MONTH) + 1).toString().padStart(2, '0')}-${now.get(Calendar.DAY_OF_MONTH).toString().padStart(2, '0')}"
        val timeStr = "${now.get(Calendar.HOUR_OF_DAY).toString().padStart(2, '0')}:${now.get(Calendar.MINUTE).toString().padStart(2, '0')}"
        val jde = AstronomyUtils.toJulianDay(dateStr, timeStr)
        val todaySidereal = AstronomyUtils.getSiderealLongitude(jde)
        val todayNakshatra = getNakshatraByDegree(todaySidereal)

        val sunLong = AstronomyUtils.getSunLongitude(jde)
        val moonLong = AstronomyUtils.getMoonTropicalLongitude(jde)
        val elongation = AstronomyUtils.normDeg(moonLong - sunLong)
        val tithiNum = (elongation / 12.0).toInt() + 1
        val paksha = if (elongation < 180) "शुक्ल" else "कृष्ण"
        val tithiNames = listOf("", "प्रतिपदा", "द्वितीया", "तृतीया", "चतुर्थी", "पंचमी", "षष्ठी", "सप्तमी", "अष्टमी", "नवमी", "दशमी", "एकादशी", "द्वादशी", "त्रयोदशी", "चतुर्दशी", "पूर्णिमा/अमावस्या")
        val tithiIndex = if (tithiNum > 15) tithiNum - 15 else tithiNum
        val tithi = "$paksha ${tithiNames.getOrElse(tithiIndex) { "एकादशी" }}"

        return DayContext(
            tithi = tithi,
            vara = vara,
            nakshatra = todayNakshatra.hindiName,
            paksha = paksha,
            tithiNum = tithiNum.coerceIn(1, 30)
        )
    }
}
