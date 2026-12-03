import 'package:flutter/material.dart';
import 'app_language_service.dart';

enum AdStreamKind { standardCommercial, featuredPremium }
enum CallChannelKind { directCall, groupRoomCall }

class XMoodPlatformHubService {
  XMoodPlatformHubService._();

  /// Approved platform infrastructure providers for live deployments:
  /// Google Cloud, Google IAM, Cloudflare, and Firebase.
  static const List<String> approvedInfrastructureProviders = <String>[
    'Google Cloud',
    'Google IAM',
    'Cloudflare',
    'Firebase',
  ];

  static String adStreamTitle(AdStreamKind kind) {
    switch (kind) {
      case AdStreamKind.featuredPremium:
        return AppLanguageService.tr(
          ar: 'مشغل الإعلانات المميزة للمنصة',
          en: 'X-Mood Featured Ad Player',
          es: 'Reproductor de anuncios destacados X-Mood',
          fr: 'Lecteur d’annonces premium X-Mood',
        );
      case AdStreamKind.standardCommercial:
      default:
        return AppLanguageService.tr(
          ar: 'مشغل الإعلانات التجارية للمنصة',
          en: 'X-Mood Standard Commercial Ad Player',
          es: 'Reproductor de anuncios comerciales X-Mood',
          fr: 'Lecteur d’annonces commerciales X-Mood',
        );
    }
  }

  static String callChannelTitle(CallChannelKind kind) {
    switch (kind) {
      case CallChannelKind.groupRoomCall:
        return AppLanguageService.tr(
          ar: 'مكالمة جماعية في الغرفة المستأجرة',
          en: 'Rented Room Group Call (Audio/Video)',
          es: 'Llamada grupal en sala alquilada (Audio/Video)',
          fr: 'Appel de groupe en salle louée (Audio/Vidéo)',
        );
      case CallChannelKind.directCall:
      default:
        return AppLanguageService.tr(
          ar: 'مكالمة ثنائية مباشرة (صوت / فيديو)',
          en: 'Direct 1:1 Call (Audio/Video)',
          es: 'Llamada directa 1:1 (Audio/Video)',
          fr: 'Appel direct 1:1 (Audio/Vidéo)',
        );
    }
  }

  static String buildStatusBanner({
    required bool liveExternalReady,
  }) {
    if (liveExternalReady) {
      return AppLanguageService.tr(
        ar: 'البنية الحية متصلة ومفعّلة عبر مزوّد المنصة والخدمات المعتمدة.',
        en: 'Live infrastructure connected via platform provider and approved services.',
        es: 'Infraestructura en vivo conectada mediante el proveedor de la plataforma y servicios aprobados.',
        fr: 'Infrastructure en direct connectée via le fournisseur de la plateforme et les services approuvés.',
      );
    }
    return AppLanguageService.tr(
      ar: 'الوضع الاختباري/الداخلي نشط: يُغلق التشغيل الحي تلقائياً حتى توفر الاعتمادات والصحة الحية.',
      en: 'Internal/test mode active: live execution remains fail-closed until credentials and live health are present.',
      es: 'Modo interno/de prueba activo: la ejecución en vivo permanece cerrada hasta contar con credenciales y estado activo.',
      fr: 'Mode interne/de test actif : l’exécution en direct reste fermée jusqu’à la présence des identifiants et de la santé active.',
    );
  }

  static Widget wrapWithLanguageDirection({
    required Widget child,
  }) {
    return ValueListenableBuilder<Locale>(
      valueListenable: AppLanguageService.currentLocale,
      builder: (context, locale, _) {
        final textDirection = AppLanguageService.isRtl(locale)
            ? TextDirection.rtl
            : TextDirection.ltr;
        return Directionality(
          textDirection: textDirection,
          child: child,
        );
      },
    );
  }
}
