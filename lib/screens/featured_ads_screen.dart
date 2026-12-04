import '../widgets/platform_stream_header.dart';
import '../widgets/language_switcher_button.dart';
import '../services/xmood_platform_hub_service.dart';
import 'dart:async';

import 'package:cloud_functions/cloud_functions.dart';
import 'package:flutter/material.dart';
import 'package:video_player/video_player.dart';

typedef FeaturedAdCompletionAction = Future<Map<String, dynamic>> Function(String sessionId);

String featuredAdCompletionNotice(Map<String, dynamic> result) {
  if (result['rewarded'] == true) {
    final amountCoins = (result['amountCoins'] as num?)?.toInt() ?? 0;
    if (amountCoins > 0) {
      return 'تم تأكيد المشاهدة وإضافة $amountCoins كوين إلى محفظتك.';
    }
    return 'تم تأكيد أهلية المشاهدة خادمياً. راجع سجل المكافآت للتفاصيل.';
  }
  return 'انتهت جلسة العرض دون مكافأة؛ لا تُمنح المكافأة إلا بعد التحقق الخادمي.';
}

class FeaturedAdsScreen extends StatefulWidget {
  const FeaturedAdsScreen({super.key});

  @override
  State<FeaturedAdsScreen> createState() => _FeaturedAdsScreenState();
}

class _FeaturedAdsScreenState extends State<FeaturedAdsScreen> {
  final PageController _showcaseController = PageController();
  Timer? _rotationTimer;
  int _rotationIntervalMs = 1000;
  int _showcaseIndex = 0;
  String _showcaseMode = 'empty';
  List<Map<String, dynamic>> _campaigns = const [];
  bool _loading = true;
  bool _starting = false;
  bool _rewardsEnabled = false;
  int _rewardCoins = 0;
  String? _error;
  String? _notice;

  @override
  void initState() {
    super.initState();
    _load();
  }

  @override
  void dispose() {
    _rotationTimer?.cancel();
    _showcaseController.dispose();
    super.dispose();
  }

  void _startRotation() {
    _rotationTimer?.cancel();
    if (_campaigns.length < 2) return;
    _rotationTimer = Timer.periodic(Duration(milliseconds: _rotationIntervalMs), (_) {
      if (!_showcaseController.hasClients || !mounted) return;
      final next = (_showcaseIndex + 1) % _campaigns.length;
      _showcaseController.animateToPage(
        next,
        duration: const Duration(milliseconds: 250),
        curve: Curves.easeInOut,
      );
    });
  }

  Future<void> _load() async {
    if (!mounted) return;
    _rotationTimer?.cancel();
    setState(() { _loading = true; _error = null; _notice = null; });
    try {
      final response = await FirebaseFunctions.instance.httpsCallable('getFeaturedAdShowcase').call();
      final data = Map<String, dynamic>.from(response.data as Map);
      final campaigns = (data['campaigns'] as List<dynamic>? ?? const [])
          .whereType<Map>()
          .map((item) => Map<String, dynamic>.from(item))
          .toList(growable: false);
      if (!mounted) return;
      setState(() {
        _campaigns = campaigns;
        _showcaseMode = data['mode']?.toString() ?? 'empty';
        _rotationIntervalMs = ((data['rotationIntervalMs'] as num?)?.toInt() ?? 1000)
            .clamp(250, 60 * 1000).toInt();
        _showcaseIndex = 0;
        _rewardsEnabled = data['rewardEligible'] == true;
        _rewardCoins = (data['rewardCoinsPerView'] as num?)?.toInt() ?? 0;
      });
      if (_showcaseController.hasClients) _showcaseController.jumpToPage(0);
      _startRotation();
    } on FirebaseFunctionsException catch (error) {
      if (mounted) setState(() => _error = error.message ?? 'تعذر تحميل الإعلانات المميزة.');
    } catch (_) {
      if (mounted) setState(() => _error = 'تعذر تحميل الإعلانات المميزة حالياً.');
    } finally {
      if (mounted) setState(() => _loading = false);
    }
  }

