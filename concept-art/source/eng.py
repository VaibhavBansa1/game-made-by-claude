import numpy as np, ctypes as C
from PIL import Image
lib=C.CDLL('/root/art/r.so'); F=C.POINTER(C.c_float)
f32=lambda a:np.ascontiguousarray(a,np.float32); ptr=lambda a:a.ctypes.data_as(F)
rng=np.random.default_rng(7)
V=lambda *a:np.array(a,float)
norm=lambda v:v/(np.linalg.norm(v,axis=-1,keepdims=True)+1e-9)
def U(a,b,n=None):return rng.uniform(a,b,n)
# ---- noise
_G=rng.random((64,64,64))
def vn(p):
    i=np.floor(p).astype(int);f=p-i;f=f*f*(3-2*f);o=0
    for a in(0,1):
        for b in(0,1):
            for c in(0,1):
                o=o+_G[(i[:,0]+a)&63,(i[:,1]+b)&63,(i[:,2]+c)&63]*(f[:,0] if a else 1-f[:,0])*(f[:,1] if b else 1-f[:,1])*(f[:,2] if c else 1-f[:,2])
    return o
def fbm(p):return .55*vn(p)+.28*vn(p*2.1+7)+.17*vn(p*4.3+3)
def vnoise(p):return np.stack([fbm(p+o) for o in(0,17.3,41.7)],1)*2-1
class Cam:
    def __init__(s,W,H,pos,look,fov=60,roll=0,near=.12,focus=None,ap=0):
        s.W,s.H=W,H;s.pos=V(*pos);f=norm(V(*look)-s.pos);r=norm(np.cross(f,V(0,1,0)));r=-r if False else r
        # world: x right, y up, z forward
        r=norm(np.cross(V(0,1,0),f));u=np.cross(f,r);c,q=np.cos(roll),np.sin(roll);s.R=np.stack([c*r+q*u,-q*r+c*u,f]);s.f=H/2/np.tan(np.radians(fov)/2);s.near=near;s.focus=focus;s.ap=ap;s.zb=.04
    def __call__(s,P):
        v=(P-s.pos)@s.R.T;z=np.maximum(v[:,2],1e-3)
        return s.W/2+s.f*v[:,0]/z,s.H/2-s.f*v[:,1]/z,1/z,v[:,2]
    def coc(s,z):return 0*z if not s.focus else s.ap*np.abs(1/np.maximum(z,.1)-1/s.focus)*s.f
    def bias(s,k):return s.zb*k*k
