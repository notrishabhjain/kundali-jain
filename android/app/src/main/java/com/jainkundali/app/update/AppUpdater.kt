package com.jainkundali.app.update

import android.content.Context
import android.content.Intent
import android.content.pm.PackageInfo
import android.content.pm.PackageManager
import android.net.Uri
import android.provider.Settings
import android.util.Log
import androidx.core.content.FileProvider
import androidx.core.content.pm.PackageInfoCompat
import com.jainkundali.app.BuildConfig
import com.jainkundali.app.data.preferences.AppPreferences
import com.jainkundali.app.domain.update.Release
import com.jainkundali.app.domain.update.Versions
import kotlinx.coroutines.Dispatchers
import kotlinx.coroutines.flow.MutableStateFlow
import kotlinx.coroutines.flow.StateFlow
import kotlinx.coroutines.flow.first
import kotlinx.coroutines.withContext
import org.json.JSONObject
import java.io.File
import java.net.HttpURLConnection
import java.net.URL
import java.security.MessageDigest

sealed interface UpdateState {
    data object Idle : UpdateState
    data object Checking : UpdateState
    data object UpToDate : UpdateState
    data class Available(val release: Release) : UpdateState
    data class Downloading(val percent: Int) : UpdateState
    data class Ready(val apk: File, val version: String) : UpdateState
    /** @param reason a Hindi sentence for the screen */
    data class Failed(val reason: String) : UpdateState
}

/**
 * Finds a newer release on GitHub, downloads it, and hands it to Android's installer.
 * Android asks the person before anything is installed. The file is offered only if its
 * checksum matches the release and it is this app, newer, and signed with the same key.
 */
class AppUpdater(private val context: Context, private val preferences: AppPreferences) {
    private val _state = MutableStateFlow<UpdateState>(UpdateState.Idle)
    val state: StateFlow<UpdateState> = _state

    /** At start-up: at most once a day, and silent unless there is something new. */
    suspend fun checkQuietly() {
        val now = System.currentTimeMillis()
        if (now - preferences.lastUpdateCheck.first() < DAY_MS) return
        if (_state.value != UpdateState.Idle) return
        runCatching { latest() }.onSuccess { r ->
            preferences.setLastUpdateCheck(now)
            if (r != null && _state.value == UpdateState.Idle) _state.value = UpdateState.Available(r)
        }
    }

    suspend fun check() {
        if (_state.value is UpdateState.Downloading || _state.value == UpdateState.Checking) return
        _state.value = UpdateState.Checking
        _state.value = try {
            val r = latest()
            preferences.setLastUpdateCheck(System.currentTimeMillis())
            if (r != null) UpdateState.Available(r) else UpdateState.UpToDate
        } catch (e: Exception) {
            Log.w(TAG, "Update check failed", e)
            UpdateState.Failed("नए संस्करण की जाँच नहीं हो सकी। इंटरनेट देखकर फिर प्रयास करें।")
        }
    }

    fun dismiss() {
        if (_state.value !is UpdateState.Downloading) _state.value = UpdateState.Idle
    }

    suspend fun download(release: Release) {
        if (_state.value is UpdateState.Downloading) return
        _state.value = UpdateState.Downloading(0)
        _state.value = try {
            withContext(Dispatchers.IO) { fetchAndVerify(release) }
        } catch (e: Exception) {
            Log.w(TAG, "Update download failed", e)
            UpdateState.Failed("डाउनलोड पूरा नहीं हुआ। इंटरनेट देखकर फिर प्रयास करें।")
        }
    }

    /** Opens Android's installer, or first the setting that lets this app ask for it. */
    fun install(apk: File) {
        val intent = if (!context.packageManager.canRequestPackageInstalls()) {
            Intent(Settings.ACTION_MANAGE_UNKNOWN_APP_SOURCES, Uri.parse("package:${context.packageName}"))
        } else {
            Intent(Intent.ACTION_VIEW)
                .setDataAndType(FileProvider.getUriForFile(context, "${context.packageName}.fileprovider", apk), "application/vnd.android.package-archive")
                .addFlags(Intent.FLAG_GRANT_READ_URI_PERMISSION)
        }
        runCatching { context.startActivity(intent.addFlags(Intent.FLAG_ACTIVITY_NEW_TASK)) }
            .onFailure { _state.value = UpdateState.Failed("इंस्टॉलर नहीं खुल सका।") }
    }

