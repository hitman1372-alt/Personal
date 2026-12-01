# usage: python3 build.py   (reads keys.txt: line1=access, line2=secret) -> writes dist/index.html
import base64,os
k='pm-x7'
def enc(v):return base64.b64encode(bytes(ord(c)^ord(k[i%len(k)]) for i,c in enumerate(v))).decode()
a,s=[l.strip() for l in open('keys.txt')][:2]
h=open('index.html').read().replace('__AK__',enc(a)).replace('__SK__',enc(s))
os.makedirs('dist',exist_ok=True);open('dist/index.html','w').write(h)
import shutil
for f in('sw.js','manifest.webmanifest','icon-192.png','icon-512.png','header.jpg'):shutil.copy(f,'dist/'+f)
print('ok')