class Scene:
    def __init__(s,cam,warp=None,fogc=(0,0,0),fog=.03,light=None,lpow=2.,seed=1):
        s.cam=cam;s.warp=warp or(lambda p:p);s.fog=fog;s.fogc=V(*fogc);s.light=light;s.lpow=lpow;s.P=[];s.L=[];s.Q=[]
        global rng;rng=np.random.default_rng(seed)
    def pts(s,p,col,i=1.,warp=True,size=0.,red=False,lit=1.):
        n=len(p)
        if n==0:return
        s.P.append((s.warp(p) if warp else p,np.broadcast_to(col,(n,3))*np.broadcast_to(i,(n,))[:,None],np.broadcast_to(size,(n,)),red,lit))
    def segs(s,a,b,col,i=1.,rough=.7,step=.5,warp=True,w=0.,red=False):
        a=np.atleast_2d(a).astype(float);b=np.atleast_2d(b).astype(float);L=np.linalg.norm(b-a,axis=1);k=np.maximum(1,np.ceil(L/step)).astype(int)
        ix=np.repeat(np.arange(len(a)),k);j=np.arange(len(ix))-np.repeat(np.cumsum(k)-k,k);t0=(j/k[ix])[:,None];t1=((j+1)/k[ix])[:,None];d=(b-a)[ix]
        A=a[ix]+d*t0;B=a[ix]+d*t1
        if warp:A,B=s.warp(A),s.warp(B)
        c=np.broadcast_to(col,(len(a),3))[ix]*np.broadcast_to(i,(len(a),))[ix][:,None]
        s.L.append((A,B,c,rough,w,red))
    def quad(s,o,u,v,step=1.,warp=True):
        o,u,v=map(lambda q:np.asarray(q,float),(o,u,v));n=max(1,int(np.ceil(np.linalg.norm(u)/step)));m=max(1,int(np.ceil(np.linalg.norm(v)/step)))
        i,j=[q.ravel() for q in np.meshgrid(np.arange(n),np.arange(m))]
        f=lambda a,b:o+u*(a/n)[:,None]+v*(b/m)[:,None]
        c=[f(i,j),f(i+1,j),f(i+1,j+1),f(i,j+1)]
        if warp:c=[s.warp(q) for q in c]
        s.Q.append(np.stack([c[0],c[1],c[2],c[0],c[2],c[3]],1).reshape(-1,3,3))
    def tri(s,t):s.Q.append(np.asarray(t,float).reshape(-1,3,3))
    def lit(s,p,c,k):
        if s.light is None:return c
        d=((p-s.light)**2).sum(1);return c+(V(1,.07,.035)*s.lpow*k)*(1/(.35+d)*(.25+c.max(1)*1.2))[:,None]
    def render(s):
        c=s.cam;W,H=c.W,c.H;q2=(H/1920)**2*1.7;z=np.zeros((H,W),np.float32);A=np.zeros((H,W,3),np.float32);R=np.zeros((H,W,3),np.float32)
        if s.Q:
            t=np.concatenate(s.Q);x,y,k,d=c(t.reshape(-1,3));v=f32(np.stack([x,y,k],1)).reshape(-1,9);ok=(d.reshape(-1,3)>c.near).all(1);v=f32(v[ok]);lib.tris(ptr(z),W,H,ptr(v),len(v))
        s.z=z
        for p,col,size,red,lit in s.P:
            x,y,k,d=c(p);ok=(d>c.near)&(x>-60)&(x<W+60)&(y>-60)&(y<H+60);x,y,k,d,p,col,size=[q[ok] for q in(x,y,k,d,p,col,size)]
            if not red:col=s.lit(p,col,lit)*np.exp(-np.maximum(d,0)*s.fog)[:,None]
            r=np.maximum(size*c.f*k,c.coc(d));lib.pts(ptr(R if red else A),ptr(z),W,H,ptr(f32(np.column_stack([x,y,k,r,col*q2,c.bias(k)]))),len(x))
        for a,b,col,rough,w,red in s.L:
            x,y,k,d=c(a);X,Y,K,D=c(b);ok=(d>c.near)&(D>c.near)&~((x<-60)&(X<-60)|(x>W+60)&(X>W+60)|(y<-60)&(Y<-60)|(y>H+60)&(Y>H+60))
            x,y,k,d,X,Y,K,D,a,col=[q[ok] for q in(x,y,k,d,X,Y,K,D,a,col)]
            if not red:col=s.lit(a,col,1)*np.exp(-np.maximum(d,0)*s.fog)[:,None]
            r=np.maximum(w*c.f*k,c.coc((d+D)/2));lw=H/960;r=np.maximum(r,.95*lw if lw>1.2 else 0);col=col*lw;lib.segs(ptr(R if red else A),ptr(z),W,H,ptr(f32(np.column_stack([x,y,k,X,Y,K,r,col,c.bias(k),np.full(len(x),rough)]))),len(x))
        return A,R
def down(a,k):h,w=a.shape[0]//k*k,a.shape[1]//k*k;return f32(a[:h,:w].reshape(h//k,k,w//k,k,-1).mean((1,3)))
def up(a,W,H):return np.stack([np.asarray(Image.fromarray(a[...,i]).resize((W,H),Image.BILINEAR)) for i in range(3)],-1)
def glow(a,r,k=4):
    r=r*a.shape[0]/960
    b=down(a,k);lib.blur(ptr(b),b.shape[1],b.shape[0],max(1,int(r/k)));return up(b,a.shape[1],a.shape[0])
