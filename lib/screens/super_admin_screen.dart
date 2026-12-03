import '../services/xmood_platform_hub_service.dart';
import '../widgets/language_switcher_button.dart';
import 'dart:typed_data';

import 'package:cloud_functions/cloud_functions.dart';
import 'package:firebase_auth/firebase_auth.dart';
import 'package:flutter/foundation.dart' show kIsWeb;
import 'package:flutter/material.dart';
import '../services/super_admin_security_service.dart';
import '../services/push_notification_service.dart';
import 'owner_chat_participation_screen.dart';
import 'owner_coin_purchase_screen.dart';
import 'owner_entitlement_grants_screen.dart';
import 'owner_sticker_packs_screen.dart';
import 'owner_biometric_review_screen.dart';
import 'owner_room_live_stream_screen.dart';
import 'safety_review_screen.dart';
import 'room_rental_pricing_screen.dart';
import 'economy_pricing_screen.dart';
import 'owner_advertising_rewards_screen.dart';
import 'owner_featured_ads_dashboard_screen.dart';
import 'owner_contract_center_screen.dart';
import 'owner_advertising_intake_screen.dart';
import 'owner_production_applications_screen.dart';
import 'capacity_media_management_screen.dart';
import 'call_usage_policy_screen.dart';

class SuperAdminScreen extends StatefulWidget {
  const SuperAdminScreen({super.key});

  @override
  State<SuperAdminScreen> createState() => _SuperAdminScreenState();
}

class _SuperAdminScreenState extends State<SuperAdminScreen> {
  final SuperAdminSecurityService _service = SuperAdminSecurityService();
  final TextEditingController _memberUidController = TextEditingController();
  final TextEditingController _commissionPercentController = TextEditingController();
  Map<String, dynamic>? _overview;
  Map<String, dynamic>? _member;
  bool _loadingOverview = false;
  bool _searching = false;
  bool _reconcilingWallet = false;
  Map<String, dynamic>? _walletReconciliation;
  bool _updatingStatus = false;
  bool _loadingOwnerConversations = false;
  bool _verifyingOwnerAuditChain = false;
  bool _ownerConversationsLoaded = false;
  String? _reviewingChatId;
  List<Map<String, dynamic>> _ownerConversations = [];
  String? _ownerConversationsNextPageToken;
  bool _ownerConversationsHasMore = false;
  bool _registrationEnabled = false;
  bool _savingRegistrationPolicy = false;
  bool _transferEnabled = false;
  int _transferVersion = 0;
  bool _savingTransferSettings = false;
  bool _creatingRoom = false;
  bool _loadingCatalog = false;
  bool _savingCatalogItem = false;
  List<Map<String, dynamic>> _catalogItems = [];
  List<Map<String, dynamic>> _ownerMediaAssets = [];
  String _mediaStatusFilter = 'pending_security_scan';
  String _mediaUploaderFilter = 'all';
  String? _mediaNextPageToken;
  bool _mediaHasMore = false;
  bool _loadingOwnerMedia = false;
  String? _previewingMediaId;
  int _minimumAge = 16;
  String? _error;

  @override
  void initState() {
    super.initState();
    _loadOverview();
    _loadCatalog();
  }

  @override
  void dispose() {
    _memberUidController.dispose();
    _commissionPercentController.dispose();
    super.dispose();
  }

  Future<void> _signOutOwner() async {
    final push = PushNotificationService();
    try {
      try { await push.unregister(); } catch (_) {
        // Token cleanup is best-effort; authentication must still end.
      }
      await FirebaseAuth.instance.signOut();
      if (mounted) Navigator.of(context).popUntil((route) => route.isFirst);
    } catch (_) {
      if (mounted) ScaffoldMessenger.of(context).showSnackBar(
        const SnackBar(content: Text('تعذر إنهاء جلسة المالك. حاول مرة أخرى.')),
      );
    } finally {
      await push.dispose();
    }
  }

  Future<void> _loadOwnerMedia({bool loadMore = false}) async {
    if (_loadingOwnerMedia) return;
    final pageToken = loadMore ? _mediaNextPageToken : null;
    if (loadMore && (pageToken == null || !_mediaHasMore)) return;
    setState(() => _loadingOwnerMedia = true);
    try {
      final result = await _service.listOwnerMediaAssets(
        status: _mediaStatusFilter,
        uploaderType: _mediaUploaderFilter,
        limit: 25,
        pageToken: pageToken,
      );
      final page = (result['assets'] as List<dynamic>? ?? const [])
          .whereType<Map>()
          .map((item) => Map<String, dynamic>.from(item))
          .toList(growable: false);
      if (!mounted) return;
      setState(() {
        _ownerMediaAssets = loadMore ? [..._ownerMediaAssets, ...page] : page;
        _mediaNextPageToken = result['nextPageToken'] as String?;
        _mediaHasMore = result['hasMore'] == true;
        _error = null;
      });
    } on FirebaseFunctionsException catch (error) {
      if (mounted) setState(() => _error = error.message ?? 'تعذر تحميل ملفات الأعضاء والضيوف.');
    } catch (_) {
      if (mounted) setState(() => _error = 'تعذر تحميل ملفات الأعضاء والضيوف.');
    } finally {
      if (mounted) setState(() => _loadingOwnerMedia = false);
    }
  }

  String _mediaUploaderLabel(Object? value) {
    switch (value) {
      case 'member': return 'عضو';
      case 'guest': return 'ضيف مجهول عبر Firebase';
      default: return 'سجل قديم غير مصنف';
    }
  }

  String _mediaStatusLabel(Object? value) {
    switch (value) {
      case 'scanner_clean_pending_processing': return 'الفحص نظيف؛ بانتظار المعالجة الآمنة';
      case 'upload_authorized': return 'رُخّص الرفع';
      case 'pending_security_scan': return 'بانتظار الفحص الأمني';
      case 'rejected': return 'مرفوض';
      case 'security_approved': return 'اجتاز الفحص الأمني';
      default: return 'حالة غير معروفة';
    }
  }

  String _mediaPurposeLabel(Object? value) {
    switch (value) {
      case 'chat': return 'مرفق محادثة';
      case 'room': return 'مرفق غرفة';
      case 'profile_album': return 'ألبوم الملف الشخصي';
      case 'avatar_cover': return 'صورة أو غلاف الملف الشخصي';
      case 'story': return 'قصة';
      default: return 'غرض غير محدد';
    }
  }

  String _mediaRetentionLabel(Map<String, dynamic> asset) {
    final expires = asset['retentionExpiresAt'];
    if (asset['retentionPolicyStatus'] == 'owner_approval_required' || expires == null) {
      return 'الاحتفاظ: بانتظار اعتماد المالك؛ لا يوجد حذف تلقائي.';
    }
    if (expires is num) {
      final date = DateTime.fromMillisecondsSinceEpoch(expires.toInt()).toLocal();
      return 'موعد انتهاء الاحتفاظ المعتمد: $date';
    }
    return 'الاحتفاظ: غير محدد';
  }

  String _mediaScannerLabel(Map<String, dynamic> asset) {
    final engine = asset['scannerEngine'];
    final version = asset['scannerEngineVersion'];
    final database = asset['scannerSignatureDatabaseVersion'];
    final age = asset['scannerSignatureDatabaseAgeMs'];
    if (engine is! String || version is! String || database is! String || age is! num) {
      return 'الفحص الأمني: لم تكتمل نتيجة موثوقة بعد.';
    }
    final ageHours = (age / (60 * 60 * 1000)).toStringAsFixed(1);
    return 'محرك الفحص: $engine $version • قاعدة التواقيع: $database • عمرها: $ageHours ساعة';
  }

  Future<void> _placeMediaLegalHold(Map<String, dynamic> asset) async {
    final mediaId = asset['mediaId'] as String?;
    if (mediaId == null || mediaId.isEmpty) return;
    final authority = TextEditingController();
    final basis = TextEditingController();
    final reference = TextEditingController();
    DateTime? reviewAt;
    DateTime? endsAt;
    final now = DateTime.now();
    final values = await showDialog<Map<String, dynamic>>(
      context: context,
      builder: (dialogContext) => StatefulBuilder(
        builder: (dialogContext, setDialogState) => AlertDialog(
          title: const Text('حجز قانوني لملف وسائط محدد'),
          content: SizedBox(
            width: 480,
            child: SingleChildScrollView(
              child: Column(
                mainAxisSize: MainAxisSize.min,
                children: [
            const Align(alignment: AlignmentDirectional.centerEnd, child: LanguageSwitcherButton()),
                  Text('معرف الملف: $mediaId'),
                  const SizedBox(height: 12),
                  TextField(
                    controller: authority,
                    onChanged: (_) => setDialogState(() {}),
                    decoration: const InputDecoration(
                      labelText: 'الجهة المخولة',
                      border: OutlineInputBorder(),
                    ),
                  ),
                  const SizedBox(height: 10),
                  TextField(
                    controller: basis,
                    onChanged: (_) => setDialogState(() {}),
                    maxLines: 3,
                    decoration: const InputDecoration(
                      labelText: 'الأساس القانوني والنطاق',
                      border: OutlineInputBorder(),
                    ),
                  ),
                  const SizedBox(height: 10),
                  TextField(
                    controller: reference,
                    onChanged: (_) => setDialogState(() {}),
                    decoration: const InputDecoration(
                      labelText: 'رقم القضية / المرجع الرسمي',
                      border: OutlineInputBorder(),
                    ),
                  ),
                  const SizedBox(height: 12),
                  ListTile(
                    contentPadding: EdgeInsets.zero,
                    title: const Text('موعد المراجعة'),
                    subtitle: Text(reviewAt?.toLocal().toString() ?? 'لم يُحدد'),
                    trailing: const Icon(Icons.calendar_month),
                    onTap: () async {
                      final picked = await showDatePicker(
                        context: dialogContext,
                        initialDate: reviewAt ?? now.add(const Duration(days: 7)),
                        firstDate: now,
                        lastDate: now.add(const Duration(days: 3650)),
                      );
                      if (picked != null) {
                        setDialogState(() => reviewAt = DateTime(
                          picked.year, picked.month, picked.day, 23, 59,
                        ));
                      }
                    },
                  ),
                  ListTile(
                    contentPadding: EdgeInsets.zero,
                    title: const Text('تاريخ انتهاء الحجز'),
                    subtitle: Text(endsAt?.toLocal().toString() ?? 'لم يُحدد'),
                    trailing: const Icon(Icons.event_available),
                    onTap: () async {
                      final picked = await showDatePicker(
                        context: dialogContext,
                        initialDate: endsAt ?? now.add(const Duration(days: 30)),
                        firstDate: now,
                        lastDate: now.add(const Duration(days: 3650)),
                      );
                      if (picked != null) {
                        setDialogState(() => endsAt = DateTime(
                          picked.year, picked.month, picked.day, 23, 59,
                        ));
                      }
                    },
                  ),
                  const Text(
                    'يوقف الحجز حذف هذا الملف وحده. لا يمدد الحجز تلقائياً، ولا يجعل الملف متاحاً للعرض.',
                    style: TextStyle(fontSize: 12),
                  ),
                ],
              ),
            ),
          ),
          actions: [
            TextButton(
              onPressed: () => Navigator.pop(dialogContext),
              child: const Text('إلغاء'),
            ),
            FilledButton(
              onPressed: authority.text.trim().length < 3 ||
                      basis.text.trim().length < 10 ||
                      reference.text.trim().length < 3 ||
                      reviewAt == null ||
                      endsAt == null ||
                      !endsAt!.isAfter(reviewAt!)
                  ? null
                  : () => Navigator.pop(dialogContext, {
                        'authority': authority.text.trim(),
                        'legalBasis': basis.text.trim(),
                        'reference': reference.text.trim(),
                        'reviewAt': reviewAt,
                        'endsAt': endsAt,
                      }),
              child: const Text('تسجيل الحجز'),
            ),
          ],
        ),
      ),
    );
    authority.dispose();
    basis.dispose();
    reference.dispose();
    if (values == null || !mounted) return;
    try {
      await _service.placeMediaLegalHold(
        mediaId: mediaId,
        authority: values['authority'] as String,
        legalBasis: values['legalBasis'] as String,
        reference: values['reference'] as String,
        startsAtMs: now.millisecondsSinceEpoch,
        reviewAtMs: (values['reviewAt'] as DateTime).millisecondsSinceEpoch,
        endsAtMs: (values['endsAt'] as DateTime).millisecondsSinceEpoch,
      );
      await _loadOwnerMedia();
      if (!mounted) return;
      ScaffoldMessenger.of(context).showSnackBar(
        const SnackBar(content: Text('تم تسجيل الحجز القانوني وتوثيقه.')),
      );
    } on FirebaseFunctionsException catch (error) {
      if (!mounted) return;
      ScaffoldMessenger.of(context).showSnackBar(
        SnackBar(content: Text(error.message ?? 'تعذر تسجيل الحجز القانوني.')),
      );
    }
  }

