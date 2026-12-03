import '../services/xmood_platform_hub_service.dart';
import '../widgets/language_switcher_button.dart';
import 'package:cloud_functions/cloud_functions.dart';
import 'package:firebase_auth/firebase_auth.dart';
import 'package:flutter/material.dart';
import '../services/auth_service.dart';
import 'login_screen.dart';
import 'main_user_screen.dart';
import 'guest_session_screen.dart';
import 'owner_mfa_enrollment_screen.dart';
import 'privacy_acknowledgement_screen.dart';
import '../privacy_policy.dart';
import '../widgets/member_activity_meter.dart';

class AuthGate extends StatelessWidget {
  AuthGate({super.key});
  final AuthService _auth = AuthService();

  @override
  Widget build(BuildContext context) => StreamBuilder<User?>(
    stream: _auth.authStateChanges,
    builder: (context, snapshot) {
      if (snapshot.connectionState == ConnectionState.waiting) {
        return const Scaffold(body: Center(child: CircularProgressIndicator()));
      }
      final user = snapshot.data;
      if (user == null) return const LoginScreen();
      if (user.isAnonymous) {
        return _PrivacyAcknowledgementGate(userId: user.uid, actorType: 'guest');
      }
      if (!user.emailVerified) return const _EmailVerificationScreen();
      return _PrivacyAcknowledgementGate(userId: user.uid, actorType: 'member');
    },
  );
}

class _PrivacyAcknowledgementGate extends StatefulWidget {
  const _PrivacyAcknowledgementGate({required this.userId, required this.actorType});
  final String userId;
  final String actorType;

  @override
  State<_PrivacyAcknowledgementGate> createState() =>
      _PrivacyAcknowledgementGateState();
}

class _PrivacyAcknowledgementGateState
    extends State<_PrivacyAcknowledgementGate> {
  final AuthService _auth = AuthService();
  late Future<bool> _status;
  bool _saving = false;
  String? _error;

  @override
  void initState() {
    super.initState();
    _status = _loadStatus();
  }

  Future<bool> _loadStatus() async {
    final response = await FirebaseFunctions.instance
        .httpsCallable('getPrivacyAcknowledgementStatus')
        .call();
    final data = Map<String, dynamic>.from(response.data as Map);
    return data['acknowledged'] == true &&
        data['policyVersion'] == x_moodPrivacyPolicyVersion &&
        data['policyHash'] == x_moodPrivacyPolicyHash;
  }

  Future<void> _accept() async {
    if (_saving) return;
    setState(() {
      _saving = true;
      _error = null;
    });
    try {
      final locale = Localizations.localeOf(context).languageCode;
      await FirebaseFunctions.instance
          .httpsCallable('recordPrivacyAcknowledgement')
          .call({
        'policyVersion': x_moodPrivacyPolicyVersion,
        'policyHash': x_moodPrivacyPolicyHash,
        'locale': ['ar', 'en', 'fr', 'es'].contains(locale) ? locale : 'ar',
        'actorType': widget.actorType,
        'appVersion': x_moodAppVersion,
      });
      if (!mounted) return;
      setState(() => _status = Future<bool>.value(true));
    } on FirebaseFunctionsException catch (error) {
      if (mounted) setState(() => _error = error.message ?? 'تعذر حفظ الإقرار.');
    } catch (_) {
      if (mounted) setState(() => _error = 'تعذر حفظ الإقرار. تحقق من الاتصال وحاول مجدداً.');
    } finally {
      if (mounted) setState(() => _saving = false);
    }
  }

  @override
  Widget build(BuildContext context) => FutureBuilder<bool>(
        future: _status,
        builder: (context, snapshot) {
          if (snapshot.connectionState == ConnectionState.waiting) {
            return const Scaffold(
              body: Center(child: CircularProgressIndicator()),
            );
          }
          if (snapshot.hasError) {
            final error = snapshot.error;
            final diagnostic = error is FirebaseFunctionsException
                ? 'رمز التشخيص: ${error.code}'
                : error is FirebaseException
                    ? 'رمز التشخيص: ${error.code}'
                    : 'رمز التشخيص: PRIVACY_STATUS_UNAVAILABLE';
            final explanation = error is FirebaseFunctionsException
                ? (error.message ?? 'تعذر الوصول إلى خدمة الخصوصية.')
                : 'تعذر الوصول إلى خدمة الخصوصية.';
            return Scaffold(
              body: Center(
                child: Padding(
                  padding: const EdgeInsets.all(24),
                  child: Column(
                    mainAxisSize: MainAxisSize.min,
                    children: [
            const Align(alignment: AlignmentDirectional.centerEnd, child: LanguageSwitcherButton()),
                      const Icon(Icons.privacy_tip_outlined, size: 48),
                      const SizedBox(height: 12),
                      const Text(
                        'لم نتمكن من التحقق من إقرار الخصوصية. لن نفتح المحتوى المحمي قبل نجاح التحقق.',
                        textAlign: TextAlign.center,
                      ),
                      const SizedBox(height: 8),
                      Text(explanation, textAlign: TextAlign.center),
                      const SizedBox(height: 8),
                      SelectableText(diagnostic),
                      const SizedBox(height: 12),
                      FilledButton(
                        onPressed: () => setState(() => _status = _loadStatus()),
                        child: const Text('إعادة المحاولة'),
                      ),
                      TextButton(
                        onPressed: () => _auth.signOut(),
                        child: const Text('العودة إلى شاشة الدخول'),
                      ),
                    ],
                  ),
                ),
              ),
            );
          }
          if (snapshot.data == true) {
            return widget.actorType == 'guest'
                ? const GuestSessionScreen()
                : _OwnerMfaGate(
                    child: MemberActivityMeter(child: MainUserScreen(userId: widget.userId)),
                  );
          }
          return PrivacyAcknowledgementScreen(
            busy: _saving,
            error: _error,
            onAccepted: _accept,
          );
        },
      );
}

