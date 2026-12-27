package com.jainkundali.app.ui.components

import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.heightIn
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.rememberScrollState
import androidx.compose.foundation.verticalScroll
import androidx.compose.material3.AlertDialog
import androidx.compose.material3.Button
import androidx.compose.material3.LinearProgressIndicator
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.TextButton
import androidx.compose.runtime.Composable
import androidx.compose.runtime.collectAsState
import androidx.compose.runtime.getValue
import androidx.compose.ui.Modifier
import androidx.compose.ui.unit.dp
import com.jainkundali.app.ui.i18n.Text
import com.jainkundali.app.update.AppUpdater
import com.jainkundali.app.update.UpdateState
import kotlinx.coroutines.CoroutineScope
import kotlinx.coroutines.launch

/** Everything the updater has to say, over whichever screen is open. */
@Composable
fun UpdateDialog(updater: AppUpdater, scope: CoroutineScope) {
    val state by updater.state.collectAsState()
    when (val s = state) {
        is UpdateState.Available -> AlertDialog(
            onDismissRequest = updater::dismiss,
            title = { Text("नया संस्करण ${s.release.version} उपलब्ध है") },
            text = {
                Column(Modifier.heightIn(max = 320.dp).verticalScroll(rememberScrollState())) {
                    Text("इसे यहीं से डाउनलोड करके इंस्टॉल किया जा सकता है। आपकी प्रोफ़ाइलें और जाप का लेखा बना रहेगा।")
                    if (s.release.sizeBytes > 0) Text("आकार: ${s.release.sizeBytes / 1_000_000} MB", modifier = Modifier.padding(top = 8.dp))
                    if (s.release.notes.isNotBlank()) androidx.compose.material3.Text(
                        s.release.notes.replace(Regex("[#*`]+"), "").trim(),
                        modifier = Modifier.padding(top = 12.dp), style = MaterialTheme.typography.bodySmall
                    )
                }
            },
            confirmButton = { Button(onClick = { scope.launch { updater.download(s.release) } }) { Text("अपडेट करें") } },
            dismissButton = { TextButton(onClick = updater::dismiss) { Text("बाद में") } }
        )
        is UpdateState.Downloading -> AlertDialog(
            onDismissRequest = {},
            title = { Text("डाउनलोड हो रहा है") },
            text = {
                Column {
                    @Suppress("DEPRECATION")
                    LinearProgressIndicator(progress = s.percent / 100f, modifier = Modifier.fillMaxWidth())
                    androidx.compose.material3.Text("${s.percent}%", modifier = Modifier.padding(top = 8.dp))
                }
            },
            confirmButton = {}
        )
        is UpdateState.Ready -> AlertDialog(
            onDismissRequest = updater::dismiss,
            title = { Text("संस्करण ${s.version} तैयार है") },
            text = { Text("पहली बार Android इस ऐप को इंस्टॉल की अनुमति देने को कहेगा। अनुमति देकर यहाँ लौटें और फिर दबाएँ।") },
            confirmButton = { Button(onClick = { updater.install(s.apk) }) { Text("इंस्टॉल करें") } },
            dismissButton = { TextButton(onClick = updater::dismiss) { Text("बाद में") } }
        )
        is UpdateState.Failed -> AlertDialog(
            onDismissRequest = updater::dismiss,
            title = { Text("अपडेट नहीं हुआ") },
            text = { Text(s.reason) },
            confirmButton = { TextButton(onClick = updater::dismiss) { Text("ठीक है") } }
        )
        else -> Unit
    }
}
