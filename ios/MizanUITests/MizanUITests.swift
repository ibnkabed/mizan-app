import XCTest

/// Walks Mizan in the simulator: the three sections in English, adding an expense, ticking a task, the archive,
/// then the same in Arabic after the language switch, and a restart that must keep the language and the changes.
/// Each step is kept as a screenshot in the result bundle (.github/workflows/simulator-test.yml exports them).
final class MizanUITests: XCTestCase {
    let app = XCUIApplication()

    override func setUp() {
        continueAfterFailure = false
    }

    private func shot(_ name: String) {
        let a = XCTAttachment(screenshot: app.screenshot())
        a.name = name
        a.lifetime = .keepAlways
        add(a)
    }

    private func button(_ label: String) -> XCUIElement {
        let b = app.webViews.buttons[label].firstMatch
        XCTAssertTrue(b.waitForExistence(timeout: 15), "button \(label)")
        return b
    }

    private func text(_ value: String, timeout: TimeInterval = 10) -> Bool {
        app.webViews.staticTexts[value].firstMatch.waitForExistence(timeout: timeout)
    }

    /// The section bar stays whole at the bottom of the screen, whatever the page does.
    private func checkBar(_ tab: String, _ when: String) {
        let f = button(tab).frame, screen = app.frame
        XCTAssertGreaterThanOrEqual(f.minX, 0, "the page is not enlarged and the bar is not cut: \(when)")
        XCTAssertGreaterThan(f.maxY, screen.maxY - 60, "the bar is at the bottom: \(when)")
        XCTAssertLessThanOrEqual(f.maxY, screen.maxY + 1, "the bar is inside the screen: \(when)")
    }

    /// A new user finds named rows in every section, with every amount zero.
    func test0_FirstRun() {
        app.launchArguments = ["--reset", "-AppleLanguages", "(ar)", "-AppleLocale", "ar_SA"]
        app.launch()
        XCTAssertTrue(text("الميزانية الشهرية", timeout: 30), "the page loads in Arabic")
        XCTAssertTrue(text("الراتب"))
        XCTAssertFalse(app.webViews.staticTexts["10,500"].exists, "no sample amounts")
        checkBar("الدخل والادخار", "first run")
        shot("first-ar-01-income")
        app.webViews.firstMatch.swipeUp()
        checkBar("الدخل والادخار", "after scrolling")
        shot("first-ar-02-savings")
        button("المصروفات").tap()
        XCTAssertTrue(text("مصروف يومي"))
        shot("first-ar-03-expenses")
        button("المهام").tap()
        XCTAssertTrue(text("صيانة السيارة"))
        shot("first-ar-04-tasks")
        XCTAssertTrue(app.webViews.links["الدعم الفني"].firstMatch.exists, "the support link")
    }

    func test1_EnglishThenArabic() {
        app.launchArguments = ["--reset", "--sample", "-AppleLanguages", "(en)", "-AppleLocale", "en_US"]
        app.launch()
        // The first look after a launch waits longer: the simulator runner can be slow to start the page.
        XCTAssertTrue(text("Monthly Budget", timeout: 30), "the page loads in English")
        XCTAssertTrue(text("10,500"), "net income of the sample budget")
        shot("en-01-income")

        button("Expenses").tap()
        XCTAssertTrue(text("Groceries"))
        shot("en-02-expenses")
        button("+ Expense").tap()
        XCTAssertTrue(text("New expense"), "a new expense row")
        shot("en-03-expense-added")

        // ▼ in the margin row sends part of the margin (1,300) to the surplus.
        button("From the margin to the surplus").tap()
        Thread.sleep(forTimeInterval: 1)
        app.typeText("400\n")
        XCTAssertTrue(text("900"), "the margin is lower by what was sent")
        XCTAssertTrue(text("+400"), "the available surplus at the top")
        // iOS enlarges the page when a small field takes the focus: the page must stay whole.
        checkBar("Income & Savings", "after typing")
        shot("en-03b-margin-sent")

        button("Tasks").tap()
        XCTAssertTrue(text("Car maintenance"))
        button("Done").tap()
        XCTAssertTrue(text("4,900"), "ticking Tyres (600) lowers the tasks remaining")
        shot("en-04-tasks")

        button("العربية").tap()
        XCTAssertTrue(text("الميزانية الشهرية"), "the page switches to Arabic")
        XCTAssertTrue(text("صيانة السيارة"), "the sample rows follow the language")
        shot("ar-01-tasks")
        button("المصروفات").tap()
        XCTAssertTrue(text("المقاضي"))
        shot("ar-02-expenses")
        button("الدخل والادخار").tap()
        XCTAssertTrue(text("الراتب"))
        shot("ar-03-income")

        // A restart keeps the language and the changes (the shell's saved state).
        app.terminate()
        app.launchArguments = ["-AppleLanguages", "(en)", "-AppleLocale", "en_US"]
        app.launch()
        XCTAssertTrue(text("الميزانية الشهرية", timeout: 30), "Arabic is kept after a restart")
        button("المهام").tap()
        XCTAssertTrue(text("4,900"), "the ticked task is kept after a restart")
        shot("ar-04-after-restart")
    }

    /// The app video's screens, taken here so every build has fresh ones (the workflow names them video-<scene>.png).
    func test2_VideoScenes() {
        for scene in ["income", "savings", "savings-add", "expenses", "support", "transfers", "tasks", "ar-income", "ar-savings", "ar-expenses", "ar-support", "ar-transfers", "ar-tasks"] {
            app.terminate()
            app.launchArguments = ["--reset", "--demo", scene, "-AppleLanguages", "(en)", "-AppleLocale", "en_US"]
            app.launch()
            XCTAssertTrue(text(scene.hasPrefix("ar-") ? "الميزانية الشهرية" : "Monthly Budget", timeout: 30), "scene \(scene)")
            Thread.sleep(forTimeInterval: 1.5)
            shot("video-\(scene)")
        }
    }
}