    private suspend fun latest(): Release? = withContext(Dispatchers.IO) {
        val json = JSONObject(open(LATEST).run { try { inputStream.bufferedReader().readText() } finally { disconnect() } })
        val version = json.getString("tag_name").removePrefix("v")
        if (!Versions.isNewer(version, BuildConfig.VERSION_NAME)) return@withContext null
        val assets = json.getJSONArray("assets").let { a -> (0 until a.length()).map { a.getJSONObject(it) } }
        val apk = assets.firstOrNull { it.getString("name").endsWith(".apk") } ?: return@withContext null
        val url = apk.getString("browser_download_url")
        if (!url.startsWith(DOWNLOADS)) return@withContext null
        val sum = Versions.sha256(apk.optString("digest")) ?: assets
            .firstOrNull { it.getString("name") == apk.getString("name") + ".sha256" }
            ?.getString("browser_download_url")?.takeIf { it.startsWith(DOWNLOADS) }
            ?.let { u -> Versions.sha256(open(u).run { try { inputStream.bufferedReader().readText() } finally { disconnect() } }) }
        Release(version, json.optString("body"), url, sum, apk.optLong("size"))
    }

    private fun fetchAndVerify(release: Release): UpdateState {
        val expected = release.sha256
            ?: return UpdateState.Failed("इस संस्करण की जाँच-संख्या नहीं मिली, इसलिए इसे इंस्टॉल नहीं किया गया।")
        val dir = File(context.cacheDir, "updates").apply { deleteRecursively(); mkdirs() }
        val apk = File(dir, "JainKundali-${release.version}.apk")
        val digest = MessageDigest.getInstance("SHA-256")
        val connection = open(release.apkUrl)
        try {
            val total = connection.contentLengthLong.takeIf { it > 0 } ?: release.sizeBytes
            var done = 0L
            connection.inputStream.use { input ->
                apk.outputStream().use { output ->
                    val buffer = ByteArray(64 * 1024)
                    while (true) {
                        val n = input.read(buffer)
                        if (n < 0) break
                        output.write(buffer, 0, n)
                        digest.update(buffer, 0, n)
                        done += n
                        if (total > 0) _state.value = UpdateState.Downloading((done * 100 / total).toInt().coerceIn(0, 100))
                    }
                }
            }
        } finally {
            connection.disconnect()
        }
        val actual = digest.digest().joinToString("") { "%02x".format(it) }
        if (actual != expected) {
            apk.delete()
            return UpdateState.Failed("डाउनलोड की गई फ़ाइल सही नहीं निकली। फिर प्रयास करें।")
        }
        val installed = context.packageManager.getPackageInfo(context.packageName, SIGNATURES)
        val offered = context.packageManager.getPackageArchiveInfo(apk.path, SIGNATURES)
        if (offered == null || offered.packageName != context.packageName ||
            PackageInfoCompat.getLongVersionCode(offered) <= PackageInfoCompat.getLongVersionCode(installed)
        ) {
            apk.delete()
            return UpdateState.Failed("यह फ़ाइल इस ऐप का नया संस्करण नहीं है।")
        }
        if (signers(offered) != signers(installed)) {
            apk.delete()
            return UpdateState.Failed("यह संस्करण दूसरी कुंजी से बना है। इसे एक बार पुराना ऐप हटाकर इंस्टॉल करना होगा; उसके बाद अपडेट सीधे ऐप से होंगे।")
        }
        return UpdateState.Ready(apk, release.version)
    }

    @Suppress("DEPRECATION")
    private fun signers(info: PackageInfo): Set<String> = info.signatures.orEmpty().map { it.toCharsString() }.toSet()

    private fun open(url: String): HttpURLConnection {
        val c = URL(url).openConnection() as HttpURLConnection
        c.connectTimeout = 15_000
        c.readTimeout = 30_000
        c.setRequestProperty("User-Agent", "android-app")
        c.setRequestProperty("Accept", if (url == LATEST) "application/vnd.github+json" else "application/octet-stream")
        if (c.responseCode != 200) throw java.io.IOException("HTTP ${c.responseCode}").also { c.disconnect() }
        return c
    }

    private companion object {
        const val TAG = "AppUpdater"
        const val DAY_MS = 24L * 60 * 60 * 1000
        const val LATEST = "https://api.github.com/repos/notrishabhjain/kundali-jain/releases/latest"
        const val DOWNLOADS = "https://github.com/notrishabhjain/kundali-jain/releases/download/"

        // GET_SIGNING_CERTIFICATES needs API 28 and is unreliable for files; minSdk is 26.
        @Suppress("DEPRECATION")
        const val SIGNATURES = PackageManager.GET_SIGNATURES
    }
}
