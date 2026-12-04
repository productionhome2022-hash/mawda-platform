import '../widgets/x_mood_sticker_widgets.dart';
import '../widgets/language_switcher_button.dart';
import '../services/xmood_platform_hub_service.dart';
import '../widgets/platform_stream_header.dart';
import 'dart:async';

import 'package:flutter/material.dart';
import 'package:cloud_functions/cloud_functions.dart';
import 'package:flutter/foundation.dart' show kIsWeb;
import 'package:file_picker/file_picker.dart';
import 'package:image_picker/image_picker.dart';
import 'package:url_launcher/url_launcher.dart';
import 'package:uuid/uuid.dart';
import '../services/member_media_upload_service.dart';
import '../widgets/mawdda_sticker_widgets.dart';
import '../widgets/chat_audio_controls.dart';
import '../services/super_admin_security_service.dart';
import 'room_events_screen.dart';
import 'x_mood_call_screen.dart';

class ChatRoomScreen extends StatefulWidget {
  final String chatId;
  final String currentUserId;
  final bool isPublicRoom;
  final bool isSuperAdmin;
  final bool isRoomOwner;
  final bool isModerator;
  final String? peerName;

  const ChatRoomScreen({
    Key? key,
    required this.chatId,
    required this.currentUserId,
    this.isPublicRoom = true,
    this.isSuperAdmin = false,
    this.isRoomOwner = false,
    this.isModerator = false,
    this.peerName,
  }) : super(key: key);

  @override
  State<ChatRoomScreen> createState() => _ChatRoomScreenState();
}

class _ChatRoomScreenState extends State<ChatRoomScreen> {

  Future?> showMawddaStickerPicker(BuildContext context) async {
    return null;
  }

  Widget MawddaStickerMessage(dynamic stickerData, {Key? key}) {
    return const SizedBox.shrink();
  }

  final TextEditingController _messageController = TextEditingController();
  final SuperAdminSecurityService _service = SuperAdminSecurityService();
  final ImagePicker _imagePicker = ImagePicker();
  final MemberMediaUploadService _mediaService = MemberMediaUploadService();
  final Map<String, ({Future<String?> future, DateTime expiresAt})> _attachmentUrlFutures = {};
  late Future<List<Map<String, dynamic>>> _messagesFuture;
  bool _sending = false;
  bool _refreshing = false;
  Timer? _refreshTimer;
  Timer? _callCheckTimer;
  String? _promptedIncomingCallId;
  bool _showingIncomingCall = false;

  @override
  void initState() {
    super.initState();
    _messagesFuture = _service.getRoomMessages(widget.chatId);
    _callCheckTimer = Timer.periodic(const Duration(seconds: 2), (_) => _checkIncomingRoomCall());
    _refreshTimer = Timer.periodic(const Duration(seconds: 8), (_) {
      if (mounted && !_sending) _reloadMessages();
    });
  }

  @override
  void dispose() {
    _refreshTimer?.cancel();
    _callCheckTimer?.cancel();
    _messageController.dispose();
    _mediaService.close();
    super.dispose();
  }



