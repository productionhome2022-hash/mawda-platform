import '../services/xmood_platform_hub_service.dart';
import 'package:flutter/material.dart';

class AppLanguageService {
  AppLanguageService._();

  static const List<Locale> supportedLocales = <Locale>[
    Locale('ar'),
    Locale('en'),
    Locale('es'),
    Locale('fr'),
  ];

  static final ValueNotifier<Locale> currentLocale = ValueNotifier<Locale>(
    const Locale('ar'),
  );

  static String get languageCode => currentLocale.value.languageCode;

  static bool isRtl([Locale? locale]) {
    final code = (locale ?? currentLocale.value).languageCode.toLowerCase();
    return code == 'ar';
  }

  static void setLanguage(String code) {
    final normalized = code.toLowerCase();
    final matched = supportedLocales.firstWhere(
      (l) => l.languageCode == normalized,
      orElse: () => const Locale('ar'),
    );
    currentLocale.value = matched;
  }

  static void initFromDeviceLocale(Locale deviceLocale) {
    final code = deviceLocale.languageCode.toLowerCase();
    final isSupported = supportedLocales.any((l) => l.languageCode == code);
    if (isSupported) {
      currentLocale.value = Locale(code);
    }
  }

  static String labelFor(String code) {
    switch (code.toLowerCase()) {
      case 'en':
        return 'English';
      case 'es':
        return 'Español';
      case 'fr':
        return 'Français';
      case 'ar':
      default:
        return 'العربية';
    }
  }

  static String tr({
    required String ar,
    required String en,
    required String es,
    required String fr,
  }) {
    switch (currentLocale.value.languageCode.toLowerCase()) {
      case 'en':
        return en;
      case 'es':
        return es;
      case 'fr':
        return fr;
      case 'ar':
      default:
        return ar;
    }
  }
}
