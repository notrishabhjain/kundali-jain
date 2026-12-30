package com.jainkundali.app.domain.engine

import com.jainkundali.app.domain.data.KARMA_SADHANA
import com.jainkundali.app.domain.models.UserProfile

/** One line of the comparison. */
data class MilanRow(val label: String, val first: String, val second: String) {
    val same: Boolean get() = first == second
}

data class Milan(val rows: List<MilanRow>, val sharedSadhana: List<String>)

/**
 * Two profiles side by side, and what they can practise together.
 *
 * It gives no score. The earlier one added up eleven weights that no source gives,
 * five of them for a gunasthana no chart can show, and called the sum the couple's
 * "karma compatibility". BJ-NCS pp. 456-466 does grade a match by gunas, but for
 * marriage alone; this screen compares what two people can practise.
 */
object MilanEngine {
    fun compare(a: UserProfile, b: UserProfile): Milan {
        val rows = listOf(
            MilanRow("राशि", a.birthRashi, b.birthRashi),
            MilanRow("नक्षत्र", a.birthNakshatraHindi, b.birthNakshatraHindi),
            MilanRow("मुख्य कर्म", KARMA_SADHANA[a.dominantKarmaEn]?.karmaHindi.orEmpty(), KARMA_SADHANA[b.dominantKarmaEn]?.karmaHindi.orEmpty()),
            MilanRow("कर्म-दशा", a.currentDasha.lordHindi, b.currentDasha.lordHindi),
            MilanRow("प्रेरक तीर्थंकर", a.tirthankarAffinityHindi, b.tirthankarAffinityHindi),
        ).filter { it.first.isNotBlank() && it.second.isNotBlank() }

        val sadhana = buildList {
            val one = KARMA_SADHANA[a.dominantKarmaEn]
            val two = KARMA_SADHANA[b.dominantKarmaEn]
            if (one != null && one == two) add(one.samanyaUpaya)
            else listOfNotNull(one, two).forEach { add(it.pratahNiyam) }
            add("प्रतिदिन साथ बैठकर 10 मिनट स्वाध्याय करें और 27 बार णमोकार मंत्र जपें।")
            add("अष्टमी और चतुर्दशी को शक्ति अनुसार साथ में नियम लें।")
        }.distinct()
        return Milan(rows, sadhana)
    }
}