  Future<void> _reviewMediaLegalHold(Map<String, dynamic> hold) async {
    final holdId = hold['holdId'] as String?;
    final endsAtMs = hold['endsAtMs'];
    if (holdId == null || endsAtMs is! num) return;
    final note = TextEditingController();
    DateTime? nextReviewAt;
    final now = DateTime.now();
    final endsAt = DateTime.fromMillisecondsSinceEpoch(endsAtMs.toInt());
    final values = await showDialog<Map<String, dynamic>>(
      context: context,
      builder: (dialogContext) => StatefulBuilder(
        builder: (dialogContext, setDialogState) => AlertDialog(
          title: const Text('مراجعة الحجز القانوني'),
          content: SizedBox(
            width: 440,
            child: Column(
              mainAxisSize: MainAxisSize.min,
              children: [
                Text('المرجع: ${hold['reference'] ?? holdId}'),
                const SizedBox(height: 12),
                TextField(
                  controller: note,
                  onChanged: (_) => setDialogState(() {}),
                  maxLines: 3,
                  decoration: const InputDecoration(
                    labelText: 'نتيجة المراجعة ومبررات استمرار الحجز',
                    border: OutlineInputBorder(),
                  ),
                ),
                ListTile(
                  contentPadding: EdgeInsets.zero,
                  title: const Text('موعد المراجعة القادم'),
                  subtitle: Text(nextReviewAt?.toLocal().toString() ?? 'لم يُحدد'),
                  trailing: const Icon(Icons.calendar_month),
                  onTap: () async {
                    final latestAllowed = endsAt.subtract(const Duration(days: 1));
                    if (!latestAllowed.isAfter(now)) return;
                    final suggested = now.add(const Duration(days: 7));
                    final initial = nextReviewAt ??
                        (suggested.isAfter(latestAllowed) ? latestAllowed : suggested);
                    final picked = await showDatePicker(
                      context: dialogContext,
                      initialDate: initial,
                      firstDate: now,
                      lastDate: latestAllowed,
                    );
                    if (picked != null) {
                      setDialogState(() => nextReviewAt = DateTime(
                        picked.year, picked.month, picked.day, 23, 59,
                      ));
                    }
                  },
                ),
                const Text(
                  'لا يؤدي هذا الإجراء إلى تمديد تاريخ انتهاء الحجز.',
                  style: TextStyle(fontSize: 12),
                ),
              ],
            ),
          ),
          actions: [
            TextButton(
              onPressed: () => Navigator.pop(dialogContext),
              child: const Text('إلغاء'),
            ),
            FilledButton(
              onPressed: note.text.trim().length < 10 ||
                      nextReviewAt == null ||
                      !nextReviewAt!.isBefore(endsAt)
                  ? null
                  : () => Navigator.pop(dialogContext, {
                        'note': note.text.trim(),
                        'nextReviewAt': nextReviewAt,
                      }),
              child: const Text('تسجيل المراجعة'),
            ),
          ],
        ),
      ),
    );
    note.dispose();
    if (values == null || !mounted) return;
    try {
      await _service.reviewMediaLegalHold(
        holdId: holdId,
        reviewNote: values['note'] as String,
        nextReviewAtMs: (values['nextReviewAt'] as DateTime).millisecondsSinceEpoch,
      );
      if (!mounted) return;
      ScaffoldMessenger.of(context).showSnackBar(
        const SnackBar(content: Text('تم تسجيل مراجعة الحجز القانوني.')),
      );
      await _showActiveMediaLegalHolds();
    } on FirebaseFunctionsException catch (error) {
      if (!mounted) return;
      ScaffoldMessenger.of(context).showSnackBar(
        SnackBar(content: Text(error.message ?? 'تعذرت مراجعة الحجز القانوني.')),
      );
    }
  }

  Future<void> _showActiveMediaLegalHolds() async {
    try {
      final result = await _service.listActiveMediaLegalHolds();
      final holds = List<Map<String, dynamic>>.from(result['holds'] as List? ?? const []);
      if (!mounted) return;
      await showDialog<void>(
        context: context,
        builder: (dialogContext) => AlertDialog(
          title: const Text('الحجوزات القانونية النشطة'),
          content: SizedBox(
            width: 560,
            child: holds.isEmpty
                ? const Text('لا توجد حجوزات قانونية نشطة.')
                : ListView.builder(
                    shrinkWrap: true,
                    itemCount: holds.length,
                    itemBuilder: (context, index) {
                      final hold = holds[index];
                      return ListTile(
                        title: Text(hold['reference'] as String? ?? hold['holdId'] as String),
                        subtitle: Text(
                          'الملف: ${hold['mediaId']}\n'
                          'الجهة: ${hold['authority']}\n'
                          'المراجعة: ${hold['reviewAtMs'] == null ? 'غير محدد' : DateTime.fromMillisecondsSinceEpoch((hold['reviewAtMs'] as num).toInt()).toLocal()}\n'
                          'الانتهاء: ${hold['endsAtMs'] == null ? 'غير محدد' : DateTime.fromMillisecondsSinceEpoch((hold['endsAtMs'] as num).toInt()).toLocal()}',
                        ),
                        isThreeLine: true,
                        trailing: Row(
                          mainAxisSize: MainAxisSize.min,
                          children: [
                            IconButton(
                              tooltip: 'تسجيل مراجعة',
                              icon: const Icon(Icons.fact_check_outlined),
                              onPressed: () async {
                                Navigator.pop(dialogContext);
                                await _reviewMediaLegalHold(hold);
                              },
                            ),
                            IconButton(
                              tooltip: 'إطلاق الحجز',
                              icon: const Icon(Icons.lock_open),
                              onPressed: () async {
                                try {
                                  await _service.releaseMediaLegalHold(hold['holdId'] as String);
                                  if (!dialogContext.mounted) return;
                                  Navigator.pop(dialogContext);
                                  await _loadOwnerMedia();
                                  if (!mounted) return;
                                  ScaffoldMessenger.of(context).showSnackBar(
                                    const SnackBar(content: Text('تم إطلاق الحجز واستئناف جدول الاحتفاظ الأصلي.')),
                                  );
                                } on FirebaseFunctionsException catch (error) {
                                  if (!mounted) return;
                                  ScaffoldMessenger.of(context).showSnackBar(
                                    SnackBar(content: Text(error.message ?? 'تعذر إطلاق الحجز.')),
                                  );
                                }
                              },
                            ),
                          ],
                        ),
                      );
                    },
                  ),
          ),
          actions: [
            TextButton(
              onPressed: () => Navigator.pop(dialogContext),
              child: const Text('إغلاق'),
            ),
          ],
        ),
      );
    } on FirebaseFunctionsException catch (error) {
      if (!mounted) return;
      ScaffoldMessenger.of(context).showSnackBar(
        SnackBar(content: Text(error.message ?? 'تعذر تحميل الحجوزات القانونية.')),
      );
    }
  }

  Future<void> _previewOwnerMedia(Map<String, dynamic> asset) async {
    final mediaId = asset['mediaId'] as String?;
    if (mediaId == null || asset['canPreview'] != true || _previewingMediaId != null) return;
    setState(() => _previewingMediaId = mediaId);
    try {
      final bytes = await _service.getOwnerMediaSafePreview(mediaId);
      if (!mounted) return;
      await showDialog<void>(
        context: context,
        builder: (dialogContext) => AlertDialog(
          title: Text(asset['originalName'] as String? ?? 'معاينة آمنة'),
          content: ConstrainedBox(
            constraints: const BoxConstraints(maxWidth: 520, maxHeight: 520),
            child: Image.memory(
              Uint8List.fromList(bytes),
              fit: BoxFit.contain,
              errorBuilder: (_, __, ___) => const Text('تعذر عرض نسخة المعاينة الآمنة.'),
            ),
          ),
          actions: [
            TextButton(
              onPressed: () => Navigator.of(dialogContext).pop(),
              child: const Text('إغلاق'),
            ),
          ],
        ),
      );
    } catch (_) {
      if (mounted) setState(() => _error = 'تعذر تحميل المعاينة الآمنة أو التحقق من سلامتها.');
    } finally {
      if (mounted) setState(() => _previewingMediaId = null);
    }
  }

  Future<void> _loadOverview() async {
    setState(() => _loadingOverview = true);
    try {
      final result = await _service.getOperationsOverview();
      if (mounted) setState(() {
        _overview = result;
        final policy = result['registrationPolicy'] as Map<String, dynamic>? ?? {};
        _registrationEnabled = policy['enabled'] == true;
        final transfer = result['transferSettings'] as Map<String, dynamic>? ?? {};
        _transferEnabled = transfer['enabled'] == true;
        _transferVersion = (transfer['version'] as num?)?.toInt() ?? 0;
        final commissionBps = transfer['commissionBps'];
        _commissionPercentController.text = commissionBps is num
            ? (commissionBps.toDouble() / 100).toStringAsFixed(2)
            : '0.00';
        final configuredAge = policy['minimumAge'];
        _minimumAge = configuredAge is num && configuredAge.toInt() >= 16 && configuredAge.toInt() <= 120
            ? configuredAge.toInt()
            : 16;
        _error = null;
      });
    } on FirebaseFunctionsException catch (error) {
      if (mounted) setState(() => _error = error.message ?? 'تعذر تحميل غرفة العمليات.');
    } catch (_) {
      if (mounted) setState(() => _error = 'تعذر الاتصال بغرفة العمليات.');
    } finally {
      if (mounted) setState(() => _loadingOverview = false);
    }
  }