  Future<void> _cancelSessionQuietly(String sessionId) async {
    try {
      await FirebaseFunctions.instance.httpsCallable('endFeaturedAdViewingSession').call({'sessionId': sessionId});
    } catch (_) {
      // Server-side expiry remains the fallback if the network is unavailable.
    }
  }

  Future<void> _start(Map<String, dynamic> campaign) async {
    if (_starting) return;
    setState(() { _starting = true; _error = null; _notice = null; });
    String? sessionId;
    try {
      final started = await FirebaseFunctions.instance.httpsCallable('startFeaturedAdViewingSession').call({
        'campaignId': campaign['campaignId'],
      });
      final session = Map<String, dynamic>.from(started.data as Map);
      sessionId = session['sessionId'] as String?;
      final url = session['url'] as String?;
      final creativeType = session['creativeType']?.toString() ?? '';
      final isTextCreative = creativeType == 'text';
      final supportedCreative = const {'text', 'image', 'video'}.contains(creativeType);
      final parsedMediaUrl = url == null ? null : Uri.tryParse(url);
      final validMediaUrl = isTextCreative ||
          (parsedMediaUrl != null && parsedMediaUrl.scheme == 'https' && parsedMediaUrl.host.isNotEmpty);
      if (sessionId == null || sessionId.isEmpty || !supportedCreative || !validMediaUrl) {
        if (sessionId != null && sessionId.isNotEmpty) await _cancelSessionQuietly(sessionId);
        throw StateError('لا تتوفر مادة عرض آمنة لهذه الحملة.');
      }
      if (!mounted) {
        await _cancelSessionQuietly(sessionId);
        return;
      }
      final result = await Navigator.of(context).push<Map<String, dynamic>>(
        MaterialPageRoute<Map<String, dynamic>>(
          builder: (_) => FeaturedAdPlayerScreen(
            sessionId: sessionId!,
            mediaUrl: url ?? '',
            creativeType: creativeType,
            title: session['title']?.toString() ?? campaign['title']?.toString() ?? '',
            sponsorLabel: session['sponsorLabel']?.toString() ?? campaign['sponsorLabel']?.toString() ?? '',
            body: session['body']?.toString() ?? campaign['body']?.toString() ?? '',
          ),
        ),
      );
      await _load();
      if (mounted && result != null) {
        setState(() => _notice = featuredAdCompletionNotice(result));
      }
    } on FirebaseFunctionsException catch (error) {
      if (sessionId != null) await _cancelSessionQuietly(sessionId);
      if (mounted) setState(() => _error = error.message ?? 'تعذر بدء مشاهدة الإعلان.');
    } catch (error) {
      if (sessionId != null) await _cancelSessionQuietly(sessionId);
      if (mounted) setState(() => _error = error.toString().replaceFirst('Bad state: ', ''));
    } finally {
      if (mounted) setState(() => _starting = false);
    }
  }

