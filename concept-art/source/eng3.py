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
def finish(A,R,name,bg=None,exp=1.,redc=None,rayI=1.,bloom=1.,rb=1.,ca=0.,vig=.5,haze=None,z=None,hz=(4,9),grain=.018):
    H,W=A.shape[:2];y,x=np.mgrid[:H,:W].astype(np.float32)
    o=A*1.;o+=bloom*(.35*glow(A,6)+.22*glow(A,30)+.12*glow(A,110))
    if bg is not None:
        d=1/np.maximum(z,1e-4);h=1-np.exp(-np.maximum(d-hz[0],0)/hz[1]);h=np.repeat(h[...,None],3,2).astype(np.float32);h=.6*h+.4*glow(h,5);o+=bg*h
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
    im=Image.fromarray((np.clip(col,0,1)*255).astype(np.uint8));im.save(f'out3/{name}.png');return im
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
RED=V(.95,.05,.03)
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
lib.setg(ptr(f32(_G.ravel())))
def _c(fn,p):p=f32(p);o=np.empty(len(p),np.float32);fn(ptr(p),ptr(o),len(p));return o
vn=lambda p:_c(lib.cvn,p)
fbm=lambda p:_c(lib.cfbm,p)
KEY=norm(V(-.42,.88,-.2))
def jag(a=.05,f=1.7):
    return lambda p:p+vnoise(p*f)*a+(vnoise(p*f*3.7+9))*a*.45
def frames(n,tilt):                       # n random rotations, tilt = strength per item
    ax=norm(rng.normal(size=(n,3)));a=rng.normal(size=n)*tilt;c,s=np.cos(a),np.sin(a);x,y,z=ax.T;C=1-c
    return np.stack([np.stack([c+x*x*C,x*y*C-z*s,x*z*C+y*s],1),np.stack([y*x*C+z*s,c+y*y*C,y*z*C-x*s],1),np.stack([z*x*C-y*s,z*y*C+x*s,c+z*z*C],1)],1)
