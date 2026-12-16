/* script.js — My Islamic Companion (رفيق المسلم)
   Sections: 1 data · 2 i18n · 3 state · 4 azkar · 5 prayer times · 6 adhan · 7 install/PWA · 8 init */
'use strict';

/* ============ 1. DATA ============ */
// Each zikr: [arabic text, repetitions]. Entries with {m, e} differ between morning and evening.
const KURSI = 'اللَّهُ لَا إِلَٰهَ إِلَّا هُوَ الْحَيُّ الْقَيُّومُ لَا تَأْخُذُهُ سِنَةٌ وَلَا نَوْمٌ لَهُ مَا فِي السَّمَاوَاتِ وَمَا فِي الْأَرْضِ مَنْ ذَا الَّذِي يَشْفَعُ عِنْدَهُ إِلَّا بِإِذْنِهِ يَعْلَمُ مَا بَيْنَ أَيْدِيهِمْ وَمَا خَلْفَهُمْ وَلَا يُحِيطُونَ بِشَيْءٍ مِنْ عِلْمِهِ إِلَّا بِمَا شَاءَ وَسِعَ كُرْسِيُّهُ السَّمَاوَاتِ وَالْأَرْضَ وَلَا يَئُودُهُ حِفْظُهُمَا وَهُوَ الْعَلِيُّ الْعَظِيمُ';
const AZKAR = [
  [KURSI, 1],
  ['بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ ‏قُلْ هُوَ اللَّهُ أَحَدٌ ۝ اللَّهُ الصَّمَدُ ۝ لَمْ يَلِدْ وَلَمْ يُولَدْ ۝ وَلَمْ يَكُنْ لَهُ كُفُوًا أَحَدٌ', 3],
  ['بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ ‏قُلْ أَعُوذُ بِرَبِّ الْفَلَقِ ۝ مِنْ شَرِّ مَا خَلَقَ ۝ وَمِنْ شَرِّ غَاسِقٍ إِذَا وَقَبَ ۝ وَمِنْ شَرِّ النَّفَّاثَاتِ فِي الْعُقَدِ ۝ وَمِنْ شَرِّ حَاسِدٍ إِذَا حَسَدَ', 3],
  ['بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ ‏قُلْ أَعُوذُ بِرَبِّ النَّاسِ ۝ مَلِكِ النَّاسِ ۝ إِلَٰهِ النَّاسِ ۝ مِنْ شَرِّ الْوَسْوَاسِ الْخَنَّاسِ ۝ الَّذِي يُوَسْوِسُ فِي صُدُورِ النَّاسِ ۝ مِنَ الْجِنَّةِ وَالنَّاسِ', 3],
  { m: 'أَصْبَحْنَا وَأَصْبَحَ الْمُلْكُ لِلَّهِ، وَالْحَمْدُ لِلَّهِ، لَا إِلَٰهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ وَهُوَ عَلَىٰ كُلِّ شَيْءٍ قَدِيرٌ. رَبِّ أَسْأَلُكَ خَيْرَ مَا فِي هَٰذَا الْيَوْمِ وَخَيْرَ مَا بَعْدَهُ، وَأَعُوذُ بِكَ مِنْ شَرِّ مَا فِي هَٰذَا الْيَوْمِ وَشَرِّ مَا بَعْدَهُ',
    e: 'أَمْسَيْنَا وَأَمْسَى الْمُلْكُ لِلَّهِ، وَالْحَمْدُ لِلَّهِ، لَا إِلَٰهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ وَهُوَ عَلَىٰ كُلِّ شَيْءٍ قَدِيرٌ. رَبِّ أَسْأَلُكَ خَيْرَ مَا فِي هَٰذِهِ اللَّيْلَةِ وَخَيْرَ مَا بَعْدَهَا، وَأَعُوذُ بِكَ مِنْ شَرِّ مَا فِي هَٰذِهِ اللَّيْلَةِ وَشَرِّ مَا بَعْدَهَا', n: 1 },
  { m: 'اللَّهُمَّ بِكَ أَصْبَحْنَا، وَبِكَ أَمْسَيْنَا، وَبِكَ نَحْيَا، وَبِكَ نَمُوتُ، وَإِلَيْكَ النُّشُورُ',
    e: 'اللَّهُمَّ بِكَ أَمْسَيْنَا، وَبِكَ أَصْبَحْنَا، وَبِكَ نَحْيَا، وَبِكَ نَمُوتُ، وَإِلَيْكَ الْمَصِيرُ', n: 1 },
  ['اللَّهُمَّ أَنْتَ رَبِّي لَا إِلَٰهَ إِلَّا أَنْتَ، خَلَقْتَنِي وَأَنَا عَبْدُكَ، وَأَنَا عَلَىٰ عَهْدِكَ وَوَعْدِكَ مَا اسْتَطَعْتُ، أَعُوذُ بِكَ مِنْ شَرِّ مَا صَنَعْتُ، أَبُوءُ لَكَ بِنِعْمَتِكَ عَلَيَّ، وَأَبُوءُ بِذَنْبِي فَاغْفِرْ لِي فَإِنَّهُ لَا يَغْفِرُ الذُّنُوبَ إِلَّا أَنْتَ (سيد الاستغفار)', 1],
  { m: 'اللَّهُمَّ إِنِّي أَصْبَحْتُ أُشْهِدُكَ، وَأُشْهِدُ حَمَلَةَ عَرْشِكَ، وَمَلَائِكَتَكَ، وَجَمِيعَ خَلْقِكَ، أَنَّكَ أَنْتَ اللَّهُ لَا إِلَٰهَ إِلَّا أَنْتَ وَحْدَكَ لَا شَرِيكَ لَكَ، وَأَنَّ مُحَمَّدًا عَبْدُكَ وَرَسُولُكَ',
    e: 'اللَّهُمَّ إِنِّي أَمْسَيْتُ أُشْهِدُكَ، وَأُشْهِدُ حَمَلَةَ عَرْشِكَ، وَمَلَائِكَتَكَ، وَجَمِيعَ خَلْقِكَ، أَنَّكَ أَنْتَ اللَّهُ لَا إِلَٰهَ إِلَّا أَنْتَ وَحْدَكَ لَا شَرِيكَ لَكَ، وَأَنَّ مُحَمَّدًا عَبْدُكَ وَرَسُولُكَ', n: 4 },
  { m: 'اللَّهُمَّ مَا أَصْبَحَ بِي مِنْ نِعْمَةٍ أَوْ بِأَحَدٍ مِنْ خَلْقِكَ فَمِنْكَ وَحْدَكَ لَا شَرِيكَ لَكَ، فَلَكَ الْحَمْدُ وَلَكَ الشُّكْرُ',
    e: 'اللَّهُمَّ مَا أَمْسَىٰ بِي مِنْ نِعْمَةٍ أَوْ بِأَحَدٍ مِنْ خَلْقِكَ فَمِنْكَ وَحْدَكَ لَا شَرِيكَ لَكَ، فَلَكَ الْحَمْدُ وَلَكَ الشُّكْرُ', n: 1 },
  ['اللَّهُمَّ عَافِنِي فِي بَدَنِي، اللَّهُمَّ عَافِنِي فِي سَمْعِي، اللَّهُمَّ عَافِنِي فِي بَصَرِي، لَا إِلَٰهَ إِلَّا أَنْتَ', 3],
  ['اللَّهُمَّ إِنِّي أَعُوذُ بِكَ مِنَ الْكُفْرِ وَالْفَقْرِ، وَأَعُوذُ بِكَ مِنْ عَذَابِ الْقَبْرِ، لَا إِلَٰهَ إِلَّا أَنْتَ', 3],
  ['حَسْبِيَ اللَّهُ لَا إِلَٰهَ إِلَّا هُوَ عَلَيْهِ تَوَكَّلْتُ وَهُوَ رَبُّ الْعَرْشِ الْعَظِيمِ', 7],
  ['اللَّهُمَّ إِنِّي أَسْأَلُكَ الْعَفْوَ وَالْعَافِيَةَ فِي الدُّنْيَا وَالْآخِرَةِ، اللَّهُمَّ إِنِّي أَسْأَلُكَ الْعَفْوَ وَالْعَافِيَةَ فِي دِينِي وَدُنْيَايَ وَأَهْلِي وَمَالِي، اللَّهُمَّ اسْتُرْ عَوْرَاتِي وَآمِنْ رَوْعَاتِي، اللَّهُمَّ احْفَظْنِي مِنْ بَيْنِ يَدَيَّ وَمِنْ خَلْفِي وَعَنْ يَمِينِي وَعَنْ شِمَالِي وَمِنْ فَوْقِي، وَأَعُوذُ بِعَظَمَتِكَ أَنْ أُغْتَالَ مِنْ تَحْتِي', 1],
  ['اللَّهُمَّ عَالِمَ الْغَيْبِ وَالشَّهَادَةِ فَاطِرَ السَّمَاوَاتِ وَالْأَرْضِ، رَبَّ كُلِّ شَيْءٍ وَمَلِيكَهُ، أَشْهَدُ أَنْ لَا إِلَٰهَ إِلَّا أَنْتَ، أَعُوذُ بِكَ مِنْ شَرِّ نَفْسِي وَمِنْ شَرِّ الشَّيْطَانِ وَشِرْكِهِ، وَأَنْ أَقْتَرِفَ عَلَىٰ نَفْسِي سُوءًا أَوْ أَجُرَّهُ إِلَىٰ مُسْلِمٍ', 1],
  ['بِسْمِ اللَّهِ الَّذِي لَا يَضُرُّ مَعَ اسْمِهِ شَيْءٌ فِي الْأَرْضِ وَلَا فِي السَّمَاءِ وَهُوَ السَّمِيعُ الْعَلِيمُ', 3],
  ['رَضِيتُ بِاللَّهِ رَبًّا، وَبِالْإِسْلَامِ دِينًا، وَبِمُحَمَّدٍ ﷺ نَبِيًّا', 3],
  ['يَا حَيُّ يَا قَيُّومُ بِرَحْمَتِكَ أَسْتَغِيثُ، أَصْلِحْ لِي شَأْنِي كُلَّهُ وَلَا تَكِلْنِي إِلَىٰ نَفْسِي طَرْفَةَ عَيْنٍ', 1],
  { m: 'أَصْبَحْنَا عَلَىٰ فِطْرَةِ الْإِسْلَامِ، وَعَلَىٰ كَلِمَةِ الْإِخْلَاصِ، وَعَلَىٰ دِينِ نَبِيِّنَا مُحَمَّدٍ ﷺ، وَعَلَىٰ مِلَّةِ أَبِينَا إِبْرَاهِيمَ حَنِيفًا مُسْلِمًا وَمَا كَانَ مِنَ الْمُشْرِكِينَ',
    e: 'أَمْسَيْنَا عَلَىٰ فِطْرَةِ الْإِسْلَامِ، وَعَلَىٰ كَلِمَةِ الْإِخْلَاصِ، وَعَلَىٰ دِينِ نَبِيِّنَا مُحَمَّدٍ ﷺ، وَعَلَىٰ مِلَّةِ أَبِينَا إِبْرَاهِيمَ حَنِيفًا مُسْلِمًا وَمَا كَانَ مِنَ الْمُشْرِكِينَ', n: 1 },
  ['سُبْحَانَ اللَّهِ وَبِحَمْدِهِ عَدَدَ خَلْقِهِ، وَرِضَا نَفْسِهِ، وَزِنَةَ عَرْشِهِ، وَمِدَادَ كَلِمَاتِهِ', 3],
  ['أَعُوذُ بِكَلِمَاتِ اللَّهِ التَّامَّاتِ مِنْ شَرِّ مَا خَلَقَ', 3],
  ['لَا إِلَٰهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ وَهُوَ عَلَىٰ كُلِّ شَيْءٍ قَدِيرٌ', 10],
  ['اللَّهُمَّ صَلِّ وَسَلِّمْ عَلَىٰ نَبِيِّنَا مُحَمَّدٍ', 10],
  ['أَسْتَغْفِرُ اللَّهَ وَأَتُوبُ إِلَيْهِ', 100],
  ['سُبْحَانَ اللَّهِ وَبِحَمْدِهِ', 100],
];
// Normalise into {id, text:{m,e}, n}
const AZKAR_LIST = AZKAR.map((z, i) => Array.isArray(z)
  ? { id: i, m: z[0], e: z[0], n: z[1] }
  : { id: i, m: z.m, e: z.e, n: z.n });