  @override
  Widget build(BuildContext context) {
    final theme = Theme.of(context);
    return Scaffold(
      appBar: AppBar(
        title: const Text('الإعلانات التجارية المميزة'),
        actions: [
          IconButton(
            tooltip: 'مكافآت المشاهدة',
            onPressed: () => Navigator.of(context).push(
              MaterialPageRoute<void>(builder: (_) => const FeaturedAdRewardsScreen()),
            ),
            icon: const Icon(Icons.card_giftcard_outlined),
          ),
          IconButton(onPressed: _loading ? null : _load, icon: const Icon(Icons.refresh)),
        ],
      ),
      body: _loading
          ? const Center(child: CircularProgressIndicator())
          : LayoutBuilder(builder: (context, constraints) {
              return ListView(
                padding: const EdgeInsets.all(16),
                children: [
            const Align(alignment: AlignmentDirectional.centerEnd, child: LanguageSwitcherButton()),
            PlatformStreamHeader(title: XMoodPlatformHubService.adStreamTitle(AdStreamKind.featuredPremium), subtitle: XMoodPlatformHubService.adStreamTitle(AdStreamKind.standardCommercial)),
                  Card(
                    child: Padding(
                      padding: const EdgeInsets.all(18),
                      child: Column(
                        crossAxisAlignment: CrossAxisAlignment.start,
                        children: [
                          Text('عروض مميزة من الشركات والمؤسسات',
                              style: theme.textTheme.titleLarge),
                          const SizedBox(height: 8),
                          const Text('المعاينة لا تمنح كوينز. تبدأ جلسة العرض فقط عند اختيار الإعلان في المشغل المخصص.'),
                          const SizedBox(height: 8),
                          Text(_rewardsEnabled && _rewardCoins > 0
                              ? 'المكافأة الحالية المعتمدة خادمياً: $_rewardCoins كوين للمشاهدة المؤهلة.'
                              : 'مكافآت المشاهدة متوقفة حالياً؛ لا تُمنح كوينز حتى يعتمد المالك سياسة فعالة.'),
                        ],
                      ),
                    ),
                  ),
                  const SizedBox(height: 16),
                  Text('ترتيب العرض والأولوية والتنوع', style: theme.textTheme.titleLarge),
                  const SizedBox(height: 8),
                  const Text('لا يوجد تصفح جغرافي في هذا القسم.'),
                  const SizedBox(height: 16),
                  Text('عرض الإعلانات المميزة', style: theme.textTheme.titleLarge),
                  const SizedBox(height: 8),
                  Text('الحملات المتاحة', style: theme.textTheme.titleLarge),
                  if (_error != null)
                    Padding(
                      padding: const EdgeInsets.symmetric(vertical: 10),
                      child: Text(_error!, style: TextStyle(color: theme.colorScheme.error)),
                    ),
                  if (_notice != null)
                    Padding(
                      padding: const EdgeInsets.symmetric(vertical: 10),
                      child: Text(_notice!, style: TextStyle(color: theme.colorScheme.primary)),
                    ),
                  if (_campaigns.isEmpty)
                    const Card(
                      child: Padding(
                        padding: EdgeInsets.all(22),
                        child: Column(
                          children: [
                            Icon(Icons.campaign_outlined, size: 38),
                            SizedBox(height: 8),
                            Text('لا توجد حملات مميزة متاحة حالياً.'),
                          ],
                        ),
                      ),
                    ),
                  if (_campaigns.isNotEmpty) ...[
                    Text(_showcaseMode == 'priority'
                        ? 'عرض الحملات ذات الأولوية المعتمدة'
                        : 'تدوير الحملات المؤهلة'),
                    const SizedBox(height: 8),
                    SizedBox(
                      height: 250,
                      child: PageView.builder(
                        controller: _showcaseController,
                        itemCount: _campaigns.length,
                        onPageChanged: (index) => setState(() => _showcaseIndex = index),
                        itemBuilder: (context, index) {
                          final campaign = _campaigns[index];
                          return Card(
                            margin: const EdgeInsets.symmetric(horizontal: 4),
                            child: Padding(
                              padding: const EdgeInsets.all(16),
                              child: Column(
                                crossAxisAlignment: CrossAxisAlignment.start,
                                children: [
                                  const Icon(Icons.campaign_outlined, size: 28),
                                  const SizedBox(height: 8),
                                  Text(campaign['title']?.toString() ?? 'حملة مميزة',
                                      style: theme.textTheme.titleMedium),
                                  Text(campaign['sponsorLabel']?.toString() ?? ''),
                                  const SizedBox(height: 6),
                                  Expanded(child: SingleChildScrollView(
                                    child: Text(campaign['body']?.toString() ?? ''),
                                  )),
                                  SizedBox(
                                    width: double.infinity,
                                    child: FilledButton(
                                      onPressed: _starting ? null : () => _start(campaign),
                                      child: _starting
                                          ? const SizedBox(width: 18, height: 18,
                                              child: CircularProgressIndicator(strokeWidth: 2))
                                          : const Text('ابدأ المشاهدة'),
                                    ),
                                  ),
                                ],
                              ),
                            ),
                          );
                        },
                      ),
                    ),
                    const SizedBox(height: 6),
                    Center(child: Text('${_showcaseIndex + 1} / ${_campaigns.length}')),
                  ],
                ],
              );
            }),
    );
  }
}

class FeaturedAdPlayerScreen extends StatefulWidget {
  const FeaturedAdPlayerScreen({
    required this.sessionId,
    required this.mediaUrl,
    required this.creativeType,
    required this.title,
    required this.sponsorLabel,
    required this.body,
    this.completeSession,
    super.key,
  });

