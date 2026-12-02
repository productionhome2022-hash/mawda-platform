# وثيقة وسياسة المرجع الحاكم الأعلى — نقطة الصفر فشل (Zero-Failure Baseline)

* **المشروع:** x-mood-platform (ضمن x-mood-platform-suite)
* **تاريخ التوثيق (UTC):** 2026-12-02T11:06:06Z
* **تاريخ التوثيق (المحلي):** 2026-12-02 14:06:06 +03
* **مرجع Commit الأساس:** 0c2f1189
* **نطاق التنفيذ:** بيئة المحاكي المحلية فقط (`auth`, `firestore`, `storage` عبر `firebase emulators:exec`)

---

## 1. حسم النتائج والاختبارات (مرجع نهائي ومحسوم)

تُعدّ النتائج التالية نقطةً حاسمةً ومحسومةً وتُنهي وتنفي كافة التعارضات وحالات الفشل السابقة التي سبقت هذه اللحظة:

1. **اختبارات الماسح (`scanner` — `x-mood-platform-private-media-scanner`):**
   * إجمالي الاختبارات: **21** | ناجح (`pass`): **21** | فشل (`fail`): **0** | متخطّى (`skipped`): **0**
2. **بناء واختبارات الدوال (`functions` عبر المحاكي):**
   * البناء (`npm run build` / `tsc`): **ناجح**
   * إجمالي الاختبارات: **677** | ناجح (`pass`): **676** | فشل (`fail`): **0** | متخطّى (`skipped`): **1** (الاختبار المشروط الأصلي في المشروع دون حذف أو إخفاء)
   * رمز الخروج النهائي (`EXIT_CODE`): **0**

---

## 2. التقرير التفصيلي المرفق لنتائج الاختبارات

### أ. التقرير الكامل لاختبارات `scanner` (`npm test`)

```text
npm notice run x-mood-platform-private-media-scanner@1.0.0 test
npm notice run node --test test/*.test.js
✔ real gif processor emits a bounded, provenance-bound derivative (1142.889616ms)
✔ real audio processor emits a bounded, provenance-bound derivative (348.030462ms)
✔ real video processor emits a bounded, provenance-bound derivative (582.033ms)
✔ real document processor emits a bounded, provenance-bound derivative (1057.432923ms)
✔ real audio processor accepts a recording at the exact 60-second ceiling for chat (867.637307ms)
✔ real audio processor rejects recordings beyond 60 seconds for chat (271.740538ms)
✔ real audio processor accepts a recording at the exact 60-second ceiling for room (889.632ms)
✔ real audio processor rejects recordings beyond 60 seconds for room (607.72223ms)
✔ static sticker inspection accepts only bounded PNG and WebP assets (961.257538ms)
✔ animated sticker inspection rejects GIFs exceeding five seconds (198.882846ms)
✔ sticker inspection derives actual GIF metadata and sanitized animation stays within the sticker ceiling (821.210461ms)
✔ media processors enforce bounded complexity, duration, page and output budgets (7.490077ms)
✔ derivative object paths are canonical and cannot escape the owner's media namespace (1.780538ms)
✔ biometric video duration is inclusive from three to five seconds (0.650692ms)
✔ scanner API secret comparison is constant-time and rejects weak/missing values (7.114769ms)
✔ scan request accepts only exact quarantine path, UUID, generation and Google Storage HTTPS URL (9.532923ms)
✔ safe derivative reuse is bound to source hash, generation, provider and processing version (0.896ms)
✔ scanner telemetry never emits signed URLs, tokens or temporary file paths (1.477847ms)
✔ ClamAV signature freshness fails closed for missing, stale and future timestamps (0.712ms)
✔ ClamAV engine and signature database versions are parsed from the active scanner (1.193769ms)
✔ scanner accepts biometric audio and video only under the biometric purpose (1.050846ms)
ℹ tests 21
ℹ suites 0
ℹ pass 21
ℹ fail 0
ℹ cancelled 0
ℹ skipped 0
ℹ todo 0
ℹ duration_ms 8250.782154
```

### ب. ملخص تقرير اختبارات `functions` عبر المحاكي