const PRAYERS = ['Fajr', 'Dhuhr', 'Asr', 'Maghrib', 'Isha'];
const PRAYER_AR = { Fajr: 'الفجر', Dhuhr: 'الظهر', Asr: 'العصر', Maghrib: 'المغرب', Isha: 'العشاء' };
const METHODS = { 5: ['الهيئة المصرية العامة للمساحة', 'Egyptian General Authority of Survey'], 4: ['أم القرى (مكة)', 'Umm Al-Qura (Makkah)'],
  3: ['رابطة العالم الإسلامي', 'Muslim World League'], 2: ['أمريكا الشمالية (ISNA)', 'ISNA (North America)'],
  1: ['جامعة العلوم الإسلامية بكراتشي', 'Univ. of Islamic Sciences, Karachi'], 13: ['رئاسة الشؤون الدينية (تركيا)', 'Diyanet (Turkey)'],
  3.5: null };
delete METHODS[3.5];
const DEFAULT_CITY = { name: 'القاهرة', nameEn: 'Cairo', country: 'مصر', lat: 30.0444, lon: 31.2357, tz: 'Africa/Cairo' };

/* ============ 2. TRANSLATIONS ============ */
const I18N = {
  ar: { install: 'تثبيت', nextPrayer: 'الصلاة القادمة', morning: 'أذكار الصباح', evening: 'أذكار المساء', reset: 'إعادة الضبط',
    searchPh: 'ابحث عن مدينة… (القاهرة، Paris)', search: 'بحث', useLocation: '📍 استخدم موقعي الحالي', method: 'طريقة الحساب',
    adhanOn: 'تفعيل تنبيهات الأذان', voiceOn: 'نطق الرسالة صوتياً مع التنبيه', testAdhan: '🔔 تجربة التنبيه', stop: 'إيقاف',
    navAzkar: 'الأذكار', navPrayer: 'الصلاة', navSettings: 'الإعدادات', done: 'تم ✓', completed: 'مكتمل', of: 'من',
    loading: 'جارٍ التحميل…', offline: 'لا يوجد اتصال — عرض آخر مواقيت محفوظة.', noOffline: 'لا يوجد اتصال ولا بيانات محفوظة لهذه المدينة.',
    noResults: 'لم يتم العثور على المدينة.', saved: 'تم حفظ المدينة', geoFail: 'تعذّر تحديد الموقع. اسمح بالوصول للموقع أو ابحث عن مدينتك.',
    itsTime: p => `حان الآن وقت صلاة ${PRAYER_AR[p]}، قم للصلاة.`, timeTitle: p => `صلاة ${PRAYER_AR[p]}`,
    notifDenied: 'تم رفض الإشعارات؛ سيظهر التنبيه داخل التطبيق فقط.', installed: 'تم تثبيت التطبيق', installFull: '📲 تحميل التطبيق على الهاتف', close: 'إغلاق', iosHint: 'على iPhone: اضغط مشاركة ثم «إضافة إلى الشاشة الرئيسية».',
    dataNote: 'تُحسب المواقيت عبر خدمة Aladhan اعتماداً على إحداثيات المدينة (خط العرض/الطول) وطريقة الحساب المختارة. الدقة الكاملة تتطلب اتصالاً بالإنترنت أو موقعاً محدداً؛ وتُحفظ آخر مواقيت محمّلة للعرض دون اتصال. قارن دائماً مع مسجدك المحلي.',
    bgNote: 'تنبيه مهم: يعمل الأذان والتنبيه ما دام التطبيق مفتوحاً (أو في الخلفية على بعض الأجهزة). المتصفحات لا تضمن تشغيل التنبيهات والتطبيق مغلق تماماً دون خادم إشعارات (Push)، لذا أبقِ التطبيق مفتوحاً وارفع الصوت.',
    installNote: 'التثبيت: اضغط «تثبيت» (أو من قائمة المتصفح ← إضافة إلى الشاشة الرئيسية). لا يحتاج متجر Google Play ولا حساب Google.',
    dir: 'rtl', lang: 'ar', loc: 'ar-EG' },
  en: { install: 'Install', nextPrayer: 'Next prayer', morning: 'Morning Azkar', evening: 'Evening Azkar', reset: 'Reset',
    searchPh: 'Search a city… (Cairo, القاهرة)', search: 'Search', useLocation: '📍 Use my current location', method: 'Calculation method',
    adhanOn: 'Enable Adhan notifications', voiceOn: 'Speak the message aloud with the alert', testAdhan: '🔔 Test alert', stop: 'Stop',
    navAzkar: 'Azkar', navPrayer: 'Prayer', navSettings: 'Settings', done: 'Done ✓', completed: 'completed', of: 'of',
    loading: 'Loading…', offline: 'Offline — showing last saved times.', noOffline: 'Offline and no saved data for this city.',
    noResults: 'City not found.', saved: 'City saved', geoFail: 'Could not get your location. Allow access or search for your city.',
    itsTime: p => `It is now time for ${p} prayer. Rise for prayer.`, timeTitle: p => `${p} prayer`,
    notifDenied: 'Notifications blocked; alerts will show inside the app only.', installed: 'App installed', installFull: '📲 Download the app', close: 'Close', iosHint: 'On iPhone: tap Share, then "Add to Home Screen".',
    dataNote: 'Times are calculated by the Aladhan service from the city\'s coordinates and your chosen method. Full accuracy needs an internet connection or a known location; the last loaded times are saved for offline viewing. Always compare with your local mosque.',
    bgNote: 'Important: Adhan alerts work while the app is open (or in the background on some devices). Browsers cannot guarantee alerts when fully closed without a push server, so keep the app open and the volume up.',
    installNote: 'Install: tap "Install" (or browser menu → Add to Home Screen). No Google Play Store or Google account required.',
    dir: 'ltr', lang: 'en', loc: 'en-US' },
};

