# packs the baked light into stone.js, one file the game reads
import numpy as np,json,gzip,base64,io,os
from PIL import Image
d='/tmp/g5/bake/';m=json.load(open(d+'meta.txt'));W,H=m['W'],m['H']
I=np.fromfile(d+'ind.f32','f4').reshape(H,W,3);S=np.fromfile(d+'sun.f32','f4').reshape(H,W)
# colour noise: the hue of the light changes slowly, so smooth it much more than its strength
fc=np.fromfile(d+'faces.bin','u2').reshape(-1,6).astype(int)
for _,_,x,y,w,h in fc:
    a=I[y:y+h,x:x+w];l=a.mean(2,keepdims=True)+1e-5
    def bl(c):
        for ax,n in((0,h),(1,w)):
            r=min(5,n-1);p=np.pad(c,[(r+1,r) if k==ax else (0,0) for k in range(3)],'edge').cumsum(ax);c=(p[2*r+1:]-p[:-2*r-1])/(2*r+1) if ax==0 else (p[:,2*r+1:]-p[:,:-2*r-1])/(2*r+1)
        return c
    k=bl(a.astype('f8'))/bl(l.astype('f8'));I[y:y+h,x:x+w]=l*(1+(k-1)*.72)
I=(np.sqrt(np.clip(I/6,0,1))*255+.5).astype('u1');S=(np.clip(S,0,1)*255+.5).astype('u1')
def enc(a,q):
    f=io.BytesIO();Image.fromarray(a).save(f,'JPEG',quality=q,subsampling=0);return 'data:image/jpeg;base64,'+base64.b64encode(f.getvalue()).decode()
z=lambda n:base64.b64encode(gzip.compress(open(d+n,'rb').read(),9)).decode()
o=dict(W=W,H=H,probes=m['probes'],ind=enc(I,88),sun=enc(S,85),boxes=z('boxes.bin'),faces=z('faces.bin'),pd=z('probes.bin'))
for k,v in o.items():
    if isinstance(v,str):print(k,len(v)//1024,'KB')
open('/tmp/g5/stone_data.js','w').write('window.STONE='+json.dumps(o,separators=(',',':'))+';')