  Future<void> _loadCatalog() async {
    if (_loadingCatalog) return;
    setState(() => _loadingCatalog = true);
    try {
      final items = await _service.getOwnerStoreCatalog();
      if (mounted) setState(() => _catalogItems = items);
    } on FirebaseFunctionsException catch (error) {
      if (mounted) setState(() => _error = error.message ?? 'تعذر تحميل كتالوج المتجر.');
    } catch (_) {
      if (mounted) setState(() => _error = 'تعذر تحميل كتالوج المتجر.');
    } finally {
      if (mounted) setState(() => _loadingCatalog = false);
    }
  }

  Future<void> _editStoreItem([Map<String, dynamic>? existing]) async {
    if (_savingCatalogItem) return;
    final itemIdController = TextEditingController(text: existing?['itemId'] as String? ?? '');
    final nameController = TextEditingController(text: existing?['name'] as String? ?? '');
    final descriptionController = TextEditingController(text: existing?['description'] as String? ?? '');
    final priceController = TextEditingController(
      text: existing?['priceCoins']?.toString() ?? '',
    );
    final durationController = TextEditingController(
      text: existing?['durationDays']?.toString() ?? '',
    );
    final sortController = TextEditingController(
      text: existing?['sortOrder']?.toString() ?? '',
    );
    const categories = [
      'feature', 'avatar', 'theme', 'title', 'vip', 'analytics', 'discovery',
      'badge', 'frame', 'username_style', 'profile_layout', 'boost', 'greeting', 'privacy',
    ];
    var category = categories.contains(existing?['category'])
        ? existing!['category'] as String
        : 'feature';
    var active = existing?['active'] != false;
    var purchaseEnabled = existing?['purchaseEnabled'] == true &&
        existing?['fulfillmentReady'] == true;
    bool canEnableStorePurchase() {
      const readyItems = <String, String>{
        'vip_monthly': 'vip',
        'title_custom': 'title',
        'badge_special': 'badge',
        'avatar_frame_30d': 'frame',
        'username_color_30d': 'username_style',
        'username_animated_30d': 'username_style',
        'profile_analytics_30d': 'analytics',
        'profile_layout_30d': 'profile_layout',
        'profile_pin_30d': 'profile_layout',
        'discovery_boost_7d': 'boost',
        'profile_theme_30d': 'theme',
        'visitor_greeting_30d': 'greeting',
      };
      return readyItems[itemIdController.text.trim()] == category;
    }
    final values = await showDialog<Map<String, dynamic>>(
      context: context,
      builder: (dialogContext) => StatefulBuilder(
        builder: (dialogContext, setDialogState) => AlertDialog(
          title: Text(existing == null ? 'إضافة عنصر للمتجر' : 'تعديل عنصر المتجر'),
          content: SizedBox(
            width: 460,
            child: SingleChildScrollView(
              child: Column(
                mainAxisSize: MainAxisSize.min,
                children: [
                  TextField(
                    controller: itemIdController,
                    enabled: existing == null,
                    maxLength: 64,
                    decoration: const InputDecoration(
                      labelText: 'معرف العنصر (بالإنجليزية)',
                      hintText: 'vip_monthly',
                      border: OutlineInputBorder(),
                    ),
                    onChanged: (_) => setDialogState(() {
                      if (!canEnableStorePurchase()) purchaseEnabled = false;
                    }),
                  ),
                  TextField(
                    controller: nameController,
                    maxLength: 80,
                    decoration: const InputDecoration(
                      labelText: 'اسم العنصر',
                      border: OutlineInputBorder(),
                    ),
                  ),
                  const SizedBox(height: 10),
                  TextField(
                    controller: descriptionController,
                    maxLength: 500,
                    minLines: 2,
                    maxLines: 4,
                    decoration: const InputDecoration(
                      labelText: 'الوصف',
                      border: OutlineInputBorder(),
                    ),
                  ),
                  const SizedBox(height: 10),
                  DropdownButtonFormField<String>(
                    initialValue: category,
                    decoration: const InputDecoration(
                      labelText: 'التصنيف',
                      border: OutlineInputBorder(),
                    ),
                    items: const [
                      DropdownMenuItem(value: 'feature', child: Text('ميزة عامة')),
                      DropdownMenuItem(value: 'avatar', child: Text('صورة رمزية')),
                      DropdownMenuItem(value: 'frame', child: Text('إطار صورة')),
                      DropdownMenuItem(value: 'username_style', child: Text('نمط الاسم')),
                      DropdownMenuItem(value: 'theme', child: Text('سمة وخلفية')),
                      DropdownMenuItem(value: 'profile_layout', child: Text('تخطيط الملف')),
                      DropdownMenuItem(value: 'analytics', child: Text('تحليلات الملف')),
                      DropdownMenuItem(value: 'boost', child: Text('تعزيز الظهور')),
                      DropdownMenuItem(value: 'greeting', child: Text('ترحيب الزوار')),
                      DropdownMenuItem(value: 'badge', child: Text('وسام')),
                      DropdownMenuItem(value: 'title', child: Text('لقب')),
                      DropdownMenuItem(value: 'vip', child: Text('عضوية VIP')),
                      DropdownMenuItem(value: 'discovery', child: Text('اكتشاف')),
                      DropdownMenuItem(value: 'privacy', child: Text('خصوصية')),
                    ],
                    onChanged: (value) {
                      if (value != null) {
                        setDialogState(() {
                          category = value;
                          if (!canEnableStorePurchase()) purchaseEnabled = false;
                        });
                      }
                    },
                  ),
                  const SizedBox(height: 10),
                  TextField(
                    controller: priceController,
                    keyboardType: TextInputType.number,
                    decoration: const InputDecoration(
                      labelText: 'السعر بالكويـنز',
                      border: OutlineInputBorder(),
                    ),
                  ),
                  const SizedBox(height: 10),
                  TextField(
                    controller: durationController,
                    keyboardType: TextInputType.number,
                    decoration: const InputDecoration(
                      labelText: 'المدة بالأيام (اتركها فارغة للاستحقاق الدائم)',
                      border: OutlineInputBorder(),
                    ),
                  ),
                  const SizedBox(height: 10),
                  TextField(
                    controller: sortController,
                    keyboardType: TextInputType.number,
                    decoration: const InputDecoration(
                      labelText: 'ترتيب العرض',
                      border: OutlineInputBorder(),
                    ),
                  ),
                  SwitchListTile(
                    contentPadding: EdgeInsets.zero,
                    title: const Text('نشر العنصر في كتالوج المتجر'),
                    value: active,
                    onChanged: (value) => setDialogState(() => active = value),
                  ),
                  SwitchListTile(
                    contentPadding: EdgeInsets.zero,
                    title: const Text('تفعيل الشراء بالكويـنز'),
                    subtitle: Text(
                      canEnableStorePurchase()
                          ? 'هذا العنصر مرتبط بمستهلك استحقاق خادمي معتمد؛ سيعيد الخادم التحقق قبل أي خصم.'
                          : 'يبقى الشراء مغلقاً ما لم يطابق معرف العنصر وتصنيفه قائمة الميزات المنفذة.',
                    ),
                    value: purchaseEnabled && canEnableStorePurchase(),
                    onChanged: canEnableStorePurchase()
                        ? (value) => setDialogState(() => purchaseEnabled = value)
                        : null,
                  ),
                  const Text(
                    'يمكن تفعيل الشراء فقط للعناصر التي لها مستهلك استحقاق منفذ. الخادم هو المرجع النهائي ويرفض أي معرف أو تصنيف غير معتمد. تعديل السعر يؤثر على المشتريات الجديدة فقط، وإلغاء النشر لا يسحب الاستحقاقات القائمة.',
                    style: TextStyle(fontSize: 12),
                  ),
                ],
              ),
            ),
          ),
          actions: [
            TextButton(
              onPressed: () => Navigator.pop(dialogContext),
              child: const Text('إلغاء'),
            ),
            FilledButton(
              onPressed: () {
                final itemId = itemIdController.text.trim();
                final name = nameController.text.trim();
                final price = int.tryParse(priceController.text.trim());
                final durationText = durationController.text.trim();
                final duration = durationText.isEmpty ? null : int.tryParse(durationText);
                final sortOrder = int.tryParse(sortController.text.trim());
                if (itemId.length >= 3 && name.length >= 2 &&
                    price != null && price > 0 &&
                    (durationText.isEmpty || (duration != null && duration > 0)) &&
                    sortOrder != null) {
                  Navigator.pop(dialogContext, {
                    'itemId': itemId,
                    'name': name,
                    'description': descriptionController.text.trim(),
                    'category': category,
                    'priceCoins': price,
                    'durationDays': duration,
                    'sortOrder': sortOrder,
                    'active': active,
                    'purchaseEnabled': purchaseEnabled,
                  });
                }
              },
              child: const Text('حفظ العنصر'),
            ),
          ],
        ),
      ),
    );
    itemIdController.dispose();
    nameController.dispose();
    descriptionController.dispose();
    priceController.dispose();
    durationController.dispose();
    sortController.dispose();
    if (values == null || !mounted) return;

    setState(() => _savingCatalogItem = true);
    try {
      await _service.setStoreCatalogItem(
        itemId: values['itemId'] as String,
        name: values['name'] as String,
        description: values['description'] as String,
        category: values['category'] as String,
        priceCoins: values['priceCoins'] as int,
        durationDays: values['durationDays'] as int?,
        sortOrder: values['sortOrder'] as int,
        active: values['active'] as bool,
        purchaseEnabled: values['purchaseEnabled'] as bool,
        expectedVersion: existing?['version'] as int? ?? 0,
      );
      await _loadCatalog();
      if (!mounted) return;
      ScaffoldMessenger.of(context).showSnackBar(
        const SnackBar(content: Text('تم حفظ عنصر المتجر وتسجيل التغيير في سجل التدقيق.')),
      );
    } on FirebaseFunctionsException catch (error) {
      if (mounted) ScaffoldMessenger.of(context).showSnackBar(
        SnackBar(content: Text(error.message ?? 'تعذر حفظ عنصر المتجر.')),
      );
    } catch (_) {
      if (mounted) ScaffoldMessenger.of(context).showSnackBar(
        const SnackBar(content: Text('تعذر حفظ عنصر المتجر؛ لم يتم تأكيد العملية.')),
      );
    } finally {
      if (mounted) setState(() => _savingCatalogItem = false);
    }
  }

