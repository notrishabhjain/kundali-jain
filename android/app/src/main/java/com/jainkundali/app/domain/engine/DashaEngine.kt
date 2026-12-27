package com.jainkundali.app.domain.engine

import com.jainkundali.app.domain.models.DashaInfo
import com.jainkundali.app.domain.models.AntardashaInfo
import com.jainkundali.app.domain.models.PratyantardashInfo
import com.jainkundali.app.domain.data.DASHA_CYCLE_YEARS
import com.jainkundali.app.domain.data.KARMA_UDAYA
import com.jainkundali.app.domain.data.getNakshatraByDegree
import kotlin.math.*

/**
 * Jain karma dasha: an order of contemplation over the eight karmas, in three levels.
 * Same arithmetic as src/lib/dashaEngine.ts; the tables come from SourcedDoctrine.kt.
 *
 * On text: the order (GKK §20), lengths in proportion to greatest sthiti (GKK §127), āyu
 * smallest (GKK §192), and a cycle of 120 years, the greatest lifespan as the fifth ara
 * opens (TLP-1 ch. 4).
 * This app's own arrangement: dividing a life among the karmas, half a year per
 * koḍākoḍī sāgara, and nakshatra-index mod 8 choosing the start. [REQUIRES_RESEARCH]
 * All eight karmas are in udaya together; a period names what to work on.
 */
object DashaEngine {

    // ── LAYER 3: Pancham Kāla position modifier ─────────────────────────────────────────────
    // Source: MP-§D2 L3 — about 2,550 of the 21,000 years of the fifth ara have passed.
    const val PANCHAM_KAAL_TOTAL_YEARS = 21000
    const val PANCHAM_KAAL_ELAPSED_YEARS = 2550
    const val PANCHAM_KAAL_MAX_GUNASTHANA = 4

    /** Fraction of the 5th Ara already elapsed (≈ 0.121). Source: MP-§D2 L3. */
    fun panchamKaalPosition(): Double =
        PANCHAM_KAAL_ELAPSED_YEARS.toDouble() / PANCHAM_KAAL_TOTAL_YEARS

    // ── LAYER 2: Tithi Pravāh (monthly tithi cycle vs. birth tithi) ─────────────────────────
    // Source: MP-§D2 L2 — karma PEAK days are the birth tithi and the 5th and 10th tithi from
    // it; karma NIRJARĀ days are the 6th, 11th and 16th tithi from it (offsets within the
    // 30-tithi lunar month).

    enum class TithiPravahStatus { KARMA_PEAK, NIRJARA, SAMANYA }

    data class TithiPravah(
        val status: TithiPravahStatus,
        // 0..29 — how many tithis today is ahead of the birth tithi in the lunar month.
        val offsetFromBirthTithi: Int,
        val detail: String
    )

    /**
     * Layer-2 status for today. [birthTithi] and [todayTithi] are 1..30 lunar-month tithi
     * numbers; returns SAMANYA when either is unknown (0). Source: MP-§D2 L2.
     */
    fun tithiPravah(birthTithi: Int, todayTithi: Int): TithiPravah {
        if (birthTithi !in 1..30 || todayTithi !in 1..30) {
            return TithiPravah(TithiPravahStatus.SAMANYA, -1, "तिथि-प्रवाह की गणना उपलब्ध नहीं है।")
        }
        val offset = ((todayTithi - birthTithi) % 30 + 30) % 30
        return when (offset) {
            // Source: MP-§D2 L2 — birth tithi, 5th and 10th from it = karma peak days.
            0, 5, 10 -> TithiPravah(
                TithiPravahStatus.KARMA_PEAK, offset,
                "आज की तिथि आपकी जन्म-तिथि से $offset स्थान पर है — आपके मासिक क्रम में संयम-स्मरण का दिन (यह क्रम इस ऐप का संकलन है)। आज कषाय पर विशेष सजगता रखें।"
            )
            // Source: MP-§D2 L2 — 6th, 11th and 16th from birth tithi = karma nirjarā days.
            6, 11, 16 -> TithiPravah(
                TithiPravahStatus.NIRJARA, offset,
                "आज की तिथि आपकी जन्म-तिथि से $offset स्थान पर है — आपके मासिक क्रम में तप-स्मरण का दिन (यह क्रम इस ऐप का संकलन है)। आज यथाशक्ति एकाशन या स्वाध्याय करें।"
            )
            else -> TithiPravah(
                TithiPravahStatus.SAMANYA, offset,
                "आज की तिथि आपकी जन्म-तिथि से $offset स्थान पर है — सामान्य प्रवाह। नित्य-नियम निरंतर रखें।"
            )
        }
    }

    val JAIN_DASHA_ORDER: List<String> = KARMA_UDAYA.map { it.key }

    val JAIN_DASHA_YEARS: Map<String, Double> = KARMA_UDAYA.associate { it.key to it.dashaYears }

