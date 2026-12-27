package com.jainkundali.app.ui.viewmodels

import androidx.lifecycle.ViewModel
import com.jainkundali.app.domain.data.MANTRA_CATALOG
import com.jainkundali.app.domain.i18n.Translator
import com.jainkundali.app.domain.models.MantraEntry
import kotlinx.coroutines.flow.MutableStateFlow
import kotlinx.coroutines.flow.StateFlow
import kotlinx.coroutines.flow.asStateFlow

class MantraViewModel : ViewModel() {

    private val allMantras: List<MantraEntry> = MANTRA_CATALOG

    private val _mantras = MutableStateFlow(allMantras)
    val mantras: StateFlow<List<MantraEntry>> = _mantras.asStateFlow()

    private val _selectedCategory = MutableStateFlow("सभी")
    val selectedCategory: StateFlow<String> = _selectedCategory.asStateFlow()

    private val _searchQuery = MutableStateFlow("")
    val searchQuery: StateFlow<String> = _searchQuery.asStateFlow()

    val categories = listOf("सभी", "मूल पाठ", "कर्म मंत्र", "तीर्थंकर मंत्र", "स्तोत्र")

    fun filterByCategory(category: String) {
        _selectedCategory.value = category
        applyFilters()
    }

    fun search(query: String) {
        _searchQuery.value = query
        applyFilters()
    }

    private fun applyFilters() {
        var result = allMantras

        if (_selectedCategory.value != "सभी") {
            result = result.filter { mantra ->
                when (_selectedCategory.value) {
                    "मूल पाठ" -> listOf("णमोकार", "सूत्र", "बीज मंत्र").any { it in mantra.category }
                    "कर्म मंत्र" -> mantra.category.startsWith("कर्म मंत्र")
                    "तीर्थंकर मंत्र" -> mantra.category.startsWith("तीर्थंकर मंत्र")
                    "स्तोत्र" -> "स्तोत्र" in mantra.category
                    else -> true
                }
            }
        }

        if (_searchQuery.value.isNotBlank()) {
            val q = _searchQuery.value.lowercase()
            result = result.filter {
                it.category.lowercase().contains(q) ||
                    Translator.english.translate(it.category).lowercase().contains(q) ||
                    Translator.romanise(it.text).lowercase().contains(q) ||
                    it.text.lowercase().contains(q) ||
                    it.karmaEffect.lowercase().contains(q)
            }
        }

        _mantras.value = result
    }
}
