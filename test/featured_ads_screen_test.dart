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
    expect(find.textContaining('مكافآت المشاهدة غير مفعلة'), findsOneWidget);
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
