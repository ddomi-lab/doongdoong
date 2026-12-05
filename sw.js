// 예전 주소의 서비스 워커 정리: 저장해 둔 옛 화면을 지우고 스스로 해제 (이사 안내 페이지가 보이도록)
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil((async () => {
  for (const k of await caches.keys()) await caches.delete(k);
  await self.registration.unregister();
  for (const c of await self.clients.matchAll({ type: 'window' })) c.navigate(c.url);
})()));
