package com.jainkundali.app.domain.engine

import kotlin.math.*

object AstronomyUtils {

    fun toRad(deg: Double): Double = deg * PI / 180.0

    fun normDeg(d: Double): Double = ((d % 360.0) + 360.0) % 360.0

    fun toJulianDay(dateStr: String, timeStr: String): Double {
        return try {
            val dateParts = dateStr.split("-").map { it.toInt() }
            val timeParts = timeStr.split(":").map { it.toInt() }
            val year0 = dateParts[0]
            val month0 = dateParts[1]
            val day = dateParts[2]
            val hh = timeParts[0]
            val mm = if (timeParts.size > 1) timeParts[1] else 0

            // IST = UTC+5:30. A birth before 05:30 IST falls on the PREVIOUS UTC
            // day, so the offset must be carried into the day number rather than
            // wrapped away.
            //
            // The previous form was:
            //     val utcHour = ((hh + mm / 60.0 - 5.5) + 24.0) % 24.0
            //     ... + day + utcHour / 24.0 + ...
            // The `% 24.0` wrapped a negative offset up to ~19.9 while `day` was
            // left untouched, so every birth between 00:00 and 05:29 IST was
            // computed a FULL DAY LATE — moving the Moon about 11.85 degrees and
            // usually landing it in the wrong nakshatra entirely. That is roughly
            // 23% of all births (5.5 of 24 hours).
            //
            // Confirmed against a real chart: 1993-09-05 01:25 IST returned Moon
            // 11.05 deg (Ashvini) under the old form; the correct value is
            // 359.20 deg (Revati). The web engine carried the identical defect and
            // was corrected when src/lib/astronomy.ts was written.
            val utcOffsetHours = hh + mm / 60.0 - 5.5
            val dayWithFraction = day + utcOffsetHours / 24.0

            var Y = year0
            var M = month0
            if (M <= 2) { Y -= 1; M += 12 }
            val A = Y / 100
            val B = 2 - A + A / 4
            floor(365.25 * (Y + 4716)) + floor(30.6001 * (M + 1)) + dayWithFraction + B - 1524.5
        } catch (e: Exception) {
            // Return JDE for J2000.0 epoch as safe fallback
            2451545.0
        }
    }

    // Lunar terms D, M, M', F and coefficient in 1e-6 degree. Meeus ch. 47,
    // Table 47.A. Same table as src/lib/astronomy.ts: with the 16 terms this file
    // used before, web and Android could put one birth in two nakshatras, or one
    // parva on two days.
    private val LUNAR_TERMS = arrayOf(
        intArrayOf(0, 0, 1, 0, 6288774), intArrayOf(2, 0, -1, 0, 1274027), intArrayOf(2, 0, 0, 0, 658314),
        intArrayOf(0, 0, 2, 0, 213618), intArrayOf(0, 1, 0, 0, -185116), intArrayOf(0, 0, 0, 2, -114332),
        intArrayOf(2, 0, -2, 0, 58793), intArrayOf(2, -1, -1, 0, 57066), intArrayOf(2, 0, 1, 0, 53322),
        intArrayOf(2, -1, 0, 0, 45758), intArrayOf(0, 1, -1, 0, -40923), intArrayOf(1, 0, 0, 0, -34720),
        intArrayOf(0, 1, 1, 0, -30383), intArrayOf(2, 0, 0, -2, 15327), intArrayOf(0, 0, 1, 2, -12528),
        intArrayOf(0, 0, 1, -2, 10980), intArrayOf(4, 0, -1, 0, 10675), intArrayOf(0, 0, 3, 0, 10034),
        intArrayOf(4, 0, -2, 0, 8548), intArrayOf(2, 1, -1, 0, -7888), intArrayOf(2, 1, 0, 0, -6766),
        intArrayOf(1, 0, -1, 0, -5163), intArrayOf(1, 1, 0, 0, 4987), intArrayOf(2, -1, 1, 0, 4036),
        intArrayOf(2, 0, 2, 0, 3994), intArrayOf(4, 0, 0, 0, 3861), intArrayOf(2, 0, -3, 0, 3665),
        intArrayOf(0, 1, -2, 0, -2689), intArrayOf(2, 0, -1, 2, -2602), intArrayOf(2, -1, -2, 0, 2390),
        intArrayOf(1, 0, 1, 0, -2348), intArrayOf(2, -2, 0, 0, 2236), intArrayOf(0, 1, 2, 0, -2120),
        intArrayOf(0, 2, 0, 0, -2069), intArrayOf(2, -2, -1, 0, 2048), intArrayOf(2, 0, 1, -2, -1773),
        intArrayOf(2, 0, 0, 2, -1595), intArrayOf(4, -1, -1, 0, 1215), intArrayOf(0, 0, 2, 2, -1110),
        intArrayOf(3, 0, -1, 0, -892), intArrayOf(2, 1, 1, 0, -810), intArrayOf(4, -1, -2, 0, 759),
        intArrayOf(0, 2, -1, 0, -713), intArrayOf(2, 2, -1, 0, -700), intArrayOf(2, 1, -2, 0, 691),
        intArrayOf(2, -1, 0, -2, 596), intArrayOf(4, 0, 1, 0, 549), intArrayOf(0, 0, 4, 0, 537),
        intArrayOf(4, -1, 0, 0, 520), intArrayOf(1, 0, -2, 0, -487), intArrayOf(2, 1, 0, -2, -399),
        intArrayOf(0, 0, 2, -2, -381), intArrayOf(1, 1, 1, 0, 351), intArrayOf(3, 0, -2, 0, -340),
        intArrayOf(4, 0, -3, 0, 330), intArrayOf(2, -1, 2, 0, 327), intArrayOf(0, 2, 1, 0, -323),
        intArrayOf(1, 1, -1, 0, 299), intArrayOf(2, 0, 3, 0, 294), intArrayOf(2, 0, -1, -2, 0)
    )

