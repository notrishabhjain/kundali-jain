package com.jainkundali.app.ui.web

import android.annotation.SuppressLint
import android.app.Activity
import android.app.AlertDialog
import android.content.Intent
import android.net.Uri
import android.util.Base64
import android.util.Log
import android.view.ViewGroup
import android.webkit.JavascriptInterface
import android.webkit.JsResult
import android.webkit.WebChromeClient
import android.webkit.WebResourceRequest
import android.webkit.WebView
import android.webkit.WebViewClient
import android.widget.FrameLayout
import android.widget.Toast
import androidx.activity.compose.BackHandler
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.runtime.Composable
import androidx.compose.ui.Modifier
import androidx.compose.ui.viewinterop.AndroidView
import androidx.core.content.FileProvider
import androidx.webkit.WebViewAssetLoader
import com.jainkundali.app.data.entities.ProfileEntity
import com.jainkundali.app.di.AppContainer
import com.jainkundali.app.ui.i18n.translate
import kotlinx.coroutines.CoroutineScope
import kotlinx.coroutines.flow.first
import kotlinx.coroutines.launch
import org.json.JSONObject
import java.io.File
import java.io.FileOutputStream

private const val HOST = "appassets.androidplatform.net"
private const val HOME = "https://$HOST/assets/www/index.html"

/**
 * The kundali screens, the same ones as on the web, served from files inside the APK
 * (`npm run build:android`). One engine and one design for both platforms, offline.
 * The other side of the bridge is src/lib/native.ts.
 */