/* ============ 3. STATE & HELPERS ============ */
const $ = s => document.querySelector(s);
const $$ = s => [...document.querySelectorAll(s)];
const store = {
  get: (k, d) => { try { const v = localStorage.getItem(k); return v === null ? d : JSON.parse(v); } catch { return d; } },
  set: (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch { /* storage full/blocked */ } },
};
const S = {
  lang: store.get('lang', 'ar'), city: store.get('city', DEFAULT_CITY), method: store.get('method', 5),
  adhan: store.get('adhan', true), voice: store.get('voice', true), azkarType: new Date().getHours() < 12 ? 'm' : 'e',
  times: null, deferredInstall: null, audioCtx: null, beepTimer: null,
};
const t = k => I18N[S.lang][k];
const pad = n => String(n).padStart(2, '0');

function toast(msg) { const el = $('#toast'); el.textContent = msg; el.hidden = false; clearTimeout(toast.t); toast.t = setTimeout(() => el.hidden = true, 3500); }

/** Current date/time parts in the city's own time zone (so countdown is right for any city). */
function cityNow(tz) {
  const parts = new Intl.DateTimeFormat('en-GB', { timeZone: tz, hour12: false, year: 'numeric', month: '2-digit', day: '2-digit',
    hour: '2-digit', minute: '2-digit', second: '2-digit' }).formatToParts(new Date());
  const o = {}; parts.forEach(p => o[p.type] = p.value);
  const h = +o.hour % 24;
  return { key: `${o.day}-${o.month}-${o.year}`, secs: h * 3600 + +o.minute * 60 + +o.second };
}
const hmToSecs = s => { const [h, m] = s.slice(0, 5).split(':').map(Number); return h * 3600 + m * 60; };
const to12 = s => { const [h, m] = s.slice(0, 5).split(':').map(Number); return `${((h + 11) % 12) + 1}:${pad(m)} ${h < 12 ? (S.lang === 'ar' ? 'ص' : 'AM') : (S.lang === 'ar' ? 'م' : 'PM')}`; };

