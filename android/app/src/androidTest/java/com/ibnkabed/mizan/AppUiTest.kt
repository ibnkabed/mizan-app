package com.ibnkabed.mizan

import android.content.Intent
import android.graphics.Bitmap
import androidx.test.core.app.ActivityScenario
import androidx.test.ext.junit.runners.AndroidJUnit4
import androidx.test.platform.app.InstrumentationRegistry
import org.junit.Assert.assertEquals
import org.junit.Assert.assertTrue
import org.junit.Test
import org.junit.runner.RunWith
import java.io.File
import java.util.concurrent.CountDownLatch
import java.util.concurrent.TimeUnit

/**
 * Walks Mizan in the emulator: the three sections in English, adding an expense, ticking a task, the language switch
 * to Arabic, and a restart that must keep the language and the changes. Each step is kept as a screenshot in the
 * app's files folder (`.github/workflows/android.yml` pulls them).
 */
@RunWith(AndroidJUnit4::class)
class AppUiTest {
    private val inst = InstrumentationRegistry.getInstrumentation()

    private fun shot(name: String) {
        Thread.sleep(700)
        val bmp = inst.uiAutomation.takeScreenshot() ?: return
        val dir = File(inst.targetContext.getExternalFilesDir(null), "uitest").apply { mkdirs() }
        File(dir, "$name.png").outputStream().use { bmp.compress(Bitmap.CompressFormat.PNG, 100, it) }
    }

    /** Runs JavaScript in the page and returns its result as JSON text. */
    private fun js(scenario: ActivityScenario<MainActivity>, code: String): String {
        var out = ""
        val done = CountDownLatch(1)
        scenario.onActivity { it.web.evaluateJavascript(code) { r -> out = r ?: ""; done.countDown() } }
        done.await(10, TimeUnit.SECONDS)
        return out
    }

    private fun waitFor(scenario: ActivityScenario<MainActivity>, text: String) {
        val end = System.currentTimeMillis() + 30_000
        while (System.currentTimeMillis() < end) {
            if (js(scenario, "document.body && document.body.innerText.includes(${quote(text)})") == "true") return
            Thread.sleep(300)
        }
        throw AssertionError("the page never showed: $text")
    }

    private fun quote(s: String) = "\"" + s.replace("\\", "\\\\").replace("\"", "\\\"") + "\""

    /** Clicks the first button whose text is exactly this. */
    private fun tap(scenario: ActivityScenario<MainActivity>, label: String) {
        val r = js(scenario, "(() => { const b = [...document.querySelectorAll('button')].find(x => x.innerText.trim() === ${quote(label)}); if (!b) return false; b.click(); return true; })()")
        assertEquals("button $label", "true", r)
    }

    private fun start(reset: Boolean): ActivityScenario<MainActivity> {
        val intent = Intent(inst.targetContext, MainActivity::class.java).putExtra("reset", reset)
        return ActivityScenario.launch(intent)
    }

    @Test
    fun englishThenArabic() {
        var s = start(reset = true)
        js(s, "localStorage.clear()")
        s.close()
        s = start(reset = true)
        waitFor(s, "Monthly Budget")
        waitFor(s, "10,500")
        shot("en-01-income")

        tap(s, "Expenses"); waitFor(s, "Groceries"); shot("en-02-expenses")
        tap(s, "+ Expense"); waitFor(s, "New expense"); shot("en-03-expense-added")

        // ▼ in the margin row sends part of the margin (1,300) to the surplus.
        assertEquals("true", js(s, "(() => { document.querySelector('#expenseRows .flow.out i').click(); const n = document.querySelector('#expenseRows .flow.out .flow-n'); n.textContent = '400'; n.dispatchEvent(new Event('input', { bubbles: true })); n.blur(); return true; })()"))
        waitFor(s, "+400")
        assertEquals("\"900\"", js(s, "document.querySelector('#expenseRows .row.computed .amt').textContent"))
        shot("en-03b-margin-sent")

        tap(s, "Tasks"); waitFor(s, "Car maintenance")
        assertEquals("true", js(s, "(() => { document.querySelector('#groupsWrap .tick').click(); return true; })()"))
        waitFor(s, "4,900")
        shot("en-04-tasks")

        tap(s, "العربية"); waitFor(s, "الميزانية الشهرية"); waitFor(s, "صيانة السيارة"); shot("ar-01-tasks")
        tap(s, "المصروفات"); waitFor(s, "المقاضي"); shot("ar-02-expenses")
        tap(s, "صافي الدخل"); waitFor(s, "الراتب"); shot("ar-03-income")
        js(s, "window.mizanFlush()")
        s.close()

        // A restart keeps the language and the changes (the activity's saved state).
        s = start(reset = false)
        waitFor(s, "الميزانية الشهرية")
        tap(s, "المهام")
        waitFor(s, "4,900")
        assertTrue(js(s, "document.documentElement.dir") == "\"rtl\"")
        shot("ar-04-after-restart")
        s.close()
    }

    /** The app video's screens, taken here so every build has fresh ones. Nothing is saved while they show. */
    @Test
    fun videoScenes() {
        val s = start(reset = true)
        waitFor(s, "10,500")
        for (scene in listOf("income", "savings", "savings-add", "expenses", "support", "transfers", "tasks", "ar-income", "ar-savings", "ar-expenses", "ar-support", "ar-transfers", "ar-tasks")) {
            assertEquals("scene $scene", "true", js(s, "window.mizanDemo(${quote(scene)})"))
            Thread.sleep(800)
            shot("video-$scene")
        }
        s.close()
    }
}