  Future<void> _checkIncomingRoomCall() async {
    if (!mounted || _showingIncomingCall) return;
    try {
      final response = await FirebaseFunctions.instance
          .httpsCallable('getActiveCall').call();
      final call = Map<String, dynamic>.from(response.data as Map);
      final acceptedUids = (call['acceptedUids'] as List<dynamic>? ?? const []).whereType<String>();
      final rejectedUids = (call['rejectedUids'] as List<dynamic>? ?? const []).whereType<String>();
      if (call['active'] != true || !['ringing', 'accepted'].contains(call['status']) ||
          acceptedUids.contains(widget.currentUserId) || rejectedUids.contains(widget.currentUserId) ||
          call['callerUid'] == widget.currentUserId ||
          call['scope'] != 'room' || call['targetId'] != widget.chatId) return;
      final callId = call['callId'] as String?;
      if (callId == null || callId.isEmpty || _promptedIncomingCallId == callId) return;
      _promptedIncomingCallId = callId;
      _showingIncomingCall = true;
      final mode = call['mode'] == 'video' ? 'video' : 'audio';
      final accepted = await showDialog<bool>(
        context: context,
        barrierDismissible: false,
        builder: (dialogContext) => AlertDialog(
          title: Text(mode == 'video' ? 'مكالمة مرئية جماعية واردة' : 'مكالمة صوتية جماعية واردة'),
          content: const Text('بدأ أحد أعضاء الغرفة مكالمة جماعية. هل تريد الانضمام؟'),
          actions: [
            TextButton(
              onPressed: () => Navigator.pop(dialogContext, false),
              child: const Text('رفض'),
            ),
            FilledButton.icon(
              onPressed: () => Navigator.pop(dialogContext, true),
              icon: const Icon(Icons.call),
              label: const Text('انضمام'),
            ),
          ],
        ),
      );
      if (!mounted) return;
      await FirebaseFunctions.instance.httpsCallable('respondToCall').call({
        'callId': callId,
        'response': accepted == true ? 'accept' : 'reject',
      });
      if (accepted == true && mounted) {
        await Navigator.of(context).push(MaterialPageRoute(
          builder: (_) => x_moodCallScreen(
            callId: callId,
            scope: 'room',
            targetId: widget.chatId,
            mode: mode,
            currentUserId: widget.currentUserId,
            outgoing: false,
          ),
        ));
      }
    } catch (_) {
      // Expired or already-answered invitations are ignored and polled again.
    } finally {
      _showingIncomingCall = false;
      _promptedIncomingCallId = null;
    }
  }

  Future<void> _openRoomCall(String mode) async {
    await Navigator.of(context).push(MaterialPageRoute(
      builder: (_) => x_moodCallScreen(
        callId: const Uuid().v4(),
        scope: 'room',
        targetId: widget.chatId,
        mode: mode,
        currentUserId: widget.currentUserId,
        outgoing: true,
      ),
    ));
  }

  Future<void> _reloadMessages() async {
    if (!mounted || _refreshing) return;
    setState(() => _refreshing = true);
    try {
      final next = _service.getRoomMessages(widget.chatId);
      setState(() => _messagesFuture = next);
      await next;
    } finally {
      if (mounted) setState(() => _refreshing = false);
    }
  }

  Future<void> _sendMessage() async {
    final content = _messageController.text.trim();
    if (content.isEmpty || _sending) return;

    setState(() => _sending = true);
    try {
      await _service.sendRoomMessage(
        roomId: widget.chatId,
        content: content,
        clientMessageId: DateTime.now().microsecondsSinceEpoch.toString(),
      );
      if (!mounted) return;
      _messageController.clear();
      _reloadMessages();
    } catch (error) {
      if (!mounted) return;
      ScaffoldMessenger.of(context).showSnackBar(
        const SnackBar(content: Text('تعذر إرسال الرسالة. تحقق من عضويتك واتصالك ثم حاول مجدداً.')),
      );
    } finally {
      if (mounted) setState(() => _sending = false);
    }
  }

  Future<void> _pickAndSendImage() async {
    if (_sending) return;
    final file = await _imagePicker.pickImage(
      source: ImageSource.gallery,
      imageQuality: 90,
      maxWidth: 2048,
      maxHeight: 2048,
    );
    if (file == null || !mounted) return;
    setState(() => _sending = true);
    try {
      final mediaId = await _mediaService.uploadImage(file: file, purpose: 'room');
      await _mediaService.sendChatImageAttachment(
        scope: 'room',
        roomId: widget.chatId,
        mediaId: mediaId,
        clientMessageId: 'roomimg_${DateTime.now().microsecondsSinceEpoch}',
      );
      if (!mounted) return;
      await _reloadMessages();
      ScaffoldMessenger.of(context).showSnackBar(
        const SnackBar(content: Text('أُرسلت الصورة بعد اجتياز فحص الأمان.')),
      );
    } catch (error) {
      if (!mounted) return;
      ScaffoldMessenger.of(context).showSnackBar(
        SnackBar(content: Text('تعذر إرسال الصورة: $error')),
      );
    } finally {
      if (mounted) setState(() => _sending = false);
    }
  }

