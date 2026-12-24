const $=i=>document.getElementById(i);
let THREE;
try{ THREE=await import('https://cdn.jsdelivr.net/npm/three@0.180.0/build/three.module.js'); }
catch(e){ $('go').textContent='Could not load'; $('txt').textContent='The 3D library did not load. Check your connection and reload the page.'; throw e; }

/* ---------- settings ---------- */
const TOUCH=matchMedia('(pointer:coarse)').matches, LOW=TOUCH||(navigator.hardwareConcurrency||8)<=4;
const DENS=LOW?.45:1;
const clamp=(v,a=0,b=1)=>Math.min(b,Math.max(a,v)), mix=(a,b,t)=>a+(b-a)*t;
const ss=(a,b,v)=>{const t=clamp((v-a)/(b-a));return t*t*(3-2*t)};
let seed=20771; const R=()=>{seed=(seed*1664525+1013904223)>>>0;return seed/4294967296}, RR=(a,b)=>a+(b-a)*R();
const R0=i=>{const v=Math.sin(i*91.7+3.1)*43758.5;return v-Math.floor(v)};
const V=(x=0,y=0,z=0)=>new THREE.Vector3(x,y,z);
if(TOUCH)$('stage').classList.add('touch');
$('calm').checked=matchMedia('(prefers-reduced-motion:reduce)').matches;
const scene=new THREE.Scene(),cam=new THREE.PerspectiveCamera(60,1,.1,400);scene.add(cam);
const ADD={transparent:true,depthWrite:false,blending:THREE.CustomBlending,blendSrc:THREE.OneFactor,blendDst:THREE.OneFactor};

/* ---------- shared shader state ----------
   uUp    which way is up right now (gravity can point at any wall)
   uFlat  0 = depth exists, 1 = the world is folded flat along uView
   uPul   pulses of light sent out by steps, strikes and landings            */
const NP=5,U={uT:{value:0},uI:{value:.3},uBreak:{value:0},uUp:{value:V(0,1,0)},uHero:{value:V()},uFlat:{value:0},uEye:{value:0},uView:{value:V(0,0,-1)},uForm:{value:42},uDark:{value:0},uGrow:{value:0},uSee:{value:0},
  uC1:{value:V(.15,.5,.72)},uC2:{value:V(.7,.92,1)},uPS:{value:600},uPx:{value:1},uCamD:{value:8},uPOn:{value:1},uPul:{value:[...Array(NP)].map(()=>new THREE.Vector4(0,0,0,-99))},uGate:{value:1},uBend:{value:new THREE.Vector2()},uOdo:{value:0},uGrey:{value:0}};
const NOISE=`
float h1(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h1(i),h1(i+vec2(1,0)),f.x),mix(h1(i+vec2(0,1)),h1(i+vec2(1,1)),f.x),f.y);}
float fbm(vec2 p){return vn(p)*.55+vn(p*2.1+7.)*.28+vn(p*4.3+3.)*.17;}`;
const UN=`uniform float uT,uI,uBreak,uFlat,uForm,uDark,uGrow,uSee,uPS,uPx,uCamD,uPOn;uniform vec3 uUp,uHero,uView,uC1,uC2;uniform vec4 uPul[${NP}];uniform vec2 uBend;uniform float uOdo;
vec3 bd(vec3 p){float d=p.z-uHero.z,k=min(d*d,6400.)*(1.-uFlat);p.x+=uBend.x*k*sign(d);p.y+=uBend.y*k;return p;}
mat2 rot(float a){float c=cos(a),s=sin(a);return mat2(c,s,-s,c);}
vec3 flatv(vec3 d){return d-uView*dot(d,uView)*uFlat;}
float pulse(vec3 p){float s=0.;if(uPOn<.5)return s;for(int i=0;i<${NP};i++){float a=uT-uPul[i].w;if(a>2.2||a<0.)continue;float q=length(flatv(p-uPul[i].xyz));s+=smoothstep(4.5,0.,abs(q-a*26.))*exp(-a*1.5);}return s;}`;
const FRONT=`gl_Position.z=uFlat>.5?gl_Position.z*.04-.85*gl_Position.w:gl_Position.z;`;