  Future<void> _createRoom() async {
    if (_creatingRoom) return;
    final nameController = TextEditingController();
    final capacityController = TextEditingController(text: '50');
    var kind = 'public';
    final values = await showDialog<Map<String, dynamic>>(
      context: context,
      builder: (dialogContext) => StatefulBuilder(
        builder: (dialogContext, setDialogState) => AlertDialog(
          title: const Text('إنشاء غرفة X-Mood-Platform'),
          content: SizedBox(
            width: 420,
            child: Column(
              mainAxisSize: MainAxisSize.min,
              children: [
                TextField(
                  controller: nameController,
                  maxLength: 60,
                  decoration: const InputDecoration(
                    labelText: 'اسم الغرفة',
                    border: OutlineInputBorder(),
                  ),
                ),
                const SizedBox(height: 12),
                DropdownButtonFormField<String>(
                  initialValue: kind,
                  decoration: const InputDecoration(
                    labelText: 'نوع الغرفة',
                    border: OutlineInputBorder(),
                  ),
                  items: const [
                    DropdownMenuItem(value: 'public', child: Text('عامة')),
                    DropdownMenuItem(value: 'private', child: Text('خاصة بالدعوات')),
                  ],
                  onChanged: (value) {
                    if (value != null) setDialogState(() => kind = value);
                  },
                ),
                const SizedBox(height: 12),
                TextField(
                  controller: capacityController,
                  keyboardType: TextInputType.number,
                  decoration: const InputDecoration(
                    labelText: 'السعة القصوى (5–1000)',
                    border: OutlineInputBorder(),
                  ),
                ),
              ],
            ),
          ),
          actions: [
            TextButton(
              onPressed: () => Navigator.pop(dialogContext),
              child: const Text('إلغاء'),
            ),
            FilledButton(
              onPressed: () {
                final name = nameController.text.trim();
                final capacity = int.tryParse(capacityController.text.trim());
                if (name.length >= 3 && name.length <= 60 &&
                    capacity != null && capacity >= 5 && capacity <= 1000) {
                  Navigator.pop(dialogContext, {
                    'name': name,
                    'kind': kind,
                    'capacity': capacity,
                  });
                }
              },
              child: const Text('إنشاء'),
            ),
          ],
        ),
      ),
    );
    nameController.dispose();
    capacityController.dispose();
    if (values == null || !mounted) return;

    setState(() => _creatingRoom = true);
    try {
      final result = await _service.createRoom(
        name: values['name'] as String,
        kind: values['kind'] as String,
        capacity: values['capacity'] as int,
      );
      await _loadOverview();
      if (!mounted) return;
      ScaffoldMessenger.of(context).showSnackBar(
        SnackBar(content: Text('تم إنشاء الغرفة. المعرف: ${result['roomId']}')),
      );
    } on FirebaseFunctionsException catch (error) {
      if (mounted) ScaffoldMessenger.of(context).showSnackBar(
        SnackBar(content: Text(error.message ?? 'تعذر إنشاء الغرفة.')),
      );
    } catch (_) {
      if (mounted) ScaffoldMessenger.of(context).showSnackBar(
        const SnackBar(content: Text('تعذر إنشاء الغرفة؛ لم يتم تأكيد نجاح العملية.')),
      );
    } finally {
      if (mounted) setState(() => _creatingRoom = false);
    }
  }

  Future<void> _saveTransferSettings() async {
    if (_savingTransferSettings) return;
    final percent = double.tryParse(_commissionPercentController.text.trim());
    if (percent == null || !percent.isFinite || percent < 0 || percent >= 100) {
      ScaffoldMessenger.of(context).showSnackBar(
        const SnackBar(content: Text('أدخل عمولة صحيحة من 0% إلى أقل من 100%.')),
      );
      return;
    }
    final confirmed = await showDialog<bool>(
      context: context,
      builder: (dialogContext) => AlertDialog(
        title: const Text('تأكيد إعدادات تحويل الكوينز'),
        content: Text(
          'الحالة الجديدة: ${_transferEnabled ? 'التحويلات مفعّلة' : 'التحويلات متوقفة'}\n'
          'عمولة المنصة: ${percent.toStringAsFixed(2)}%.\n'
          'سيُطبق الإعداد على التحويلات الجديدة فقط، وسيُسجل التغيير في سجل التدقيق.',
        ),
        actions: [
          TextButton(
            onPressed: () => Navigator.pop(dialogContext, false),
            child: const Text('مراجعة لاحقاً'),
          ),
          FilledButton(
            onPressed: () => Navigator.pop(dialogContext, true),
            child: const Text('تأكيد وحفظ'),
          ),
        ],
      ),
    );
    if (confirmed != true || !mounted) return;
    setState(() => _savingTransferSettings = true);
    try {
      await _service.setTransferCommission(
        commissionBps: (percent * 100).round(),
        enabled: _transferEnabled,
        expectedVersion: _transferVersion,
      );
      await _loadOverview();
      if (!mounted) return;
      ScaffoldMessenger.of(context).showSnackBar(
        const SnackBar(content: Text('تم حفظ إعدادات تحويل الكوينز وتسجيلها في سجل التدقيق.')),
      );
    } on FirebaseFunctionsException catch (error) {
      if (mounted) ScaffoldMessenger.of(context).showSnackBar(
        SnackBar(content: Text(error.message ?? 'تعذر حفظ إعدادات التحويل.')),
      );
    } catch (_) {
      if (mounted) ScaffoldMessenger.of(context).showSnackBar(
        const SnackBar(content: Text('تعذر حفظ إعدادات التحويل؛ لم يتم تأكيد نجاح العملية.')),
      );
    } finally {
      if (mounted) setState(() => _savingTransferSettings = false);
    }
  }

  Future<void> _searchMember() async {
    final uid = _memberUidController.text.trim();
    if (uid.isEmpty) return;
    setState(() {
      _searching = true;
      _member = null;
      _walletReconciliation = null;
      _ownerConversations = [];
      _ownerConversationsNextPageToken = null;
      _ownerConversationsHasMore = false;
      _ownerConversationsLoaded = false;
    });
    try {
      final result = await _service.getMemberSummary(uid);
      if (mounted) setState(() {
        _member = result;
        _error = null;
      });
    } on FirebaseFunctionsException catch (error) {
      if (mounted) setState(() => _error = error.message ?? 'تعذر العثور على العضو.');
    } catch (_) {
      if (mounted) setState(() => _error = 'تعذر البحث عن العضو.');
    } finally {
      if (mounted) setState(() => _searching = false);
    }
  }

  Future<void> _reconcileSelectedWallet() async {
    final uid = _member?['uid'] as String?;
    if (uid == null || _reconcilingWallet) return;
    setState(() => _reconcilingWallet = true);
    try {
      final result = await _service.reconcileMemberWallet(uid);
      if (!mounted) return;
      setState(() => _walletReconciliation = result);
      final status = result['status'] as String? ?? 'incomplete';
      ScaffoldMessenger.of(context).showSnackBar(SnackBar(
        content: Text(status == 'consistent'
          ? 'مطابقة المحفظة سليمة.'
          : 'نتيجة المطابقة: $status. راجع تفاصيل السجل قبل أي إجراء.'),
      ));
    } on FirebaseFunctionsException catch (error) {
      if (mounted) setState(() => _error = error.message ?? 'تعذرت مطابقة المحفظة.');
    } catch (_) {
      if (mounted) setState(() => _error = 'تعذرت مطابقة المحفظة.');
    } finally {
      if (mounted) setState(() => _reconcilingWallet = false);
    }
  }

  Future<void> _loadOwnerConversations({bool loadMore = false}) async {
    final memberUid = _member?['uid'] as String?;
    if (memberUid == null || _loadingOwnerConversations) return;
    final pageToken = loadMore ? _ownerConversationsNextPageToken : null;
    if (loadMore && (pageToken == null || !_ownerConversationsHasMore)) return;
    setState(() => _loadingOwnerConversations = true);
    try {
      final result = await _service.getOwnerMemberDirectChats(
        memberUid,
        pageToken: pageToken,
      );
      final page = (result['conversations'] as List<dynamic>? ?? const [])
          .whereType<Map>()
          .map((item) => Map<String, dynamic>.from(item))
          .toList(growable: false);
      if (mounted) setState(() {
        if (loadMore) {
          _ownerConversations = [..._ownerConversations, ...page];
        } else {
          _ownerConversations = page;
        }
        _ownerConversationsNextPageToken = result['nextPageToken'] as String?;
        _ownerConversationsHasMore = result['hasMore'] == true;
        _ownerConversationsLoaded = true;
        _error = null;
      });
    } on FirebaseFunctionsException catch (error) {
      if (mounted) setState(() => _error = error.message ?? 'تعذر تحميل محادثات العضو.');
    } catch (_) {
      if (mounted) setState(() => _error = 'تعذر تحميل محادثات العضو.');
    } finally {
      if (mounted) setState(() => _loadingOwnerConversations = false);
    }
  }

  Future<void> _reviewOwnerConversation(
    String chatId, {
    String reviewMode = 'silent',
    String? announcementMessageId,
  }) async {
    if (_reviewingChatId != null) return;
    setState(() => _reviewingChatId = chatId);
    try {
      final result = await _service.getOwnerDirectChatMessages(
        chatId,
        reviewMode: reviewMode,
        announcementMessageId: announcementMessageId,
      );
      if (!mounted) return;
      await showDialog<void>(
        context: context,
        builder: (dialogContext) => AlertDialog(
          title: Text(reviewMode == 'announced' ? 'مراجعة معلنة — قراءة فقط' : 'مراجعة صامتة — قراءة فقط'),
          content: SizedBox(
            width: 560,
            height: 520,
            child: OwnerChatReviewMessages(
              chatId: chatId,
              initialPage: result,
              service: _service,
              reviewMode: reviewMode,
              announcementMessageId: announcementMessageId,
            ),
          ),
          actions: [
            TextButton(
              onPressed: () => Navigator.pop(dialogContext),
              child: const Text('إغلاق'),
            ),
            OutlinedButton.icon(
              onPressed: () {
                Navigator.pop(dialogContext);
                Navigator.of(context).push(MaterialPageRoute(
                  builder: (_) => OwnerChatParticipationScreen(chatId: chatId),
                ));
              },
              icon: const Icon(Icons.admin_panel_settings_outlined),
              label: const Text('مشاركة المالك'),
            ),
            OutlinedButton.icon(
              onPressed: () {
                Navigator.pop(dialogContext);
                _announceOwnerReview(chatId);
              },
              icon: const Icon(Icons.campaign_outlined),
              label: const Text('إعلان المراجعة'),
            ),
          ],
        ),
      );
    } on FirebaseFunctionsException catch (error) {
      if (mounted) ScaffoldMessenger.of(context).showSnackBar(
        SnackBar(content: Text(error.message ?? 'تعذرت مراجعة المحادثة.')),
      );
    } catch (_) {
      if (mounted) ScaffoldMessenger.of(context).showSnackBar(
        const SnackBar(content: Text('تعذرت مراجعة المحادثة؛ لم يتم تأكيد نجاح الطلب.')),
      );
    } finally {
      if (mounted) setState(() => _reviewingChatId = null);
    }
  }