  Future<void> _pickAndSendSticker() async {
    if (_sending) return;
    final selected = await showMawddaStickerPicker(context: context, service: _mediaService);
    if (selected == null || !mounted) return;
    setState(() => _sending = true);
    try {
      await _mediaService.sendStickerMessage(
        scope: 'room', targetId: widget.chatId,
        packId: selected['packId'] as String,
        stickerId: selected['stickerId'] as String,
        clientMessageId: const Uuid().v4(),
      );
      if (mounted) await _reloadMessages();
    } catch (error) {
      if (mounted) ScaffoldMessenger.of(context).showSnackBar(
        SnackBar(content: Text('تعذر إرسال الملصق: $error')),
      );
    } finally {
      if (mounted) setState(() => _sending = false);
    }
  }

  Future<void> _pickAndSendAttachment() async {
    if (_sending) return;
    final picked = await FilePicker.platform.pickFiles(
      type: FileType.custom,
      allowedExtensions: [
        'jpg', 'jpeg', 'png', 'webp', 'gif',
        'mp3', 'm4a', 'ogg', 'wav', 'mp4',
      ],
      allowMultiple: false,
      withData: kIsWeb,
    );
    if (picked == null || picked.files.isEmpty || !mounted) return;
    final selected = picked.files.single;
    final path = selected.path;
    final XFile? selectedFile = path != null && path.isNotEmpty
        ? XFile(path, name: selected.name)
        : selected.bytes != null
            ? XFile.fromData(selected.bytes!, name: selected.name)
            : null;
    if (selectedFile == null) {
      ScaffoldMessenger.of(context).showSnackBar(
        const SnackBar(content: Text('تعذر الوصول إلى الملف المحدد على هذا الجهاز.')),
      );
      return;
    }
    setState(() => _sending = true);
    try {
      final mediaId = await _mediaService.uploadChatAttachment(
        file: selectedFile,
        scope: 'room',
      );
      await _mediaService.sendChatMediaAttachment(
        scope: 'room',
        roomId: widget.chatId,
        mediaId: mediaId,
        clientMessageId: const Uuid().v4(),
      );
      if (!mounted) return;
      await _reloadMessages();
      ScaffoldMessenger.of(context).showSnackBar(
        const SnackBar(content: Text('تم إرسال المرفق بعد الفحص والمعالجة الآمنة.')),
      );
    } catch (error) {
      if (!mounted) return;
      ScaffoldMessenger.of(context).showSnackBar(
        SnackBar(content: Text('تعذر إرسال المرفق: $error')),
      );
    } finally {
      if (mounted) setState(() => _sending = false);
    }
  }

  Future<void> _saveAttachmentWithMediaSaver(Map<String, dynamic> message) async {
    final mediaId = message['mediaId'] as String? ?? '';
    final messageId = message['messageId'] as String? ?? '';
    if (mediaId.isEmpty || messageId.isEmpty) return;
    try {
      await _mediaService.saveMediaWithMediaSaver(
        scope: 'room',
        roomId: widget.chatId,
        mediaId: mediaId,
        messageId: messageId,
        suggestedName: 'x_mood_room_media',
      );
      if (!mounted) return;
      ScaffoldMessenger.of(context).showSnackBar(
        const SnackBar(content: Text('تم حفظ الوسيط محلياً عبر X-Mood-Platform Media Saver.')),
      );
    } on FirebaseFunctionsException catch (error) {
      if (!mounted) return;
      ScaffoldMessenger.of(context).showSnackBar(
        SnackBar(content: Text(error.message ?? 'لا يوجد استحقاق Media Saver فعال.')),
      );
    } catch (_) {
      if (!mounted) return;
      ScaffoldMessenger.of(context).showSnackBar(
        const SnackBar(content: Text('تعذر حفظ الوسيط محلياً.')),
      );
    }
  }

