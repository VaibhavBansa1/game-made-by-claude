from s1 import *
# 4. gravity break
C1,C2=V(1.,.62,.08),V(1.,.93,.5);D1,D2=V(.1,.42,.45),V(.5,.8,.7)
cam=Cam(W,H,(-1.3,.75,-5.),(.1,3.0,0),fov=68,focus=5.2,ap=.014,roll=-.06)
s=Scene(cam,fog=.035,light=V(.1,3.4,.2),lpow=1.7,seed=21)
slab(s,(-1.5,0,-6),(3,0,0),(0,0,4.6),(0,1,0),c1=D1,c2=D2,dens=4500,drip=1.5)
slab(s,(-1.4,.1,5.5),(3,0,0),(0,0,12),(0,1,0),c1=D1,c2=D2,dens=1500)
for k in range(150):                       # the floor that came loose, lifting
    h=rng.exponential(1.7);a=U(.12,.75)*np.exp(-h*.09);r=.5+h*.33;M=rotm('x',rng.normal()*.35*h)@rotm('z',rng.normal()*.35*h)@rotm('y',U(0,3))
    M=M[:,[0,2,1]];shard(s,(rng.normal()*1.05*r**.6,h-.1,rng.normal()*1.5*r**.5+1.),a,a*U(.6,1.5),U(.05,.25),M,c1=C1,c2=C2,dens=6000,drip=.0,circuits=2,step=.3,I=.9)
n=520;x=rng.normal(size=n)*1.7;z=rng.normal(size=n)*2+1.;y=U(-2,9,n);L=rng.exponential(1.,n);s.segs(np.column_stack([x,y,z]),np.column_stack([x,y+L,z]),C1,.55*rng.exponential(1,n),rough=.8)
m=420000;x=rng.normal(size=m)*1.6;z=rng.normal(size=m)*2.2+1.;y=-3+13*U(0,1,m)**1.3;p=np.column_stack([x,y,z]);p[:,[0,2]]+=vnoise(p*V(.6,.2,.6))[:,:2]*.8;s.pts(p,C1*.6+C2*.4,.55*rng.exponential(1,m),lit=.5)
dust(s,700,(-2,-.5,-4),(2,5,-1),C2,2.2,size=.007,thr=.3)
slab(s,(-3,8.6,-3),(6.5,0,0),(0,0,20),(0,-1,0),c1=D1,c2=D2,dens=1300,drip=0)       # the new floor, overhead
for k in range(5):frame(s,(.2+.3*k,8.6,2+k*2.4),(1,0,0),(0,-1,0),3.4,4.2,D2,I=.8*.85**k)
for k in range(46):
    sd=rng.choice([-1,1]);up=rng.random()<.5;h=U(6,14);tower(s,sd*U(4.5,14),(-13 if up else 13-h+2),U(0,26),U(2,4),h,U(2,4),D1,D2,I=.85,glitch=.35,dens=170)
FALL=dict(spine=(.05,1,-.12),chest=(.02,1,-.3),neck=(0,1,-.45),face=(0,.45,1),uaL=(-1,.3,.1),faL=(-.8,.8,.15),haL=(-.2,1,.1),uaR=(1,.35,-.1),faR=(.7,1,.1),haR=(.5,1,0),thL=(-.5,-1,.45),shL=(-.1,-1,-.9),ftL=(-.1,-1,.3),thR=(.55,-1,-.05),shR=(.2,-1,-.3),ftR=(.1,-1,.25),shoulders=(1,.1,.1))
M=rotm('z',2.75)@rotm('y',-.15);c=V(.0,3.9,.1);figure(s,FALL,c-M@V(0,1.05,0)*1.4,M=M,scale=1.4,n=700000,shed=.4,shedv=(0,-.9,-.2),shedn=140000,I=.55,rim=2)
A,R=s.render();x,y,_,_=cam(s.J['chest'][None])
finish(A,R,'4-gravity-break',bg=back(W,H,[(.52,.62,.3,(.085,.05,.008)),(.5,.1,.3,(.01,.035,.04))]),redc=(x[0],y[0]),rayI=.9,rb=.75,exp=1.1)