/* ---------- the world: every solid is a pile of merged prisms ---------- */
const vertI=UN+`
attribute vec2 aE;attribute vec3 iPos;attribute vec4 iSize,aRnd,aMeta;
varying float vD,vC,vK,vF;varying vec3 vW,vN,vCut;varying vec2 vE,vS;
void main(){
  vec3 l=position*iSize.xyz,n=normal,c=iPos,q=aRnd.xyz-.5;float kd=aMeta.x,ax=aMeta.y;bool env=kd>.5&&kd<1.5;if(env)c.z=uHero.z+mod(c.z-uOdo+130.,260.)-130.;
  vS=abs(normal.y)>.5?iSize.xz:vec2(abs(normal.x)>.5?iSize.z:iSize.x,iSize.y);
  if(ax>1.5){l=l.xzy;n=n.xzy;}else if(ax>.5){l=l.yxz;n=n.yxz;}
  l.xz=rot(iSize.w)*l.xz;n.xz=rot(iSize.w)*n.xz;
  vec3 dv=flatv(c-uHero);float ds=length(dv)-aMeta.w,big=max(iSize.x,max(iSize.y,iSize.z));
  float f=env?.10+.08*sin(uT*.3+aRnd.x*6.3):smoothstep(uForm,uForm+26.,ds+aRnd.y*14.);
  // pieces fly apart far from you, and find their places as you come near
  float k=max(f,uBreak);vec3 fly=q*k*k*(env?30.:24.)-uUp*f*f*(aRnd.w-.35)*(env?0.:16.)+uUp*uBreak*uBreak*(1.+aRnd.w*22.);c+=fly;
  float an=k*k*3.;l.xy=rot(an*q.x*3.)*l.xy;l.zy=rot(an*q.y*3.)*l.zy;l*=1.-.4*k;
  if(env){float s=uT*(.1+aRnd.z*.1);c+=vec3(sin(s+aRnd.x*9.),sin(s*.8+aRnd.y*9.),cos(s*.9+aRnd.z*9.))*1.6;l*=1.-smoothstep(.0,.6,uFlat);}
  if(kd>1.5){float g=aMeta.z;l*=1.-g;}
  float p=env?0.:pulse(c);c+=uUp*p*.16*(aRnd.x-.3);
  vec3 w=c+l;vW=w;vN=n;vE=aE;vC=aRnd.w;vK=k;vF=kd;vD=length(flatv(w-uHero));
  vec4 e=viewMatrix*vec4(bd(w),1.),h=viewMatrix*vec4(uHero,1.);
  vCut=vec3(e.xy-h.xy*(e.z/h.z),e.z-h.z);
  gl_Position=projectionMatrix*e;
}`;
const fragI=NOISE+UN+`uniform vec3 uTone;uniform float uGrey;varying float vD,vC,vK,vF;varying vec3 vW,vN,vCut;varying vec2 vE,vS;
const vec3 RED=vec3(1.,.07,.05);
void main(){
  bool env=vF>.5&&vF<1.5;
  if(uGrey<.5&&uFlat<.5&&vCut.z>.9&&dot(vW-uHero,uUp)>-.75&&length(vCut.xy*vec2(1.,.8))<2.3+min(vCut.z,9.)*.22+vn(vW.xz*2.+vW.y*2.)*.9)discard;  // a window through whatever stands between you and the eye
  float top=max(dot(vN,uUp),0.),far=1.-exp(-vD*.017),gr=h1(gl_FragCoord.xy+floor(uT*12.)),grain=step(.5,gr)*gr;
  vec3 fog=mix(uC1*.05,mix(uC1,uC2,.2)*.42,far)*(1.-uDark*.96);
  vec2 fw=fwidth(vE)+1e-5,e=min(vE,1.-vE)/fw;float ed=(1.-smoothstep(.6,1.9,min(e.x,e.y)))*(.45+.85*h1(floor(gl_FragCoord.xy*.7)+vC*9.));
  vec2 a=vec2(0.),z=vec2(1.);float sub=0.,id=vC*91.+dot(vN,vec3(3.,7.,11.));
  for(int i=0;i<SUB;i++){vec2 s=vS*z;float r=.28+.44*h1(vec2(id,float(i)));if(max(s.x,s.y)<.7)break;
    bool X=s.x>s.y;float p=X?a.x+z.x*r:a.y+z.y*r,v=X?vE.x:vE.y,g=X?fw.x:fw.y;
    sub=max(sub,(1.-smoothstep(.4,1.5,abs(v-p)/g))*(1.-.2*float(i)));
    if(v<p){if(X)z.x*=r;else z.y*=r;id+=3.1;}else{if(X){a.x=p;z.x*=1.-r;}else{a.y=p;z.y*=1.-r;}id+=7.7;}}
  float tone=h1(vec2(id,5.));sub*=clamp(1.5-max(fw.x,fw.y)*9.,0.,1.);
  vec2 wp=abs(vN.y)>.5?vW.xz:abs(vN.x)>.5?vW.zy:vW.xy;float cl=CLOUD(wp*.7+vC*.2),cd=smoothstep(.38,.75,cl);
  vec3 col=mix(uC1,uC2,.12+.55*cl);float pu=env?0.:pulse(vW);
  vec3 c=col*(.012+.045*tone*tone+grain*(cd*.62+.16)*mix(.30,1.25,top));
  c+=mix(uC1*1.2,uC2,.15+.45*top)*(ed*mix(.5,.95,top)*(.35+.9*fract(vC*7.3))+sub*mix(.13,.26,top));
  c+=mix(uC1,uC2,.6)*pu*(ed*1.7+sub*.5+grain*.35+.03);
  // whatever is under your feet grows: the living side follows gravity
  if(uGrow>.01&&!env){float m=smoothstep(.25,.8,fbm(wp*1.1+3.)+.25*vn(wp*6.))*top,bl=step(.80,h1(floor(wp*9.)))*m;
    float ct=fbm(wp*.55+9.)*9.,cn=(1.-smoothstep(.0,1.6,abs(fract(ct)-.5)/(fwidth(ct)+1e-4)));
    c+=uGrow*(uC1*m*(.10+.5*grain)+uC2*bl*.55*(.6+.4*sin(uT*1.5+wp.x*3.+wp.y*2.))+mix(uC1,uC2,.5)*cn*top*.30);}
  // the dark place: only what you touch, and what you wake, can be seen
  float lit=mix(1.,.10+1.15*exp(-vD*vD/190.)+pu*1.4+uSee,uDark*(1.-uFlat));
  c*=lit;
  float vA=exp(-vD*vD/(env?9000.:6000.));c=c*vA*mix(1.,.42,far)+fog*(.62+.5*tone)*mix(1.,1.+.35*top,far);
  if(env)c*=.75;
  float rd=.34/(1.+vD*vD*.4)*(1.-uFlat*.6);c+=RED*rd*(.07+.32*grain*(.3+cd)+.75*ed+.4*sub);
  // folded: a flat print. Depth becomes tone, nothing else
  if(uFlat>.01){float dz=dot(vW-uHero,uView),band=floor(dz/5.+.5),bt=.5+.5*sin(band*2.4+1.);
    vec3 p=mix(uC1,uC2,bt*.35)*(.045+.13*bt)*(1.-uDark*.75)+uC2*(ed*.30+.05*grain*bt)+uC2*(1.-smoothstep(.4,1.5,abs(fract((wp.x+wp.y)*1.4+band*.3)-.5)/fwidth((wp.x+wp.y)*1.4)))*.11*bt;
    c=mix(c,p,uFlat);}
  if(vF>1.5){float s=fract(dot(vW,uUp)*1.2-uT*.5);c=uC2*(ed*1.3+.05+.22*smoothstep(.12,0.,s)+grain*.12);if(gr<.45||uFlat>.3&&ed<.2&&gr<.9)discard;}   // a closed way: a curtain of light
  // greybox: plain grey, a metre grid, one tone for each direction so you always know which wall is which
  if(uGrey>.5){vec2 g=abs(fract(wp+.5)-.5)/(fwidth(wp)+1e-4);float gl=(1.-smoothstep(.3,1.4,min(g.x,g.y)))*clamp(1.4-max(fwidth(wp).x,fwidth(wp).y)*5.,0.,1.);
    float t=vN.y>.5?.30:vN.y<-.5?.105:vN.x>.5?.20:vN.x<-.5?.155:.135;c=vec3(.95,1.,1.06)*t*(1.+.35*top)*(1.-.10*gl);c+=vec3(.16)*ed;
    c=mix(c,vec3(.050,.062,.078),1.-exp(-vD*(vD>140.?.0042:.011)));
    if(vF>3.5)c=vec3(1.5,1.32,.92);else if(vF>2.5)c=vec3(.95);else if(vF>1.5){float s=fract(dot(vW,uUp)*.55-uT*.22),b=smoothstep(.10,.0,abs(s-.5));c=vec3(.050,.056,.066)*(.8+.4*gr)+vec3(.80,.92,1.)*(ed*.55+b*.30);}
    c+=RED*rd*.12;}
  gl_FragColor=vec4(c,1.);
}`;
const mI=new THREE.ShaderMaterial({uniforms:U,defines:{SUB:LOW?2:4,CLOUD:LOW?'vn':'fbm'},vertexShader:vertI,fragmentShader:fragI,side:THREE.DoubleSide});
const boxG=new THREE.BoxGeometry(1,1,1);boxG.setAttribute('aE',boxG.attributes.uv);
const hexG=(()=>{const p=[],n=[],e=[];const v=(x,y,z,nx,ny,nz,a,b)=>{p.push(x,y,z);n.push(nx,ny,nz);e.push(a,b)};
  for(let i=0;i<6;i++){const a=i*Math.PI/3,b=a+Math.PI/3,m=a+Math.PI/6,A=[Math.cos(a),Math.sin(a)],B=[Math.cos(b),Math.sin(b)],N=[Math.cos(m)*.4,Math.sin(m)*.4];
    for(const[q,y,u,w]of[[A,-.5,0,0],[B,-.5,1,0],[B,.5,1,1],[A,-.5,0,0],[B,.5,1,1],[A,.5,0,1]])v(q[0],y,q[1],N[0],0,N[1],u,w);
    for(const y of[.5,-.5]){v(0,y,0,0,y*2,0,.5,.5);v(A[0],y,A[1],0,y*2,0,0,.5);v(B[0],y,B[1],0,y*2,0,0,.5)}}
  const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(p,3));g.setAttribute('normal',new THREE.Float32BufferAttribute(n,3));g.setAttribute('aE',new THREE.Float32BufferAttribute(e,2));return g})();