  Future<void> _announceOwnerReview(String chatId) async {
    final noticeController = TextEditingController();
    final noticeText = await showDialog<String>(
      context: context,
      builder: (dialogContext) => AlertDialog(
        title: const Text('إعلان مراجعة إدارية'),
        content: TextField(
          controller: noticeController,
          autofocus: true,
          minLines: 3,
          maxLines: 5,
          maxLength: 500,
          decoration: const InputDecoration(
            labelText: 'نص الإشعار الذي سيظهر للطرفين',
            hintText: 'تُجري إدارة منصة X-Mood-Platform مراجعة إدارية لهذه المحادثة.',
            border: OutlineInputBorder(),
          ),
        ),
        actions: [
          TextButton(
            onPressed: () => Navigator.pop(dialogContext),
            child: const Text('إلغاء'),
          ),
          FilledButton(
            onPressed: () {
              final value = noticeController.text.trim();
              if (value.length >= 5) Navigator.pop(dialogContext, value);
            },
            child: const Text('إرسال الإشعار'),
          ),
        ],
      ),
    );
    noticeController.dispose();
    if (noticeText == null || !mounted) return;

    try {
      final requestId = 'owner-review-${DateTime.now().microsecondsSinceEpoch}';
      final result = await _service.announceOwnerDirectChatReview(
        chatId: chatId,
        noticeText: noticeText,
        requestId: requestId,
      );
      if (!mounted) return;
      ScaffoldMessenger.of(context).showSnackBar(
        const SnackBar(content: Text('تم نشر إشعار المراجعة للطرفين وتوثيق العملية.')),
      );
      final announcementMessageId = result['messageId'] as String?;
      if (announcementMessageId != null) {
        await _reviewOwnerConversation(
          chatId,
          reviewMode: 'announced',
          announcementMessageId: announcementMessageId,
        );
      }
    } on FirebaseFunctionsException catch (error) {
      if (mounted) ScaffoldMessenger.of(context).showSnackBar(
        SnackBar(content: Text(error.message ?? 'تعذر نشر إشعار المراجعة.')),
      );
    } catch (_) {
      if (mounted) ScaffoldMessenger.of(context).showSnackBar(
        const SnackBar(content: Text('تعذر تأكيد نشر إشعار المراجعة.')),
      );
    }
  }

  Future<void> _verifyOwnerAuditChain() async {
    if (_verifyingOwnerAuditChain) return;
    setState(() => _verifyingOwnerAuditChain = true);
    try {
      final result = await _service.verifyOwnerReviewAuditChain();
      if (!mounted) return;
      final valid = result['valid'] == true;
      final complete = result['complete'] == true;
      final sequence = result['verifiedThroughSequence'] ?? result['sequence'] ?? 0;
      final reason = result['reason'] ?? 'غير محدد';
      await showDialog<void>(
        context: context,
        builder: (dialogContext) => AlertDialog(
          title: Text(
            !complete
                ? 'التحقق غير مكتمل'
                : valid
                    ? 'سجل التدقيق سليم'
                    : 'تعذر اعتماد سلامة سجل التدقيق',
          ),
          content: Text(
            !complete
                ? 'تجاوز السجل الحد الآمن للتحقق في طلب واحد. لم يُصنّف السجل على أنه سليم. السبب: $reason'
                : valid
                    ? 'اجتاز تسلسل سجل مراجعات المالك فحص الترابط والبصمات حتى الحد $sequence.'
                    : 'اكتُشف اختلاف في سجل المراجعات. رمز النتيجة: $reason. يلزم التحقيق قبل اعتماد السجل.',
          ),
          actions: [
            TextButton(
              onPressed: () => Navigator.pop(dialogContext),
              child: const Text('إغلاق'),
            ),
          ],
        ),
      );
    } on FirebaseFunctionsException catch (error) {
      if (mounted) ScaffoldMessenger.of(context).showSnackBar(
        SnackBar(content: Text(error.message ?? 'تعذر التحقق من سجل التدقيق.')),
      );
    } catch (_) {
      if (mounted) ScaffoldMessenger.of(context).showSnackBar(
        const SnackBar(content: Text('تعذر التحقق من سجل التدقيق؛ لم يتم تأكيد النتيجة.')),
      );
    } finally {
      if (mounted) setState(() => _verifyingOwnerAuditChain = false);
    }
  }

  Future<void> _changeMemberStatus(String status) async {
    final member = _member;
    if (member == null || _updatingStatus) return;
    final reasonController = TextEditingController();
    final reason = await showDialog<String>(
      context: context,
      builder: (dialogContext) => AlertDialog(
        title: Text(status == 'active' ? 'إعادة تفعيل الحساب' : status == 'banned' ? 'حظر الحساب' : 'تعليق الحساب'),
        content: TextField(
          controller: reasonController,
          minLines: 2,
          maxLines: 4,
          maxLength: 500,
          decoration: const InputDecoration(
            labelText: 'سبب الإجراء (مطلوب)',
            border: OutlineInputBorder(),
          ),
        ),
        actions: [
          TextButton(
            onPressed: () => Navigator.pop(dialogContext),
            child: const Text('إلغاء'),
          ),
          FilledButton(
            onPressed: () {
              final value = reasonController.text.trim();
              if (value.length >= 5) Navigator.pop(dialogContext, value);
            },
            child: const Text('تأكيد'),
          ),
        ],
      ),
    );
    reasonController.dispose();
    if (reason == null || !mounted) return;

    setState(() => _updatingStatus = true);
    try {
      await _service.setMemberAccessStatus(
        memberUid: member['uid'] as String,
        status: status,
        reason: reason,
      );
      await _searchMember();
      if (!mounted) return;
      ScaffoldMessenger.of(context).showSnackBar(
        const SnackBar(content: Text('تم تنفيذ إجراء الحساب من الخادم وإبطال جلساته.')),
      );
    } on FirebaseFunctionsException catch (error) {
      if (mounted) ScaffoldMessenger.of(context).showSnackBar(
        SnackBar(content: Text(error.message ?? 'تعذر تنفيذ الإجراء.')),
      );
    } catch (_) {
      if (mounted) ScaffoldMessenger.of(context).showSnackBar(
        const SnackBar(content: Text('تعذر تنفيذ الإجراء. لم يتم تأكيد نجاحه.')),
      );
    } finally {
      if (mounted) setState(() => _updatingStatus = false);
    }
  }

  Future<void> _saveRegistrationPolicy() async {
    if (_savingRegistrationPolicy) return;
    setState(() => _savingRegistrationPolicy = true);
    try {
      await _service.setRegistrationPolicy(
        enabled: _registrationEnabled,
        minimumAge: _minimumAge,
      );
      await _loadOverview();
      if (!mounted) return;
      ScaffoldMessenger.of(context).showSnackBar(
        const SnackBar(content: Text('تم حفظ سياسة التسجيل وتوثيق التغيير في سجل التدقيق.')),
      );
    } on FirebaseFunctionsException catch (error) {
      if (mounted) ScaffoldMessenger.of(context).showSnackBar(
        SnackBar(content: Text(error.message ?? 'تعذر حفظ سياسة التسجيل.')),
      );
    } catch (_) {
      if (mounted) ScaffoldMessenger.of(context).showSnackBar(
        const SnackBar(content: Text('تعذر حفظ السياسة؛ لم يتم تأكيد نجاح العملية.')),
      );
    } finally {
      if (mounted) setState(() => _savingRegistrationPolicy = false);
    }
  }

  Widget _metric(String label, Object? value, IconData icon) => Card(
    child: ListTile(
      leading: Icon(icon, color: Theme.of(context).colorScheme.primary),
      title: Text('$value', style: Theme.of(context).textTheme.headlineSmall),
      subtitle: Text(label),
    ),
  );

