/* ---------- the red figure ---------- */
const hU={uT:U.uT,uI:U.uI,uBreak:{value:0},uFlat:U.uFlat,uEye:U.uEye,uInk:{value:0},uHurt:{value:0}};
Object.assign(hU,{uSt:{value:0},uRun:{value:0},uPx:U.uPx,uHero:U.uHero,uBend:U.uBend});
const SKN=`uniform float uT,uSt;varying vec3 vN,vV,vL;varying float vLift,vU;
 float h2(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
 float n2(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h2(i),h2(i+vec2(1,0)),f.x),mix(h2(i+vec2(0,1)),h2(i+vec2(1,1)),f.x),f.y);}
 float ln1(float v,float w){float g=fwidth(v)+1e-4;return (1.-smoothstep(w,w+1.2,abs(fract(v-.5)-.5)/g))*clamp(.75/g,.0,1.);}
 float stage(vec2 p){return uSt+(n2(p*34.)-.5)*1.2*(1.-abs(fract(uSt)*2.-1.));}`;
const skin=(d={},hU)=>new THREE.ShaderMaterial({uniforms:hU,defines:d,transparent:true,blending:THREE.NoBlending,side:THREE.DoubleSide,vertexShader:`attribute vec3 aRest;attribute float aLift;uniform float uFlat,uT,uI,uBreak,uRun;uniform vec3 uHero;uniform vec2 uBend;varying vec3 vN,vV,vL;varying float vLift,vU;
 float h(float n){return fract(sin(n)*43758.5);}
 void main(){vec3 p=position;vL=position;vLift=aLift;vU=uv.x;
#ifdef CLOTH
 vL=aRest;
#elif defined(SKIRT)
 float v=uv.y,a=uv.x*6.2832;p.xz*=1.+v*.10*sin(a*9.+1.)+v*.05*sin(uT*3.+a*4.);p.z+=v*v*(.05+uRun*.42)+v*v*sin(uT*4.2+a*2.+v*3.)*(.02+.05*uRun);p.y+=v*v*uRun*.16;p.x+=v*v*sin(uT*2.3+v*4.)*.05-v*v*.07;
#endif
 vec4 w=modelMatrix*vec4(p,1.);float sl=floor(w.y*14.);w.x+=(step(.95-.12*uI,h(sl+floor(uT*7.)))*(h(sl)-.5))*uBreak*.3;
 {float d=w.z-uHero.z,k=min(d*d,6400.)*(1.-uFlat);w.x+=uBend.x*k*sign(d);w.y+=uBend.y*k;}vec4 m=viewMatrix*w;vV=normalize(-m.xyz);vN=normalize(normalMatrix*normal);gl_Position=projectionMatrix*m;gl_Position.z=uFlat>.5?gl_Position.z*.05-.95*gl_Position.w:gl_Position.z;}`,
 fragmentShader:SKN+`uniform float uEye,uInk,uHurt,uLit,uSunV;uniform vec3 uAmb[6],uSL;void main(){if(uEye>.05&&1./gl_FragCoord.w<.38)discard;float nv=clamp(abs(dot(normalize(vN+1e-5),normalize(vV))),0.,1.),rim=pow(1.-nv,2.6),an=atan(vL.z,vL.x),r=length(vL.xz);
 vec2 q=vec2(an*max(r,.035),vL.y);float st=stage(q);vec3 LINE=vec3(.62,.046,.036),c;
 float g=fract(sin(dot(gl_FragCoord.xy,vec2(12.98,78.2))+floor(uT*12.))*43758.5);
#if defined(COAT)||defined(HOOD)||defined(SKIRT)
 if(st>.5)discard;
#endif
#ifdef SKIRT
 float v=vU,hem=.88+.12*n2(vec2(an*5.,1.))-.05*step(.6,n2(vec2(an*17.,7.)));if(vL.y<-hem*.56||vL.y<-.12&&abs(vU-.5278)<.012+.17*(-.12-vL.y))discard;
 float fo=ln1(an*2.6+sin(vL.y*7.)*.15,.45),he=smoothstep(.06,0.,vL.y+hem*.56);
 c=vec3(.07,.004,.006)*(.6+.4*g)+LINE*(fo*.5+rim*.5+he*.8);if(!gl_FrontFacing)c*=.45;
#elif defined(HOOD)
 float o=length(vec2(vL.x/.070,(vL.y+.005)/.098));
 if(vL.z<0.&&o<1.)c=vec3(.012,.001,.002);
 else c=vec3(.075,.005,.006)*(.6+.4*g)+LINE*(ln1(vL.y*36.+sin(an*3.)*.35,.4)*.42+rim*.7+(vL.z<0.?smoothstep(.16,.0,o-1.)*1.1:0.));
#else
 if(st<.5)                                       // contour lines, like a map of someone
  c=vec3(.075,.005,.006)*(.6+.4*g)+LINE*(ln1(vL.y*32.+sin(an*3.+vL.y*9.)*.45,.4)*.42+rim*.75);
 else if(st<1.5){                                // plates: dark faces, light only in the cracks
  vec2 u=q*vec2(17.,14.),i0=floor(u),f=u-i0,mg,mr;float md=9.;
  for(int y=-1;y<=1;y++)for(int x=-1;x<=1;x++){vec2 b=vec2(x,y),o=vec2(h2(i0+b),h2(i0+b+7.)),d=b+o-f;float l=dot(d,d);if(l<md){md=l;mr=d;mg=b;}}
  float e=9.;for(int y=-1;y<=1;y++)for(int x=-1;x<=1;x++){vec2 b=mg+vec2(x,y),o=vec2(h2(i0+b),h2(i0+b+7.)),d=b+o-f;if(dot(mr-d,mr-d)>1e-4)e=min(e,dot(.5*(mr+d),normalize(d-mr)));}
  float id=h2(i0+mg+3.);if(id<vLift*.95)discard;
  float fw=fwidth(u.y)+1e-4,ck=1.-smoothstep(.008+fw*.35,.028+fw*1.2,e);c=vec3(.085,.005,.007)*(.5+id)+LINE*(ck*(.55+1.1*vLift)+rim*.28*id);}
 else{                                           // thread wound round and round, coming loose
  float t=vL.y*32.+an*(6./6.2832)+sin(vL.y*13.+an)*.5,k=floor(t);if(h2(vec2(k,3.))<vLift*.8)discard;
  c=vec3(.05,.003,.005)+LINE*(ln1(t,.5)*(.22+.8*h2(vec2(k,9.)))+ln1(t*2.3+.3,.3)*.22+rim*.45);}
#endif
 if(uLit>.5){ // heavy cloth in real light, the lines still woven into it
  vec3 n=normalize(vN);if(!gl_FrontFacing)n=-n;n=normalize((vec4(n,0.)*viewMatrix).xyz);float wv=n2(vec2(an*90.,vL.y*130.))*.5+n2(vec2(an*23.,vL.y*31.))*.5;
  vec3 q2=n*n,am=q2.x*(n.x>0.?uAmb[1]:uAmb[0])+q2.y*(n.y>0.?uAmb[3]:uAmb[2])+q2.z*(n.z>0.?uAmb[5]:uAmb[4]);float dn=max(dot(n,uSL),0.);
  vec3 al=vec3(.44,.016,.015)*(.62+.62*wv);
#ifdef SKIRT
  al*=mix(1.,.62+.55*n2(vec2(an*8.+sin(vL.y*4.),vL.y*1.2)),smoothstep(0.,-.4,vL.y));if(!gl_FrontFacing)al*=.35;
#endif
 if(c.r<.02&&c.g<.0025)al=vec3(.012,.003,.004);
  
#ifdef LEG
  al=vec3(.070,.016,.018)*(.6+.7*wv);
#endif
  am=am*1.1+.10;vec3 lc=al*(vec3(13.,12.2,11.)*uSunV*dn*(.10+.10*n2(vec2(an*7.,vL.y*3.)))+am*1.15)+vec3(.40,.05,.045)*pow(1.-nv,3.)*(am*.5+uSunV*.10);lc=.44*(1.-exp(-lc*1.55))*mix(.45,1.,nv)*(.72+.28*n.y);c=lc+max(c-vec3(.08,.006,.007),0.)*.35*dot(am,vec3(.33));
#ifdef LEG
  c+=vec3(.55,.03,.025)*ln1(vL.y*22.,.5)*.28;
#endif
}
 c+=uHurt*vec3(.9,.5,.4)*(.3+rim);c=mix(c,uInk>1.5?vec3(.006)+vec3(.55,.60,.66)*smoothstep(.45,.95,rim)*.6+vec3(max(c.r-.35,0.)*.35):vec3(max(c.r*2.2,.0)),min(uInk,1.));gl_FragColor=vec4(c,1.);}`});