  Future<void> _openAttachment(String url) async {
    final opened = await launchUrl(Uri.parse(url), mode: LaunchMode.externalApplication);
    if (!opened && mounted) {
      ScaffoldMessenger.of(context).showSnackBar(
        const SnackBar(content: Text('تعذر فتح المرفق على هذا الجهاز.')),
      );
    }
  }

  Future<String?> _attachmentUrl(Map<String, dynamic> message) {
    final mediaId = message['mediaId'] as String? ?? '';
    final messageId = message['messageId'] as String? ?? '';
    final key = '$messageId:$mediaId';
    final cached = _attachmentUrlFutures[key];
    if (cached != null && cached.expiresAt.isAfter(DateTime.now())) {
      return cached.future;
    }
    final future = () async {
      if (mediaId.isEmpty || messageId.isEmpty) return null;
      try {
        return await _mediaService.getChatMediaAttachmentUrl(
          scope: 'room', roomId: widget.chatId,
          messageId: messageId, mediaId: mediaId,
        );
      } catch (_) {
        return null;
      }
    }();
    _attachmentUrlFutures[key] = (
      future: future,
      expiresAt: DateTime.now().add(const Duration(seconds: 100)),
    );
    return future;
  }

  Future<void> _deleteMessage(String messageId) async {
    final action = await showDialog<String>(
      context: context,
      builder: (dialogContext) => AlertDialog(
        title: const Text('خيارات حذف الوسيط'),
        content: const Text('اختر أين تريد إزالة الوسيط.'),
        actions: [
          TextButton(
            onPressed: () => Navigator.pop(dialogContext),
            child: const Text('إلغاء'),
          ),
          TextButton(
            onPressed: () => Navigator.pop(dialogContext, 'me'),
            child: const Text('الحذف لدي'),
          ),
          FilledButton(
            onPressed: () => Navigator.pop(dialogContext, 'everyone'),
            child: const Text('الحذف لدى الجميع'),
          ),
        ],
      ),
    );
    if (action == null || !mounted) return;

    try {
      if (action == 'me') {
        await _service.deleteRoomMessageForMe(
          roomId: widget.chatId,
          messageId: messageId,
        );
      } else {
        await _service.deleteRoomMessage(
          roomId: widget.chatId,
          messageId: messageId,
        );
      }
      if (mounted) _reloadMessages();
    } catch (_) {
      if (!mounted) return;
      ScaffoldMessenger.of(context).showSnackBar(
        const SnackBar(content: Text('لم يُسمح بالحذف أو تعذر إتمام العملية.')),
      );
    }
  }

  Future<void> _openLiveStream(String rawUrl) async {
    final uri = Uri.tryParse(rawUrl);
    if (uri == null || uri.scheme != 'https') return;
    final opened = await launchUrl(uri, mode: LaunchMode.externalApplication);
    if (!opened && mounted) {
      ScaffoldMessenger.of(context).showSnackBar(
        const SnackBar(content: Text('تعذر فتح رابط البث في التطبيق أو المتصفح الخارجي.')),
      );
    }
  }

