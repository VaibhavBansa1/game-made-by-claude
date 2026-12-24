from s1 import *
# 5. tilt: the figure stays heavy, the world bends to them
C1,C2=V(.12,.85,.5),V(.75,1.,.45)
def warp(p):
    r=np.sqrt(p[:,0]**2+p[:,2]**2);w=1/(1+(r/1.25)**2);q=p.copy();q[:,1]-=1.55*w;a=.5*w;c,k=np.cos(a),np.sin(a);q[:,0],q[:,2]=p[:,0]*c-p[:,2]*k,p[:,0]*k+p[:,2]*c;return q
cam=Cam(W,H,(-1.2,2.0,-4.7),(.0,.35,.3),fov=66,roll=.52,focus=4.9,ap=.012)
s=Scene(cam,warp,fog=.035,light=V(0,-.9,0),lpow=1.3,seed=8)
n=1500000;p=np.column_stack([U(-7,7,n),0*U(0,1,n),U(-5,13,n)]);t=fbm(p*.9);e=np.abs(p[:,0])+.35*np.abs(p[:,2]-2)+1.5*vnoise(p*.8)[:,0];k=e<6;s.pts(p[k]+V(0,.01,0),C1*(1-t[k,None])+C2*t[k,None],.4*np.clip((t[k]-.35)*3,.05,2)**1.6*rng.exponential(1,k.sum()))
for v in np.arange(-6,6.01,.5):s.segs((v,.012,-5),(v,.012,13-abs(v)),C1,.85,step=.12,rough=.6)
for v in np.arange(-5,13.01,.5):
    w=6-.3*abs(v-2);s.segs((-w,.012,v),(w,.012,v),C1,.85,step=.12,rough=.6)
for r in(.55,.95,1.4,1.95):a=np.linspace(0,2*np.pi,90);q=np.column_stack([r*np.cos(a),0*a+.014,r*np.sin(a)]);s.segs(q[:-1],q[1:],C2,1.25,rough=.5)
s.quad((-6,0,-5),(12,0,0),(0,0,18),.16)
for k in range(60):                       # the crust snapping off the slope
    a=U(0,6.28);r=U(2.2,6);w=U(.2,.8);shard(s,(r*np.cos(a),U(.15,1.6)*r*.3,r*np.sin(a)+1),w,w*U(.6,1.4),.12,(rotm('x',rng.normal()*.5)@rotm('z',rng.normal()*.5))[:,[0,2,1]],c1=C1,c2=C2,dens=5000,drip=.4,circuits=2,step=.3)
for k in range(44):
    a=U(-.3,3.45);r=U(8,24);tower(s,r*np.cos(a),-9,r*np.sin(a)+2,U(2,4),U(12,24),U(2,4),C1*.9,C2,I=.9,glitch=.35,dens=170)
n=260;a=U(0,6.28,n);r=U(.3,4,n);q=np.column_stack([r*np.cos(a),U(1,6,n),r*np.sin(a)]);s.segs(q,q-V(0,1,0)*U(.2,1.6,n)[:,None],C2,.5*rng.exponential(1,n),rough=.8,warp=False)
dust(s,260000,(-10,-3,-4),(10,9,14),C1,.4);dust(s,600,(-2,-1,-4),(2,3,-2),C2,2,size=.006,thr=.3)
KN=dict(pelvis=(0,.52,-.05),spine=(0,1,.75),chest=(0,.75,1),neck=(0,.25,1),face=(0,-1,.45),uaL=(-.25,-1,.45),faL=(.05,-1,.1),haL=(-.1,-.35,1),uaR=(.35,-1,-.1),faR=(-.3,-.45,1),haR=(-.4,-.6,.8),thL=(-.22,-.75,-.12),shL=(0,-.12,-1),ftL=(0,-1,-.35),thR=(.25,.05,1),shR=(.02,-1,-.12),ftR=(.1,-.1,1),shoulders=(1,.05,0))
figure(s,KN,(0,-1.5,-.1),M=rotm('y',-.95),scale=1.15,n=800000,shed=.28,shedv=(0,-.15,-.4),shedn=120000,I=.52,rim=1.9)
A,R=s.render();x,y,_,_=cam(s.J['chest'][None])
finish(A,R,'5-tilt',bg=back(W,H,[(.5,.2,.4,(.015,.06,.035))]),redc=(x[0],y[0]),rayI=.9,rb=.7,exp=1.1)