/* ============ 4. AZKAR ============ */
const azkarKey = () => `azkar:${cityNow(S.city.tz).key}:${S.azkarType}`; // counters reset daily

function renderAzkar() {
  const counts = store.get(azkarKey(), {});
  const box = $('#azkarList'); box.innerHTML = '';
  AZKAR_LIST.forEach(z => {
    const c = counts[z.id] || 0, done = c >= z.n;
    const card = document.createElement('article'); card.className = 'zikr' + (done ? ' done' : '');
    card.innerHTML = `<div class="txt"></div>
      <div class="row"><button class="counter" aria-label="count"><span>${done ? t('done') : '×' + z.n}</span><span class="n">${c} / ${z.n}</span></button>
      <button class="icon-btn" aria-label="audio">🔊</button></div>`;
    card.querySelector('.txt').textContent = z[S.azkarType];
    card.querySelector('.counter').onclick = () => {
      const cur = store.get(azkarKey(), {}); if ((cur[z.id] || 0) >= z.n) return;
      cur[z.id] = (cur[z.id] || 0) + 1; store.set(azkarKey(), cur);
      if (navigator.vibrate) navigator.vibrate(15);
      renderAzkar();
    };
    card.querySelector('.icon-btn').onclick = () => speak(z[S.azkarType], 0.85);
    box.appendChild(card);
  });
  const total = AZKAR_LIST.length, doneN = AZKAR_LIST.filter(z => (counts[z.id] || 0) >= z.n).length;
  $('#progressBar').style.width = (doneN / total * 100) + '%';
  $('#progressText').textContent = `${doneN} ${t('of')} ${total} ${t('completed')}`;
  $('#segMorning').classList.toggle('active', S.azkarType === 'm');
  $('#segEvening').classList.toggle('active', S.azkarType === 'e');
}

