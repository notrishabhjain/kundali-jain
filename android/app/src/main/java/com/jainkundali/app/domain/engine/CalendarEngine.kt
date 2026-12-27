package com.jainkundali.app.domain.engine

import com.jainkundali.app.domain.models.JainPanchang
import com.jainkundali.app.domain.models.UpcomingVrat
import com.jainkundali.app.domain.data.getNakshatraByDegree
import java.util.Calendar
import kotlin.math.floor

/**
 * Jain Pañcāṅga + festival/vrat calendar.
 *
 * Sources (see references/sources.md):
 *  - Tithi computation from sun-moon elongation (elongation/12 = tithi index 1..30): standard
 *    Jain treatment, CPS (Chandra/Surya Pragnapati Agam 16-17) + GSS (Gaṇita Sāra Saṅgraha).
 *  - Nakshatra at moon longitude (sidereal): TLP-1 + CPS — 27 equal divisions of 13°20'.
 *  - Pakṣa boundary (elongation < 180° → śukla, ≥ 180° → kṛṣṇa): CPS.
 *  - Parvas, kalyanaks, lunar month and day rule: JainCalendar.kt and the
 *    generated SourcedCalendar.kt, each parva with its own source.
 *  - For date-level validation of computed pañcāṅga against a tested ground-truth, see
 *    Shatabdī Pañcāṅga 1950-2050 (CP-1950-2050); use as cross-check when OCR is run.
 */
object CalendarEngine {

    private val VARAS = listOf("रविवार", "सोमवार", "मंगलवार", "बुधवार", "गुरुवार", "शुक्रवार", "शनिवार")

    fun getJainPanchang(date: java.util.Date): JainPanchang {
        return try {
            // The reckoning is for India, wherever the phone is.
            val cal = Calendar.getInstance(java.util.TimeZone.getTimeZone("Asia/Kolkata"))
            cal.time = date
            val dateStr = "${cal.get(Calendar.YEAR)}-${(cal.get(Calendar.MONTH) + 1).toString().padStart(2, '0')}-${cal.get(Calendar.DAY_OF_MONTH).toString().padStart(2, '0')}"
            val timeStr = "${cal.get(Calendar.HOUR_OF_DAY).toString().padStart(2, '0')}:${cal.get(Calendar.MINUTE).toString().padStart(2, '0')}"

            val jde = AstronomyUtils.toJulianDay(dateStr, timeStr)
            val sunLong = AstronomyUtils.getSunLongitude(jde)
            val moonLong = AstronomyUtils.getMoonTropicalLongitude(jde)
            val elongation = AstronomyUtils.normDeg(moonLong - sunLong)

            val tithiRaw = floor(elongation / 12.0).toInt()
            val paksha = if (elongation < 180) "शुक्ल" else "कृष्ण"
            val tithiName = JainCalendar.tithiName(tithiRaw)
            // The month was read off the Sun's tropical sign, which named about half
            // of all days wrongly; a lunar month is named by the Sun's ingress.
            val masa = JainCalendar.lunarMonth(jde).name

            val sidereal = AstronomyUtils.getSiderealLongitude(jde)
            val nak = getNakshatraByDegree(sidereal)

            val jainFestival = JainCalendar.festivalLine(
                JainCalendar.epochDay(cal.get(Calendar.YEAR), cal.get(Calendar.MONTH) + 1, cal.get(Calendar.DAY_OF_MONTH))
            )

            JainPanchang(
                tithi = "$paksha $tithiName",
                vara = VARAS[cal.get(Calendar.DAY_OF_WEEK) - 1],
                nakshatra = nak.hindiName,
                paksha = paksha,
                masa = masa,
                jainFestival = jainFestival
            )
        } catch (_: Exception) {
            JainPanchang(
                tithi = "शुक्ल प्रतिपदा",
                vara = VARAS[Calendar.getInstance().get(Calendar.DAY_OF_WEEK) - 1],
                nakshatra = "अश्विनी",
                paksha = "शुक्ल",
                masa = "चैत्र",
                jainFestival = null
            )
        }
    }

    /**
     * Ashtami and chaturdashi of both pakshas, plus birth-nakshatra days.
     * Source: RK §106, §140. Ekadashi is not one of the four monthly parvas.
     */
    fun getUpcomingVratDates(birthNakshatraIndex: Int, daysAhead: Int = 60): List<UpcomingVrat> {
        val results = mutableListOf<UpcomingVrat>()
        var prevNakshatraIdx = -1

        for (i in 0 until daysAhead) {
            val d = Calendar.getInstance()
            d.add(Calendar.DAY_OF_MONTH, i)
            val y = d.get(Calendar.YEAR)
            val m = d.get(Calendar.MONTH) + 1
            val dom = d.get(Calendar.DAY_OF_MONTH)
            val dateStr = "$y-${m.toString().padStart(2, '0')}-${dom.toString().padStart(2, '0')}"
            val sidereal = AstronomyUtils.getSiderealLongitude(AstronomyUtils.toJulianDay(dateStr, "06:00"))
            val nakshatraIdx = minOf(floor(sidereal / (360.0 / 27)).toInt(), 26)
            val tithis = JainCalendar.observedTithis(JainCalendar.epochDay(y, m, dom))

            fun vrat(t: JainCalendar.ObservedTithi, type: String, name: String) = UpcomingVrat(
                d.timeInMillis, t.index, if (t.index < 15) "shukla" else "krishna", t.num,
                JainCalendar.tithiName(t.index), nakshatraIdx, type, name
            )
            for (t in tithis) {
                if (t.repeat || (t.num != 8 && t.num != 14)) continue
                results.add(vrat(t, if (t.num == 8) "ashtami" else "chaturdashi", "${t.paksha} ${JainCalendar.tithiName(t.index)}"))
            }
            if (nakshatraIdx == birthNakshatraIndex && prevNakshatraIdx != birthNakshatraIndex) {
                results.add(vrat(tithis[0], "nakshatra", "जन्म नक्षत्र व्रत"))
            }
            prevNakshatraIdx = nakshatraIdx
        }
        return results
    }
}
