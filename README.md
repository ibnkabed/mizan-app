# Mizan (ميزان) for iPhone and Android

**A monthly budget that keeps your salary, expenses, transfers, bills, savings and yearly tasks on one page.**

[![Watch the Mizan demo](docs/demo.gif)](https://youtu.be/j8AMs0rH7Hw)

<p align="center">
  <a href="#install"><img src="https://img.shields.io/badge/iPhone-how%20to%20install-111111?style=for-the-badge&logo=apple&logoColor=white" alt="Install on iPhone"></a>
  &nbsp;
  <a href="https://github.com/ibnkabed/mizan-app/releases/latest/download/Mizan.apk"><img src="https://img.shields.io/badge/Android-download%20Mizan.apk-2e7d32?style=for-the-badge&logo=android&logoColor=white" alt="Download Mizan.apk for Android"></a>
</p>

Mizan works fully in **English** or fully in **Arabic**: one tap on the language button switches every word, including the ready rows you have not renamed yet. No account, no cloud, no ads, no AI model: everything stays on your phone.

## What it does

- **Net income:** your salary plus any extra income.
- **Savings:** four parts: the surplus, an advance taken from savings, the monthly savings with what is left of your tasks, and your savings balance. Add your own rows to any part with **+ Savings row**, move a row to another part by dragging its dot, and remove rows you don't need (a part always keeps one). Removing the monthly savings or the savings balance asks first, because its amount leaves the calculations too. Rows you add to the surplus part count toward the surplus.
- **Expenses:** net income minus monthly savings, split into rows with their source (the account they are paid from). The **margin** row is calculated for you: what is left after every other row. Its **▼** sends part of it to the **Surplus** row below, where it stays for the coming months, while the next month starts with a full margin. The Surplus row shows your whole surplus and links it to the rest of the budget: **▲** moves part of it to the expense margin, **▼** adds part of it to your savings balance, and what stays is the **available surplus** at the top. Any expense can be entered **by the day**: tap its dot and choose the daily amount, and Mizan counts 30 days of it. Any row can take a different amount for this month only, keeping its base amount for the next; when you change it the same way three months in a row, Mizan asks whether to make that the base amount.
- **Your own month:** it starts on the day you choose, such as the day your salary arrives.
- **Transfers:** how the salary is split at the start of the month. A transfer whose source matches expense sources adds them up by itself. The first transfer always carries the monthly savings and the ▼ amount of the surplus row; drag another transfer to the top to give it that role.
- **Bills:** the bills you pay by hand, with their source.
- **Tasks:** this year's plans as groups (car maintenance, a trip, home essentials...) with a total, items you tick when done, an automatic margin, and where each group is paid from (savings, surplus or the expense margin). Completed groups go to the **archive**, and can be restored.
- Colours for names, sources and amounts, drag to reorder, undo, and a **backup** you can save anywhere and **import** again.
- It starts with ready rows in every section and every amount at zero, so you see the idea at once: type your amounts, rename or delete any row, or press **Start empty**.

## Install

**iPhone (from a Windows PC):** download [Downloadal](https://downloadal.pages.dev), the free tool for installing iOS apps from Windows, then download [`Mizan-unsigned.ipa`](https://github.com/ibnkabed/mizan-app/releases/latest/download/Mizan-unsigned.ipa): Downloadal picks it up from your Downloads folder, signs it with your own Apple Account (a free one is enough) and installs it. It needs iOS 16.4 or later. On a Mac, any sideloading tool can install the same IPA.

**Android:** download `Mizan.apk` from the [latest release](https://github.com/ibnkabed/mizan-app/releases/latest) and open it on the phone (allow installing from your browser or file manager once). It needs Android 8 or later.

## Privacy

Mizan has no network access of its own and sends nothing anywhere; its Support link opens in your browser. Your budget is saved inside the app on your phone; a backup file leaves the phone only when you save or share it yourself.

The full policy, in English and Arabic: [PRIVACY.md](PRIVACY.md).

## Build it yourself

The app is one page in [`web/`](web) (HTML, CSS and JavaScript, no library; the Cairo font is inside it), shown by a small native shell:

- **iPhone:** [`ios/`](ios), SwiftUI and WKWebView, generated with [XcodeGen](https://github.com/yonaskolb/XcodeGen) from `ios/project.yml`. GitHub Actions builds the unsigned IPA ([`build.yml`](.github/workflows/build.yml)) and runs the UI test in the iOS simulator ([`simulator-test.yml`](.github/workflows/simulator-test.yml)).
- **Android:** [`android/`](android), Kotlin and WebView (Gradle). GitHub Actions builds it and runs the UI test in the Android emulator ([`android.yml`](.github/workflows/android.yml)).

To try the page in a browser, open `web/index.html`; it then saves in the browser's own storage.

## Support

A problem or a question? Write on the [support page](https://ibnkabed-support.pages.dev/?app=mizan&lang=en), or choose Support in the app.

## License

MIT. See [LICENSE](LICENSE). The Cairo font in [`web/fonts`](web/fonts) is under the [SIL Open Font License 1.1](web/fonts/OFL.txt).

Copyright (c) 2026 IbnKabed
