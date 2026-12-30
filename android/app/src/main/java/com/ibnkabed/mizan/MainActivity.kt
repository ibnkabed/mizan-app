// Mizan — a monthly budget in English and Arabic. Copyright (c) 2026 IbnKabed. MIT License.
//
// The app is the shared page (web/ in this repository, the same page the iPhone app shows) inside a WebView.
// Everything stays on the phone: the page hands its state to this activity, which keeps it in the app's private
// files and gives it back at the next start. There is no network access, account or analytics.
package com.ibnkabed.mizan

import android.annotation.SuppressLint
import android.content.Intent
import android.graphics.Color
import android.net.Uri
import android.os.Build
import android.os.Bundle
import android.webkit.JavascriptInterface
import android.webkit.ValueCallback
import android.webkit.WebChromeClient
import android.webkit.WebResourceRequest
import android.webkit.WebView
import android.webkit.WebViewClient
import androidx.activity.ComponentActivity
import androidx.activity.result.contract.ActivityResultContracts
import androidx.core.view.ViewCompat
import androidx.core.view.WindowCompat
import androidx.core.view.WindowInsetsCompat
import java.io.File

class MainActivity : ComponentActivity() {
    lateinit var web: WebView
        private set

    private val stateFile by lazy { File(filesDir, "state.json") }
    private var pendingExport: String? = null
    private var pendingChooser: ValueCallback<Array<Uri>>? = null

    /** A backup is written where the user picks (Downloads, Drive, ...). */
    private val exportLauncher = registerForActivityResult(ActivityResultContracts.CreateDocument("application/json")) { uri ->
        val text = pendingExport
        pendingExport = null
        if (uri != null && text != null) contentResolver.openOutputStream(uri)?.use { it.write(text.toByteArray()) }
    }

    /** The page's «Import» opens the system file picker. */
    private val importLauncher = registerForActivityResult(ActivityResultContracts.GetContent()) { uri ->
        pendingChooser?.onReceiveValue(if (uri != null) arrayOf(uri) else null)
        pendingChooser = null
    }

    inner class Bridge {
        @JavascriptInterface fun load(): String = if (stateFile.exists()) stateFile.readText() else ""

        @JavascriptInterface fun version(): String = BuildConfig.VERSION_NAME

        @JavascriptInterface fun system(): String = if (Build.MANUFACTURER.equals("HUAWEI", true)) "huawei" else "android"

        @JavascriptInterface fun save(text: String) {
            val tmp = File(filesDir, "state.json.tmp")
            tmp.writeText(text)
            tmp.renameTo(stateFile)
        }

        @JavascriptInterface fun exportFile(name: String, text: String) {
            runOnUiThread {
                pendingExport = text
                exportLauncher.launch(name)
            }
        }
    }

    @SuppressLint("SetJavaScriptEnabled")
    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        // The UI tests start from the first budget every time.
        if (intent.getBooleanExtra("reset", false)) stateFile.delete()

        val background = Color.rgb(11, 17, 20)
        WindowCompat.setDecorFitsSystemWindows(window, false)
        window.decorView.setBackgroundColor(background)
        web = WebView(this).apply {
            setBackgroundColor(background)
            settings.javaScriptEnabled = true
            settings.domStorageEnabled = true
            settings.allowFileAccess = false
            settings.allowContentAccess = true
            addJavascriptInterface(Bridge(), "MizanAndroid")
            webViewClient = object : WebViewClient() {
                // The page is local: nothing else loads inside the app. Its one link, the support page, opens in the browser.
                override fun shouldOverrideUrlLoading(view: WebView, request: WebResourceRequest): Boolean {
                    if (request.url.scheme == "file") return false
                    if (request.url.scheme == "https") runCatching { startActivity(Intent(Intent.ACTION_VIEW, request.url)) }
                    return true
                }
            }
            webChromeClient = object : WebChromeClient() {
                override fun onShowFileChooser(view: WebView, callback: ValueCallback<Array<Uri>>, params: FileChooserParams): Boolean {
                    pendingChooser?.onReceiveValue(null)
                    pendingChooser = callback
                    importLauncher.launch("*/*")
                    return true
                }
            }
        }
        // A WebView ignores its own padding, so a frame around it keeps the page clear of the status bar and the navigation bar.
        val root = android.widget.FrameLayout(this).apply {
            setBackgroundColor(android.graphics.Color.parseColor("#0b1114"))
            addView(web, android.widget.FrameLayout.LayoutParams(-1, -1))
        }
        setContentView(root)
        ViewCompat.setOnApplyWindowInsetsListener(root) { v, insets ->
            val bars = insets.getInsets(WindowInsetsCompat.Type.systemBars() or WindowInsetsCompat.Type.displayCutout() or WindowInsetsCompat.Type.ime())
            v.setPadding(bars.left, bars.top, bars.right, bars.bottom)
            WindowInsetsCompat.CONSUMED
        }
        WindowCompat.getInsetsController(window, web).apply {
            isAppearanceLightStatusBars = false
            isAppearanceLightNavigationBars = false
        }
        web.loadUrl("file:///android_asset/index.html")
    }

    override fun onPause() {
        // Write any change the page is still holding.
        web.evaluateJavascript("window.mizanFlush && window.mizanFlush()", null)
        super.onPause()
    }
}
