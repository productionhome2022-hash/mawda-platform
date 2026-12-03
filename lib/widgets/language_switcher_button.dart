import 'language_switcher_button.dart';
import 'package:flutter/material.dart';
import '../services/app_language_service.dart';

class LanguageSwitcherButton extends StatelessWidget {
  const LanguageSwitcherButton({super.key});

  @override
  Widget build(BuildContext context) {
    return ValueListenableBuilder<Locale>(
      valueListenable: AppLanguageService.currentLocale,
      builder: (context, locale, _) {
        return PopupMenuButton<String>(
          initialValue: locale.languageCode,
          tooltip: AppLanguageService.tr(
            ar: 'تغيير اللغة',
            en: 'Change Language',
            es: 'Cambiar idioma',
            fr: 'Changer la langue',
          ),
          onSelected: AppLanguageService.setLanguage,
          itemBuilder: (context) => AppLanguageService.supportedLocales
              .map(
                (l) => PopupMenuItem<String>(
                  value: l.languageCode,
                  child: Row(
                    mainAxisAlignment: MainAxisAlignment.spaceBetween,
                    children: [
                      Text(AppLanguageService.labelFor(l.languageCode)),
                      if (l.languageCode == locale.languageCode)
                        const Icon(Icons.check, size: 18),
                    ],
                  ),
                ),
              )
              .toList(),
          child: Chip(
            avatar: const Icon(Icons.language, size: 18),
            label: Text(AppLanguageService.labelFor(locale.languageCode)),
          ),
        );
      },
    );
  }
}
