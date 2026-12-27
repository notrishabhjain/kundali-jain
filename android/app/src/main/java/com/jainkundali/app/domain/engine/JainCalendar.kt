package com.jainkundali.app.domain.engine

import com.jainkundali.app.domain.data.JAIN_ANNUAL_FESTIVALS
import com.jainkundali.app.domain.data.KALYANAKS
import kotlin.math.*

/**
 * Which civil day a tithi is observed on, and the Digambar parvas that follow.
 * Port of src/lib/jainCalendar.ts and src/lib/lunarMonth.ts; JainCalendarTest
 * compares the two day by day.
 *
 * Rule: a tithi counts for a day only if it still runs six ghati (2 h 24 min)
 * after sunrise; one that never does is kept on the day it begins; one that does
 * so twice is kept on the first day.
 * Source: SNG-2026, EOJ-2024 (references/golden/digambar-calendars.json)
 */
object JainCalendar {
    private const val SIX_GHATI_DAYS = 6.0 / 60.0
    private const val SYNODIC_MONTH = 29.530588853
    private const val ELONGATION_PER_DAY = 12.190749
    private const val REF_LAT = 28.6139 // Delhi, as on the web
    private const val REF_LNG = 77.209

    val MASAS = listOf("चैत्र", "वैशाख", "ज्येष्ठ", "आषाढ़", "श्रावण", "भाद्रपद",
        "आश्विन", "कार्तिक", "मार्गशीर्ष", "पौष", "माघ", "फाल्गुन")
    private val TITHI_NAMES = listOf("प्रतिपदा", "द्वितीया", "तृतीया", "चतुर्थी", "पंचमी", "षष्ठी", "सप्तमी",
        "अष्टमी", "नवमी", "दशमी", "एकादशी", "द्वादशी", "त्रयोदशी", "चतुर्दशी")

    fun tithiName(index: Int): String = when (index) {
        14 -> "पूर्णिमा"
        29 -> "अमावस्या"
        else -> TITHI_NAMES[index % 15]
    }

    data class LunarMonth(val name: String, val isAdhika: Boolean)

    data class ObservedTithi(
        val index: Int,
        val masa: String,
        val isAdhika: Boolean,
        val kshaya: Boolean,
        val repeat: Boolean
    ) {
        val paksha: String get() = if (index < 15) "शुक्ल" else "कृष्ण"
        val num: Int get() = if (index < 15) index + 1 else index - 14
    }

    data class Observance(
        val startDay: Int,
        val endDay: Int,
        val kind: String,
        val name: String,
        val key: String?
    )

    // ── Days as integers, so no time zone or locale can shift a date ─────────
    /** Days since 1970-01-01 of a proleptic Gregorian date. */
    fun epochDay(y: Int, m: Int, d: Int): Int {
        val yy = if (m <= 2) y - 1 else y
        val era = Math.floorDiv(yy, 400)
        val yoe = yy - era * 400
        val doy = (153 * (m + (if (m > 2) -3 else 9)) + 2) / 5 + d - 1
        val doe = yoe * 365 + yoe / 4 - yoe / 100 + doy
        return era * 146097 + doe - 719468
    }

    /** JDE of 00:00 IST on the given epoch day. */
    private fun istMidnight(day: Int): Double = day + 2440587.5 - 5.5 / 24.0

    // ── Sunrise. Port of src/lib/sunriseEngine.ts (Meeus ch. 15) ─────────────
    /** Apparent sunrise in hours, IST. */
    fun sunriseHours(day: Int, lat: Double = REF_LAT, lng: Double = REF_LNG): Double {
        val rad = AstronomyUtils::toRad
        val lw = -lng
        val jd = day + 2440587.5
        val n = Math.round(jd - 2451545.0009 - lw / 360.0).toDouble()
        val jStar = 2451545.0009 + lw / 360.0 + n
        val m = AstronomyUtils.normDeg(357.5291 + 0.98560028 * (jStar - 2451545.0))
        val c = 1.9148 * sin(rad(m)) + 0.0200 * sin(rad(2 * m)) + 0.0003 * sin(rad(3 * m))
        val lambda = AstronomyUtils.normDeg(m + c + 180.0 + 102.9372)
        val transit = jStar + 0.0053 * sin(rad(m)) - 0.0069 * sin(rad(2 * lambda))
        val eps = 23.4393 - 0.00000036 * (transit - 2451545.0)
        val delta = asin(sin(rad(lambda)) * sin(rad(eps)))
        val cosH = (sin(rad(-0.8333)) - sin(rad(lat)) * sin(delta)) / (cos(rad(lat)) * cos(delta))
        if (cosH > 1 || cosH < -1) return 6.0
        val rise = transit - acos(cosH) * 180.0 / PI / 360.0
        return (((rise + 0.5) % 1.0) * 24 + 5.5 + 24) % 24
    }

    // ── Lunar month. Port of src/lib/lunarMonth.ts (GAP_CLOSING_RESEARCH GS.4) ─
    private fun angleDiff(a: Double, b: Double): Double {
        var d = (a - b) % 360.0
        if (d > 180) d -= 360.0
        if (d <= -180) d += 360.0
        return d
    }

    private fun conjunctionResidual(t: Double) = angleDiff(AstronomyUtils.getElongation(t), 0.0)