def rays(a,cx,cy,n=48,L=.75,k=4):
    b=down(a,k);H,W=b.shape[:2];o=np.zeros_like(b);y,x=np.mgrid[:H,:W].astype(np.float32);cx/=k;cy/=k;w=0
    for i in range(n):
        t=1-L*(i+.5)/n;q=.94**i;X=np.clip(cx+(x-cx)*t,0,W-1).astype(int);Y=np.clip(cy+(y-cy)*t,0,H-1).astype(int);o+=q*b[Y,X];w+=q
    o=f32(o/w);lib.blur(ptr(o),W,H,1);return up(o,a.shape[1],a.shape[0])
def finish(A,R,name,bg=None,exp=1.,redc=None,rayI=1.,bloom=1.,rb=1.,ca=0.,vig=.5,haze=None,z=None,grain=.018):
    H,W=A.shape[:2];y,x=np.mgrid[:H,:W].astype(np.float32)
    o=A*1.;o+=bloom*(.35*glow(A,6)+.22*glow(A,30)+.12*glow(A,110))
    if bg is not None:o+=bg
    o+=R+rb*(.3*glow(R,5)+.17*glow(R,24)+.17*glow(R,85)+.13*glow(R,240,8))
    if redc and rayI:o+=rayI*rays(R+.0*A,*redc)
    if ca:
        cx,cy=W/2,H/2
        for c,s in((0,1+ca),(2,1-ca)):
            X=np.clip(cx+(x-cx)*s,0,W-1).astype(int);Y=np.clip(cy+(y-cy)*s,0,H-1).astype(int);o[...,c]=o[Y,X,c]
    r2=((x-W/2)/W)**2*1.6+((y-H/2)/H)**2*1.9;o*=np.clip(1-vig*r2*1.7,0,1)[...,None]
    o=np.maximum(o*exp,0);m=o.max(-1,keepdims=True);t=1-np.exp(-m);col=o/(m+1e-6)*t      # hue-keeping curve
    w=np.clip((m-1.6)/9,0,.8);col=col*(1-w)+w                                          # hot core
    col=np.clip(col,0,1)**(1/2.1)
    g=np.random.default_rng(3).normal(0,1,(H,W,1)).astype(np.float32);col=col+g*grain*(.35+col.mean(-1,keepdims=True))
    col=np.clip(col-.02,0,1)*1.02;base=np.array([.01,.014,.028]);col=base+col*(1-base)
    im=Image.fromarray((np.clip(col,0,1)*255).astype(np.uint8));im.save(f'out/{name}.png');return im
# ---- figure: smooth-union body, points projected on the skin
def body(pose):
    """pose: dict of directions in body space (x right, y up, z forward)."""
    g=lambda k,d:norm(V(*pose.get(k,d)))
    J={};pel=V(*pose.get('pelvis',(0,.95,0)));sp=g('spine',(0,1,0));rt=norm(V(*pose.get('hipR',(1,0,0))));sr=norm(V(*pose.get('shoulders',(1,0,0))))
    up=g('chest',sp);waist=pel+sp*.2;ch=waist+up*.22;nb=ch+up*.13;hd=g('neck',up);head=nb+hd*.225
    pr=[(pel-rt*.05,pel+rt*.05,.094,.094),(pel,waist,.108,.108),(waist-sr*.018,ch-sr*.05,.1,.106),(waist+sr*.018,ch+sr*.05,.1,.106),(ch-sr*.065,ch+sr*.065,.108,.108),(nb-sr*.15-up*.045,nb+sr*.15-up*.045,.058,.058),(nb-up*.03,nb+hd*.13,.05,.047)]
    face=norm(V(*pose.get('face',(0,0,1))));pr+=[(head+hd*.045-face*.02,head+hd*.02+face*.012,.093,.088),(head-hd*.0+face*.02,head-hd*.075+face*.04,.074,.05)]
    J.update(pel=pel,head=head,chest=ch)
    for s,n in((-1,'L'),(1,'R')):
        sh=nb+sr*s*.185-up*.05;el=sh+g('ua'+n,(s*.12,-1,0))*.29;wr=el+g('fa'+n,(s*.05,-1,.12))*.26;h=g('ha'+n,wr-el)
        pr+=[(sh,el,.053,.04),(el,wr,.041,.028),(wr,wr+h*.09,.03,.034),(wr+h*.09,wr+h*.17,.03,.014)]
        hp=pel+rt*s*.09-sp*.03;kn=hp+g('th'+n,(s*.04,-1,0))*.44;an=kn+g('sh'+n,(0,-1,-.03))*.43;f=g('ft'+n,(s*.15,-.12,1))
        pr+=[(hp,kn,.079,.053),(kn,kn+(an-kn)*.4,.053,.054),(kn+(an-kn)*.4,an,.054,.034),(an-f*.04-V(0,.02,0),an+f*.17-V(0,.025,0),.036,.026)]
        J['hand'+n]=wr+h*.1;J['foot'+n]=an;J['sh'+n]=sh;J['el'+n]=el;J['kn'+n]=kn
    return pr,J
