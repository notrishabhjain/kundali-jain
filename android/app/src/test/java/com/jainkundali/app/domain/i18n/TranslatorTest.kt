package com.jainkundali.app.domain.i18n

import com.jainkundali.app.domain.data.MANTRA_CATALOG
import com.jainkundali.app.domain.engine.MilanEngine
import com.jainkundali.app.domain.engine.ProfileEngine
import com.jainkundali.app.domain.models.BirthFormData
import org.junit.Assert.assertEquals
import org.junit.Assert.assertTrue
import org.junit.Test

class TranslatorTest {
    private fun lines(name: String) = javaClass.getResourceAsStream(name)!!.bufferedReader().readLines().filter { '\t' in it }

    @Test
    fun agreesWithTheWebTranslator() {
        val rows = lines("/translator-golden.tsv")
        assertTrue(rows.size > 200)
        val wrong = rows.map { it.replace("\\n", "\n").split('\t', limit = 2) }
            .filter { (hi, en) -> Translator.english.translate(hi) != en }
            .map { (hi, en) -> "$hi\n   web: $en\n   app: ${Translator.english.translate(hi)}" }
        assertEquals(wrong.take(5).joinToString("\n"), 0, wrong.size)
    }

    private fun leftInHindi(texts: Collection<String>) =
        texts.filter { Translator.hasDevanagari(Translator.english.translate(it)) }.distinct()

    @Test
    fun everyMantraHasEnglish() {
        val left = leftInHindi(MANTRA_CATALOG.flatMap { listOf(it.meaning, it.timing, it.category, it.karmaEffect) })
        assertEquals(left.joinToString("\n"), 0, left.size)
    }

    @Test
    fun everyComparisonHasEnglish() {
        // A birth on each of 40 days takes the Moon through every nakshatra and rashi.
        val people = (0 until 40).map {
            val day = java.time.LocalDate.of(1984, 2, 17).plusDays(it.toLong() * 23)
            ProfileEngine.generateUserProfile(BirthFormData("A", day.toString(), "02:40", "Delhi", "28.61", "77.21", "पुरुष"))
        }
        val texts = people.zipWithNext().flatMap { (a, b) ->
            val m = MilanEngine.compare(a, b)
            m.rows.flatMap { listOf(it.label, it.first, it.second) } + m.sharedSadhana
        }
        val left = leftInHindi(texts)
        assertEquals(left.joinToString("\n"), 0, left.size)
    }
}
