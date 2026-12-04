import 'package:flutter_test/flutter_test.dart';
import 'package:x_mood_app/policies/android_download_policy.dart';

void main() {
  const official = 'x-mood-platform.example';
  const mirror = 'downloads.x-mood-platform.example';
  const allowed = '$official,$mirror';

  test('accepts an APK on the exact official host', () {
    expect(
      isApprovedAndroidDownloadUrl(
        'https://$official/downloads/x-mood-platform.apk',
        allowed,
      ),
      isTrue,
    );
  });

  test('accepts an explicitly approved mirror and signed query parameters', () {
    expect(
      isApprovedAndroidDownloadUrl(
        'https://$mirror/releases/x-mood-platform.apk?token=short-lived',
        allowed,
      ),
      isTrue,
    );
  });

  test('rejects unapproved hosts and subdomains not explicitly listed', () {
    for (final url in [
      'https://unapproved.example/x-mood-platform.apk',
      'https://cdn.$official/x-mood-platform.apk',
      'https://$official.evil.example/x-mood-platform.apk',
    ]) {
      expect(isApprovedAndroidDownloadUrl(url, allowed), isFalse, reason: url);
    }
  });

  test('rejects non-HTTPS, credentials, whitespace and fragments', () {
    for (final url in [
      'http://$official/app.apk',
      'https://user:password@$official/app.apk',
      ' https://$official/app.apk',
      'https://$official/a b.apk',
      'https://$official/a%20b.apk',
      'https://$official/app.apk?token=one two',
      'https://$official/app.apk#download',
    ]) {
      expect(isApprovedAndroidDownloadUrl(url, allowed), isFalse, reason: url);
    }
  });

  test('rejects non-standard ports and malformed allow-list hostnames', () {
    expect(
      isApprovedAndroidDownloadUrl('https://$official:8443/app.apk', allowed),
      isFalse,
    );
    for (final host in [
      '*.example',
      'x mood.example',
      'bad..example',
      '-bad.example',
      'bad-.example',
      'localhost',
      'example.com/path',
    ]) {
      expect(
        isApprovedAndroidDownloadUrl('https://$official/app.apk', host),
        isFalse,
        reason: host,
      );
    }
  });

  test('rejects non-APK, empty, traversal and encoded path segments', () {
    for (final url in [
      'https://$official/',
      'https://$official/download',
      'https://$official/app.aab',
      'https://$official/a/../app.apk',
      'https://$official/a/%2e%2e/app.apk',
      'https://$official/a%2f..%2fapp.apk',
      'https://$official/a%5c..%5capp.apk',
      'https://$official/a\\..\\app.apk',
      'https://$official/%252e%252e/app.apk',
      'https://$official/a%252f..%252fapp.apk',
      'https://$official/a%255c..%255capp.apk',
      'https://$official/a%2/app.apk',
      'https://$official/a/%00/app.apk',
      'https://$official?next=/app.apk',
    ]) {
      expect(isApprovedAndroidDownloadUrl(url, allowed), isFalse, reason: url);
    }
  });

  test('allows a signed APK URL when only the query contains slashes', () {
    expect(
      isApprovedAndroidDownloadUrl(
        'https://$official/releases/app.apk?token=abc%2Fdef&return=/download',
        allowed,
      ),
      isTrue,
    );
  });
}