KS=[.013]
def sdf(p,pr):
    k=KS[0]
    e=0
    for a,b,ra,rb in pr:
        ab=b-a;t=np.clip(((p-a)@ab)/(ab@ab+1e-9),0,1);d=np.linalg.norm(p-a-t[:,None]*ab,axis=1)-(ra+(rb-ra)*t);e=e+np.exp(-np.clip(d,-.6,.6)/k)
    return -k*np.log(e+1e-30)
def grad(p,pr):
    h=1.5e-3;return norm(np.stack([sdf(p+h*np.eye(3)[i],pr)-sdf(p-h*np.eye(3)[i],pr) for i in range(3)],1))
def skin(pr,n):
    A=np.array([(np.linalg.norm(b-a)+ra+rb)*(ra+rb) for a,b,ra,rb in pr]);ix=rng.choice(len(pr),n,p=A/A.sum());a=np.array([q[0] for q in pr])[ix];b=np.array([q[1] for q in pr])[ix];ra=np.array([q[2] for q in pr])[ix]
    L=np.linalg.norm(b-a,axis=1);t=np.clip(U(0,1,n)*(1+2*ra/(L+1e-6))-ra/(L+1e-6),0,1);p=a+(b-a)*t[:,None]+norm(rng.normal(size=(n,3)))*ra[:,None]
    for _ in range(4):p=p-sdf(p,pr)[:,None]*grad(p,pr)
    ok=np.abs(sdf(p,pr))<.003;p=p[ok];return p,grad(p,pr)
