from s1 import *
# 7. the shake: everything lets go
C1,C2=V(.42,.62,.95),V(1.,.97,.9)
cam=Cam(W,H,(-.5,.5,-5.6),(0,1.35,0),fov=62,roll=.08,focus=5.6,ap=.016)
c0=V(0,1.35,.1);s=Scene(cam,fog=.028,light=c0,lpow=1.5,seed=17)
for k in range(430):
    d=norm(rng.normal(size=3)*V(1,1.5,1));r=1.5+rng.gamma(2.2,1.5)
    if d[2]<-.45 and r<4.9:d[2]*=-1
    a=U(.1,.42)*r**.75;p=c0+d*r;M=np.stack([norm(np.cross(d,V(.2,1,.3))),norm(np.cross(d,norm(np.cross(d,V(.2,1,.3))))),d],1)@rotm('x',rng.normal()*.55)@rotm('y',rng.normal()*.55)
    if np.linalg.norm(p-cam.pos)<1.3:continue
    shard(s,p,a,a*U(.4,1.6),U(.04,.3),M,c1=C1,c2=C2,dens=4500,drip=0,circuits=2,step=.4)
    if rng.random()<.6:s.segs(p,p+d*U(.5,3)*r*.3,C1,.45,rough=.85)
n=1500;d=norm(rng.normal(size=(n,3)));r=.9+rng.exponential(2.6,n);s.segs(c0+d*r[:,None],c0+d*(r*(1+U(.05,.5,n)))[:,None],C1,.55*rng.exponential(1,n),rough=.8)
m=700000;d=norm(rng.normal(size=(m,3)));r=1.1+rng.gamma(1.8,1.7,m);t=fbm(d*3.2);s.pts(c0+d*(r*(.6+t))[:,None],C1*.6+C2*.4,.5*np.clip(t*3-1,.05,2)*rng.exponential(1,m))
for r,b in((2.3,.4),(3.6,.7),(5.2,.9)):    # shock shells
    for j in range(16):
        a=np.linspace(0,2*np.pi,160);u,v=norm(rng.normal(size=3)),0;v=norm(np.cross(u,rng.normal(size=3)));q=c0+r*(u*np.cos(a)[:,None]+v*np.sin(a)[:,None]);k=vn(q[:-1]*1.4+j)>.66;s.segs(q[:-1][k],q[1:][k],C2,.8)
for k in range(16):frame(s,c0+norm(rng.normal(size=3)*V(1,1.2,.4)+V(0,0,1.2))*U(4,9),rrot()[0],rrot()[1],U(1,2.2),U(1.6,3.4),C2,I=.8)
for k in range(30):
    a=U(0,6.28);tower(s,14*np.cos(a),12*np.sin(a)-4,U(6,24),U(2,3.5),U(5,12),U(2,3.5),C1*.8,C2,I=.7,glitch=.9,dens=170)
BR=dict(spine=(0,1,-.18),chest=(0,1,-.5),neck=(.08,1,-.8),face=(0,.75,.7),uaL=(-1,.18,-.4),faL=(-1,.45,-.2),haL=(-.8,.8,.1),uaR=(1,.05,-.45),faR=(.85,.65,-.2),haR=(.5,1,.2),thL=(-.22,-1,.12),shL=(-.08,-1,-.5),ftL=(-.2,-1,.4),thR=(.2,-1,-.12),shR=(.1,-1,-.62),ftR=(.2,-1,.3))
M=rotm('y',np.pi+.55);figure(s,BR,c0-M@V(0,1.1,0)*1.25,M=M,scale=1.25,n=900000,er=((.5,.6,0),.42,.5),shed=.0,I=.6,rim=1.9)
w,nw=s.skin;q=rng.choice(len(w),900000);t=rng.exponential(.42,len(q));f=vn(w[q]*3.5);t*=np.clip(f*2.4-.5,.02,2);p=w[q];d=norm(p-c0+V(.25,.35,0));p=p+d*t[:,None]*1.7+vnoise(p*2.4+d*t[:,None])*.75*t[:,None]
s.pts(p,RED,.2*np.exp(-t*.75)*rng.exponential(1,len(q)),warp=False,red=True)
A,R=s.render();x,y,_,_=cam(s.J['chest'][None])
finish(A,R,'7-collapse',bg=back(W,H,[(.5,.47,.3,(.04,.05,.085))]),redc=(x[0],y[0]),rayI=1.,rb=.7,exp=1.05,ca=.004)