  final String sessionId;
  final String mediaUrl;
  final String creativeType;
  final String title;
  final String sponsorLabel;
  final String body;
  final FeaturedAdCompletionAction? completeSession;

  @override
  State<FeaturedAdPlayerScreen> createState() => _FeaturedAdPlayerScreenState();
}

class _FeaturedAdPlayerScreenState extends State<FeaturedAdPlayerScreen>
    with WidgetsBindingObserver {
  Timer? _heartbeatTimer;
  VideoPlayerController? _videoController;
  int _visibleMs = 0;
  bool _foreground = true;
  bool _sending = false;
  bool _canExit = false;
  String? _error;

  @override
  void initState() {
    super.initState();
    WidgetsBinding.instance.addObserver(this);
    if (widget.creativeType == 'video') {
      final controller = VideoPlayerController.networkUrl(Uri.parse(widget.mediaUrl));
      _videoController = controller;
      controller.initialize().then((_) {
        if (!mounted) return;
        controller.setLooping(true);
        controller.play();
        setState(() {});
      }).catchError((Object error) {
        if (mounted) setState(() => _error = 'تعذر تحميل فيديو الإعلان الآمن.');
      });
    }
    _heartbeatTimer = Timer.periodic(const Duration(seconds: 5), (_) => _sendHeartbeat());
  }

  @override
  void dispose() {
    _heartbeatTimer?.cancel();
    WidgetsBinding.instance.removeObserver(this);
    _videoController?.dispose();
    super.dispose();
  }

  @override
  void didChangeAppLifecycleState(AppLifecycleState state) {
    _foreground = state == AppLifecycleState.resumed;
    if (!_foreground) _videoController?.pause();
    else if (_videoController?.value.isInitialized == true) _videoController?.play();
    _sendHeartbeat();
  }

  Future<void> _sendHeartbeat() async {
    if (_sending || _canExit) return;
    _sending = true;
    var progressPercent = 0.0;
    final video = _videoController?.value;
    if (video != null && video.isInitialized && video.duration.inMilliseconds > 0) {
      progressPercent = (video.position.inMilliseconds / video.duration.inMilliseconds * 100)
          .clamp(0.0, 100.0);
    }
    try {
      final response = await FirebaseFunctions.instance
          .httpsCallable('heartbeatFeaturedAdViewingSession').call({
        'sessionId': widget.sessionId,
        'foregroundVisible': _foreground,
        'progressPercent': progressPercent,
      });
      final data = Map<String, dynamic>.from(response.data as Map);
      if (!mounted) return;
      setState(() {
        _visibleMs = (data['visibleMs'] as num?)?.toInt() ?? _visibleMs;
        if (data['expired'] == true || data['revoked'] == true) {
          _canExit = true;
          _error = 'انتهت صلاحية الحملة أو لم تعد مؤهلة للعرض.';
        }
      });
    } on FirebaseFunctionsException catch (error) {
      if (mounted) setState(() => _error = error.message ?? 'تعذر تحديث جلسة العرض.');
    } catch (_) {
      if (mounted) setState(() => _error = 'تعذر تحديث جلسة العرض حالياً.');
    } finally {
      _sending = false;
    }
  }

  Future<void> _completeAndExit() async {
    if (_sending) return;
    setState(() {
      _sending = true;
      _error = null;
    });
    try {
      final Map<String, dynamic> data;
      if (widget.completeSession != null) {
        data = await widget.completeSession!(widget.sessionId);
      } else {
        final response = await FirebaseFunctions.instance
            .httpsCallable('completeFeaturedAdViewingSession')
            .call({'sessionId': widget.sessionId});
        data = response.data is Map
            ? Map<String, dynamic>.from(response.data as Map)
            : <String, dynamic>{};
      }
      if (!mounted) return;
      Navigator.of(context).pop(data);
    } on FirebaseFunctionsException catch (error) {
      if (!mounted) return;
      setState(() {
        _error = error.message ?? 'تعذر إتمام جلسة المشاهدة.';
      });
    } catch (_) {
      if (!mounted) return;
      setState(() {
        _error = 'تعذر إتمام جلسة المشاهدة حالياً.';
      });
    } finally {
      if (mounted) {
        setState(() => _sending = false);
      }
    }
  }

  Future<void> _endAndExit() async {
    if (_sending || _canExit) return;
    setState(() {
      _sending = true;
      _error = null;
    });
    try {
      await FirebaseFunctions.instance.httpsCallable('endFeaturedAdViewingSession').call({
        'sessionId': widget.sessionId,
      });
    } catch (_) {
      // The server expires abandoned sessions; no client-side reward is issued.
    }
    if (!mounted) return;
    setState(() {
      _sending = false;
      _canExit = true;
    });
    Navigator.of(context).pop();
  }

  Widget _buildTextCreative(BuildContext context) {
    final theme = Theme.of(context);
    return Container(
      width: double.infinity,
      padding: const EdgeInsets.all(24),
      decoration: BoxDecoration(
        color: theme.colorScheme.surfaceContainerHighest,
        borderRadius: BorderRadius.circular(16),
      ),
      child: SingleChildScrollView(
        child: Column(
          mainAxisSize: MainAxisSize.min,
          crossAxisAlignment: CrossAxisAlignment.center,
          children: [
            if (widget.sponsorLabel.isNotEmpty) ...[
              Text(widget.sponsorLabel, style: theme.textTheme.labelLarge),
              const SizedBox(height: 12),
            ],
            Text(
              widget.title.isEmpty ? 'إعلان مميز' : widget.title,
              textAlign: TextAlign.center,
              style: theme.textTheme.headlineSmall,
            ),
            const SizedBox(height: 16),
            Text(
              widget.body,
              textAlign: TextAlign.center,
              style: theme.textTheme.bodyLarge,
            ),
          ],
        ),
      ),
    );
  }

  @override
  Widget build(BuildContext context) {
    final video = _videoController;
    final isVideo = widget.creativeType == 'video';
    final isImage = widget.creativeType == 'image';
    final isText = widget.creativeType == 'text';
    return PopScope(
      canPop: _canExit,
      child: Scaffold(
        appBar: AppBar(
          automaticallyImplyLeading: false,
          title: const Text('عرض الإعلان المميز'),
        ),
        body: SafeArea(
          child: Padding(
            padding: const EdgeInsets.all(16),
            child: Column(
              children: [
                const Text(
                  'تُحتسب مكافآت المشاهدة وفق تحقق الخادم المستقل من الظهور والتشغيل؛ فتح الشاشة أو المعاينة وحدهما لا يمنحان مكافأة.',
                  textAlign: TextAlign.center,
                ),
                const SizedBox(height: 14),
                Expanded(
                  child: Center(
                    child: ClipRRect(
                      borderRadius: BorderRadius.circular(16),
                      child: isVideo
                          ? (video != null && video.value.isInitialized
                              ? AspectRatio(
                                  aspectRatio: video.value.aspectRatio,
                                  child: VideoPlayer(video),
                                )
                              : const CircularProgressIndicator())
                          : isImage
                              ? Image.network(
                                  widget.mediaUrl,
                                  fit: BoxFit.contain,
                                  width: double.infinity,
                                  loadingBuilder: (context, child, progress) => progress == null
                                      ? child
                                      : const Center(child: CircularProgressIndicator()),
                                  errorBuilder: (context, error, stack) => const Center(
                                    child: Text('تعذر تحميل مادة الإعلان الآمنة.'),
                                  ),
                                )
                              : isText
                                  ? _buildTextCreative(context)
                                  : const Center(child: Text('نوع المادة الإعلانية غير مدعوم.')),
                    ),
                  ),
                ),
                const SizedBox(height: 12),
                Text('وقت الظهور المسجل للجلسة: ${(_visibleMs / 1000).toStringAsFixed(1)} ثانية'),
                if (_error != null)
                  Padding(
                    padding: const EdgeInsets.only(top: 8),
                    child: Text(_error!, textAlign: TextAlign.center,
                        style: TextStyle(color: Theme.of(context).colorScheme.error)),
                  ),
                const SizedBox(height: 12),
                FilledButton(
                  onPressed: _canExit
                      ? () => Navigator.pop(context)
                      : (_sending ? null : _completeAndExit),
                  child: Text(_canExit ? 'العودة' : _sending ? 'جارٍ الإنهاء...' : 'إنهاء المعاينة'),
                ),
                if (!_canExit)
                  TextButton(
                    onPressed: _sending ? null : _endAndExit,
                    child: const Text('إلغاء الجلسة'),
                  ),
              ],
            ),
          ),
        ),
      ),
    );
  }
}