RED=V(1,.035,.02)
def figure(s,pose=None,at=(0,0,0),M=None,scale=1.,n=260000,slices=True,I=1.,shed=.0,shedv=(0,.3,-1),shedn=60000,occl=True,rim=1.6,prims=None,er=None,ks=.013,sl_=.0165):
    KS[0]=ks;pr,J=body(pose) if prims is None else (prims,{});M=np.eye(3) if M is None else M;T=lambda p:p@M.T*scale+V(*at)
    p,nr=skin(pr,n);p0=p
    if er:
        e=(fbm(p*7)-.5)*er[2]+(p-V(0,1,0))@V(*er[0])-er[1];kp=e+rng.normal(0,.012,len(p))<0;p0=np.concatenate([p[~kp]]*3+[p[kp][::14]]);p,nr=p[kp],nr[kp]
    w=T(p);nw=nr@M.T
    if hasattr(s.cam,'pos'):vd=norm(s.cam.pos-w)
    else:vd=np.broadcast_to(s.cam.vd,w.shape)
    fr=np.clip(1-np.abs((nw*vd).sum(1)),0,1);tex=fbm(p*9);sl=.5+.5*np.cos(p[:,1]*2*np.pi/sl_) if slices else np.ones(len(p))
    _,yy,_,_=s.cam(w);hp=min((yy.max()-yy.min())/s.cam.H,1.);xx=s.cam(w)[0];hp=max(hp,min(np.ptp(xx)/s.cam.H,1));ar=(hp/.73)**2;ex=I if prims is not None else I*ar*1.3e6/n;es=I*ar**.6*330000/max(shedn,1)
    lum=(.035+rim*fr**3+.5*np.clip(tex-.48,0,1))*(.2+1.2*sl**3)*rng.exponential(1,len(p))
    # solid core so the figure occludes itself: only front facing points
    if occl:
        k=rng.choice(len(w),min(len(w),90000));a=norm(np.cross(nw[k],V(.3,.8,.5)));b=np.cross(nw[k],a);o=w[k]-nw[k]*.012*scale;e=.011*scale
        s.tri(np.stack([o+a*e,o-a*e*.5+b*e*.87,o-a*e*.5-b*e*.87],1))
        lum=lum*((nw*vd).sum(1)>-.02)
    hot=np.clip(fr**3*.5,0,.4)[:,None];s.pts(w,RED*(1-hot)+hot*V(1,.42,.3),lum*ex,warp=False,red=True)
    if shed:
        q=rng.choice(len(p0),shedn);t=rng.exponential(shed,shedn);a=p0[q];d=V(*shedv)
        a=a+d*t[:,None]+vnoise(a*2.2+d*t[:,None]*1.1)*(.42*t[:,None]**.9)+rng.normal(size=a.shape)*.02*t[:,None]
        s.pts(T(a),RED,1.5*es*np.exp(-t*1.1)*rng.exponential(1,shedn),warp=False,red=True)
    s.J={k:T(v[None])[0] for k,v in J.items()};s.skin=(w,nw);return s
def rotm(ax,a):
    c,s=np.cos(a),np.sin(a);i,j=[(1,2),(2,0),(0,1)]['xyz'.index(ax)];m=np.eye(3);m[i,i]=m[j,j]=c;m[i,j]=-s;m[j,i]=s;return m
# ---- world kit
def slab(s,o,u,v,n,th=.35,c1=V(.16,.8,1.),c2=V(.75,.95,1.),I=1.,dens=2600,drip=1.,circuits=6,step=.6,dl=4.,texs=1.1):
    """o corner; u,v edge vectors; n unit up normal of slab."""
    o,u,v,n=map(lambda q:np.asarray(q,float),(o,u,v,n));lu,lv=np.linalg.norm(u),np.linalg.norm(v);ar=lu*lv;N=int(ar*dens);e=n*.012
    p=o+e+u*U(0,1,N)[:,None]+v*U(0,1,N)[:,None];t=fbm(p*texs);t2=vn(p*6);s.pts(p,c1*(1-t[:,None])+c2*t[:,None],I*.42*np.clip((t-.32)*2.4,.05,2)**1.7*(.4+t2)*rng.exponential(1,N))
    a=o+e;c=[a,a+u,a+u+v,a+v];d=[q-n*th-e for q in c]
    for i in range(4):
        s.segs(c[i],c[(i+1)%4],c2,I*1.5,rough=.45,step=step);s.segs(c[i],c[(i+1)%4],c1,I*.8,rough=.9,step=step,w=.012);s.segs(d[i],d[(i+1)%4],c1,I*.35,rough=.9,step=step);s.segs(c[i],d[i],c1,I*.6,step=step)
    s.quad(o,u,v,step);s.quad(o-n*th,u,v,step)
    for q,w in((o,u),(o+v,u),(o,v),(o+u,v)):
        s.quad(q-n*th,w,n*th,step);M=int(np.linalg.norm(w)*th*dens*1.2);h=U(0,1,M)**2
        s.pts(q-n*th*h[:,None]+w*U(0,1,M)[:,None]+(q-o-(u+v)/2+w/2)*.004,c1,I*.35*rng.exponential(1,M))
    uu,vv=u/lu,v/lv
    for _ in range(int(ar*circuits/4)):       # circuit scratches in the surface
        q=o+e+u*U(0,1)+v*U(0,1)
        for k in range(rng.integers(2,5)):
            r=q+(uu if k%2 else vv)*U(-1,1)*.7;f=r-o;r=o+e+uu*np.clip(f@uu,0,lu)+vv*np.clip(f@vv,0,lv);s.segs(q,r,c1,I*.55*U(.2,1),rough=.6);q=r
    if drip:
        M=int(ar*900*drip);h=rng.exponential(1,M)*.9;p=o-n*th+u*U(0,1,M)[:,None]+v*U(0,1,M)[:,None];s.pts(p-n*h[:,None]+vnoise(p*.9)*.12*h[:,None],c1,I*.33*np.exp(-h*.5)*rng.exponential(1,M))
        k=int(ar*3*drip);p=o-n*th+u*U(0,1,k)[:,None]+v*U(0,1,k)[:,None];s.segs(p,p-n*U(.2,dl,k)[:,None]*U(.2,1,k)[:,None],c1,I*.3*U(.1,1,k),rough=.9)