// a faint trace of the figure shows through anything in front of it
const hX=new THREE.ShaderMaterial({transparent:true,depthWrite:false,depthFunc:THREE.GreaterDepth,blending:THREE.AdditiveBlending,uniforms:{uFlat:U.uFlat},vertexShader:`uniform float uFlat;void main(){gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);gl_Position.z=uFlat>.5?gl_Position.z*.05-.95*gl_Position.w:gl_Position.z;}`,fragmentShader:`void main(){gl_FragColor=vec4(.10,.005,.004,1.);}`});
// how far each point has come loose: one shoulder, that arm, and that side of the head
const loose=(g,f)=>{const p=g.attributes.position,a=new Float32Array(p.count);if(f)for(let i=0;i<p.count;i++)a[i]=clamp(f(p.getX(i),p.getY(i),p.getZ(i)));g.setAttribute('aLift',new THREE.BufferAttribute(a,1));return g};
// one body. The hero wears it in red; at the end, someone else wears it in ink
function makeRig(ink){const hero=new THREE.Group();scene.add(hero);const u={...hU,uSt:{value:0},uRun:{value:0},uBreak:{value:0},uInk:{value:ink?1:0},uHurt:{value:0},uLit:{value:0},uSunV:{value:0},uAmb:{value:[...Array(6)].map(()=>new THREE.Vector3(.3,.33,.36))},uSL:{value:new THREE.Vector3(0,1,0)}};
const hM=skin({},u),mCoat=skin({COAT:1},u),mHood=skin({HOOD:1},u),mLeg=skin({LEG:1},u),mSkirt=skin(ink?{SKIRT:1}:{SKIRT:1,CLOTH:1},u);{const hU=u;
const part=(g,par,x,y,z,mt=hM)=>{if(!g.attributes.aLift)loose(g);const j=new THREE.Group();j.position.set(x,y,z);const m=new THREE.Mesh(g,mt);m.renderOrder=6;m.frustumCulled=false;j.add(m);const x2=new THREE.Mesh(g,hX);x2.renderOrder=5.5;x2.frustumCulled=false;m.add(x2);par.add(j);j.m=m;return j};
const lathe=(p,zs=1,n=20)=>{const g=new THREE.LatheGeometry(new THREE.SplineCurve(p.map(a=>new THREE.Vector2(a[0],a[1]))).getPoints(26).map(v=>new THREE.Vector2(Math.max(0,v.x),v.y)),n);g.scale(1,1,zs);return g};
const limb=(a,b,c,l)=>lathe([[0,-l-c],[c*.8,-l-c*.6],[c,-l],[b,-l*.45],[a,-.02],[a*.8,a*.5],[0,a*.9]],1,14);
const hips=part(lathe([[0,-.13],[.09,-.11],[.158,-.03],[.15,.05],[.118,.15],[0,.17]],.72),hero,0,.93,0);
const torso=part(loose(lathe([[0,-.02],[.11,0],[.112,.10],[.14,.26],[.182,.40],[.19,.47],[.13,.525],[.056,.55],[.05,.64],[0,.66]],.62),(x,y)=>ss(.02,-.16,x)*ss(.22,.46,y)),hips,0,.08,0);
const head=part(loose(lathe([[0,-.13],[.05,-.12],[.082,-.05],[.098,.04],[.085,.115],[.045,.15],[0,.158]],1.12),(x,y)=>.25+ss(.03,-.08,x)*.55),torso,0,.745,-.015);
const arm=x=>{const f=x<0?.62:0,lo=(g,k)=>loose(g,()=>f*k);const a=part(lo(limb(.056,.05,.038,.27),1),torso,x,.45,0);a.e=part(lo(limb(.04,.041,.026,.25),.8),a,0,-.29,0);part(lo(limb(.026,.034,.012,.13),.7),a.e,0,-.27,0);
  part(limb(.098,.090,.074,.26),a,0,.0,0,mCoat);part(limb(.076,.086,.082,.20),a.e,0,.02,0,mCoat);return a};
const leg=x=>{const a=part(limb(.094,.082,.056,.40),hips,x,-.05,0,mLeg);a.e=part(limb(.058,.068,.040,.40),a,0,-.42,0,mLeg);const f=part(limb(.050,.052,.034,.16),a.e,0,-.42,0,mLeg);f.rotation.x=1.35;a.f=f;return a};
const aL=arm(-.205),aR=arm(.205),lL=leg(-.088),lR=leg(.088);
// the coat: a wide-shouldered top, a hood with nobody in it, and long open tails
const coat=[part(lathe([[0,-.06],[.150,-.05],[.150,.06],[.172,.24],[.222,.40],[.226,.47],[.165,.545],[.095,.60],[0,.62]],.70),torso,0,0,0,mCoat),
  part(lathe([[0,-.24],[.150,-.22],[.118,-.13],[.128,-.03],[.134,.05],[.115,.135],[.062,.182],[0,.19]],1.14,30),head,0,-.005,.005,mHood)];coat[1].scale.set(.93,.97,.93);
let skirt;{const N=46,M=12,p=[],u=[],n=[],ix=[];for(let j=0;j<=M;j++)for(let i=0;i<=N;i++){const v=j/M,a=-Math.PI/2+.38+(Math.PI*2-.76)*i/N,q=mix(.158,.300,Math.pow(v,.85));p.push(Math.cos(a)*q,-v*.60,Math.sin(a)*q*.8);n.push(Math.cos(a),.2,Math.sin(a));u.push(i/N,v);if(i<N&&j<M){const k=j*(N+1)+i;ix.push(k,k+1,k+N+2,k,k+N+2,k+N+1)}}
 const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(p,3));g.setAttribute('normal',new THREE.Float32BufferAttribute(n,3));g.setAttribute('uv',new THREE.Float32BufferAttribute(u,2));g.setIndex(ix);g.setAttribute('aRest',new THREE.Float32BufferAttribute(p.slice(),3));const s=part(g,hips,0,.09,0,mSkirt);skirt=s;s.m.children.length=0;coat.push(s)}
// plates that have already left
const plates=(()=>{const n=LOW?110:190,g=new THREE.InstancedBufferGeometry(),p=[],e=[],a=[],r=[];const K=6,v=[...Array(K)].map((_,i)=>{const t=i/K*6.2832,q=.6+R0(i*5+2)*.6;return[Math.cos(t)*q,Math.sin(t)*q]});
 for(let i=0;i<K;i++){const A=v[i],B=v[(i+1)%K];p.push(0,0,0,A[0],A[1],0,B[0],B[1],0);e.push(1,0,0)}
 for(let i=0;i<n;i++){const k=R();if(k<.4){const t=R();a.push(-.205-RR(0,.05),1.44-t*.66,RR(-.05,.05))}else if(k<.75)a.push(RR(-.2,-.02),RR(1.24,1.52),RR(-.09,.09));else a.push(RR(-.10,.03),RR(1.62,1.9),RR(-.1,.1));r.push(R(),R(),R(),R())}
 g.setAttribute('position',new THREE.Float32BufferAttribute(p,3));g.setAttribute('aB',new THREE.Float32BufferAttribute(e,1));g.setAttribute('iP',new THREE.InstancedBufferAttribute(new Float32Array(a),3));g.setAttribute('aRnd',new THREE.InstancedBufferAttribute(new Float32Array(r),4));g.instanceCount=n;
 const m=new THREE.Mesh(g,new THREE.ShaderMaterial({uniforms:hU,side:THREE.DoubleSide,vertexShader:`attribute float aB;attribute vec3 iP;attribute vec4 aRnd;uniform float uFlat,uT,uSt,uRun,uBreak;varying float vB,vF;mat2 ro(float a){float c=cos(a),s=sin(a);return mat2(c,s,-s,c);}
 void main(){float l=fract(uT*(.05+aRnd.x*.07)+aRnd.y),k=l*l;float on=max(0.,1.-abs(uSt-1.)*1.6);vec3 q=position*(.018+aRnd.z*.030)*on*smoothstep(1.,.7,l);float t=(aRnd.w-.5)*(4.+l*16.)+aRnd.x*6.;q.xy=ro(t)*q.xy;q.yz=ro(t*.8+aRnd.y*6.)*q.yz;
 q+=iP+vec3(-.08-aRnd.z*.75,.10+aRnd.w*.65,.12+uRun*1.1)*k+(aRnd.xyz-.5)*(k*.6+uBreak);vB=aB;vF=1.-l;gl_Position=projectionMatrix*modelViewMatrix*vec4(q,1.);gl_Position.z=uFlat>.5?gl_Position.z*.05-.95*gl_Position.w:gl_Position.z;}`,
 fragmentShader:`varying float vB,vF;void main(){float e=1.-smoothstep(.6,1.8,vB/(fwidth(vB)+1e-4));gl_FragColor=vec4(vec3(.09,.005,.007)+vec3(.8,.06,.045)*e*(.25+.6*vF),1.);}`}));m.frustumCulled=false;m.renderOrder=6;return m})();hero.add(plates);
// thread streaming away from whatever it used to hold together
function strands(par,n,start,dir,len,amt){const S=20,p=[],a=[],r=[];for(let i=0;i<n;i++){const o=start(),q=[R(),R(),R(),R()];for(let j=0;j<S;j++)for(const t of[j/S,(j+1)/S]){p.push(...o);a.push(t);r.push(...q)}}
 const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(p,3));g.setAttribute('aT',new THREE.Float32BufferAttribute(a,1));g.setAttribute('aRnd',new THREE.Float32BufferAttribute(r,4));
 const m=new THREE.LineSegments(g,new THREE.ShaderMaterial({...ADD,uniforms:{...hU,uDir:{value:new THREE.Vector3(...dir)},uLen:{value:len},uAmt:{value:amt}},vertexShader:`attribute float aT;attribute vec4 aRnd;uniform float uFlat,uT,uSt,uRun,uLen,uAmt,uBreak;uniform vec3 uDir;varying float a;
 void main(){float t=aT*(.35+aRnd.x*.65),b=floor(aRnd.w*5.);vec3 p=position+uDir*vec3(1.,1.-uRun*.35,1.+uRun*.9)*t*uLen;float w=t*uLen;
 p+=vec3(sin(t*5.+b*1.7-uT*1.6),cos(t*4.3+b*2.3-uT*1.3),sin(t*3.7+b+uT))*.16*w+(aRnd.xyz-.5)*(.10+.5*w)*t*2.+vec3(0.,sin(t*17.+aRnd.y*30.-uT*3.),0.)*.012*w;p+=(aRnd.zxy-.5)*uBreak*w*2.;
 a=smoothstep(1.35,1.9,uSt)*pow(1.-aT,1.3)*(.25+.75*aRnd.z)*uAmt;gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);gl_Position.z=uFlat>.5?gl_Position.z*.05-.95*gl_Position.w:gl_Position.z;}`,fragmentShader:`varying float a;void main(){gl_FragColor=vec4(vec3(1.,.08,.055)*a,1.);}`}));m.frustumCulled=false;m.renderOrder=7;par.add(m);return m}