  @override
  Widget build(BuildContext context) => Scaffold(
    appBar: AppBar(
      title: const Text('غرفة عمليات مالك X-Mood-Platform'),
      actions: [
        IconButton(
          tooltip: 'تسجيل خروج المالك',
          onPressed: _signOutOwner,
          icon: const Icon(Icons.logout),
        ),
        IconButton(
          tooltip: 'مراجعة البلاغات والاستئنافات',
          onPressed: () => Navigator.of(context).push(MaterialPageRoute(
            builder: (_) => const SafetyReviewScreen(),
          )),
          icon: const Icon(Icons.gavel_outlined),
        ),
        IconButton(
          tooltip: 'إرسال بث مباشر إلى غرفة',
          onPressed: () => Navigator.of(context).push(MaterialPageRoute(
            builder: (_) => const OwnerRoomLiveStreamScreen(),
          )),
          icon: const Icon(Icons.live_tv_outlined),
        ),
        IconButton(
          tooltip: 'إدارة السعة وحصص الوسائط',
          onPressed: () => Navigator.of(context).push(MaterialPageRoute(
            builder: (_) => const CapacityMediaManagementScreen(),
          )),
          icon: const Icon(Icons.storage_outlined),
        ),
        IconButton(
          tooltip: 'تحديث المؤشرات',
          onPressed: _loadingOverview ? null : _loadOverview,
          icon: const Icon(Icons.refresh),
        ),
      ],
    ),
    body: ListView(
      padding: const EdgeInsets.all(16),
      children: [
        Card(
          child: Padding(
            padding: const EdgeInsets.all(16),
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                Text('مركز القيادة والتحكم', style: Theme.of(context).textTheme.titleLarge),
                const SizedBox(height: 8),
                const Text(
                  'هذه العمليات لا تُنفذ إلا إذا تحقّق الخادم من صلاحية platformOwner. '
                  'لا تمنح الواجهة نفسها أي صلاحية، وكل إجراء حساس يسجل في سجل التدقيق.',
                ),
                if (_error != null) ...[
                  const SizedBox(height: 12),
                  Text(_error!, style: TextStyle(color: Theme.of(context).colorScheme.error)),
                ],
              ],
            ),
          ),
        ),
        const SizedBox(height: 12),
        Text('مؤشرات المنصة', style: Theme.of(context).textTheme.titleMedium),
        if (_loadingOverview && _overview == null)
          const Center(child: Padding(
            padding: EdgeInsets.all(20),
            child: CircularProgressIndicator(),
          ))
        else if (_overview != null) ...[
          _metric('الأعضاء المسجلون', _overview!['memberCount'], Icons.people_outline),
          _metric('الغرف', _overview!['roomCount'], Icons.forum_outlined),
          _metric('عمليات تحويل الكوينز', _overview!['transferCount'], Icons.account_balance_wallet_outlined),
        ],
        const SizedBox(height: 16),
        Card(
          child: Padding(
            padding: const EdgeInsets.all(16),
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                Text('إدارة الغرف والمجتمعات', style: Theme.of(context).textTheme.titleMedium),
                const SizedBox(height: 8),
                const Text('إنشاء الغرف العامة والخاصة يتم من الخادم بعد التحقق من جلسة المالك وMFA، مع فصل الجمهور العمري وتسجيل المالك وسعة الغرفة.'),
                const SizedBox(height: 12),
                SizedBox(
                  width: double.infinity,
                  child: OutlinedButton.icon(
                    onPressed: () => Navigator.of(context).push(MaterialPageRoute(
                      builder: (_) => const RoomRentalPricingScreen(),
                    )),
                    icon: const Icon(Icons.price_change_outlined),
                    label: const Text('إدارة أسعار باقات استئجار الغرف'),
                  ),
                ),
                const SizedBox(height: 8),
                SizedBox(
                  width: double.infinity,
                  child: OutlinedButton.icon(
                    onPressed: () => Navigator.of(context).push(MaterialPageRoute(
                      builder: (_) => const EconomyPricingScreen(),
                    )),
                    icon: const Icon(Icons.account_balance_outlined),
                    label: const Text('إدارة أسعار الكوينز والإعلانات'),
                  ),
                ),
                const SizedBox(height: 8),
                SizedBox(
                  width: double.infinity,
                  child: OutlinedButton.icon(
                    onPressed: () => Navigator.of(context).push(MaterialPageRoute<void>(
                      builder: (_) => const CallUsagePolicyScreen(),
                    )),
                    icon: const Icon(Icons.call_outlined),
                    label: const Text('سياسات استخدام المكالمات الجماعية'),
                  ),
                ),
                const SizedBox(height: 8),
                SizedBox(
                  width: double.infinity,
                  child: OutlinedButton.icon(
                    onPressed: () => Navigator.of(context).push(MaterialPageRoute(
                      builder: (_) => const OwnerAdvertisingRewardsScreen(),
                    )),
                    icon: const Icon(Icons.campaign_outlined),
                    label: const Text('إدارة الإعلانات ومكافآت الحضور'),
                  ),
                ),
                const SizedBox(height: 8),
                SizedBox(
                  width: double.infinity,
                  child: OutlinedButton.icon(
                    onPressed: () => Navigator.of(context).push(MaterialPageRoute(
                      builder: (_) => const OwnerFeaturedAdsDashboardScreen(),
                    )),
                    icon: const Icon(Icons.payments_outlined),
                    label: const Text('إدارة الحملات المميزة والمدفوعات والتسويات'),
                  ),
                ),
                const SizedBox(height: 8),
                if (kIsWeb) SizedBox(
                  width: double.infinity,
                  child: OutlinedButton.icon(
                    onPressed: () => Navigator.of(context).push(MaterialPageRoute(
                      builder: (_) => const OwnerContractCenterScreen(),
                    )),
                    icon: const Icon(Icons.description_outlined),
                    label: const Text('مركز العقود والاتفاقيات والتوقيعات'),
                  ),
                ),
                const SizedBox(height: 8),
                if (kIsWeb) SizedBox(
                  width: double.infinity,
                  child: OutlinedButton.icon(
                    onPressed: () => Navigator.of(context).push(MaterialPageRoute(
                      builder: (_) => const OwnerAdvertisingIntakeScreen(),
                    )),
                    icon: const Icon(Icons.campaign_outlined),
                    label: const Text('طلبات الإعلانات والمندوبين'),
                  ),
                ),
                const SizedBox(height: 8),
                if (kIsWeb) SizedBox(
                  width: double.infinity,
                  child: OutlinedButton.icon(
                    onPressed: () => Navigator.of(context).push(MaterialPageRoute(
                      builder: (_) => const OwnerProductionApplicationsScreen(),
                    )),
                    icon: const Icon(Icons.movie_creation_outlined),
                    label: const Text('طلبات عضوية صُنّاع X-Mood-Platform'),
                  ),
                ),
                const SizedBox(height: 8),
                SizedBox(
                  width: double.infinity,
                  child: OutlinedButton.icon(
                    onPressed: () => Navigator.of(context).push(MaterialPageRoute(
                      builder: (_) => const OwnerCoinPurchaseScreen(),
                    )),
                    icon: const Icon(Icons.payments_outlined),
                    label: const Text('طلبات شراء الكوينز والتحقق اليدوي'),
                  ),
                ),
                const SizedBox(height: 8),
                SizedBox(
                  width: double.infinity,
                  child: OutlinedButton.icon(
                    onPressed: () => Navigator.of(context).push(MaterialPageRoute(
                      builder: (_) => const OwnerEntitlementGrantsScreen(),
                    )),
                    icon: const Icon(Icons.card_giftcard_outlined),
                    label: const Text('منح استحقاقات مجانية فردية أو جماعية'),
                  ),
                ),
                const SizedBox(height: 8),
                SizedBox(
                  width: double.infinity,
                  child: OutlinedButton.icon(
                    onPressed: () => Navigator.of(context).push(MaterialPageRoute(
                      builder: (_) => const OwnerStickerPacksScreen(),
                    )),
                    icon: const Icon(Icons.emoji_emotions_outlined),
                    label: const Text('إدارة حزم الملصقات الثابتة والمتحركة'),
                  ),
                ),
                const SizedBox(height: 8),
                SizedBox(
                  width: double.infinity,
                  child: OutlinedButton.icon(
                    onPressed: () => Navigator.of(context).push(
                      MaterialPageRoute<void>(builder: (_) => const OwnerBiometricReviewScreen()),
                    ),
                    icon: const Icon(Icons.verified_user_outlined),
                    label: const Text('مراجعة التحقق البيومتري للمالك'),
                  ),
                ),
                const SizedBox(height: 8),
                SizedBox(
                  width: double.infinity,
                  child: FilledButton.icon(
                    onPressed: _creatingRoom ? null : _createRoom,
                    icon: _creatingRoom
                        ? const SizedBox(width: 18, height: 18, child: CircularProgressIndicator(strokeWidth: 2))
                        : const Icon(Icons.add_home_work_outlined),
                    label: const Text('إنشاء غرفة جديدة'),
                  ),
                ),
              ],
            ),
          ),
        ),
        const SizedBox(height: 16),
        Card(
          child: Padding(
            padding: const EdgeInsets.all(16),
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                Row(
                  children: [
                    Icon(Icons.cloud_sync_outlined, color: Theme.of(context).colorScheme.primary),
                    const SizedBox(width: 10),
                    Expanded(
                      child: Text(
                        'مركز إدارة السحابة ودورة حياة البيانات',
                        style: Theme.of(context).textTheme.titleMedium,
                      ),
                    ),
                    const Chip(label: Text('قيد البناء')),
                  ],
                ),
                const SizedBox(height: 8),
                const Text(
                  'المركز السيادي المعتمد لصيانة X-Mood-Platform وتنظيف البيانات والوسائط السحابية ضمن نطاقات محددة. '
                  'لن تُفعّل عمليات الحذف الجماعي قبل اكتمال المعاينة الخادمية، وتأكيد MFA، '
                  'والنسخ الاحتياطي القابل للاستعادة، وسجل التدقيق واختبارات الحماية.',
                ),
                const SizedBox(height: 12),
                const ListTile(
                  dense: true,
                  contentPadding: EdgeInsets.zero,
                  leading: Icon(Icons.forum_outlined),
                  title: Text('تنظيف الدردشات والرسائل'),
                  subtitle: Text('حسب المحادثة أو الغرفة أو النطاق الزمني، دون المساس بالحسابات أو السجلات المالية والأمنية.'),
                ),
                const ListTile(
                  dense: true,
                  contentPadding: EdgeInsets.zero,
                  leading: Icon(Icons.perm_media_outlined),
                  title: Text('تنظيف الوسائط السحابية'),
                  subtitle: Text('الصور والفيديوهات والصوتيات والملفات المؤقتة والنسخ المشتقة والملفات اليتيمة.'),
                ),
                const ListTile(
                  dense: true,
                  contentPadding: EdgeInsets.zero,
                  leading: Icon(Icons.campaign_outlined),
                  title: Text('أرشفة الإعلانات القديمة'),
                  subtitle: Text('حماية الحملات النشطة وسجلات الفوترة والاحتفاظ القانوني.'),
                ),
                const ListTile(
                  dense: true,
                  contentPadding: EdgeInsets.zero,
                  leading: Icon(Icons.health_and_safety_outlined),
                  title: Text('صيانة المنصة وإعادة التهيئة'),
                  subtitle: Text('فحص الصحة، ومزامنة التخزين، وإعادة بناء الفهارس والذاكرة المشتقة، ومعالجة المهام المتعثرة.'),
                ),
                const Text(
                  'الحالة الحالية: مواصفة معتمدة ومسجلة في دستور X-Mood-Platform؛ لا توجد بعد أزرار حذف أو تنظيف فعّالة في هذه الشاشة.',
                  style: TextStyle(fontWeight: FontWeight.w600),
                ),
              ],
            ),
          ),
        ),
        const SizedBox(height: 16),
        Card(
          child: Padding(
            padding: const EdgeInsets.all(16),
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                Row(
                  children: [
                    Expanded(
                      child: Text('إدارة كتالوج المتجر', style: Theme.of(context).textTheme.titleMedium),
                    ),
                    IconButton(
                      tooltip: 'تحديث الكتالوج',
                      onPressed: _loadingCatalog ? null : _loadCatalog,
                      icon: const Icon(Icons.refresh),
                    ),
                  ],
                ),
                const Text('إضافة العناصر ونشرها أو إلغاء نشرها. لا يُمنح أي استحقاق إلا عبر معاملة شراء خادمية ذرية.'),
                const SizedBox(height: 10),
                SizedBox(
                  width: double.infinity,
                  child: FilledButton.icon(
                    onPressed: _savingCatalogItem ? null : () => _editStoreItem(),
                    icon: const Icon(Icons.add_shopping_cart),
                    label: const Text('إضافة عنصر جديد'),
                  ),
                ),
                if (_loadingCatalog) const LinearProgressIndicator(),
                if (!_loadingCatalog && _catalogItems.isEmpty)
                  const Padding(
                    padding: EdgeInsets.symmetric(vertical: 12),
                    child: Text('لا توجد عناصر مسجلة في الكتالوج بعد.'),
                  ),
                ..._catalogItems.map((item) => ListTile(
                  contentPadding: EdgeInsets.zero,
                  title: Text(item['name'] as String? ?? item['itemId'] as String? ?? 'عنصر'),
                  subtitle: Text(
                    '${item['priceCoins'] ?? 0} كوين • '
                    '${item['active'] == true ? 'منشور' : 'غير منشور'} • '
                    '${item['purchaseEnabled'] == true && item['fulfillmentReady'] == true ? 'الشراء مفعّل' : 'الشراء معطّل'}',
                  ),
                  trailing: IconButton(
                    tooltip: 'تعديل',
                    onPressed: _savingCatalogItem ? null : () => _editStoreItem(item),
                    icon: const Icon(Icons.edit_outlined),
                  ),
                )),
              ],
            ),
          ),
        ),
        const Divider(height: 32),
        Text('سياسة التسجيل والأهلية', style: Theme.of(context).textTheme.titleMedium),
        const SizedBox(height: 8),
        Card(
          child: Padding(
            padding: const EdgeInsets.all(12),
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                SwitchListTile(
                  contentPadding: EdgeInsets.zero,
                  title: const Text('فتح تسجيل الأعضاء الجدد'),
                  subtitle: const Text('يبقى التسجيل مغلقاً ما لم يفعّله المالك صراحةً.'),
                  value: _registrationEnabled,
                  onChanged: _savingRegistrationPolicy ? null : (value) {
                    setState(() => _registrationEnabled = value);
                  },
                ),
                const SizedBox(height: 8),
                Text('الحد الأدنى لعمر التسجيل: $_minimumAge سنة'),
                Slider(
                  value: _minimumAge.toDouble(),
                  min: 16,
                  max: 120,
                  divisions: 104,
                  label: '$_minimumAge',
                  onChanged: _savingRegistrationPolicy ? null : (value) {
                    setState(() => _minimumAge = value.round());
                  },
                ),
                const SizedBox(height: 12),
                SizedBox(
                  width: double.infinity,
                  child: FilledButton.icon(
                    onPressed: _savingRegistrationPolicy ? null : _saveRegistrationPolicy,
                    icon: _savingRegistrationPolicy
                        ? const SizedBox(width: 18, height: 18, child: CircularProgressIndicator(strokeWidth: 2))
                        : const Icon(Icons.save_outlined),
                    label: const Text('حفظ سياسة التسجيل'),
                  ),
                ),
                const Text(
                  'لا يسمح النظام بحد أدنى أقل من 16 عاماً. ويظل التحقق العمري الأقوى وضوابط حماية القاصرين شرطاً قبل الإطلاق.',
                ),
              ],
            ),
          ),
        ),
        const Divider(height: 32),
        Text('مراجعة ملفات الأعضاء والضيوف', style: Theme.of(context).textTheme.titleMedium),
        const SizedBox(height: 8),
        Card(
          child: Padding(
            padding: const EdgeInsets.all(12),
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                const Text(
                  'قائمة خادمية للبيانات الوصفية. يبقى الملف الأصلي في الحجر؛ ولا تتاح المعاينة إلا لنسخة WebP أعاد الماسح الآمن ترميزها والتحقق منها. لا تُعرض روابط التخزين.',
                ),
                const SizedBox(height: 10),
                DropdownButtonFormField<String>(
                  initialValue: _mediaStatusFilter,
                  decoration: const InputDecoration(labelText: 'حالة الملف', border: OutlineInputBorder()),
                  items: const [
                    DropdownMenuItem(value: 'pending_security_scan', child: Text('بانتظار الفحص الأمني')),
                    DropdownMenuItem(value: 'scanner_clean_pending_processing', child: Text('فحص نظيف؛ بانتظار المعالجة')),
                    DropdownMenuItem(value: 'upload_authorized', child: Text('رُخّص الرفع')),
                    DropdownMenuItem(value: 'rejected', child: Text('مرفوض')),
                    DropdownMenuItem(value: 'security_approved', child: Text('اجتاز الفحص الأمني')),
                  ],
                  onChanged: _loadingOwnerMedia ? null : (value) {
                    if (value == null) return;
                    setState(() {
                      _mediaStatusFilter = value;
                      _ownerMediaAssets = [];
                      _mediaNextPageToken = null;
                      _mediaHasMore = false;
                    });
                    _loadOwnerMedia();
                  },
                ),
                const SizedBox(height: 8),
                DropdownButtonFormField<String>(
                  initialValue: _mediaUploaderFilter,
                  decoration: const InputDecoration(labelText: 'صاحب الملف', border: OutlineInputBorder()),
                  items: const [
                    DropdownMenuItem(value: 'all', child: Text('الجميع')),
                    DropdownMenuItem(value: 'member', child: Text('الأعضاء')),
                    DropdownMenuItem(value: 'guest', child: Text('الضيوف')),
                  ],
                  onChanged: _loadingOwnerMedia ? null : (value) {
                    if (value == null) return;
                    setState(() {
                      _mediaUploaderFilter = value;
                      _ownerMediaAssets = [];
                      _mediaNextPageToken = null;
                      _mediaHasMore = false;
                    });
                    _loadOwnerMedia();
                  },
                ),
                const SizedBox(height: 10),
                SizedBox(
                  width: double.infinity,
                  child: OutlinedButton.icon(
                    onPressed: _loadingOwnerMedia ? null : () => _loadOwnerMedia(),
                    icon: _loadingOwnerMedia
                        ? const SizedBox(width: 18, height: 18, child: CircularProgressIndicator(strokeWidth: 2))
                        : const Icon(Icons.folder_open_outlined),
                    label: const Text('تحميل ملفات الأعضاء والضيوف'),
                  ),
                ),
                SizedBox(
                  width: double.infinity,
                  child: TextButton.icon(
                    onPressed: _showActiveMediaLegalHolds,
                    icon: const Icon(Icons.policy_outlined),
                    label: const Text('عرض الحجوزات القانونية النشطة'),
                  ),
                ),
                if (_loadingOwnerMedia) const LinearProgressIndicator(),
                if (_ownerMediaAssets.isEmpty && !_loadingOwnerMedia)
                  const Padding(
                    padding: EdgeInsets.symmetric(vertical: 12),
                    child: Text('لم تُحمّل القائمة بعد، أو لا توجد ملفات مطابقة للفلاتر.'),
                  ),
                ..._ownerMediaAssets.map((asset) {
                  final size = asset['sizeBytes'];
                  final createdAt = asset['createdAt'];
                  final date = createdAt is num
                      ? DateTime.fromMillisecondsSinceEpoch(createdAt.toInt()).toLocal().toString()
                      : 'وقت غير متاح';
                  return Card(
                    margin: const EdgeInsets.only(top: 8),
                    child: ListTile(
                      leading: Icon(
                        asset['uploaderType'] == 'guest' ? Icons.person_outline : Icons.account_circle_outlined,
                      ),
                      title: Text(asset['originalName'] as String? ?? 'ملف بلا اسم'),
                      subtitle: Column(
                        crossAxisAlignment: CrossAxisAlignment.start,
                        children: [
                          Text(
                            '${_mediaUploaderLabel(asset['uploaderType'])} • ${_mediaStatusLabel(asset['status'])}\n'
                            'النوع: ${asset['detectedContentType'] ?? asset['declaredContentType'] ?? 'غير معروف'} • '
                            'الحجم: ${size is num ? (size / 1024).toStringAsFixed(1) + ' KB' : 'غير معروف'} • $date',
                          ),
                          Text('الغرض: ${_mediaPurposeLabel(asset['mediaPurpose'])}'),
                          Text(_mediaRetentionLabel(asset)),
                          Text(_mediaScannerLabel(asset)),
                        ],
                      ),
                      isThreeLine: true,
                      trailing: Row(
                        mainAxisSize: MainAxisSize.min,
                        children: [
                          if (asset['canPreview'] == true)
                            IconButton(
                              tooltip: 'معاينة آمنة',
                              onPressed: _previewingMediaId == null
                                  ? () => _previewOwnerMedia(asset)
                                  : null,
                              icon: _previewingMediaId == asset['mediaId']
                                  ? const SizedBox(
                                      width: 20,
                                      height: 20,
                                      child: CircularProgressIndicator(strokeWidth: 2),
                                    )
                                  : const Icon(Icons.visibility_outlined),
                            ),
                          if (['chat', 'room'].contains(asset['mediaPurpose']) &&
                              asset['retentionPolicyStatus'] != 'legal_hold')
                            IconButton(
                              tooltip: 'حجز قانوني لهذا الملف',
                              onPressed: () => _placeMediaLegalHold(asset),
                              icon: const Icon(Icons.gavel_outlined),
                            ),
                        ],
                      ),
                    ),
                  );
                }),
                if (_mediaHasMore)
                  SizedBox(
                    width: double.infinity,
                    child: TextButton.icon(
                      onPressed: _loadingOwnerMedia ? null : () => _loadOwnerMedia(loadMore: true),
                      icon: const Icon(Icons.expand_more),
                      label: const Text('تحميل ملفات إضافية'),
                    ),
                  ),
              ],
            ),
          ),
        ),
        const Divider(height: 32),
        Text('التحكم المالي وتحويل الكوينز', style: Theme.of(context).textTheme.titleMedium),
        const SizedBox(height: 8),
        Card(
          child: Padding(
            padding: const EdgeInsets.all(12),
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                SwitchListTile(
                  contentPadding: EdgeInsets.zero,
                  title: const Text('السماح بتحويل الكوينز'),
                  subtitle: const Text('إيقاف التحويلات الجديدة من الخادم فور حفظ الإعداد.'),
                  value: _transferEnabled,
                  onChanged: _savingTransferSettings ? null : (value) {
                    setState(() => _transferEnabled = value);
                  },
                ),
                TextField(
                  controller: _commissionPercentController,
                  enabled: !_savingTransferSettings,
                  keyboardType: const TextInputType.numberWithOptions(decimal: true),
                  decoration: const InputDecoration(
                    labelText: 'عمولة المنصة (%)',
                    helperText: 'تُحفظ بوحدات basis points وبحساب صحيح دقيق.',
                    border: OutlineInputBorder(),
                  ),
                ),
                const SizedBox(height: 12),
                SizedBox(
                  width: double.infinity,
                  child: FilledButton.icon(
                    onPressed: _savingTransferSettings ? null : _saveTransferSettings,
                    icon: _savingTransferSettings
                        ? const SizedBox(width: 18, height: 18, child: CircularProgressIndicator(strokeWidth: 2))
                        : const Icon(Icons.save_outlined),
                    label: const Text('حفظ إعدادات التحويل'),
                  ),
                ),
                const Text(
                  'هذا التحكم يخص تحويلات الأعضاء فقط. شحن الكوينز والمشتريات والاسترداد لا تُعرض كعمليات فعّالة قبل بناء وربط بواباتها الموثوقة.',
                  style: TextStyle(fontSize: 12),
                ),
              ],
            ),
          ),
        ),
        const Divider(height: 32),
        Text('إدارة وصول الأعضاء', style: Theme.of(context).textTheme.titleMedium),
        const SizedBox(height: 8),
        TextField(
          controller: _memberUidController,
          decoration: InputDecoration(
            labelText: 'معرّف العضو UID',
            border: const OutlineInputBorder(),
            suffixIcon: IconButton(
              onPressed: _searching ? null : _searchMember,
              icon: const Icon(Icons.search),
            ),
          ),
          onSubmitted: (_) => _searchMember(),
        ),
        if (_searching) const LinearProgressIndicator(),
        if (_member != null) ...[
          const SizedBox(height: 12),
          Card(
            child: Padding(
              padding: const EdgeInsets.all(16),
              child: Column(
                crossAxisAlignment: CrossAxisAlignment.start,
                children: [
                  Text(_member!['displayName'] as String? ?? 'عضو X-Mood-Platform',
                    style: Theme.of(context).textTheme.titleLarge),
                  Text('@${_member!['username'] ?? ''}'),
                  SelectableText('UID: ${_member!['uid']}'),
                  const SizedBox(height: 8),
                  Text('حالة الحساب: ${_member!['accountStatus'] ?? 'active'}'),
                  Text('البريد موثق: ${_member!['emailVerified'] == true ? 'نعم' : 'لا'}'),
                  Text('دخول Firebase معطل: ${_member!['authDisabled'] == true ? 'نعم' : 'لا'}'),
                  if (_walletReconciliation != null) ...[
                    const SizedBox(height: 10),
                    Card(
                      child: Padding(
                        padding: const EdgeInsets.all(12),
                        child: Column(crossAxisAlignment: CrossAxisAlignment.start, children: [
                          Text('نتيجة مطابقة المحفظة: ${_walletReconciliation!['status']}',
                            style: Theme.of(context).textTheme.titleSmall),
                          Text('الرصيد الحالي: ${_walletReconciliation!['currentBalance']}'),
                          Text('الرصيد المحسوب من آخر لقطة: ${_walletReconciliation!['computedBalance'] ?? 'غير متاح'}'),
                          Text('قيود الدفتر المفحوصة: ${_walletReconciliation!['ledgerEntryCount']}'),
                          Text('قيود تاريخية بلا لقطات رصيد: ${_walletReconciliation!['entriesMissingSnapshots']}'),
                          Text('الحالات الشاذة: ${(_walletReconciliation!['anomalies'] as List<dynamic>? ?? const []).length}'),
                          if (_walletReconciliation!['truncated'] == true)
                            const Text('السجل يتجاوز حد الفحص الحالي؛ النتيجة غير مكتملة.'),
                        ]),
                      ),
                    ),
                  ],
                  const SizedBox(height: 12),
                  Wrap(
                    spacing: 8,
                    runSpacing: 8,
                    children: [
                      OutlinedButton.icon(
                        onPressed: _reconcilingWallet ? null : _reconcileSelectedWallet,
                        icon: _reconcilingWallet
                            ? const SizedBox(width: 16, height: 16, child: CircularProgressIndicator(strokeWidth: 2))
                            : const Icon(Icons.account_balance_outlined),
                        label: const Text('مطابقة دفتر المحفظة'),
                      ),
                      OutlinedButton(
                        onPressed: _updatingStatus ? null : () => _changeMemberStatus('active'),
                        child: const Text('إعادة التفعيل'),
                      ),
                      OutlinedButton(
                        onPressed: _updatingStatus ? null : () => _changeMemberStatus('suspended'),
                        child: const Text('تعليق'),
                      ),
                      FilledButton.tonal(
                        onPressed: _updatingStatus ? null : () => _changeMemberStatus('banned'),
                        child: const Text('حظر'),
                      ),
                    ],
                  ),
                  if (_updatingStatus) const Padding(
                    padding: EdgeInsets.only(top: 12),
                    child: LinearProgressIndicator(),
                  ),
                ],
              ),
            ),
          ),
        ],
        if (_member != null) ...[
          const SizedBox(height: 12),
          Card(
            child: Padding(
              padding: const EdgeInsets.all(16),
              child: Column(
                crossAxisAlignment: CrossAxisAlignment.start,
                children: [
                  Text('مراجعة محادثات العضو', style: Theme.of(context).textTheme.titleMedium),
                  const SizedBox(height: 6),
                  const Text(
                    'مراجعة صامتة للقراءة فقط. لا تغيّر إيصالات القراءة أو الحضور أو حالة الكتابة، '
                    'ولا ترسل إشعاراً فورياً. كل طلب ناجح يسجل في سجل التدقيق.',
                  ),
                  const SizedBox(height: 10),
                  SizedBox(
                    width: double.infinity,
                    child: OutlinedButton.icon(
                      onPressed: _loadingOwnerConversations ? null : _loadOwnerConversations,
                      icon: _loadingOwnerConversations
                          ? const SizedBox(width: 18, height: 18, child: CircularProgressIndicator(strokeWidth: 2))
                          : const Icon(Icons.visibility_outlined),
                      label: const Text('عرض محادثات هذا العضو'),
                    ),
                  ),
                  if (_loadingOwnerConversations) const LinearProgressIndicator(),
                  if (!_loadingOwnerConversations && !_ownerConversationsLoaded)
                    const Text('اضغط على الزر لعرض المحادثات المرتبطة بهذا العضو.'),
                  if (_ownerConversationsLoaded && _ownerConversations.isEmpty)
                    const Text('لا توجد محادثات ثنائية مسجلة لهذا العضو.'),
                  ..._ownerConversations.map((conversation) {
                    final participants = (conversation['participantUids'] as List<dynamic>? ?? const [])
                        .whereType<String>()
                        .join(' • ');
                    final chatId = conversation['chatId'] as String? ?? '';
                    return ListTile(
                      contentPadding: EdgeInsets.zero,
                      title: Text('محادثة ثنائية'),
                      subtitle: SelectableText(participants),
                      trailing: IconButton(
                        tooltip: 'مراجعة صامتة للقراءة فقط',
                        onPressed: chatId.isEmpty || _reviewingChatId != null
                            ? null
                            : () => _reviewOwnerConversation(chatId),
                        icon: _reviewingChatId == chatId
                            ? const SizedBox(width: 18, height: 18, child: CircularProgressIndicator(strokeWidth: 2))
                            : const Icon(Icons.visibility_outlined),
                      ),
                    );
                  }),
                  if (_ownerConversationsHasMore)
                    SizedBox(
                      width: double.infinity,
                      child: TextButton.icon(
                        onPressed: _loadingOwnerConversations
                            ? null
                            : () => _loadOwnerConversations(loadMore: true),
                        icon: const Icon(Icons.expand_more),
                        label: const Text('تحميل محادثات أقدم'),
                      ),
                    ),
                ],
              ),
            ),
          ),
        ],
        const Divider(height: 32),
        Text('ضوابط المالك', style: Theme.of(context).textTheme.titleMedium),
        const SizedBox(height: 8),
        SizedBox(
          width: double.infinity,
          child: OutlinedButton.icon(
            onPressed: _verifyingOwnerAuditChain ? null : _verifyOwnerAuditChain,
            icon: _verifyingOwnerAuditChain
                ? const SizedBox(width: 18, height: 18, child: CircularProgressIndicator(strokeWidth: 2))
                : const Icon(Icons.fact_check_outlined),
            label: const Text('التحقق من سلامة سجل مراجعات المالك'),
          ),
        ),
        const ListTile(
          leading: Icon(Icons.verified_user_outlined),
          title: Text('الصلاحية خادمية وليست واجهة'),
          subtitle: Text('يُشترط تحقق MFA وهوية مالك المنصة وcustom claim في كل عملية إدارية.'),
        ),
        const ListTile(
          leading: Icon(Icons.password_outlined),
          title: Text('استعادة الحسابات دون كشف كلمات المرور'),
          subtitle: Text('لا يمكن قراءة كلمة المرور القديمة؛ تستخدم إجراءات إعادة تعيين آمنة.'),
        ),
        const ListTile(
          leading: Icon(Icons.policy_outlined),
          title: Text('صلاحيات المشرفين محدودة بالغرف'),
          subtitle: Text('لا يستطيع مشرف الغرفة منح نفسه صلاحيات مالك المنصة أو إدارة أقسامها.'),
        ),
      ],
    ),
  );
}


