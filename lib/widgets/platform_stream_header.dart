import 'package:flutter/material.dart';
import '../services/app_language_service.dart';
import '../services/xmood_platform_hub_service.dart';
import 'language_switcher_button.dart';

class PlatformStreamHeader extends StatelessWidget {
  final String title;
  final String subtitle;
  final bool liveExternalReady;

  const PlatformStreamHeader({
    super.key,
    required this.title,
    required this.subtitle,
    this.liveExternalReady = false,
  });

  @override
  Widget build(BuildContext context) {
    return ValueListenableBuilder<Locale>(
      valueListenable: AppLanguageService.currentLocale,
      builder: (context, _, __) {
        final statusText = XMoodPlatformHubService.buildStatusBanner(
          liveExternalReady: liveExternalReady,
        );
        return Card(
          margin: const EdgeInsets.all(8),
          child: Padding(
            padding: const EdgeInsets.all(10),
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.stretch,
              children: [
                Row(
                  mainAxisAlignment: MainAxisAlignment.spaceBetween,
                  children: [
                    Expanded(
                      child: Text(
                        title,
                        style: Theme.of(context).textTheme.titleSmall,
                      ),
                    ),
                    const LanguageSwitcherButton(),
                  ],
                ),
                const SizedBox(height: 4),
                Text(subtitle, style: Theme.of(context).textTheme.bodySmall),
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
