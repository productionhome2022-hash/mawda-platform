/// Fail-closed allow-list for publicly downloadable, signed Android APK URLs.
///
/// Only exact, owner-approved DNS hostnames are accepted. A URL must use HTTPS,
/// contain no user-info or non-default port, and resolve to an APK path. Query
/// parameters are allowed for short-lived signed distribution URLs.
bool isApprovedAndroidDownloadUrl(String value, String allowedHostsConfig) {
  if (value.isEmpty || value != value.trim()) return false;
  final uri = Uri.tryParse(value);
  if (uri == null ||
      !uri.hasAuthority ||
      uri.scheme.toLowerCase() != 'https' ||
      uri.host.isEmpty ||
      uri.userInfo.isNotEmpty ||
      uri.fragment.isNotEmpty ||
      (uri.hasPort && uri.port != 443)) {
    return false;
  }

  // Parse the original URL text so Uri's dot-segment normalization cannot
  // hide traversal segments before the allow-list decision.
  final rawUrl = RegExp(
    r'^https://([^/?#]+)(/[^?#]*)?(?:\?[^#]*)?$',
    caseSensitive: false,
  ).firstMatch(value);
  if (rawUrl == null) return false;
  final rawPath = rawUrl.group(2);
  if (rawPath == null || rawPath.length < 2) return false;
  final rawSegments = rawPath.substring(1).split('/');
  if (rawSegments.isEmpty || rawSegments.any((raw) => raw.isEmpty)) return false;

  final decodedSegments = <String>[];
  try {
    for (final raw in rawSegments) {
      final decoded = Uri.decodeComponent(raw);
      if (decoded == '.' ||
          decoded == '..' ||
          decoded.contains('/') ||
          decoded.codeUnits.contains(0x5c) ||
          decoded.contains('%') ||
          decoded.codeUnits.any((unit) => unit < 0x20 || unit == 0x7f)) {
        return false;
      }
      decodedSegments.add(decoded);
    }
  } on FormatException {
    return false;
  } on ArgumentError {
    // Uri.decodeComponent reports malformed percent escapes as ArgumentError.
    return false;
  }
  if (decodedSegments.isEmpty ||
      !decodedSegments.last.toLowerCase().endsWith('.apk')) {
    return false;
  }

  final allowedHosts = allowedHostsConfig
      .split(',')
      .map((host) => host.trim().toLowerCase())
      .where(_isApprovedDownloadHost)
      .toSet();

  return allowedHosts.contains(uri.host.toLowerCase());
}

bool _isApprovedDownloadHost(String host) {
  if (host.isEmpty || host.length > 253 || host.contains('*')) return false;
  final labels = host.split('.');
  if (labels.length < 2) return false;
  final labelPattern = RegExp(r'^[a-z0-9](?:[a-z0-9-]*[a-z0-9])?$');
  return labels.every((label) =>
      label.isNotEmpty && label.length <= 63 && labelPattern.hasMatch(label));
}
