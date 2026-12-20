/* Vỏ app Báo giá QN: lưu giao diện khởi động để mở được khi mất mạng. Không lưu dữ liệu, không can thiệp yêu cầu tới Google. */
var V="bgqn-shell-v1";
var FILES=["./","index.html","manifest.webmanifest","icon-180.png","icon-192.png","icon-512.png"];
self.addEventListener("install",function(e){ e.waitUntil(caches.open(V).then(function(c){return c.addAll(FILES)}).then(function(){return self.skipWaiting()})); });
self.addEventListener("activate",function(e){ e.waitUntil(caches.keys().then(function(ks){return Promise.all(ks.filter(function(k){return k!==V}).map(function(k){return caches.delete(k)}))}).then(function(){return self.clients.claim()})); });
self.addEventListener("fetch",function(e){
  var r=e.request; if(r.method!=="GET") return; var u=new URL(r.url); if(u.origin!==location.origin) return;
  e.respondWith(caches.open(V).then(function(c){ return c.match(r,{ignoreSearch:true}).then(function(hit){
    var net=fetch(r).then(function(res){ if(res&&res.ok) c.put(r,res.clone()); return res; }).catch(function(){ return hit; });
    return hit||net; }); }));
});
