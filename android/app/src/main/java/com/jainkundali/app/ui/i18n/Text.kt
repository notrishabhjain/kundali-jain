package com.jainkundali.app.ui.i18n

import androidx.compose.material3.LocalTextStyle
import androidx.compose.runtime.Composable
import androidx.compose.runtime.staticCompositionLocalOf
import androidx.compose.ui.Modifier
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.text.TextStyle
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.text.style.TextAlign
import androidx.compose.ui.text.style.TextOverflow
import androidx.compose.ui.unit.TextUnit
import com.jainkundali.app.domain.i18n.Translator

/** "hi" or "en". Hindi is the source; English comes from the dictionary the web screens use. */
val LocalLang = staticCompositionLocalOf { "hi" }

fun translate(text: String, lang: String): String =
    if (lang == "en") Translator.english.translate(text) else Translator.toAscii(text)

/** For content descriptions and dialogs. */
@Composable
fun tr(text: String): String = translate(text, LocalLang.current)

/**
 * Text in the chosen language. Screens import this in place of the Material one, so
 * no call site has to remember to translate.
 */
@Composable
fun Text(
    text: String,
    modifier: Modifier = Modifier,
    color: Color = Color.Unspecified,
    fontSize: TextUnit = TextUnit.Unspecified,
    fontWeight: FontWeight? = null,
    textAlign: TextAlign? = null,
    overflow: TextOverflow = TextOverflow.Clip,
    maxLines: Int = Int.MAX_VALUE,
    style: TextStyle = LocalTextStyle.current,
) {
    androidx.compose.material3.Text(
        text = tr(text), modifier = modifier, color = color, fontSize = fontSize, fontWeight = fontWeight,
        textAlign = textAlign, overflow = overflow, maxLines = maxLines, style = style,
    )
}

/** A sacred text, shown as it is recited: in Devanagari, or in Roman letters for an English reader. */
@Composable
fun RecitedText(text: String, modifier: Modifier = Modifier, maxLines: Int = Int.MAX_VALUE, fontWeight: FontWeight? = null, style: TextStyle = LocalTextStyle.current) {
    androidx.compose.material3.Text(
        text = if (LocalLang.current == "en") Translator.romanise(text) else text,
        modifier = modifier, maxLines = maxLines, overflow = TextOverflow.Ellipsis, fontWeight = fontWeight, style = style,
    )
}
