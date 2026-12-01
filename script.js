(function () {
  "use strict";

  /* ===================== i18n ===================== */
  const translations = {
    en: {
          "brand.name": "Motmaan",
          "nav.local": "Your data",
          "nav.permissions": "Permissions",
          "nav.quran": "Quran & Tajweed",
          "nav.ornaments": "Ornaments",
          "nav.rights": "Your rights",
          "nav.contact": "Contact",
          "hero.eyebrow": "Legal & Trust",
          "hero.kicker": "Privacy Policy",
          "hero.subtitle": "Your privacy comes first. Motmaan has no accounts, sells no data, and sends out only what prayer times need.",
          "hero.updatedLabel": "Last updated",
          "hero.badge": "No accounts · No data selling",
          "hero.viewPermissions": "View permissions",
          "intro.eyebrow": "Introduction",
          "intro.title": "A short, honest explanation",
          "intro.p1": "Motmaan is an Islamic companion app: prayer times and Adhan, reminders, the floating rosary and the Quran. This policy explains, in plain language, which permissions the app asks for, why, and how your information is protected.",
          "intro.p2": "Motmaan has no user accounts. To get prayer times, your location or address is sent to the Aladhan prayer-times service; we store it on your device only and keep no copy on any server.",
          "intro.p3": "By using Motmaan you agree to the practices described in this policy. If you do not agree with any part of it, please stop using the app.",
          "local.eyebrow": "Your data",
          "local.title": "Stays with you",
          "local.desc": "Everything the app needs is processed on your device. This is what stays local, and the few cases that use the internet.",
          "local.deviceHeading": "What stays on your device",
          "local.device1": "Your location or address, saved on your device only to calculate and schedule prayer times",
          "local.device2": "Your settings: theme, language, reading mode and Mushaf options",
          "local.device3": "The prayer alarms and reminders you schedule",
          "local.device4": "The Mushaf and Tajweed files you download",
          "local.device5": "The verse-search index, built on your device",
          "local.device6": "Your search words are never sent anywhere",
          "local.netHeading": "When the app uses the internet",
          "local.net1": "To get prayer times: your location or address is sent to the Aladhan service",
          "local.net2": "To download the Mushaf pages, only if you choose the page-by-page Mushaf",
          "local.net3": "To download the Tajweed data, only when you turn Tajweed on",
          "local.netNote": "Apart from your location or address, sent to get prayer times, no personal data is sent in any of these cases. Before each download we show its size and ask for your approval.",
          "collect.eyebrow": "Data collection",
          "collect.title": "Information we collect",
          "collect.p1": "Motmaan does not create accounts and does not ask for your name, email or phone number. The only sensitive input is your location or address, which is used to get prayer times.",
          "collect.p2": "Your location or address is sent to the Aladhan prayer-times service (see Third-party services) and saved on your device only. We never sell your information.",
          "collect.card1": "Location kept on your device only",
          "collect.card2": "Never sold to third parties",
          "collect.card3": "No account or sign-in required",
          "collect.card4": "You approve every download",
          "perm.eyebrow": "Transparency",
          "perm.title": "Permissions used, and why",
          "perm.desc": "Every permission exists to make a specific feature work. Here is exactly what each one does.",
          "perm.loc.title": "Location",
          "perm.loc.body": "ACCESS_FINE_LOCATION and ACCESS_COARSE_LOCATION determine your position (precise or approximate, as you allow) to get accurate prayer times. Your location or address is sent to the Aladhan prayer-times API to calculate them, and is saved on your device only; we keep no copy on any server.",
          "perm.net.title": "Internet & network state",
          "perm.net.body": "INTERNET and ACCESS_NETWORK_STATE let the app request prayer times for your location, download the Mushaf and Tajweed files you choose, and check that a connection exists before downloading.",
          "perm.notif.title": "Notifications",
          "perm.notif.body": "POST_NOTIFICATIONS lets the app show Adhan alerts and reminders.",
          "perm.alarm.title": "Exact alarms",
          "perm.alarm.body": "SCHEDULE_EXACT_ALARM and USE_EXACT_ALARM fire the Adhan and reminders at their exact time.",
          "perm.overlay.title": "Display over other apps",
          "perm.overlay.body": "SYSTEM_ALERT_WINDOW is used only for the floating rosary and azkar, so they can appear while you use other apps. It does not read or record what is on your screen.",
          "perm.batt.title": "Battery optimization",
          "perm.batt.body": "REQUEST_IGNORE_BATTERY_OPTIMIZATIONS helps keep alerts from being delayed by Android's battery-saving modes.",
          "perm.fg.title": "Foreground service",
          "perm.fg.body": "FOREGROUND_SERVICE and FOREGROUND_SERVICE_MEDIA_PLAYBACK play the Adhan clearly and continuously in the background. A visible notification is shown while it plays.",
          "perm.vib.title": "Vibration",
          "perm.vib.body": "VIBRATE makes the phone vibrate when the rosary counter finishes.",
          "perm.boot.title": "Boot completed",
          "perm.boot.body": "RECEIVE_BOOT_COMPLETED reschedules your prayer alarms automatically after the phone restarts.",
          "quran.eyebrow": "Quran.ws",
          "quran.title": "The Quran and Tajweed",
          "quran.desc": "The Quran text, the Mushaf pages and the Tajweed rules in Motmaan come from the open-source Quran.ws projects.",
          "quran.li1": "The Madinah Mushaf (604 pages, Ḥafṣ ʿan ʿĀṣim) is drawn on your device by the QVP engine",
          "quran.li2": "Tajweed colours come from the quran-tajweed data (v0.4.3); some rules are still awaiting specialist review",
          "quran.li3": "Mushaf and Tajweed files are downloaded once from this project's own GitHub Releases, with your approval, and then work offline",
          "quran.li4": "As with any download, GitHub's servers see your IP address and the download request; we add no information about you",
          "quran.li5": "If you choose the text Quran, none of these files are downloaded; you can switch from Settings at any time",
          "quran.licence": "Tajweed data licence: CC BY 4.0 (attribution required).",
          "quran.srcHeading": "Sources",
          "quran.src1": "Source of the Quran, the Mushaf pages and Tajweed",
          "quran.src2": "QVP engine: draws the Mushaf pages on your device",
          "quran.src3": "Tajweed rules data, v0.4.3 (CC BY 4.0)",
          "quran.src4": "Our download files, hosted on GitHub Releases",
          "orn.eyebrow": "Ornaments",
          "orn.title": "Page frames and ornaments",
          "orn.p1": "The page frames, surah headers and verse markers come from the ornaments set shipped with the QVP engine.",
          "orn.p2": "They were extracted from a scan of the “Madinah Mushaf, Ḥafṣ riwāyah – Mumtaza” edition published on archive.org, using Quran.ws tooling (quran-assets).",
          "orn.p3": "According to the set's notice they may be reused for any purpose except printing; Motmaan prints nothing. Rights in the original Mushaf belong to their owners.",
          "orn.src1": "The scanned Mushaf on archive.org (item 20240718_20240718_0417)",
          "orn.src2": "Ornaments set and its notice, release data-v0.7.0",
          "use.eyebrow": "Purpose",
          "use.title": "How we use information",
          "use.li1": "Get prayer times for your location",
          "use.li2": "Deliver Adhan alerts and reminders on time",
          "use.li3": "Display the Mushaf and Tajweed you choose",
          "use.li4": "Restore your preferences after restarts or updates",
          "use.note": "Everything else happens on your device.",
          "sec.eyebrow": "Protection",
          "sec.title": "Data security",
          "sec.p1": "Motmaan creates no accounts and asks for no passwords. Your settings, Mushaf files and search index are kept in the app's private storage, protected by Android's own security.",
          "sec.p2": "Downloads use secure HTTPS connections, and every downloaded file is verified with a SHA-256 checksum before it is used.",
          "kids.eyebrow": "Who it is for",
          "kids.title": "Designed for every age",
          "kids.p1": "Motmaan is suitable for all ages. The app does not knowingly collect personal information from anyone, including children.",
          "third.eyebrow": "Third parties",
          "third.title": "Third-party services",
          "third.p1": "Motmaan uses the Aladhan prayer-times API (by Islamic Network) to calculate prayer times: your location or address is sent to it for that purpose, and Aladhan's own terms apply to the request. The app also relies on platform components Android needs to work (the Android system and Google Play Services where available) and on GitHub to host the download files.",
          "third.p2": "We do not sell your data. Apart from your location or address sent for prayer times, we send no personal data to these services. The Quran.ws projects are open-source components used inside the app; the app does not connect to Quran.ws servers.",
          "ret.eyebrow": "Retention",
          "ret.title": "Data retention",
          "ret.p1": "Motmaan keeps no server-side copy of your information. What the app stores, including your location or address, stays on your device, and you can delete it from your device settings or by uninstalling the app.",
          "rights.eyebrow": "Control",
          "rights.title": "Your rights",
          "rights.li1": "Review the information associated with the app",
          "rights.li2": "Delete downloaded files and app data at any time",
          "rights.li3": "Change the reading mode or turn Tajweed off from Settings",
          "rights.li4": "Contact the developer with any questions",
          "rights.note": "Motmaan has no account and no server of its own, so uninstalling the app removes everything it keeps.",
          "changes.eyebrow": "Updates",
          "changes.title": "Changes to this policy",
          "changes.p1": "This Privacy Policy may be updated from time to time, and the date at the top will change when it is. Continued use of Motmaan after changes are posted means you accept them.",
          "contact.eyebrow": "Get in touch",
          "contact.title": "Questions about this policy?",
          "contact.desc": "Reach out directly. Motmaan is built and maintained by a single developer.",
          "contact.developer": "Developer",
          "contact.company": "Company",
          "contact.email": "Email",
          "contact.github": "GitHub",
          "contact.copy": "Copy",
          "footer.rights": "All rights reserved.",
          "meta.title": "Motmaan — Privacy Policy",
          "meta.description": "Motmaan Privacy Policy: which permissions the app uses and why, what stays on your device, and where the Quran, Tajweed and page ornaments come from.",
          "lang.switchLabel": "العربية",
          "third.src1": "Prayer-times API: receives your location or address to calculate prayer times",
          "third.src2": "Aladhan credits, terms and conditions"
    },
    ar: {
          "brand.name": "مطمئن",
          "nav.local": "بياناتك",
          "nav.permissions": "الأذونات",
          "nav.quran": "القرآن والتجويد",
          "nav.ornaments": "الزخارف",
          "nav.rights": "حقوقك",
          "nav.contact": "تواصل",
          "hero.eyebrow": "القانونية والثقة",
          "hero.kicker": "سياسة الخصوصية",
          "hero.subtitle": "نضع خصوصيتك على رأس أولوياتنا. لا يوجد في مطمئن حسابات، ولا نبيع بياناتك، ولا يُرسل إلا ما تحتاجه مواقيت الصلاة.",
          "hero.updatedLabel": "آخر تحديث",
          "hero.badge": "بدون حسابات · لا نبيع بياناتك",
          "hero.viewPermissions": "عرض الأذونات",
          "intro.eyebrow": "مقدمة",
          "intro.title": "شرح مختصر وصريح",
          "intro.p1": "مطمئن تطبيق إسلامي يضم مواقيت الصلاة والأذان والتذكيرات والسبحة العائمة والقرآن الكريم. توضّح هذه السياسة بلغة بسيطة الأذونات التي يطلبها التطبيق، ولماذا، وكيف نحمي معلوماتك.",
          "intro.p2": "لا يوجد في مطمئن حسابات مستخدمين. وللحصول على مواقيت الصلاة يُرسل موقعك أو عنوانك إلى خدمة مواقيت الصلاة Aladhan، ونحفظه على جهازك فقط ولا نحتفظ بنسخة منه على أي خادم.",
          "intro.p3": "باستخدامك لمطمئن فإنك توافق على ما ورد في هذه السياسة. وإن لم توافق على أي جزء منها فنرجو التوقف عن استخدام التطبيق.",
          "local.eyebrow": "بياناتك",
          "local.title": "تبقى معك",
          "local.desc": "كل ما يحتاجه التطبيق تتم معالجته على جهازك. وهذا ما يبقى محليًا، والحالات القليلة التي تستخدم الإنترنت.",
          "local.deviceHeading": "ما يبقى على جهازك",
          "local.device1": "موقعك أو عنوانك، ويُحفظ على جهازك فقط لحساب مواقيت الصلاة وجدولة منبهاتها",
          "local.device2": "إعداداتك: المظهر واللغة وطريقة القراءة وخيارات المصحف",
          "local.device3": "منبهات الصلاة والتذكيرات التي تضبطها",
          "local.device4": "ملفات المصحف والتجويد التي تنزّلها",
          "local.device5": "فهرس البحث في الآيات، ويُبنى على جهازك",
          "local.device6": "كلمات البحث لا تُرسل لأي جهة",
          "local.netHeading": "متى يستخدم التطبيق الإنترنت",
          "local.net1": "للحصول على مواقيت الصلاة: يُرسل موقعك أو عنوانك إلى خدمة Aladhan",
          "local.net2": "لتنزيل صفحات المصحف، فقط إذا اخترت مصحف الصفحات",
          "local.net3": "لتنزيل بيانات التجويد، فقط عند تفعيله",
          "local.netNote": "باستثناء موقعك أو عنوانك المُرسل للحصول على مواقيت الصلاة، لا تُرسل أي بيانات شخصية في هذه الحالات. وقبل كل تنزيل نعرض حجمه ونطلب موافقتك.",
          "collect.eyebrow": "جمع البيانات",
          "collect.title": "المعلومات التي نجمعها",
          "collect.p1": "لا ينشئ مطمئن حسابات ولا يطلب اسمك أو بريدك أو رقم هاتفك. والمدخل الحساس الوحيد هو موقعك أو عنوانك، ويُستخدم للحصول على مواقيت الصلاة.",
          "collect.p2": "يُرسل موقعك أو عنوانك إلى خدمة مواقيت الصلاة Aladhan (انظر «خدمات الأطراف الثالثة») ويُحفظ على جهازك فقط. ولا نبيع معلوماتك أبدًا.",
          "collect.card1": "الموقع يُحفظ على جهازك فقط",
          "collect.card2": "لا تُباع لأي طرف ثالث",
          "collect.card3": "بدون حساب أو تسجيل دخول",
          "collect.card4": "أنت توافق على كل تنزيل",
          "perm.eyebrow": "الشفافية",
          "perm.title": "الأذونات المستخدمة ولماذا",
          "perm.desc": "كل إذن موجود لتشغيل ميزة محددة. وهذا بالتفصيل ما يفعله كل إذن.",
          "perm.loc.title": "الموقع الجغرافي",
          "perm.loc.body": "يحدد ACCESS_FINE_LOCATION وACCESS_COARSE_LOCATION موقعك (الدقيق أو التقريبي حسب ما تسمح به) للحصول على مواقيت الصلاة بدقة. يُرسل موقعك أو عنوانك إلى واجهة مواقيت الصلاة Aladhan لحسابها، ويُحفظ على جهازك فقط، ولا نحتفظ بنسخة منه على أي خادم.",
          "perm.net.title": "الإنترنت وحالة الشبكة",
          "perm.net.body": "يتيح INTERNET وACCESS_NETWORK_STATE طلب مواقيت الصلاة لموقعك، وتنزيل ملفات المصحف والتجويد التي تختارها، والتحقق من وجود اتصال قبل التنزيل.",
          "perm.notif.title": "الإشعارات",
          "perm.notif.body": "يتيح POST_NOTIFICATIONS عرض تنبيهات الأذان والتذكيرات.",
          "perm.alarm.title": "المنبهات الدقيقة",
          "perm.alarm.body": "يضمن SCHEDULE_EXACT_ALARM وUSE_EXACT_ALARM إطلاق الأذان والتذكيرات في وقتها الدقيق.",
          "perm.overlay.title": "الظهور فوق التطبيقات",
          "perm.overlay.body": "يُستخدم SYSTEM_ALERT_WINDOW فقط لعرض السبحة العائمة والأذكار فوق التطبيقات الأخرى. ولا يقرأ ما على الشاشة ولا يسجّله.",
          "perm.batt.title": "تحسين البطارية",
          "perm.batt.body": "يساعد REQUEST_IGNORE_BATTERY_OPTIMIZATIONS على ألا تتأخر التنبيهات بسبب أنظمة توفير الطاقة في أندرويد.",
          "perm.fg.title": "خدمة التشغيل في المقدمة",
          "perm.fg.body": "يشغّل FOREGROUND_SERVICE وFOREGROUND_SERVICE_MEDIA_PLAYBACK صوت الأذان بوضوح واستمرار في الخلفية، ويظهر إشعار أثناء التشغيل.",
          "perm.vib.title": "الاهتزاز",
          "perm.vib.body": "يجعل VIBRATE الهاتف يهتز عند انتهاء عداد السبحة.",
          "perm.boot.title": "التشغيل بعد إعادة التشغيل",
          "perm.boot.body": "يعيد RECEIVE_BOOT_COMPLETED ضبط منبهات الصلاة تلقائيًا بعد إعادة تشغيل الهاتف.",
          "quran.eyebrow": "Quran.ws",
          "quran.title": "القرآن الكريم وأحكام التجويد",
          "quran.desc": "يأتي نص القرآن وصفحات المصحف وأحكام التجويد في مطمئن من مشاريع Quran.ws مفتوحة المصدر.",
          "quran.li1": "يُعرض مصحف المدينة (604 صفحات، حفص عن عاصم) على جهازك بواسطة محرك QVP",
          "quran.li2": "ألوان التجويد من بيانات quran-tajweed (الإصدار 0.4.3)، وبعض القواعد ما زالت قيد مراجعة المختصين",
          "quran.li3": "تُنزَّل ملفات المصحف والتجويد من إصدارات (Releases) مشروعنا على GitHub مرة واحدة وبموافقتك، وتعمل بعدها دون إنترنت",
          "quran.li4": "كأي تنزيل من الإنترنت، يرى خادم GitHub عنوان الـ IP وطلب التنزيل، ولا نضيف إليه أي معلومات عنك",
          "quran.li5": "عند اختيار القرآن النصي لا تُنزَّل هذه الملفات، ويمكنك التبديل من الإعدادات في أي وقت",
          "quran.licence": "ترخيص بيانات التجويد: CC BY 4.0 (يلزم ذكر المصدر).",
          "quran.srcHeading": "المصادر",
          "quran.src1": "مصدر القرآن وصفحات المصحف والتجويد",
          "quran.src2": "محرك QVP: يعرض صفحات المصحف على جهازك",
          "quran.src3": "بيانات أحكام التجويد، الإصدار 0.4.3 (CC BY 4.0)",
          "quran.src4": "ملفات التنزيل الخاصة بنا، على GitHub Releases",
          "orn.eyebrow": "الزخارف",
          "orn.title": "إطارات الصفحات وزخارفها",
          "orn.p1": "إطارات الصفحات وزخارف أسماء السور وعلامات الآيات من حزمة الزخارف المرفقة بمحرك QVP.",
          "orn.p2": "وهي مستخرجة من مسح (Scan) لنسخة «مصحف المدينة النبوية برواية حفص – الممتازة» المنشورة على archive.org، باستخدام أدوات Quran.ws (quran-assets).",
          "orn.p3": "وحسب إشعار الحزمة يُسمح بإعادة استخدامها لأي غرض عدا الطباعة، ومطمئن لا يطبع شيئًا. وحقوق المصحف الأصلي لأصحابها.",
          "orn.src1": "المصحف الممسوح على archive.org (العنصر 20240718_20240718_0417)",
          "orn.src2": "حزمة الزخارف وإشعارها، إصدار data-v0.7.0",
          "use.eyebrow": "الغرض",
          "use.title": "كيف نستخدم المعلومات",
          "use.li1": "الحصول على مواقيت الصلاة لموقعك",
          "use.li2": "إرسال تنبيهات الأذان والتذكيرات في وقتها",
          "use.li3": "عرض المصحف وأحكام التجويد التي تختارها",
          "use.li4": "استعادة تفضيلاتك بعد إعادة التشغيل أو التحديث",
          "use.note": "وباقي الوظائف تتم على جهازك.",
          "sec.eyebrow": "الحماية",
          "sec.title": "أمان البيانات",
          "sec.p1": "لا ينشئ مطمئن حسابات ولا يطلب كلمات مرور. تُحفظ إعداداتك وملفات المصحف وفهرس البحث في مساحة التطبيق الخاصة المحمية بأمان أندرويد نفسه.",
          "sec.p2": "تتم التنزيلات عبر اتصال HTTPS آمن، ويُتحقق من كل ملف منزَّل بمجموع تحقق (SHA-256) قبل استخدامه.",
          "kids.eyebrow": "لمن هذا التطبيق",
          "kids.title": "مناسب لكل الأعمار",
          "kids.p1": "مطمئن مناسب لجميع الأعمار. ولا يجمع التطبيق عن علم معلومات شخصية من أي شخص، بما في ذلك الأطفال.",
          "third.eyebrow": "أطراف ثالثة",
          "third.title": "خدمات الأطراف الثالثة",
          "third.p1": "يستخدم مطمئن واجهة مواقيت الصلاة Aladhan (من Islamic Network) لحساب المواقيت: يُرسل إليها موقعك أو عنوانك لهذا الغرض، وتنطبق شروط Aladhan الخاصة بها على الطلب. كما يعتمد التطبيق على مكوّنات المنصة اللازمة لعمل أندرويد (نظام أندرويد وخدمات Google Play حيثما توفرت) وعلى GitHub لاستضافة ملفات التنزيل.",
          "third.p2": "لا نبيع بياناتك. وباستثناء موقعك أو عنوانك المُرسل لمواقيت الصلاة، لا نرسل أي بيانات شخصية لهذه الخدمات. ومشاريع Quran.ws مكوّنات مفتوحة المصدر تُستخدم داخل التطبيق، والتطبيق لا يتصل بخوادم Quran.ws.",
          "ret.eyebrow": "الاحتفاظ",
          "ret.title": "الاحتفاظ بالبيانات",
          "ret.p1": "لا يحتفظ مطمئن بأي نسخة من معلوماتك على خادم. وما يخزّنه التطبيق، ومنه موقعك أو عنوانك، يبقى على جهازك، ويمكنك حذفه من إعدادات جهازك أو بإزالة التطبيق.",
          "rights.eyebrow": "التحكم",
          "rights.title": "حقوقك",
          "rights.li1": "مراجعة المعلومات المرتبطة بالتطبيق",
          "rights.li2": "حذف الملفات المنزّلة وبيانات التطبيق في أي وقت",
          "rights.li3": "تغيير طريقة القراءة أو إيقاف التجويد من الإعدادات",
          "rights.li4": "التواصل مع المطوّر لأي استفسار",
          "rights.note": "لا يملك مطمئن حسابًا ولا خادمًا خاصًا به، فإزالة التطبيق تمسح كل ما يحتفظ به.",
          "changes.eyebrow": "تحديثات",
          "changes.title": "التغييرات على هذه السياسة",
          "changes.p1": "قد تُحدَّث سياسة الخصوصية هذه من وقت لآخر، وسيتغير التاريخ في أعلاها عند ذلك. واستمرارك في استخدام مطمئن بعد نشر التغييرات يعني قبولك لها.",
          "contact.eyebrow": "تواصل معنا",
          "contact.title": "لديك أسئلة حول هذه السياسة؟",
          "contact.desc": "تواصل معنا مباشرة. يطوّر مطمئن ويصونه مطوّر واحد.",
          "contact.developer": "المطوّر",
          "contact.company": "الشركة",
          "contact.email": "البريد الإلكتروني",
          "contact.github": "GitHub",
          "contact.copy": "نسخ",
          "footer.rights": "جميع الحقوق محفوظة.",
          "meta.title": "مطمئن — سياسة الخصوصية",
          "meta.description": "سياسة خصوصية مطمئن: الأذونات المستخدمة ولماذا، وما يبقى على جهازك، ومصادر القرآن والتجويد وزخارف الصفحات.",
          "lang.switchLabel": "English",
          "third.src1": "واجهة مواقيت الصلاة: تستقبل موقعك أو عنوانك لحساب المواقيت",
          "third.src2": "حقوق Aladhan وشروطه وأحكامه"
    }
  };

  const LANG_KEY = "motmaan-lang";
  const THEME_KEY = "motmaan-theme";

  const html = document.documentElement;

  function applyLanguage(lang) {
    const dict = translations[lang];
    if (!dict) return;

    html.setAttribute("lang", lang);
    html.setAttribute("dir", lang === "ar" ? "rtl" : "ltr");

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      if (dict[key] !== undefined) el.textContent = dict[key];
    });

    document.querySelectorAll("[data-i18n-title]").forEach((el) => {
      const key = el.getAttribute("data-i18n-title");
      if (dict[key] !== undefined) el.setAttribute("title", dict[key]);
    });

    document.title = dict["meta.title"];
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) metaDesc.setAttribute("content", dict["meta.description"]);

    const langLabel = document.getElementById("langLabel");
    if (langLabel) langLabel.textContent = dict["lang.switchLabel"];

    localStorage.setItem(LANG_KEY, lang);
  }

  function initLanguage() {
    const saved = localStorage.getItem(LANG_KEY);
    const browserLang = (navigator.language || "en").toLowerCase().startsWith("ar") ? "ar" : "en";
    applyLanguage(saved || browserLang);
  }

  document.getElementById("langSwitch").addEventListener("click", () => {
    const current = html.getAttribute("lang") === "ar" ? "ar" : "en";
    applyLanguage(current === "ar" ? "en" : "ar");
  });

  /* ===================== Theme ===================== */
  function applyTheme(theme) {
    html.setAttribute("data-theme", theme);
    localStorage.setItem(THEME_KEY, theme);
    const toggle = document.getElementById("themeToggle");
    if (toggle) toggle.setAttribute("aria-pressed", theme === "dark" ? "true" : "false");
  }

  function initTheme() {
    const saved = localStorage.getItem(THEME_KEY);
    if (saved) {
      applyTheme(saved);
    } else {
      const prefersLight = window.matchMedia("(prefers-color-scheme: light)").matches;
      applyTheme(prefersLight ? "light" : "dark");
    }
  }

  document.getElementById("themeToggle").addEventListener("click", () => {
    const current = html.getAttribute("data-theme");
    applyTheme(current === "dark" ? "light" : "dark");
  });

  // Follow system changes only if the user hasn't chosen manually
  window.matchMedia("(prefers-color-scheme: dark)").addEventListener("change", (e) => {
    if (!localStorage.getItem(THEME_KEY + "-manual")) {
      applyTheme(e.matches ? "dark" : "light");
    }
  });
  ["themeToggle"].forEach((id) => {
    document.getElementById(id).addEventListener("click", () => {
      localStorage.setItem(THEME_KEY + "-manual", "1");
    });
  });

  /* ===================== Scroll progress ===================== */
  const progressBar = document.getElementById("scrollProgress");
  function updateProgress() {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const pct = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
    progressBar.style.width = pct + "%";
  }

  /* ===================== Back to top ===================== */
  const backToTop = document.getElementById("backToTop");
  function updateBackToTop() {
    if (window.scrollY > 500) backToTop.classList.add("visible");
    else backToTop.classList.remove("visible");
  }
  backToTop.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });

  window.addEventListener("scroll", () => {
    updateProgress();
    updateBackToTop();
  }, { passive: true });

  /* ===================== Reveal on scroll ===================== */
  const revealEls = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("in-view");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -60px 0px" });

    revealEls.forEach((el) => observer.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add("in-view"));
  }

  /* ===================== Active nav link (scroll-spy) ===================== */
  const navLinks = Array.from(document.querySelectorAll(".nav-links a"));
  const navSectionIds = navLinks
    .map((a) => a.getAttribute("href"))
    .filter((href) => href && href.startsWith("#"))
    .map((href) => href.slice(1));
  const navSections = navSectionIds
    .map((id) => document.getElementById(id))
    .filter(Boolean);

  function setActiveNavLink(id) {
    navLinks.forEach((a) => {
      a.classList.toggle("active", a.getAttribute("href") === "#" + id);
    });
  }

  if ("IntersectionObserver" in window && navSections.length) {
    const navObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) setActiveNavLink(entry.target.id);
      });
    }, { rootMargin: "-45% 0px -45% 0px", threshold: 0 });

    navSections.forEach((section) => navObserver.observe(section));
  }

  /* ===================== Copy email ===================== */
  const copyBtn = document.getElementById("copyEmailBtn");
  const emailText = document.getElementById("emailText");

  copyBtn.addEventListener("click", async () => {
    const email = emailText.textContent.trim();
    try {
      await navigator.clipboard.writeText(email);
    } catch (err) {
      const temp = document.createElement("textarea");
      temp.value = email;
      document.body.appendChild(temp);
      temp.select();
      document.execCommand("copy");
      document.body.removeChild(temp);
    }
    copyBtn.classList.add("copied");
    const label = copyBtn.querySelector(".copy-label");
    const currentLang = html.getAttribute("lang") === "ar" ? "ar" : "en";
    const originalLabel = translations[currentLang]["contact.copy"];
    if (label) label.textContent = currentLang === "ar" ? "تم النسخ" : "Copied";
    setTimeout(() => {
      copyBtn.classList.remove("copied");
      if (label) label.textContent = originalLabel;
    }, 2000);
  });

  /* ===================== Last updated (dynamic, once) ===================== */
  // Fixed policy date — update this constant whenever the policy content changes.
  const POLICY_LAST_UPDATED = new Date("2026-11-30T00:00:00Z");
  function formatDate(lang) {
    return POLICY_LAST_UPDATED.toLocaleDateString(lang === "ar" ? "ar-EG" : "en-US", {
      year: "numeric", month: "long", day: "numeric"
    });
  }
  function updateLastUpdated() {
    const el = document.getElementById("lastUpdated");
    const currentLang = html.getAttribute("lang") === "ar" ? "ar" : "en";
    if (el) el.textContent = formatDate(currentLang);
  }

  /* ===================== Init ===================== */
  initTheme();
  initLanguage();
  updateLastUpdated();
  updateProgress();
  updateBackToTop();

  // Re-run date formatting whenever language toggles
  document.getElementById("langSwitch").addEventListener("click", () => {
    setTimeout(updateLastUpdated, 0);
  });

  // Lucide icons (not used directly — inline SVGs are used instead — kept for future extensibility)
  if (window.lucide && typeof window.lucide.createIcons === "function") {
    window.lucide.createIcons();
  }
})();
