// Service worker minimal: cukup agar browser menawarkan "Instal aplikasi".
// Data tetap online (Firebase), jadi tidak ada cache data.
self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", e => e.waitUntil(self.clients.claim()));
self.addEventListener("fetch", () => {});
