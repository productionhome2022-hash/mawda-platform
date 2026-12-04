import 'package:flutter_test/flutter_test.dart';

import '../../lib/policies/media_upload_policy.dart';

void main() {
  group('MediaUploadPolicy', () {
    test('uses the approved original-upload byte limits', () {
      expect(MediaUploadPolicy.maxOriginalUploadBytesForContentType('image/jpeg'), 3145728);
      expect(MediaUploadPolicy.maxOriginalUploadBytesForContentType('image/gif'), 3145728);
      expect(MediaUploadPolicy.maxOriginalUploadBytesForContentType('audio/mp4'), 5242880);
      expect(MediaUploadPolicy.maxOriginalUploadBytesForContentType('video/mp4'), 26214400);
      expect(MediaUploadPolicy.maxOriginalUploadBytesForContentType('application/pdf'), 20971520);
    });

    test('keeps the derived-video ceiling distinct from the original upload ceiling', () {
      expect(MediaUploadPolicy.safeVideoDerivativeMaxBytes, 15728640);
      expect(MediaUploadPolicy.originalVideoMaxBytes, 26214400);
    });

    test('rejects unsupported upload content types', () {
      expect(
        () => MediaUploadPolicy.maxOriginalUploadBytesForContentType('text/plain'),
        throwsFormatException,
      );
    });
  });
}