  Widget _liveStreamCard(Map<String, dynamic> message) {
    final stream = Map<String, dynamic>.from(message['liveStream'] as Map);
    final url = stream['url'] as String? ?? '';
    final title = stream['title'] as String? ?? 'بث مباشر من مالك X-Mood-Platform';
    final description = stream['description'] as String? ?? '';
    final host = stream['hostname'] as String? ?? '';
    return Card(
      margin: const EdgeInsets.only(top: 8),
      child: Padding(
        padding: const EdgeInsets.all(12),
        child: Column(crossAxisAlignment: CrossAxisAlignment.start, children: [
            const Align(alignment: AlignmentDirectional.centerEnd, child: LanguageSwitcherButton()),
            PlatformStreamHeader(
              title: XMoodPlatformHubService.callChannelTitle(CallChannelKind.directCall),
              subtitle: XMoodPlatformHubService.callChannelTitle(CallChannelKind.groupRoomCall),
            ),
          const Row(children: [
            Icon(Icons.live_tv_outlined), SizedBox(width: 8),
            Text('بث مباشر من إدارة X-Mood-Platform', style: TextStyle(fontWeight: FontWeight.bold)),
          ]),
          const SizedBox(height: 8),
          Text(title, style: Theme.of(context).textTheme.titleMedium),
          if (description.isNotEmpty) Text(description),
          if (host.isNotEmpty) Text(host, style: Theme.of(context).textTheme.labelSmall),
          const SizedBox(height: 8),
          const Text('يُفتح البث من المصدر الأصلي؛ قد لا تسمح بعض المنصات بالتشغيل المضمّن داخل X-Mood-Platform.'),
          const SizedBox(height: 8),
          FilledButton.icon(
            onPressed: url.isEmpty ? null : () => _openLiveStream(url),
            icon: const Icon(Icons.open_in_new),
            label: const Text('فتح البث من المصدر الرسمي'),
          ),
        ]),
      ),
    );
  }