class FeaturedAdRewardsScreen extends StatefulWidget {
  const FeaturedAdRewardsScreen({super.key});

  @override
  State<FeaturedAdRewardsScreen> createState() => _FeaturedAdRewardsScreenState();
}

class _FeaturedAdRewardsScreenState extends State<FeaturedAdRewardsScreen> {
  List<Map<String, dynamic>> _claims = const [];
  Map<String, dynamic> _policy = const {};
  bool _loading = true;
  String? _error;

  @override
  void initState() {
    super.initState();
    _load();
  }

  Future<void> _load() async {
    try {
      final response = await FirebaseFunctions.instance.httpsCallable('getMyFeaturedAdRewardHistory').call();
      final data = Map<String, dynamic>.from(response.data as Map);
      final policy = Map<String, dynamic>.from(data['policy'] as Map? ?? const {});
      final claims = (data['rewards'] as List<dynamic>? ?? const [])
          .whereType<Map>()
          .map((item) {
            final reward = Map<String, dynamic>.from(item);
            return {...reward, 'amountCoins': reward['amount'] ?? reward['amountCoins'] ?? 0};
          })
          .toList(growable: false);
      if (mounted) setState(() { _claims = claims; _policy = policy; _error = null; });
    } on FirebaseFunctionsException catch (error) {
      if (mounted) setState(() => _error = error.message ?? 'تعذر تحميل سجل المكافآت.');
    } catch (_) {
      if (mounted) setState(() => _error = 'تعذر تحميل سجل المكافآت.');
    } finally {
      if (mounted) setState(() => _loading = false);
    }
  }

