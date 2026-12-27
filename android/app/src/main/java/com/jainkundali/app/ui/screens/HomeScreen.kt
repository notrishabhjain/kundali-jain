package com.jainkundali.app.ui.screens

import androidx.compose.foundation.layout.*
import androidx.compose.foundation.rememberScrollState
import androidx.compose.foundation.verticalScroll
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.filled.KeyboardArrowRight
import androidx.compose.material3.*
import androidx.compose.runtime.Composable
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.unit.dp
import com.jainkundali.app.ui.components.Panel
import com.jainkundali.app.ui.components.ScreenBar
import com.jainkundali.app.ui.i18n.Text

private val TOOLS = listOf(
    Triple("jaap_counter", "जाप माला", "108 मनकों की गिनती, कंपन के साथ"),
    Triple("mantras", "मंत्र और स्तोत्र", "पाठ, अर्थ और जाप की संख्या"),
    Triple("meditation_timer", "ध्यान साधना", "समय चुनकर ध्यान"),
    Triple("anushthaan", "अनुष्ठान", "9, 21 या 40 दिन का नियम"),
    Triple("karma_milan", "कर्म मिलान", "दो प्रोफ़ाइलों की साझा साधना"),
    Triple("profiles", "प्रोफ़ाइल", "सहेजी हुई कुंडलियाँ"),
    Triple("settings", "सेटिंग्स", "भाषा, रंग और अपडेट"),
)

/** The tools that need the phone itself. The kundali and the day's panchang are on the main screens. */
@Composable
fun HomeScreen(onNavigateBack: () -> Unit, onOpen: (String) -> Unit) {
    Scaffold(topBar = { ScreenBar("जाप और अन्य", onNavigateBack) }) { padding ->
        Column(
            modifier = Modifier.fillMaxSize().padding(padding).verticalScroll(rememberScrollState()).padding(16.dp),
            verticalArrangement = Arrangement.spacedBy(12.dp)
        ) {
            TOOLS.forEach { (route, title, note) ->
                Panel(modifier = Modifier.fillMaxWidth(), onClick = { onOpen(route) }) {
                    Row(verticalAlignment = Alignment.CenterVertically) {
                        Column(Modifier.weight(1f)) {
                            Text(title, style = MaterialTheme.typography.titleMedium)
                            Text(note, style = MaterialTheme.typography.bodySmall, color = MaterialTheme.colorScheme.onSurfaceVariant)
                        }
                        Icon(Icons.Default.KeyboardArrowRight, contentDescription = null, tint = MaterialTheme.colorScheme.primary)
                    }
                }
            }
        }
    }
}