class _EmailVerificationScreen extends StatefulWidget {
  const _EmailVerificationScreen();
  @override
  State<_EmailVerificationScreen> createState() => _EmailVerificationScreenState();
}

class _EmailVerificationScreenState extends State<_EmailVerificationScreen> {
  final AuthService _auth = AuthService();
  bool _busy = false;
  String? _message;

  Future<void> _refresh() async {
    setState(() => _busy = true);
    try {
      await _auth.reloadCurrentUser();
      if (mounted) setState(() => _message = _auth.currentUser?.emailVerified == true
        ? 'تم التحقق. جارٍ تحديث حالة الدخول.'
        : 'لم يظهر التحقق بعد. افتح رابط البريد ثم أعد المحاولة.');
    } catch (_) {
      if (mounted) setState(() => _message = 'تعذر تحديث الحالة. حاول مجدداً.');
    } finally {
      if (mounted) setState(() => _busy = false);
    }
  }

  Future<void> _resend() async {
    setState(() => _busy = true);
    try {
      await _auth.sendEmailVerification();
      if (mounted) setState(() => _message = 'أعدنا إرسال رسالة التحقق.');
    } on FirebaseAuthException catch (e) {
      if (mounted) setState(() => _message = e.message ?? 'تعذر إرسال الرسالة.');
    } finally {
      if (mounted) setState(() => _busy = false);
    }
  }

  @override
  Widget build(BuildContext context) => Scaffold(
    appBar: AppBar(title: const Text('تأكيد البريد الإلكتروني'),
      actions: [IconButton(onPressed: _auth.signOut, icon: const Icon(Icons.logout))]),
    body: Center(child: Padding(padding: const EdgeInsets.all(24),
      child: Column(mainAxisSize: MainAxisSize.min, children: [
        const Icon(Icons.mark_email_unread_outlined, size: 64),
        const SizedBox(height: 16),
        const Text(
          'تحقق من صندوق الوارد (Inbox) ومجلد الرسائل غير المرغوب فيها (Spam/Junk). إذا وجدت رسالة X-Mood-Platform في Spam، انقلها إلى Inbox أو أضف المرسل إلى جهات الاتصال الموثوقة إن كان مزود بريدك يتيح ذلك، ثم افتح رابط التحقق.',
          textAlign: TextAlign.center,
        ),
        if (_message != null) ...[const SizedBox(height: 12), Text(_message!, textAlign: TextAlign.center)],
        const SizedBox(height: 20),
        FilledButton(onPressed: _busy ? null : _refresh, child: const Text('لقد تحققت، تحديث الحالة')),
        TextButton(onPressed: _busy ? null : _resend, child: const Text('إعادة إرسال رسالة التحقق')),
      ]),
    )),
  );
}


/// The owner cannot enter the member/owner app until at least one MFA factor
/// is enrolled. Enrollment ends the current first-factor session; the next
/// sign-in must resolve the second factor before server owner callables work.
class _OwnerMfaGate extends StatefulWidget {
  const _OwnerMfaGate({required this.child});
  final Widget child;

  @override
  State<_OwnerMfaGate> createState() => _OwnerMfaGateState();
}

class _OwnerMfaGateState extends State<_OwnerMfaGate> {
  late Future<bool> _requireEnrollment;

  @override
  void initState() {
    super.initState();
    _requireEnrollment = _needsOwnerMfaEnrollment();
  }

  Future<bool> _needsOwnerMfaEnrollment() async {
    final user = FirebaseAuth.instance.currentUser;
    if (user == null) return false;
    final token = await user.getIdTokenResult(true);
    if (token.claims?['platformOwner'] != true ||
        token.claims?['platformOwnerUid'] != user.uid) {
      return false;
    }
    final factors = await user.multiFactor.getEnrolledFactors();
    return factors.isEmpty;
  }

  @override
  Widget build(BuildContext context) => FutureBuilder<bool>(
        future: _requireEnrollment,
        builder: (context, snapshot) {
          if (snapshot.connectionState == ConnectionState.waiting) {
            return const Scaffold(
              body: Center(child: CircularProgressIndicator()),
            );
          }
          if (snapshot.hasError) {
            return Scaffold(
              body: Center(
                child: Padding(
                  padding: const EdgeInsets.all(24),
                  child: Column(
                    mainAxisSize: MainAxisSize.min,
                    children: [
                      const Text(
                        'تعذر التحقق من إعداد MFA لحساب المالك. لن نفتح لوحة Super Admin قبل نجاح الفحص.',
                        textAlign: TextAlign.center,
                      ),
                      const SizedBox(height: 12),
                      FilledButton(
                        onPressed: () => setState(
                          () => _requireEnrollment = _needsOwnerMfaEnrollment(),
                        ),
                        child: const Text('إعادة المحاولة'),
                      ),
                      TextButton(
                        onPressed: () => AuthService().signOut(),
                        child: const Text('تسجيل الخروج'),
                      ),
                    ],
                  ),
                ),
              ),
            );
          }
          if (snapshot.data == true) {
            return const OwnerMfaEnrollmentScreen();
          }
          return widget.child;
        },
      );
}
