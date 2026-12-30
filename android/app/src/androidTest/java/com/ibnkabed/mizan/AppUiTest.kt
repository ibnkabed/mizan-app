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

    /** A start without anything saved, not even the language. */
    private fun fresh(): ActivityScenario<MainActivity> {
        val s = start(reset = true)
        js(s, "localStorage.clear()")
        s.close()
        return start(reset = true).also { waitFor(it, "Monthly Budget") }
    }

    private fun yes(s: ActivityScenario<MainActivity>, what: String, code: String) = assertEquals(what, "true", js(s, code))

    /** A new user finds named rows in every section with every amount zero, the app's own font and the bar at the bottom. */
    @Test
    fun firstRun() {
        val s = fresh()
        yes(s, "every amount is zero", "[...document.querySelectorAll('.amt,.stat-box b,.unit-n')].every(e => e.textContent === '0')")
        yes(s, "every row has a name and a source", "[...document.querySelectorAll('.name,.g-name,.tag')].every(e => e.textContent.trim())")
        yes(s, "no empty section", "['extraRows','expenseRows','transferRows','paymentRows','groupsWrap'].every(i => document.getElementById(i).children.length > 0)")
        yes(s, "Cairo is loaded from the app", "[...document.fonts].some(f => f.status === 'loaded')")
        yes(s, "the bar fills the bottom", "(() => { const r = document.querySelector('.mobile-tabs').getBoundingClientRect(); return r.left === 0 && Math.abs(r.width - innerWidth) < 1 && Math.abs(r.bottom - innerHeight) < 1; })()")
        yes(s, "the support link", "(() => { const a = document.getElementById('supportLink'); return a.textContent.trim() === 'Support' && a.href === 'https://ibnkabed-support.pages.dev/?app=mizan&v=${BuildConfig.VERSION_NAME}&os=android&lang=en'; })()")
        shot("first-en-01-income")
        tap(s, "العربية"); waitFor(s, "الميزانية الشهرية"); shot("first-ar-01-income")
        tap(s, "المصروفات"); shot("first-ar-02-expenses")
        tap(s, "المهام"); shot("first-ar-03-tasks")
        yes(s, "the support link", "(() => { const a = document.getElementById('supportLink'); return a.textContent.trim() === 'الدعم الفني' && a.href === 'https://ibnkabed-support.pages.dev/?app=mizan&v=${BuildConfig.VERSION_NAME}&os=android&lang=ar'; })()")
        js(s, "document.getElementById('supportLink').scrollIntoView()"); shot("first-ar-04-support")
        s.close()
    }

    /** Deleting a savings row asks, then takes its amount out of the calculations; an expense can be entered by the day. */
    @Test
    fun deleteAndDaily() {
        val s = fresh()
        yes(s, "sample", "window.mizanSample()")
        js(s, "document.querySelector('#monthlySavingsColorField > .x').click()")
        waitFor(s, "leaves the calculations too"); shot("en-05-delete-asks")
        yes(s, "still there", "document.getElementById('kMonthly').textContent === '2,000'")
        js(s, "document.getElementById('confirmOk').click()"); Thread.sleep(400)
        yes(s, "deleted", "document.getElementById('kMonthly').textContent === '0' && document.getElementById('kExp').textContent === '10,500'")
        tap(s, "Expenses")
        Thread.sleep(1200)   // the page settles after a tab; the dot opens on a touch, not on a click event
        js(s, "(() => { const b = document.querySelectorAll('#expenseRows .paint')[1], r = b.getBoundingClientRect(); for (const k of ['pointerdown', 'pointerup']) b.dispatchEvent(new PointerEvent(k, { bubbles: true, cancelable: true, pointerId: 1, button: 0, clientX: r.x + 9, clientY: r.y + 9 })); return true; })()"); shot("en-06-palette")
        yes(s, "the palette offers the daily amount", "!document.getElementById('palette').hidden && !document.querySelector('[data-action=daily]').hidden")
        js(s, "document.querySelector('[data-action=daily]').click()")
        yes(s, "60 a day is 1,800", "(() => { const r = document.querySelectorAll('#expenseRows .row')[1], n = r.querySelector('.unit-n'); n.textContent = '60'; n.dispatchEvent(new Event('input', { bubbles: true })); n.blur(); return r.querySelector('.amt').textContent === '1,800'; })()")
        shot("en-07-daily")
        s.close()
    }

    @Test
    fun englishThenArabic() {
        var s = fresh()
        yes(s, "sample", "window.mizanSample()")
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
        tap(s, "الدخل والادخار"); waitFor(s, "الراتب"); shot("ar-03-income")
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
        val s = fresh()
        for (scene in listOf("income", "savings", "savings-add", "expenses", "support", "transfers", "tasks", "ar-income", "ar-savings", "ar-expenses", "ar-support", "ar-transfers", "ar-tasks")) {
            assertEquals("scene $scene", "true", js(s, "window.mizanDemo(${quote(scene)})"))
            Thread.sleep(800)
            shot("video-$scene")
        }
        s.close()
    }
}
