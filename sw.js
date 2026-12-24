// Le Jardin de Kunthea — fonctionnement hors connexion
// On n'efface que ses propres anciens caches : Azeroth Khmer partage la même adresse (tiboulon.github.io).
const V='jardin-fr-v30';
const VOIX=V.replace(/-v\d+$/,'').replace('jardin','voix');
const FILES=["./", "./index.html", "./manifest.webmanifest", "./icon.png", "./icon-192.png", "./icon-512.png", "./fonts/kantumruy-pro-khmer-500-normal.woff2", "./fonts/kantumruy-pro-khmer-600-normal.woff2", "./fonts/nunito-latin-500-normal.woff2", "./fonts/nunito-latin-700-normal.woff2", "./fonts/nunito-latin-800-normal.woff2", "./fonts/nunito-latin-900-normal.woff2", "./fonts/playfair-display-latin-700-normal.woff2"];
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==V&&k.startsWith(V.replace(/\d+$/,''))).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET'||new URL(r.url).origin!==location.origin)return;
 if(r.url.includes('/voix/')){e.respondWith(caches.open(VOIX).then(c=>c.match(r.url).then(m=>m||fetch(r.url).then(res=>{if(res.ok)c.put(r.url,res.clone());return res}))));return}
 const page=r.mode==='navigate'||r.url.endsWith('/index.html');
 if(page){e.respondWith(Promise.race([fetch(r).then(res=>{if(res.ok){const cp=res.clone();caches.open(V).then(c=>c.put('./index.html',cp))}return res}),new Promise((_,no)=>setTimeout(no,4000))]).catch(()=>caches.match('./index.html')));return}
 e.respondWith(caches.match(r).then(m=>m||fetch(r).then(res=>{if(res.ok){const cp=res.clone();caches.open(V).then(c=>c.put(r,cp))}return res})))});
