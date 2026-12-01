const C='saraty-en-v29',A=['./','index.html','style.css?v=1.5.2','app.js?v=1.5.7','foods.js?v=1.4.0','data.js?v=1.4.0','features.js?v=1.5.7','features2.js?v=1.4.0','features3.js?v=1.4.0'].concat(['f4_ramadan.js?v=1.4.0']).concat(['f4_fast.js?v=1.5.3']).concat(['f4_steps.js?v=1.4.0']).concat(['f4_widget.js?v=1.4.0']).concat(['healthdata.js?v=1.4.0']).concat(['f4_health.js?v=1.5.7']).concat(['f4_share.js?v=1.4.0']).concat(['f4_diet.js?v=1.4.0']).concat(['f4_ask.js?v=1.4.0']).concat(['f4_dish.js?v=1.4.2']).concat(['f4_challenge.js?v=1.4.3']).concat(['f4_nudge.js?v=1.4.4']).concat(['f4_gather.js?v=1.4.5']).concat(['f4_mood.js?v=1.4.6']).concat(['f4_year.js?v=1.4.7']).concat(['f4_flex.js?v=1.4.8']).concat(['f4_help.js?v=1.5.2']).concat(['f4_motion.js?v=1.5.0']).concat(['f4_reset.js?v=1.5.3']).concat(['manifest.json','icon.svg']);
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>Promise.allSettled(A.map(u=>c.add(new Request(u,{cache:'reload'}))))).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('saraty-en-')&&x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{if(e.request.method!=='GET'||new URL(e.request.url).origin!==self.location.origin)return;
 if(e.request.mode==='navigate'){e.respondWith(fetch(e.request).catch(()=>caches.match('index.html')));return}
 e.respondWith(caches.match(e.request).then(r=>r||fetch(e.request).then(n=>{if(n.ok){const c=n.clone();caches.open(C).then(x=>x.put(e.request,c))}return n})))
});

self.addEventListener('notificationclick',e=>{e.notification.close();e.waitUntil(clients.matchAll({type:'window',includeUncontrolled:true}).then(l=>l.length?l[0].focus():clients.openWindow('./')))});
