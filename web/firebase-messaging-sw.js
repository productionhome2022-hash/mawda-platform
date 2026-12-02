/* Firebase Hosting injects the registered Web app configuration through /__/firebase/init.js. */
importScripts('/__/firebase/10.13.0/firebase-app-compat.js');
importScripts('/__/firebase/10.13.0/firebase-messaging-compat.js');
importScripts('/__/firebase/init.js');

if (firebase.apps.length > 0 && firebase.messaging) {
  firebase.messaging.isSupported().then((supported) => {
    if (!supported) return;
    const messaging = firebase.messaging();
    messaging.onBackgroundMessage((payload) => {
      const title = payload.notification?.title || 'إشعار جديد من X-Mood-Platform';
      const options = {
        body: payload.notification?.body || 'لديك تحديث جديد. افتح X-Mood-Platform لمتابعته.',
        icon: '/icons/x-mood-192.svg',
        data: payload.data || {},
        tag: payload.data?.messageId || payload.data?.roomId || 'x-mood-platform-notification',
        renotify: false,
      };
      self.registration.showNotification(title, options);
    });
  }).catch((error) => {
    console.warn('X-Mood-Platform background messaging is unavailable', error);
  });
}

self.addEventListener('notificationclick', (event) => {
  event.notification.close();
  event.waitUntil(clients.matchAll({ type: 'window', includeUncontrolled: true }).then((windows) => {
    const existing = windows.find((client) => 'focus' in client);
    if (existing) return existing.focus();
    return clients.openWindow('/');
  }));
});
