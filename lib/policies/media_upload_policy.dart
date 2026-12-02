/// Shared client-side limits for original media uploads.
///
/// Server-side media-intake validation remains authoritative. These limits
/// prevent the UI from accepting files that the server will reject.
class MediaUploadPolicy {
  static const int imageAndGifMaxBytes = 3 * 1024 * 1024;
  static const int audioMaxBytes = 5 * 1024 * 1024;
  static const int originalVideoMaxBytes = 25 * 1024 * 1024;
  static const int safeVideoDerivativeMaxBytes = 15 * 1024 * 1024;
  static const int ownerPdfMaxBytes = 20 * 1024 * 1024;

  static int maxOriginalUploadBytesForContentType(String contentType) {
    final normalized = contentType.trim().toLowerCase();
    if (normalized.startsWith('image/')) return imageAndGifMaxBytes;
    if (normalized.startsWith('audio/')) return audioMaxBytes;
    if (normalized == 'video/mp4') return originalVideoMaxBytes;
    if (normalized == 'application/pdf') return ownerPdfMaxBytes;
    throw const FormatException('نوع الملف غير مدعوم.');
  }
}
