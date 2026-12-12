// Abastecimiento se cambió a https://apps.mitt.cl/abastecimiento/
// Este service worker borra la copia antigua guardada en el celular y se desinstala.
self.addEventListener('install', function () { self.skipWaiting(); });
self.addEventListener('activate', function (e) {
  e.waitUntil(
    caches.keys()
      .then(function (k) { return Promise.all(k.map(function (x) { return caches.delete(x); })); })
      .then(function () { return self.registration.unregister(); })
      .then(function () { return self.clients.matchAll(); })
      .then(function (cs) { cs.forEach(function (c) { c.navigate('https://apps.mitt.cl/abastecimiento/'); }); })
  );
});
