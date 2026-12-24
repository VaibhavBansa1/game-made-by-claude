import sys
from eng3 import *
q=float(sys.argv[2]);W,H=int(1080*q),int(1920*q);K=sys.argv[1]
C1,C2=V(.10,.52,.8),V(.62,.88,1.)
STAND=dict(spine=(.02,1,.0),chest=(-.01,1,.06),neck=(.04,1,.22),face=(.05,-.3,1),shoulders=(1,-.03,.06),hipR=(1,.03,-.05),uaL=(-.28,-1,-.1),faL=(-.1,-1,.3),haL=(-.03,-1,.3),uaR=(.28,-1,.02),faR=(.1,-1,.32),haR=(.0,-1,.35),thL=(-.1,-1,.08),shL=(-.02,-1,-.1),ftL=(-.35,-.12,1),thR=(.1,-1,.16),shR=(.02,-1,-.12),ftR=(.35,-.12,1))
WALK=dict(spine=(0,1,.08),chest=(0,1,.12),neck=(0,1,.25),uaL=(-.2,-1,.28),faL=(-.05,-1,.5),uaR=(.22,-1,-.3),faR=(.1,-1,.05),thL=(-.06,-1,-.16),shL=(0,-1,-.42),ftL=(-.1,-.6,1),thR=(.06,-1,.38),shR=(0,-1,0),ftR=(.1,-.1,1))
if K[0]=='c':
    cam=Cam(W,H,(-1.0,.85,3.3),(.02,1.0,0),fov=42,focus=3.35,ap=.010);s=Scene(cam,jag(.03),fog=.05,light=V(0,1.1,.1),lpow=.12,seed=12)
    cubes_platform(s,0,-.03,-7,1.9,4.6,C1,C2,path=.75,rise=.7,brk=.6,mn=.13,mx=.8,I=.8)
    for x,z,h in((-2.6,-4,7),(2.7,-5,9),(-4.6,-9,13),(4.9,-10,13),(.6,-12,15),(-1.6,-15,17)):mass(s,(x-1.2,-3,z-1.3),(x+1.2,h,z+1.3),C1,C2,70,I=.75)
    n=240;a=U(0,6.28,n);boxes(s,np.column_stack([U(-3.4,3.4,n),U(.3,5,n),U(-6,-1.4,n)]),U(.03,.2,(n,3)),C1,C2,tilt=np.full(n,.35),I=.8)
    debris(s,260,lambda n:np.column_stack([rng.normal(size=n)*1.8,U(0,3.6,n),U(-4,1.,n)]),C1,C2,.035)
    dust(s,200000,(-5,-1,-10),(5,6,2),C1,.4)
    I3=np.eye(3)
    if K=='c1':hero_coat(s,STAND,(0,0,0),I3,I=.34)
    if K=='c2':hero_shards(s,STAND,(0,0,0),I3,I=.36)
    if K=='c3':hero_threads(s,STAND,(0,0,0),I3,I=.26)
    A,R=s.render();x,y,_,_=cam(s.J['chest'][None]);finish(A,R,{'c1':'A-coat-dim','c2':'B-plates-dim','c3':'C-threads-dim'}[K],bg=back(W,H,[(.55,.34,.4,(.035,.11,.18))]),z=s.z,hz=(4,7),redc=(x[0],y[0]),rayI=.08,rb=.3,exp=1.3)
if K=='w1':     # merged cuboids, the road curling overhead
    cam=Cam(W,H,(1.5,3.0,-9.2),(-.1,5.1,4),fov=74,focus=11,ap=.012);s=Scene(cam,jag(.045),fog=.024,light=V(0,1.1,0),lpow=.3,seed=5);R0=15.;zz=7.
    CC=[];z=-12.;i=0;x=0
    while z<44:
        L=U(4.5,7) if i else 15.;CC.append(cubes_platform(s,x,-.03,z,z+L,U(4.2,6.2),0,0,path=.8,rise=1.1,brk=.4+.12*i,depth=3.4,mn=.17 if z<4 else .34,mx=1.3,xf=1));z+=L+U(.2,.8);x+=U(-.8,.8);i+=1
    C_,Hs,t=[np.concatenate(k) for k in zip(*CC)];a=np.maximum(C_[:,2]-zz,0)/R0;m=C_[:,2]>zz;Rr=frames(len(C_),t)
    P=np.where(m[:,None],np.column_stack([C_[:,0],R0-(R0-C_[:,1])*np.cos(a),zz+(R0-C_[:,1])*np.sin(a)]),C_);c_,s_=np.cos(a),np.sin(a);o=0*a;Rx=np.stack([np.stack([o+1,o,o],1),np.stack([o,c_,s_],1),np.stack([o,-s_,c_],1)],1)
    mesh(s,np.einsum('nij,njk,nvk->nvi',Rx,Rr,B8[None]*Hs[:,None])+P[:,None],BF,BE,C1,C2,I=.95,ei=1.5,pi=.85)
    for k in range(64):
        sd=rng.choice([-1,1]);x=sd*U(5,17);z=U(-5,24);w=U(1.5,3.4);h=U(6,17);y=U(-12,-5) if k%2 else U(6,14);mass(s,(x-w,y,z-w),(x+w,y+h,z+w*U(.7,1.6)),C1*.9,C2,46,I=.85)
    n=700;a=U(0,2.6,n);r=R0-rng.normal(size=n)*2.2-.5;boxes(s,np.column_stack([rng.normal(size=n)*3.2,R0-r*np.cos(a),zz+r*np.sin(a)]),rng.gamma(1.6,.07,(n,3))+.02,C1,C2,tilt=np.full(n,.6),I=.9)
    debris(s,700,lambda n:np.column_stack([rng.normal(size=n)*2.6,U(-3,6,n),U(-2,14,n)]),C1,C2,.05);dust(s,300000,(-16,-10,-3),(16,26,24),C1,.4)
    hero=(0,0,0);nm='1-stage-coat';bgs=[(.5,.24,.36,(.05,.16,.24))]
