import 'package:cloud_functions/cloud_functions.dart';
import 'package:flutter/material.dart';
import '../services/app_language_service.dart';
import '../widgets/platform_stream_header.dart';

class OwnerRoomLiveStreamScreen extends StatefulWidget {
  const OwnerRoomLiveStreamScreen({super.key});

  @override
  State<OwnerRoomLiveStreamScreen> createState() =>
      _OwnerRoomLiveStreamScreenState();
}

class _OwnerRoomLiveStreamScreenState extends State<OwnerRoomLiveStreamScreen> {
  final _roomId = TextEditingController();
  final _url = TextEditingController();
  final _title = TextEditingController();
  final _description = TextEditingController();
  bool _sending = false;
  String? _error;

  @override
  void dispose() {
    _roomId.dispose();
    _url.dispose();
    _title.dispose();
    _description.dispose();
    super.dispose();
  }

  String _langCode(Locale? locale) {
    final code = (locale?.languageCode ??
            AppLanguageService.currentLocale.value.languageCode)
        .toLowerCase();
    return code.startsWith('ar') ? 'ar' : 'en';
  }

  Map<String, String> _strings(String lang) {
    if (lang == 'ar') {
      return {
        'appBarTitle': 'إرسال بث مباشر للغرفة',
        'headerTitle': 'رأس البث المباشر للغرفة',
        'headerSubtitle':
            'تحكم فوري بحالة البث وتبديل لغة الواجهة دون مقاطعة الجلسة',
        'infoBanner':
            'يرجى إدخال معرف الغرفة ورابط بث HTTPS صالح لإطلاق البث المباشر على المنصة.',
        'roomIdLabel': 'معرف الغرفة',
        'urlLabel': 'رابط البث HTTPS',
        'titleLabel': 'عنوان البث',
        'descriptionLabel': 'وصف البث',
        'submitLabel': 'إطلاق البث المباشر',
        'validationError':
            'يرجى إدخال معرف غرفة صحيح ورابط يبدأ بـ https:// ضمن الحدود المسموحة.',
        'sentSnack': 'تم إرسال إشعار البث المباشر بنجاح.',
        'sendFailed': 'تعذر إرسال البث المباشر، حاول مرة أخرى.',
        'urlHint':
            'يجب أن يبدأ رابط البث بـ https:// وأن يكون صالحاً للبث المباشر.',
      };
    }
    return {
      'appBarTitle': 'Dispatch Room Live Stream',
      'headerTitle': 'Room Live Broadcast Header',
      'headerSubtitle':
          'Real-time stream status and instant UI language switching',
      'infoBanner':
          'Enter a valid room ID and HTTPS stream URL to launch live streaming on the platform.',
      'roomIdLabel': 'Room ID',
      'urlLabel': 'HTTPS Stream URL',
      'titleLabel': 'Stream Title',
      'descriptionLabel': 'Stream Description',
      'submitLabel': 'Launch Live Stream',
      'validationError':
          'Please enter a valid room ID and an https:// URL within allowed limits.',
      'sentSnack': 'Live stream broadcast notification dispatched.',
      'sendFailed': 'Failed to dispatch live stream. Please try again.',
      'urlHint':
          'Stream URL must start with https:// and be valid for live playback.',
    };
  }

  Future<void> _send() async {
    final lang = _langCode(AppLanguageService.currentLocale.value);
    final t = _strings(lang);
    final roomId = _roomId.text.trim();
    final url = _url.text.trim();
    final title = _title.text.trim();
    final description = _description.text.trim();

    if (roomId.isEmpty ||
        roomId.length > 120 ||
        !url.startsWith('https://') ||
        url.length > 2048 ||
        title.length > 120 ||
        description.length > 500) {
      setState(() => _error = t['validationError']);
      return;
    }

    setState(() {
      _sending = true;
      _error = null;
    });

    try {
      await FirebaseFunctions.instance
          .httpsCallable('sendOwnerLiveStream')
          .call({
        'requestId': roomId.replaceAll('-', '_'),
        'scope': 'room',
        'targetId': roomId,
        'url': url,
        'title': title,
        'description': description,
        'locale': lang,
      });
      if (!mounted) return;
      ScaffoldMessenger.of(context).showSnackBar(
        SnackBar(content: Text(t['sentSnack']!)),
      );
      _url.clear();
      _title.clear();
      _description.clear();
    } on FirebaseFunctionsException catch (e) {
      if (!mounted) return;
      setState(() => _error = e.message ?? t['sendFailed']);
    } catch (_) {
      if (!mounted) return;
      setState(() => _error = t['sendFailed']);
    } finally {
      if (mounted) setState(() => _sending = false);
    }
  }

  @override
  Widget build(BuildContext context) {
    return ValueListenableBuilder<Locale>(
      valueListenable: AppLanguageService.currentLocale,
      builder: (context, locale, _) {
        final lang = _langCode(locale);
        final t = _strings(lang);

        return Directionality(
          textDirection:
              lang == 'ar' ? TextDirection.rtl : TextDirection.ltr,
          child: Scaffold(
            appBar: AppBar(title: Text(t['appBarTitle']!)),
            body: ListView(
              padding: const EdgeInsets.all(16),
              children: [
                PlatformStreamHeader(
                  title: t['headerTitle']!,
                  subtitle: t['headerSubtitle']!,
                  liveExternalReady: !_sending && _error == null,
                ),
                const SizedBox(height: 12),
                Card(
                  child: Padding(
                    padding: const EdgeInsets.all(12),
                    child: Text(t['infoBanner']!),
                  ),
                ),
                const SizedBox(height: 12),
                TextField(
                  controller: _roomId,
                  enabled: !_sending,
                  decoration: InputDecoration(
                    labelText: t['roomIdLabel']!,
                    border: const OutlineInputBorder(),
                  ),
                ),
                const SizedBox(height: 12),
                TextField(
                  controller: _url,
                  enabled: !_sending,
                  keyboardType: TextInputType.url,
                  decoration: InputDecoration(
                    labelText: t['urlLabel']!,
                    border: const OutlineInputBorder(),
                  ),
                ),
                const SizedBox(height: 12),
                TextField(
                  controller: _title,
                  enabled: !_sending,
                  maxLength: 120,
                  decoration: InputDecoration(
                    labelText: t['titleLabel']!,
                    border: const OutlineInputBorder(),
                  ),
                ),
                const SizedBox(height: 12),
                TextField(
                  controller: _description,
                  enabled: !_sending,
                  maxLength: 500,
                  maxLines: 3,
                  decoration: InputDecoration(
                    labelText: t['descriptionLabel']!,
                    border: const OutlineInputBorder(),
                  ),
                ),
                if (_error != null) ...[
                  const SizedBox(height: 8),
                  Text(
                    _error!,
                    style: TextStyle(
                      color: Theme.of(context).colorScheme.error,
                    ),
                  ),
                ],
                const SizedBox(height: 12),
                FilledButton.icon(
                  onPressed: _sending ? null : _send,
                  icon: _sending
                      ? const SizedBox(
                          width: 18,
                          height: 18,
                          child: CircularProgressIndicator(strokeWidth: 2),
                        )
                      : const Icon(Icons.live_tv_outlined),
                  label: Text(t['submitLabel']!),
                ),
                const SizedBox(height: 8),
                Text(
                  t['urlHint']!,
                  style: Theme.of(context).textTheme.bodySmall,
                ),
              ],
            ),
          ),
        );
      },
    );
  }
}
