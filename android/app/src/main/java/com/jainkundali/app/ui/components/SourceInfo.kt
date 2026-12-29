package com.jainkundali.app.ui.components

import androidx.compose.foundation.clickable
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.rememberScrollState
import androidx.compose.foundation.verticalScroll
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.filled.Info
import androidx.compose.material3.AlertDialog
import androidx.compose.material3.Icon
import androidx.compose.material3.IconButton
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.TextButton
import androidx.compose.runtime.Composable
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.setValue
import androidx.compose.ui.Modifier
import androidx.compose.ui.platform.LocalUriHandler
import androidx.compose.ui.text.style.TextDecoration
import androidx.compose.ui.unit.dp
import com.jainkundali.app.domain.data.SCREEN_SOURCES
import com.jainkundali.app.ui.i18n.LocalLang
import com.jainkundali.app.ui.i18n.Text
import com.jainkundali.app.ui.i18n.tr

/** The source icon of a screen: how it was made, what is the app's own, and where to check it. */
@Composable
fun SourceInfo(screen: String) {
    val sources = SCREEN_SOURCES[screen] ?: return
    var open by remember { mutableStateOf(false) }
    IconButton(onClick = { open = true }) { Icon(Icons.Default.Info, contentDescription = tr("स्रोत और विधि")) }
    if (!open) return
    val lang = LocalLang.current
    val uri = LocalUriHandler.current
    AlertDialog(
        onDismissRequest = { open = false },
        confirmButton = { TextButton(onClick = { open = false }) { Text("बंद करें") } },
        title = { Text("स्रोत") },
        text = {
            Column(Modifier.verticalScroll(rememberScrollState())) {
                sources.forEach { s ->
                    Text("${s.label.of(lang)} (${s.basis.of(lang)})", style = MaterialTheme.typography.titleSmall, modifier = Modifier.padding(top = 12.dp))
                    Text(s.how.of(lang), style = MaterialTheme.typography.bodyMedium)
                    s.own?.let { Text(it.of(lang), style = MaterialTheme.typography.bodyMedium, modifier = Modifier.padding(top = 4.dp)) }
                    s.links.forEach { l ->
                        Text(
                            l.title.of(lang),
                            style = MaterialTheme.typography.bodyMedium.copy(textDecoration = TextDecoration.Underline),
                            color = MaterialTheme.colorScheme.primary,
                            // A phone without a browser must not crash the screen.
                            modifier = Modifier.fillMaxWidth().clickable { runCatching { uri.openUri(l.url) } }.padding(vertical = 10.dp)
                        )
                    }
                }
            }
        }
    )
}