_B=np.array([(x,y,z) for x in(-1,1) for y in(-1,1) for z in(-1,1)],float)
BF=np.array([(0,1,3),(0,3,2),(4,6,7),(4,7,5),(0,4,5),(0,5,1),(2,3,7),(2,7,6),(0,2,6),(0,6,4),(1,5,7),(1,7,3)])
BE=np.array([(a,b) for a in range(8) for b in range(a+1,8) if np.abs(_B[a]-_B[b]).sum()==2])
_a=np.arange(6)*np.pi/3;_H=np.concatenate([np.column_stack([np.cos(_a),0*_a+1,np.sin(_a)]),np.column_stack([np.cos(_a),0*_a-1,np.sin(_a)])])
HF=np.array([(0,i,i+1) for i in range(1,5)]+[(6,6+i,7+i) for i in range(1,5)]+[t for i in range(6) for t in((i,(i+1)%6,6+i),((i+1)%6,6+(i+1)%6,6+i))])
HE=np.array([(i,(i+1)%6) for i in range(6)]+[(6+i,6+(i+1)%6) for i in range(6)]+[(i,6+i) for i in range(6)])
_g=(1+5**.5)/2;_I=norm(np.array([(-1,_g,0),(1,_g,0),(-1,-_g,0),(1,-_g,0),(0,-1,_g),(0,1,_g),(0,-1,-_g),(0,1,-_g),(_g,0,-1),(_g,0,1),(-_g,0,-1),(-_g,0,1)],float))
IF=np.array([(0,11,5),(0,5,1),(0,1,7),(0,7,10),(0,10,11),(1,5,9),(5,11,4),(11,10,2),(10,7,6),(7,1,8),(3,9,4),(3,4,2),(3,2,6),(3,6,8),(3,8,9),(4,9,5),(2,4,11),(6,2,10),(8,6,7),(9,8,1)])
IE=np.array(sorted({tuple(sorted((t[i],t[(i+1)%3]))) for t in IF for i in range(3)}))
def mesh(s,Vt,F,E,c1,c2,I=1.,dens=26000,maxe=.5,warp=True,ei=1.,d0=5.,pi=1.,tex=1.3,cap=5.):
    """instanced convex pieces. Point density is constant on screen."""
    n=len(Vt);cen=Vt.mean(1);T=Vt[:,F].reshape(-1,3,3);cc=np.repeat(cen,len(F),0);N=np.cross(T[:,1]-T[:,0],T[:,2]-T[:,0]);ar=np.linalg.norm(N,axis=1)/2;N=norm(N);m=T.mean(1);fl=((m-cc)*N).sum(1)<0;N[fl]*=-1
    I=np.broadcast_to(I,(n,));If=np.repeat(I,len(F));cp=s.cam.pos;v=cp-m;dd=np.linalg.norm(v,axis=1);vis=((v*N).sum(1)>-.15*dd)
    fz=(m-cp)@s.cam.R[2];big=np.sqrt(ar)*2;vis&=fz>-big
    Q=T[vis]                                                              # solid faces
    for _ in range(9):
        e=np.linalg.norm(Q-np.roll(Q,-1,1),axis=2);L=e.max(1);dq=np.linalg.norm(Q.mean(1)-cp,axis=1);b=L>maxe*np.maximum(1,dq/7)
        if not b.any():break
        q=Q[b];k=e[b].argmax(1);r=np.arange(len(q));A,B,C_=q[r,k],q[r,(k+1)%3],q[r,(k+2)%3];M=(A+B)/2;Q=np.concatenate([Q[~b],np.stack([A,M,C_],1),np.stack([M,B,C_],1)])
    w=s.warp(Q.reshape(-1,3)) if warp else Q.reshape(-1,3);s.Q.append(w.reshape(-1,3,3))
    de=np.minimum(dens*d0**2/np.maximum(dd,.5)**2,dens)*np.clip((v*N).sum(1)/dd,.12,1)*vis;k=rng.poisson(np.minimum(ar*de,4e5));ix=np.repeat(np.arange(len(T)),k)
    a,b=rng.random((2,len(ix)));f=a+b>1;a[f],b[f]=1-a[f],1-b[f];t=T[ix];p=t[:,0]+(t[:,1]-t[:,0])*a[:,None]+(t[:,2]-t[:,0])*b[:,None]+N[ix]*.006
    g=fbm(p*tex);h=vn(p*7.);sh=np.clip(N[ix]@KEY,0,1)**1.6*1.25+.05;crack=np.clip(1-np.abs(fbm(p*tex*1.7+31)-.5)*26,0,1)
    lum=sh*np.clip((g-.22)*2.,.12,2)*(.5+.8*h)+crack*.5*(.3+sh);mixv=np.clip(sh*.9+g-.45,0,1)[:,None]
    s.pts(p,c1*(1-mixv)+c2*mixv,1.5*pi*If[ix]*lum*rng.gamma(2.,.5,len(p)),warp=warp)
    A=Vt[:,E[:,0]].reshape(-1,3);B=Vt[:,E[:,1]].reshape(-1,3);ie=np.repeat(I,len(E));out=norm((A+B)/2-np.repeat(cen,len(E),0))*.012
    dm=np.linalg.norm((A+B)/2-cp,axis=1);ok=((A+B)/2-cp)@s.cam.R[2]>-2;fd=np.clip(1.25-dm*.018,.3,1);s.segs((A+out)[ok],(B+out)[ok],c1*.45+c2*.55,(ie*ei*.5*fd*rng.uniform(.35,1.25,len(A)))[ok],rough=.62,step=.14 if maxe<.6 else .3,warp=warp)
def boxes(s,C_,Hs,c1,c2,tilt=0,**k):
    R=frames(len(C_),np.broadcast_to(tilt,(len(C_),)));mesh(s,np.einsum('nij,nvj->nvi',R,_B[None]*Hs[:,None])+C_[:,None],BF,BE,c1,c2,**k)
def hexes(s,C_,r,h,c1,c2,tilt=0,rot=0,**k):      # C_ = top centre
    R=frames(len(C_),np.broadcast_to(tilt,(len(C_),)));q=_H[None]*np.stack([r,h/2,r],1)[:,None];q[:,:,1]-=h[:,None]/2;mesh(s,np.einsum('nij,nvj->nvi',R,q)+C_[:,None],HF,HE,c1,c2,**k)