/** Audio for Azkar: uses the device's Arabic text-to-speech voice (works offline on most phones). */
function speak(text, rate = 0.9) {
  if (!('speechSynthesis' in window)) return toast('Speech not supported on this device');
  speechSynthesis.cancel();
  const u = new SpeechSynthesisUtterance(text); u.lang = 'ar-SA'; u.rate = rate;
  const v = speechSynthesis.getVoices().find(v => v.lang.startsWith('ar')); if (v) u.voice = v;
  speechSynthesis.speak(u);
}

/* ============ 5. PRAYER TIMES ============ */
async function geocode(q) {
  // Open-Meteo geocoding understands Arabic and English names worldwide and returns coordinates + time zone
  const lang = /[\u0600-\u06FF]/.test(q) ? 'ar' : 'en';
  const r = await fetch(`https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(q)}&count=6&language=${lang}&format=json`);
  const j = await r.json(); return j.results || [];
}

async function loadTimes() {
  const c = S.city, today = cityNow(c.tz).key;
  const cacheKey = `times:${c.lat.toFixed(2)},${c.lon.toFixed(2)}:${S.method}:${today}`;
  $('#status').textContent = t('loading');
  try {
    const url = `https://api.aladhan.com/v1/timings/${today}?latitude=${c.lat}&longitude=${c.lon}&method=${S.method}&timezonestring=${encodeURIComponent(c.tz)}`;
    const r = await fetch(url); if (!r.ok) throw new Error('http ' + r.status);
    const j = await r.json(); S.times = j.data.timings; S.hijri = j.data.date.hijri;
    store.set(cacheKey, { times: S.times, hijri: S.hijri }); store.set('lastTimes', { cacheKey, times: S.times, hijri: S.hijri, city: c });
    $('#status').textContent = '';
  } catch (e) {
    const cached = store.get(cacheKey) || (store.get('lastTimes', {}).city && store.get('lastTimes').city.lat === c.lat ? store.get('lastTimes') : null);
    if (cached) { S.times = cached.times; S.hijri = cached.hijri; $('#status').textContent = t('offline'); }
    else { S.times = null; $('#status').textContent = t('noOffline'); }
  }
  renderPrayers();
}

