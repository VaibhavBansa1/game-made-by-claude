from s1 import *
# 3. the plane shift: isometric below, flat side view above
C1,C2=V(.08,.62,.85),V(.45,1.,.8)
cam=Iso(W,H,(2.6,3.6,3.),8.6,3.4,7.4)
s=Scene(cam,fog=0,light=V(2.1,3.2,4.1),lpow=1.1,seed=5)
sl=lambda o,u,v,n=(0,1,0),**k:slab(s,o,u,v,n,**{**dict(c1=C1,c2=C2,dens=9000,th=.4,drip=.8,dl=3),**k})
sl((-.6,-1.4,-1.2),(6.2,0,0),(0,0,1.5));sl((4.1,-1.4,.3),(1.5,0,0),(0,0,3.4))
stairs(s,(4.1,-1.4,3.7),(0,0,.36),(0,.36,0),(1.5,0,0),9,C1,C2,dens=9000)
sl((4.1,1.84,6.94),(1.5,0,0),(0,0,1.6))
sl((.9,2.1,3.3),(3.0,0,0),(0,0,1.6));sl((-2.2,2.1,3.3),(1.5,0,0),(0,0,4.8));stairs(s,(-.7,2.1,3.3),(.32,0,0),(0,.0001,0),(0,0,1.6),5,C1,C2,dens=5000)
sl((3.9,2.1,3.3),(0,4.2,0),(0,0,1.6),(-1,0,0),drip=.3)       # floor that turns into a wall
sl((-2.2,-2.6,3.3),(0,4.3,0),(0,0,1.5),(-1,0,0),drip=.2)
for k in range(5):frame(s,(2.4+k*.0,2.1,4.9+k*.45),(1,0,0),(0,1,0),2.3,2.7,C2,I=1-.17*k,dust=4000)
# up here depth is gone: far-apart ledges share one line
y=6.3
for k in range(9):
    x=-1.7+(k%4)*1.75+U(-.2,.2);sl((x,y,U(-6,12)),(U(1.2,2.0),0,0),(0,0,1.5),th=.22,dl=5,dens=2500);
    if k%2:stairs(s,(x+.3,y+.02,U(-3,9)),(.2,0,0),(0,.2,0),(0,0,1.4),6,C1,C2,dens=3000)
    if k%3==0:frame(s,(x+.8,y,U(-3,9)),(1,0,0),(0,1,0),1.,1.5,C2)
    y+=.62
for k in range(20):tower(s,U(-7,12),U(-16,-9),U(9,24),U(1.5,3),U(8,15),U(1.5,3),C1*.6,C2*.6,I=.4,glitch=.2,dens=160)
for k in range(9):tower(s,-3+k*1.4,6,13,U(.7,1.2),U(3,7),1,C1*.5,C2*.5,I=.45,glitch=.15,dens=200)
q=U(0,1,(260000,3))*V(20,24,16)+V(-8,-9,-4);t=fbm(q*.35);s.pts(q,C1,.22*np.clip(t-.4,0,1)*5*rng.exponential(1,len(q)),lit=.4)
figure(s,WALK,(2.1,2.1,4.1),M=rotm('y',np.pi/2)@np.eye(3),scale=1.0,n=600000,shed=.3,shedv=(0,.3,-.8),shedn=70000,I=.45,rim=1.8)
A,R=s.render();x,y,_,_=cam(s.J['chest'][None])
finish(A,R,'3-plane-shift',bg=back(W,H,[(.5,.12,.4,(.015,.07,.07)),(.5,.6,.35,(.01,.03,.05))]),redc=(x[0],y[0]),rayI=.7,rb=.75,exp=1.1)