class OwnerChatReviewMessages extends StatefulWidget {
  const OwnerChatReviewMessages({
    super.key,
    required this.chatId,
    required this.initialPage,
    required this.service,
    required this.reviewMode,
    required this.announcementMessageId,
  });

  final String chatId;
  final Map<String, dynamic> initialPage;
  final SuperAdminSecurityService service;
  final String reviewMode;
  final String? announcementMessageId;

  @override
  State<OwnerChatReviewMessages> createState() => _OwnerChatReviewMessagesState();
}

class _OwnerChatReviewMessagesState extends State<OwnerChatReviewMessages> {
  late List<Map<String, dynamic>> _messages;
  String? _nextPageToken;
  bool _hasMore = false;
  bool _loadingOlder = false;
  String? _error;

  @override
  void initState() {
    super.initState();
    _applyPage(widget.initialPage, prepend: false);
  }

  void _applyPage(Map<String, dynamic> page, {required bool prepend}) {
    final messages = (page['messages'] as List<dynamic>? ?? const [])
        .whereType<Map>()
        .map((item) => Map<String, dynamic>.from(item))
        .toList(growable: false);
    _messages = prepend ? [...messages, ..._messages] : messages;
    _nextPageToken = page['nextPageToken'] as String?;
    _hasMore = page['hasMore'] == true;
  }