function cityLabel() { const c = S.city; return S.lang === 'ar' ? `${c.name}${c.country ? '، ' + c.country : ''}` : `${c.nameEn || c.name}${c.country ? ', ' + c.country : ''}`; }

function renderPrayers() {
  $('#cityLine').textContent = cityLabel();
  const g = $('#prayerGrid'); g.innerHTML = '';
  if (S.times) PRAYERS.forEach(p => {
    const d = document.createElement('div'); d.className = 'prayer'; d.dataset.p = p;
    d.innerHTML = `<span>${S.lang === 'ar' ? PRAYER_AR[p] : p}</span><b>${to12(S.times[p])}</b>`; g.appendChild(d);
  });
  const h = S.hijri;
  $('#dateLine').textContent = h ? `${h.day} ${S.lang === 'ar' ? h.month.ar : h.month.en} ${h.year} هـ` : '';
  tick();
}

/* ============ 6. COUNTDOWN & ADHAN ============ */
function tick() {
  if (!S.times) { $('#nextName').textContent = '—'; $('#countdown').textContent = '--:--:--'; return; }
  const now = cityNow(S.city.tz), list = PRAYERS.map(p => ({ p, s: hmToSecs(S.times[p]) }));
  let next = list.find(x => x.s > now.secs), diff;
  if (next) diff = next.s - now.secs;
  else { next = list[0]; diff = list[0].s + 86400 - now.secs; }          // after Isha: next is tomorrow's Fajr
  $('#nextName').textContent = S.lang === 'ar' ? PRAYER_AR[next.p] : next.p;
  $('#countdown').textContent = `${pad(Math.floor(diff / 3600))}:${pad(Math.floor(diff % 3600 / 60))}:${pad(diff % 60)}`;
  $$('.prayer').forEach(el => el.classList.toggle('next', el.dataset.p === next.p));

  // Fire the Adhan in the first 60 seconds after a prayer time (once per prayer per day)
  list.forEach(x => {
    const age = now.secs - x.s, id = `fired:${now.key}:${x.p}`;
    if (age >= 0 && age < 60 && S.adhan && !store.get(id, false)) { store.set(id, true); fireAdhan(x.p); }
  });
}

function playTone(freq, start, dur) {
  const ctx = S.audioCtx, o = ctx.createOscillator(), g = ctx.createGain();
  o.type = 'sine'; o.frequency.value = freq; o.connect(g); g.connect(ctx.destination);
  g.gain.setValueAtTime(0, ctx.currentTime + start); g.gain.linearRampToValueAtTime(.35, ctx.currentTime + start + .05);
  g.gain.exponentialRampToValueAtTime(.001, ctx.currentTime + start + dur); o.start(ctx.currentTime + start); o.stop(ctx.currentTime + start + dur + .05);
}
/** A soft built-in chime (no audio file needed, so it works offline). */
function playChime() {
  try {
    S.audioCtx = S.audioCtx || new (window.AudioContext || window.webkitAudioContext)();
    S.audioCtx.resume();
    [523, 659, 784, 1047, 784, 659, 523].forEach((f, i) => playTone(f, i * .55, 1.1));
  } catch { /* audio blocked until user interacts */ }
}