  @override
  Widget build(BuildContext context) => Scaffold(
    appBar: AppBar(
      title: const Text('استحقاق المشاهدة'),
      actions: [IconButton(onPressed: _loading ? null : _load, icon: const Icon(Icons.refresh))],
    ),
    body: ListView(
            padding: const EdgeInsets.all(16),
            children: [
              if (_loading) const LinearProgressIndicator(),
              const Card(
                child: Padding(
                  padding: EdgeInsets.all(18),
                  child: Text('فتح الشاشة أو معاينة الإعلان أو انتهاء المؤقت المحلي لا يمنح مكافأة. قيمة المكافأة والمدة والميزانية وحدود التكرار يحددها المالك وتتحقق منها الخدمة خادمياً. كل مكافأة معتمدة تسجل في سجل المحفظة المركزي.'),
                ),
              ),
              Card(child: Padding(
                padding: const EdgeInsets.all(16),
                child: Text(_policy['enabled'] == true
                    ? 'السياسة مفعلة: ${_policy['rewardCoinsPerView'] ?? 0} كوين للمشاهدة المؤهلة، بحد يومي ${_policy['maxRewardedViewsPerUtcDay'] ?? 0} مشاهدة و${_policy['maxRewardCoinsPerUtcDay'] ?? 0} كوين.'
                    : 'المكافآت غير مفعلة افتراضياً. لا توجد قيمة أو حصة يومية مفعلة حتى يعتمد المالك سياسة خادمية.'),
              )),
              if (_error != null) Text(_error!),
              if (_claims.isEmpty)
                const Card(child: Padding(
                  padding: EdgeInsets.all(20),
                  child: Text('لا توجد مكافآت مشاهدة مسجلة حتى الآن.', textAlign: TextAlign.center),
                )),
              ..._claims.map((claim) => Card(
                child: ListTile(
                  leading: const Icon(Icons.stars_outlined),
                  title: Text('+ ${claim['amountCoins'] ?? 0} كوين'),
                  subtitle: Text('حملة: ${claim['campaignId'] ?? '—'}'),
                ),
              )),
            ],
          ),
  );
}

// Active widget reference: PlatformStreamHeader(
