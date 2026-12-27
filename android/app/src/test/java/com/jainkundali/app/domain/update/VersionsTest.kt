package com.jainkundali.app.domain.update

import org.junit.Assert.assertEquals
import org.junit.Assert.assertFalse
import org.junit.Assert.assertNull
import org.junit.Assert.assertTrue
import org.junit.Test

class VersionsTest {
    @Test
    fun comparesByNumberNotByLetter() {
        assertTrue(Versions.isNewer("v3.0.0", "2.6.0"))
        assertTrue(Versions.isNewer("2.10.0", "2.9.1"))
        assertTrue(Versions.isNewer("3.0.1", "3.0"))
        assertFalse(Versions.isNewer("3.0", "3.0.0"))
        assertFalse(Versions.isNewer("2.4.0", "2.6.0"))
        assertFalse(Versions.isNewer("web-v9", "2.6.0"))
        assertFalse(Versions.isNewer("3.0.0-beta", "2.6.0"))
    }

    @Test
    fun readsAChecksumInEachForm() {
        val sum = "ab".repeat(32)
        assertEquals(sum, Versions.sha256("sha256:$sum"))
        assertEquals(sum, Versions.sha256("${sum.uppercase()}  JainKundali-3.0.0.apk\n"))
        assertNull(Versions.sha256("not a checksum"))
        assertNull(Versions.sha256(null))
    }
}