function fireAdhan(prayer) {
  const msg = t('itsTime')(prayer), title = t('timeTitle')(prayer);
  $('#adhanTitle').textContent = title; $('#adhanMsg').textContent = msg; $('#adhanModal').hidden = false;
  playChime(); if (S.voice && S.lang === 'ar') setTimeout(() => speak(msg, 0.9), 4200);
  if (navigator.vibrate) navigator.vibrate([300, 150, 300]);
  if ('Notification' in window && Notification.permission === 'granted') {
    const opts = { body: msg, icon: 'icons/icon-192.png', badge: 'icons/icon-192.png', tag: 'prayer-' + prayer, requireInteraction: true };
    navigator.serviceWorker && navigator.serviceWorker.ready ? navigator.serviceWorker.ready.then(r => r.showNotification(title, opts)).catch(() => new Notification(title, opts)) : new Notification(title, opts);
  }
}
function stopAdhan() { $('#adhanModal').hidden = true; speechSynthesis && speechSynthesis.cancel(); if (S.audioCtx) S.audioCtx.suspend(); }

async function enableAdhan(on) {
  S.adhan = on; store.set('adhan', on);
  if (on && 'Notification' in window && Notification.permission === 'default') {
    const p = await Notification.requestPermission(); if (p !== 'granted') toast(t('notifDenied'));
  } else if (on && 'Notification' in window && Notification.permission === 'denied') toast(t('notifDenied'));
}

/* ============ 7. LANGUAGE, INSTALL, CITY SELECTION ============ */
function applyLang() {
  const L = I18N[S.lang]; document.documentElement.lang = L.lang; document.documentElement.dir = L.dir;
  $$('[data-i18n]').forEach(el => { const v = L[el.dataset.i18n]; if (typeof v === 'string') el.textContent = v; });
  $$('[data-i18n-ph]').forEach(el => el.placeholder = L[el.dataset.i18nPh]);
  $('#appTitle').textContent = S.lang === 'ar' ? 'رفيق المسلم' : 'My Islamic Companion';
  $('#langBtn').textContent = S.lang === 'ar' ? 'EN' : 'عربي';
  const sel = $('#methodSel'); sel.innerHTML = '';
  Object.entries(METHODS).forEach(([id, n]) => sel.add(new Option(S.lang === 'ar' ? n[0] : n[1], id, false, +id === S.method)));
  renderAzkar(); renderPrayers();
}

function chooseCity(c) {
  S.city = c; store.set('city', c); $('#results').innerHTML = ''; $('#cityInput').value = '';
  toast(`${t('saved')}: ${cityLabel()}`); loadTimes();
}

async function doSearch(q) {
  const ul = $('#results'); ul.innerHTML = ''; $('#status').textContent = t('loading');
  try {
    const res = await geocode(q);
    $('#status').textContent = res.length ? '' : t('noResults');
    res.forEach(r => {
      const li = document.createElement('li'), b = document.createElement('button');
      b.textContent = [r.name, r.admin1, r.country].filter(Boolean).join('، ');
      b.onclick = () => chooseCity({ name: r.name, nameEn: r.name, country: r.country || '', lat: r.latitude, lon: r.longitude, tz: r.timezone });
      li.appendChild(b); ul.appendChild(li);
    });
  } catch { $('#status').textContent = t('offline'); }
}

function useGeolocation() {
  if (!navigator.geolocation) return toast(t('geoFail'));
  navigator.geolocation.getCurrentPosition(pos => chooseCity({ name: S.lang === 'ar' ? 'موقعي' : 'My location', nameEn: 'My location', country: '',
    lat: pos.coords.latitude, lon: pos.coords.longitude, tz: Intl.DateTimeFormat().resolvedOptions().timeZone }), () => toast(t('geoFail')), { timeout: 10000 });
}

// One-tap install where the browser supports it (Chrome, Edge, Samsung Internet, Brave...)
window.addEventListener('beforeinstallprompt', e => { e.preventDefault(); S.deferredInstall = e; });
window.addEventListener('appinstalled', () => { $$('.install-trigger').forEach(b => b.hidden = true); toast(t('installed')); });

