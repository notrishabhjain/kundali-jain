package com.jainkundali.app.domain.engine

import org.junit.Assert.assertEquals
import org.junit.Assert.assertTrue
import org.junit.Test

/** The Android calendar must give the same days as the web calendar. */
class JainCalendarTest {
    private val golden = javaClass.classLoader!!.getResourceAsStream("jain-calendar-golden.txt")!!
        .bufferedReader(Charsets.UTF_8).readLines()

    private fun day(iso: String): Int {
        val (y, m, d) = iso.split("-").map { it.toInt() }
        return JainCalendar.epochDay(y, m, d)
    }

    @Test
    fun observedTithisMatchTheWeb() {
        val rows = golden.filter { it.startsWith("T|") }
        assertTrue("golden file is too short", rows.size > 1200)
        for (row in rows) {
            val (_, date, expected) = row.split("|")
            val actual = JainCalendar.observedTithis(day(date))
                .joinToString(";") { "${it.index},${it.masa},${it.kshaya},${it.repeat}" }
            assertEquals(date, expected, actual)
        }
    }

    @Test
    fun parvasAndKalyanaksMatchTheWeb() {
        val expected = golden.filter { it.startsWith("O|") }.map { r ->
            val (_, a, b, name) = r.split("|")
            Triple(day(a), day(b), name)
        }.toSet()
        assertTrue("golden file is too short", expected.size > 300)
        val actual = JainCalendar.observances(day("2023-07-15"), 1230)
            .map { Triple(it.startDay, it.endDay, it.name) }.toSet()
        assertEquals(emptySet<Any>(), expected - actual)
        assertEquals(emptySet<Any>(), actual - expected)
    }

    @Test
    fun publishedDigambarDates() {
        // Source: SNG-2026
        assertTrue(JainCalendar.festivalLine(day("2026-09-27"))!!.contains("क्षमावाणी"))
        assertTrue(JainCalendar.festivalLine(day("2026-06-19"))!!.contains("श्रुत पंचमी"))
        assertTrue(JainCalendar.festivalLine(day("2026-11-09"))!!.contains("महावीर निर्वाण"))
        assertTrue(JainCalendar.festivalLine(day("2026-02-24"))!!.contains("अष्टाह्निका"))
    }
}
