import 'package:flutter/material.dart';
import '../services/app_language_service.dart';
import '../services/xmood_platform_hub_service.dart';
import 'language_switcher_button.dart';

class PlatformStreamHeader extends StatelessWidget {
  final String title;
  final String subtitle;
  final bool liveExternalReady;
  final String? liveStatusOverride;

  const PlatformStreamHeader({
    super.key,
    required this.title,
    required this.subtitle,
    this.liveExternalReady = false,
    this.liveStatusOverride,
  });

  String _resolveLangCode(Locale? locale) {
    final code = (locale?.languageCode ??
            AppLanguageService.currentLocale.value.languageCode)
        .toLowerCase();
    if (code.startsWith('ar')) return 'ar';
    if (code.startsWith('fr')) return 'fr';
    if (code.startsWith('es')) return 'es';
    return 'en';
  }

  String _localizedHeaderText(String lang, String arText, String enText) {
    switch (lang) {
      case 'ar':
        return arText;
      default:
        return enText;
    }
  }

  @override
  Widget build(BuildContext context) {
    return ValueListenableBuilder<Locale>(
      valueListenable: AppLanguageService.currentLocale,
      builder: (context, locale, _) {
        final lang = _resolveLangCode(locale);
        final resolvedTitle = title.trim().isNotEmpty
            ? title.trim()
            : _localizedHeaderText(
                lang,
                'غرفة البث المباشر للمنصة',
                'Platform Live Broadcast Room',
              );
        final resolvedSubtitle = subtitle.trim().isNotEmpty
            ? subtitle.trim()
            : _localizedHeaderText(
                lang,
                'إدارة البث الصوتي والمرئي وحالة القناة المباشرة',
                'Manage audio/video broadcast and live channel state',
              );
        final statusText = (liveStatusOverride != null &&
                liveStatusOverride!.trim().isNotEmpty)
            ? liveStatusOverride!.trim()
            : XMoodPlatformHubService.buildStatusBanner(
                liveExternalReady: liveExternalReady,
              );

        return Card(
          margin: EdgeInsets.zero,
          child: Padding(
            padding: const EdgeInsets.all(12),
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.stretch,
              children: [
                Row(
                  mainAxisAlignment: MainAxisAlignment.spaceBetween,
                  children: [
                    Expanded(
                      child: Text(
                        resolvedTitle,
                        style: Theme.of(context).textTheme.titleSmall,
                      ),
                    ),
                    const SizedBox(width: 8),
                    const LanguageSwitcherButton(),
                  ],
                ),
                const SizedBox(height: 4),
                Text(
                  resolvedSubtitle,
                  style: Theme.of(context).textTheme.bodySmall,
                ),
                const SizedBox(height: 6),
                Text(
                  statusText,
                  style: Theme.of(context).textTheme.labelSmall,
                ),
              ],
            ),
          ),
        );
      },
    );
  }
}
