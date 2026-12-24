from eng import *
import sys
q=float(sys.argv[1]) if len(sys.argv)>1 else .5
W,H=int(1080*q),int(1920*q)
C1,C2=V(.12,.72,1.),V(.7,.95,1.)
WALK=dict(spine=(0,1,.06),neck=(0,1,.12),uaL=(-.16,-1,.25),faL=(-.05,-1,.4),uaR=(.18,-1,-.28),faR=(.1,-1,.02),thL=(-.05,-1,-.12),shL=(0,-1,-.4),ftL=(-.1,-.6,1),thR=(.05,-1,.36),shR=(0,-1,.02),shoulders=(1,0,.08))
if __name__=='__main__':
    # 1. the void: the road climbs over your own head
    R0=17.;z0=9.
    def warp(p):
        a=np.maximum(p[:,2]-z0,0)/R0;y=p[:,1];m=p[:,2]>z0;a=np.minimum(a,3.3);ex=np.maximum(p[:,2]-z0-3.3*R0,0)
        return np.stack([p[:,0]+np.where(m,1.1*np.sin(a*1.5)*a,0),np.where(m,R0-(R0-y)*np.cos(a),y),np.where(m,z0+(R0-y)*np.sin(a)-ex,p[:,2])],1)
    cam=Cam(W,H,(.7,2.3,-4.7),(.1,3.6,6),fov=72,focus=5,ap=.006)
    s=Scene(cam,warp,fog=.021,light=V(0,1.1,0),lpow=1.5,seed=4)
    z=-6;x=0;i=0
    while z<62:
        L=U(5,8) if i else 9.6;w=U(2.3,3.1);slab(s,(x-w/2,U(-.12,.12) if i else 0,z),(w,0,0),(0,0,L),(0,1,0),c1=C1,c2=C2,drip=1.2,dens=3000 if z<8 else 1500)
        z+=L+U(.5,1.3);x+=U(-.9,.9);i+=1
        if i%2==0:
            for k in range(3):frame(s,(x,-.1,z-3+k*.5),(1,0,0),(0,1,0),3.6+k*.4,4.2+k*.5,C2,I=.8-.2*k)
    for k in range(80):
        sd=rng.choice([-1,1]);z=U(-2,64);w=U(2.5,6);tower(s,sd*U(5.5,21),U(-17,-9),z,w,U(9,24 if z<9 else 17),U(2.5,6),C1*.9,C2,I=1.1,glitch=.35,dens=230)
    for k in range(14):
        z=U(4,50);sd=rng.choice([-1,1]);stairs(s,(sd*U(3,6),U(-1,3),z),(0,0,.42),(0,.32*rng.choice([-1,1]),0),(1.4,0,0),8,C1,C2,I=.7)
    dust(s,350000,(-22,-12,-3),(22,13,62),C1,.5);dust(s,900,(-4,-1,-3.5),(4,6,3),C2,2.5,size=.006,thr=.3)
    figure(s,WALK,(0,0,0),shed=.35,shedv=(0,.35,-.9),n=500000,I=.5)
    A,R=s.render();cx,cy,_,_=cam(s.J['chest'][None])
    yy,xx=np.mgrid[:H,:W]/H;g=np.exp(-((xx-.29)**2+(yy-.30)**2)/.02)[...,None]*V(.03,.10,.15)
    finish(A,R,'1-void',bg=g,redc=(cx[0],cy[0]),rayI=.8,rb=.8,exp=1.15)