class KundaliWeb(
    private val activity: Activity,
    private val container: AppContainer,
    private val scope: CoroutineScope,
) {
    var openTools: () -> Unit = {}

    @Volatile var lang = "hi"
    @Volatile private var dark = false
    @Volatile private var pendingProfile = ""

    val view: WebView by lazy { createView() }

    /** Loads the screens once the saved choices are known. */
    suspend fun start() {
        if (view.url != null) return
        lang = container.appPreferences.language.first()
        dark = container.appPreferences.isDarkMode.first()
        // Someone who made a kundali in an older version keeps seeing it.
        if (!container.appPreferences.webHasProfile.first()) {
            container.appPreferences.selectedProfileId.first()
                ?.let { runCatching { container.profileRepository.getById(it) }.getOrNull() }
                ?.let { pendingProfile = it.toJson() }
            container.appPreferences.setWebHasProfile()
        }
        view.loadUrl(HOME)
    }

    fun setDark(on: Boolean) {
        dark = on
        view.evaluateJavascript("document.documentElement.classList.toggle('dark', $on)", null)
    }

    fun changeLanguage(next: String) {
        lang = next
        view.evaluateJavascript("localStorage.setItem('jain_kundali_lang', '${if (next == "en") "en" else "hi"}'); location.reload()", null)
    }

    fun showProfile(profile: ProfileEntity) {
        pendingProfile = profile.toJson()
        view.reload()
    }

    /** An empty birth form. */
    fun clearProfile() {
        view.evaluateJavascript("localStorage.removeItem('jain_kundali_profile'); location.reload()", null)
    }

    fun back(leave: () -> Unit) {
        view.evaluateJavascript("!!(window.jainBack && window.jainBack())") { used -> if (used != "true") leave() }
    }

    @SuppressLint("SetJavaScriptEnabled")
    private fun createView(): WebView {
        val assets = WebViewAssetLoader.Builder()
            .setDomain(HOST)
            .addPathHandler("/assets/", WebViewAssetLoader.AssetsPathHandler(activity))
            .build()
        return WebView(activity).apply {
            layoutParams = FrameLayout.LayoutParams(ViewGroup.LayoutParams.MATCH_PARENT, ViewGroup.LayoutParams.MATCH_PARENT)
            settings.javaScriptEnabled = true
            settings.domStorageEnabled = true
            settings.allowFileAccess = false
            settings.allowContentAccess = false
            addJavascriptInterface(Bridge(), "JainNative")
            webViewClient = object : WebViewClient() {
                override fun shouldInterceptRequest(view: WebView, request: WebResourceRequest) =
                    assets.shouldInterceptRequest(request.url)

                // Only our own files open here, since the page can reach the bridge.
                override fun shouldOverrideUrlLoading(view: WebView, request: WebResourceRequest): Boolean {
                    if (request.url.host == HOST) return false
                    runCatching { activity.startActivity(Intent(Intent.ACTION_VIEW, request.url)) }
                    return true
                }
            }
            webChromeClient = object : WebChromeClient() {
                override fun onJsAlert(view: WebView, url: String, message: String, result: JsResult): Boolean {
                    AlertDialog.Builder(activity).setMessage(message)
                        .setPositiveButton(say("ठीक है")) { _, _ -> result.confirm() }
                        .setOnCancelListener { result.cancel() }.show()
                    return true
                }

                override fun onJsConfirm(view: WebView, url: String, message: String, result: JsResult): Boolean {
                    AlertDialog.Builder(activity).setMessage(message)
                        .setPositiveButton(say("ठीक है")) { _, _ -> result.confirm() }
                        .setNegativeButton(say("रद्द करें")) { _, _ -> result.cancel() }
                        .setOnCancelListener { result.cancel() }.show()
                    return true
                }
            }
        }
    }

    private fun say(hi: String) = translate(hi, lang)

    /** Called from the page, on a background thread. */
    private inner class Bridge {
        private val part = File(activity.cacheDir, "pdfs/part.tmp")

        @JavascriptInterface
        fun takeProfile(): String = pendingProfile.also { pendingProfile = "" }

        @JavascriptInterface
        fun saveProfile(formJson: String) {
            scope.launch {
                runCatching {
                    val f = JSONObject(formJson)
                    val id = container.profileRepository.upsert(
                        ProfileEntity(
                            name = f.optString("fullName"), dateOfBirth = f.optString("dob"), birthTime = f.optString("time"),
                            birthPlace = f.optString("place"), latitude = f.optString("lat").toDouble(),
                            longitude = f.optString("lng").toDouble(), gender = f.optString("gender"),
                        )
                    )
                    container.appPreferences.setSelectedProfileId(id)
                }.onFailure { Log.e("KundaliWeb", "Saving the profile failed", it) }
            }
        }

        @JavascriptInterface
        fun setLang(next: String) {
            lang = next
            scope.launch { container.appPreferences.setLanguage(next) }
        }

        @JavascriptInterface
        fun isDark(): Boolean = dark

        @JavascriptInterface
        fun openTools() = activity.runOnUiThread { this@KundaliWeb.openTools() }

        /** The report runs to many megabytes, so it arrives in pieces. */
        @JavascriptInterface
        fun pdfPart(base64: String, first: Boolean) {
            part.parentFile?.mkdirs()
            FileOutputStream(part, !first).use { it.write(Base64.decode(base64, Base64.DEFAULT)) }
        }

        @JavascriptInterface
        fun savePdf(name: String) {
            val file = File(part.parentFile, name.replace(Regex("[/\\\\]"), "_"))
            val ready = part.renameTo(file)
            activity.runOnUiThread { if (ready) offerPdf(file) else Toast.makeText(activity, say("PDF सहेजा नहीं जा सका"), Toast.LENGTH_LONG).show() }
        }
    }

    private fun offerPdf(file: File) {
        val uri: Uri = FileProvider.getUriForFile(activity, "${activity.packageName}.fileprovider", file)
        fun send(intent: Intent) = runCatching {
            activity.startActivity(Intent.createChooser(intent.addFlags(Intent.FLAG_GRANT_READ_URI_PERMISSION), null))
        }
        AlertDialog.Builder(activity)
            .setTitle(say("PDF तैयार है"))
            .setPositiveButton(say("खोलें")) { _, _ -> send(Intent(Intent.ACTION_VIEW).setDataAndType(uri, "application/pdf")) }
            .setNeutralButton(say("भेजें या सहेजें")) { _, _ ->
                val share = Intent(Intent.ACTION_SEND).setType("application/pdf").putExtra(Intent.EXTRA_STREAM, uri)
                share.clipData = android.content.ClipData.newRawUri(null, uri)
                send(share)
            }
            .setNegativeButton(say("बंद करें"), null)
            .show()
    }
}

private fun ProfileEntity.toJson(): String = JSONObject()
    .put("fullName", name).put("dob", dateOfBirth).put("time", birthTime).put("place", birthPlace)
    .put("lat", latitude.toString()).put("lng", longitude.toString()).put("gender", gender).toString()

@Composable
fun KundaliWebScreen(web: KundaliWeb, onLeave: () -> Unit) {
    BackHandler { web.back(onLeave) }
    AndroidView(
        modifier = Modifier.fillMaxSize(),
        factory = {
            // The same view is kept while other screens are open; it can have one parent.
            (web.view.parent as? ViewGroup)?.removeView(web.view)
            web.view
        }
    )
}
