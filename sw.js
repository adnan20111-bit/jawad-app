const VERSION='f391e1d04d';
const CACHE='jawad-'+VERSION;
self.addEventListener('install',e=>{
  self.skipWaiting();
  e.waitUntil((async()=>{
    const man=await (await fetch('precache.json',{cache:'no-store'})).json();
    const c=await caches.open(CACHE);
    await c.addAll(man.files);
  })());
});
self.addEventListener('activate',e=>{
  e.waitUntil((async()=>{
    for(const k of await caches.keys()) if(k.startsWith('jawad-')&&k!==CACHE) await caches.delete(k);
    await self.clients.claim();
  })());
});
self.addEventListener('fetch',e=>{
  const r=e.request; if(r.method!=='GET') return;
  if(new URL(r.url).pathname.endsWith('/precache.json')){ e.respondWith(fetch(r,{cache:'no-store'}).catch(()=>caches.match(r,{ignoreSearch:true}))); return; }
  e.respondWith((async()=>{
    const hit=await caches.match(r,{ignoreSearch:true});
    if(hit){
      const rg=r.headers.get('range');
      if(rg){
        const m=/bytes=(\d*)-(\d*)/.exec(rg); const buf=await hit.clone().arrayBuffer(); const n=buf.byteLength;
        let a=m&&m[1]?parseInt(m[1]):0, b=m&&m[2]?parseInt(m[2]):n-1; if(b>=n) b=n-1;
        return new Response(buf.slice(a,b+1),{status:206,statusText:'Partial Content',headers:{'Content-Type':hit.headers.get('Content-Type')||'audio/mpeg','Content-Range':'bytes '+a+'-'+b+'/'+n,'Content-Length':String(b-a+1),'Accept-Ranges':'bytes'}});
      }
      return hit;
    }
    try{ return await fetch(r); }
    catch(err){ if(r.mode==='navigate'){ const i=await caches.match('./index.html')||await caches.match('./'); if(i) return i; } throw err; }
  })());
});
