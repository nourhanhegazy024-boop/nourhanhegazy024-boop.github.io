/* عرفني · Arafni — service worker
   Bump CACHE_VERSION on every build so an installed app never keeps an old page. */
var CACHE_VERSION='arafni-2026-12-30-v78';
var CACHE=CACHE_VERSION;
var SHELL=['index.html','welcome.html','qr.html','manifest.json','i18n.js','recognize.js','recog-data.js','icon-192.png','icon-512.png','icon-maskable-512.png','apple-touch-icon.png','favicon.ico','favicon-32.png','img/abydos.jpg','img/insc/hypostyle.jpg','img/insc/relief2.jpg','img/dendera.jpg','img/karnak.jpg','img/hero-cine.jpg','img/logo-hero.png','img/logo-header.png','img/qr/logo.png','img/qr/shot-home.jpg','img/qr/shot-gov.jpg','img/qr/shot-bot.jpg','img/luxor.jpg','img/valley.jpg','img/hatshepsut.jpg','img/habu.jpg','img/card-hypostyle.jpg','img/card-relief2.jpg','video/poster.jpg','qrlib.js','app.js','appdata.js','bot.js','mapdata.js','map.js','data/luxor-sites.js','data/cairo-sites.js','data/giza-sites.js','data/aswan-sites.js','data/redsea-sites.js'];

self.addEventListener('install',function(e){
  e.waitUntil(
    caches.open(CACHE).then(function(c){return c.addAll(SHELL);}).then(function(){return self.skipWaiting();})
  );
});

self.addEventListener('activate',function(e){
  e.waitUntil(
    caches.keys().then(function(keys){
      return Promise.all(keys.filter(function(k){return k!==CACHE;}).map(function(k){return caches.delete(k);}));
    }).then(function(){return self.clients.claim();})
  );
});

self.addEventListener('fetch',function(e){
  var req=e.request;
  if(req.method!=='GET'){return;}
  var url=new URL(req.url);
  if(url.origin!==self.location.origin){return;}

  /* media must never come from this cache: a cache hit answers a Range request
     with a full 200 and the player stalls at readyState 1. Let the network serve it. */
  if(req.headers.has('range')||/\/video\//.test(url.pathname)||/\.(mp4|webm|m4v|mp3|m4a)$/i.test(url.pathname)){return;}

  /* pages: network first, so a new build shows up; cache is only the fallback */
  if(req.mode==='navigate'){
    e.respondWith(
      fetch(req,{cache:'no-store'}).then(function(res){
        var copy=res.clone();
        caches.open(CACHE).then(function(c){c.put('index.html',copy);});
        return res;
      }).catch(function(){
        return caches.match('index.html');
      })
    );
    return;
  }

  /* static files: cache first, refresh in the background */
  e.respondWith(
    caches.match(req).then(function(hit){
      var net=fetch(req).then(function(res){
        if(res&&res.status===200){
          var copy=res.clone();
          caches.open(CACHE).then(function(c){c.put(req,copy);});
        }
        return res;
      }).catch(function(){return hit;});
      return hit||net;
    })
  );
});
