import 'package:flutter_test/flutter_test.dart';
import 'package:x_mood_app/policies/android_download_policy.dart';

void main() {
  const allowed = 'X-MOOD PLATFORM.example,downloads.X-MOOD PLATFORM.example';

  test('accepts the official website host', () {
    expect(
      isApprovedAndroidDownloadUrl(
        'https://X-MOOD PLATFORM.example/downloads/X-MOOD PLATFORM.apk',
        allowed,
      ),
      isTrue,
    );
  });

  test('accepts an explicitly approved alternative distribution host', () {
    expect(
      isApprovedAndroidDownloadUrl(
        'https://downloads.X-MOOD PLATFORM.example/releases/X-MOOD PLATFORM.apk',
        allowed,
      ),
      isTrue,
    );
  });

  test('rejects hosts that are not explicitly allow-listed', () {
    expect(
      isApprovedAndroidDownloadUrl(
        'https://unapproved.example/X-MOOD PLATFORM.apk',
        allowed,
      ),
      isFalse,
    );
  });

  test('rejects non-HTTPS and credential-bearing URLs', () {
    expect(
      isApprovedAndroidDownloadUrl('http://X-MOOD PLATFORM.example/app.apk', allowed),
      isFalse,
    );
    expect(
      isApprovedAndroidDownloadUrl(
        'https://user:password@X-MOOD PLATFORM.example/app.apk',
        allowed,
      ),
      isFalse,
    );
  });

  test('rejects non-standard ports and wildcard host entries', () {
    expect(
      isApprovedAndroidDownloadUrl(
        'https://X-MOOD PLATFORM.example:8443/app.apk',
        allowed,
      ),
      isFalse,
    );
    expect(
      isApprovedAndroidDownloadUrl(
        'https://cdn.X-MOOD PLATFORM.example/app.apk',
        '*.X-MOOD PLATFORM.example',
      ),
      isFalse,
    );
  });
}