def tower(s,x,y0,z,w,h,d,c1,c2,I=1.,glitch=.0,dens=60,step=2.,sl=None):
    y=y0
    while y<y0+h:
        hh=min(U(1.5,6),y0+h-y);dx,dz=(rng.normal(0,glitch,2) if U(0,1)<.55 else (0,0));X,Z=x-w/2+dx,z-d/2+dz
        b=[V(X,y,Z),V(X+w,y,Z),V(X+w,y,Z+d),V(X,y,Z+d)];H=V(0,hh-.05,0)
        for i in range(4):
            a,c=b[i],b[(i+1)%4];s.segs(a,c,c1,I*.55,step=step);s.segs(a+H,c+H,c1,I*.4,step=step);s.segs(a,a+H,c2,I*.8,step=step);s.quad(a,c-a,H,step)
            L=np.linalg.norm(c-a);n=int(L*hh*dens);v=np.round(U(0,hh/.42,n))*.42/hh;v=np.where(U(0,1,n)<.35,U(0,1,n),np.minimum(v,1));u=U(0,1,n)
            p=a+(c-a)*u[:,None]+H*v[:,None];t=vn(np.column_stack([p[:,0]*.9+p[:,2]*.9,np.floor(p[:,1]/.42)*3.1,p[:,2]*.3]));p=p+(p-V(X+w/2,0,Z+d/2))*V(1,0,1)*.004
            s.pts(p,c1*(1-t[:,None])+c2*t[:,None],I*.9*np.clip(t*2.1-.75,.02,2)**2*rng.exponential(1,n))
        s.quad(b[0],b[1]-b[0],b[3]-b[0],step);s.quad(b[0]+H,b[1]-b[0],b[3]-b[0],step);y+=hh
def frame(s,c,r,u,w,h,col,I=1.,step=.5,dust=1500,rough=.5):
    c,r,u=V(*c),norm(V(*r)),norm(V(*u));q=[c-r*w/2,c+r*w/2,c+r*w/2+u*h,c-r*w/2+u*h]
    for i in range(4):
        a,b=q[i],q[(i+1)%4];s.segs(a,b,col,I*1.3,rough=rough,step=step);s.segs(a,b,col,I*.5,rough=.95,step=step,w=.015)
        n=int(dust*np.linalg.norm(b-a)/8);t=U(0,1,n)[:,None];s.pts(a+(b-a)*t+rng.normal(size=(n,3))*.05*rng.exponential(1,(n,1)),col,I*.35*rng.exponential(1,n))
def stairs(s,o,run,rise,wid,n,c1,c2,I=1.,dens=2200):
    o,run,rise,wid=map(lambda q:np.asarray(q,float),(o,run,rise,wid))
    for i in range(n):
        a=o+(run+rise)*i
        for q,e in((a,rise),(a+rise,run)):
            s.quad(q,wid,e,.6);s.segs(q+e,q+e+wid,c2,I*1.2,rough=.5);s.segs(q,q+e,c1,I*.8);s.segs(q+wid,q+wid+e,c1,I*.8)
            m=int(np.linalg.norm(wid)*np.linalg.norm(e)*dens);nn=norm(np.cross(rise,run))*0;p=q+wid*U(0,1,m)[:,None]+e*U(0,1,m)[:,None];t=fbm(p*1.6);s.pts(p-run*.01+rise*.02,c1,I*(.5 if e is run else .2)*np.clip(t*2-.6,.05,2)*rng.exponential(1,m))
