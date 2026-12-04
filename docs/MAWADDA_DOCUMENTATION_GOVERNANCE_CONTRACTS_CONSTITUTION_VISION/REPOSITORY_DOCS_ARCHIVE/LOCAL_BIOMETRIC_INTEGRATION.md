# — Android iOS

> ** — 2026-11-20:** `local_auth` . `phase1/BIOMETRIC_FINAL_OWNER_POLICY_2026-11-20.md` ( PR #82). PR #77 . Play Integrity App Attest Super Owner . .

** :** `local_auth` . Super Owner. 1,500 BetaCoins . .

- Android: Android BiometricPrompt Flutter local_auth.
- iOS/iPadOS: Apple LocalAuthentication .
- X-MOOD PLATFORM . attestation.
- / . X-MOOD PLATFORM .

## Flutter

- local_auth pubspec pubspec.lock.
- lib/services/local_biometric_service.dart biometricOnly PIN .
- Android . .

## Android

android/ Android . Flutter :

1. MainActivity FlutterFragmentActivity FlutterActivity.
2. android.permission.USE_BIOMETRIC AndroidManifest.xml.
3. LaunchTheme AppCompat Theme.AppCompat.DayNight Android .
4. Android .

## iOS

ios/ iOS . Bundle Identifier Flutter :

1. NSFaceIDUsageDescription ios/Runner/Info.plist Face ID.
2. Face ID Touch ID .
3. .

- `local_auth` `verified` .
- callable `completeBiometricVerificationCycle` `failed-precondition` .
- . `local_os_biometric_prompt` `client_claim_after_local_os_prompt` .
- ** :** . Super Owner owner claim + MFA request/version checks . Play Integrity App Attest .

- Flutter local_auth: https://pub.dev/packages/local_auth
- Android implementation/setup: https://pub.dev/packages/local_auth_android
- Apple LocalAuthentication: https://developer.apple.com/documentation/localauthentication

## — 2026-11-21

`local_auth` . . PWA Android iOS Super Owner . /PWA Flutter Windows/macOS/Linux . `BIOMETRIC_CROSS_PLATFORM_REQUIREMENTS_2026-11-21.md` `phase1/BIOMETRIC_FINAL_OWNER_POLICY_2026-11-20.md`.
