const VERSION = "vente-beaurains-v8";
const FICHIERS = ["./", "./index.html", "./manifest.json", "./icon.svg", "./icon-192.png", "./icon-512.png", "./badge-96.png",
  "./photos/063777a72c.svg", "./photos/68849b9f4e.svg", "./photos/6e28ef5eab.svg", "./photos/92f9eec1fb.svg",
  "./photos/9cf97ae438.svg", "./photos/a97bbc919f.svg", "./photos/d60d2ba34d.svg"];
self.addEventListener("install", e => {
  e.waitUntil(caches.open(VERSION).then(c => c.addAll(FICHIERS)).then(() => self.skipWaiting()));
});
self.addEventListener("activate", e => {
  e.waitUntil(caches.keys().then(cles =>
    Promise.all(cles.filter(c => c !== VERSION).map(c => caches.delete(c)))
  ).then(() => self.clients.claim()));
});
self.addEventListener("fetch", e => {
  const url = new URL(e.request.url);
  if (url.hostname.includes("docs.google.com")) return; // données toujours en direct
  if (e.request.mode === "navigate") {
    e.respondWith(fetch(e.request).then(r => {
      const copie = r.clone();
      caches.open(VERSION).then(c => c.put("./index.html", copie));
      return r;
    }).catch(() => caches.match("./index.html")));
    return;
  }
  e.respondWith(caches.match(e.request).then(r => r || fetch(e.request).then(rep => {
    if (rep.ok && url.origin === self.location.origin) {
      const copie = rep.clone();
      caches.open(VERSION).then(c => c.put(e.request, copie));
    }
    return rep;
  })));
});

/* Push appli fermée : aucun branchement serveur en place dans cette version.
   Le gestionnaire ci-dessous ne sert que si un envoi push est un jour branché. */
self.addEventListener("push", e => {
  let titre = "🏡 ByeBye Beaurains : du nouveau";
  let corps = "Le tableau des comparables a été mis à jour.";
  try {
    const d = e.data ? e.data.json() : {};
    if (d.title) titre = d.title;
    if (d.body) corps = d.body;
    if (d.notification) { titre = d.notification.title || titre; corps = d.notification.body || corps; }
  } catch (err) { if (e.data) corps = e.data.text() || corps; }
  e.waitUntil(self.registration.showNotification(titre, {
    body: corps, icon: "./icon-192.png", badge: "./badge-96.png", tag: "vente-beaurains",
    data: { url: "./index.html#comparables" }
  }));
});
self.addEventListener("notificationclick", e => {
  e.notification.close();
  const url = (e.notification.data && e.notification.data.url) || "./index.html";
  e.waitUntil(clients.matchAll({ type: "window", includeUncontrolled: true }).then(liste => {
    for (const c of liste) { if ("focus" in c) { c.navigate(url); return c.focus(); } }
    return clients.openWindow(url);
  }));
});
