package com.jainkundali.app.domain.i18n

/**
 * Hindi to English, the twin of src/i18n/translate.ts; keep the two in step.
 * The dictionary (/i18n/en.tsv) is generated from src/i18n/en.json, and
 * TranslatorTest compares results with the web translator's own.
 */
class Translator(entries: List<Pair<String, String>>) {
    private class Pattern(val lits: List<String>, val en: String)

    private val exact = HashMap<String, String>()
    private val patterns: List<Pattern>
    private val cache = HashMap<String, String>()

    init {
        val found = mutableListOf<Pattern>()
        for ((hi, en) in entries) {
            val key = squash(hi)
            if (GAP.containsMatchIn(key)) found.add(Pattern(key.split(GAP), en)) else exact[key] = en
        }
        patterns = found.sortedByDescending { p -> p.lits.sumOf { it.length } }
    }

    @Synchronized
    fun translate(s: String): String {
        if (!hasDevanagari(s)) return s
        return cache.getOrPut(s) { run(s, 0) ?: s }
    }

    private fun whole(key: String, depth: Int): String? {
        exact[key]?.let { return it }
        val nums = NUM.findAll(key).map { it.value }.toList()
        if (nums.isNotEmpty()) {
            exact[NUM.replace(key, "#")]?.let { t ->
                var k = 0
                return t.map { c -> if (c == '#') toAscii(nums.getOrElse(k++) { "" }) else c.toString() }.joinToString("")
            }
        }
        if (depth < 4) {
            for (p in patterns) {
                if (!key.startsWith(p.lits.first()) || !key.endsWith(p.lits.last())) continue
                val parts = gaps(key, p.lits, 1, p.lits.first().length, depth) ?: continue
                if (p.en == "~") return romanise(key)
                return GAP.replace(p.en) { m -> parts[m.value[1] - '0'] }
            }
        }
        return null
    }

    private fun gaps(key: String, lits: List<String>, i: Int, from: Int, depth: Int): List<String>? {
        val lit = lits[i]
        val last = i == lits.size - 1
        var at = if (last) key.length - lit.length else if (lit.isNotEmpty()) key.indexOf(lit, from + 1) else from + 1
        while ((if (last) at >= from else at > from) && at <= key.length) {
            val rest = if (last) emptyList() else gaps(key, lits, i + 1, at + lit.length, depth)
            if (rest != null) {
                val gap = run(key.substring(from, at), depth + 1)
                if (gap != null) return listOf(gap) + rest
            }
            if (last) break
            at = if (lit.isNotEmpty()) key.indexOf(lit, at + 1) else at + 1
        }
        return null
    }

    private fun words(key: String): String? {
        var ok = true
        val out = WORD.replace(key) { m ->
            val e = exact[m.value]
            if (e == null || e == "~") ok = false
            e ?: m.value
        }
        return if (ok) toAscii(out) else null
    }

    private fun run(raw: String, depth: Int): String? {
        val lead = raw.takeWhile { it.isWhitespace() }
        val tail = if (raw.length > lead.length) raw.takeLastWhile { it.isWhitespace() } else ""
        val key = squash(raw)
        if (key.isEmpty() || !hasDevanagari(key)) return raw
        if (NUMBERS_ONLY.matches(key)) return lead + toAscii(key) + tail
        if (exact[key] == "~") return romanise(raw)
        whole(key, depth)?.let { return lead + it + tail }
        words(key)?.let { return lead + it + tail }
        for (split in SPLITS) {
            val parts = splitKeeping(raw, split)
            if (parts.size < 3) continue
            val done = parts.mapIndexed { i, x -> if (i % 2 == 1) toAscii(x.replaceFirst("।", ".")) else run(x, depth) }
            if (done.all { it != null }) return done.joinToString("")
        }
        return null
    }