const instGeo=(b,src)=>{const g=new THREE.InstancedBufferGeometry();for(const k of['position','normal','aE'])g.setAttribute(k,src.attributes[k]);if(src.index)g.index=src.index;g.instanceCount=b.p.length/3;
  for(const[k,a,n]of[['iPos',b.p,3],['iSize',b.z,4],['aRnd',b.r,4],['aMeta',b.m,4]])g.setAttribute(k,new THREE.InstancedBufferAttribute(new Float32Array(a),n));return g};
// loose grain and drawn lines share one vertex shader
const vertP=UN+`attribute vec4 aRnd,aMeta;varying float vA,vC;varying float vF;
void main(){vec3 p=position;float kd=aMeta.x;vec3 q=aRnd.xyz-.5;bool env=kd>.5&&kd<1.5;if(env)p.z=uHero.z+mod(p.z-uOdo+130.,260.)-130.;
  float f=env?0.:smoothstep(uForm,uForm+26.,length(flatv(p-uHero))-aMeta.w+aRnd.y*14.),k=max(f,uBreak);p+=q*k*k*24.+uUp*uBreak*uBreak*(2.+aRnd.w*34.);
#ifdef PTS
  p+=(env?.5:.03)*vec3(sin(uT*.8+aRnd.x*40.),sin(uT*.7+aRnd.y*40.),sin(uT*.6+aRnd.z*40.));
  if(kd>2.5&&kd<3.5)p-=uUp*(fract(uT*(.05+aRnd.y*.09)+aRnd.x)*9.-1.);     // pollen falls whichever way you do
  if(kd>3.5)p+=uUp*fract(uT*(.10+aRnd.y*.12)+aRnd.x)*aMeta.w;
#endif
  vec4 c=viewMatrix*vec4(bd(p),1.);gl_Position=projectionMatrix*c;float w=gl_Position.w,d=length(flatv(p-uHero));
  vA=exp(-d*d/6000.)*smoothstep(.12,.5,w/uCamD);
  vA*=mix(1.,.10+1.2*exp(-d*d/190.)+pulse(p)*1.6+uSee,uDark*(1.-uFlat)*(kd>3.5||kd==2.?0.:1.));
  if(env)vA*=1.-uFlat;if(kd==2.)vA*=1.+uFlat*1.2;if(kd==5.)vA*=uFlat;
#ifdef PTS
  float s=(env?.06:.034)*(.6+aRnd.z*1.1)*uPS/w,mn=1.15*uPx;vA*=min(1.,s*s/(mn*mn)+.18);gl_PointSize=clamp(s,mn,7.*uPx);
#endif
  vC=aRnd.w;vF=kd;}`;
