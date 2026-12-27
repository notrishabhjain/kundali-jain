package com.jainkundali.app.domain.engine

import org.junit.Assert.assertEquals
import org.junit.Assert.assertTrue
import org.junit.Test

/**
 * Doctrinal tests for the three-layer Jain dashā engine (MP-§D2):
 *  - Layer 2 (Tithi Pravāh): karma-peak / nirjarā / sāmānya status from today vs birth tithi.
 *  - Period lengths: proportional to sthiti, 120 years in all; Gunasthāna 4 ceiling.
 */
class DashaPravahTest {

    @Test
    fun layer2_peakDaysAreBirthTithiAndFifthAndTenthFromIt() {
        // Source: MP-§D2 L2 — birth tithi, +5, +10 are karma-udaya peak days.
        val birth = 7
        listOf(7, 12, 17).forEach { today ->
            val out = DashaEngine.tithiPravah(birth, today)
            assertEquals(
                "tithi $today must be KARMA_PEAK relative to birth $birth",
                DashaEngine.TithiPravahStatus.KARMA_PEAK, out.status
            )
        }
    }

    @Test
    fun layer2_nirjaraDaysAreSixthEleventhAndSixteenthFromBirthTithi() {
        // Source: MP-§D2 L2 — +6, +11, +16 from birth tithi are nirjarā-opportunity days.
        val birth = 3
        listOf(9, 14, 19).forEach { today ->
            val out = DashaEngine.tithiPravah(birth, today)
            assertEquals(
                "tithi $today must be NIRJARA relative to birth $birth",
                DashaEngine.TithiPravahStatus.NIRJARA, out.status
            )
        }
    }

    @Test
    fun layer2_wrapsAroundTheLunarMonth() {
        // birth = 28, today = 3 → offset (3 - 28 + 30) mod 30 = 5 → KARMA_PEAK.
        val out = DashaEngine.tithiPravah(birthTithi = 28, todayTithi = 3)
        assertEquals(5, out.offsetFromBirthTithi)
        assertEquals(DashaEngine.TithiPravahStatus.KARMA_PEAK, out.status)
    }

    @Test
    fun layer2_returnsSamanyaWhenEitherTithiUnknown() {
        assertEquals(
            DashaEngine.TithiPravahStatus.SAMANYA,
            DashaEngine.tithiPravah(birthTithi = 0, todayTithi = 5).status
        )
        assertEquals(
            DashaEngine.TithiPravahStatus.SAMANYA,
            DashaEngine.tithiPravah(birthTithi = 5, todayTithi = 0).status
        )
    }

    @Test
    fun layer3_gunasthanaCapStillHolds() {
        // Gunasthāna input beyond the Pancham Kāla ceiling (4) must be coerced.
        val capped = KarmaEngine.calculateKarmaProfile("Mohaniya", "Naam", gunasthana = 99)
        val atFour = KarmaEngine.calculateKarmaProfile("Mohaniya", "Naam", gunasthana = 4)
        capped.zip(atFour).forEach { (a, b) ->
            assertEquals("gunasthana caps at 4 for ${a.karmaEn}", b.intensity, a.intensity)
        }
    }

    @Test
    fun yearsFollowSthitiAndFillOneHundredAndTwenty() {
        // Source: GKK §127, §192; TLP-1 ch. 4
        val y = DashaEngine.JAIN_DASHA_YEARS
        assertEquals(120.0, y.values.sum(), 1e-9)
        val sthiti = mapOf(
            "Gyanavaraniya" to 30, "Darshanavaraniya" to 30, "Vedaniya" to 30,
            "Mohaniya" to 70, "Naam" to 20, "Gotra" to 20, "Antaraya" to 30
        )
        sthiti.forEach { (k, v) ->
            assertEquals(k, v / 20.0, y.getValue(k) / y.getValue("Naam"), 1e-9)
            assertTrue("ayu is the smallest share", y.getValue("Ayushya") < y.getValue(k))
        }
    }

    @Test
    fun everyLevelContainsTheDayAskedAbout() {
        var deg = 1.0
        while (deg < 360.0) {
            for (year in listOf(1988, 2026, 2107, 2115)) {
                val day = java.time.LocalDate.of(year, 7, 1)
                val d = DashaEngine.calculateDasha(deg, "1988-02-29", day)
                val t = day.toString()
                assertTrue("maha $deg $year", d.startDate <= t && t <= d.endDate)
                assertTrue("antar $deg $year", d.antardashaInfo.startDate <= t && t <= d.antardashaInfo.endDate)
                assertTrue("prat $deg $year", d.pratyantardasha.startDate <= t && t <= d.pratyantardasha.endDate)
            }
            deg += 7.3
        }
    }

    @Test
    fun matchesTheWebEngine() {
        // Printed by src/lib/dashaEngine.ts for the same input.
        val d = DashaEngine.calculateDasha(123.4, "1988-02-29", java.time.LocalDate.of(2026, 7, 1))
        assertEquals("Mohaniya 2014-05-03 2049-05-02 Naam 2028-12-01 Antaraya 2026-11-08", listOf(
            d.lord, d.startDate, d.endDate, d.antardasha, d.antardashaInfo.endDate,
            d.pratyantardasha.lord, d.pratyantardasha.endDate
        ).joinToString(" "))
    }

    @Test
    fun navagrahaVidhanCoversAllTwentyFourJinasOnce() {
        val all = com.jainkundali.app.domain.data.NAVAGRAHA_VIDHAN.flatMap { it.jinas }.sorted()
        assertEquals((1..24).toList(), all)
    }
}
