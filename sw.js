// Notifications only (credentials let Turki's own phone read his private reply alerts): no caching, so visitors always get the newest site.
const API = 'https://push.checkin-films.com';
self.addEventListener('push', e => e.waitUntil((async () => {
  let m = {};
  try { m = await (await fetch(API + '/latest', { cache: 'no-store', credentials: 'include' })).json(); } catch {}
  await self.registration.showNotification(m.title || 'Check-in Films', { body: m.body || 'عندنا جديد، اضغط وشوفه.', icon: '/media/icons/192.png', badge: '/media/icons/badge.png', tag: 'cf', renotify: true, lang: 'ar', dir: 'rtl', data: m.url || '/' });
})()));
self.addEventListener('notificationclick', e => { e.notification.close(); e.waitUntil(clients.openWindow(e.notification.data)); });