const fragP=`uniform vec3 uC1,uC2;varying float vA,vC,vF;void main(){float d=1.;
#ifdef PTS
  d=smoothstep(.5,.1,length(gl_PointCoord-.5));
#endif
  vec3 c=mix(uC1,uC2,vC*vC);if(vF>1.5)c=uC2*1.25;c*=.4+.8*step(.93,vC)+.5*vC;gl_FragColor=vec4(c*vA*d,1.);}`;
const mP=new THREE.ShaderMaterial({uniforms:U,...ADD,defines:{PTS:1},vertexShader:vertP,fragmentShader:fragP}),mL=new THREE.ShaderMaterial({uniforms:U,...ADD,vertexShader:vertP,fragmentShader:fragP});

/* ---------- things that live here ----------
   A creature is one mesh made of many prisms. Each piece knows its centre, so the
   creature can breathe, open, warn and fall apart without extra draw calls. */
const vertE=UN+`attribute vec2 aE;attribute vec3 aC,aSz;attribute vec4 aRnd;uniform float uDie,uWarn,uHit,uOpen,uWalk,uShow,uScat;uniform vec3 uAxis;varying vec2 vE,vS;varying vec3 vN,vW;varying float vC,vTag;
void main(){vec3 c=aC,l=position-aC,q=aRnd.xyz-.5;float tg=aRnd.w;
  float leg=step(1.5,tg)*step(tg,2.5);float ph=uWalk+aRnd.x*6.28;c.y+=leg*max(0.,sin(ph))*.22;c.z+=leg*cos(ph)*.18;
  c*=1.+.035*sin(uT*2.+aRnd.y*6.)+uWarn*.10*sin(uT*50.+aRnd.x*20.);
  if(tg>2.5&&tg<3.5){c+=normalize(c+.001)*uOpen*1.5+q*uOpen*2.;l*=1.-.35*uOpen;}     // shell pieces lift away
  if(tg>3.5)c+=uAxis*q.x*uScat*26.;                                                  // parts of a picture, kept at different depths
  c+=normalize(q+.001)*uDie*uDie*(3.+aRnd.y*7.);l*=max(0.,1.-uDie);float a=uDie*4.;l.xy=rot(a*q.x*4.)*l.xy;l.yz=rot(a*q.y*4.)*l.yz;l*=uShow;
  vec4 w=modelMatrix*vec4(c+l,1.);w.xyz-=uUp*uDie*uDie*3.;vW=w.xyz;vN=normalize(mat3(modelMatrix)*normal);vE=aE;vC=aRnd.x;vTag=tg;vS=aSz.xy;gl_Position=projectionMatrix*viewMatrix*vec4(bd(w.xyz),1.);${FRONT}}`;
