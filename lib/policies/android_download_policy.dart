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

  // Inspect the raw path before Uri normalization: parsing can erase dot segments.
  final authorityStart = value.indexOf('://') + 3;
  final slash = value.indexOf('/', authorityStart);
  final query = value.indexOf('?', authorityStart);
  final fragment = value.indexOf('#', authorityStart);
  var authorityEnd = value.length;
  if (slash >= 0 && slash < authorityEnd) authorityEnd = slash;
  if (query >= 0 && query < authorityEnd) authorityEnd = query;
  if (fragment >= 0 && fragment < authorityEnd) authorityEnd = fragment;
  // A slash occurring only inside the query is not an APK path.
  if (authorityEnd == value.length || value[authorityEnd] != '/') return false;
  final queryStart = value.indexOf('?', authorityEnd);
  final fragmentStart = value.indexOf('#', authorityEnd);
  var pathEnd = value.length;
  if (queryStart >= 0 && queryStart < pathEnd) pathEnd = queryStart;
  if (fragmentStart >= 0 && fragmentStart < pathEnd) pathEnd = fragmentStart;
  final rawSegments = value.substring(authorityEnd + 1, pathEnd).split('/');
  if (rawSegments.isEmpty || rawSegments.any((raw) => raw.isEmpty)) return false;

  final decodedSegments = <String>[];
  try {
    for (final raw in rawSegments) {
      var decoded = raw;
      // Decode repeatedly so double-encoded separators/traversal cannot be
      // interpreted differently by a downstream proxy or browser.
      for (var pass = 0; pass < 5; pass++) {
        final next = Uri.decodeComponent(decoded);
        if (next == '.' ||
            next == '..' ||
            next.contains('/') ||
            next.contains('\\')) {
          return false;
        }
        if (next == decoded) break;
        decoded = next;
      }
      // Any remaining percent escape is too deeply encoded or ambiguous.
      if (decoded.contains('%')) return false;
      decodedSegments.add(decoded);
    }
  } on FormatException {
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