    private fun refineConjunction(guess: Double): Double {
        var lo = guess - 2
        var hi = guess + 2
        var guard = 0
        while (conjunctionResidual(lo) > 0 && guard++ < 12) lo -= 0.5
        guard = 0
        while (conjunctionResidual(hi) < 0 && guard++ < 12) hi += 0.5
        if (!(conjunctionResidual(lo) < 0 && conjunctionResidual(hi) > 0)) return guess
        while (hi - lo > 1e-6) {
            val mid = (lo + hi) / 2
            if (conjunctionResidual(mid) < 0) lo = mid else hi = mid
        }
        return (lo + hi) / 2
    }

    private fun lastNewMoonBefore(jde: Double): Double {
        val t = refineConjunction(jde - AstronomyUtils.getElongation(jde) / 360.0 * SYNODIC_MONTH)
        return if (t > jde) refineConjunction(t - SYNODIC_MONTH) else t
    }

    private fun nextNewMoonAfter(jde: Double): Double {
        var t = refineConjunction(jde + (360 - AstronomyUtils.getElongation(jde)) / 360.0 * SYNODIC_MONTH)
        var guard = 0
        while (t <= jde + 1.0 / 24 && guard++ < 3) t = refineConjunction(t + SYNODIC_MONTH)
        return t
    }

    /** Sign the Sun enters in (t0, t1], or null when it enters none. */
    private fun ingress(t0: Double, t1: Double): Int? {
        fun sign(t: Double) =
            floor(AstronomyUtils.normDeg(AstronomyUtils.getSunLongitude(t) - AstronomyUtils.getLahiriAyanamsa(t)) / 30.0).toInt()
        val a = sign(t0)
        return if (a == sign(t1)) null else (a + 1) % 12
    }

    /**
     * Purnimanta month at [jde]. A lunation is named for the sign the Sun enters
     * during it; one with no ingress is adhika.
     */
    fun lunarMonth(jde: Double): LunarMonth {
        val start = lastNewMoonBefore(jde)
        val end = nextNewMoonAfter(start)
        val sign = ingress(start, end)
            ?: return LunarMonth("अधिक ${MASAS[ingress(end, nextNewMoonAfter(end)) ?: 0]}", true)
        val index = if (AstronomyUtils.getElongation(jde) >= 180) (sign + 1) % 12 else sign
        return LunarMonth(MASAS[index], false)
    }

    // ── Observed tithis ──────────────────────────────────────────────────────
    private fun sixGhatiJde(day: Int) = istMidnight(day) + sunriseHours(day) / 24.0 + SIX_GHATI_DAYS

    private fun indexOn(day: Int) = floor(AstronomyUtils.getElongation(sixGhatiJde(day)) / 12.0).toInt()

    /** The tithi observed on a civil day; two when one of them is lost. */
    fun observedTithis(day: Int): List<ObservedTithi> {
        val jde = sixGhatiJde(day)
        val elongation = AstronomyUtils.getElongation(jde)
        val today = floor(elongation / 12.0).toInt()
        val prev = indexOn(day - 1)
        val next = indexOn(day + 1)

        fun make(index: Int, kshaya: Boolean): ObservedTithi {
            var delta = index * 12 + 6 - elongation
            if (delta > 180) delta -= 360
            if (delta < -180) delta += 360
            val m = lunarMonth(jde + delta / ELONGATION_PER_DAY)
            return ObservedTithi(index, m.name, m.isAdhika, kshaya, !kshaya && prev == index)
        }

        val out = mutableListOf(make(today, false))
        if ((next - today + 30) % 30 == 2) out.add(make((today + 1) % 30, true))
        return out
    }

    /** Every parva and kalyanak touching [from, from + days). */
    fun observances(from: Int, days: Int): List<Observance> {
        val pad = 34 // Solahkaran, the longest parva, runs about 32 days
        val list = (from - pad until from + days + pad).map { it to observedTithis(it) }
        val out = mutableListOf<Observance>()
        list.forEachIndexed { i, (day, tithis) ->
            for (t in tithis) {
                if (t.repeat || t.isAdhika) continue
                val covered = mutableSetOf<Int>()
                for (f in JAIN_ANNUAL_FESTIVALS) {
                    val paksha = if (f.tithiShuklaKrishna == "shukla") "शुक्ल" else "कृष्ण"
                    if (paksha != t.paksha || f.tithiNum != t.num || t.masa !in f.months) continue
                    f.kalyanakOf?.let { covered.add(it) }
                    var end = day
                    if (f.endTithi != null || f.endsNextPratipada) {
                        val endIndex = f.endTithi?.minus(1) ?: 15
                        end = list.drop(i + 1).firstOrNull { (_, ts) ->
                            ts.any { it.index == endIndex && !it.repeat && !it.isAdhika }
                        }?.first ?: continue
                    }
                    val start = f.fullDays?.let { minOf(day, end - it + 1) } ?: day
                    out.add(Observance(start, end, "festival", f.name, f.key))
                }
                for (k in KALYANAKS) {
                    if (k.masa == t.masa && k.paksha == t.paksha && k.tithiNum == t.num && k.tirthankaraId !in covered) {
                        out.add(Observance(day, day, "kalyanak", k.nameHindi, null))
                    }
                }
            }
        }
        return out.filter { it.endDay >= from && it.startDay < from + days }.sortedBy { it.startDay }
    }

    /** Festival line for one day: the shortest parva first, then kalyanaks. */
    fun festivalLine(day: Int): String? {
        val all = observances(day, 1)
        val names = all.filter { it.kind == "festival" }.sortedBy { it.endDay - it.startDay } +
            all.filter { it.kind == "kalyanak" }
        return names.joinToString(" • ") { it.name }.ifEmpty { null }
    }
}
