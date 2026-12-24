import numpy as np
from PIL import Image
W,H=1920,1200;OW,OH=1200,750
L=[np.nan_to_num(np.fromfile(f'out/l{i}.f32','f4').reshape(H,W,3),nan=0,posinf=0,neginf=0) for i in range(9)]
N=L[3]*2-1;D=L[5][...,:1]
def den(im,lv,fa=None):
    for s in lv:
        a=np.zeros_like(im);w=np.zeros(im.shape[:2]+(1,),'f4')
        for dy in(-2,-1,0,1,2):
            for dx in(-2,-1,0,1,2):
                k=[1,.7,.25][abs(dx)]*[1,.7,.25][abs(dy)];o=(dy*s,dx*s)
                r=lambda q:np.roll(q,o,(0,1))
                g=k*np.clip((N*r(N)).sum(2,keepdims=True),0,1)**24*np.exp(-np.abs(D-r(D))*160)
                a+=r(im)*g;w+=g
        im=a/np.maximum(w,1e-4)
    return im
from concurrent.futures import ThreadPoolExecutor as T
with T(4) as t:
    g=t.submit(den,L[6],(1,2,4));a=t.submit(den,L[2][...,1:],(1,2));f=t.submit(den,L[7],(1,));v=None
    L[6]=g.result();A=a.result();L[7]=f.result()
L[2]=np.dstack([L[2][...,0],A])
s=L[8][...,0]
for k in(3,6):
    q=np.zeros_like(s)
    for i in range(-3,4):q+=np.roll(s,i*k//3,0)
    s=np.zeros_like(q)
    for i in range(-3,4):s+=np.roll(q/7,i*k//3,1)
    s/=7
fig=(np.abs(L[5][...,2]-.5)<.1)*1.;em=(L[5][...,2]>.9)*1.
L[8]=np.dstack([L[5][...,1],L[8][...,1],fig]);L[5]=np.dstack([L[5][...,0],s,em])
L[6]=np.sqrt(np.clip(L[6]/6,0,1));L[7]=np.sqrt(np.clip(L[7]/10,0,1))
import os;tot=0
os.makedirs('tex',exist_ok=True)
for i,l in enumerate(L):
    ch=[np.array(Image.fromarray(l[...,c].astype('f4')).resize((OW,OH),Image.LANCZOS if i in(3,4) else Image.BOX)) for c in range(3)]
    Image.fromarray((np.clip(np.dstack(ch),0,1)*255+.5).astype('u1')).save(f'tex/{i}.jpg',quality={1:78,4:68,5:90,8:78,0:90}.get(i,84),subsampling=0);n=os.path.getsize(f'tex/{i}.jpg');tot+=n;print(i,n)
print(tot)
