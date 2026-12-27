package com.jainkundali.app

import android.app.Activity
import androidx.compose.foundation.background
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.safeDrawingPadding
import androidx.compose.material3.MaterialTheme
import androidx.compose.runtime.*
import androidx.compose.ui.Modifier
import androidx.compose.ui.platform.LocalContext
import androidx.navigation.compose.NavHost
import androidx.navigation.compose.composable
import androidx.navigation.compose.rememberNavController
import com.jainkundali.app.ui.components.UpdateDialog
import com.jainkundali.app.ui.i18n.LocalLang
import com.jainkundali.app.ui.screens.*
import com.jainkundali.app.ui.viewmodels.*
import com.jainkundali.app.ui.web.KundaliWeb
import com.jainkundali.app.ui.web.KundaliWebScreen

@Composable
fun JainKundaliApp() {
    val activity = LocalContext.current as Activity
    val container = (activity.application as JainKundaliApplication).container
    val scope = rememberCoroutineScope()

    val web = remember { KundaliWeb(activity, container, scope) }
    val jaapViewModel = remember { JaapViewModel(container.sadhanaRepository) }
    val meditationViewModel = remember { MeditationViewModel(container.sadhanaRepository) }
    val mantraViewModel = remember { MantraViewModel() }
    val profileViewModel = remember { ProfileViewModel(container.profileRepository, container.appPreferences) }
    val anushthaanViewModel = remember { AnushthaanViewModel(container.anushthaanRepository) }

    val lang by container.appPreferences.language.collectAsState(initial = "hi")
    val navController = rememberNavController()
    fun back() { navController.popBackStack() }
    fun toKundali() { navController.popBackStack("kundali", inclusive = false) }

    LaunchedEffect(Unit) {
        web.openTools = { navController.navigate("home") { launchSingleTop = true } }
        web.start()
        container.updater.checkQuietly()
    }
    DisposableEffect(Unit) { onDispose { web.view.destroy() } }

    CompositionLocalProvider(LocalLang provides lang) {
        // Takes the bars and the keyboard out once, for every screen.
        Box(Modifier.fillMaxSize().background(MaterialTheme.colorScheme.background).safeDrawingPadding()) {
            NavHost(navController = navController, startDestination = "kundali") {
                composable("kundali") {
                    KundaliWebScreen(web, onLeave = { activity.moveTaskToBack(true) })
                }
                composable("home") {
                    HomeScreen(onNavigateBack = ::back, onOpen = { navController.navigate(it) })
                }
                composable("mantras") {
                    MantraListScreen(
                        viewModel = mantraViewModel,
                        onNavigateBack = ::back,
                        onStartJaap = { mantra ->
                            jaapViewModel.selectMantra(mantra)
                            navController.navigate("jaap_counter")
                        }
                    )
                }
                composable("jaap_counter") { JaapCounterScreen(viewModel = jaapViewModel, onNavigateBack = ::back) }
                composable("meditation_timer") { MeditationTimerScreen(viewModel = meditationViewModel, onNavigateBack = ::back) }
                composable("anushthaan") {
                    AnushthaanScreen(
                        viewModel = anushthaanViewModel,
                        profileRepository = container.profileRepository,
                        appPreferences = container.appPreferences,
                        onNavigateBack = ::back
                    )
                }
                composable("profiles") {
                    ProfileScreen(
                        viewModel = profileViewModel,
                        onNavigateBack = ::back,
                        onOpenProfile = { web.showProfile(it); toKundali() },
                        onProfileRemoved = { web.clearProfile() },
                        onNewProfile = { web.clearProfile(); toKundali() }
                    )
                }
                composable("settings") {
                    SettingsScreen(
                        appPreferences = container.appPreferences,
                        updater = container.updater,
                        onDarkMode = web::setDark,
                        onLanguage = web::changeLanguage,
                        onNavigateBack = ::back
                    )
                }
                composable("karma_milan") {
                    KarmaMilanScreen(profileRepository = container.profileRepository, onNavigateBack = ::back)
                }
            }
            UpdateDialog(container.updater, scope)
        }
    }
}
