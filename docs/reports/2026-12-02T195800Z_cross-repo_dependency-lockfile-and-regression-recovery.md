# تقرير تنفيذ ومطابقة المستودعين — إصلاح قفل الاعتماديات والتحقق من الانحدارات

- معرّف التقرير: XMOOD-CROSS-REPO-2026-12-02T195800Z-DEPENDENCY-LOCKFILE-REGRESSION-RECOVERY
- التاريخ: 2026-12-02 19:58 UTC
- المستودعان: productionhome2022-hash/x-mood-platform و productionhome2022-hash/x-mood-5000-simulation-lab
- حالة التنفيذ: إصلاح قفل اعتماديات المنصة والتحقق منه مكتملان؛ جميع اختبارات الانحدار الأساسية على SHA الإصلاح ناجحة؛ فحوص CodeQL على تحديثات التوثيق فقط كانت لا تزال جارية عند آخر مراجعة.

## 1. الحوكمة ولقطة الحالة

اعتمدت أحدث الوثائق المنشورة في كلا المستودعين، وكانت نسخها متطابقة:

- SUPER_OWNER_LOCK.md — blob SHA: 36257be6923e0d35553fe8e0719860d711062ad1
- OWNER_MAIN_ONLY_EXECUTION_AUTHORIZATION_2026-12-01.md — blob SHA: 9267933facc208068b129e586ec25003d96b3fd9
- DUAL_REPOSITORY_REPORTING_POLICY.md — blob SHA: 604fbe164caaf366fcd39bdb5d1d9bb6f71ed68a
- آخر تقرير سابق: 2026-12-02T181427Z_cross-repo_owner-decisions-and-staged-readiness-roadmap.md، ونسختاه متطابقتان.
- كان docs/reports/INDEX.md متطابقاً قبل هذا التقرير، blob SHA: 9d37c21c0cdb7aece9204ca72f918836854818c9.

لقطة الفروع قبل إنشاء هذا التقرير:

- المنصة: main، HEAD التوثيقي 4b60ab27f9371d336fac4bb8c65298fa3bb7b621. SHA الكود والاختبارات الذي جرى إصلاحه والتحقق منه: 77639f45f06f0022fb591b8c3a26dde186c6ded6.
- المختبر: main، HEAD b4e57faabc1f3c7b155e130bd792bd32ff9ef2c9. آخر أساس مصدر/اختبارات فعلي هو 533f5a642f80b893ab878b7d664834044f5f2c26؛ التغييرات اللاحقة حتى HEAD كانت توثيقية فقط.
- main هو الفرع الوحيد الموجود في كل مستودع، وكلا الفرعين محمي. لا توجد PRs أو Issues مفتوحة في أي منهما. تعذّر قراءة تفاصيل قواعد الحماية عبر API بسبب HTTP 403؛ لم تُعدّل أي قاعدة حماية ولم يُستخدم تجاوز لها. اقتصر التنفيذ على commits مباشرة إلى main وفق التفويض المنشور.
- لا توجد رسالة تكليف جديدة من المالك في بحث Gmail غير الخاص بتنبيهات GitHub؛ نتيجة البحث الإضافي الوحيدة كانت رسالة ترويجية غير تنفيذية.

## 2. الإصلاح الفعلي على المنصة

**السبب الجذري:** بقيت أربعة مدخلات حزم يتيمة وغير مستخدمة في functions/package-lock.json بعد تحديثات قفل tar السابقة. لم تكن أي حزمة أخرى تشير إليها، لكنها بقيت في خريطة lockfile، ما جعل القفل أقل اتساقاً مع شجرة الاعتماديات الفعلية.

**التغيير المنفذ:** commit 77639f45f06f0022fb591b8c3a26dde186c6ded6 على main، في ملف واحد فقط: functions/package-lock.json.

حُذفت المدخلات غير المشار إليها التالية:

- node_modules/@isaacs/fs-minipass
- node_modules/chownr
- node_modules/minizlib
- node_modules/tar/node_modules/yallist

انخفض عدد مدخلات packages من 735 إلى 731. تحقق الفحص البرمجي من عدم وجود أي dependency أو optionalDependency أو peerDependency يشير إلى هذه المدخلات. لم يتغير functions/package.json، ولم تتغير إصدارات الحزم المستخدمة فعلياً، وبقي tar عند 8.0.2. لم يتغير كود الإنتاج أو قواعد العمل.

