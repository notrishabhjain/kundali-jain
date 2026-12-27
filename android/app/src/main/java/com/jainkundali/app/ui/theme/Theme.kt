package com.jainkundali.app.ui.theme

import android.app.Activity
import androidx.compose.foundation.isSystemInDarkTheme
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.darkColorScheme
import androidx.compose.material3.lightColorScheme
import androidx.compose.runtime.Composable
import androidx.compose.runtime.SideEffect
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.graphics.toArgb
import androidx.compose.ui.platform.LocalView
import androidx.core.view.WindowCompat

private val LightColorScheme = lightColorScheme(
    primary = Maroon, onPrimary = Color.White,
    primaryContainer = MaroonSoft, onPrimaryContainer = Maroon,
    secondary = Maroon, onSecondary = Color.White,
    secondaryContainer = MaroonSoft, onSecondaryContainer = Maroon,
    tertiary = Maroon, onTertiary = Color.White,
    background = Paper, onBackground = Ink,
    surface = Color.White, onSurface = Ink,
    surfaceVariant = Sand, onSurfaceVariant = InkSoft,
    outline = Color(0xFF8A7D6C), outlineVariant = Line,
    error = Color(0xFFA4261D), onError = Color.White,
)

private val DarkColorScheme = darkColorScheme(
    primary = NightMaroon, onPrimary = Color(0xFF3A120A),
    primaryContainer = NightMaroonDeep, onPrimaryContainer = Color(0xFFFFDCCF),
    secondary = NightMaroon, onSecondary = Color(0xFF3A120A),
    secondaryContainer = NightMaroonDeep, onSecondaryContainer = Color(0xFFFFDCCF),
    tertiary = NightMaroon, onTertiary = Color(0xFF3A120A),
    background = NightPaper, onBackground = NightInk,
    surface = NightCard, onSurface = NightInk,
    surfaceVariant = Color(0xFF332A21), onSurfaceVariant = NightInkSoft,
    outline = Color(0xFF9A8C7B), outlineVariant = NightLine,
    error = Color(0xFFFFB4A9), onError = Color(0xFF690003),
)

@Composable
fun JainKundaliTheme(
    darkTheme: Boolean = isSystemInDarkTheme(),
    content: @Composable () -> Unit
) {
    val colorScheme = if (darkTheme) DarkColorScheme else LightColorScheme

    val view = LocalView.current
    if (!view.isInEditMode) {
        SideEffect {
            val window = (view.context as Activity).window
            window.statusBarColor = colorScheme.background.toArgb()
            window.navigationBarColor = colorScheme.background.toArgb()
            WindowCompat.getInsetsController(window, view).apply {
                isAppearanceLightStatusBars = !darkTheme
                isAppearanceLightNavigationBars = !darkTheme
            }
        }
    }

    MaterialTheme(colorScheme = colorScheme, typography = Typography, content = content)
}
