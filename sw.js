const VERSION = "vente-beaurains-v2";
const FICHIERS = ["./", "./index.html", "./manifest.json", "./icon.svg", "./icon-192.png", "./icon-512.png", "./badge-96.png"];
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
  e.respondWith(caches.match(e.request).then(r => r || fetch(e.request)));
});

/* Push appli fermée : prêt côté appli. L'envoi passera par Firebase
   (projet jenn-nico) via Apps Script, clé privée uniquement dans les
   propriétés du script, jamais dans GitHub. Branchement serveur restant :
   enregistrer l'abonnement de cette appli et déclencher l'envoi quand
   le tableau Google change. */
self.addEventListener("push", e => {
  let titre = "🏡 Vente Beaurains : du nouveau";
  let corps = "Le tableau des comparables a été mis à jour.";
  try {
    const d = e.data ? e.data.json() : {};
    if (d.title) titre = d.title;
    if (d.body) corps = d.body;
    if (d.notification) { titre = d.notification.title || titre; corps = d.notification.body || corps; }
  } catch (err) { if (e.data) corps = e.data.text() || corps; }
  e.waitUntil(self.registration.showNotification(titre, {
    body: corps, icon: "./icon-192.png", badge: "./badge-96.png", tag: "vente-beaurains", renotify: true,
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
