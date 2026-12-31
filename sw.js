// Notificaciones de la app
self.addEventListener('push',e=>e.waitUntil(self.registration.showNotification('La Escapada',{body:'Un cliente completó sus datos. Abrí la app para verlo.',icon:'icono-192.png',badge:'icono-192.png',vibrate:[200,100,200]})));
self.addEventListener('notificationclick',e=>{e.notification.close();e.waitUntil(clients.matchAll({type:'window'}).then(l=>{const w=l.find(c=>!c.url.includes('/reservar/'));return w?w.focus():clients.openWindow('./')}))});