  @override
  Widget build(BuildContext context) {
    final roomTitle = widget.peerName ??
        (widget.isPublicRoom ? 'الغرفة العامة' : 'الغرفة الخاصة');

    return Scaffold(
      appBar: AppBar(
        title: Text(roomTitle),
        actions: [
          IconButton(
            tooltip: 'مكالمة صوتية جماعية',
            onPressed: () => _openRoomCall('audio'),
            icon: const Icon(Icons.call_outlined),
          ),
          IconButton(
            tooltip: 'مكالمة مرئية جماعية',
            onPressed: () => _openRoomCall('video'),
            icon: const Icon(Icons.videocam_outlined),
          ),
          IconButton(
            tooltip: 'أحداث الغرفة',
            onPressed: () => Navigator.of(context).push(
              MaterialPageRoute(
                builder: (_) => RoomEventsScreen(
                  roomId: widget.chatId,
                  canManageEvents: widget.isRoomOwner || widget.isSuperAdmin,
                ),
              ),
            ),
            icon: const Icon(Icons.event_available_outlined),
          ),
          IconButton(
            tooltip: 'تحديث الرسائل',
            onPressed: _reloadMessages,
            icon: const Icon(Icons.refresh),
          ),
        ],
      ),
      body: Column(
        children: [
          Expanded(
            child: FutureBuilder<List<Map<String, dynamic>>>(
              future: _messagesFuture,
              builder: (context, snapshot) {
                if (snapshot.connectionState == ConnectionState.waiting) {
                  return const Center(child: CircularProgressIndicator());
                }
                if (snapshot.hasError) {
                  return Center(
                    child: Padding(
                      padding: const EdgeInsets.all(24),
                      child: Column(
                        mainAxisSize: MainAxisSize.min,
                        children: [
                          const Icon(Icons.lock_outline, size: 36),
                          const SizedBox(height: 12),
                          const Text('تعذر تحميل الرسائل. تأكد من تسجيل الدخول والانضمام إلى الغرفة.'),
                          TextButton(onPressed: _reloadMessages, child: const Text('إعادة المحاولة')),
                        ],
                      ),
                    ),
                  );
                }

                final messages = snapshot.data ?? const <Map<String, dynamic>>[];
                if (messages.isEmpty) {
                  return const Center(child: Text('لا توجد رسائل بعد. كن أول من يبدأ الحديث.'));
                }

                return ListView.builder(
                  padding: const EdgeInsets.all(12),
                  itemCount: messages.length,
                  itemBuilder: (context, index) {
                    final message = messages[index];
                    final senderUid = message['senderUid'] as String? ?? '';
                    final messageId = message['messageId'] as String? ?? '';
                    final isMe = senderUid == widget.currentUserId;
                    return Align(
                      alignment: isMe ? Alignment.centerRight : Alignment.centerLeft,
                      child: ConstrainedBox(
                        constraints: BoxConstraints(
                          maxWidth: MediaQuery.of(context).size.width * 0.82,
                        ),
                        child: Card(
                          child: Padding(
                            padding: const EdgeInsets.symmetric(horizontal: 12, vertical: 8),
                            child: Column(
                              crossAxisAlignment: CrossAxisAlignment.start,
                              children: [
                                Text(
                                  isMe ? 'أنت' : (message['isPlatformOwnerMessage'] == true ? 'إدارة منصة X-Mood-Platform' : senderUid),
                                  style: Theme.of(context).textTheme.labelSmall,
                                ),
                                const SizedBox(height: 4),
                                if (message['type'] == 'sticker')
                  MawddaStickerMessage(
                    service: _mediaService,
                    packId: message['stickerPackId'] as String? ?? '',
                    stickerId: message['stickerId'] as String? ?? '',
                  ),
                if (message['type'] == 'attachment' && message['mediaId'] is String)
                                  Padding(
                                    padding: const EdgeInsets.only(top: 8),
                                    child: FutureBuilder<String?>(
                                      future: _attachmentUrl(message),
                                      builder: (context, imageSnapshot) {
                                        if (imageSnapshot.connectionState == ConnectionState.waiting) {
                                          return const SizedBox(
                                            height: 120,
                                            child: Center(child: CircularProgressIndicator()),
                                          );
                                        }
                                        final url = imageSnapshot.data;
                                        if (url == null) {
                                          return const Text('الصورة غير متاحة أو انتهت مدة الاحتفاظ بها.');
                                        }
                                        final mediaType = message['mediaContentType'] as String? ?? '';
                        final category = message['mediaCategory'] as String? ??
                            (mediaType == 'image/gif' ? 'gif' :
                              mediaType.startsWith('audio/') ? 'audio' :
                              mediaType.startsWith('video/') ? 'video' :
                              mediaType == 'application/pdf' ? 'document' : 'image');
                                        if (category == 'audio') {
                          return Column(
                            mainAxisSize: MainAxisSize.min,
                            children: [
                              ChatAudioMessagePlayer(
                                url: url,
                                messageId: message['messageId'] as String? ?? '',
                              ),
                              Align(
                                alignment: AlignmentDirectional.centerEnd,
                                child: TextButton.icon(
                                  onPressed: () => _saveAttachmentWithMediaSaver(message),
                                  icon: const Icon(Icons.download_outlined, size: 18),
                                  label: const Text('حفظ محلياً'),
                                ),
                              ),
                            ],
                          );
                        }
                        if (category == 'image' || category == 'gif') {
                                          return Column(
                                            mainAxisSize: MainAxisSize.min,
                                            children: [
                                              ClipRRect(
                                                borderRadius: BorderRadius.circular(12),
                                                child: Image.network(
                                                  url, width: 260, height: 220, fit: BoxFit.cover,
                                                  errorBuilder: (_, __, ___) => const SizedBox(
                                                    height: 100,
                                                    child: Center(child: Text('تعذر تحميل الصورة الآمنة.')),
                                                  ),
                                                ),
                                              ),
                                              Align(
                                                alignment: AlignmentDirectional.centerEnd,
                                                child: TextButton.icon(
                                                  onPressed: () => _saveAttachmentWithMediaSaver(message),
                                                  icon: const Icon(Icons.download_outlined, size: 18),
                                                  label: const Text('حفظ محلياً'),
                                                ),
                                              ),
                                            ],
                                          );
                                        }
                                        final isDocument = category == 'document';
                                        final label = category == 'audio' ? 'ملف صوتي آمن' :
                                            category == 'video' ? 'مقطع فيديو آمن' : 'مستند PDF من إدارة X-Mood-Platform';
                                        final icon = category == 'audio' ? Icons.audio_file_outlined :
                                            category == 'video' ? Icons.video_file_outlined : Icons.picture_as_pdf_outlined;
                                        return SizedBox(
                                          width: 260,
                                          child: Card(
                                            child: ListTile(
                                              leading: Icon(icon),
                                              title: Text(label),
                                              subtitle: Text(isDocument ? 'تنزيل المستند' : 'فتح المرفق'),
                                              trailing: Wrap(
                                                spacing: 0,
                                                children: [
                                                  if (!isDocument)
                                                    IconButton(
                                                      tooltip: 'حفظ محلياً عبر Media Saver',
                                                      onPressed: () => _saveAttachmentWithMediaSaver(message),
                                                      icon: const Icon(Icons.download_outlined),
                                                    ),
                                                  IconButton(
                                                    tooltip: 'فتح المرفق',
                                                    onPressed: () => _openAttachment(url),
                                                    icon: const Icon(Icons.open_in_new),
                                                  ),
                                                ],
                                              ),
                                            ),
                                          ),
                                        );
                                      },
                                    ),
                                  ),
                                if (message['type'] == 'live_stream' && message['liveStream'] is Map)
                                  _liveStreamCard(message),
                                if ((message['content'] as String? ?? '').isNotEmpty)
                                  Padding(
                                    padding: const EdgeInsets.only(top: 4),
                                    child: Text(message['content'] as String),
                                  ),
                                if (message['senderUid'] == widget.currentUserId &&
                                    ((message['type'] != null && message['type'] != 'text' && message['type'] != 'live_stream') ||
                                     message['mediaId'] != null || message['mediaIds'] != null || message['attachments'] != null) &&
                                    messageId.isNotEmpty && message['isDeleted'] != true)
                                  Align(
                                    alignment: AlignmentDirectional.centerEnd,
                                    child: TextButton.icon(
                                      onPressed: () => _deleteMessage(messageId),
                                      icon: const Icon(Icons.delete_outline, size: 16),
                                      label: const Text('حذف الوسيط لدى الجميع'),
                                    ),
                                  ),
                              ],
                            ),
                          ),
                        ),
                      ),
                    );
                  },
                );
              },
            ),
          ),
          SafeArea(
            top: false,
            child: Padding(
              padding: const EdgeInsets.fromLTRB(12, 8, 12, 12),
              child: Row(
                children: [
                  IconButton(
                    tooltip: 'إرفاق صورة',
                    onPressed: _sending ? null : _pickAndSendImage,
                    icon: const Icon(Icons.image_outlined),
                  ),
                  IconButton(
                    tooltip: 'الملصقات',
                    onPressed: _sending ? null : _pickAndSendSticker,
                    icon: const Icon(Icons.emoji_emotions_outlined),
                  ),
                  IconButton(
                    tooltip: 'إرفاق GIF أو صوت أو فيديو أو PDF',
                    onPressed: _sending ? null : _pickAndSendAttachment,
                    icon: const Icon(Icons.attach_file),
                  ),
                  ChatAudioComposerButton(
                    scope: 'room',
                    roomId: widget.chatId,
                    enabled: !_sending,
                    onBusyChanged: (busy) {
                      if (mounted && _sending != busy) setState(() => _sending = busy);
                    },
                    onSent: _reloadMessages,
                    onError: (message) {
                      if (mounted) ScaffoldMessenger.of(context).showSnackBar(
                        SnackBar(content: Text(message)),
                      );
                    },
                  ),
                  Expanded(
                    child: TextField(
                      controller: _messageController,
                      minLines: 1,
                      maxLines: 4,
                      maxLength: 4000,
                      textInputAction: TextInputAction.send,
                      onSubmitted: (_) => _sendMessage(),
                      decoration: const InputDecoration(
                        hintText: 'اكتب رسالتك...',
                        border: OutlineInputBorder(),
                        counterText: '',
                      ),
                    ),
                  ),
                  const SizedBox(width: 8),
                  IconButton.filled(
                    tooltip: 'إرسال',
                    onPressed: _sending ? null : _sendMessage,
                    icon: _sending
                        ? const SizedBox(
                            width: 18,
                            height: 18,
                            child: CircularProgressIndicator(strokeWidth: 2),
                          )
                        : const Icon(Icons.send),
                  ),
                ],
              ),
            ),
          ),
        ],
      ),
    );
  }
}
