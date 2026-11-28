const VERSION='63b7e84776';
const CACHE='jawad-'+VERSION;
self.addEventListener('install',e=>{
  self.skipWaiting();
  e.waitUntil((async()=>{
    const man=await (await fetch('precache.json',{cache:'no-store'})).json();
    const c=await caches.open(CACHE);
    await c.addAll((man.core||man.files).map(f=>new Request(f,{cache:'reload'})));
  })());
});
self.addEventListener('activate',e=>{
  e.waitUntil((async()=>{
    for(const k of await caches.keys()){
      if(k.startsWith('jawad-')&&k!==CACHE&&k!=='jawad-media'&&k!=='jawad-legacy'){
        // نقل الأصوات القديمة إلى مخزن مؤقت لإعادة استعمالها دون تنزيل (بعد التحقق من البصمة)
        const old=await caches.open(k), leg=await caches.open('jawad-legacy');
        for(const r of await old.keys()){ if(/\/(audio|pages)\//.test(r.url)){ const m=await old.match(r); if(m) await leg.put(r,m); } }
        await caches.delete(k);
      }
    }
    await self.clients.claim();
  })());
});
async function fromCache(r){
  const c=await caches.open(CACHE); let hit=await c.match(r,{ignoreSearch:true});
  if(!hit){ const m=await caches.open('jawad-media'); hit=await m.match(r,{ignoreSearch:true}); }
  return hit;
}
self.addEventListener('fetch',e=>{
  const r=e.request; if(r.method!=='GET') return;
  const u=new URL(r.url);
  if(u.pathname.endsWith('/precache.json')){ e.respondWith(fetch(r,{cache:'no-store'}).catch(()=>caches.match(r,{ignoreSearch:true}))); return; }
  if(u.searchParams.has('h')) return; // تنزيل ملف بنسخة محددة: من الشبكة مباشرة
  e.respondWith((async()=>{
    const hit=await fromCache(r);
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
    catch(err){ if(r.mode==='navigate'){ const i=await fromCache(new Request('./index.html'))||await fromCache(new Request('./')); if(i) return i; } throw err; }
  })());
});