```text
ℹ tests 677
ℹ suites 8
ℹ pass 676
ℹ fail 0
ℹ cancelled 0
ℹ skipped 1
ℹ todo 0
ℹ duration_ms 98306.04216
```

---

## 3. سجل العمليات والتعديلات المعتمدة في خط الأساس

### أ. العمليات التي نُفّذت للوصول إلى نقطة الصفر فشل وتثبيتها
1. تهيئة وبذر حسابات الشخصيات الاختبارية (`testAccountProfiles` و`users` و`Auth`) في `test-persona-interaction.integration.test.js` و`guest-session.integration.test.js` ببيانات مكتملة تشمل `walletFixture` داخل `profile`.
2. تنظيف السلاسل والرسائل اليتيمة والحاويات في المحاكي قبل التشغيل في `owner-audit-export.integration.test.js`، `message-legal-hold.integration.test.js`، `store-gifting.integration.test.js`، و`chat-retention.integration.test.js`.
3. تحديث `createHmac` في `functions/src/index.ts` إلى `sha256` والتحقق من البناء (`npm run build`) وتشغيل جميع مجموعات الاختبار تحت محاكيات `auth,firestore,storage` حتى تحقيق **0 فشل**.

### ب. الملفات المعدّلة ضمن المستودع

```text
functions/src/index.ts
functions/test/integration/chat-retention.integration.test.js
functions/test/integration/guest-session.integration.test.js
functions/test/integration/message-legal-hold.integration.test.js
functions/test/integration/owner-audit-export.integration.test.js
functions/test/integration/store-gifting.integration.test.js
functions/test/integration/test-persona-interaction.integration.test.js
scanner/processors.js
docs/governance/ZERO_FAILURE_BASELINE_POLICY.md
```

### ج. إحصاء الفروق (`git diff --stat`)

```text
 functions/src/index.ts                             |  2 +-
 .../integration/chat-retention.integration.test.js |  1 +
 .../integration/guest-session.integration.test.js  | 21 ++++++++++++++++++++-
 .../message-legal-hold.integration.test.js         | 16 ++++++++++++++++
 .../owner-audit-export.integration.test.js         |  7 +++++++
 .../integration/store-gifting.integration.test.js  |  2 +-
 .../test-persona-interaction.integration.test.js   | 22 +++++++++++++++++++++-
 scanner/processors.js                              |  2 +-
 8 files changed, 68 insertions(+), 5 deletions(-)
```

---

## 4. القواعد الحاكمة والالتزامات الإلزامية لفرق التطوير

1. **مرجع أعلى عند التعارض أو الفشل:** عند ظهور أي تعارض أو تناقض أو فشل لاحق في اختبارات المحاكي، يُرجع مباشرةً إلى هذه الوثيقة وإلى سجل الاختبارات المحسومة كأساس حاكم لتحديد ما تغيّر عن خط الأساس، ولحل أي تناقض تاريخي سابق دون العودة إلى مسارات الفشل الملغاة.
2. **نقطة تاريخية للبناء والتطوير:** تُعتمد هذه الحالة نقطةً تاريخيةً صلبةً يُبنى فوقها عند إضافة الميزات الجديدة أو الأقسام أو التعديلات التطويرية، مع الحفاظ على بقاء الفشل مساوياً للصفر (`0`) في الاختبارات المعتمدة.
3. **حظر العبث أو تعديل النتائج دون موافقة السوبر أونر:** يُمنع ويُحظر على جميع العاملين في فرق التطوير العبث بأي شيء يسبق هذه النقطة المرجعية أو تعديل نتائجها أو إضعاف/حذف/إخفاء اختبارات التحقق الخاصة بها، إلا بعد الرجوع المباشر إلى **المالك الأعلى / السوبر أونر** وأخذ موافقة صريحة منه.
4. **ضوابط السلامة والنطاق:** يلتزم التنفيذ دوماً بالبيئة المحلية والمحاكي فقط، دون المساس بالبيئة الإنتاجية أو مشاريع Firebase الحقيقية أو الملفات المقفلة أو توقيع iOS، ودون تشغيل محاكاة 5,000 شخصية.
