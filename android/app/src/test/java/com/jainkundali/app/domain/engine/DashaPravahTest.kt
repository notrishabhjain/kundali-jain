package com.jainkundali.app.domain.engine

import org.junit.Assert.assertEquals
import org.junit.Assert.assertTrue
import org.junit.Test

/** Period lengths: proportional to sthiti, 120 years in all. */
class DashaPravahTest {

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