  Future<void> _loadOlder() async {
    if (_loadingOlder || !_hasMore || _nextPageToken == null) return;
    setState(() {
      _loadingOlder = true;
      _error = null;
    });
    try {
      final page = await widget.service.getOwnerDirectChatMessages(
        widget.chatId,
        pageToken: _nextPageToken,
        reviewMode: widget.reviewMode,
        announcementMessageId: widget.announcementMessageId,
      );
      if (!mounted) return;
      setState(() => _applyPage(page, prepend: true));
    } on FirebaseFunctionsException catch (error) {
      if (mounted) setState(() => _error = error.message ?? 'تعذر تحميل الرسائل الأقدم.');
    } catch (_) {
      if (mounted) setState(() => _error = 'تعذر تحميل الرسائل الأقدم.');
    } finally {
      if (mounted) setState(() => _loadingOlder = false);
    }
  }

  @override
  Widget build(BuildContext context) {
    return Column(
      children: [
        if (_hasMore || _loadingOlder)
          Align(
            alignment: Alignment.center,
            child: TextButton.icon(
              onPressed: _loadingOlder ? null : _loadOlder,
              icon: _loadingOlder
                  ? const SizedBox(width: 16, height: 16, child: CircularProgressIndicator(strokeWidth: 2))
                  : const Icon(Icons.expand_less),
              label: const Text('تحميل رسائل أقدم'),
            ),
          ),
        if (_error != null)
          Padding(
            padding: const EdgeInsets.only(bottom: 8),
            child: Text(_error!, style: TextStyle(color: Theme.of(context).colorScheme.error)),
          ),
        Expanded(
          child: _messages.isEmpty
              ? const Center(child: Text('لا توجد رسائل في المحادثة.'))
              : ListView.separated(
                  reverse: false,
                  itemCount: _messages.length,
                  separatorBuilder: (_, __) => const Divider(height: 1),
                  itemBuilder: (context, index) {
                    final message = _messages[index];
                    final timestamp = message['createdAt'];
                    final date = timestamp is num
                        ? DateTime.fromMillisecondsSinceEpoch(timestamp.toInt()).toLocal()
                        : null;
                    final deleted = message['isDeleted'] == true;
                    final messageText = deleted ? 'رسالة محذوفة' : (message['text'] as String? ?? '');
                    return ListTile(
                      dense: true,
                      title: Text(messageText.isEmpty ? '—' : messageText),
                      subtitle: Text([
                        'المرسل: ${message['senderLabel'] ?? message['senderUid'] ?? 'غير معروف'}',
                        if (date != null) date.toString(),
                      ].join(' • ')),
                    );
                  },
                ),
        ),
      ],
    );
  }
}
