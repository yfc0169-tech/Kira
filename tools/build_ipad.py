# Builds Kira's offline iPad/iPhone copy (kira-ipad/) from kira-app/: inlines data.js and shop.js, adds PWA tags and a versioned service worker.
import hashlib,os
SRC='/home/user/kira-app/';O='/home/user/kira-ipad/'
s=open(SRC+'index.html').read()
s=s.replace('<script src="data.js"></script>','<script>\n'+open(SRC+'data.js').read()+'\n</script>')
s=s.replace('<script src="shop.js"></script>','<script>'+open(SRC+'shop.js').read()+'</script>')
if 'rel="manifest"' not in s:
    i=s.index('<meta name="theme-color"');j=s.index('>',i)+1
    s=s[:j]+'\n<link rel="manifest" href="manifest.webmanifest">\n<link rel="apple-touch-icon" href="apple-touch-icon.png">\n<link rel="icon" href="icon-192.png">'+s[j:]
k=s.rindex('</script>')
s=s[:k]+"\nif('serviceWorker' in navigator&&location.protocol==='https:'){navigator.serviceWorker.register('sw.js').catch(()=>{})}\n"+s[k:]
ver=hashlib.md5(s.encode()).hexdigest()[:8]
sw=open(O+'sw.js').read()
import re
sw=re.sub(r"const C='kira-[^']*'",f"const C='kira-{ver}'",sw)
open(O+'index.html','w').write(s);open(O+'sw.js','w').write(sw)
print('built',ver)
