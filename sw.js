/* Affiche les notifications, même quand la page du site est fermée */
self.addEventListener('push', event => {
  const d = (event.data && event.data.json().data) || {};
  event.waitUntil(self.registration.showNotification(d.titre || 'Nouvelle information du collège', {
    body: d.texte || '',
    tag: d.id
  }));
});

self.addEventListener('notificationclick', event => {
  event.notification.close();
  event.waitUntil(clients.openWindow(self.registration.scope));
});