    val JAIN_DASHA_HINDI: Map<String, String> = mapOf(
        "Gyanavaraniya" to "ज्ञानावरणीय",
        "Darshanavaraniya" to "दर्शनावरणीय",
        "Vedaniya" to "वेदनीय",
        "Mohaniya" to "मोहनीय",
        "Ayushya" to "आयुष्य",
        "Naam" to "नाम",
        "Gotra" to "गोत्र",
        "Antaraya" to "अंतराय"
    )

    private const val DAYS_PER_YEAR = 365.2425

    /** One period. Days since 1970-01-01; [end] is exclusive and equals the next start. */
    data class DashaSpan(val lord: String, val start: Double, val end: Double)

    private fun dayToDateString(day: Double): String =
        java.time.LocalDate.ofEpochDay(floor(day).toLong()).toString()

    private fun roundTo(n: Double, places: Int): Double {
        val f = 10.0.pow(places)
        return Math.round(n * f) / f
    }

    /** The eight periods inside [start, end), beginning with [firstIndex]. */
    fun subdivide(firstIndex: Int, start: Double, end: Double): List<DashaSpan> {
        var used = 0.0
        return (0 until 8).map { i ->
            val lord = JAIN_DASHA_ORDER[(firstIndex + i) % 8]
            val from = start + (end - start) * used / DASHA_CYCLE_YEARS
            used += JAIN_DASHA_YEARS.getValue(lord)
            val to = if (i == 7) end else start + (end - start) * used / DASHA_CYCLE_YEARS
            DashaSpan(lord, from, to)
        }
    }

    /** The 120-year cycle a birth falls in. It opens before birth, by the part of the
     *  birth nakshatra the Moon had already crossed. */
    fun cycle(siderealDeg: Double, birth: java.time.LocalDate): List<DashaSpan> {
        val index = getNakshatraByDegree(siderealDeg).index
        val span = 360.0 / 27.0
        val inside = ((siderealDeg % 360.0) + 360.0) % 360.0 - index * span
        val elapsed = (inside / span).coerceIn(0.0, 1.0)
        val first = index % 8
        val start = birth.toEpochDay() - elapsed * JAIN_DASHA_YEARS.getValue(JAIN_DASHA_ORDER[first]) * DAYS_PER_YEAR
        return subdivide(first, start, start + DASHA_CYCLE_YEARS * DAYS_PER_YEAR)
    }

    fun calculateDasha(
        siderealDeg: Double,
        dobStr: String,
        on: java.time.LocalDate = java.time.LocalDate.now()
    ): DashaInfo {
        val birth = try {
            val (y, m, d) = dobStr.split("-").map { it.toInt() }
            java.time.LocalDate.of(y, m, d)
        } catch (e: Exception) {
            java.time.LocalDate.of(2000, 1, 1)
        }
        // A birth date still to come is read as of the birth itself.
        val today = maxOf(on.toEpochDay(), birth.toEpochDay()).toDouble()

        var spans = cycle(siderealDeg, birth)
        // Past 120 years the same order simply repeats.
        while (today >= spans[7].end) {
            spans = subdivide(
                JAIN_DASHA_ORDER.indexOf(spans[0].lord),
                spans[7].end, spans[7].end + DASHA_CYCLE_YEARS * DAYS_PER_YEAR
            )
        }
        fun at(list: List<DashaSpan>) = list.firstOrNull { today < it.end } ?: list.last()
        fun within(s: DashaSpan) = at(subdivide(JAIN_DASHA_ORDER.indexOf(s.lord), s.start, s.end))
        fun hindi(lord: String) = JAIN_DASHA_HINDI[lord] ?: lord
        fun years(days: Double) = maxOf(0.0, days) / DAYS_PER_YEAR

        val maha = at(spans)
        val antar = within(maha)
        val prat = within(antar)

        return DashaInfo(
            lord = maha.lord,
            lordHindi = hindi(maha.lord),
            yearsTotal = roundTo(years(maha.end - maha.start), 1),
            startDate = dayToDateString(maha.start),
            endDate = dayToDateString(maha.end),
            yearsRemaining = roundTo(years(maha.end - today), 1),
            antardasha = antar.lord,
            antardashaHindi = hindi(antar.lord),
            antardashaInfo = AntardashaInfo(
                lord = antar.lord,
                lordHindi = hindi(antar.lord),
                yearsTotal = roundTo(years(antar.end - antar.start), 2),
                startDate = dayToDateString(antar.start),
                endDate = dayToDateString(antar.end),
                yearsRemaining = roundTo(years(antar.end - today), 1)
            ),
            pratyantardasha = PratyantardashInfo(
                lord = prat.lord,
                lordHindi = hindi(prat.lord),
                startDate = dayToDateString(prat.start),
                endDate = dayToDateString(prat.end),
                daysRemaining = Math.round(maxOf(0.0, prat.end - today)).toInt()
            )
        )
    }
}
