package com.jainkundali.app.domain.engine

import org.junit.Assert.assertEquals
import org.junit.Assert.assertTrue
import org.junit.Test

class KarmaEngineTest {

    @Test
    fun returnsEightKarmasInRange() {
        val list = KarmaEngine.calculateKarmaProfile("Mohaniya", "Mohaniya")
        assertEquals(8, list.size)
        list.forEach { assertTrue("intensity ${it.intensity} in 10..100", it.intensity in 10..100) }
    }

    @Test
    fun dominantKarmaIsInFocus() {
        val list = KarmaEngine.calculateKarmaProfile("Mohaniya", "Naam")
        val mohaniya = list.first { it.karmaEn == "Mohaniya" }
        assertTrue(mohaniya.inFocus)
        assertEquals(2, list.count { it.inFocus })
    }

    @Test
    fun everyKarmaHasNonBlankNirjaraPractice() {
        KarmaEngine.calculateKarmaProfile("Antaraya", "Antaraya").forEach {
            assertTrue("${it.karmaEn} must carry a remedy", it.nirjaraPractice.isNotBlank())
        }
    }
}
