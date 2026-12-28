// Il guscio resta in memoria; i plastici stanno solo nella cache 'plastici' del telefono.
const G='guscio-5',F=['./','manifest.webmanifest','icona-blocco-180.png','icona-blocco-192.png','icona-blocco-512.png','blocco.jpg','plex-400.woff2','plex-600.woff2'];
// Il plastico aperto non puo' contattare altri siti
const CSP="default-src 'self' 'unsafe-inline' 'unsafe-eval' data: blob:; form-action 'none'";
self.addEventListener('install',e=>e.waitUntil(caches.open(G).then(c=>c.addAll(F.map(f=>new Request(f,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(K=>Promise.all(K.filter(k=>k.startsWith('guscio-')&&k!==G).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{
  const u=new URL(e.request.url),base=new URL('./',self.location).href;
  if(e.request.method!=='GET'||!u.href.startsWith(base))return;
  if(u.href.startsWith(base+'p/')){e.respondWith(caches.open('plastici').then(c=>c.match(u.href,{ignoreSearch:true})).then(r=>{
    if(!r)return Response.redirect(base);const h=new Headers(r.headers);h.set('Content-Security-Policy',CSP);return new Response(r.body,{headers:h});}));return;}
  e.respondWith(caches.open(G).then(c=>c.match(e.request,{ignoreSearch:true})).then(r=>r||fetch(e.request)));
});