const streams=[strands(torso,LOW?170:280,()=>{const k=R();return k<.6?[RR(-.19,-.04),RR(.36,.54),RR(-.08,.08)]:k<.85?[RR(-.09,.04),RR(.70,.88),RR(-.05,.10)]:[-.21,RR(.0,.42),RR(-.03,.03)]},[-.55,.42,.75],1.9,.36)];

if(ink){hero.traverse(o=>{if(o.isLineSegments||o===plates)o.visible=false;if(o.material===hX)o.visible=false})}
return{hero,u,skirt,hips,torso,head,aL,aR,lL,lR}}}
// volumetric haze: a small ray march through noise lit from inside
const haze=new THREE.Mesh(new THREE.PlaneGeometry(1,1),new THREE.ShaderMaterial({uniforms:{...hU,uWalk:{value:0},uHz:{value:3.4},uPow:{value:1},uLit:{value:0}},...ADD,depthTest:false,defines:{N:LOW?6:10},
 vertexShader:`uniform float uHz;varying vec2 q;void main(){q=position.xy*2.;vec4 m=viewMatrix*modelMatrix*vec4(0,0,0,1);m.xy+=q*uHz;gl_Position=projectionMatrix*m;}`,
 fragmentShader:`uniform float uT,uWalk,uPow,uLit;varying vec2 q;
 float h(vec3 p){p=fract(p*.3183+.1);p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}
 float n3(vec3 x){vec3 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);return mix(mix(mix(h(i),h(i+vec3(1,0,0)),f.x),mix(h(i+vec3(0,1,0)),h(i+vec3(1,1,0)),f.x),f.y),mix(mix(h(i+vec3(0,0,1)),h(i+vec3(1,0,1)),f.x),mix(h(i+vec3(0,1,1)),h(i+vec3(1,1,1)),f.x),f.y),f.z);}
 void main(){float r2=dot(q,q);if(r2>1.)discard;float z=sqrt(1.-r2),acc=0.,st=2.*z/float(N);
  for(int i=0;i<N;i++){vec3 p=vec3(q,-z+(float(i)+.5)*st);float d=length(p*vec3(1.25,.8,1.));
   float n=n3(p*3.2+vec3(0.,-uT*.45,uWalk*.25));acc+=st*n*n*max(0.,1.-length(p))/(.05+d*d*3.2);}
  gl_FragColor=vec4(vec3(1.,.075,.04)*acc*.07*uPow*(1.-.88*uLit),1.);}`}));
haze.frustumCulled=false;haze.renderOrder=5;scene.add(haze);

