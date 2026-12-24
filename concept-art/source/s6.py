from s1 import *
# 6. panic: the view snaps inside the head
C1,C2=V(.42,.16,1.),V(1.,.35,.9)
tw=lambda z:.16*z+.0045*z*z
def warp(p):
    z=np.maximum(p[:,2],0);a=tw(z);c,k=np.cos(a),np.sin(a);b=1.7*np.sin(z*.13)*(z/14);return np.column_stack([p[:,0]*c-p[:,1]*k+b,p[:,0]*k+p[:,1]*c+.05*z*np.sin(z*.21),p[:,2]])
cam=Cam(W,H,(0,0,0),(.02,-.06,1),fov=88,near=.1,focus=.75,ap=.0045,roll=.1);cam.zb=.012
s=Scene(cam,warp,fog=.085,light=V(0,-.25,.6),lpow=.35,seed=31)
z=1.1;k=0
while z<52:
    w=2.3+.25*np.sin(k*1.7);h=3.5+.3*np.sin(k*2.3);frame(s,(U(-.12,.12),-1.55,z),(1,U(-.05,.05),0),(U(-.05,.05),1,0),w,h,C2 if k%3 else V(1,.8,1),I=2.2,dust=5000,step=.25);z*=1.0;z+=.62+.02*z;k+=1
for sx,o,u in((0,(-1.2,-1.6,.7),(2.4,0,0)),(1,(-1.25,-1.6,.7),(0,3.6,0)),(2,(1.25,-1.6,.7),(0,3.6,0)),(3,(-1.2,2.05,.7),(2.4,0,0))):
    n=700000;L=np.linalg.norm(u);p=V(*o)+V(*u)*U(0,1,n)[:,None]+V(0,0,1)*(50*U(0,1,n)**1.7)[:,None];t=fbm(p*V(2.2,2.2,.8));s.pts(p,C1*(1-t[:,None])+C2*t[:,None],.5*np.clip(t*2.6-1,.03,2)**1.8*rng.exponential(1,n)*(.5+p[:,2]*.08))
    for q in np.linspace(0,1,7):
        for zz in np.arange(.8,46,3.):
            if rng.random()<.75:a=V(*o)+V(*u)*q+V(0,0,zz);s.segs(a,a+V(0,0,U(1,3)),C1,.75,step=.25)
for k in range(42):                        # walls coming in at the edges
    a=U(0,6.28);zz=1.+rng.exponential(3.5);w=U(.08,.5);r=U(.95,1.35);shard(s,(r*np.cos(a)*1.0,r*1.5*np.sin(a)+.15,zz),w,w*U(.5,1.8),.04,rrot(),c1=C1,c2=C2,dens=9000,drip=0,circuits=2,step=.2)
n=700;a=U(0,6.28,n);r=U(.35,1.1,n);z=U(.8,14,n);q=np.column_stack([r*np.cos(a),1.4*r*np.sin(a),z]);s.segs(q,q+np.column_stack([0*a,0*a,U(.2,1.6,n)]),C2,.6*rng.exponential(1,n),rough=.8,step=.2)
HL=hand((-.15,-.21,.56),(.12,.95,.3),(-.1,.3,-.95),1,curl=(.14,.26,.22),spread=.15,fa=(-.22,-.62,-.62),sc=1.12)
HR=hand((.145,-.165,.62),(-.1,.96,.25),(.12,.28,-.95),-1,curl=(.05,.14,.2),spread=.2,fa=(.28,-.62,-.62),sc=1.12)
for h in(HL,HR):figure(s,prims=h,n=750000,ks=.0045,sl_=.0055,I=.42,rim=1.9,scale=1.)
w,nw=s.skin;q=rng.choice(len(w),1)
for h in(HL,HR):
    pr=h;p,_=skin(pr,70000);t=rng.exponential(.1,len(p));p=p+V(0,.35,.6)*t[:,None]+vnoise(p*6+t[:,None]*3)*.5*t[:,None];s.pts(p,RED,.45*np.exp(-t*4)*rng.exponential(1,len(p)),warp=False,red=True)
A,R=s.render();x,y,_,_=cam(V(-.0,-.12,.62)[None]);vx,vy,_,_=cam(warp(V(0,0,30)[None]))
A=A+.35*rays(A,vx[0],vy[0],L=.35)
finish(A,R,'6-panic',bg=back(W,H,[(vx[0]/W,vy[0]/H,.12,(.16,.05,.18)),(.5,.45,.4,(.03,.01,.07))]),redc=(x[0],y[0]),rayI=.6,rb=.55,exp=1.1,ca=.005,vig=.5)
