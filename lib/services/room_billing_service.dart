import 'package:cloud_firestore/cloud_firestore.dart';
import 'package:cloud_functions/cloud_functions.dart';

class RoomBillingService {
  final FirebaseFirestore _firestore;
  final FirebaseFunctions _functions;

  RoomBillingService({
    FirebaseFirestore? firestore,
    FirebaseFunctions? functions,
  })  : _firestore = firestore ?? FirebaseFirestore.instance,
        _functions = functions ?? FirebaseFunctions.instance;

  /// Room rental policy mutations are server-authoritative; direct client writes are disabled.
  Future<void> setRoomRentalPolicy({
    required int rentalCost,
    required int durationDays,
  }) async {
    throw UnsupportedError(
      'Room rental policy must be updated via server-authoritative functions.',
    );
  }

  /// Room expiry and freeze transitions are server-authoritative; client writes are disabled.
  Future<void> checkAndProcessExpiredRooms() async {
    throw UnsupportedError(
      'Room expiry and freeze state transitions are enforced server-side.',
    );
  }

  /// Delegates room rental renewal to the atomic, idempotent server callable `renewRoomRental`.
  Future<bool> attemptAutoRenewal(
    String roomId,
    String ownerId,
    int cost, {
    String planId = 'monthly_30d',
    String? requestId,
  }) async {
    final trimmedRoomId = roomId.trim();
    final trimmedOwnerId = ownerId.trim();
    if (trimmedRoomId.isEmpty || trimmedOwnerId.isEmpty || cost <= 0) {
      return false;
    }

    final effectiveRequestId = (requestId != null && requestId.trim().isNotEmpty)
        ? requestId.trim()
        : 'auto_${trimmedRoomId}_${DateTime.now().toUtc().millisecondsSinceEpoch}';

    final callable = _functions.httpsCallable('renewRoomRental');
    final result = await callable.call(<String, dynamic>{
      'roomId': trimmedRoomId,
      'planId': planId,
      'expectedPriceCoins': cost,
      'requestId': effectiveRequestId,
    });

    final data = result.data;
    if (data is Map) {
      return data['renewed'] == true;
    }
    return false;
  }
}
