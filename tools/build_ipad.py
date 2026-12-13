# Builds Kira's offline iPad/iPhone copy (kira-ipad/) from kira-app/: inlines data.js, data2.js, math.js and shop.js,
# copies lib/ and strokes/, adds PWA tags and a versioned service worker that precaches everything.
import hashlib,os,shutil,json
SRC='/home/user/kira-app/';O='/home/user/kira-ipad/'
s=open(SRC+'index.html').read()
for f in ['data.js','data2.js','math.js','shop.js']:
    s=s.replace(f'<script src="{f}"></script>','<script>\n'+open(SRC+f).read()+'\n</script>')
if 'rel="manifest"' not in s:
    i=s.index('<meta name="theme-color"');j=s.index('>',i)+1
    s=s[:j]+'\n<link rel="manifest" href="manifest.webmanifest">\n<link rel="apple-touch-icon" href="apple-touch-icon.png">\n<link rel="icon" href="icon-192.png">'+s[j:]
s=s.replace('content="Kira英语"','content="Kira乐园"')
k=s.rindex('</script>')
s=s[:k]+"\nif('serviceWorker' in navigator&&location.protocol==='https:'){navigator.serviceWorker.register('sw.js').catch(()=>{})}\n"+s[k:]
for d in ['lib','strokes']:
    os.makedirs(O+d,exist_ok=True)
    for f in os.listdir(SRC+d):shutil.copy(SRC+d+'/'+f,O+d+'/'+f)
ver=hashlib.md5(s.encode()).hexdigest()[:8]
files=['./','index.html','manifest.webmanifest','icon-192.png','icon-512.png','apple-touch-icon.png','lib/pinyin-pro.js','lib/hanzi-writer.min.js']+['strokes/b%d.js'%i for i in range(64)]
sw="""// Offline cache: the first visit downloads everything (about 20 MB with stroke data), then the app works without internet.
const C='kira-%s';const FILES=%s;
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(FILES)));self.skipWaiting()});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==C).map(k=>caches.delete(k)))));self.clients.claim()});
self.addEventListener('fetch',e=>{if(e.request.method!=='GET'||new URL(e.request.url).origin!==location.origin)return;
 e.respondWith(fetch(e.request).then(r=>{const cp=r.clone();caches.open(C).then(c=>c.put(e.request,cp));return r}).catch(()=>caches.match(e.request,{ignoreSearch:true})))});
"""%(ver,json.dumps(files))
open(O+'index.html','w').write(s);open(O+'sw.js','w').write(sw)
m=json.load(open(O+'manifest.webmanifest'));m['name']='Kira 的学习乐园';m['short_name']='Kira乐园';json.dump(m,open(O+'manifest.webmanifest','w'),ensure_ascii=False)
print('built',ver)