const fragE=NOISE+UN+`uniform float uDie,uWarn,uHit,uOpen,uGhost;varying vec2 vE,vS;varying vec3 vN,vW;varying float vC,vTag;
void main(){vec2 fw=fwidth(vE)+1e-5,e=min(vE,1.-vE)/fw;float ed=1.-smoothstep(.7,2.1,min(e.x,e.y)),gr=h1(gl_FragCoord.xy+floor(uT*14.)),top=max(dot(vN,uUp),0.);
  if(uGhost>.01&&gr<uGhost*.8)discard;
  vec3 c=mix(uC1,uC2,.35)*(.03+.10*top+.10*gr*gr)+mix(uC1,uC2,.8)*ed*(1.05+.3*vC);
  if(vTag>.5&&vTag<1.5)c=uC2*(1.7+.6*sin(uT*5.));                                     // hearts and eyes
  if(vTag>2.5&&vTag<3.5)c*=.75;
  c=mix(c,vec3(1.,.62,.12)*(ed*1.8+.35+.4*gr),clamp(uWarn,0.,1.));                      // amber always means: move
  c+=uHit*vec3(1.4);gl_FragColor=vec4(c*(1.-uDie*.6),1.);}`;
const E_U=()=>({...U,uDie:{value:0},uWarn:{value:0},uHit:{value:0},uOpen:{value:0},uWalk:{value:0},uShow:{value:1},uGhost:{value:0},uScat:{value:0},uAxis:{value:V(0,0,1)}});
function pieceGeo(L,scale=1){const p=[],n=[],e=[],c=[],r=[],z=[],ix=boxG.index.array,P=boxG.attributes.position,N=boxG.attributes.normal,T=boxG.attributes.uv,m=new THREE.Matrix4(),v=V(),o=V();
  for(const[x,y,zz,w,h,d,tag=0,rx=0,ry=0,rz=0]of L){m.makeRotationFromEuler(new THREE.Euler(rx,ry,rz));const q=[R(),R(),R(),tag];
    for(const i of ix){v.fromBufferAttribute(P,i);v.x*=w;v.y*=h;v.z*=d;v.applyMatrix4(m);o.fromBufferAttribute(N,i).applyMatrix4(m);p.push((v.x+x)*scale,(v.y+y)*scale,(v.z+zz)*scale);n.push(o.x,o.y,o.z);e.push(T.getX(i),T.getY(i));c.push(x*scale,y*scale,zz*scale);r.push(...q);z.push(w,h,d)}}
  const g=new THREE.BufferGeometry();for(const[k,a,s]of[['position',p,3],['normal',n,3],['aE',e,2],['aC',c,3],['aRnd',r,4],['aSz',z,3]])g.setAttribute(k,new THREE.Float32BufferAttribute(a,s));return g}
const creature=g=>{const m=new THREE.Mesh(g,new THREE.ShaderMaterial({uniforms:E_U(),vertexShader:vertE,fragmentShader:fragE,side:THREE.DoubleSide}));m.frustumCulled=false;m.renderOrder=4;m.u=m.material.uniforms;return m};