if K=='w2':     # hexagonal columns
    C1,C2=V(.06,.5,.5),V(.62,1.,.78);cam=Cam(W,H,(-1.6,4.3,-8.6),(.2,3.4,4),fov=72,focus=10,ap=.012);s=Scene(cam,jag(.03),fog=.03,light=V(0,1.1,0),lpow=.3,seed=9)
    P=[]
    def lat(r,x0,x1,z0,z1):
        o=[]
        for i in range(int(x0/(1.5*r)),int(x1/(1.5*r))+1):
            for j in range(int(z0/(3**.5*r)),int(z1/(3**.5*r))+1):o.append((1.5*r*i,3**.5*r*(j+.5*(i&1))))
        return np.array(o)
    r0=.36;g=lat(r0,-11,11,-11,28);pc=1.1*np.sin(g[:,1]*.21)*np.clip(g[:,1]/8,0,1);dx=np.abs(g[:,0]-pc);f=fbm(np.column_stack([g[:,0]*.28,0*dx,g[:,1]*.28]));g2=vn(np.column_stack([g[:,0]*1.3,0*dx+4,g[:,1]*1.3]))
    ds=np.clip(dx-1.05,0,None);top=rng.normal(size=len(g))*.07+np.round((ds*(f-.44)*5.2+np.minimum(ds,1.5)*(g2-.5)*1.6)/.16)*.16+np.clip(ds-2.6,0,None)**1.35*(f-.35)*1.6
    keep=~((ds>.2)&(g2<.33)|(f<.36)&(ds>.6));gap=(np.sin(g[:,1]*.78+1.2)>.94)&(g[:,1]>3);keep&=~gap;g,top,ds,f=g[keep],top[keep],ds[keep],f[keep];h=1.+rng.gamma(2.,1.1,len(g));sub=(rng.random(len(g))<.3)
    a=np.arange(7);off=np.concatenate([[[0,0]],np.column_stack([np.cos(a[:6]*np.pi/3+np.pi/6),np.sin(a[:6]*np.pi/3+np.pi/6)])*r0*.6])
    gs=(g[sub][:,None]+off[None]).reshape(-1,2);ts=np.repeat(top[sub],7)+rng.normal(size=len(gs))*(.03+.12*np.repeat(np.minimum(ds[sub],1),7));hs=np.repeat(h[sub],7)*U(.3,1.1,len(gs))      # hexagons made of hexagons
    ex=lambda n:np.where(rng.random(n)<.5,.92,.99);hexes(s,np.column_stack([g[~sub][:,0],top[~sub],g[~sub][:,1]]),np.full((~sub).sum(),r0*.99),h[~sub],C1,C2,tilt=.03,I=.9,ei=2.1,pi=.8);hexes(s,np.column_stack([gs[:,0],ts,gs[:,1]]),np.full(len(gs),r0*.345),hs,C1,C2,tilt=.05,I=.9,ei=1.7,pi=.8)
    for k in range(46):                 # columns bundled into pillars, above and below
        sd=rng.choice([-1,1]);x,z=sd*U(4.5,14),U(-2,26);R1=U(.8,2.);L=lat(.42,-R1,R1,-R1,R1);L=L[(L**2).sum(1)<R1*R1];y=U(3,9);hh=U(5,12,len(L));hexes(s,np.column_stack([L[:,0]+x,y+rng.normal(size=len(L))*1.1+(hh if k%2 else 0),L[:,1]+z]),np.full(len(L),.415),hh,C1,C2,I=.85)
    L=lat(.5,-7,7,1,26);k=(np.abs(L[:,0]-1.5*np.sin(L[:,1]*.3))<3.4)&(rng.random(len(L))<.86);L=L[k];hh=U(1.,5.5,len(L));hexes(s,np.column_stack([L[:,0],9.2+0*hh+2,L[:,1]]),np.full(len(L),.49),hh,C1,C2,I=.7)       # ceiling of the same columns
    n=330;hexes(s,np.column_stack([rng.normal(size=n)*3,U(-.5,8,n),U(1,18,n)]),rng.gamma(2,.055,n)+.03,U(.1,.7,n),C1,C2,tilt=np.full(n,.9),I=.95)
    debris(s,800,lambda n:np.column_stack([rng.normal(size=n)*2.8,U(-1,7,n)*rng.random(n),U(-3,14,n)]),C1,C2,.05);dust(s,300000,(-14,-4,-3),(14,12,24),C1,.4)
    nm='2-stage-plates';bgs=[(.52,.36,.33,(.04,.19,.16))]
