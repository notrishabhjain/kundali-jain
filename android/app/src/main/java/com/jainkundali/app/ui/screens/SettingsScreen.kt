package com.jainkundali.app.ui.screens

import androidx.compose.foundation.layout.*
import androidx.compose.foundation.rememberScrollState
import androidx.compose.foundation.verticalScroll
import androidx.compose.material3.*
import androidx.compose.runtime.*
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.unit.dp
import com.jainkundali.app.BuildConfig
import com.jainkundali.app.data.preferences.AppPreferences
import com.jainkundali.app.ui.components.Panel
import com.jainkundali.app.ui.components.ScreenBar
import com.jainkundali.app.ui.i18n.Text
import com.jainkundali.app.update.AppUpdater
import com.jainkundali.app.update.UpdateState
import kotlinx.coroutines.launch

@Composable
fun SettingsScreen(
    appPreferences: AppPreferences,
    updater: AppUpdater,
    onDarkMode: (Boolean) -> Unit,
    onLanguage: (String) -> Unit,
    onNavigateBack: () -> Unit
) {
    val isDarkMode by appPreferences.isDarkMode.collectAsState(initial = false)
    val language by appPreferences.language.collectAsState(initial = "hi")
    val update by updater.state.collectAsState()
    val scope = rememberCoroutineScope()

    Scaffold(topBar = { ScreenBar("सेटिंग्स", onNavigateBack) }) { padding ->
        Column(
            modifier = Modifier.fillMaxSize().padding(padding).verticalScroll(rememberScrollState()).padding(16.dp),
            verticalArrangement = Arrangement.spacedBy(12.dp)
        ) {
            Panel(Modifier.fillMaxWidth()) {
                Text("भाषा", style = MaterialTheme.typography.titleMedium)
                Row(horizontalArrangement = Arrangement.spacedBy(8.dp), modifier = Modifier.padding(top = 8.dp)) {
                    listOf("hi" to "हिन्दी", "en" to "English").forEach { (id, label) ->
                        FilterChip(
                            selected = language == id,
                            onClick = {
                                if (language != id) scope.launch { appPreferences.setLanguage(id); onLanguage(id) }
                            },
                            // Each language is named in itself.
                            label = { androidx.compose.material3.Text(label) }
                        )
                    }
                }
            }
            Panel(Modifier.fillMaxWidth()) {
                Row(
                    modifier = Modifier.fillMaxWidth(),
                    horizontalArrangement = Arrangement.SpaceBetween,
                    verticalAlignment = Alignment.CenterVertically
                ) {
                    Text("डार्क मोड", style = MaterialTheme.typography.titleMedium)
                    Switch(checked = isDarkMode, onCheckedChange = { on ->
                        scope.launch { appPreferences.setDarkMode(on) }
                        onDarkMode(on)
                    })
                }
            }
            Panel(Modifier.fillMaxWidth()) {
                Text("ऐप अपडेट", style = MaterialTheme.typography.titleMedium)
                Text("संस्करण: ${BuildConfig.VERSION_NAME}", modifier = Modifier.padding(top = 4.dp))
                if (update == UpdateState.UpToDate) Text(
                    "यह सबसे नया संस्करण है।",
                    style = MaterialTheme.typography.bodySmall, color = MaterialTheme.colorScheme.onSurfaceVariant
                )
                Button(
                    onClick = { scope.launch { updater.check() } },
                    enabled = update != UpdateState.Checking,
                    modifier = Modifier.padding(top = 12.dp)
                ) { Text(if (update == UpdateState.Checking) "जाँच हो रही है" else "नया संस्करण देखें") }
            }
            Panel(Modifier.fillMaxWidth()) {
                Text("ऐप के बारे में", style = MaterialTheme.typography.titleMedium)
                Text(
                    "यह ऐप दिगम्बर जैन परम्परा पर आधारित है: ग्रहों की गणना, अष्ट कर्म सिद्धान्त और जैन पंचांग।",
                    modifier = Modifier.padding(top = 8.dp)
                )
                Text(
                    "ग्रह केवल निमित्त हैं। किसी महत्वपूर्ण निर्णय के लिए विद्वान गुरुजन से परामर्श करें।",
                    modifier = Modifier.padding(top = 8.dp), color = MaterialTheme.colorScheme.onSurfaceVariant
                )
            }
        }
    }
}
