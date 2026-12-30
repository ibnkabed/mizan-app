// Mizan — a monthly budget in English and Arabic. Copyright (c) 2026 IbnKabed. MIT License.
//
// The app is the shared page in web/ (the same page the Android version shows) inside a WKWebView.
// Everything stays on the phone: the page hands its state to this shell, which keeps it in Application Support
// and gives it back at the next start. There is no network access, account or analytics.

import SwiftUI
import WebKit

@main
struct MizanApp: App {
    @Environment(\.scenePhase) private var phase
    private let store = BudgetStore()

    var body: some Scene {
        WindowGroup {
            BudgetWebView(store: store)
                .ignoresSafeArea()
                .background(Color("LaunchBackground"))
                .preferredColorScheme(.dark)
        }
        .onChange(of: phase) { newPhase in
            if newPhase != .active { store.flush() }
        }
    }
}

/// The saved state: one JSON text in Application Support/Mizan/state.json.
final class BudgetStore {
    weak var webView: WKWebView?

    private var file: URL {
        let base = FileManager.default.urls(for: .applicationSupportDirectory, in: .userDomainMask)[0]
            .appendingPathComponent("Mizan", isDirectory: true)
        try? FileManager.default.createDirectory(at: base, withIntermediateDirectories: true)
        return base.appendingPathComponent("state.json")
    }

    init() {
        // The UI tests start from the first budget every time.
        if ProcessInfo.processInfo.arguments.contains("--reset") { try? FileManager.default.removeItem(at: file) }
    }

    func load() -> String { (try? String(contentsOf: file, encoding: .utf8)) ?? "" }

    /// `window.MIZAN_SAVED = "<the saved JSON>"`, run before the page's own script.
    func savedStateScript() -> WKUserScript {
        let literal = (try? String(data: JSONEncoder().encode(load()), encoding: .utf8)) ?? "\"\""
        let version = Bundle.main.object(forInfoDictionaryKey: "CFBundleShortVersionString") as? String ?? ""
        return WKUserScript(source: "window.MIZAN_SAVED = \(literal); window.MIZAN_VERSION = \"\(version)\";", injectionTime: .atDocumentStart, forMainFrameOnly: true)
    }

    func save(_ text: String) {
        try? text.data(using: .utf8)?.write(to: file, options: [.atomic, .completeFileProtectionUntilFirstUserAuthentication])
    }

    /// Asks the page to write any change it is still holding.
    func flush() { webView?.evaluateJavaScript("window.mizanFlush && window.mizanFlush()") }
}

struct BudgetWebView: UIViewRepresentable {
    let store: BudgetStore

    func makeCoordinator() -> Coordinator { Coordinator(store: store) }

    func makeUIView(context: Context) -> WKWebView {
        let config = WKWebViewConfiguration()
        let controller = WKUserContentController()
        // The saved state is there before the page's script runs.
        controller.addUserScript(store.savedStateScript())
        // The UI tests' video scenes: `--demo <scene>` shows a filled sample budget at one place (nothing is saved).
        let args = ProcessInfo.processInfo.arguments
        if let i = args.firstIndex(of: "--demo"), i + 1 < args.count,
           let scene = try? String(data: JSONEncoder().encode(args[i + 1]), encoding: .utf8) {
            controller.addUserScript(WKUserScript(source: "window.MIZAN_DEMO = \(scene);", injectionTime: .atDocumentStart, forMainFrameOnly: true))
        }
        // The UI tests' starting point: `--sample` fills the first budget with amounts and saves it like a real one.
        if args.contains("--sample") {
            controller.addUserScript(WKUserScript(source: "window.MIZAN_SAMPLE = true;", injectionTime: .atDocumentStart, forMainFrameOnly: true))
        }
        controller.add(context.coordinator, name: "mizan")
        config.userContentController = controller
        config.websiteDataStore = .nonPersistent()

        let web = WKWebView(frame: .zero, configuration: config)
        web.isOpaque = false
        web.backgroundColor = UIColor(named: "LaunchBackground")
        web.scrollView.backgroundColor = UIColor(named: "LaunchBackground")
        web.scrollView.contentInsetAdjustmentBehavior = .never
        web.scrollView.bounces = false
        web.navigationDelegate = context.coordinator
        web.uiDelegate = context.coordinator
        web.accessibilityIdentifier = "budget"
        store.webView = web
        context.coordinator.webView = web

        if let page = Bundle.main.url(forResource: "index", withExtension: "html", subdirectory: "web") {
            web.loadFileURL(page, allowingReadAccessTo: page.deletingLastPathComponent())
        }
        return web
    }

    func updateUIView(_ uiView: WKWebView, context: Context) {}

    final class Coordinator: NSObject, WKScriptMessageHandler, WKNavigationDelegate, WKUIDelegate {
        let store: BudgetStore
        weak var webView: WKWebView?

        init(store: BudgetStore) { self.store = store }

        func userContentController(_ controller: WKUserContentController, didReceive message: WKScriptMessage) {
            guard let body = message.body as? [String: Any], let type = body["type"] as? String else { return }
            switch type {
            case "save":
                if let data = body["data"] as? String { store.save(data) }
            case "export":
                if let name = body["name"] as? String, let data = body["data"] as? String { share(name: name, text: data) }
            default:
                break
            }
        }

        /// A backup goes out through the share sheet: Save to Files, AirDrop, Mail...
        private func share(name: String, text: String) {
            let url = FileManager.default.temporaryDirectory.appendingPathComponent(name)
            guard (try? text.data(using: .utf8)?.write(to: url, options: .atomic)) != nil, let web = webView,
                  let root = web.window?.rootViewController else { return }
            let sheet = UIActivityViewController(activityItems: [url], applicationActivities: nil)
            sheet.popoverPresentationController?.sourceView = web
            sheet.popoverPresentationController?.sourceRect = CGRect(x: web.bounds.midX, y: web.bounds.maxY - 80, width: 1, height: 1)
            var top = root
            while let next = top.presentedViewController { top = next }
            top.present(sheet, animated: true)
        }

        /// The page is local; any link opens outside the app.
        func webView(_ webView: WKWebView, decidePolicyFor action: WKNavigationAction,
                     decisionHandler: @escaping (WKNavigationActionPolicy) -> Void) {
            if let url = action.request.url, url.isFileURL || url.scheme == "about" {
                decisionHandler(.allow)
            } else {
                if let url = action.request.url { UIApplication.shared.open(url) }
                decisionHandler(.cancel)
            }
        }

        /// After a crash of the page's process, the page starts again from what was saved last.
        func webViewWebContentProcessDidTerminate(_ webView: WKWebView) {
            let controller = webView.configuration.userContentController
            controller.removeAllUserScripts()
            controller.addUserScript(store.savedStateScript())
            webView.reload()
        }
    }
}