/** Manual install steps for browsers without a one-tap prompt (any browser works; no Google account needed). */
function installSteps() {
  const ua = navigator.userAgent, ar = S.lang === 'ar';
  if (/iphone|ipad|ipod/i.test(ua)) return ar
    ? ['افتح الموقع في متصفح Safari', 'اضغط زر المشاركة (المربع والسهم)', 'اختر «إضافة إلى الشاشة الرئيسية» ثم «إضافة»']
    : ['Open this site in Safari', 'Tap the Share button', 'Choose "Add to Home Screen", then "Add"'];
  if (/firefox/i.test(ua)) return ar
    ? ['اضغط قائمة ⋮ في Firefox', 'اختر «تثبيت» أو «إضافة إلى الشاشة الرئيسية»', 'أكّد بالضغط على «إضافة»']
    : ['Tap the ⋮ menu in Firefox', 'Choose "Install" or "Add to Home screen"', 'Confirm with "Add"'];
  return ar
    ? ['افتح قائمة المتصفح (⋮ أو ≡)', 'اختر «تثبيت التطبيق» أو «إضافة إلى الشاشة الرئيسية»', 'أكّد التثبيت، وسيظهر التطبيق بين تطبيقاتك']
    : ['Open the browser menu (⋮ or ≡)', 'Choose "Install app" or "Add to Home screen"', 'Confirm; the app appears with your other apps'];
}
async function installApp() {
  if (S.deferredInstall) { S.deferredInstall.prompt(); await S.deferredInstall.userChoice; S.deferredInstall = null; return; }
  const ol = $('#installSteps'); ol.innerHTML = '';
  installSteps().forEach(x => { const li = document.createElement('li'); li.textContent = x; ol.appendChild(li); });
  if (location.protocol === 'file:') toast(S.lang === 'ar' ? 'يجب فتح التطبيق من رابط https لكي يعمل التثبيت' : 'Open the app from an https link for install to work');
  $('#installModal').hidden = false;
}

/* ============ 8. INIT ============ */
function init() {
  // Tabs
  $$('.bottom-nav button').forEach(b => b.onclick = () => {
    $$('.bottom-nav button').forEach(x => x.classList.toggle('active', x === b));
    $$('.tab').forEach(x => x.classList.toggle('active', x.id === 'tab-' + b.dataset.tab)); scrollTo({ top: 0 });
  });
  $('#segMorning').onclick = () => { S.azkarType = 'm'; renderAzkar(); };
  $('#segEvening').onclick = () => { S.azkarType = 'e'; renderAzkar(); };
  $('#resetAzkar').onclick = () => { store.set(azkarKey(), {}); renderAzkar(); };
  $('#langBtn').onclick = () => { S.lang = S.lang === 'ar' ? 'en' : 'ar'; store.set('lang', S.lang); applyLang(); };
  $('#searchForm').onsubmit = e => { e.preventDefault(); const q = $('#cityInput').value.trim(); if (q) doSearch(q); };
  $('#geoBtn').onclick = useGeolocation;
  $('#methodSel').onchange = e => { S.method = +e.target.value; store.set('method', S.method); loadTimes(); };
  $('#adhanToggle').checked = S.adhan; $('#adhanToggle').onchange = e => enableAdhan(e.target.checked);
  $('#voiceToggle').checked = S.voice; $('#voiceToggle').onchange = e => { S.voice = e.target.checked; store.set('voice', S.voice); };
  $('#testBtn').onclick = () => { enableAdhan(true); $('#adhanToggle').checked = true; fireAdhan('Fajr'); };
  $('#adhanStop').onclick = stopAdhan;
  $$('.install-trigger').forEach(b => b.onclick = installApp);
  $('#installClose').onclick = () => $('#installModal').hidden = true;
  // Already installed (opened as an app)? Hide the install buttons.
  if (matchMedia('(display-mode: standalone)').matches || navigator.standalone) $$('.install-trigger').forEach(b => b.hidden = true);
  if (/iphone|ipad/i.test(navigator.userAgent) && !navigator.standalone) $('#installBtn').hidden = false;

  applyLang(); loadTimes();
  setInterval(tick, 1000);
  setInterval(loadTimes, 6 * 3600 * 1000); // refresh periodically (also handles day rollover)
  document.addEventListener('visibilitychange', () => { if (!document.hidden) { if (S.times && !(store.get('lastTimes', {}).cacheKey || '').endsWith(cityNow(S.city.tz).key)) loadTimes(); tick(); } });
  if ('serviceWorker' in navigator) navigator.serviceWorker.register('service-worker.js').catch(() => {});
}
document.addEventListener('DOMContentLoaded', init);