/* ---------- pictures that only exist from one side ---------- */
const FIND=['A chair','A bed','Two cups','A lamp','A swing','A piano','A clock','A window','A ladder','A phone','A suitcase','A tree'];
function drawing(i){const S=[],z=i>10?1.15:i===8||i===4||i===9?1.15:1.7,L=(a,b)=>S.push([a.map(v=>v*z),b.map(v=>v*z)]),B=(a,b,c,d,e,f)=>{const v=(i,j,k)=>[i?d:a,j?e:b,k?f:c];for(const[p,q]of[[0,1],[1,3],[3,2],[2,0],[4,5],[5,7],[7,6],[6,4],[0,4],[1,5],[2,6],[3,7]])L(v(p&1,p&2,p&4),v(q&1,q&2,q&4))};
  [()=>{B(-.4,.75,-.4,.4,.85,.4);for(const a of[-.38,.38])for(const c of[-.38,.38])L([a,0,c],[a,.75,c]);B(-.4,.85,.32,.4,1.9,.4)},()=>{B(-1.3,.3,-.8,1.3,.7,.8);B(-1.2,.7,-.6,-.6,.88,.6);B(-1.4,0,-.8,-1.3,1.4,.8)},
   ()=>{B(-.9,.85,-.5,.9,.95,.5);for(const a of[-.85,.85])for(const c of[-.45,.45])L([a,0,c],[a,.85,c]);B(-.6,.95,-.1,-.36,1.25,.14);B(.36,.95,-.1,.6,1.25,.14)},()=>{L([0,0,0],[0,2,0]);B(-.3,0,-.3,.3,.08,.3);for(const c of[-1,1]){L([-.5*c,1.9,0],[-.25*c,2.6,0]);L([0,1.9,-.5*c],[0,2.6,-.25*c])}L([-.5,1.9,0],[0,1.9,.5]);L([0,1.9,.5],[.5,1.9,0]);L([.5,1.9,0],[0,1.9,-.5]);L([0,1.9,-.5],[-.5,1.9,0])},
   ()=>{for(const a of[-1.2,1.2]){L([a,0,-.8],[a,2.8,0]);L([a,0,.8],[a,2.8,0])}L([-1.2,2.8,0],[1.2,2.8,0]);L([-.35,2.8,0],[-.35,.8,.5]);L([.35,2.8,0],[.35,.8,.5]);B(-.4,.72,.3,.4,.8,.7)},()=>{B(-1,.0,0,1,1.7,.6);B(-1,.9,-.45,1,1.05,0);for(let i=-9;i<10;i++)L([i*.1,1.06,-.45],[i*.1,1.06,0])},
   ()=>{B(-.35,0,-.25,.35,2.5,.25);for(let i=0;i<12;i++){const a=i*.5236,b=a+.5236;L([Math.cos(a)*.27,2.05+Math.sin(a)*.27,-.27],[Math.cos(b)*.27,2.05+Math.sin(b)*.27,-.27])}L([0,2.05,-.28],[0,2.24,-.28]);L([0,2.05,-.28],[.14,2.0,-.28])},()=>{B(-1,.3,0,1,2.3,.12);L([0,.3,0],[0,2.3,0]);L([-1,1.3,0],[1,1.3,0]);L([-1.2,.3,-.3],[1.2,.3,-.3])},
   ()=>{for(const a of[-.35,.35])L([a,0,-.4],[a*.9,3.6,.5]);for(let i=1;i<9;i++){const t=i/9;L([-.35,3.6*t,-.4+.9*t],[.35,3.6*t,-.4+.9*t])}},()=>{B(-.6,0,-.6,.6,2.7,.6);B(-.2,1.2,.3,.2,1.8,.5);for(const h of[.7,1.4,2.1])L([-.6,h,-.6],[.6,h,-.6])},
   ()=>{B(-.65,0,-.25,.65,.9,.25);B(-.18,.9,-.05,.18,1.08,.05);for(const a of[-.4,.4])L([a,0,-.26],[a,.9,-.26])},()=>{const g=(a,n,r,d)=>{if(!n)return;const b=[a[0]+Math.sin(d)*r,a[1]+Math.cos(d)*r,a[2]+RR(-.3,.3)];L(a,b);for(const q of[-.5,.12,.55])g(b,n-1,r*.68,d+q+RR(-.1,.1))};g([0,0,0],5,1.0,0)}][i]();return S}
const vertD=UN+`attribute vec4 aRnd;uniform vec3 uAxis;uniform float uScat,uA;varying float vA;void main(){vec3 p=position+uAxis*(aRnd.x-.5)*uScat*22.;
  vec4 w=modelMatrix*vec4(p,1.);gl_Position=projectionMatrix*viewMatrix*vec4(bd(w.xyz),1.);vA=uA;
#ifdef PTS
  float s=.05*(.5+aRnd.y)*uPS/gl_Position.w;gl_PointSize=clamp(s,uPx,6.*uPx);vA*=.55;
#endif
  ${FRONT}}`,fragD=`uniform vec3 uC2;varying float vA;void main(){float d=1.;
#ifdef PTS
  d=smoothstep(.5,.1,length(gl_PointCoord-.5));
#endif
  gl_FragColor=vec4(mix(uC2,vec3(1.),.4)*vA*d,1.);}`;
