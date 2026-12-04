import 'package:flutter_test/flutter_test.dart';
import 'package:x_mood_app/policies/android_download_policy.dart';

void main() {
  const allowed = 'x-mood-platform.example,downloads.x-mood-platform.example';

  test('accepts the official website host', () {
    expect(
      isApprovedAndroidDownloadUrl(
        'https://x-mood-platform.example/downloads/X-MOOD PLATFORM.apk',
        allowed,
      ),
      isTrue,
    );
  });

  test('accepts an explicitly approved alternative distribution host', () {
    expect(
      isApprovedAndroidDownloadUrl(
        'https://downloads.x-mood-platform.example/releases/X-MOOD PLATFORM.apk',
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
      isApprovedAndroidDownloadUrl('http://x-mood-platform.example/app.apk', allowed),
      isFalse,
    );
    expect(
      isApprovedAndroidDownloadUrl(
        'https://user:password@x-mood-platform.example/app.apk',
        allowed,
      ),
      isFalse,
    );
  });

  test('rejects non-standard ports and wildcard host entries', () {
    expect(
      isApprovedAndroidDownloadUrl(
        'https://x-mood-platform.example:8443/app.apk',
        allowed,
      ),
      isFalse,
    );
    expect(
      isApprovedAndroidDownloadUrl(
        'https://cdn.x-mood-platform.example/app.apk',
        '*.x-mood-platform.example',
      ),
      isFalse,
    );
  });
}