def rocks(s,C_,r,c1,c2,**k):
    n=len(C_);q=_I[None]*U(.55,1.25,(n,12,1))*r[:,None,None]*U(.55,1.3,(n,1,3));mesh(s,np.einsum('nij,nvj->nvi',frames(n,2.),q)+C_[:,None],IF,IE,c1,c2,ei=.45,pi=1.3,**k)
def kd(x0,z0,x1,z1,mn,mx,p=.25):
    w,d=x1-x0,z1-z0
    if max(w,d)<mn*2 or(max(w,d)<mx and rng.random()<p):return[(x0,z0,x1,z1)]
    t=U(.28,.72)
    if w*U(.7,1.4)>d:return kd(x0,z0,x0+w*t,z1,mn,mx,p)+kd(x0+w*t,z0,x1,z1,mn,mx,p)
    return kd(x0,z0,x1,z0+d*t,mn,mx,p)+kd(x0,z0+d*t,x1,z1,mn,mx,p)
def cubes_platform(s,cx,y,z0,z1,w,c1,c2,path=.9,brk=0.,I=1.,rise=.8,depth=2.6,mn=.16,mx=1.1,xf=None,frac=.45,**k):
    """many cuboids grown into one another; calm along the path, broken at the rim"""
    r=np.array(kd(cx-w/2,z0,cx+w/2,z1,mn,mx));c=(r[:,:2]+r[:,2:])/2;h=(r[:,2:]-r[:,:2])/2;n=len(r)
    e=np.clip((np.abs(c[:,0]-cx)-path)/(w/2-path),0,1);ez=np.clip(1-np.minimum(c[:,1]-z0,z1-c[:,1])/1.2,0,1);f=vn(np.column_stack([c[:,0]*.9,0*c[:,0],c[:,1]*.9]))
    top=y+rng.normal(size=n)*.05+(rng.random(n)<.4)*U(-.12,.12,n)+e*(f-.42)*rise*2.4*U(.4,1.3,n);bot=y-.35-depth*(1-.75*np.maximum(e,ez*.8))*U(.25,1.,n)
    keep=rng.random(n)>.55*np.maximum(e,ez)**2.;b=np.maximum(e**2,ez**1.5)*brk*(rng.random(n)<.6)
    bot=np.where(b>.2,top-U(.15,.6,n),bot);C_=np.column_stack([c[:,0]+np.sign(c[:,0]-cx)*b*U(0,.9,n),(top+bot)/2+b*rng.normal(size=n)*.6,c[:,1]+b*rng.normal(size=n)*.3]);Hs=np.column_stack([h[:,0]*U(.93,1.22,n),(top-bot)/2,h[:,1]*U(.93,1.22,n)])
    Hs[:,[0,2]]*=(1-.35*b)[:,None]
    m=int(n*frac);j=rng.integers(0,n,m);sg=rng.choice([-1,1],m);q=Hs[j]*U(.25,.6,(m,3));C2_=C_[j]+np.column_stack([sg*Hs[j,0],U(-1,-.1,m)*Hs[j,1],rng.choice([-1,1],m)*Hs[j,2]])  # smaller cuboids biting into the big ones
    C_=np.concatenate([C_[keep],C2_]);Hs=np.concatenate([Hs[keep],q]);t=np.concatenate([b[keep]*.5,0*sg])
    if xf:return C_,Hs,t
    boxes(s,C_,Hs,c1,c2,tilt=t,I=I,**k)
def mass(s,lo,hi,c1,c2,n=60,I=.8,axis=None,**k):
    """monolith: cuboids of every size fused around a core"""
    lo,hi=V(*lo),V(*hi);sz=hi-lo;f=rng.random((n,1))**1.7*.5+.06;Hs=sz*f*U(.35,1.1,(n,3))*.62;C_=lo+sz*U(0,1,(n,3));C_=(lo+hi)/2+(C_-(lo+hi)/2)*(1-.55*f)
    C_=np.concatenate([(lo+hi)[None]/2,C_]);Hs=np.concatenate([sz[None]*.36,Hs]);boxes(s,C_,Hs,c1,c2,I=I,maxe=1.2,**k)