    private fun nutationInLongitude(jde: Double): Double {
        val T = (jde - 2451545.0) / 36525.0
        val omega = 125.04452 - 1934.136261 * T
        val ls = 280.4665 + 36000.7698 * T
        val lm = 218.3165 + 481267.8813 * T
        return (-17.2 * sin(toRad(omega)) - 1.32 * sin(toRad(2 * ls)) -
            0.23 * sin(toRad(2 * lm)) + 0.21 * sin(toRad(2 * omega))) / 3600.0
    }

    /** Apparent geocentric lunar longitude. Meeus ch. 47. */
    fun getMoonTropicalLongitude(jde: Double): Double {
        val T = (jde - 2451545.0) / 36525.0
        val t2 = T * T
        val t3 = t2 * T
        val t4 = t3 * T
        val lp = 218.3164477 + 481267.88123421 * T - 0.0015786 * t2 + t3 / 538841 - t4 / 65194000
        val d = 297.8501921 + 445267.1114034 * T - 0.0018819 * t2 + t3 / 545868 - t4 / 113065000
        val m = 357.5291092 + 35999.0502909 * T - 0.0001536 * t2 + t3 / 24490000
        val mp = 134.9633964 + 477198.8675055 * T + 0.0087414 * t2 + t3 / 69699 - t4 / 14712000
        val f = 93.272095 + 483202.0175233 * T - 0.0036539 * t2 - t3 / 3526000 + t4 / 863310000
        val e = 1 - 0.002516 * T - 0.0000074 * t2

        var sigma = 0.0
        for (t in LUNAR_TERMS) {
            var term = t[4] * sin(toRad(t[0] * d + t[1] * m + t[2] * mp + t[3] * f))
            when (abs(t[1])) {
                1 -> term *= e
                2 -> term *= e * e
            }
            sigma += term
        }
        sigma += 3958 * sin(toRad(119.75 + 131.849 * T))
        sigma += 1962 * sin(toRad(lp - f))
        sigma += 318 * sin(toRad(53.09 + 479264.29 * T))
        return normDeg(lp + sigma / 1000000.0 + nutationInLongitude(jde))
    }

    /** Lahiri. Same polynomial as the web engine. */
    fun getLahiriAyanamsa(jde: Double): Double {
        val T = (jde - 2451545.0) / 36525.0
        return (23 * 3600 + 51 * 60 + 25.532 + 5029.0966 * T + 1.11161 * T * T - 0.000113 * T * T * T) / 3600.0
    }

    fun getElongation(jde: Double): Double =
        normDeg(getMoonTropicalLongitude(jde) - getSunLongitude(jde))

    fun getSiderealLongitude(jde: Double): Double {
        val tropical = getMoonTropicalLongitude(jde)
        val ayanamsa = getLahiriAyanamsa(jde)
        return normDeg(tropical - ayanamsa)
    }

    fun getSunLongitude(jde: Double): Double {
        val T = (jde - 2451545.0) / 36525.0
        val L0 = 280.46646 + 36000.76983 * T + 0.0003032 * T * T
        val M = normDeg(357.52911 + 35999.05029 * T - 0.0001537 * T * T)
        val C = (1.914602 - 0.004817 * T - 0.000014 * T * T) * sin(toRad(M)) +
                (0.019993 - 0.000101 * T) * sin(toRad(2 * M)) +
                0.000289 * sin(toRad(3 * M))
        // Apparent = true - aberration - nutation. Meeus (25.10).
        val omega = 125.04 - 1934.136 * T
        return normDeg(L0 + C - 0.00569 - 0.00478 * sin(toRad(omega)))
    }

    private val RASHI_NAMES = listOf(
        "मेष (Aries)", "वृष (Taurus)", "मिथुन (Gemini)", "कर्क (Cancer)",
        "सिंह (Leo)", "कन्या (Virgo)", "तुला (Libra)", "वृश्चिक (Scorpio)",
        "धनु (Sagittarius)", "मकर (Capricorn)", "कुंभ (Aquarius)", "मीन (Pisces)"
    )

    fun getRashi(siderealDeg: Double): String {
        return RASHI_NAMES[(normDeg(siderealDeg) / 30.0).toInt()]
    }
}
