package com.jainkundali.app.ui.theme

import androidx.compose.material3.Typography
import androidx.compose.ui.text.TextStyle
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.unit.sp

// Devanagari carries marks above and below the line, so the lines sit further
// apart than Material's Latin defaults, and nothing is smaller than 13sp.
private fun style(size: Int, line: Int, weight: FontWeight = FontWeight.Normal) =
    TextStyle(fontWeight = weight, fontSize = size.sp, lineHeight = line.sp)

val Typography = Typography(
    headlineLarge = style(28, 40, FontWeight.Bold),
    headlineMedium = style(24, 36, FontWeight.Bold),
    headlineSmall = style(22, 32, FontWeight.Bold),
    titleLarge = style(20, 30, FontWeight.SemiBold),
    titleMedium = style(17, 26, FontWeight.SemiBold),
    titleSmall = style(15, 24, FontWeight.SemiBold),
    bodyLarge = style(17, 28),
    bodyMedium = style(16, 26),
    bodySmall = style(14, 23),
    labelLarge = style(15, 22, FontWeight.Medium),
    labelMedium = style(14, 21, FontWeight.Medium),
    labelSmall = style(13, 19, FontWeight.Medium),
)
