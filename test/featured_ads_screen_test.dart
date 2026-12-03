import '../lib/services/app_language_service.dart';
import 'package:flutter/material.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:x_mood_app/screens/featured_ads_screen.dart';

void main() {
  testWidgets('featured ads use a separate non-geographic showcase with an honest empty state', (tester) async {
    await tester.pumpWidget(const MaterialApp(home: FeaturedAdsScreen()));

    expect(find.text('الإعلانات التجارية المميزة'), findsOneWidget);
    expect(find.textContaining('ترتيب العرض والأولوية والتنوع'), findsOneWidget);
    expect(find.text('لا يوجد تصفح جغرافي في هذا القسم.'), findsOneWidget);
    expect(find.text('عرض الإعلانات المميزة'), findsOneWidget);
    expect(find.text('سوريا'), findsNothing);
    expect(find.text('لبنان وفلسطين'), findsNothing);
  });


  testWidgets('text-only featured player renders approved copy without a media URL', (tester) async {
    await tester.pumpWidget(
      MaterialApp(
        home: FeaturedAdPlayerScreen(
          sessionId: '11111111-1111-4111-8111-111111111111',
          mediaUrl: '',
          creativeType: 'text',
          title: 'عنوان الحملة النصية',
          sponsorLabel: 'الراعي المعتمد',
          body: 'نص الإعلان المعتمد للعرض داخل المنصة.',
        ),
      ),
    );

    expect(find.text('عنوان الحملة النصية'), findsOneWidget);
    expect(find.text('الراعي المعتمد'), findsOneWidget);
    expect(find.text('نص الإعلان المعتمد للعرض داخل المنصة.'), findsOneWidget);
    expect(find.text('إنهاء المعاينة'), findsOneWidget);
    expect(find.text('إلغاء الجلسة'), findsOneWidget);
    expect(find.byType(Image), findsNothing);
    expect(find.textContaining('تُحتسب مكافآت المشاهدة وفق تحقق الخادم المستقل'), findsOneWidget);
  });

  test('featured completion notice reflects only the server settlement result', () {
    expect(
      featuredAdCompletionNotice({'rewarded': true, 'amountCoins': 7}),
      'تم تأكيد المشاهدة وإضافة 7 كوين إلى محفظتك.',
    );
    expect(
      featuredAdCompletionNotice({'rewarded': true, 'amountCoins': 0}),
      'تم تأكيد أهلية المشاهدة خادمياً. راجع سجل المكافآت للتفاصيل.',
    );
    expect(
      featuredAdCompletionNotice({'rewarded': false, 'amountCoins': 0, 'reason': 'session_expired'}),
      'انتهت جلسة العرض دون مكافأة؛ لا تُمنح المكافأة إلا بعد التحقق الخادمي.',
    );
  });

  testWidgets('featured player returns the server completion result to its caller', (tester) async {
    const sessionId = '11111111-1111-4111-8111-111111111111';
    Map<String, dynamic>? completionResult;
    var completionCalls = 0;

    await tester.pumpWidget(
      MaterialApp(
        home: Builder(
          builder: (context) => Scaffold(
            body: Center(
              child: TextButton(
                onPressed: () async {
                  completionResult = await Navigator.of(context).push<Map<String, dynamic>>(
                    MaterialPageRoute<Map<String, dynamic>>(
                      builder: (_) => FeaturedAdPlayerScreen(
                        sessionId: sessionId,
                        mediaUrl: '',
                        creativeType: 'text',
                        title: 'عنوان تجريبي',
                        sponsorLabel: 'راعٍ تجريبي',
                        body: 'محتوى تجريبي',
                        completeSession: (value) async {
                          expect(value, sessionId);
                          completionCalls += 1;
                          return {
                            'rewarded': true,
                            'amountCoins': 7,
                            'ledgerId': 'featured_ad_reward_$sessionId',
                          };
                        },
                      ),
                    ),
                  );
                },
                child: const Text('فتح المشغل التجريبي'),
              ),
            ),
          ),
        ),
      ),
    );

    await tester.tap(find.text('فتح المشغل التجريبي'));
    await tester.pumpAndSettle();
    await tester.tap(find.text('إنهاء المعاينة'));
    await tester.pumpAndSettle();

    expect(completionCalls, 1);
    expect(completionResult?['rewarded'], true);
    expect(completionResult?['amountCoins'], 7);
    expect(completionResult?['ledgerId'], 'featured_ad_reward_$sessionId');
  });

  testWidgets('featured reward page does not promise a reward for opening the screen', (tester) async {
    await tester.pumpWidget(const MaterialApp(home: FeaturedAdRewardsScreen()));

    expect(find.text('استحقاق المشاهدة'), findsOneWidget);
    expect(
      find.textContaining('فتح الشاشة أو معاينة الإعلان أو انتهاء المؤقت المحلي لا يمنح مكافأة'),
      findsOneWidget,
    );
    expect(find.textContaining('قيمة المكافأة والمدة والميزانية وحدود التكرار'), findsOneWidget);
    expect(find.textContaining('يحددها المالك وتتحقق منها الخدمة خادمياً'), findsOneWidget);
    expect(find.textContaining('لا توجد قيمة أو حصة يومية مفعلة'), findsOneWidget);
    expect(find.textContaining('سجل المحفظة المركزي'), findsOneWidget);
  });
}
