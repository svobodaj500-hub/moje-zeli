const V='zeli-6dc8f244abda',FILES=["./","DMSans_400Regular.ttf","DMSans_400Regular_Italic.ttf","DMSans_500Medium.ttf","DMSans_700Bold.ttf","PixelifySans_500Medium.ttf","Shrikhand_400Regular.ttf","app.js","icon-180.png","icon-192.png","icon-512.png","manifest.webmanifest","maskable-512.png","plants.txt","soukromi.html"];
addEventListener('install',e=>{skipWaiting();e.waitUntil(caches.open(V).then(c=>c.addAll(FILES.map(f=>new Request(f,{cache:'reload'})))))});
addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('zeli-')&&x!==V).map(x=>caches.delete(x)))).then(()=>clients.claim())));
addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin)return;const page=e.request.mode==='navigate';
e.respondWith((async()=>{const c=await caches.open(V),hit=()=>c.match(page?'./':e.request,{ignoreSearch:true});if(!page&&!u.pathname.endsWith('app.js')){const h=await hit();if(h)return h}
try{const r=await fetch(e.request,{signal:AbortSignal.timeout(4000)});if(r.ok)return r;return await hit()||r}catch(x){const h=await hit();if(h)return h;throw x}})())});