def dust(s,n,lo,hi,col,I=.5,size=0,thr=.45,f=.35):
    p=U(0,1,(n,3))*(V(*hi)-V(*lo))+V(*lo);t=fbm(p*f);k=t>thr;s.pts(p[k],col,I*(t[k]-thr)*6*rng.exponential(1,k.sum()),size=size,lit=.6)

class Iso:
    """isometric at the bottom of the frame, flat side view at the top"""
    vd=norm(V(-1,.8,-1))
    def __init__(s,W,H,c,width,y0,y1):s.W,s.H=W,H;s.c=V(*c);s.sc=W/width;s.f=1.;s.near=-1e9;s.y0,s.y1=y0,y1
    def __call__(s,P):
        x,y,z=P.T;t=np.clip((y-s.y0)/(s.y1-s.y0),0,1);t=t*t*(3-2*t);g=1-t;x=x-s.c[0];z=z-s.c[2];y=y-s.c[1]
        sx=x*(.866+.134*t)-z*.866*g;sy=y+(x+z)*.5*g;d=x*g+z-y*.8*g;return s.W/2+s.sc*sx,s.H/2-s.sc*sy,(60-d)*.01,d
    def coc(s,z):return 0*z
    def bias(s,k):return 0*k+.0005
def hand(w,d,n,side,curl=(.25,.35,.3),spread=.12,fa=None,sc=1.):
    """w wrist, d finger direction, n back of hand, side +1: thumb to +cross"""
    w=V(*w);d=norm(V(*d));n=norm(V(*n)-(V(*n)@d)*d);a=np.cross(n,d)*side;pr=[];fa=norm(V(*fa)) if fa is not None else -d
    pr+=[(w,w+fa*.12*sc,.026*sc,.034*sc),(w+fa*.12*sc,w+fa*.34*sc,.034*sc,.046*sc)]
    for i,(o,L) in enumerate(((.034,.98),(.012,1.1),(-.011,1.02),(-.032,.8))):
        k=w+(d*(.098-.004*abs(i-1))+a*o)*sc;pr.append((w+a*o*.55*sc,k,.017*sc,.0135*sc));u=norm(d+a*(1.2-i)*spread);p=k
        for l,r0,r1,c in((.044,.0115,.0098,curl[0]),(.028,.0098,.0088,curl[1]),(.022,.0088,.0072,curl[2])):
            c=c*(1+.18*i);u=norm(u*np.cos(c)-n*np.sin(c));q=p+u*l*L*sc;pr.append((p,q,r0*sc,r1*sc));p=q
    p=w+(d*.02+a*.026)*sc;u=norm(d*.75+a*.8-n*.2)
    for l,r0,r1 in((.045,.017,.0135),(.034,.0125,.011),(.027,.011,.0085)):
        q=p+u*l*sc;pr.append((p,q,r0*sc,r1*sc));p=q;u=norm(u+d*.35)
    return pr
def rrot():
    q=norm(rng.normal(size=4));w,x,y,z=q;return np.array([[1-2*(y*y+z*z),2*(x*y-z*w),2*(x*z+y*w)],[2*(x*y+z*w),1-2*(x*x+z*z),2*(y*z-x*w)],[2*(x*z-y*w),2*(y*z+x*w),1-2*(x*x+y*y)]])
def shard(s,c,a,b,th,M,**k):
    M=np.asarray(M);u,v,n=M.T;slab(s,V(*c)-u*a/2-v*b/2,u*a,v*b,n,th=th,**k)
def back(W,H,blobs):
    yy,xx=np.mgrid[:H,:W].astype(np.float32)/H;o=0
    for x,y,r,c in blobs:o=o+np.exp(-((xx-x*W/H)**2+(yy-y)**2)/r**2)[...,None]*V(*c)
    return o.astype(np.float32)