def debris(s,n,fn,c1,c2,size=.09,I=.9,**k):
    C_=fn(n);C_=C_[(np.linalg.norm(C_-s.cam.pos,axis=1)>2.6)&~((C_[:,2]<1.)&(np.abs(C_[:,0])<1.1))];n=len(C_);r=size*rng.pareto(2.2,n)+size*.35;rocks(s,C_,np.minimum(r,size*4.5),c1,c2,I=I,**k)
# ---- people
def man(pose,arms=True,coat=False):
    pr,J=body(pose);pel,ch,head=J['pel'],J['chest'],J['head'];up=norm(ch-pel);rt=norm(J['shR']-J['shL']);fw=np.cross(rt,up);fw=fw if fw@V(*pose.get('face',(0,0,1)))>-.5 else -fw
    pr=[q for q in pr];nb=ch+up*.13
    pr+=[(nb-rt*.19-up*.05,nb+rt*.19-up*.05,.066,.066),(ch-rt*.09+up*.02+fw*.02,ch+rt*.09+up*.02+fw*.02,.115,.115),(ch-up*.14-rt*.05,ch-up*.14+rt*.05,.108,.108)]
    for s_ in'LR':a,h=J['foot'+s_],0
    return pr,J,fw,rt,up
def contour(p,f=.02,w=.07):return .5+.5*np.cos(2*np.pi*(p[:,1]+w*(fbm(p*5.)-.5))/f)
def lay(s,w,col,i,warp=False):s.pts(w,col,i,warp=warp,red=True)
def solid(s,w,nw,e=.012,m=90000,inset=.012):
    k=rng.choice(len(w),min(m,len(w)));a=norm(np.cross(nw[k],V(.3,.8,.5)));b=np.cross(nw[k],a);o=w[k]-nw[k]*inset;s.tri(np.stack([o+a*e,o-a*e*.5+b*e*.87,o-a*e*.5-b*e*.87],1))
def gain(s,w,n):
    x,y,_,_=s.cam(w);hp=max(np.ptp(y),np.ptp(x))/s.cam.H;return (hp/.73)**2*1.3e6/n
def hero_shards(s,pose,at,M,sc=1.,n=900000,I=.8,cells=420,er=((1,.35,0),.16,.5),fly=.5,flyd=(.8,.6,-.4)):
    """a body made of broken plates, light leaking through the cracks"""
    KS[0]=.013;pr,J,fw,rt,up=man(pose);T=lambda p:p@M.T*sc+V(*at);p,nr=skin(pr,n);n=len(p);sd=rng.choice(len(p),cells);S_,Ns=p[sd],nr[sd];S_=S_+rng.normal(size=S_.shape)*.004
    ix=np.empty(len(p),int);d1=np.empty(len(p));d2=np.empty(len(p))
    for a in range(0,len(p),60000):
        q=p[a:a+60000];D=((q[:,None]-S_[None])**2*1.).sum(2)+.02*(1-nr[a:a+60000]@Ns.T);o=np.argpartition(D,1,1)[:,:2];e=np.take_along_axis(D,o,1);sw=e[:,0]>e[:,1];o[sw]=o[sw][:,::-1];e=np.sort(e,1);ix[a:a+60000]=o[:,0];d1[a:a+60000],d2[a:a+60000]=e.T
    edge=np.sqrt(d2)-np.sqrt(d1);pl=((p-S_[ix])*Ns[ix]).sum(1);off=rng.uniform(-.004,.02,cells);p=p-Ns[ix]*(pl*.88)[:,None]+Ns[ix]*off[ix][:,None]
    ev=(fbm(S_*6)-.5)*er[2]+(S_-V(0,1,0))@V(*er[0])-er[1];loose=np.clip(ev*3.2,0,1.6)*(ev>0)*rng.uniform(.5,1.4,cells);R=frames(cells,np.minimum(loose*2.2,2.5))
    mv=V(*flyd)*loose[:,None]*fly+vnoise(S_*3)*loose[:,None]*.42;p=np.einsum('nij,nj->ni',R[ix],(p-S_[ix])*(1-.35*np.minimum(loose,1.2))[ix][:,None])+S_[ix]+mv[ix];nn=np.einsum('nij,nj->ni',R[ix],Ns[ix])
    w=T(p);nw=nn@M.T;vd=norm(s.cam.pos-w);fc=(nw*vd).sum(1);fr=np.clip(1-np.abs(fc),0,1);solid(s,w,nw,.010*sc,130000,.010*sc);g=gain(s,w,n)
    ed=np.exp(-(edge/.0035)**2);sh=np.clip(nw@norm(V(-.5,.7,-.2)),0,1);ht=.5+.5*np.cos(2*np.pi*((p*Ns[(ix*7)%cells]).sum(1))/.011)
    lum=(1.5*ed+.05+.30*sh*ht**3+.5*fr**3)*(fc>-.05);hot=(ed*.38)[:,None];lay(s,w,RED*(1-hot)+hot*V(1,.42,.3),lum*I*g*rng.exponential(1,n))
    m=n//3;q=rng.choice(np.flatnonzero(ev[ix]>-.12),m);t=rng.exponential(.3,m);a=p[q]+V(*flyd)*t[:,None]+vnoise(p[q]*2.4+t[:,None])*.6*t[:,None];lay(s,T(a),RED,.55*I*g*np.exp(-t*2)*rng.exponential(1,m))
    s.J={k:T(v[None])[0] for k,v in J.items()}
