package com.jainkundali.app.domain.update

/** A published version of the app. */
data class Release(val version: String, val notes: String, val apkUrl: String, val sha256: String?, val sizeBytes: Long)

object Versions {
    private fun parts(v: String): List<Int>? {
        val m = Regex("^v?(\\d+(?:\\.\\d+)*)$").find(v.trim()) ?: return null
        return m.groupValues[1].split('.').map { it.toIntOrNull() ?: return null }
    }

    /** True when [candidate] is later than [current]. A name that is not a plain version is never newer. */
    fun isNewer(candidate: String, current: String): Boolean {
        val a = parts(candidate) ?: return false
        val b = parts(current) ?: return false
        for (i in 0 until maxOf(a.size, b.size)) {
            val d = a.getOrElse(i) { 0 } - b.getOrElse(i) { 0 }
            if (d != 0) return d > 0
        }
        return false
    }

    /** The checksum in "sha256:abc…", "abc…" or "abc…  file.apk", or null when there is none. */
    fun sha256(text: String?): String? =
        text?.trim()?.removePrefix("sha256:")?.takeWhile { !it.isWhitespace() }?.lowercase()
            ?.takeIf { Regex("[0-9a-f]{64}").matches(it) }
}
