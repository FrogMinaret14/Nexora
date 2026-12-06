// No caching of private messages, credentials or application HTML.
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',event=>event.waitUntil(self.clients.claim()));
self.addEventListener('fetch',event=>{if(event.request.mode==='navigate' && new URL(event.request.url).origin===self.location.origin){event.respondWith(fetch(event.request).catch(()=>new Response('<!doctype html><meta charset="utf-8"><meta name="viewport" content="width=device-width"><body style="background:#18171c;color:white;font:18px system-ui;padding:30px"><h2>Nexora</h2>Нет подключения к интернету. Проверьте сеть и откройте приложение снова.</body>',{headers:{'Content-Type':'text/html; charset=utf-8'},status:503})));}});
