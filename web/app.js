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
            kTasksLeft: 'Tasks remaining', kAfter: 'Emergency balance',
            incomeH: 'Net income', incomeDesc: 'Salary and extra income', salary: 'Salary', addExtra: '+ Extra income',
            extraHint: 'Extra income here counts toward net income',
            savingsH: 'Savings', savingsDesc: 'Savings, tasks and surplus', surplus: 'Current surplus', source: 'Source',
            advance: 'Advance from savings', monthlySavings: 'Monthly savings',
            expensesH: 'Expenses', expensesDesc: 'Net income minus monthly savings', surplusUsed: 'Used from surplus',
            surplusUsedTitle: 'A manual amount taken from the current surplus and added to the margin', addExpense: '+ Expense',
            transfersH: 'Transfers', transfersDesc: 'Splitting the salary at the start of the month', addTransfer: '+ Transfer',
            billsH: 'Bills', billsDesc: 'Bills you pay by hand', addPayment: '+ Payment',
            tasksH: 'Tasks', tasksDesc: "All of this year's tasks", addGroup: '+ New group', archive: 'Archive',
            tabsAria: 'Budget sections', tabIncome: 'Income', tabExpenses: 'Expenses', tabTasks: 'Tasks',
            saved: 'Saved on this device', savedAt: 'Saved on this device — {time}', backup: 'Backup', import: 'Import',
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
            savingsLinked: 'Linked to monthly savings, plus the expenses whose source is “{tag}” — change the source to change it',
            linked: 'Calculated: the sum of the expenses whose source is “{tag}” — change the source to change it',
            baseAmount: 'Base amount (reference)', monthAmount: "This month's amount", del: 'Delete', changeColour: 'Change colour',
            dragOverride: 'Drag to reorder — tap to colour or change the amount',
            dragUnit: 'Drag to reorder — tap to colour the name, source, amount or number',
            dragTag: 'Choose the colour of the name, source or amount — drag to reorder',
            dragNoTag: 'Choose the colour of the name or amount — drag to reorder', done: 'Done',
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
            dDaily: 'Daily spending', dGroceries: 'Groceries', dRent: 'Rent', dElectricity: 'Electricity', dInternet: 'Internet',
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
            kTasksLeft: 'المتبقي من المهام', kAfter: 'رصيد الطوارئ',
            incomeH: 'صافي الدخل', incomeDesc: 'الراتب والدخل الإضافي', salary: 'الراتب', addExtra: '+ دخل إضافي',
            extraHint: 'الدخل الإضافي هنا يدخل ضمن صافي الدخل',
            savingsH: 'الادخار', savingsDesc: 'الادخار والمهام والفائض', surplus: 'الفائض الحالي', source: 'المصدر',
            advance: 'سلفة من الادخار', monthlySavings: 'قيمة الادخار الشهري',
            expensesH: 'المصروفات', expensesDesc: 'صافي الدخل ناقص قيمة الادخار الشهري', surplusUsed: 'المستخدم من الفائض',
            surplusUsedTitle: 'مبلغ يدوي يُستخدم من الفائض الحالي ويُضاف إلى الهامش', addExpense: '+ مصروف',
            transfersH: 'الحوالات', transfersDesc: 'توزيع الراتب أول الشهر', addTransfer: '+ حوالة',
            billsH: 'الفواتير', billsDesc: 'جميع الفواتير التي تتطلب الدفع يدويًا', addPayment: '+ دفعة',
            tasksH: 'المهام', tasksDesc: 'جميع مهام السنة الحالية', addGroup: '+ مجموعة جديدة', archive: 'الأرشيف',
            tabsAria: 'أقسام الميزانية', tabIncome: 'صافي الدخل', tabExpenses: 'المصروفات', tabTasks: 'المهام',
            saved: 'محفوظ على الجهاز', savedAt: 'محفوظ على الجهاز — {time}', backup: 'نسخة احتياطية', import: 'استيراد',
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
            savingsLinked: 'مربوط بقيمة الادخار الشهري، ويضاف إليها المصروفات التي مصدرها «{tag}» — عدّل المصدر لتغييره',
            linked: 'يُحسب تلقائيًا: مجموع بنود المصروفات التي مصدرها «{tag}» — عدّل المصدر لتغييره',
            baseAmount: 'المبلغ الأساسي (مرجع)', monthAmount: 'مبلغ هذا الشهر', del: 'حذف', changeColour: 'تغيير اللون',
            dragOverride: 'اسحب لإعادة الترتيب — اضغط للتلوين أو تعديل القيمة',
            dragUnit: 'اسحب لإعادة الترتيب — اضغط لتلوين الاسم أو المصدر أو المبلغ أو الرقم',
            dragTag: 'اختر لون الاسم أو المصدر أو المبلغ — اسحب لإعادة الترتيب',
            dragNoTag: 'اختر لون الاسم أو المبلغ — اسحب لإعادة الترتيب', done: 'تم',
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
            dDaily: 'المصروف اليومي', dGroceries: 'المقاضي', dRent: 'الإيجار', dElectricity: 'الكهرباء', dInternet: 'الإنترنت',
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
    function isSavingsTransferName(name) {
        const value = normName(name);
        return ['لـ الادخار', 'للادخار', 'حساب الادخار', 'حوالة الادخار', 'الادخار', 'to savings', 'savings'].some(a => value === normName(a));
    }
    function isSavingsTransfer(item) { return !!(item && (item.kind === 'savingsTransfer' || isSavingsTransferName(nameOf(item)))); }

    /* ===== Sample data (every row can be renamed or deleted) ===== */
    function defaults() {
        const row = (nameKey, tagKey, amount, extra) => Object.assign({ id: uid(), nameKey, name: '', tagKey, tag: '', amount }, extra || {});
        const item = (nameKey, amount, extra) => Object.assign({ id: uid(), nameKey, name: '', amount, done: false }, extra || {});
        return {
            month: '',
            salary: 10000,
            salaryName: '',
            monthlySavings: 2000,
            extras: [row('dSide', 'dMain', 500)],
            expenses: [
                row('dDaily', 'dMain', 3000, { unit: 'daily' }),
                row('dGroceries', 'dMain', 1500),
                row('dRent', 'dTransfer', 2000),
                row('dElectricity', 'dBills', 300),
                row('dInternet', 'dBills', 250),
                row('dMobile', 'dBills', 100),
                row('dSubs', 'dBills', 50),
                { id: uid(), nameKey: 'margin', name: '', amount: 0, nameColor: '#93a7bd', amountColor: '#93a7bd', kind: 'monthlyMargin' }
            ],
            transfers: [
                row('dToSavings', 'dSavingsAcc', 2000, { kind: 'savingsTransfer' }),
                row('dToMain', 'dMain', 4500),
                row('dToRent', 'dTransfer', 2000),
                row('dToBills', 'dBills', 700)
            ],
            payments: [
                { id: uid(), nameKey: 'dPayElectricity', name: '', tagKey: 'dBills', tag: '' },
                { id: uid(), nameKey: 'dPayInternet', name: '', tagKey: 'dBills', tag: '' },
                { id: uid(), nameKey: 'dPayMobile', name: '', tagKey: 'dBills', tag: '' }
            ],
            groups: [
                { id: uid(), nameKey: 'dCar', name: '', total: 1000, collapsed: false, sourceLabel: 'savings', items: [
                    item('dTyres', 600), item('dOil', 200),
                    item('margin', 200, { kind: 'taskMargin', nameColor: '#93a7bd', amountColor: '#93a7bd' })
                ]},
                { id: uid(), nameKey: 'dHome', name: '', total: 1500, collapsed: true, sourceLabel: 'margin', items: [
                    item('dDesk', 700), item('dLamp', 300),
                    item('margin', 500, { kind: 'taskMargin', nameColor: '#93a7bd', amountColor: '#93a7bd' })
                ]},
                { id: uid(), nameKey: 'dTrip', name: '', total: 3000, collapsed: true, sourceLabel: 'surplus', items: [
                    item('dTickets', 1800), item('dHotel', 1200)
                ]}
            ],
            savings: 10000,
            surplus: 0,
            surplusSource: '',
            advance: 0,
            surplusUsed: 0,
            surplusUsedName: '',
            fieldColors: { salary: {}, monthlySavings: {}, savings: {}, tasksLeft: {}, surplus: {}, advance: {}, surplusUsed: {} },
            taskArchive: []
        };
    }

    function emptyState() {
        const s = defaults();
        s.salary = 0; s.monthlySavings = 0; s.savings = 0;
        s.extras = []; s.transfers = []; s.payments = []; s.groups = [];
        s.expenses = s.expenses.filter(e => e.kind === 'monthlyMargin');
        s.transfers.push({ id: uid(), nameKey: 'dToSavings', name: '', tagKey: '', tag: '', amount: 0, kind: 'savingsTransfer' });
        return s;
    }

    const SOURCE_KEYS = { 'رصيد الادخار': 'savings', 'الفائض': 'surplus', 'رصيد الطوارئ': 'surplus', 'هامش المصروفات': 'margin' };

    /* Fit older or imported states (including the original Arabic budget's backups) to this version. */
    function normalize(s) {
        const num = v => Math.max(0, Number(v) || 0);
        if (typeof s.salary !== 'number') s.salary = 0;
        if (typeof s.monthlySavings !== 'number') s.monthlySavings = 0;
        s.surplus = num(typeof s.surplus === 'number' ? s.surplus : s.emergency);
        s.advance = num(s.advance);
        s.savings = Number(s.savings) || 0;
        if (typeof s.surplusSource !== 'string') s.surplusSource = '';
        if (typeof s.surplusUsedName !== 'string') s.surplusUsedName = '';
        if (typeof s.salaryName !== 'string') s.salaryName = '';
        if (typeof s.month !== 'string') s.month = '';
        ['extras', 'expenses', 'transfers', 'payments', 'groups', 'taskArchive'].forEach(k => { if (!Array.isArray(s[k])) s[k] = []; });
        if (!s.fieldColors || typeof s.fieldColors !== 'object') s.fieldColors = {};
        ['salary', 'monthlySavings', 'savings', 'tasksLeft', 'surplus', 'advance', 'surplusUsed'].forEach(k => {
            if (!s.fieldColors[k] || typeof s.fieldColors[k] !== 'object') s.fieldColors[k] = {};
        });
        s.surplusUsed = Math.min(num(s.surplusUsed), s.surplus);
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
        const savingsTransfer = transfers.find(x => x && x.kind === 'savingsTransfer') || transfers.find(x => x && isSavingsTransferName(nameOf(x)));
        transfers.forEach(x => { delete x.link; if (x === savingsTransfer) x.kind = 'savingsTransfer'; else if (x.kind === 'savingsTransfer') delete x.kind; });
        let margin = s.expenses.find(e => e.kind === 'monthlyMargin') || s.expenses.find(e => isMarginName(nameOf(e)));
        if (!margin) {
            margin = { id: uid(), nameKey: 'margin', name: '', amount: 0, nameColor: '#93a7bd', amountColor: '#93a7bd' };
            s.expenses.push(margin);
        }
        margin.kind = 'monthlyMargin';
        margin.nameKey = 'margin';
        delete margin.tag; delete margin.tagKey; delete margin.sourceColor;
        s.expenses = s.expenses.filter(e => e !== margin).concat(margin);
        /* the original budget's daily rows become daily-unit rows */
        s.expenses.forEach(e => { if (!e.unit && ['مصروفاتي', 'المصروف اليومي', 'daily spending'].includes(normName(nameOf(e)))) e.unit = 'daily'; });
        delete s.sahm; delete s.sahmSource; delete s.sanabel; delete s.sanabelSource; delete s.manualIndicators;
        delete s.goal; delete s.history; delete s.taskFundingHistory; delete s.advancePaid;
        return s;
    }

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
        S.updatedAt = new Date().toISOString();
        const text = JSON.stringify({ kind: 'mizan-state', version: 1, lang: LANG, state: S });
        try { localStorage.setItem(KEY, text); localStorage.setItem(LANG_KEY, LANG); } catch (e) {}
        nativeSave(text);
        const time = new Date().toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' });
        $('saveState').textContent = t('savedAt', { time });
    }
    function save() {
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
    /* A transfer equals the sum of the expenses with the same source; the savings transfer adds monthly savings.
       With no match the transfer stays manual. */
    function transferComputed(x) {
        if (!x) return null;
        const tag = normName(tagOf(x));
        const matching = tag ? S.expenses.filter(e => !isMonthlyMargin(e) && normName(tagOf(e)) === tag) : [];
        if (isSavingsTransfer(x)) return roundMoney((S.monthlySavings || 0) + matching.reduce((sum, e) => sum + effAmount(e), 0));
        if (!matching.length) return null;
        return roundMoney(matching.reduce((sum, e) => sum + effAmount(e), 0));
    }
    function syncTransfers() { S.transfers.forEach(x => { const v = transferComputed(x); if (v != null) x.amount = v; }); }
    const calculatedExpenseValue = () => (S.salary || 0) + S.extras.reduce((sum, i) => sum + (i.amount || 0), 0) - (S.monthlySavings || 0);
    const surplusUsedValue = () => Math.min(Math.max(0, roundMoney(S.surplus)), Math.max(0, roundMoney(S.surplusUsed)));
    const surplusTotal = () => Math.max(0, roundMoney(Math.max(0, roundMoney(S.surplus)) - surplusUsedValue()));
    /* The margin = expenses minus every other expense row, plus what is used from the surplus. */
    function syncMonthlyMargin(expenseValue = calculatedExpenseValue()) {
        const margin = S.expenses.find(isMonthlyMargin);
        if (!margin) return null;
        const others = S.expenses.reduce((sum, i) => sum + (isMonthlyMargin(i) ? 0 : effAmount(i)), 0);
        margin.amount = roundMoney(roundMoney(expenseValue - others) + surplusUsedValue());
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
        const v = surplusUsedValue(), amt = $('surplusUsedAmt');
        if (document.activeElement !== amt) amt.textContent = fmt(v);
        if ((S.fieldColors.surplusUsed || {}).amountColor) amt.style.removeProperty('color');
        else amt.style.color = v > 0 ? 'var(--pos)' : 'var(--muted)';
    }

    function recompute() {
        const c = calc();
        const margin = S.expenses.find(isMonthlyMargin);
        if (margin) {
            const row = document.querySelector('[data-id="' + margin.id + '"]');
            if (row) { const a = row.querySelector('.amt'); if (a) a.textContent = fmt(margin.amount); applyRowColors(row, margin); }
        }
        S.transfers.forEach(x => {
            if (transferComputed(x) == null) return;
            const cell = document.querySelector('#transferRows [data-id="' + x.id + '"] .amt');
            if (cell && document.activeElement !== cell) cell.textContent = fmt(x.amount);
        });
        renderSurplusUsed();
        $('kIncome').textContent = fmt(c.income);
        $('kExp').textContent = fmt(c.exp);
        $('kMonthly').textContent = fmt(S.monthlySavings || 0);
        $('kSavings').textContent = fmt(S.savings || 0);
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
        const canOverride = !!opts.override && !rowEl.classList.contains('computed') && !hasUnit;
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
        btn.addEventListener('click', () => openPalette(btn, S.fieldColors[k], $(id), { amt: true }));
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
            (unit ? '<span class="unit-wrap" title="' + esc(unit.title) + '">[<span class="unit-n" contenteditable="plaintext-only">' + unitValue(o, unit) + '</span><span class="unit-l">' + esc(unit.label) + '</span>]</span>' : '') +
            struckAmtCell + (opts.amountBeforeSource ? '' : amtCell) +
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
            opts.monthlyMargin ? current => { current.sort((a, b) => Number(isMonthlyMargin(a)) - Number(isMonthlyMargin(b))); rerender(); } : null);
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
        document.querySelectorAll('[data-i18n]').forEach(el => { el.textContent = t(el.dataset.i18n); });
        document.querySelectorAll('[data-i18n-title]').forEach(el => { el.title = t(el.dataset.i18nTitle); });
        document.querySelectorAll('[data-i18n-aria]').forEach(el => { el.setAttribute('aria-label', t(el.dataset.i18nAria)); });
        document.querySelectorAll('[data-i18n-ph]').forEach(el => { el.dataset.placeholder = t(el.dataset.i18nPh); });
        $('btnLang').textContent = t('langSwitch');
        $('btnLang').setAttribute('aria-label', t('langSwitch'));
        if (!$('saveState').textContent || !saveTimer) $('saveState').textContent = t('saved');
        updateUndoButton();
    }

    function renderAll() {
        $('monthLabel').textContent = monthText();
        $('salaryName').textContent = S.salaryName || t('salary');
        $('salaryAmt').textContent = fmt(S.salary);
        $('monthlySavingsAmt').textContent = fmt(S.monthlySavings);
        $('savingsAmt').textContent = fmt(S.savings);
        $('surplusSource').textContent = S.surplusSource;
        $('surplusUsedName').textContent = S.surplusUsedName || t('surplusUsed');
        $('surplusAmt').textContent = fmt(S.surplus || 0);
        $('advanceAmt').textContent = fmt(S.advance || 0);
        applyStaticFieldColors();
        renderExtras(); renderExpenses(); renderTransfers(); renderPayments(); renderGroups();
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
    bindAmt($('savingsAmt'), () => S.savings, v => { S.savings = v; });
    bindText($('surplusSource'), v => { S.surplusSource = v; });
    bindAmt($('surplusAmt'), () => S.surplus, v => { S.surplus = Math.max(0, v); S.surplusUsed = Math.min(S.surplusUsed, S.surplus); });
    bindAmt($('advanceAmt'), () => S.advance, v => { S.advance = Math.max(0, v); });
    bindText($('surplusUsedName'), v => { S.surplusUsedName = v.trim() === t('surplusUsed') ? '' : v; });
    bindAmt($('surplusUsedAmt'), () => S.surplusUsed, v => { S.surplusUsed = Math.min(Math.max(0, S.surplus), Math.max(0, v)); });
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
    function showTab(index) {
        columns.forEach((col, i) => col.classList.toggle('mobile-active', i === index));
        tabs.forEach((tab, i) => { tab.classList.toggle('active', i === index); tab.setAttribute('aria-selected', String(i === index)); });
        scrollTo({ top: 0, behavior: 'smooth' });
    }
    tabs.forEach(tab => tab.addEventListener('click', () => showTab(Number(tab.dataset.mobileTab) || 0)));
    window.mizanShowTab = showTab;

    document.querySelectorAll('.amt[contenteditable]').forEach(el => { el.setAttribute('inputmode', 'decimal'); el.setAttribute('enterkeyhint', 'done'); });

    applyLang();
    renderAll();
    resetUndo();
    if (!saved) persist();
})();