    companion object {
        private val GAP = Regex("\\{\\d\\}")
        private val NUM = Regex("[0-9०-९]+(?:[.,][0-9०-९]+)*")
        private val WORD = Regex("[\\u0900-\\u0963\\u0970-\\u097F]+")
        private val NUMBERS_ONLY = Regex("[0-9०-९.,:%\\s/-]+")
        private val SPACE = Regex("\\s+")
        private val SPLITS = listOf(
            "\\n\\s*", "^\\s*(?:[0-9०-९]+\\.|[—–])\\s+", "[।\\n]\\s*", "\\s*[;•|]\\s*", "\\s+[—–+→]\\s+",
            ":(?:\\s+|$)", "[()“”\"'?!]+", ",\\s+", "\\s*/\\s*",
        ).map { Regex(it) }

        /** Texts at even places, separators at odd ones, as JavaScript's split with a group gives. */
        private fun splitKeeping(s: String, re: Regex): List<String> {
            val out = mutableListOf<String>()
            var from = 0
            for (m in re.findAll(s)) {
                if (m.value.isEmpty()) continue
                out.add(s.substring(from, m.range.first))
                out.add(m.value)
                from = m.range.last + 1
            }
            out.add(s.substring(from))
            return out
        }

        fun hasDevanagari(s: String) = s.any { it in '\u0900'..'\u097F' }
        private fun squash(s: String) = SPACE.replace(s, " ").trim()

        fun toAscii(s: String): String =
            if (s.none { it in '०'..'९' }) s else s.map { if (it in '०'..'९') '0' + (it - '०') else it }.joinToString("")

        private val VOWEL = mapOf('अ' to "a", 'आ' to "ā", 'इ' to "i", 'ई' to "ī", 'उ' to "u", 'ऊ' to "ū", 'ऋ' to "ri", 'ए' to "e", 'ऐ' to "ai", 'ओ' to "o", 'औ' to "au", 'ऑ' to "o")
        private val SIGN = mapOf('ा' to "ā", 'ि' to "i", 'ी' to "ī", 'ु' to "u", 'ू' to "ū", 'ृ' to "ri", 'े' to "e", 'ै' to "ai", 'ो' to "o", 'ौ' to "au", 'ॉ' to "o", 'ॅ' to "e")
        private val CONS = mapOf(
            'क' to "k", 'ख' to "kh", 'ग' to "g", 'घ' to "gh", 'ङ' to "n", 'च' to "ch", 'छ' to "chh", 'ज' to "j", 'झ' to "jh", 'ञ' to "n",
            'ट' to "t", 'ठ' to "th", 'ड' to "d", 'ढ' to "dh", 'ण' to "n", 'त' to "t", 'थ' to "th", 'द' to "d", 'ध' to "dh", 'न' to "n",
            'प' to "p", 'फ' to "ph", 'ब' to "b", 'भ' to "bh", 'म' to "m", 'य' to "y", 'र' to "r", 'ल' to "l", 'व' to "v",
            'श' to "sh", 'ष' to "sh", 'स' to "s", 'ह' to "h", 'ळ' to "l",
        )

        fun romanise(s: String): String {
            val src = java.text.Normalizer.normalize(s, java.text.Normalizer.Form.NFC).replace("\u093C", "")
            val out = StringBuilder()
            var i = 0
            while (i < src.length) {
                val c = src[i]
                val next = src.getOrNull(i + 1)
                when {
                    c in CONS -> {
                        out.append(CONS[c])
                        if (next != null && next in SIGN) { out.append(SIGN[next]); i++ }
                        else if (next == '्') i++
                        else out.append('a')
                    }
                    c in VOWEL -> out.append(VOWEL[c])
                    c == 'ं' -> out.append(if (next != null && next in '\u0915'..'\u0928') 'n' else 'm')
                    c == 'ँ' -> out.append('n')
                    c == 'ः' -> out.append('h')
                    c == 'ॐ' -> out.append("Om")
                    c == 'ऽ' -> out.append('\'')
                    c == '।' || c == '॥' -> out.append('|')
                    c in '०'..'९' -> out.append(c - '०')
                    c !in '\u0900'..'\u097F' -> out.append(c)
                }
                i++
            }
            return out.toString()
        }

        /** Loaded once, on first use. */
        val english: Translator by lazy {
            val stream = Translator::class.java.getResourceAsStream("/i18n/en.tsv") ?: return@lazy Translator(emptyList())
            Translator(stream.bufferedReader(Charsets.UTF_8).useLines { lines ->
                lines.filter { it.contains('\t') }.map { line ->
                    val (hi, en) = line.split('\t', limit = 2)
                    hi.replace("\\n", "\n") to en.replace("\\n", "\n")
                }.toList()
            })
        }
    }
}
