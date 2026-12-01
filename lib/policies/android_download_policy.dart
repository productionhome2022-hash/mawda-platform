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

  final segments = uri.pathSegments;
  if (segments.isEmpty ||
      segments.any((segment) =>
          segment.isEmpty ||
          segment == '.' ||
          segment == '..' ||
          segment.contains('/') ||
          segment.contains('\\')) ||
      !segments.last.toLowerCase().endsWith('.apk')) {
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