function picture(i,axis,scat){const p=[],r=[],pp=[],pr=[];for(const[a,b]of drawing(i)){const n=Math.max(1,Math.round(Math.hypot(a[0]-b[0],a[1]-b[1],a[2]-b[2])/.55));
    for(let k=0;k<n;k++){const q=R(),s=R(),A=a.map((v,j)=>mix(v,b[j],k/n)),B=a.map((v,j)=>mix(v,b[j],(k+1)/n));p.push(...A,...B);r.push(q,s,0,0,q,s,0,0);const m=Math.ceil(Math.hypot(...A.map((v,j)=>v-B[j]))*16);for(let t=0;t<m;t++){const x=R();pp.push(...A.map((v,j)=>mix(v,B[j],x)+RR(-.02,.02)));pr.push(q,R(),0,0)}}}
  const u={...U,uAxis:{value:axis.clone()},uScat:{value:scat},uA:{value:1}},g=new THREE.Group();g.u=u;
  for(const[P,Q,T,d]of[[p,r,THREE.LineSegments,{}],[pp,pr,THREE.Points,{PTS:1}]]){const b=new THREE.BufferGeometry();b.setAttribute('position',new THREE.Float32BufferAttribute(P,3));b.setAttribute('aRnd',new THREE.Float32BufferAttribute(Q,4));const m=new T(b,new THREE.ShaderMaterial({uniforms:u,...ADD,defines:d,vertexShader:vertD,fragmentShader:fragD}));m.frustumCulled=false;m.renderOrder=4;g.add(m)}return g}

/* ---------- sparks, slashes, rings, bolts ---------- */
const SPN=LOW?700:1600,spk={i:0,p:new Float32Array(SPN*4),v:new Float32Array(SPN*4),c:new Float32Array(SPN*4)};
const spG=new THREE.BufferGeometry();spG.setAttribute('position',new THREE.BufferAttribute(new Float32Array(SPN*3),3));for(const[k,a]of[['aP',spk.p],['aV',spk.v],['aK',spk.c]])spG.setAttribute(k,new THREE.BufferAttribute(a,4).setUsage(THREE.DynamicDrawUsage));
{for(let i=0;i<SPN;i++)spk.p[i*4+3]=-99;const m=new THREE.Points(spG,new THREE.ShaderMaterial({uniforms:U,...ADD,vertexShader:UN+`attribute vec4 aP,aV,aK;varying vec4 vK;void main(){float a=(uT-aP.w)/aV.w;if(a<0.||a>1.){gl_Position=vec4(9.);gl_PointSize=0.;return;}float t=uT-aP.w;vec3 p=aP.xyz+aV.xyz*(1.-exp(-t*3.))/3.-uUp*t*t*2.5*aK.w;
  gl_Position=projectionMatrix*viewMatrix*vec4(bd(p),1.);gl_PointSize=clamp(.09*(1.-a)*uPS/gl_Position.w,uPx,9.*uPx);vK=vec4(aK.rgb,1.-a);${FRONT}}`,fragmentShader:`varying vec4 vK;void main(){gl_FragColor=vec4(vK.rgb*vK.a*smoothstep(.5,.05,length(gl_PointCoord-.5)),1.);}`}));m.frustumCulled=false;m.renderOrder=8;scene.add(m)}
