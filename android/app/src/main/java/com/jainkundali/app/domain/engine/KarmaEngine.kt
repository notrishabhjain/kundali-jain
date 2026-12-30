package com.jainkundali.app.domain.engine

import com.jainkundali.app.domain.models.KarmaState
import com.jainkundali.app.domain.data.KARMA_SADHANA
import com.jainkundali.app.domain.data.getKarmaUdaya

/**
 * The eight karmas and which of them to attend to now. Mirrors src/lib/karmaEngine.ts.
 *
 * Source: Tattvarthasutra 8/1, 8/4, 6/10-27; GKK (udaya-prakarana), all eight are in
 * sattā and udaya together; GKK §192-193, the order of the weights and nothing more.
 * The nakshatra and the dasha only name which karma to attend to. The weights sort
 * the eight and are never shown.
 */
object KarmaEngine {

    private data class KarmaBase(val en: String, val hi: String, val base: Int)

    private val ALL_KARMAS = listOf(
        KarmaBase("Gyanavaraniya", "ज्ञानावरणीय", 50),
        KarmaBase("Darshanavaraniya", "दर्शनावरणीय", 50),
        KarmaBase("Vedaniya", "वेदनीय", 70),
        KarmaBase("Mohaniya", "मोहनीय", 60),
        KarmaBase("Ayushya", "आयुष्य", 20),
        KarmaBase("Naam", "नाम", 40),
        KarmaBase("Gotra", "गोत्र", 40),
        KarmaBase("Antaraya", "अंतराय", 50)
    )

    fun calculateKarmaProfile(dominantKarmaEn: String, dashaLord: String): List<KarmaState> {
        // "Charitra Mohaniya" is a sub-type of Mohaniya — it does not appear among the 8
        // primary karmas. Map it onto Mohaniya so the प्रबल-boost still lands.
        val effectiveDominant = if (dominantKarmaEn == "Charitra Mohaniya") "Mohaniya" else dominantKarmaEn

        return ALL_KARMAS.map { karma ->
            val sadhana = KARMA_SADHANA[karma.en]
            var intensity = karma.base
            var inFocus = false

            if (karma.en == effectiveDominant) {
                intensity += 30
                inFocus = true
            }

            if (karma.en == dashaLord) {
                intensity += 20
                inFocus = true
            }

            // Use the user's actual dominant Hindi name (which may be "चारित्र मोहनीय") when
            // rendering the manifestation for the Mohaniya row — so the user sees their own kāraṇa.
            val effectiveSadhana = if (
                karma.en == "Mohaniya" && dominantKarmaEn == "Charitra Mohaniya"
            ) {
                KARMA_SADHANA["Charitra Mohaniya"] ?: sadhana
            } else sadhana

            val manifestation = getKarmaUdaya(karma.en)?.dailyHindi ?: karma.hi

            val nirjaraPractice = if (effectiveSadhana != null) {
                "${effectiveSadhana.primaryMantra.count} बार ${effectiveSadhana.primaryMantra.text} (${effectiveSadhana.primaryMantra.timing})। ${effectiveSadhana.samanyaUpaya}"
            } else {
                "णमोकार मंत्र का जाप।"
            }

            KarmaState(
                id = karma.en.lowercase().replace(Regex("\\s+"), "_"),
                karmaEn = karma.en,
                karmaHindi = karma.hi,
                intensity = minOf(100, intensity),
                inFocus = inFocus,
                emphasisHindi = if (inFocus) "प्रमुख" else if (karma.base >= 50) "गौण" else "पृष्ठभूमि",
                manifestation = manifestation,
                nirjaraPractice = nirjaraPractice
            )
        }
    }
}
