// Nexvora has no service worker. This file exists only to retire one.
//
// Other projects run on the same localhost:3000 during development
// (CreatorDiary, HealthLocker) and register /sw.js there. Their worker keeps
// serving saved copies and keeps the address installable as an app, so this
// site then opens in an app window with old pages. When the browser checks
// that worker for an update it fetches this file instead: it takes over,
// deletes every saved copy, unregisters itself and reloads open pages.
self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", (event) => {
  event.waitUntil(
    (async () => {
      for (const key of await caches.keys()) await caches.delete(key);
      await self.registration.unregister();
      for (const c of await self.clients.matchAll({ type: "window" })) c.navigate(c.url);
    })(),
  );
});