const CR=[1,.16,.1],CW=[1.2,1.2,1.2],CA=[1.2,.7,.15];
function sparks(p,n,sp,col=CW,life=.7,g=.5,dir){if(LOW)n=Math.ceil(n*.6);for(let k=0;k<n;k++){const i=spk.i=(spk.i+1)%SPN,q=i*4,a=Math.random()*6.283,z=Math.random()*2-1,s=Math.sqrt(1-z*z),v=sp*(.3+Math.random());spk.p.set([p.x,p.y,p.z,U.uT.value],q);spk.v.set([Math.cos(a)*s*v+(dir?dir.x*sp:0),Math.sin(a)*s*v+(dir?dir.y*sp:0),z*v+(dir?dir.z*sp:0),life*(.5+Math.random())],q);spk.c.set([...col,g],q)}for(const k of['aP','aV','aK'])spG.attributes[k].needsUpdate=true}
const fxM=(fs,vs='')=>new THREE.ShaderMaterial({uniforms:{...U,uA:{value:0},uK:{value:V(1,.1,.06)}},...ADD,side:THREE.DoubleSide,vertexShader:UN+`uniform float uA;varying vec2 v;void main(){v=uv;gl_Position=projectionMatrix*viewMatrix*vec4(bd((modelMatrix*vec4(position,1.)).xyz),1.);${FRONT}}`,fragmentShader:NOISE+`uniform float uA,uT;uniform vec3 uK;varying vec2 v;void main(){${fs}}`});
const pool=(n,g,f)=>[...Array(n)].map(()=>{const m=new THREE.Mesh(g,f());m.visible=false;m.frustumCulled=false;m.renderOrder=8;scene.add(m);m.u=m.material.uniforms;m.t=0;m.d=1;return m});
// a cut: a crescent of torn threads
const arcG=(()=>{const g=new THREE.PlaneGeometry(1,1,28,3),p=g.attributes.position,u=g.attributes.uv;for(let i=0;i<p.count;i++){const a=(u.getX(i)-.5)*3.1,r=1.1+u.getY(i)*1.35;p.setXYZ(i,Math.sin(a)*r,0,-Math.cos(a)*r)}return g})();
const arcs=pool(6,arcG,()=>fxM(`float h=smoothstep(uA*1.5-.55,uA*1.5-.1,v.x)*smoothstep(uA*1.9+.05,uA*1.9-.05,v.x),t=v.y*13.+vn(vec2(v.x*5.,v.y*3.))*2.;float l=smoothstep(.5,.1,abs(fract(t)-.5))*step(.35,h1(vec2(floor(t),3.)));float e=smoothstep(.55,1.,v.y)*sin(v.x*3.14);gl_FragColor=vec4(uK*h*(1.-uA)*(l*.9+e*1.6),1.);`));
const rings=pool(8,(()=>{const g=new THREE.RingGeometry(.0,1,56,1);g.rotateX(-Math.PI/2);const p=g.attributes.position,u=g.attributes.uv;for(let i=0;i<p.count;i++)u.setXY(i,Math.atan2(p.getZ(i),p.getX(i)),Math.hypot(p.getX(i),p.getZ(i)));return g})(),()=>fxM(`float r=v.y,k=uA<0.?-uA:1.;float e=uA<0.?(smoothstep(.94,.98,r)*step(r,1.)+.35*step(r,k)*step(.55,h1(floor(gl_FragCoord.xy*.6)))+smoothstep(.03,0.,abs(r-k))):smoothstep(.72,.97,r)*step(r,1.)*(1.-uA)*(.5+.5*step(.4,h1(vec2(floor(v.x*30.),floor(r*30.)))));gl_FragColor=vec4(uK*e*1.3,1.);`));
const bolts=pool(28,new THREE.OctahedronGeometry(.26,0),()=>new THREE.ShaderMaterial({uniforms:{...U,uK:{value:V(1,.6,.15)}},...ADD,vertexShader:UN+`varying vec3 n;void main(){n=normalize(normalMatrix*normal);gl_Position=projectionMatrix*modelViewMatrix*vec4(position*vec3(1.,1.,2.6),1.);${FRONT}}`,fragmentShader:`uniform vec3 uK;varying vec3 n;void main(){gl_FragColor=vec4(uK*(.7+1.5*pow(1.-abs(n.z),2.)),1.);}`}));
const take=a=>{let b=a.find(m=>!m.visible)||a.reduce((x,y)=>x.t>y.t?x:y);b.visible=true;b.t=0;return b};
const pulseAt=(p,d=0)=>{const a=U.uPul.value;let k=0;for(let i=1;i<NP;i++)if(a[i].w<a[k].w)k=i;a[k].set(p.x,p.y,p.z,U.uT.value+d)};
// dust that hangs around you and drifts along gravity
{const n=Math.floor(2600*DENS),p=[],r=[];for(let i=0;i<n;i++){p.push(RR(-40,40),RR(-40,40),RR(-40,40));r.push(R(),R(),R(),R())}const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(p,3));g.setAttribute('aRnd',new THREE.Float32BufferAttribute(r,4));
 const m=new THREE.Points(g,new THREE.ShaderMaterial({uniforms:U,...ADD,vertexShader:UN+`attribute vec4 aRnd;varying float vA,vC;void main(){vec3 p=position-uUp*uT*(.2+aRnd.x*.9)*(1.+uGrow*2.);p=mod(p-uHero+40.,80.)-40.;float d=length(p);p+=uHero;p.x+=sin(uT*.3+aRnd.z*9.);gl_Position=projectionMatrix*viewMatrix*vec4(bd(p),1.);float s=.045*(.5+aRnd.w)*uPS/gl_Position.w;gl_PointSize=clamp(s,uPx,5.*uPx);vA=smoothstep(40.,18.,d)*.5*smoothstep(.1,.4,gl_Position.w/uCamD)*(1.-uFlat*.6);vC=aRnd.w;}`,fragmentShader:`uniform vec3 uC1,uC2;varying float vA,vC;void main(){gl_FragColor=vec4(mix(uC1,uC2,vC)*vA*smoothstep(.5,.1,length(gl_PointCoord-.5)),1.);}`}));m.frustumCulled=false;m.renderOrder=3;scene.add(m)}