def hero_threads(s,pose,at,M,sc=1.,I=.8,ns=2600,er=((1,.35,0),.2,.45),flyd=(.8,.55,-.4)):
    """a body wound out of threads that is coming unwound"""
    KS[0]=.014;pr,J,fw,rt,up=man(pose);T=lambda p:p@M.T*sc+V(*at);p,_=skin(pr,int(ns*1.6));p=p[:ns];n=len(p);X=[p];ax=norm(vnoise(p*1.7)+V(0,1.5,0));sg=rng.choice([-1,1],n)[:,None]
    q0,nq=skin(pr,160000);solid(s,T(q0-nq*.012),nq@M.T,.012*sc,90000)
    ev=lambda p:(fbm(p*5)-.5)*er[2]+(p-V(0,1,0))@V(*er[0])-er[1];free=np.zeros(n,bool);v=np.zeros_like(p)
    for k in range(70):
        g=grad(p,pr);d=norm(np.cross(g,ax+vnoise(p*3)*1.1))*sg;new=(~free)&(ev(p)>0)&(rng.random(n)<.10);v[new]=d[new]*.5+V(*flyd)*.5;free|=new
        v=np.where(free[:,None],norm(v*.86+(V(*flyd)*.8+vnoise(p*2.6)*1.5)*.14),d);p=p+v*np.where(free,.024,.012)[:,None];z=p-sdf(p,pr)[:,None]*grad(p,pr);p=np.where(free[:,None],p,z+0*g);X.append(p)
    X=np.stack(X);A=T(X[:-1].reshape(-1,3));B=T(X[1:].reshape(-1,3));b=np.tile(rng.exponential(1,n)**1.3,len(X)-1)*np.repeat(np.linspace(1,.35,len(X)-1),n);s.segs(A,B,RED*.85+V(1,.4,.3)*.15,I*.62*b,rough=.35,step=1,warp=False,red=True)
    q=X[-25:].reshape(-1,3);f=np.tile(free,25);q=q[f];m=260000;q=q[rng.integers(0,len(q),m)]+rng.normal(size=(m,3))*.03*rng.exponential(1,(m,1));g=gain(s,A,m);lay(s,T(q),RED,.11*I*g*rng.exponential(1,m))
    s.J={k:T(v[None])[0] for k,v in J.items()}
