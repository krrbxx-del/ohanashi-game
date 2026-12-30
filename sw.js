// 全部の ファイルを 端末に しまい、電波がなくても 開けるようにする。中身が かわると 番号が かわり、つぎに 開いた時に 新しくなる
const V='oh-1a1a4c464a',FILES=["./", "index.html", "manifest.json", "icon180.png", "icon512.png", "img.js", "voice.js", "img/cover.webp", "img/train.webp", "img/ices.webp", "img/yay0.webp", "img/yay1.webp", "img/yay2.webp", "img/yay3.webp", "img/yay4.webp", "snd/theme_loop.mp3", "snd/daily.mp3", "snd/gatan.mp3", "snd/yatta.mp3", "snd/kiraan.mp3"];
self.addEventListener('install',e=>e.waitUntil(caches.open(V).then(c=>c.addAll(FILES.map(f=>new Request(f,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('oh-')&&x!==V).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{if(e.request.method!=='GET'||new URL(e.request.url).origin!==location.origin)return;e.respondWith(caches.match(e.request,{ignoreSearch:true}).then(r=>r||fetch(e.request)))});