**تصحيح حالة التدقيق:** كان رقم 20 ثغرة متوسطة في docs/LATEST_AUDIT_MAIN.md تاريخياً وغير صالح بوصفه حالة حالية. استُبدل بتوثيق نتيجة التدقيق الدقيقة على SHA الإصلاح في commits التوثيق 6fe62abeba4a3b3f57db5933be9a3138b530aaab و4b60ab27f9371d336fac4bb8c65298fa3bb7b621. لم يُخفَ أي تحذير أو فشل.

## 3. التحقق على SHA الإصلاح

جميع الروابط التالية تخص المنصة والفرع main وSHA 77639f45f06f0022fb591b8c3a26dde186c6ded6:

1. [Dependency Security Audit — run 46957136884](https://github.com/productionhome2022-hash/x-mood-platform/actions/runs/46957136884) — نجاح. نجح npm ci، وفحص توافق الاعتماديات، وnpm audit، وبوابة منع الثغرات، ومعاينة الإصلاح غير الكاسر. نتيجة JSON الفعلية: critical=0, high=0, moderate=0, low=0, total=0. الدليل: artifact 15646002965.
2. [Functions Dependency Override Candidate — run 46957136927](https://github.com/productionhome2022-hash/x-mood-platform/actions/runs/46957136927) — نجاح كامل. لم ينتج المرشح أي تغييرات إضافية في الحزم (changedPackageCount=0)، وأظهر تدقيقه صفراً في جميع مستويات الثغرات. اجتازت مجموعة Functions عدد 527 اختباراً: 526 ناجحاً، صفر فشل، واختبار واحد متخطى. كما نجحت wallet/store 14/14، وcall-signaling 8/8، وretention 10/10، وfeatured-ad finance 2/2، وreward policy 1/1، وstore-gifting 1/1. الدليل: artifact 15646599259.
3. [Economy regression — run 46957136920](https://github.com/productionhome2022-hash/x-mood-platform/actions/runs/46957136920) — نجاح. أظهر سجل الوظيفة 34 اختباراً ناجحاً وصفر فشل، تشمل wallet/store atomicity، وfeatured-ad finance/reward policy/settlement، وroom rental، وemail verification rewards، وowner audit export، وقواعد Firestore وStorage.
4. [Domain regression — run 46957137127](https://github.com/productionhome2022-hash/x-mood-platform/actions/runs/46957137127) — نجاح. أظهر سجل backend unit وemulator مجموع 625 اختباراً، منها 624 ناجحاً وصفر فشل واختبار واحد متخطى. نجح أيضاً Flutter Analyze واختبار Flutter widget/unit. اكتملت بنجاح اختبارات emulator الخاصة بتصدير/استعادة Firestore وStorage، ورفع/استيراد الوسائط، وحذف الرسائل المباشرة، وlegal hold، ووسائط الملف الشخصي، وإقرار الخصوصية، وأحداث الغرف، ومنح الاستحقاقات، وسعة الأدوار المتخصصة، وهدايا المتجر، ودورة المكالمات، والإعلانات والمكافآت.
5. [CodeQL push run — run 46957135883](https://github.com/productionhome2022-hash/x-mood-platform/actions/runs/46957135883) — نجاح وظيفتي Analyze (javascript-typescript) وAnalyze (actions) على SHA الإصلاح.

بقيت تحذيرات البيئة غير الفاشلة ظاهرة في السجلات، ومنها تحذيرات Node الخاصة بـ punycode وurl.parse وMODULE_TYPELESS_PACKAGE_JSON، وتحذيرات MetadataLookupWarning من Firebase Emulator، ورسائل PERMISSION_DENIED المتوقعة في اختبارات قواعد الأمان ذات المسارات السلبية. لم تُخفَ ولم تتسبب في فشل الاختبارات.

## 4. تحليل إخفاقات المنصة التاريخية في نافذة Actions

الإخفاقان الوحيدان في آخر 50 تشغيلًا للمنصة كانا على SHAs أقدم، وكلاهما في Workflow: X-MOOD Platform domain regression، والوظيفة: Retention and room reservation emulator regression، والخطوة: Compile and run backend unit tests.

- [run 46952333567](https://github.com/productionhome2022-hash/x-mood-platform/actions/runs/46952333567)، SHA fbd90f7711f1de72e4cb728c0ce3913bb5bac108: كشف اختبار client-callable-contract.test.js أن مصفوفة SCREEN_SERVICE_CALLABLE_MATRIX.md لا تحتوي جميع أسماء callable الموجودة حرفياً في Flutter، ومنها announceOwnerDirectChatReview وcreateRoom وdeleteDirectMessageForMe وexportOwnerReviewAuditPage وgetBiometricVerificationPhrase وغيرها. كان السبب فجوة توثيق/تتبّع في المصفوفة، لا خللاً في تنفيذ callable نفسه.
- [run 46953602164](https://github.com/productionhome2022-hash/x-mood-platform/actions/runs/46953602164)، SHA fda29d4e11e5a854497de158c9c76cff9451c0ea: بعد إضافة فحص العدد، فشل assertion لأن regex في JavaScript كُتب بتهريب مزدوج لـ \\d، فكان يطابق الشرطة العكسية والحرف d بدلاً من الأرقام في TOTAL_LIB_CALLABLES. عولج نمط العدد في 1bbf94، ونمط MISSING_IN_MATRIX في b1f542، ثم وُفّقت المصفوفة ووثائق التتبّع، وأضيف مسار المصفوفة إلى محفز Workflow.

أثبت [run 46954707614](https://github.com/productionhome2022-hash/x-mood-platform/actions/runs/46954707614) نجاح domain regression على SHA أحدث f14dd، ثم أكد run 46957137127 النجاح على SHA الإصلاح 77639. لذلك لا يُعاد فتح هذين الإخفاقين ولا يُعاد إصلاحهما.

## 5. إخفاقات المختبر التاريخية في آخر 50 تشغيلًا

سُجلت 14 نتيجة failure في نافذة المختبر، وجميعها على SHAs أقدم من أساس المصدر الحالي. لم يُجر أي تعديل على محرك المحاكاة أو اختبارات 5000 شخصية.

- **تدقيق الاعتماديات:** run 46876597998 على SHA 363aed4f35b724bedb8fc904da36bae38f714d35 كشف advisory عالي الخطورة في tar. أُصلح إصدار tar إلى 8.0.2، ثم نجح [run 46877483168](https://github.com/productionhome2022-hash/x-mood-5000-simulation-lab/actions/runs/46877483168) على SHA 533f5a642f80b893ab878b7d664834044f5f2c26 مع صفر advisory.
- **Flutter Safe Regression، ستة تشغيلات:** 46830799562 و46826851344 و46826540021 و46744364858 و46744054025 و46743066770. تضمنت الأسباب assertions قديمة لتسميات أزيلت عمداً، وregex flags غير صالحة، وقراءة selector كتعبير CSS class، واختبار URI غير سليم لمسار التنزيل. نجح [run 46830974556](https://github.com/productionhome2022-hash/x-mood-5000-simulation-lab/actions/runs/46830974556) على SHA df924951e592ec42a78ea63db538f79a35798fa6؛ اجتاز 34 اختبار Flutter.
- **Media and emulator regression، سبعة تشغيلات:** 46830794410 و46830668561 و46829483387 و46827339092 و46745600633 و46745196176 و46743935956. شملت الأسباب عدم تطابق digest إشعار الخصوصية، وتوقعات غير صحيحة لسلوك fail-closed عند تعطيل media plane أو إعداداته غير الصالحة، وخلل temporal-dead-zone في helper للاختبار، ومعرّفات demo project غير صالحة لـ Firebase Emulator. نجح [run 46876936991](https://github.com/productionhome2022-hash/x-mood-5000-simulation-lab/actions/runs/46876936991) على SHA 798cf8eab11645541f38e3233543cd0df5e9a7c9، مع 39/39 media callables و23/23 فحوص مركزة للوسائط والخصوصية ونجاح مجموعات Emulator.

HEAD المختبر الحالي b4e57faabc1f3c7b155e130bd792bd32ff9ef2c9 لا يحتوي تغييرات مصدر أو اختبارات بعد أساس 533f5a؛ التغييرات اللاحقة توثيقية. لا يوجد فشل نشط على أساس المصدر الذي جرى التحقق منه.

## 6. نافذة التشغيل والتنبيهات

لقطة آخر 50 تشغيلًا لكل مستودع بعد إصلاح الاعتماديات:

- المنصة: 50 تشغيلًا؛ 38 success، و2 failure تاريخيان، و8 cancelled، و2 in progress.
- المختبر: 50 تشغيلًا؛ 20 success، و14 failure تاريخية، و16 cancelled، ولا تشغيلات قيد التنفيذ.

إجمالي الإخفاقات في نافذتي Actions هو 16: اثنان للمنصة و14 للمختبر. كلها على SHAs أقدم ولها أدلة نجاح لاحقة كما فُصل أعلاه. لا يوجد failure على SHA الإصلاح 77639 أو على أساس المصدر الحالي للمختبر 533f5a.

راجع Gmail آخر 50 محادثة مطابقة للمستودعين: 29 للمنصة و21 للمختبر. طوبقت 49 رسالة Actions على run IDs وسجلات GitHub الدقيقة؛ 35 منها تشير إلى تشغيلات أقدم من نافذتي Actions الحاليتين، وقد طوبقت مباشرةً إلى سجلاتها، كما أن تقارير 2026-12-02T135203Z و2026-12-02T180200Z تحتفظ بسياق أسبابها وأدلة المتابعة. الرسالة الخمسون كانت ترويجية وغير مرتبطة بتشغيل GitHub. لم يظهر تكليف جديد من المالك في البحث غير الخاص بالتنبيهات.

يوجد تشغيلان CodeQL على تحديثات توثيقية فقط، هما 46957726624 على SHA 6fe62ab و46957860298 على SHA 4b60ab، وكانا in progress عند آخر مراجعة. لا توجد نتيجة failure لهما. CodeQL على SHA الكود والإصلاح 77639 اكتمل بنجاح.

## 7. ما بقي وما يتطلب قراراً

1. لم يُنفذ Web release build على SHA 77639 تحديداً. فحوص Flutter Analyze وwidget/unit على هذا SHA ناجحة، وآخر Flutter CI منفصل سابق كان على SHA 550b08؛ لم يتغير كود Flutter في إصلاح قفل الاعتماديات. يبقى توثيق Web release build على HEAD الحالي بوابة تحقق منفصلة.
2. تبقى مراحل التكامل الأوسع في خارطة الطريق السابقة (تكامل الواجهات والخدمات، دورة العضو، المحادثات والغرف، الوسائط والاحتفاظ، الاقتصاد، والمكالمات) أعمالاً مرحلية؛ نجاح هذه الدورة لا يعني إغلاقها كلها.
3. إعداد TURN/WebRTC غير الإنتاجي وقبول الجهاز الحقيقي يتطلبان قراراً/موردًا غير إنتاجي من المالك. لم تُطلب أو تُعرض أي أسرار أو بيانات اعتماد.
4. لم تُشغّل محاكاة 5,000 شخصية ولا اختبارات حمل؛ ما زالت تحتاج تفويضاً مستقلاً وحديثاً.
5. تفاصيل قواعد حماية main غير متاحة عبر API (403). لم تتغير الحماية، ولم يُنشأ فرع أو PR، ولم يحدث merge أو نشر.

## 8. الأفعال المحظورة التي لم تُنفذ

لم يحدث نشر أو تعديل إنتاج، ولم تُعدّل موارد Firebase أو Firestore أو Storage أو Cloud Functions الحية، ولم تُفعّل فوترة أو خدمة مدفوعة، ولم تُجر معاملة مالية، ولم تُحذف بيانات أو موارد، ولم تتغير سياسات الاحتفاظ الحية أو هوية iOS أو Bundle ID أو مفاتيح التوقيع أو الأسرار. لم تُشغّل محاكاة 5,000 شخصية أو اختبارات حمل مكلفة.

## 9. التوثيق الثنائي

أُنشئت هذه النسخة في docs/reports/ في المنصة ثم نُسخت حرفياً إلى المسار نفسه في المختبر. حُدّث docs/reports/INDEX.md في المستودعين في دورة العمل نفسها. أُعيدت قراءة نسختي التقرير والفهرسين والتحقق من تطابق المحتوى وSHA بعد الكتابة.
