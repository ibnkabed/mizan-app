/* Mizan — a monthly budget in English and Arabic. Copyright (c) 2026 IbnKabed. MIT License.
   Everything stays on the device: the iPhone and Android shells keep the saved state in the app's own storage
   (window.MIZAN_SAVED / MizanAndroid), and localStorage is the fallback when the page runs in a browser. */
(function () {
    'use strict';

    const KEY = 'mizan-budget-v1';
    const LANG_KEY = 'mizan-lang';

    /* ===== Languages ===== */
    const T = {
        en: {
            title: 'Monthly Budget', subtitle: 'Salary • Expenses • Tasks • Savings • Transfers', monthTitle: 'Tap to edit the month',
            undo: 'Undo', undoNone: 'No changes to undo in this session', undoSome: 'Undo the last change — {n} steps available',
            summary: 'Month summary', kIncome: 'Net income', kExp: 'Expenses', kMonthly: 'Monthly savings', kSavings: 'Current savings',
            kTasksLeft: 'Tasks remaining', kAfter: 'Available surplus',
            incomeH: 'Net income', incomeDesc: 'Salary and extra income', salary: 'Salary', addExtra: '+ Extra income',
            extraHint: 'Extra income here counts toward net income',
            savingsH: 'Savings', savingsDesc: 'Savings, tasks and surplus', surplus: 'Current surplus', source: 'Source',
            advance: 'Advance from savings', monthlySavings: 'Monthly savings',
            expensesH: 'Expenses', expensesDesc: 'Net income minus monthly savings', surplusUsed: 'Surplus',
            surplusUsedTitle: 'Your surplus and what you sent from the margin: ▲ moves part of it to the expense margin, ▼ to savings; what is left is the available surplus at the top',
            flowUp: 'From the surplus to the expense margin', flowDown: 'From the surplus to your savings', flowOut: 'From the margin to the surplus',
            monthStart: 'Your month starts on day', baseAsk: 'Changed 3 months in a row (usually about {v}). Make it the base amount?', yes: 'Yes', no: 'No',
            addSaving: '+ Savings row', newSavingRow: 'New row', secSurplus: 'Surplus', secAdvance: 'Advance', secMonthly: 'Monthly savings', secBalance: 'Savings balance', removeRow: 'Remove', addExpense: '+ Expense',
            transfersH: 'Transfers', transfersDesc: 'Splitting the salary at the start of the month', addTransfer: '+ Transfer',
            billsH: 'Bills', billsDesc: 'Bills you pay by hand', addPayment: '+ Payment',
            tasksH: 'Tasks', tasksDesc: "All of this year's tasks", addGroup: '+ New group', archive: 'Archive',
            tabsAria: 'Budget sections', tabIncome: 'Income & Savings', tabExpenses: 'Expenses', tabTasks: 'Tasks',
            saved: 'Saved on this device', savedAt: 'Saved on this device — {time}', backup: 'Backup', supportPage: 'Support', import: 'Import',
            clearAll: 'Start empty', langSwitch: 'العربية',
            clearAsk: 'Delete every row and task and start with an empty budget? Make a backup first if you need it.', clearOk: 'Start empty',
            archiveTitle: 'Archive of completed tasks', archiveText: 'Kept with your budget data and can be restored anytime.', close: 'Close',
            confirm: 'Confirm', cancel: 'Cancel', notice: 'Notice', ok: 'OK',
            pName: 'Name', pSource: 'Source', pAmount: 'Amount', pUnit: 'Number', pAll: 'All', paletteAria: 'Part to colour', colorsAria: 'Colours',
            override: "Change this month's amount", overrideOff: 'Return to the base amount',
            overrideTitle: 'Show a new amount for this month only', overrideOffTitle: "Remove this month's amount and return to the base amount",
            sourceOnly: 'Colour the source only', noSource: 'This row has no source', amountOnly: 'Colour the amount only', noAmount: 'This row has no amount',
            cGreen: 'Green', cRed: 'Soft red', cSand: 'Sand', cBlue: 'Blue', cViolet: 'Violet', cGrey: 'Grey', cWhite: 'White', cClear: 'Remove colour',
            paintAll: 'Choose the colour of the name, source or amount', paintNameAmount: 'Choose the colour of the name or amount',
            computedMargin: 'Calculated: expenses minus all other rows',
            computedTaskMargin: 'Calculated: the group total minus its items — tick “done” to show what is left',
            savingsLinked: 'The first transfer: monthly savings, plus ▼ from the surplus row and the expenses whose source is “{tag}”',
            linked: 'Calculated: the sum of the expenses whose source is “{tag}” — change the source to change it',
            baseAmount: 'Base amount (reference)', monthAmount: "This month's amount", del: 'Delete', changeColour: 'Change colour',
            dragOverride: 'Drag to reorder — tap to colour or change the amount',
            dragUnit: 'Drag to reorder — tap to colour the name, source, amount or number',
            dragTag: 'Choose the colour of the name, source or amount — drag to reorder',
            dragNoTag: 'Choose the colour of the name or amount — drag to reorder', done: 'Done',
            deleteSavings: 'Delete “{name}”? Its amount becomes zero and leaves the calculations too.', dailyOn: 'Enter it as a daily amount (× 30)', dailyOff: 'Enter it as a monthly amount',
            dReserve: 'Reserve', dBonus: 'Bonus', dWork: 'Work',
            unitDaily: 'a day', unitDailyTitle: 'Daily amount — times 30 days',
            deleteDoneItem: 'This item is done. Deleting it now is final and it will not go to the archive. Continue?',
            restore: 'Restore', nItems: '{n} items', totalV: 'Total {v}', archiveEmpty: 'No archived tasks yet.',
            restoreAsk: 'Restore “{name}” to the current tasks and add {v} to the tasks remaining?',
            showItems: 'Show items', hideItems: 'Hide items', deleteGroup: 'Delete the group', dragHandle: 'Drag to reorder',
            archiveGroup: 'Archive the completed group', addItem: '+ Item', groupTotal: 'Total', left: '— left', complete: 'Complete ✓',
            fundingTitle: 'Where the task is paid from', srcSavings: 'Savings balance', srcSurplus: 'Surplus', srcMargin: 'Expense margin',
            archiveAsk: 'Archive the group “{name}” and remove it from the current tasks? It stays in the archive.', archiveOk: 'Archive',
            deleteDoneGroup: 'This group is complete. Deleting it is final and does not keep it in the archive. Delete “{name}”?',
            deleteGroupAsk: 'Delete the group “{name}” with all its items?', deleteOk: 'Delete',
            newIncome: 'New income', newExpense: 'New expense', newTransfer: 'New transfer', newPayment: 'New payment',
            newGroup: 'New group', newItem: 'New item', margin: 'Margin',
            readFail: 'The file could not be read.', imported: 'Backup restored', exported: 'Backup ready', backupFile: 'Mizan-backup',
            dSide: 'Side income', dMain: 'Main', dBills: 'Bills', dSavingsAcc: 'Savings', dTransfer: 'Transfer',
            dDaily: 'Daily spend', dGroceries: 'Groceries', dRent: 'Rent', dElectricity: 'Electricity', dInternet: 'Internet',
            dMobile: 'Mobile plan', dSubs: 'Subscriptions',
            dToSavings: 'To savings', dToBills: 'To bills', dToRent: 'For rent', dToMain: 'To spending',
            dPayElectricity: 'Electricity bill', dPayInternet: 'Internet bill', dPayMobile: 'Mobile plan',
            dCar: 'Car maintenance', dTyres: 'Tyres', dOil: 'Oil change', dHome: 'Home essentials', dDesk: 'Desk', dLamp: 'Lamp',
            dTrip: 'Family trip', dTickets: 'Tickets', dHotel: 'Hotel'
        },
        ar: {
            title: 'الميزانية الشهرية', subtitle: 'الراتب • المصروفات • المهام • الادخار • الحوالات', monthTitle: 'اضغط لتعديل الشهر',
            undo: 'تراجع', undoNone: 'لا توجد تغييرات للتراجع عنها في هذه الجلسة', undoSome: 'التراجع عن آخر تغيير — متاح {n} خطوة',
            summary: 'ملخص الشهر', kIncome: 'صافي الدخل', kExp: 'قيمة المصروفات', kMonthly: 'قيمة الادخار الشهري', kSavings: 'رصيد الادخار الحالي',
            kTasksLeft: 'المتبقي من المهام', kAfter: 'الفائض المتاح',
            incomeH: 'صافي الدخل', incomeDesc: 'الراتب والدخل الإضافي', salary: 'الراتب', addExtra: '+ دخل إضافي',
            extraHint: 'الدخل الإضافي هنا يدخل ضمن صافي الدخل',
            savingsH: 'الادخار', savingsDesc: 'الادخار والمهام والفائض', surplus: 'الفائض الحالي', source: 'المصدر',
            advance: 'سلفة من الادخار', monthlySavings: 'قيمة الادخار الشهري',
            expensesH: 'المصروفات', expensesDesc: 'صافي الدخل ناقص قيمة الادخار الشهري', surplusUsed: 'الفائض',
            surplusUsedTitle: 'الفائض وما أرسلته من الهامش: ▲ ينقل منه إلى هامش المصروفات، و▼ إلى الادخار، والمتبقي هو الفائض المتاح في الأعلى',
            flowUp: 'من الفائض إلى هامش المصروفات', flowDown: 'من الفائض إلى الادخار', flowOut: 'من الهامش إلى الفائض',
            monthStart: 'يبدأ شهرك يوم', baseAsk: 'عدّلته 3 أشهر متتالية (المعتاد نحو {v}). أجعله المبلغ الأساسي؟', yes: 'نعم', no: 'لا',
            addSaving: '+ خانة ادخار', newSavingRow: 'خانة جديدة', secSurplus: 'الفائض', secAdvance: 'السلفة', secMonthly: 'الادخار الشهري', secBalance: 'رصيد الادخار', removeRow: 'حذف', addExpense: '+ مصروف',
            transfersH: 'الحوالات', transfersDesc: 'توزيع الراتب أول الشهر', addTransfer: '+ حوالة',
            billsH: 'الفواتير', billsDesc: 'جميع الفواتير التي تتطلب الدفع يدويًا', addPayment: '+ دفعة',
            tasksH: 'المهام', tasksDesc: 'جميع مهام السنة الحالية', addGroup: '+ مجموعة جديدة', archive: 'الأرشيف',
            tabsAria: 'أقسام الميزانية', tabIncome: 'الدخل والادخار', tabExpenses: 'المصروفات', tabTasks: 'المهام',
            saved: 'محفوظ على الجهاز', savedAt: 'محفوظ على الجهاز — {time}', backup: 'نسخة احتياطية', supportPage: 'الدعم الفني', import: 'استيراد',
            clearAll: 'ابدأ فارغًا', langSwitch: 'English',
            clearAsk: 'حذف كل الخانات والمهام والبدء بميزانية فارغة؟ احفظ نسخة احتياطية أولًا إن احتجتها.', clearOk: 'ابدأ فارغًا',
            archiveTitle: 'أرشيف المهام المكتملة', archiveText: 'محفوظ ضمن بيانات الميزانية ويمكن استعادته عند الحاجة.', close: 'إغلاق',
            confirm: 'تأكيد', cancel: 'إلغاء', notice: 'تنبيه', ok: 'حسنًا',
            pName: 'الاسم', pSource: 'المصدر', pAmount: 'المبلغ', pUnit: 'الرقم', pAll: 'الكل', paletteAria: 'الجزء المراد تلوينه', colorsAria: 'الألوان',
            override: 'تعديل قيمة هذا الشهر', overrideOff: 'العودة للقيمة الأساسية',
            overrideTitle: 'إظهار قيمة جديدة خاصة بهذا الشهر', overrideOffTitle: 'حذف قيمة الشهر والعودة للمبلغ الأساسي',
            sourceOnly: 'تلوين المصدر فقط', noSource: 'لا يوجد مصدر في هذه الخانة', amountOnly: 'تلوين المبلغ فقط', noAmount: 'لا يوجد مبلغ في هذه الخانة',
            cGreen: 'أخضر', cRed: 'أحمر هادئ', cSand: 'رملي', cBlue: 'أزرق', cViolet: 'بنفسجي هادئ', cGrey: 'رمادي', cWhite: 'أبيض', cClear: 'إزالة اللون',
            paintAll: 'اختر لون الاسم أو المصدر أو المبلغ', paintNameAmount: 'اختر لون الاسم أو المبلغ',
            computedMargin: 'يُحسب تلقائيًا: قيمة المصروفات ناقص مجموع البنود',
            computedTaskMargin: 'يُحسب تلقائيًا: مجموع المهمة ناقص بنودها — حدِّد «تم» لإظهار المتبقي',
            savingsLinked: 'أول حوالة: قيمة الادخار الشهري، ويضاف إليها ▼ من خانة الفائض والمصروفات التي مصدرها «{tag}»',
            linked: 'يُحسب تلقائيًا: مجموع بنود المصروفات التي مصدرها «{tag}» — عدّل المصدر لتغييره',
            baseAmount: 'المبلغ الأساسي (مرجع)', monthAmount: 'مبلغ هذا الشهر', del: 'حذف', changeColour: 'تغيير اللون',
            dragOverride: 'اسحب لإعادة الترتيب — اضغط للتلوين أو تعديل القيمة',
            dragUnit: 'اسحب لإعادة الترتيب — اضغط لتلوين الاسم أو المصدر أو المبلغ أو الرقم',
            dragTag: 'اختر لون الاسم أو المصدر أو المبلغ — اسحب لإعادة الترتيب',
            dragNoTag: 'اختر لون الاسم أو المبلغ — اسحب لإعادة الترتيب', done: 'تم',
            deleteSavings: 'حذف «{name}» يحذف مبلغها من الحسابات أيضًا. هل تريد المتابعة؟', dailyOn: 'إدخاله كمبلغ يومي (× 30)', dailyOff: 'إدخاله كمبلغ شهري',
            dReserve: 'الاحتياطي', dBonus: 'مكافأة', dWork: 'العمل',
            unitDaily: 'يوميًا', unitDailyTitle: 'المبلغ اليومي — يُضرب في 30 يومًا',
            deleteDoneItem: 'هذا بند مكتمل. حذفه الآن نهائي ولن ينتقل إلى الأرشيف. هل تريد المتابعة؟',
            restore: 'استعادة', nItems: '{n} بنود', totalV: 'المجموع {v}', archiveEmpty: 'لا توجد مهام مؤرشفة حتى الآن.',
            restoreAsk: 'استعادة «{name}» إلى المهام الحالية وإضافة {v} إلى المتبقي من المهام؟',
            showItems: 'إظهار البنود', hideItems: 'إخفاء البنود', deleteGroup: 'حذف المجموعة', dragHandle: 'اسحب لإعادة الترتيب',
            archiveGroup: 'أرشفة المجموعة المكتملة', addItem: '+ بند', groupTotal: 'المجموع', left: '— المتبقي', complete: 'مكتملة ✓',
            fundingTitle: 'مصدر تمويل المهمة', srcSavings: 'رصيد الادخار', srcSurplus: 'الفائض', srcMargin: 'هامش المصروفات',
            archiveAsk: 'أرشفة مجموعة «{name}» وإزالتها من المهام الحالية؟ ستبقى محفوظة في الأرشيف.', archiveOk: 'أرشفة',
            deleteDoneGroup: 'هذه مجموعة مكتملة. الحذف نهائي ولن يحفظها في الأرشيف. هل تريد حذف «{name}»؟',
            deleteGroupAsk: 'حذف مجموعة «{name}» بكل بنودها؟', deleteOk: 'حذف',
            newIncome: 'دخل جديد', newExpense: 'مصروف جديد', newTransfer: 'حوالة جديدة', newPayment: 'دفعة جديدة',
            newGroup: 'مجموعة جديدة', newItem: 'بند جديد', margin: 'الهامش',
            readFail: 'تعذّرت قراءة الملف.', imported: 'استُعيدت النسخة الاحتياطية', exported: 'النسخة الاحتياطية جاهزة', backupFile: 'نسخة-ميزان',
            dSide: 'دخل جانبي', dMain: 'الجاري', dBills: 'الفواتير', dSavingsAcc: 'الادخار', dTransfer: 'تحويل',
            dDaily: 'مصروف يومي', dGroceries: 'المقاضي', dRent: 'الإيجار', dElectricity: 'الكهرباء', dInternet: 'الإنترنت',
            dMobile: 'باقة الجوال', dSubs: 'الاشتراكات',
            dToSavings: 'لـ الادخار', dToBills: 'لـ الفواتير', dToRent: 'لـ الإيجار', dToMain: 'لـ المصروف',
            dPayElectricity: 'فاتورة الكهرباء', dPayInternet: 'فاتورة الإنترنت', dPayMobile: 'باقة الجوال',
            dCar: 'صيانة السيارة', dTyres: 'الإطارات', dOil: 'تغيير الزيت', dHome: 'تجهيزات البيت', dDesk: 'مكتب', dLamp: 'إضاءة',
            dTrip: 'رحلة العائلة', dTickets: 'التذاكر', dHotel: 'الفندق'
        }
    };

    /* ===== Native storage bridge (iPhone: WKWebView, Android: WebView) ===== */
    const nativeIOS = window.webkit && window.webkit.messageHandlers && window.webkit.messageHandlers.mizan;
    const nativeAndroid = window.MizanAndroid;
    function nativeLoad() {
        try {
            if (typeof window.MIZAN_SAVED === 'string' && window.MIZAN_SAVED) return window.MIZAN_SAVED;
            if (nativeAndroid && nativeAndroid.load) return nativeAndroid.load() || '';
        } catch (e) {}
        return '';
    }
    function nativeSave(text) {
        try {
            if (nativeIOS) nativeIOS.postMessage({ type: 'save', data: text });
            else if (nativeAndroid && nativeAndroid.save) nativeAndroid.save(text);
        } catch (e) {}
    }
    function nativeExport(fileName, text) {
        try {
            if (nativeIOS) { nativeIOS.postMessage({ type: 'export', name: fileName, data: text }); return true; }
            if (nativeAndroid && nativeAndroid.exportFile) { nativeAndroid.exportFile(fileName, text); return true; }
        } catch (e) {}
        return false;
    }

    let saved = null;
    try { saved = JSON.parse(nativeLoad() || localStorage.getItem(KEY) || 'null'); } catch (e) { saved = null; }

    function deviceLang() {
        const list = (navigator.languages && navigator.languages.length ? navigator.languages : [navigator.language || 'en']);
        return String(list[0] || 'en').toLowerCase().startsWith('ar') ? 'ar' : 'en';
    }
    let LANG = (saved && T[saved.lang]) ? saved.lang : ((() => { try { return localStorage.getItem(LANG_KEY); } catch (e) { return null; } })() || deviceLang());
    if (!T[LANG]) LANG = 'en';
    const t = (key, vars) => {
        let s = (T[LANG][key] != null) ? T[LANG][key] : (T.en[key] != null ? T.en[key] : key);
        if (vars) Object.keys(vars).forEach(k => { s = s.split('{' + k + '}').join(vars[k]); });
        return s;
    };
    const locale = () => LANG === 'ar' ? 'ar-SA-u-ca-gregory-nu-latn' : 'en-GB';

    /* Rows made by the app keep a text key (nameKey/tagKey) until the user edits them, so they follow the language. */
    const nameOf = o => (o && o.nameKey) ? t(o.nameKey) : String((o && o.name) || '');
    const tagOf = o => (o && o.tagKey) ? t(o.tagKey) : String((o && o.tag) || '');

    let uc = 1;
    const uid = () => 'r' + (uc++) + '_' + Math.random().toString(36).slice(2, 7);

    function normName(s) { return String(s || '').replace(/ـ/g, '').replace(/\s+/g, ' ').trim().toLowerCase(); }
    const MARGIN_NAMES = ['هامش', 'الهامش', 'هامش المهمة', 'هامش المهام', 'margin', 'task margin'];
    function isMarginName(name) { return MARGIN_NAMES.includes(normName(name)); }
    /* The first transfer row is always the one linked to monthly savings and to ▼ in the surplus row. */
    function isSavingsTransfer(item) { return !!item && !!S && Array.isArray(S.transfers) && S.transfers[0] === item; }

    /* ===== The first budget: named rows in every section, every amount zero (all can be renamed or deleted) ===== */
    function defaults() {
        const row = (nameKey, tagKey, amount, extra) => Object.assign({ id: uid(), nameKey, name: '', tagKey, tag: '', amount }, extra || {});
        const item = (nameKey, amount, extra) => Object.assign({ id: uid(), nameKey, name: '', amount, done: false }, extra || {});
        return {
            month: '',
            salary: 0,
            salaryName: '',
            monthlySavings: 0,
            extras: [row('dSide', 'dMain', 0)],
            expenses: [
                row('dDaily', 'dMain', 0, { unit: 'daily' }),
                row('dGroceries', 'dMain', 0),
                row('dRent', 'dTransfer', 0),
                row('dElectricity', 'dBills', 0),
                row('dInternet', 'dBills', 0),
                row('dMobile', 'dBills', 0),
                row('dSubs', 'dBills', 0),
                { id: uid(), nameKey: 'margin', name: '', amount: 0, nameColor: '#93a7bd', amountColor: '#93a7bd', kind: 'monthlyMargin' }
            ],
            transfers: [
                row('dToSavings', 'dSavingsAcc', 0, { kind: 'savingsTransfer' }),
                row('dToMain', 'dMain', 0),
                row('dToRent', 'dTransfer', 0),
                row('dToBills', 'dBills', 0)
            ],
            payments: [
                { id: uid(), nameKey: 'dPayElectricity', name: '', tagKey: 'dBills', tag: '' },
                { id: uid(), nameKey: 'dPayInternet', name: '', tagKey: 'dBills', tag: '' },
                { id: uid(), nameKey: 'dPayMobile', name: '', tagKey: 'dBills', tag: '' }
            ],
            groups: [
                { id: uid(), nameKey: 'dCar', name: '', total: 0, collapsed: false, sourceLabel: 'savings', items: [
                    item('dTyres', 0), item('dOil', 0),
                    item('margin', 0, { kind: 'taskMargin', nameColor: '#93a7bd', amountColor: '#93a7bd' })
                ]},
                { id: uid(), nameKey: 'dHome', name: '', total: 0, collapsed: true, sourceLabel: 'margin', items: [
                    item('dDesk', 0), item('dLamp', 0),
                    item('margin', 0, { kind: 'taskMargin', nameColor: '#93a7bd', amountColor: '#93a7bd' })
                ]},
                { id: uid(), nameKey: 'dTrip', name: '', total: 0, collapsed: true, sourceLabel: 'surplus', items: [
                    item('dTickets', 0), item('dHotel', 0)
                ]}
            ],
            savings: 0,
            surplus: 0,
            marginSurplus: 0,
            marginSend: null,
            monthStart: 1,
            overrideHistory: [],
            surplusSource: '',
            surplusSourceKey: 'dReserve',
            advance: 0,
            usedFlow: {},
            savingsRows: [{ id: 'bonus', nameKey: 'dBonus', name: '', tagKey: 'dWork', tag: '', amount: 0 }],
            savingsLayout: [['surplus', 'bonus'], ['advance'], ['monthlySavings', 'tasksLeft'], ['savings']],
            savingsHidden: [],
            surplusUsedName: '',
            fieldColors: { salary: {}, monthlySavings: {}, savings: {}, tasksLeft: {}, surplus: {}, advance: {}, surplusUsed: {} },
            usedFlowV2: true,
            taskArchive: []
        };
    }

    /* The same budget with amounts, for the app's tests and pictures only. */
    const SAMPLE = { dSide: 500, dDaily: 3000, dGroceries: 1500, dRent: 2000, dElectricity: 300, dInternet: 250, dMobile: 100, dSubs: 50,
        dTyres: 600, dOil: 200, dDesk: 700, dLamp: 300, dTickets: 1800, dHotel: 1200 };
    function sampleState() {
        const s = defaults();
        s.salary = 10000; s.monthlySavings = 2000; s.savings = 10000;
        const fill = o => { if (SAMPLE[o.nameKey]) o.amount = SAMPLE[o.nameKey]; };
        s.extras.forEach(fill); s.expenses.forEach(fill);
        s.groups.forEach((g, i) => { g.total = [1000, 1500, 3000][i]; g.items.forEach(fill); });
        return s;
    }

    /* The savings section: four parts, fixed rows and rows the user adds, moved between parts by dragging their dot. */
    const SV_STATIC = { surplus: 'surplusColorField', advance: 'advanceColorField', monthlySavings: 'monthlySavingsColorField', tasksLeft: 'tasksLeftColorField', savings: 'savingsColorField' };
    function defaultSavingsLayout() { return [['surplus'], ['advance'], ['monthlySavings', 'tasksLeft'], ['savings']]; }
    function normalizeSavingsSection(s) {
        if (!Array.isArray(s.savingsHidden)) s.savingsHidden = [];
        if (!Array.isArray(s.savingsRows)) s.savingsRows = [];
        s.savingsRows = s.savingsRows.filter(r => r && typeof r.id === 'string');
        s.savingsRows.forEach(r => {
            if (typeof r.name !== 'string') r.name = '';
            if (typeof r.tag !== 'string') r.tag = '';
            r.amount = Math.max(0, Number(r.amount) || 0);
        });
        if (!s.usedFlow || typeof s.usedFlow !== 'object' || Array.isArray(s.usedFlow)) s.usedFlow = {};
        /* the old «used from surplus» amount becomes the ▲ amount, once */
        if (!s.usedFlowV2) {
            const old = Math.max(0, Number(s.surplusUsed) || 0);
            if (old > 0 && !s.usedFlow.upOn) { s.usedFlow.upOn = true; s.usedFlow.up = old; }
            s.usedFlowV2 = true;
        }
        delete s.surplusUsed;
        const valid = new Set([...Object.keys(SV_STATIC), ...s.savingsRows.map(r => r.id)]);
        const seen = new Set();
        const layout = [0, 1, 2, 3].map(i => {
            const src = Array.isArray(s.savingsLayout) && Array.isArray(s.savingsLayout[i]) ? s.savingsLayout[i] : [];
            return src.filter(k => valid.has(k) && !seen.has(k) && seen.add(k));
        });
        /* 1.2 hid a deleted row but kept counting its amount: such a row comes back, so nothing is counted unseen. */
        s.savingsHidden = s.savingsHidden.filter(k => !((k === 'monthlySavings' || k === 'savings') && Number(s[k])));
        const hidden = new Set(s.savingsHidden);
        defaultSavingsLayout().forEach((keys, i) => keys.forEach(k => { if (!seen.has(k) && !hidden.has(k)) { layout[i].push(k); seen.add(k); } }));
        s.savingsHidden = [...hidden].filter(k => SV_STATIC[k] && !seen.has(k));
        s.savingsRows.forEach(r => { if (!seen.has(r.id)) { layout[0].push(r.id); seen.add(r.id); } });
        s.savingsLayout = layout;
    }

    function emptyState() {
        const s = defaults();
        s.salary = 0; s.monthlySavings = 0; s.savings = 0;
        s.surplusSourceKey = ''; s.savingsRows = []; s.savingsLayout = defaultSavingsLayout();
        s.extras = []; s.transfers = []; s.payments = []; s.groups = [];
        s.expenses = s.expenses.filter(e => e.kind === 'monthlyMargin');
        s.transfers.push({ id: uid(), nameKey: 'dToSavings', name: '', tagKey: '', tag: '', amount: 0, kind: 'savingsTransfer' });
        return s;
    }

    const SOURCE_KEYS = { 'رصيد الادخار': 'savings', 'الفائض': 'surplus', 'رصيد الطوارئ': 'surplus', 'الفائض المتاح': 'surplus', 'هامش المصروفات': 'margin' };

    /* Fit older or imported states (including the original Arabic budget's backups) to this version. */
    function normalize(s) {
        const num = v => Math.max(0, Number(v) || 0);
        if (typeof s.salary !== 'number') s.salary = 0;
        if (typeof s.monthlySavings !== 'number') s.monthlySavings = 0;
        s.surplus = num(typeof s.surplus === 'number' ? s.surplus : s.emergency);
        s.advance = num(s.advance);
        s.marginSurplus = num(s.marginSurplus);
        if (!s.marginSend || typeof s.marginSend !== 'object') s.marginSend = null;
        s.monthStart = Math.min(28, Math.max(1, Math.round(Number(s.monthStart)) || 1));
        s.overrideHistory = (Array.isArray(s.overrideHistory) ? s.overrideHistory : []).filter(r => r && typeof r.id === 'string' && typeof r.month === 'string' && isFinite(r.base) && isFinite(r.override));
        s.savings = Number(s.savings) || 0;
        if (typeof s.surplusSource !== 'string') s.surplusSource = '';
        if (s.surplusSource) delete s.surplusSourceKey;
        if (typeof s.surplusUsedName !== 'string') s.surplusUsedName = '';
        if (typeof s.salaryName !== 'string') s.salaryName = '';
        if (typeof s.month !== 'string') s.month = '';
        ['extras', 'expenses', 'transfers', 'payments', 'groups', 'taskArchive'].forEach(k => { if (!Array.isArray(s[k])) s[k] = []; });
        if (!s.fieldColors || typeof s.fieldColors !== 'object') s.fieldColors = {};
        ['salary', 'monthlySavings', 'savings', 'tasksLeft', 'surplus', 'advance', 'surplusUsed'].forEach(k => {
            if (!s.fieldColors[k] || typeof s.fieldColors[k] !== 'object') s.fieldColors[k] = {};
        });
        if (['المستخدم من الفائض', 'الدعم', 'الفائض', 'used from surplus', 'support', 'surplus'].includes(normName(s.surplusUsedName))) s.surplusUsedName = '';
        normalizeSavingsSection(s);
        const rows = [...s.extras, ...s.expenses, ...s.transfers, ...s.payments];
        rows.forEach(o => {
            if (!o.id) o.id = uid();
            if (typeof o.name !== 'string') o.name = '';
            if (typeof o.tag !== 'string') o.tag = '';
            if (o.color) { o.nameColor = o.nameColor || o.color; o.amountColor = o.amountColor || o.color; delete o.color; }
        });
        s.payments.forEach(p => { delete p.done; });
        s.groups.forEach(g => {
            if (!g.id) g.id = uid();
            if (!Array.isArray(g.items)) g.items = [];
            if (typeof g.collapsed !== 'boolean') g.collapsed = true;
            if (SOURCE_KEYS[g.sourceLabel]) g.sourceLabel = SOURCE_KEYS[g.sourceLabel];
            if (!['savings', 'surplus', 'margin'].includes(g.sourceLabel)) g.sourceLabel = 'savings';
            g.items.forEach(it => { if (!it.id) it.id = uid(); if (isMarginName(nameOf(it))) it.kind = 'taskMargin'; });
            if (typeof g.total !== 'number') g.total = g.items.reduce((sum, i) => sum + (i.amount || 0), 0);
        });
        const transfers = s.transfers;
        transfers.forEach((x, i) => { delete x.link; if (i > 0 && x.kind === 'savingsTransfer') delete x.kind; });
        let margin = s.expenses.find(e => e.kind === 'monthlyMargin') || s.expenses.find(e => isMarginName(nameOf(e)));
        if (!margin) {
            margin = { id: uid(), nameKey: 'margin', name: '', amount: 0, nameColor: '#93a7bd', amountColor: '#93a7bd' };
            s.expenses.push(margin);
        }
        margin.kind = 'monthlyMargin';
        margin.nameKey = 'margin';
        delete margin.tag; delete margin.tagKey; delete margin.sourceColor;
        s.expenses = s.expenses.filter(e => e !== margin).concat(margin);
        delete s.sahm; delete s.sahmSource; delete s.sanabel; delete s.sanabelSource; delete s.manualIndicators;
        delete s.goal; delete s.history; delete s.taskFundingHistory; delete s.advancePaid;
        return s;
    }

    let demoMode = false; // the video scenes show a sample budget and never save it
    let S = (saved && saved.state && Array.isArray(saved.state.expenses)) ? saved.state : defaults();
    normalize(S);

    /* ===== Tools ===== */
    const $ = id => document.getElementById(id);
    const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
    const fmt = n => {
        if (!isFinite(n)) n = 0;
        const r = Math.round(n * 100) / 100;
        return r.toLocaleString('en-US', { minimumFractionDigits: (r % 1 !== 0) ? 2 : 0, maximumFractionDigits: 2 });
    };
    const parseNum = v => {
        const n = parseFloat(String(v).replace(/[٠-٩]/g, d => '٠١٢٣٤٥٦٧٨٩'.indexOf(d)).replace(/[٫]/g, '.').replace(/[,\s٬]/g, ''));
        return isFinite(n) ? n : 0;
    };
    const roundMoney = value => Math.round((Number(value) || 0) * 100) / 100;
    const monthText = () => S.month || new Intl.DateTimeFormat(locale(), { month: 'long', year: 'numeric' }).format(new Date());

    /* An in-page dialog: the native confirm/alert are not available inside the app shells. */
    function ask(message, opts) {
        const o = opts || {};
        return new Promise(resolve => {
            const dlg = $('confirmDialog'), ok = $('confirmOk'), cancel = $('confirmCancel');
            $('confirmTitle').textContent = o.title || t('confirm');
            $('confirmText').textContent = message;
            ok.textContent = o.okText || t('confirm');
            cancel.hidden = !!o.alert;
            let done = false;
            const finish = value => {
                if (done) return;
                done = true;
                ok.removeEventListener('click', onOk);
                cancel.removeEventListener('click', onCancel);
                dlg.removeEventListener('close', onClose);
                dlg.removeEventListener('click', onBackdrop);
                if (dlg.open) dlg.close();
                resolve(value);
            };
            const onOk = () => finish(true), onCancel = () => finish(false), onClose = () => finish(false);
            const onBackdrop = event => { if (event.target === dlg) finish(false); };
            ok.addEventListener('click', onOk);
            cancel.addEventListener('click', onCancel);
            dlg.addEventListener('close', onClose);
            dlg.addEventListener('click', onBackdrop);
            if (typeof dlg.showModal === 'function') dlg.showModal(); else dlg.setAttribute('open', '');
        });
    }
    const notify = message => ask(message, { title: t('notice'), alert: true, okText: t('ok') });

    /* ===== Saving ===== */
    let saveTimer;
    function persist() {
        if (demoMode) return;
        S.updatedAt = new Date().toISOString();
        const text = JSON.stringify({ kind: 'mizan-state', version: 1, lang: LANG, state: S });
        try { localStorage.setItem(KEY, text); localStorage.setItem(LANG_KEY, LANG); } catch (e) {}
        nativeSave(text);
        const time = new Date().toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' });
        $('saveState').textContent = t('savedAt', { time });
    }
    function save() {
        recordOverrides();
        captureUndoStep();
        clearTimeout(saveTimer);
        saveTimer = setTimeout(persist, 250);
    }
    function flush() { if (saveTimer) { clearTimeout(saveTimer); saveTimer = null; persist(); } }
    addEventListener('pagehide', flush);
    document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'hidden') flush(); });
    window.mizanFlush = flush;

    /* ===== Undo within this session ===== */
    const UNDO_LIMIT = 100;
    const undoStack = [];
    let undoCurrent = snapshot(), undoEditEl = null, undoEditAt = 0, restoringUndo = false;
    function snapshot() { const s = JSON.parse(JSON.stringify(S)); delete s.updatedAt; return JSON.stringify(s); }
    function activeEditElement() {
        const el = document.activeElement;
        return el && (el.isContentEditable || /^(INPUT|SELECT|TEXTAREA)$/.test(el.tagName)) ? el : null;
    }
    function updateUndoButton() {
        const b = $('btnUndo');
        b.disabled = undoStack.length === 0;
        b.title = undoStack.length ? t('undoSome', { n: undoStack.length }) : t('undoNone');
    }
    function resetUndo() { undoStack.length = 0; undoCurrent = snapshot(); undoEditEl = null; undoEditAt = 0; updateUndoButton(); }
    function captureUndoStep() {
        if (restoringUndo) return;
        const next = snapshot();
        if (next === undoCurrent) return;
        const el = activeEditElement(), now = Date.now();
        if (!(el && el === undoEditEl && (now - undoEditAt) < 1500)) {
            undoStack.push(undoCurrent);
            if (undoStack.length > UNDO_LIMIT) undoStack.shift();
        }
        undoCurrent = next; undoEditEl = el; undoEditAt = now;
        updateUndoButton();
    }
    function undoLastChange() {
        if (!undoStack.length) return;
        const previous = undoStack.pop();
        restoringUndo = true;
        try {
            S = normalize(JSON.parse(previous));
            undoCurrent = snapshot(); undoEditEl = null; undoEditAt = 0;
            renderAll(); save();
        } finally { restoringUndo = false; updateUndoButton(); }
    }

    const selectAll = el => requestAnimationFrame(() => {
        const r = document.createRange(); r.selectNodeContents(el);
        const s = getSelection(); s.removeAllRanges(); s.addRange(r);
    });
    const enterBlur = e => { if (e.key === 'Enter') { e.preventDefault(); e.target.blur(); } };
    function bindText(el, set) {
        el.addEventListener('input', () => { set(el.textContent); save(); });
        el.addEventListener('keydown', enterBlur);
    }
    /* Editing a row's text drops its language key: from then on it is the user's own text. */
    function bindRowText(el, o, field) {
        el.addEventListener('input', () => { o[field] = el.textContent; delete o[field + 'Key']; save(); });
        el.addEventListener('keydown', enterBlur);
    }
    /* A tap anywhere on the source's brackets starts writing in it, and clearing it leaves it truly empty (Safari keeps a <br>). */
    document.addEventListener('click', e => {
        const wrap = e.target.closest && e.target.closest('.tag-wrap');
        const tag = wrap && wrap.querySelector('.tag[contenteditable]');
        if (!tag || document.activeElement === tag) return;
        tag.focus();
        const r = document.createRange(); r.selectNodeContents(tag); r.collapse(false);
        const s = getSelection(); s.removeAllRanges(); s.addRange(r);
    });
    document.addEventListener('input', e => {
        const el = e.target;
        if (el.classList && el.classList.contains('tag') && !el.textContent && el.firstChild) el.textContent = '';
    });
    function bindAmt(el, get, set) {
        el.addEventListener('focus', () => { const v = get() || 0; el.textContent = (v % 1 !== 0) ? String(v) : String(v || ''); selectAll(el); });
        el.addEventListener('keydown', enterBlur);
        el.addEventListener('input', () => { set(parseNum(el.textContent)); recompute(); save(); });
        el.addEventListener('blur', () => { el.textContent = fmt(get()); recompute(); save(); });
    }
    function blockNegativeInput(el) {
        el.addEventListener('beforeinput', e => { if (e.data && /[-−]/.test(e.data)) e.preventDefault(); });
        el.addEventListener('paste', e => { if (/[-−]/.test((e.clipboardData || window.clipboardData).getData('text'))) e.preventDefault(); });
    }
    const tickSVG = '<svg viewBox="0 0 24 24" fill="none" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6L9 17l-5-5"/></svg>';

    /* ===== Calculations ===== */
    const isMonthlyMargin = item => !!(item && (item.kind === 'monthlyMargin' || isMarginName(nameOf(item))));
    const isTaskMargin = item => !!(item && (item.kind === 'taskMargin' || isMarginName(nameOf(item))));
    const groupItemsSum = g => (g.items || []).reduce((s, i) => s + (isTaskMargin(i) ? 0 : (i.amount || 0)), 0);
    function syncTaskMargins() {
        S.groups.forEach(g => {
            const m = (g.items || []).find(isTaskMargin);
            if (m) m.amount = roundMoney((Number(g.total) || 0) - groupItemsSum(g));
        });
    }
    /* The row's amount for this month: the month's own value if set, else the base amount. */
    const effAmount = item => (item && item.override != null) ? item.override : ((item && item.amount) || 0);
    /* A transfer equals the sum of the expenses with the same source, else it stays manual.
       The first transfer always adds monthly savings and ▼ of the surplus row. A manual row that becomes first
       keeps its own amount in manualBase and gets it back when it leaves the first place;
       kind 'savingsTransfer' marks a first row whose amount was computed, so it is never kept as manual. */
    function transferTagTotal(x) {
        const tag = normName(tagOf(x));
        if (!tag) return null;
        const matching = S.expenses.filter(e => !isMonthlyMargin(e) && normName(tagOf(e)) === tag);
        if (!matching.length) return null;
        return roundMoney(matching.reduce((sum, e) => sum + effAmount(e), 0));
    }
    function transferComputed(x) {
        if (!x) return null;
        const tagged = transferTagTotal(x);
        if (!isSavingsTransfer(x)) {
            delete x.kind;
            if (tagged != null) return tagged;
            if (x.manualBase != null) { x.amount = x.manualBase; delete x.manualBase; }
            return null;
        }
        if (tagged == null && x.manualBase == null && x.kind !== 'savingsTransfer') x.manualBase = x.amount || 0;
        x.kind = 'savingsTransfer';
        return roundMoney((S.monthlySavings || 0) + (tagged || 0) + usedFlowTotals().down);
    }
    function syncTransfers() { S.transfers.forEach(x => { const v = transferComputed(x); if (v != null) x.amount = v; }); }
    const calculatedExpenseValue = () => (S.salary || 0) + S.extras.reduce((sum, i) => sum + (i.amount || 0), 0) - (S.monthlySavings || 0);
    /* The budget month, "2027-03": it starts on the day the user chose (S.monthStart), such as the salary's day. */
    function cycleKey(date, back) {
        const d = new Date(date.getFullYear(), date.getMonth() - (date.getDate() >= S.monthStart ? 0 : 1) - (back || 0), 1);
        return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0');
    }
    /* ▼ in the margin row moves an amount to the surplus row, where it stays for the coming months (marginSurplus).
       It is taken from the margin of the month it was sent in alone, so the next month starts with a full margin. */
    const marginSendNow = () => (S.marginSend && S.marginSend.month === cycleKey(new Date())) ? S.marginSend : null;
    const marginSent = () => { const m = marginSendNow(); return m && m.on ? Math.max(0, roundMoney(m.amount)) : 0; };
    /* The surplus = the current surplus, the rows added to the surplus part of the savings section, and what came from
       the margin. The surplus row links it to the rest: ▲ moves an amount to the expense margin, ▼ to the savings
       balance; what is left after both is the available surplus at the top. */
    const customSurplusPool = () => {
        const sec = (S.savingsLayout && S.savingsLayout[0]) || [];
        return S.savingsRows.filter(r => sec.includes(r.id)).reduce((t, r) => t + Math.max(0, Number(r.amount) || 0), 0);
    };
    const savingsSurplusPool = () => roundMoney(Math.max(0, roundMoney(S.surplus)) + customSurplusPool());
    const combinedSurplusPool = () => Math.max(0, roundMoney(savingsSurplusPool() + (S.marginSurplus || 0)));
    function usedFlowTotals() {
        const f = S.usedFlow || {}, a = combinedSurplusPool();
        const up = f.upOn ? Math.min(Math.max(0, Number(f.up) || 0), a) : 0;
        const down = f.downOn ? Math.min(Math.max(0, Number(f.down) || 0), a - up) : 0;
        return { up: roundMoney(up), down: roundMoney(down) };
    }
    const surplusUsedValue = () => { const f = usedFlowTotals(); return roundMoney(f.up + f.down); };
    const surplusTotal = () => Math.max(0, roundMoney(combinedSurplusPool() - surplusUsedValue()));
    const savingsBalance = () => roundMoney((S.savings || 0) + usedFlowTotals().down);
    /* The margin = expenses minus every other expense row, plus the ▲ amount of the surplus row, minus what was sent to the surplus this month. */
    function syncMonthlyMargin(expenseValue = calculatedExpenseValue()) {
        const margin = S.expenses.find(isMonthlyMargin);
        if (!margin) return null;
        const others = S.expenses.reduce((sum, i) => sum + (isMonthlyMargin(i) ? 0 : effAmount(i)), 0);
        margin.amount = roundMoney(roundMoney(expenseValue - others) + usedFlowTotals().up - marginSent());
        return margin;
    }
    function calc() {
        const income = (S.salary || 0) + S.extras.reduce((s, e) => s + (e.amount || 0), 0);
        const exp = income - (S.monthlySavings || 0);
        syncMonthlyMargin(exp); syncTransfers(); syncTaskMargins();
        let left = 0;
        S.groups.forEach(g => g.items.forEach(i => { if (!i.done) left += i.amount || 0; }));
        return { income, exp, tasksLeft: left };
    }

    function setSurplus(el, v) {
        const amount = Math.max(0, v || 0);
        el.textContent = (amount > 0 ? '+' : '') + fmt(amount);
        el.classList.toggle('pos', amount > 0);
        el.classList.toggle('neutral', amount <= 0);
    }
    function renderSurplusUsed() {
        const v = combinedSurplusPool(), amt = $('surplusUsedAmt');
        if (document.activeElement !== amt) amt.textContent = fmt(v);
        if ((S.fieldColors.surplusUsed || {}).amountColor) amt.style.removeProperty('color');
        else amt.style.color = v > 0 ? 'var(--pos)' : 'var(--muted)';
    }

    function recompute() {
        const c = calc();
        const margin = S.expenses.find(isMonthlyMargin);
        if (margin) {
            const row = document.querySelector('[data-id="' + margin.id + '"]');
            if (row) { const a = row.querySelector('.amt'); if (a) a.textContent = fmt(margin.amount); applyRowColors(row, margin); const sent = row.querySelector('.flow-n'); if (sent && document.activeElement !== sent) sent.textContent = fmt(marginSent()); }
        }
        S.transfers.forEach(x => {
            if (transferComputed(x) == null) return;
            const cell = document.querySelector('#transferRows [data-id="' + x.id + '"] .amt');
            if (cell && document.activeElement !== cell) cell.textContent = fmt(x.amount);
        });
        S.expenses.forEach(renderBaseAsk);
        renderSurplusUsed();
        $('kIncome').textContent = fmt(c.income);
        $('kExp').textContent = fmt(c.exp);
        $('kMonthly').textContent = fmt(S.monthlySavings || 0);
        $('kSavings').textContent = fmt(savingsBalance());
        if (document.activeElement !== $('savingsAmt')) $('savingsAmt').textContent = fmt(savingsBalance());
        $('kTasksLeft').textContent = fmt(c.tasksLeft);
        setSurplus($('kAfter'), surplusTotal());
        $('incomeTotal').textContent = fmt(c.income);
        $('expTotal').textContent = fmt(c.exp);
        $('tasksLeft').textContent = fmt(c.tasksLeft);
        $('svTasksLeft').textContent = fmt(c.tasksLeft);
        S.groups.forEach(g => {
            const m = g.items.find(isTaskMargin);
            if (m) {
                const row = document.querySelector('[data-gid="' + g.id + '"] [data-id="' + m.id + '"]');
                if (row) { const a = row.querySelector('.amt'); if (a) a.textContent = fmt(m.amount); applyRowColors(row, m); }
            }
            const totalEl = document.querySelector('[data-gtotal="' + g.id + '"]');
            if (totalEl && document.activeElement !== totalEl) totalEl.textContent = fmt(Number(g.total) || 0);
            const restEl = document.querySelector('[data-grest="' + g.id + '"]');
            if (restEl) {
                if (m && m.done) {
                    const rv = (typeof m.restValue === 'number') ? m.restValue : (m.amount || 0);
                    restEl.innerHTML = esc(t('left')) + ' <span class="g-rest">' + fmt(rv) + '</span>';
                } else if (isGroupComplete(g)) restEl.innerHTML = '— <span class="done-mark">' + esc(t('complete')) + '</span>';
                else restEl.innerHTML = '';
            }
        });
    }

    /* ===== Colours ===== */
    const palette = $('palette');
    let paletteTarget = null, paletteMode = 'amount';
    function hidePalette() { palette.hidden = true; paletteTarget = null; }
    function applyRowColors(rowEl, obj) {
        rowEl.classList.toggle('name-colored', !!obj.nameColor);
        rowEl.classList.toggle('source-colored', !!obj.sourceColor);
        rowEl.classList.toggle('amount-colored', !!obj.amountColor);
        rowEl.classList.toggle('unit-colored', !!obj.unitColor);
        rowEl.classList.toggle('colored', !!(obj.nameColor || obj.sourceColor || obj.amountColor || obj.unitColor));
        [['unitColor', '--unitc'], ['nameColor', '--namec'], ['sourceColor', '--sourcec'], ['amountColor', '--amtc']].forEach(([k, v]) => {
            if (obj[k]) rowEl.style.setProperty(v, obj[k]); else rowEl.style.removeProperty(v);
        });
    }
    function setPaletteMode(mode) {
        paletteMode = mode;
        palette.querySelectorAll('[data-target]').forEach(b => b.classList.toggle('active', b.dataset.target === mode));
    }
    function openPalette(btn, obj, rowEl, opts, rerender) {
        const hasSource = !!rowEl.querySelector('.tag-wrap');
        const hasAmount = !!opts.amt;
        const hasUnit = !!rowEl.querySelector('.unit-n');
        const canOverride = !!opts.override && !rowEl.classList.contains('computed');
        paletteTarget = { obj, rowEl, hasSource, hasAmount, hasUnit, rerender };
        palette.querySelector('[data-target="unit"]').hidden = !hasUnit;
        const sourceButton = palette.querySelector('[data-target="source"]');
        const amountButton = palette.querySelector('[data-target="amount"]');
        const overrideButton = palette.querySelector('[data-action="override"]');
        sourceButton.disabled = !hasSource;
        sourceButton.title = hasSource ? t('sourceOnly') : t('noSource');
        amountButton.disabled = !hasAmount;
        amountButton.title = hasAmount ? t('amountOnly') : t('noAmount');
        $('paletteActions').hidden = !canOverride;
        overrideButton.hidden = hasUnit;
        const dailyButton = palette.querySelector('[data-action="daily"]');
        dailyButton.hidden = obj.override != null;
        dailyButton.textContent = hasUnit ? t('dailyOff') : t('dailyOn');
        overrideButton.textContent = obj.override == null ? t('override') : t('overrideOff');
        overrideButton.title = obj.override == null ? t('overrideTitle') : t('overrideOffTitle');
        setPaletteMode(hasAmount ? 'amount' : (hasSource ? 'source' : 'name'));
        palette.hidden = false;
        const r = btn.getBoundingClientRect(), pw = palette.offsetWidth, ph = palette.offsetHeight;
        let left = Math.max(8, Math.min(r.left + r.width / 2 - pw / 2, innerWidth - pw - 8));
        let top = r.bottom + 6;
        if (top + ph > innerHeight - 8) top = r.top - ph - 6;
        palette.style.left = left + 'px';
        palette.style.top = top + 'px';
    }
    palette.addEventListener('click', e => {
        const b = e.target.closest('button');
        if (!b || !paletteTarget || b.disabled) return;
        if (b.dataset.action === 'override') {
            const { obj, rerender } = paletteTarget;
            if (!rerender) return;
            const entering = obj.override == null, rowId = obj.id;
            if (entering) obj.override = obj.amount || 0; else delete obj.override;
            hidePalette(); rerender(); recompute(); save();
            if (entering) { const nf = document.querySelector('[data-id="' + rowId + '"] .override-amt'); if (nf) nf.focus(); }
            return;
        }
        if (b.dataset.action === 'daily') {
            const { obj, rerender } = paletteTarget;
            if (!rerender) return;
            const on = obj.unit !== 'daily';
            if (on) obj.unit = 'daily'; else { delete obj.unit; delete obj.unitColor; }
            hidePalette(); rerender(); recompute(); save();
            if (on) { const n = document.querySelector('[data-id="' + obj.id + '"] .unit-n'); if (n) n.focus(); }
            return;
        }
        if (b.dataset.target) { setPaletteMode(b.dataset.target); return; }
        if (!b.hasAttribute('data-c')) return;
        const c = b.dataset.c, p = paletteTarget;
        const set = (key, ok) => { if (!ok) return; if (c) p.obj[key] = c; else delete p.obj[key]; };
        set('nameColor', paletteMode === 'name' || paletteMode === 'all');
        set('sourceColor', (paletteMode === 'source' || paletteMode === 'all') && p.hasSource);
        set('amountColor', (paletteMode === 'amount' || paletteMode === 'all') && p.hasAmount);
        set('unitColor', (paletteMode === 'unit' || paletteMode === 'all') && p.hasUnit);
        applyRowColors(p.rowEl, p.obj);
        renderSurplusUsed(); save(); hidePalette();
    });
    document.addEventListener('click', e => { if (!palette.hidden && !e.target.closest('#palette') && !e.target.closest('.paint')) hidePalette(); });
    addEventListener('scroll', () => { if (!palette.hidden) hidePalette(); }, true);

    const STATIC_COLOR_FIELDS = {
        salary: 'salaryColorField', monthlySavings: 'monthlySavingsColorField', savings: 'savingsColorField',
        tasksLeft: 'tasksLeftColorField', surplus: 'surplusColorField', advance: 'advanceColorField', surplusUsed: 'surplusUsedField'
    };
    const applyStaticFieldColors = () => Object.entries(STATIC_COLOR_FIELDS).forEach(([k, id]) => applyRowColors($(id), S.fieldColors[k]));
    Object.entries(STATIC_COLOR_FIELDS).forEach(([k, id]) => {
        const btn = $(id).querySelector('[data-field-paint]');
        btn.addEventListener('click', () => { if (Date.now() - svDragEnd < 400) return; openPalette(btn, S.fieldColors[k], $(id), { amt: true }); });
    });

    /* ===== Drag to reorder ===== */
    function enableDrag(handle, itemEl, containerEl, getList, onClick, afterReorder) {
        handle.addEventListener('pointerdown', e => {
            if (e.button !== undefined && e.button !== 0) return;
            e.preventDefault();
            const sx = e.clientX, sy = e.clientY;
            const selector = itemEl.classList.contains('group') ? ':scope > .group' : ':scope > .row';
            let dragging = false;
            const move = ev => {
                if (!dragging && Math.hypot(ev.clientX - sx, ev.clientY - sy) > 5) {
                    dragging = true; itemEl.classList.add('dragging'); document.body.classList.add('reordering'); hidePalette();
                }
                if (!dragging) return;
                ev.preventDefault();
                let before = null;
                for (const s of [...containerEl.querySelectorAll(selector)].filter(el => el !== itemEl)) {
                    const r = s.getBoundingClientRect();
                    if (ev.clientY < r.top + r.height / 2) { before = s; break; }
                }
                if (before) containerEl.insertBefore(itemEl, before); else containerEl.appendChild(itemEl);
            };
            const up = () => {
                document.removeEventListener('pointermove', move);
                document.removeEventListener('pointerup', up);
                document.removeEventListener('pointercancel', up);
                if (dragging) {
                    itemEl.classList.remove('dragging'); document.body.classList.remove('reordering');
                    const list = getList();
                    const order = [...containerEl.querySelectorAll(selector)].map(el => el.dataset.id || el.dataset.gid);
                    list.sort((a, b) => order.indexOf(a.id) - order.indexOf(b.id));
                    if (afterReorder) afterReorder(list);
                    save();
                } else if (onClick) onClick();
            };
            document.addEventListener('pointermove', move);
            document.addEventListener('pointerup', up);
            document.addEventListener('pointercancel', up);
        });
    }

    /* A daily row shows its daily amount beside the source; the month's amount is that times 30. */
    const unitRule = o => o.unit === 'daily' ? { per: 30, label: t('unitDaily'), title: t('unitDailyTitle') } : null;
    const unitValue = (o, u) => Math.round(roundMoney((((o.override != null) ? o.override : o.amount) || 0) / u.per) * 100) / 100;

    /* ===== «Make it the base amount?» after three months in a row changed the same way ===== */
    const HISTORY_MONTHS = 12;
    const isOverridden = o => !isMonthlyMargin(o) && !unitRule(o) && o.override != null && o.override !== (o.amount || 0);
    /* Runs with every save and writes the current month's record only. */
    function recordOverrides(now) {
        const date = now || new Date(), month = cycleKey(date), oldest = cycleKey(date, HISTORY_MONTHS - 1);
        /* Going back to the base amount in the month's last week prepares the next month, so this month's record stays. */
        const next = new Date(date.getFullYear(), date.getMonth() + (date.getDate() >= S.monthStart ? 1 : 0), S.monthStart);
        const closing = next - date <= 7 * 86400000;
        const items = new Map(S.expenses.map(e => [e.id, e]));
        S.overrideHistory = S.overrideHistory.filter(r => {
            const o = items.get(r.id);
            return o && r.month >= oldest && (r.month !== month || (closing && o.override == null));
        });
        S.expenses.filter(isOverridden).forEach(o => S.overrideHistory.push({ id: o.id, month, base: o.amount || 0, override: o.override }));
    }
    /* { median, direction } when the row deserves the question, else null. */
    function baseSuggestion(o, now) {
        if (!isOverridden(o)) return null;
        const date = now || new Date(), base = o.amount || 0, direction = Math.sign(o.override - base), values = [o.override];
        for (let back = 1; back <= 2; back++) {
            const month = cycleKey(date, back), r = S.overrideHistory.find(x => x.id === o.id && x.month === month);
            if (!r || r.base !== base || Math.sign(r.override - base) !== direction) return null;
            values.push(r.override);
        }
        const median = values.sort((a, b) => a - b)[1], no = o.baseAskNo;
        /* After «No» it asks again only when the direction turns or the usual amount moves by 20%. */
        if (no && no.direction === direction && Math.abs(median - no.median) < Math.max(1, no.median * 0.2)) return null;
        return { median, direction };
    }
    /* The line is updated in place, so a tap on its button is not lost when the amount loses the focus. */
    function renderBaseAsk(o) {
        const rowEl = $('expenseRows').querySelector('.row[data-id="' + o.id + '"]');
        if (!rowEl) return;
        let line = rowEl.nextElementSibling;
        if (line && !line.classList.contains('base-ask')) line = null;
        const s = baseSuggestion(o);
        if (!s) { if (line) line.remove(); return; }
        if (!line) {
            line = document.createElement('div');
            line.className = 'base-ask';
            line.innerHTML = '<span></span><button type="button" data-answer="yes">' + esc(t('yes')) + '</button><button type="button" data-answer="no">' + esc(t('no')) + '</button>';
            line.addEventListener('click', e => { const b = e.target.closest('[data-answer]'); if (b) answerBaseAsk(o, b.dataset.answer === 'yes'); });
            rowEl.after(line);
        }
        const text = t('baseAsk', { v: fmt(s.median) }), span = line.querySelector('span');
        if (span.textContent !== text) span.textContent = text;
    }
    function answerBaseAsk(o, yes) {
        const s = baseSuggestion(o);
        if (!s) return;
        if (yes) { o.amount = s.median; delete o.override; delete o.baseAskNo; }
        else o.baseAskNo = { direction: s.direction, median: s.median };
        renderExpenses(); recompute(); save();
    }

    /* ===== Rows ===== */
    function rowHTML(o, opts) {
        const marginComputed = opts.monthlyMargin && isMonthlyMargin(o);
        const taskMarginComputed = opts.tick && isTaskMargin(o);
        const fullComputed = marginComputed || taskMarginComputed;
        const hasTag = !!opts.tag && !marginComputed;
        const transferLinked = opts.transferLink && transferComputed(o) != null;
        const amtComputed = fullComputed || transferLinked;
        const savingsTransfer = transferLinked && isSavingsTransfer(o);
        const computedTitle = marginComputed ? t('computedMargin')
            : (taskMarginComputed ? t('computedTaskMargin')
            : (savingsTransfer ? t('savingsLinked', { tag: tagOf(o) })
            : (transferLinked ? t('linked', { tag: tagOf(o) }) : '')));
        const sendOn = marginComputed && !!(marginSendNow() || {}).on;
        const sendCell = marginComputed ? '<span class="flow-wrap" title="' + esc(t('flowOut')) + '">[<span class="flow out' + (sendOn ? ' on' : '') + '"><i role="button" tabindex="0" aria-label="' + esc(t('flowOut')) + '">▼</i><span class="flow-n"' + (sendOn ? ' contenteditable="plaintext-only" inputmode="decimal" enterkeyhint="done"' : '') + '>' + fmt(marginSent()) + '</span></span>]</span>' : '';
        const overriding = opts.override && !amtComputed && o.override != null;
        const unit = opts.override && !amtComputed && unitRule(o);
        const colored = o.nameColor || o.sourceColor || o.amountColor || o.unitColor;
        const colorStyle = (o.nameColor ? '--namec:' + esc(o.nameColor) + ';' : '') + (o.sourceColor ? '--sourcec:' + esc(o.sourceColor) + ';' : '') + (o.amountColor ? '--amtc:' + esc(o.amountColor) + ';' : '') + (o.unitColor ? '--unitc:' + esc(o.unitColor) + ';' : '');
        let struckAmtCell = '', amtCell = '';
        if (opts.amt) {
            if (overriding) {
                struckAmtCell = '<span class="amt base-struck" title="' + esc(t('baseAmount')) + '">' + fmt(o.amount) + '</span>';
                amtCell = '<span class="amt override-amt" contenteditable="plaintext-only" inputmode="decimal" enterkeyhint="done" title="' + esc(t('monthAmount')) + '">' + fmt(o.override) + '</span>';
            } else {
                amtCell = '<span class="amt"' + (amtComputed ? ' title="' + esc(computedTitle) + '"' : ' contenteditable="plaintext-only" inputmode="decimal" enterkeyhint="done"') + '>' + fmt(o.amount) + '</span>';
            }
        }
        const paintTitle = fullComputed ? t('changeColour') : (opts.override ? (unit ? t('dragUnit') : t('dragOverride')) : (hasTag ? t('dragTag') : t('dragNoTag')));
        return '<div class="row color-field' + ((opts.tick && o.done) ? ' done' : '') + (colored ? ' colored' : '') + (o.nameColor ? ' name-colored' : '') + (o.sourceColor ? ' source-colored' : '') + (o.amountColor ? ' amount-colored' : '') + (o.unitColor ? ' unit-colored' : '') + (fullComputed ? ' computed' : '') + (transferLinked ? ' amt-linked' : '') + (overriding ? ' overriding' : '') + (unit ? ' has-unit' : '') + '" data-id="' + o.id + '"' + (colorStyle ? ' style="' + colorStyle + '"' : '') + (fullComputed ? ' title="' + esc(computedTitle) + '" aria-readonly="true"' : '') + '>' +
            (fullComputed ? '' : '<button class="x" title="' + esc(t('del')) + '" aria-label="' + esc(t('del')) + '">×</button>') +
            '<button class="paint' + (fullComputed ? ' field-paint' : '') + '" type="button" title="' + esc(paintTitle) + '"><span class="dot"></span></button>' +
            (opts.tick ? '<button class="tick' + (o.done ? ' on' : '') + '" title="' + esc(t('done')) + '" aria-label="' + esc(t('done')) + '">' + tickSVG + '</button>' : '') +
            '<span class="name"' + (fullComputed ? '' : ' contenteditable="plaintext-only"') + '>' + esc(nameOf(o)) + '</span>' +
            (opts.amountBeforeSource ? amtCell : '') +
            (hasTag ? '<span class="tag-wrap">(<span class="tag" contenteditable="plaintext-only" data-placeholder="' + esc(t('source')) + '">' + esc(tagOf(o)) + '</span>)</span>' : '') +
            (unit ? '<span class="unit-wrap" title="' + esc(unit.title) + '">[<span class="unit-n" contenteditable="plaintext-only" inputmode="decimal" enterkeyhint="done">' + unitValue(o, unit) + '</span><span class="unit-l">' + esc(unit.label) + '</span>]</span>' : '') +
            struckAmtCell + sendCell + (opts.amountBeforeSource ? '' : amtCell) +
            '</div>';
    }

    function bindRow(rowEl, list, o, opts, rerender) {
        const marginComputed = opts.monthlyMargin && isMonthlyMargin(o);
        const taskMarginComputed = opts.tick && isTaskMargin(o);
        const transferLinked = opts.transferLink && transferComputed(o) != null;
        if (taskMarginComputed) {
            const mp = rowEl.querySelector('.paint');
            mp.addEventListener('click', () => openPalette(mp, o, rowEl, { amt: true }));
            rowEl.querySelector('.tick').addEventListener('click', () => {
                o.done = !o.done;
                if (o.done) { syncTaskMargins(); o.restValue = o.amount || 0; o.completedAt = o.completedAt || new Date().toISOString(); }
                else { delete o.restValue; delete o.completedAt; }
                renderGroups(); recompute(); save();
            });
            return;
        }
        if (marginComputed) {
            const mp = rowEl.querySelector('.paint');
            mp.addEventListener('click', () => openPalette(mp, o, rowEl, { amt: true }));
            bindMarginSend(rowEl);
            return;
        }
        rowEl.querySelector('.x').addEventListener('click', async () => {
            if (opts.taskGroup && o.done && !await ask(t('deleteDoneItem'))) return;
            const i = list.indexOf(o);
            if (i > -1) list.splice(i, 1);
            rerender(); recompute(); save();
        });
        const paintBtn = rowEl.querySelector('.paint');
        enableDrag(paintBtn, rowEl, rowEl.parentElement, () => list, () => openPalette(paintBtn, o, rowEl, opts, rerender),
            opts.monthlyMargin ? current => { current.sort((a, b) => Number(isMonthlyMargin(a)) - Number(isMonthlyMargin(b))); rerender(); } : (opts.transferLink ? () => { recompute(); rerender(); } : null));
        const nameEl = rowEl.querySelector('.name');
        bindRowText(nameEl, o, 'name');
        nameEl.addEventListener('input', () => {
            if (opts.monthlyMargin && isMarginName(o.name)) { o.kind = 'monthlyMargin'; rerender(); recompute(); }
            if (opts.taskGroup && isMarginName(o.name)) { o.kind = 'taskMargin'; rerender(); recompute(); }
        });
        if (opts.tag) {
            const tagEl = rowEl.querySelector('.tag');
            if (opts.transferLink) {
                tagEl.addEventListener('input', () => { o.tag = tagEl.textContent; delete o.tagKey; recompute(); save(); });
                tagEl.addEventListener('keydown', enterBlur);
                tagEl.addEventListener('blur', () => rerender());
            } else {
                bindRowText(tagEl, o, 'tag');
                if (opts.monthlyMargin !== undefined) tagEl.addEventListener('blur', () => { renderTransfers(); recompute(); });
            }
        }
        if (opts.amt && !transferLinked) {
            if (opts.override && o.override != null) {
                const ov = rowEl.querySelector('.override-amt');
                if (ov) bindAmt(ov, () => o.override, v => { o.override = Math.max(0, v); });
            } else {
                bindAmt(rowEl.querySelector('.amt'), () => o.amount, v => { o.amount = v; });
            }
            const unitEl = rowEl.querySelector('.unit-n');
            const u = unitRule(o);
            if (unitEl && u) {
                const amtEl = rowEl.querySelector(o.override != null ? '.override-amt' : '.amt');
                const getAmt = () => (o.override != null ? o.override : o.amount) || 0;
                if (amtEl) amtEl.addEventListener('input', () => { unitEl.textContent = unitValue(o, u); });
                blockNegativeInput(unitEl);
                unitEl.addEventListener('focus', () => selectAll(unitEl));
                unitEl.addEventListener('keydown', enterBlur);
                unitEl.addEventListener('input', () => {
                    const v = roundMoney(Math.max(0, parseNum(unitEl.textContent)) * u.per);
                    if (o.override != null) o.override = v; else o.amount = v;
                    if (amtEl) amtEl.textContent = fmt(getAmt());
                    recompute(); save();
                });
                unitEl.addEventListener('blur', () => { unitEl.textContent = unitValue(o, u); recompute(); save(); });
            }
        }
        if (opts.tick) rowEl.querySelector('.tick').addEventListener('click', () => {
            o.done = !o.done;
            if (o.done) o.completedAt = o.completedAt || new Date().toISOString(); else delete o.completedAt;
            rowEl.classList.toggle('done', o.done);
            rowEl.querySelector('.tick').classList.toggle('on', o.done);
            if (opts.taskGroup) rerender();
            recompute(); save();
        });
    }

    function bindMarginSend(rowEl) {
        const arrow = rowEl.querySelector('.flow.out i'), n = rowEl.querySelector('.flow.out .flow-n');
        /* What it starts from is read once, when the writing begins, so half-typed numbers do not change it. */
        let base = 0, room = 0;
        const start = () => {
            base = (S.marginSurplus || 0) - marginSent();
            room = Math.max(0, roundMoney(syncMonthlyMargin().amount + marginSent()));
        };
        const put = (on, v) => {
            const amount = Math.min(Math.max(0, roundMoney(v)), room);
            S.marginSend = { month: cycleKey(new Date()), on, amount };
            S.marginSurplus = Math.max(0, roundMoney(base + amount));
        };
        const toggle = () => {
            const on = !(marginSendNow() || {}).on;
            start(); put(on, 0);
            renderExpenses(); recompute(); save();
            if (on) { const el = document.querySelector('#expenseRows .flow.out .flow-n'); if (el) el.focus(); }
        };
        arrow.addEventListener('click', toggle);
        arrow.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); toggle(); } });
        if (!n.hasAttribute('contenteditable')) return;
        start();
        n.addEventListener('focus', start);
        bindAmt(n, marginSent, v => put(true, v));
        blockNegativeInput(n);
    }

    function renderList(containerId, list, opts, rerender) {
        const c = $(containerId);
        c.innerHTML = list.map(o => rowHTML(o, opts)).join('');
        c.querySelectorAll('.row').forEach(rowEl => {
            const o = list.find(x => x.id === rowEl.dataset.id);
            if (o) bindRow(rowEl, list, o, opts, rerender);
        });
    }
    const renderExtras = () => renderList('extraRows', S.extras, { amt: true }, renderExtras);
    const renderExpenses = () => {
        S.expenses.forEach(e => { if (unitRule(e) && e.override != null) { e.amount = e.override; delete e.override; } });
        syncMonthlyMargin();
        S.expenses = S.expenses.filter(e => !isMonthlyMargin(e)).concat(S.expenses.filter(isMonthlyMargin));
        renderList('expenseRows', S.expenses, { amt: true, tag: true, monthlyMargin: true, override: true }, renderExpenses);
        S.expenses.forEach(renderBaseAsk);
    };
    const renderTransfers = () => renderList('transferRows', S.transfers, { amt: true, tag: true, transferLink: true }, renderTransfers);
    const renderPayments = () => renderList('paymentRows', S.payments, { tag: true }, renderPayments);

    /* ===== Tasks ===== */
    const isGroupComplete = g => !!(g.items && g.items.length && g.items.every(i => i.done));
    function archiveGroup(group) {
        if (!isGroupComplete(group)) return;
        const archivedAt = new Date().toISOString();
        S.taskArchive.push({
            id: group.id, nameKey: group.nameKey, name: group.name, total: group.total, sourceLabel: group.sourceLabel, archivedAt,
            items: group.items.map(i => ({ ...i, done: true, completedAt: i.completedAt || archivedAt }))
        });
        S.groups = S.groups.filter(g => g !== group);
        renderGroups(); recompute(); save();
    }
    function restoreArchivedGroup(group) {
        S.taskArchive = S.taskArchive.filter(g => g !== group);
        S.groups.push({
            id: group.id || uid(), nameKey: group.nameKey, name: group.name || '',
            total: (typeof group.total === 'number') ? group.total : (group.items || []).reduce((s, i) => s + (i.amount || 0), 0),
            sourceLabel: group.sourceLabel || 'savings', collapsed: false,
            items: (group.items || []).map(i => {
                const r = { ...i, done: false };
                delete r.completedAt; delete r.fundingSource; delete r.restValue;
                if (isMarginName(nameOf(r))) r.kind = 'taskMargin';
                return r;
            })
        });
        normalize(S);
        renderGroups(); recompute(); save();
    }
    function renderTaskArchive() {
        $('archiveCount').textContent = String(S.taskArchive.length);
        const rows = [...S.taskArchive].sort((a, b) => String(b.archivedAt || '').localeCompare(String(a.archivedAt || '')));
        $('archiveList').innerHTML = rows.map(g => {
            const total = (g.items || []).reduce((sum, i) => sum + (i.amount || 0), 0);
            const date = g.archivedAt ? new Intl.DateTimeFormat(locale(), { dateStyle: 'medium' }).format(new Date(g.archivedAt)) : '—';
            const items = (g.items || []).map(i => esc(nameOf(i)) + ' — ' + fmt(i.amount)).join(' • ');
            return '<article class="archive-card">' +
                '<div class="archive-card-head"><b>' + esc(nameOf(g)) + '</b><div class="archive-card-actions"><span>' + esc(date) + '</span><button class="archive-restore" type="button" data-restore-id="' + esc(g.id) + '">' + esc(t('restore')) + '</button></div></div>' +
                '<div class="archive-card-meta"><span>' + esc(t('nItems', { n: (g.items || []).length })) + '</span><span>' + esc(t('totalV', { v: fmt(total) })) + '</span></div>' +
                '<div class="archive-card-items">' + items + '</div></article>';
        }).join('') || '<div class="archive-empty">' + esc(t('archiveEmpty')) + '</div>';
        $('archiveList').querySelectorAll('[data-restore-id]').forEach(button => button.addEventListener('click', () => {
            const g = S.taskArchive.find(x => x.id === button.dataset.restoreId);
            if (!g) return;
            const total = (g.items || []).reduce((sum, i) => sum + (i.amount || 0), 0);
            ask(t('restoreAsk', { name: nameOf(g), v: fmt(total) })).then(ok => { if (ok) restoreArchivedGroup(g); });
        }));
    }
    const SOURCE_CLASS = { savings: 'sv', surplus: 'emg', margin: 'mrg' };
    const SOURCE_TEXT = { savings: 'srcSavings', surplus: 'srcSurplus', margin: 'srcMargin' };
    function renderGroups() {
        const wrap = $('groupsWrap');
        wrap.innerHTML = S.groups.map(g => {
            const complete = isGroupComplete(g), collapsed = !!g.collapsed, itemsId = 'gitems-' + g.id;
            const toggleLabel = collapsed ? t('showItems') : t('hideItems');
            const src = g.sourceLabel || 'savings';
            return '<div class="group' + (collapsed ? ' collapsed' : '') + '" data-gid="' + g.id + '">' +
                '<div class="g-head">' +
                '<button class="x" title="' + esc(t('deleteGroup')) + '" aria-label="' + esc(t('deleteGroup')) + '">×</button>' +
                '<button class="g-grip" title="' + esc(t('dragHandle')) + '"><svg viewBox="0 0 24 24" fill="currentColor"><circle cx="9" cy="5.5" r="1.6"/><circle cx="15" cy="5.5" r="1.6"/><circle cx="9" cy="12" r="1.6"/><circle cx="15" cy="12" r="1.6"/><circle cx="9" cy="18.5" r="1.6"/><circle cx="15" cy="18.5" r="1.6"/></svg></button>' +
                (complete ? '<button class="archive-group" type="button" title="' + esc(t('archiveGroup')) + '" aria-label="' + esc(t('archiveGroup')) + '">⇩</button>' : '') +
                '<span class="g-name" contenteditable="plaintext-only">' + esc(nameOf(g)) + '</span>' +
                '<button class="g-toggle" type="button" title="' + esc(toggleLabel) + '" aria-label="' + esc(toggleLabel) + '" aria-expanded="' + String(!collapsed) + '" aria-controls="' + esc(itemsId) + '"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg></button>' +
                '</div>' +
                '<div class="g-items" id="' + esc(itemsId) + '">' +
                '<div class="rows">' + g.items.map(i => rowHTML(i, { amt: true, tick: true })).join('') + '</div>' +
                '<button class="add" data-gadd="' + g.id + '">' + esc(t('addItem')) + '</button>' +
                '</div>' +
                '<div class="g-sub"><span class="g-total-wrap">' + esc(t('groupTotal')) + ' <span class="g-total amt" data-gtotal="' + g.id + '" contenteditable="plaintext-only" inputmode="decimal">' + fmt(Number(g.total) || 0) + '</span></span><span data-grest="' + g.id + '"></span>' +
                '<button class="g-source ' + SOURCE_CLASS[src] + '" type="button" title="' + esc(t('fundingTitle')) + '">' + esc(t(SOURCE_TEXT[src])) + '</button>' +
                '</div></div>';
        }).join('');
        wrap.querySelectorAll('.group').forEach(gEl => {
            const g = S.groups.find(x => x.id === gEl.dataset.gid);
            if (!g) return;
            bindRowText(gEl.querySelector('.g-name'), g, 'name');
            bindAmt(gEl.querySelector('[data-gtotal]'), () => Number(g.total) || 0, v => { g.total = Math.max(0, v); });
            gEl.querySelector('.g-source').addEventListener('click', () => {
                const cycle = ['savings', 'surplus', 'margin'];
                g.sourceLabel = cycle[(cycle.indexOf(g.sourceLabel || 'savings') + 1) % cycle.length];
                renderGroups(); recompute(); save();
            });
            const toggleBtn = gEl.querySelector('.g-toggle');
            toggleBtn.addEventListener('click', () => {
                g.collapsed = !g.collapsed;
                const label = g.collapsed ? t('showItems') : t('hideItems');
                gEl.classList.toggle('collapsed', g.collapsed);
                toggleBtn.title = label;
                toggleBtn.setAttribute('aria-label', label);
                toggleBtn.setAttribute('aria-expanded', String(!g.collapsed));
                save();
            });
            enableDrag(gEl.querySelector('.g-grip'), gEl, wrap, () => S.groups, null);
            const archiveBtn = gEl.querySelector('.archive-group');
            if (archiveBtn) archiveBtn.addEventListener('click', async () => {
                if (await ask(t('archiveAsk', { name: nameOf(g) }), { okText: t('archiveOk') })) archiveGroup(g);
            });
            gEl.querySelector('.g-head .x').addEventListener('click', async () => {
                const warning = isGroupComplete(g) ? t('deleteDoneGroup', { name: nameOf(g) }) : t('deleteGroupAsk', { name: nameOf(g) });
                if (await ask(warning, { okText: t('deleteOk') })) {
                    S.groups = S.groups.filter(x => x.id !== g.id);
                    renderGroups(); recompute(); save();
                }
            });
            gEl.querySelector('[data-gadd]').addEventListener('click', () => {
                g.items.push({ id: uid(), nameKey: 'newItem', name: '', amount: 0, done: false });
                renderGroups(); recompute(); save();
            });
            gEl.querySelectorAll('.rows .row').forEach(rowEl => {
                const o = g.items.find(x => x.id === rowEl.dataset.id);
                if (o) bindRow(rowEl, g.items, o, { amt: true, tick: true, taskGroup: g }, renderGroups);
            });
        });
        renderTaskArchive();
    }

    const archiveDialog = $('archiveDialog');
    $('btnTaskArchive').addEventListener('click', () => { renderTaskArchive(); archiveDialog.showModal(); });
    $('btnCloseArchive').addEventListener('click', () => archiveDialog.close());
    archiveDialog.addEventListener('click', e => { if (e.target === archiveDialog) archiveDialog.close(); });

    /* ===== Language ===== */
    function applyLang() {
        document.documentElement.lang = LANG;
        document.documentElement.dir = LANG === 'ar' ? 'rtl' : 'ltr';
        document.title = LANG === 'ar' ? 'ميزان' : 'Mizan';
        /* The support page learns the app, its version (from the shell), the system and the language, nothing else. */
        const android = window.MizanAndroid, v = android && android.version ? android.version() : window.MIZAN_VERSION || '';
        const os = android && android.system ? android.system() : 'ios';
        $('supportLink').href = 'https://ibnkabed-support.pages.dev/?app=mizan&v=' + encodeURIComponent(v) + '&os=' + os + '&lang=' + LANG;
        document.querySelectorAll('[data-i18n]').forEach(el => { el.textContent = t(el.dataset.i18n); });
        document.querySelectorAll('[data-i18n-title]').forEach(el => { el.title = t(el.dataset.i18nTitle); });
        document.querySelectorAll('[data-i18n-aria]').forEach(el => { el.setAttribute('aria-label', t(el.dataset.i18nAria)); });
        document.querySelectorAll('[data-i18n-ph]').forEach(el => { el.dataset.placeholder = t(el.dataset.i18nPh); });
        $('btnLang').textContent = t('langSwitch');
        $('btnLang').setAttribute('aria-label', t('langSwitch'));
        if (!$('saveState').textContent || !saveTimer) $('saveState').textContent = t('saved');
        updateUndoButton();
    }

    /* ===== The savings section and the surplus row ===== */
    let svDragEnd = 0;
    const svKeyOf = el => el.dataset.svid || Object.keys(SV_STATIC).find(k => SV_STATIC[k] === el.id) || null;
    function savingsRowHTML(r) {
        return '<div class="row color-field" data-svid="' + esc(r.id) + '">' +
            '<button class="x" type="button" aria-label="' + esc(t('removeRow')) + '">×</button>' +
            '<button class="paint" type="button"><span class="dot"></span></button>' +
            '<span class="name" contenteditable="plaintext-only">' + esc(nameOf(r)) + '</span>' +
            '<span class="tag-wrap">(<span class="tag" contenteditable="plaintext-only" data-placeholder="' + esc(t('source')) + '">' + esc(tagOf(r)) + '</span>)</span>' +
            '<span class="amt" contenteditable="plaintext-only">' + fmt(r.amount || 0) + '</span>' +
            '</div>';
    }
    function bindSavingsRow(el, r) {
        el.querySelector('.x').addEventListener('click', () => deleteSavingsRow(r.id));
        bindRowText(el.querySelector('.name'), r, 'name');
        el.querySelector('.name').addEventListener('blur', () => relinkSavingsRow(r));
        bindRowText(el.querySelector('.tag'), r, 'tag');
        const amt = el.querySelector('.amt');
        bindAmt(amt, () => r.amount, v => { r.amount = Math.max(0, v); });
        blockNegativeInput(amt);
        applyRowColors(el, r);
        const paint = el.querySelector('.paint');
        paint.addEventListener('click', () => { if (Date.now() - svDragEnd < 400) return; openPalette(paint, r, el, { amt: true }, renderSavings); });
    }
    /* Deleting is final and the row's amount goes with it; the last row of a part cannot be removed.
       savingsHidden only remembers the deleted fixed rows, so normalize does not add them back. */
    const SV_LINKED = { monthlySavings: 'monthlySavings', tasksLeft: 'kTasksLeft', savings: 'kSavings' };
    async function deleteSavingsRow(key) {
        const last = () => { const keys = S.savingsLayout.find(k => k.includes(key)); return !keys || keys.length <= 1; };
        if (last()) return;
        if ((key === 'monthlySavings' || key === 'savings') && S[key] && !await ask(t('deleteSavings', { name: t(SV_LINKED[key]) }), { okText: t('deleteOk') })) return;
        if (last()) return;
        const keys = S.savingsLayout.find(k => k.includes(key));
        keys.splice(keys.indexOf(key), 1);
        if (SV_STATIC[key]) {
            if (key !== 'tasksLeft') S[key] = 0;
            if (!S.savingsHidden.includes(key)) S.savingsHidden.push(key);
        } else S.savingsRows = S.savingsRows.filter(x => x.id !== key);
        renderAll(); save();
    }
    /* A new row given the name of a deleted calculated row becomes that row again, linked to the calculations. */
    function relinkSavingsRow(r) {
        const name = normName(nameOf(r));
        const key = S.savingsHidden.find(k => SV_LINKED[k] && Object.keys(T).some(l => normName(T[l][SV_LINKED[k]]) === name));
        const keys = S.savingsLayout.find(k => k.includes(r.id));
        if (!key || !keys) return;
        keys[keys.indexOf(r.id)] = key;
        if (key !== 'tasksLeft') S[key] = r.amount || 0;
        S.savingsHidden = S.savingsHidden.filter(k => k !== key);
        S.savingsRows = S.savingsRows.filter(x => x !== r);
        renderAll(); save();
    }
    function renderSvPick() {
        $('svPick').innerHTML = ['secSurplus', 'secAdvance', 'secMonthly', 'secBalance'].map((n, i) => '<button type="button" data-sec="' + i + '">' + esc(t(n)) + '</button>').join('');
    }
    function renderSavings() {
        const block = $('savingsBlock');
        const secs = [...block.querySelectorAll('.sv-sec')];
        block.querySelectorAll('[data-svid]').forEach(el => el.remove());
        Object.entries(SV_STATIC).forEach(([key, id]) => {
            const el = $(id);
            if (!el.querySelector(':scope > .x')) {
                const x = document.createElement('button');
                x.className = 'x'; x.type = 'button'; x.textContent = '×';
                x.addEventListener('click', () => deleteSavingsRow(key));
                el.prepend(x);
            }
            el.querySelector(':scope > .x').setAttribute('aria-label', t('removeRow'));
            $('svHidden').appendChild(el);
        });
        S.savingsLayout.forEach((keys, i) => keys.forEach(key => {
            let el = SV_STATIC[key] ? $(SV_STATIC[key]) : null;
            if (!el) {
                const r = S.savingsRows.find(x => x.id === key);
                if (!r) return;
                const tmp = document.createElement('div');
                tmp.innerHTML = savingsRowHTML(r);
                el = tmp.firstElementChild;
                bindSavingsRow(el, r);
            }
            secs[i].appendChild(el);
            const x = el.querySelector(':scope > .x');
            if (x) x.hidden = keys.length <= 1;
        }));
        renderSvPick();
    }
    function renderUsedFlow() {
        const wrap = $('usedFlow');
        const f = S.usedFlow || (S.usedFlow = {});
        const one = (k, sym, title) => {
            const on = !!f[k + 'On'];
            return '<span class="flow ' + k + (on ? ' on' : '') + '" data-k="' + k + '" title="' + esc(t(title)) + '"><i role="button" tabindex="0" aria-label="' + esc(t(title)) + '">' + sym + '</i><span class="flow-n"' + (on ? ' contenteditable="plaintext-only" inputmode="decimal"' : '') + '>' + fmt(f[k] || 0) + '</span></span>';
        };
        wrap.innerHTML = '[' + one('up', '▲', 'flowUp') + one('down', '▼', 'flowDown') + ']';
        wrap.querySelectorAll('.flow').forEach(b => {
            const k = b.dataset.k, arrow = b.querySelector('i'), n = b.querySelector('.flow-n');
            const toggle = () => {
                f[k + 'On'] = !f[k + 'On'];
                renderUsedFlow(); recompute(); save();
                if (f[k + 'On']) { const nn = wrap.querySelector('.flow.' + k + ' .flow-n'); if (nn) nn.focus(); }
            };
            arrow.addEventListener('click', toggle);
            arrow.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); toggle(); } });
            if (!b.classList.contains('on')) return;
            bindAmt(n, () => f[k] || 0, v => { f[k] = Math.max(0, v); });
            blockNegativeInput(n);
        });
    }
    $('btnAddSaving').addEventListener('click', () => { $('svPick').hidden = !$('svPick').hidden; });
    $('svPick').addEventListener('click', e => {
        const b = e.target.closest('[data-sec]');
        if (!b) return;
        const i = Number(b.dataset.sec);
        const r = { id: uid(), nameKey: 'newSavingRow', name: '', tag: '', amount: 0 };
        S.savingsRows.push(r);
        const keys = S.savingsLayout[i], at = keys.indexOf('savings');
        if (at > -1) keys.splice(at, 0, r.id); else keys.push(r.id);
        $('svPick').hidden = true;
        renderSavings(); recompute(); save();
        const nameEl = document.querySelector('#savingsBlock [data-svid="' + r.id + '"] .name');
        if (nameEl) { nameEl.focus(); selectAll(nameEl); }
    });
    $('savingsBlock').addEventListener('pointerdown', e => {
        const block = $('savingsBlock');
        const handle = e.target.closest('.paint');
        if (!handle || !block.contains(handle)) return;
        if (e.button !== undefined && e.button !== 0) return;
        const item = handle.closest('.row, .total');
        if (!item) return;
        e.preventDefault();
        const sx = e.clientX, sy = e.clientY;
        const secs = [...block.querySelectorAll('.sv-sec')];
        let dragging = false;
        const move = ev => {
            if (!dragging && Math.hypot(ev.clientX - sx, ev.clientY - sy) > 5) {
                dragging = true;
                item.classList.add('dragging');
                document.body.classList.add('reordering');
                hidePalette();
            }
            if (!dragging) return;
            ev.preventDefault();
            let best = secs[0], bd = Infinity;
            secs.forEach(sec => {
                const r = sec.getBoundingClientRect();
                const d = ev.clientY < r.top ? r.top - ev.clientY : (ev.clientY > r.bottom ? ev.clientY - r.bottom : 0);
                if (d < bd) { bd = d; best = sec; }
            });
            secs.forEach(sec => sec.classList.toggle('drop', sec === best));
            const before = [...best.children].filter(c => c !== item).find(c => { const r = c.getBoundingClientRect(); return ev.clientY < r.top + r.height / 2; });
            if (before) { if (item.nextElementSibling !== before) best.insertBefore(item, before); }
            else if (best.lastElementChild !== item) best.appendChild(item);
        };
        const up = () => {
            document.removeEventListener('pointermove', move);
            document.removeEventListener('pointerup', up);
            document.removeEventListener('pointercancel', up);
            if (!dragging) return;
            item.classList.remove('dragging');
            document.body.classList.remove('reordering');
            secs.forEach(sec => sec.classList.remove('drop'));
            svDragEnd = Date.now();
            const layout = secs.map(sec => [...sec.children].map(svKeyOf).filter(Boolean));
            if (layout.some(keys => !keys.length)) { renderSavings(); return; }
            S.savingsLayout = layout;
            renderSavings(); recompute(); save();
        };
        document.addEventListener('pointermove', move, { passive: false });
        document.addEventListener('pointerup', up);
        document.addEventListener('pointercancel', up);
    });

    function renderAll() {
        $('monthLabel').textContent = monthText();
        $('salaryName').textContent = S.salaryName || t('salary');
        $('salaryAmt').textContent = fmt(S.salary);
        $('monthlySavingsAmt').textContent = fmt(S.monthlySavings);
        $('savingsAmt').textContent = fmt(savingsBalance());
        $('surplusSource').textContent = S.surplusSourceKey ? t(S.surplusSourceKey) : S.surplusSource;
        $('surplusUsedName').textContent = S.surplusUsedName || t('surplusUsed');
        $('surplusAmt').textContent = fmt(S.surplus || 0);
        $('advanceAmt').textContent = fmt(S.advance || 0);
        $('monthStart').textContent = String(S.monthStart);
        applyStaticFieldColors();
        renderExtras(); renderExpenses(); renderTransfers(); renderPayments(); renderGroups();
        renderSavings(); renderUsedFlow();
        recompute();
    }

    $('btnLang').addEventListener('click', () => {
        LANG = LANG === 'ar' ? 'en' : 'ar';
        hidePalette();
        applyLang(); renderAll(); persist();
    });

    /* ===== Add buttons ===== */
    document.querySelectorAll('[data-add]').forEach(btn => btn.addEventListener('click', () => {
        const k = btn.dataset.add;
        if (k === 'extra') { S.extras.push({ id: uid(), nameKey: 'newIncome', name: '', tag: '', amount: 0 }); renderExtras(); }
        if (k === 'expense') {
            const at = S.expenses.findIndex(isMonthlyMargin);
            const e = { id: uid(), nameKey: 'newExpense', name: '', tag: '', amount: 0 };
            if (at < 0) S.expenses.push(e); else S.expenses.splice(at, 0, e);
            renderExpenses();
        }
        if (k === 'transfer') { S.transfers.push({ id: uid(), nameKey: 'newTransfer', name: '', tag: '', amount: 0 }); renderTransfers(); }
        if (k === 'payment') { S.payments.push({ id: uid(), nameKey: 'newPayment', name: '', tag: '' }); renderPayments(); }
        if (k === 'group') { S.groups.push({ id: uid(), nameKey: 'newGroup', name: '', sourceLabel: 'savings', total: 0, collapsed: false, items: [{ id: uid(), nameKey: 'newItem', name: '', amount: 0, done: false }] }); renderGroups(); }
        recompute(); save();
    }));

    $('btnUndo').addEventListener('click', undoLastChange);
    document.addEventListener('keydown', e => {
        if ((e.ctrlKey || e.metaKey) && !e.shiftKey && e.key.toLowerCase() === 'z') { e.preventDefault(); undoLastChange(); }
    });

    /* ===== Fixed fields ===== */
    const monthEl = $('monthLabel');
    monthEl.addEventListener('input', () => { S.month = monthEl.textContent.trim(); save(); });
    monthEl.addEventListener('keydown', enterBlur);
    monthEl.addEventListener('blur', () => { monthEl.textContent = monthText(); });
    bindText($('salaryName'), v => { S.salaryName = v.trim() === t('salary') ? '' : v; });
    bindAmt($('salaryAmt'), () => S.salary, v => { S.salary = v; });
    bindAmt($('monthlySavingsAmt'), () => S.monthlySavings, v => { S.monthlySavings = v; });
    bindAmt($('savingsAmt'), () => savingsBalance(), v => { S.savings = roundMoney(v - usedFlowTotals().down); });
    bindText($('surplusSource'), v => { S.surplusSource = v; delete S.surplusSourceKey; });
    bindAmt($('surplusAmt'), () => S.surplus, v => { S.surplus = Math.max(0, v); });
    bindAmt($('advanceAmt'), () => S.advance, v => { S.advance = Math.max(0, v); });
    bindText($('surplusUsedName'), v => { S.surplusUsedName = v.trim() === t('surplusUsed') ? '' : v; });
    bindAmt($('surplusUsedAmt'), combinedSurplusPool, v => { S.marginSurplus = Math.max(0, roundMoney(v - savingsSurplusPool())); });
    const startEl = $('monthStart');
    startEl.addEventListener('focus', () => selectAll(startEl));
    startEl.addEventListener('keydown', enterBlur);
    startEl.addEventListener('blur', () => {
        S.monthStart = Math.min(28, Math.max(1, Math.round(parseNum(startEl.textContent)) || 1));
        startEl.textContent = String(S.monthStart);
        renderExpenses(); recompute(); save();
    });
    ['advanceAmt', 'surplusAmt', 'surplusUsedAmt'].forEach(id => blockNegativeInput($(id)));

    /* ===== Backup, import, start empty ===== */
    $('btnBackup').addEventListener('click', () => {
        flush();
        const d = new Date();
        const stamp = d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
        const name = t('backupFile') + '-' + stamp + '.json';
        const text = JSON.stringify({ kind: 'budget-backup', app: 'Mizan', version: 1, exportedAt: d.toISOString(), lang: LANG, state: S }, null, 2);
        if (!nativeExport(name, text)) {
            const a = document.createElement('a');
            a.href = URL.createObjectURL(new Blob([text], { type: 'application/json;charset=utf-8' }));
            a.download = name;
            a.click();
            setTimeout(() => URL.revokeObjectURL(a.href), 500);
        }
    });
    function importText(text) {
        try {
            const d = JSON.parse(text);
            let state = null;
            if (d && d.kind === 'budget-backup' && d.state) state = d.state;
            else if (d && d.kind === 'mizan-state' && d.state) state = d.state;
            else if (d && Array.isArray(d.expenses) && Array.isArray(d.groups)) state = d;
            if (!state || !Array.isArray(state.expenses) || !Array.isArray(state.groups)) throw new Error('invalid file');
            S = normalize(state);
            renderAll(); save(); flush();
            $('saveState').textContent = t('imported');
        } catch (e) { notify(t('readFail')); }
    }
    window.mizanImport = importText;
    $('btnImport').addEventListener('click', () => $('fileInput').click());
    $('fileInput').addEventListener('change', ev => {
        const f = ev.target.files[0];
        if (!f) return;
        const r = new FileReader();
        r.onload = () => importText(String(r.result || ''));
        r.readAsText(f);
        ev.target.value = '';
    });
    $('btnClear').addEventListener('click', async () => {
        if (!await ask(t('clearAsk'), { okText: t('clearOk') })) return;
        S = emptyState();
        renderAll(); save();
    });

    /* ===== Phone tabs ===== */
    const columns = Array.from(document.querySelectorAll('.layout > .col'));
    const tabs = Array.from(document.querySelectorAll('[data-mobile-tab]'));
    columns[0].classList.add('mobile-active');
    /* On a phone only .page scrolls; on a wide screen the window does. */
    const scroller = () => { const p = document.querySelector('.page'); return getComputedStyle(p).display === 'contents' ? document.scrollingElement : p; };
    function showTab(index) {
        columns.forEach((col, i) => col.classList.toggle('mobile-active', i === index));
        tabs.forEach((tab, i) => { tab.classList.toggle('active', i === index); tab.setAttribute('aria-selected', String(i === index)); });
        scroller().scrollTo({ top: 0, behavior: 'smooth' });
    }
    tabs.forEach(tab => tab.addEventListener('click', () => showTab(Number(tab.dataset.mobileTab) || 0)));
    window.mizanShowTab = showTab;

    document.querySelectorAll('.amt[contenteditable]').forEach(el => { el.setAttribute('inputmode', 'decimal'); el.setAttribute('enterkeyhint', 'done'); });

    /* ===== Video scenes =====
       The simulator and emulator tests call mizanDemo('<scene>') (or the shells set MIZAN_DEMO) to show a filled sample
       budget at one place, and keep each as a screenshot for the app's video. Nothing is saved while it shows. */
    const DEMO_SCENES = { income: [0, ''], savings: [0, 'savingsBlock'], 'savings-add': [0, 'savingsBlock'], expenses: [1, 'expensesBlock'],
        support: [1, 'surplusUsedField'], transfers: [1, 'transfersBlock'], tasks: [2, ''] };
    function mizanDemo(scene) {
        const ar = String(scene).startsWith('ar-'), key = ar ? String(scene).slice(3) : String(scene), place = DEMO_SCENES[key];
        if (!place) return false;
        demoMode = true;
        LANG = ar ? 'ar' : 'en';
        S = sampleState();
        S.surplus = 1200;
        S.surplusSource = ar ? 'الاحتياطي' : 'Reserve';
        S.savingsRows = [{ id: 'demoBonus', name: ar ? 'مكافأة نهاية العام' : 'Year-end bonus', tag: ar ? 'العمل' : 'Work', amount: 800 }];
        S.savingsLayout[0] = ['surplus', 'demoBonus'];
        delete S.surplusSourceKey;
        S.usedFlow = { upOn: true, up: 300, downOn: true, down: 500 };
        S.marginSend = { month: cycleKey(new Date()), on: true, amount: 200 };
        S.marginSurplus = 200;
        S.expenses[1].override = 1800;
        S.overrideHistory = [1, 2].map(back => ({ id: S.expenses[1].id, month: cycleKey(new Date(), back), base: 1500, override: 1700 + back * 50 }));
        S.groups[0].items[0].done = true;
        S.groups[1].collapsed = false;
        S.groups[1].items[1].done = true;
        normalize(S);
        applyLang();
        renderAll();
        // The tab switch without showTab's smooth scroll, which would land after the scroll below.
        columns.forEach((col, i) => col.classList.toggle('mobile-active', i === place[0]));
        tabs.forEach((tab, i) => { tab.classList.toggle('active', i === place[0]); tab.setAttribute('aria-selected', String(i === place[0])); });
        scroller().scrollTo({ top: 0, behavior: 'instant' });
        if (key === 'savings-add') $('svPick').hidden = false;
        const el = place[1] && $(place[1]);
        if (el) {
            const strip = document.querySelector('.stats-strip');
            const sticky = strip && getComputedStyle(strip).position === 'sticky' ? strip.offsetHeight : 0;
            const lift = key === 'support' ? Math.round(innerHeight * 0.55) : 14;
            scroller().scrollTo({ top: Math.max(0, el.getBoundingClientRect().top + scroller().scrollTop - sticky - lift), behavior: 'instant' });
        }
        return true;
    }
    window.mizanDemo = mizanDemo;
    /* The tests' starting point: the first budget with amounts, saved like a real one. */
    window.mizanSample = () => { S = normalize(sampleState()); renderAll(); resetUndo(); persist(); return true; };

    applyLang();
    renderAll();
    resetUndo();
    if (window.MIZAN_SAMPLE) window.mizanSample();
    else if (window.MIZAN_DEMO) mizanDemo(window.MIZAN_DEMO);
    else if (!saved) persist();
})();
