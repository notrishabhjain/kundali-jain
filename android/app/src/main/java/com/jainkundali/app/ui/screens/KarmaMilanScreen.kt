package com.jainkundali.app.ui.screens

import androidx.compose.foundation.layout.*
import androidx.compose.foundation.rememberScrollState
import androidx.compose.foundation.verticalScroll
import androidx.compose.material3.*
import androidx.compose.runtime.*
import androidx.compose.ui.Modifier
import androidx.compose.ui.unit.dp
import com.jainkundali.app.data.entities.ProfileEntity
import com.jainkundali.app.data.repository.ProfileRepository
import com.jainkundali.app.domain.engine.Milan
import com.jainkundali.app.domain.engine.MilanEngine
import com.jainkundali.app.domain.engine.ProfileEngine
import com.jainkundali.app.domain.models.BirthFormData
import com.jainkundali.app.ui.components.Panel
import com.jainkundali.app.ui.components.ScreenBar
import com.jainkundali.app.ui.i18n.Text
import kotlinx.coroutines.Dispatchers
import kotlinx.coroutines.flow.catch
import kotlinx.coroutines.withContext

private fun ProfileEntity.form() = BirthFormData(
    fullName = name, dob = dateOfBirth, time = birthTime, place = birthPlace,
    lat = latitude.toString(), lng = longitude.toString(), gender = gender
)

@Composable
fun KarmaMilanScreen(profileRepository: ProfileRepository, onNavigateBack: () -> Unit) {
    val profilesFlow = remember { profileRepository.allProfiles.catch { emit(emptyList()) } }
    val profiles by profilesFlow.collectAsState(initial = emptyList())
    var first by remember { mutableStateOf<ProfileEntity?>(null) }
    var second by remember { mutableStateOf<ProfileEntity?>(null) }
    var milan by remember { mutableStateOf<Milan?>(null) }

    LaunchedEffect(first, second) {
        val a = first
        val b = second
        milan = if (a == null || b == null) null else withContext(Dispatchers.Default) {
            runCatching { MilanEngine.compare(ProfileEngine.generateUserProfile(a.form()), ProfileEngine.generateUserProfile(b.form())) }.getOrNull()
        }
    }

    Scaffold(topBar = { ScreenBar("कर्म मिलान", onNavigateBack, sources = "milan") }) { padding ->
        Column(
            modifier = Modifier.fillMaxSize().padding(padding).verticalScroll(rememberScrollState()).padding(16.dp),
            verticalArrangement = Arrangement.spacedBy(12.dp)
        ) {
            if (profiles.size < 2) {
                Text("मिलान के लिए कम से कम दो प्रोफ़ाइल बनाएँ।")
                return@Column
            }
            ProfilePicker("प्रथम व्यक्ति", profiles, first) { first = it }
            ProfilePicker("द्वितीय व्यक्ति", profiles, second) { second = it }

            milan?.let { m ->
                Panel(Modifier.fillMaxWidth()) {
                    Text("समानता और अंतर", style = MaterialTheme.typography.titleMedium)
                    m.rows.forEach { row ->
                        Column(Modifier.padding(top = 12.dp)) {
                            Text(row.label, style = MaterialTheme.typography.labelMedium, color = MaterialTheme.colorScheme.onSurfaceVariant)
                            if (row.same) Text("दोनों: ${row.first}") else {
                                Text("प्रथम: ${row.first}")
                                Text("द्वितीय: ${row.second}")
                            }
                        }
                    }
                }
                Panel(Modifier.fillMaxWidth()) {
                    Text("साथ में साधना", style = MaterialTheme.typography.titleMedium)
                    m.sharedSadhana.forEach { Text("• $it", modifier = Modifier.padding(top = 8.dp)) }
                }
                Text(
                    "यहाँ अंक नहीं दिए जाते। किसी संबंध का निर्णय अंकों से नहीं, परस्पर समझ और बड़ों के परामर्श से करें।",
                    style = MaterialTheme.typography.bodySmall, color = MaterialTheme.colorScheme.onSurfaceVariant
                )
            }
        }
    }
}

@Composable
private fun ProfilePicker(label: String, profiles: List<ProfileEntity>, selected: ProfileEntity?, onPick: (ProfileEntity) -> Unit) {
    var open by remember { mutableStateOf(false) }
    Text(label, style = MaterialTheme.typography.labelLarge)
    Box {
        OutlinedButton(onClick = { open = true }, modifier = Modifier.fillMaxWidth()) {
            if (selected == null) Text("प्रोफ़ाइल चुनें") else androidx.compose.material3.Text(selected.name)
        }
        DropdownMenu(expanded = open, onDismissRequest = { open = false }) {
            profiles.forEach { p ->
                DropdownMenuItem(
                    text = { androidx.compose.material3.Text("${p.name}  ${p.dateOfBirth}") },
                    onClick = { onPick(p); open = false }
                )
            }
        }
    }
}