if K=='w3':     # one mind-sized thing, made of everything, hanging over him
    C1,C2=V(.30,.24,.75),V(.92,.86,1.);cam=Cam(W,H,(.9,2.0,-9.6),(-.1,6.3,6),fov=76,focus=12,ap=.012,roll=.05);s=Scene(cam,jag(.05),fog=.02,light=V(0,1.1,0),lpow=.3,seed=44)
    cubes_platform(s,0,-.03,-12,3.4,4.4,C1,C2,path=.7,rise=.9,brk=1.1,depth=3,mn=.17,mx=1.1,ei=1.4)
    c0=V(-.2,11.,13.);n=5200;d=norm(rng.normal(size=(n,3)));f=fbm(d*2.1+3);R1=5.2+(f-.45)*7.5;q=np.maximum(np.maximum(np.abs(d[:,0]),np.abs(d[:,1])),np.abs(d[:,2]));R1=R1/q**.7
    e=np.clip(rng.exponential(.16,n)-.12,0,2.2)*(rng.random(n)<.6);C_=c0+d*(R1*(1+e))[:,None]*V(1.05,1.12,.9);Hs=rng.gamma(1.3,.23,(n,3))*(1/(1+2.2*e))[:,None]+.05;keep=~((np.abs(C_[:,0]-c0[0])<.9*np.abs(vn(np.column_stack([C_[:,1]*.5,0*C_[:,1],0*C_[:,1]]))*1.6))&(C_[:,2]<c0[2]))   # the crack
    C_,Hs,e=C_[keep],Hs[keep],e[keep];boxes(s,C_,Hs,C1,C2,tilt=np.minimum(e*1.6,.9),I=.95,maxe=.8,ei=1.2)
    s.pts(c0+rng.normal(size=(500000,3))*V(.5,3.4,1.2)+V(0,0,-1.5),V(1.,.93,.95),1.1*rng.exponential(1,500000),lit=0)          # pale light inside it
    m=1500;t=U(0,1,m)**1.4;P=c0*(1-t)[:,None]+V(0,.2,2.)*t[:,None]+rng.normal(size=(m,3))*(1.7*(1-t)+.7)[:,None];boxes(s,P,rng.gamma(1.5,.06,(m,3))*(1.6-t)[:,None]+.015,C1,C2,tilt=np.full(m,.8),I=.95)   # it is raining pieces of itself
    for k in range(44):
        sd=rng.choice([-1,1]);x=sd*U(6,18);z=U(0,28);w=U(1.2,3);h=U(6,18);y=U(-14,-6) if k%3 else U(12,20);mass(s,(x-w,y,z-w),(x+w,y+h,z+w),C1*.8,C2*.9,46,I=.8)
    a=np.arange(7);n=260;hexes(s,np.column_stack([rng.normal(size=n)*5,U(-3,9,n),U(3,16,n)]),rng.gamma(2,.09,n)+.04,U(.2,1.4,n),C1,C2,tilt=np.full(n,.7),I=.9)
    debris(s,900,lambda n:np.column_stack([rng.normal(size=n)*4.5,U(-3,15,n),U(-4,15,n)]),C1,C2,.06);dust(s,300000,(-16,-8,-3),(16,24,26),C1,.4)
    nm='3-stage-threads';bgs=[(.49,.33,.34,(.12,.09,.26))]
if K[0]=='w':
    hs=sys.argv[3] if len(sys.argv)>3 else dict(w1='coat',w2='shards',w3='threads')[K];M=np.eye(3);dict(threads=lambda:hero_threads(s,WALK,(0,0,0),M,I=.06,flyd=(-.45,.55,-.5),er=((-1,.35,0),.2,.45)),coat=lambda:hero_coat(s,WALK,(0,0,0),M,I=.5,wind=(-.35,.15,-.55)),shards=lambda:hero_shards(s,WALK,(0,0,0),M,I=.55,fly=.6,flyd=(-.4,.6,-.6),er=((-1,.35,0),.16,.5)))[hs]()
    A,R=s.render();x,y,_,_=cam(s.J['chest'][None]);finish(A,R,nm,bg=back(W,H,bgs),z=s.z,hz=(5,13),redc=(x[0],y[0]),rayI=.1,rb=.4,exp=1.3,vig=.4)