def hero_coat(s,pose,at,M,sc=1.,n=700000,I=.8,wind=(.5,.12,-.35),hem=1.):
    """hooded, long torn coat drawn in flowing contour lines"""
    KS[0]=.02;pr,J,fw,rt,up=man(pose);pel,ch,head=J['pel'],J['chest'],J['head'];nb=ch+up*.13;hd=norm(head-nb)
    pr+=[(nb-rt*.2-up*.055,nb+rt*.2-up*.055,.07,.07),(ch-rt*.07,ch+rt*.07,.145,.145),(ch-up*.2-rt*.05,ch-up*.2+rt*.05,.135,.135),(nb-hd*.0-fw*.02,nb+hd*.06-fw*.03,.1,.085),
         (head+hd*.035-fw*.035,head+hd*.0-fw*.02,.128,.122),(head+hd*.06-fw*.05,head+hd*.09-fw*.2,.11,.03),(head-hd*.06-fw*.03,nb+hd*.01-fw*.03,.125,.155)]
    for q in'LR':pr+=[(J['sh'+q],J['el'+q],.078,.07),(J['el'+q],J['el'+q]*.2+J['hand'+q]*.8,.07,.074)]
    T=lambda p:p@M.T*sc+V(*at);p,nr=skin(pr,n);n=len(p);fc=head+fw*.085-hd*.015;hole=(((p-fc)@rt)/.075)**2+(((p-fc)@hd)/.105)**2;inn=((p-head)@fw>.02)&(hole<1);ed=np.exp(-((np.sqrt(hole)-1.05)/.07)**2)*((p-head)@fw>.0)*((p-nb)@hd>.05)
    w=T(p);nw=nr@M.T;vd=norm(s.cam.pos-w);c=(nw*vd).sum(1);fr=np.clip(1-np.abs(c),0,1);solid(s,w,nw,.012*sc);g=gain(s,w,n)
    l=contour(p,.021,.16);lum=(.03+1.2*fr**3+.55*l**5*(.25+np.clip(nw@norm(V(-.5,.6,-.3)),0,1)))*(c>-.02)*np.where(inn,.02,1)+ed*1.3;lay(s,w,RED*.9+V(1,.4,.3)*.1,lum*I*g*rng.exponential(1,n))
    m=n;th=U(-np.pi+.28,np.pi-.28,m);t=U(0,1,m)**.75*1.05*hem                                  # skirt of the coat, open in front
    def cloth(th,t):
        fo=np.sin(th*7+2.2*vn(np.column_stack([th*1.3,t*1.5,0*t]))*3)*.05*t+np.sin(th*3+1)*.05*t;r=.142+.17*t**1.1+fo;a=pel+up*(.16-.02*t)[:,None]-up*(t*.86)[:,None] if False else pel+up*.16-np.outer(t*.86,V(0,1,0))
        o=a+rt*(r*1.12*np.sin(th))[:,None]-fw*(r*.92*np.cos(th))[:,None];return o+V(*wind)*(t**2*.55)[:,None]+vnoise(np.column_stack([th*.8,t*2,0*t+3]))*(.11*t**1.5)[:,None]
    q=cloth(th,t);e=1e-2;nn=norm(np.cross(cloth(th+e,t)-q,cloth(th,t+e)-q));tear=.70+.42*(vn(np.column_stack([th*3.2,0*th,0*th]))-.3)+.2*(vn(np.column_stack([th*11,0*th+5,0*th]))-.5)-(t/hem);kp=tear+rng.normal(size=m)*.03>0
    w=T(q);nw=nn@M.T;vd=norm(s.cam.pos-w);c=np.abs((nw*vd).sum(1));fr=1-c;solid(s,w[kp],nw[kp]*np.sign((nw[kp]*vd[kp]).sum(1))[:,None],.014*sc,80000)
    st=.5+.5*np.cos(th*46+7*vn(np.column_stack([th*2,t*2.2,0*t])));rim=np.exp(-np.abs(tear)/.018)+np.exp(-np.abs(np.abs(th)-(np.pi-.28))/.02);lum=.03+.9*fr**3+.5*st**6*(.4+fr)+1.2*rim;lay(s,w[kp],RED*.9+V(1,.4,.3)*.1,(lum*I*g*1.1*rng.exponential(1,m))[kp])
    k=np.flatnonzero(~kp&(tear>-.5));k=rng.choice(k,min(len(k),260000));z=rng.exponential(.3,len(k));a=q[k]+(V(*wind)*1.3+V(0,.15,0))*z[:,None]+vnoise(q[k]*3+z[:,None])*(.12+.6*z)[:,None];lay(s,T(a),RED,.55*I*g*np.exp(-z*2)*rng.exponential(1,len(k)))
    s.J={k:T(v[None])[0] for k,v in J.items()}

B8=_B
