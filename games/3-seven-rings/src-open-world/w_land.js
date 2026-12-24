/* ---------- the land ----------
   One world, no loading between places. Home is in the middle; five regions lie in a ring around it.
   Every block is solid exactly where it is drawn. Each region has its own way of being drawn, and
   the ways run into each other where the regions meet. */
const NR=5,RR0=170,KS=['stone','walls','fall','dark','blank','break'];
const RC=[V(0,0,0),...[...Array(NR)].map((_,i)=>{const a=i*Math.PI*2/NR;return V(Math.sin(a)*RR0,0,-Math.cos(a)*RR0)})];
const RH=[0,3,-2,-5,5,9];                                                   // how high each region lies
const hs=(x,y)=>{let h=Math.imul(x|0,374761393)+Math.imul(y|0,668265263)|0;h=Math.imul(h^h>>>13,1274126177);return((h^h>>>16)>>>0)/4294967296};
const vN2=(x,y)=>{const i=Math.floor(x),j=Math.floor(y),f=x-i,g=y-j,u=f*f*(3-2*f),v=g*g*(3-2*g);return mix(mix(hs(i,j),hs(i+1,j),u),mix(hs(i,j+1),hs(i+1,j+1),u),v)};
const fB=(x,y)=>vN2(x,y)*.57+vN2(x*2.1+7,y*2.1+3)*.29+vN2(x*4.3+1,y*4.3+9)*.14;
function rw(x,z,o=[]){let s=0;for(let i=0;i<=NR;i++){const c=RC[i],d=(x-c.x)**2+(z-c.z)**2;s+=o[i]=Math.exp(-d/(i?2500:2100))+1e-9}for(let i=0;i<=NR;i++)o[i]/=s;return o}
// how far inside solid ground a point lies
function inland(x,z){const r=Math.hypot(x,z),n=(fB(x*.035+40,z*.035+11)-.5)*22;let m=44+n*.5-r;for(let i=1;i<=NR;i++)m=Math.max(m,72+n-Math.hypot(x-RC[i].x,z-RC[i].z));m=Math.max(m,12+n*.35-Math.abs(r-RR0));
  if(r>20&&r<120)for(let i=1;i<=NR;i++){const c=RC[i],t=(x*c.x+z*c.z)/RR0,p=Math.abs(x*c.z-z*c.x)/RR0;if(t>0){if(i===3&&t>66&&t<92&&p<17)return-9;let k=9+n*.25-p;const g=(r-46)/15.5;if(!LOW&&r>58&&r<98&&g-Math.floor(g)<.17)k=-2.4;m=Math.max(m,k)}}return m}
const FLATS=[];                                                             // places kept level because something happens there
const ground=(x,z,w)=>{let h=0;for(let i=0;i<=NR;i++)h+=w[i]*RH[i];const r=Math.hypot(x,z);h+=(fB(x*.021+5,z*.021+8)-.5)*9*ss(26,62,r)+(fB(x*.07,z*.07)-.5)*2.4*ss(24,50,r);for(const f of FLATS){const k=1-ss(f.r,f.r+9,Math.hypot(x-f.x,z-f.z));h=mix(h,f.h,k)}return h};
const DIR5X=RC[5].x/RR0,DIR5Z=RC[5].z/RR0;
const LAND={cells:new Map(),big:[],inst:[],mesh:[],ready:false,cs:16};
const LSH=`
uniform vec3 uFogC,uRc[6];uniform vec4 uCk[4];uniform vec2 uFallD;uniform float uFr,uFallR,uSeg[5],uBirth,uNight,uLift,uFp,uPull;uniform vec3 uTip;
varying vec3 vW,vN,vL;varying vec2 vS;varying vec4 vI;varying vec3 vA1,vA2;varying float vG,vHx,vKd;
void wts(vec3 p,out vec3 a,out vec3 b){float s=0.,w[6];for(int i=0;i<6;i++){vec2 d=p.xz-uRc[i].xz;w[i]=exp(-dot(d,d)/(i==0?2100.:2500.))+1e-9;s+=w[i];}a=vec3(w[0],w[1],w[2])/s;b=vec3(w[3],w[4],w[5])/s;}`;
const landV=UN+LSH+`attribute vec3 iPos,iSize;attribute vec4 iR;attribute vec2 iK;attribute vec3 aF;
void main(){vec3 l=position*iSize,n=normal,c=iPos,q=iR.xyz-.5;float kd=iK.x;vec3 dv=flatv(c-uHero);float ds=length(dv.xz)*.9+abs(dv.y)*.12,big=max(iSize.x,iSize.z);vG=0.;
  // far away nothing holds together; it finds its place as you come near
  float k=0.;
  if(kd<1.5){float th=uForm+iR.y*uForm;k=smoothstep(th,th+38.,ds);float mid=k*(1.-k)*4.,tk=floor(uT*(5.+iR.x*7.)+iR.z*9.),h=fract(sin(tk*12.98+iR.w*78.2)*43758.5);float g=step(.80,h)*mid;vG=g;
    float am=kd>.5?.30:1.;c+=(q*vec3(7.,17.,7.)*am*k*k*uFr)+vec3(h-.5,0.,fract(h*7.)-.5)*g*1.6;c.y-=k*k*(iR.w-.55)*13.*am*uFr;
    float a=k*k*uFr*am;l.xy=rot(a*q.x*1.7)*l.xy;n.xy=rot(a*q.x*1.7)*n.xy;l.zy=rot(a*q.z*1.7)*l.zy;n.zy=rot(a*q.z*1.7)*n.zy;l*=1.-.22*k*uFr*am;
    // a crack runs through: the blocks jump, tear sideways, and settle
    for(int i=0;i<4;i++){float t=uT-uCk[i].w;if(t<0.||t>2.4)continue;float r=length(c.xz-uCk[i].xz),e=smoothstep(15.,2.,r)*smoothstep(0.,.05,t-r*.022)*exp(-max(t-r*.022,0.)*3.4);c.y+=e*(iR.x*1.5-.55);float s=fract(sin(floor(uT*16.)+iR.w*91.)*4375.);c.xz+=e*(vec2(s,fract(s*13.))-.5)*1.1*step(.4,iR.z);l.xy=rot(e*q.x*.7)*l.xy;vG=max(vG,e*step(.3,s));}
    if(uLift>.002){float li=uLift*smoothstep(70.,14.,ds)*smoothstep(1.6,5.5,ds),z=iR.w*iR.w;c+=uUp*li*(.25+z*4.6+.35*sin(uT*1.3+iR.x*20.)*z);float a2=li*(.25+z);l.xy=rot(a2*q.x*1.5)*l.xy;n.xy=rot(a2*q.x*1.5)*n.xy;l.zy=rot(a2*q.z*1.5)*l.zy;n.zy=rot(a2*q.z*1.5)*n.zy;vG=max(vG,li*step(.93,h)*.8);}
    float fr=dot(c.xz,uFallD)-uFallR;if(fr>0.){float t=fr*.16+iR.x*.6;c.y-=t*t*4.;l.xy=rot(t*q.x*2.)*l.xy;l.zy=rot(t*q.y*2.)*l.zy;vG=max(vG,smoothstep(3.,0.,fr));}}
  else if(kd<2.5){float s=uT*(.10+iR.x*.25);l.xy=rot(s*q.x*3.+iR.z*6.)*l.xy;n.xy=rot(s*q.x*3.+iR.z*6.)*n.xy;l.zy=rot(s*q.y*3.+iR.w*6.)*l.zy;n.zy=rot(s*q.y*3.+iR.w*6.)*n.zy;c.y+=sin(uT*.35+iR.w*20.)*1.2;c+=uUp*uLift*(1.+iR.x*7.)*smoothstep(120.,20.,ds);l*=1.-uFlat;}
  else if(kd>3.5){ // the room he ran from
    float t=max(0.,uBirth*1.5-iR.x*.35),e=t*t;vec3 o=normalize(vec3(c.x,1.5,c.z));c+=o*e*vec3(26.,0.,26.)+q*e*22.;c.y+=e*(30.+iR.w*26.);l.xy=rot(e*q.x*5.)*l.xy;l.zy=rot(e*q.z*5.)*l.zy;l*=1.-smoothstep(.75,1.25,t);vG=smoothstep(0.,.03,t)*step(.8,fract(sin(floor(uT*14.)+iR.w*50.)*999.));}
  else{ // the house in the sky
    int si=int(iK.y+.5);float s=uSeg[si],o=1.-s;c-=vec3(0.,52.,0.);vec3 away=normalize(c+vec3(0.,.01,0.));c+=away*o*(5.+iR.x*8.)+q*o*vec3(9.,11.,9.)+vec3(sin(uT*.2+iR.x*6.),sin(uT*.27+iR.y*6.),cos(uT*.2+iR.z*6.))*o*2.;c.y+=52.;c=mix(vec3(0.,2.,0.),c,uBirth);
    float a=o*(.9*iR.w+.25*sin(uT*.21+iR.w*20.));l.xy=rot(a*q.x*2.)*l.xy;n.xy=rot(a*q.x*2.)*n.xy;l.zy=rot(a*q.y*2.)*l.zy;n.zy=rot(a*q.y*2.)*n.zy;l*=smoothstep(0.,.2,uBirth);float tk=floor(uT*9.+iR.x*9.);vG=o*step(.985,fract(sin(tk*3.1+iR.w*50.)*999.));}
  l*=1.-smoothstep(44.,52.,abs(dot(c-uHero,uView)))*uFlat*(kd>2.5?1.:1.);
  float p=pulse(c);c.y+=p*.12*(iR.x-.3)*(kd<1.5?1.:0.);
  {vec3 e=c-uHero;e-=uUp*dot(e,uUp);float d=length(e);c-=uUp*dot(e,uTip)*smoothstep(5.,45.,d);c+=uTip*(kd>1.5&&kd<2.5?28.*iR.x:0.);if(kd>1.5&&kd<2.5){float k=uPull*smoothstep(46.,8.,length(c-uHero))*.42;c=mix(c,uHero+uUp*3.,k);}}
  vec3 w=c+l;vW=w;vN=normalize(n);vI=vec4(iR.xyz,big);vKd=kd+iK.y*.1;vHx=0.;
#ifdef HEX
  vL=vec3(aF.xy*vec2(iSize.x*.5,iSize.y),aF.z);vS=vec2(iSize.x*.5,iSize.y);if(aF.z>.5){vHx=1.;vL=vec3(position.xz*iSize.xz,1.);vS=vec2(iSize.x*.5);}
#else
  vec3 a=abs(normal);vS=a.x>.5?iSize.zy:a.y>.5?iSize.xz:iSize.xy;vec3 P=position+.5;vL=vec3((a.x>.5?P.zy:a.y>.5?P.xz:P.xy)*vS,0.);
#endif
  wts(kd>2.5?vec3(0.):w,vA1,vA2);gl_Position=projectionMatrix*viewMatrix*vec4(w,1.);}`;
const landF=NOISE+UN+LSH+`uniform sampler2D uCt;uniform vec3 uFeet;uniform float uGl;
float H(vec2 p){vec3 a=fract(vec3(p.xyx)*.1031);a+=dot(a,a.yzx+33.33);return fract((a.x+a.y)*a.z);}
vec3 inv(vec3 d){return -log(1.-clamp(d,0.,.985))/1.5;}
vec3 film(vec3 c){c=(c*(2.51*c+.03))/(c*(2.43*c+.59)+.14);return pow(clamp(c,0.,1.),vec3(1./2.2));}
void main(){vec3 N=normalize(vN);vec3 E=cameraPosition-vW;float dist=length(E),dh=length(flatv(vW-uHero));
#ifdef SEE
  // nothing may stand between you and the figure
  {vec3 a=-E,b=uHero+uUp*.2-cameraPosition;float t=clamp(dot(a,b)/dot(b,b),0.,1.),r=length(a-b*t);float k=max(smoothstep(1.4,.6,dist),(1.-smoothstep(.45,.95,r))*(1.-smoothstep(.74,.92,t))*step(.02,t));if(uFlat>.5)k=0.;k*=1.-uFp;vec2 q=mod(floor(gl_FragCoord.xy),4.);if(k>(mod(q.x*7.+q.y*11.+floor(q.x*.5)*5.,16.)+.5)/16.)discard;}
#endif
  vec2 l=vL.xy,S=vS;float up=N.y,px=max(max(fwidth(l.x),fwidth(l.y)),.0005),sd=vI.x;
  bool way=fract(vKd)>.45&&vKd<1.;float tpe=(vS.y-vL.y)*(1.-abs(up))+abs(up);
  // folded: what stands in front is only an outline of where you could stand
#ifdef SEE
  if(uFlat>.5&&!way&&dot(vW-uHero,uView)<-2.2&&(tpe>.10||dot(vW-uHero,uView)<-13.))discard;
#endif
  // the hand that drew this was not steady
#ifdef FAR
  const vec2 wb=vec2(0.);const int SPL=2;
#else
  vec2 wb=vec2(0.);if(dist<34.)wb=(vec2(vn(l*1.7+sd*40.),vn(l.yx*1.7+sd*70.+9.))-.5)*.11;
#ifdef SEE
  const int SPL=5;
#else
  const int SPL=3;
#endif
#endif
  float e;if(vHx>.5){vec2 h=abs(l);float d=max(h.y*1.0,h.x*.866+h.y*.5);e=S.x*.866-d+wb.x*.6;}else{vec2 q=min(l,S-l)+wb*.6;e=min(q.x,q.y);}
  // big faces are really several blocks
  float sub=9.,id=sd;if(vHx<.5){vec2 o=l,z=S;for(int i=0;i<SPL;i++){float a=z.x>z.y?1.:0.;float m=a>.5?z.x:z.y;if(m<.62+1.0*H(vec2(id,9.)))break;float t=m*(.32+.36*H(vec2(id*31.,float(i)+3.))),u=a>.5?o.x:o.y;sub=min(sub,abs(u-t+wb.y));float hi=step(t,u);id=fract(id*7.13+hi*.37+.11);if(a>.5){o.x-=hi*t;z.x=hi>.5?m-t:t;}else{o.y-=hi*t;z.y=hi>.5?m-t:t;}}}
  else if(vHx>.5&&up>.5){vec2 q=l*1.9+fract(sd*vec2(7.,13.)),r=vec2(1.,1.7320508),a=mod(q,r)-r*.5,b=mod(q-r*.5,r)-r*.5;vec2 g=dot(a,a)<dot(b,b)?a:b,ci=q-g,ag=abs(g);sub=(.5-max(ag.x,dot(ag,vec2(.5,.8660254)))+wb.x*.35)/1.9;id=H(ci+sd*31.);}
  float lw=.0095,ln=clamp((lw+px*.9-e)/(px*1.1),0.,1.)*mix(1.,.55,smoothstep(.02,.12,px)),l2=clamp((lw*.7+px*.7-sub)/(px*1.1),0.,1.)*smoothstep(.16,.03,px);
  // grain: chalk dust that keeps its size on the screen
  float lod=max(0.,floor(log2(max(max(dist,1.)/6.5,min(fwidth(l.x),fwidth(l.y))*150.)))),cs=.0105*exp2(lod);vec2 gp=(abs(N.y)>.6?vW.xz:abs(N.x)>.6?vW.zy:vW.xy);vec2 gc=gp/cs;float h=H(floor(gc)+sd*77.),gd=smoothstep(.62,.25,length(fract(gc)-.5));
  
#ifdef FAR
  float patchy=vn(gp*.35+sd*3.);
#else
  vec2 pq=gp*.35+sd*3.;float patchy=vn(pq)*.64+vn(pq*2.3+7.)*.36;
#endif
  float lit=max(up,0.)*(.30+.55*patchy)+(1.-abs(up))*(.05+.16*patchy*patchy)+exp(-e*5.)*.16;
  float gr=step(1.-lit*.62,h)*gd*(.45+.75*fract(h*57.));gr=mix(gr,lit*.34,smoothstep(2.9,4.6,lod));
  float dn=smoothstep(-10.,2.,-(vI.w))*0.+clamp(1.-(vS.y-l.y)*.09*(1.-abs(up)),.25,1.);
  float sw=vA1.x,wa=vA1.y,fa=vA1.z,da=vA2.x,bl=vA2.y,br=vA2.z;
  vec3 body=wa*vec3(.030,.082,.122)+fa*vec3(.016,.072,.048)+da*vec3(.003,.0035,.0045)+br*vec3(.056,.036,.112)+sw*vec3(.05);
  vec3 lc=wa*vec3(.40,.72,.92)+fa*vec3(.30,.80,.52)+da*vec3(.75,.88,1.)+br*vec3(.66,.56,1.05)+sw*vec3(.6);
  vec3 gc3=wa*vec3(.62,.86,1.)+fa*vec3(.78,1.,.80)+da*vec3(.5)+br*vec3(.88,.84,1.15)+sw*vec3(.5);
  vec3 fg=wa*vec3(.125,.275,.365)+fa*vec3(.095,.265,.208)+da*vec3(.004,.005,.007)+br*vec3(.190,.150,.325)+sw*vec3(.17,.20,.23)+bl*vec3(1.55,1.50,1.38);
  
#ifdef FAR
  float pl=0.;
#else
  float pl=pulse(vW);
#endif
  float see=mix(1.,.10*exp(-dh*.012)+exp(-dh*dh/95.)+pl*1.7,da);
  body*=(.55+.9*max(up,0.)+.8*(id-.5))*dn;body+=lc*exp(-max(sub,0.)*16.)*.05*step(sub,8.);
  vec3 c=body+(gc3*gr*.85*dn+lc*(ln*.78+l2*.30))*see*(1.-bl)*(1.-.75*sw);
  // paper and ink
  if(bl>.004){float hc=vW.y*.9+(vW.x+vW.z)*.7,sh=(1.-max(up,0.))*(.35+.5*abs(N.x));float hl=smoothstep(.30,.42,abs(fract(hc*3.2/exp2(max(lod-1.,0.)))-.5))*step(vn(gp*.8+sd*9.),sh+.12);float ink=clamp(ln*.95+l2*.4+hl*.42*step(.1,sh)+step(1.-.03*(1.+sh),h)*gd*.6,0.,1.);
    vec3 pa=vec3(1.62,1.55,1.40)*(1.-.10*fbm(gp*.6))*(.80+.20*max(up,0.));c=mix(c,mix(pa,vec3(.045,.055,.075),ink),bl);}
  // stone: the only region where the light is real
  if(sw>.01){vec2 u=gp*.30+vec2(fract(id*17.3),fract(id*41.7));vec4 t=texture2D(uCt,u),t2=texture2D(uCt,u*3.7+.3);vec3 T=abs(N.y)>.6?vec3(1,0,0):abs(N.x)>.6?vec3(0,0,1):vec3(1,0,0),B=abs(N.y)>.6?vec3(0,0,1):vec3(0,1,0);vec2 g=(t.xy-.5)*2.4+(t2.xy-.5)*1.3;float bv=exp(-max(e,0.)*30.);vec3 M=normalize(N-T*g.x-B*g.y);
    vec3 al=vec3(.50,.50,.515)*(.35+1.2*(t.z*.65+t2.z*.35))*(.80+.4*fract(id*7.1));float s=max(dot(M,vec3(-.42,.80,-.43)),0.);vec3 k=al*(vec3(.60,.55,.47)*s*(.72+.5*patchy)+mix(vec3(.13,.14,.16),vec3(.21,.235,.28),max(M.y,0.)*.6+.4*max(-N.y*0.+N.y,0.)+.2)*(.45+.55*dn));k*=1.-.6*exp(-max(min(e,sub),0.)*26.);k+=al*bv*.7*max(up+.2,0.);
    if(up>.95&&vKd<1.){float w=fbm(vW.xz*.16+7.),pu=smoothstep(.56,.60,w);if(pu>0.){vec3 R=reflect(-E/dist,normalize(vec3((t.xy-.5)*.10+.012*sin(uT*1.6+vW.xz*4.),1.).xzy));float az=atan(R.z,R.x)*13.,b0=H(vec2(floor(az),3.)),bh=.25+.6*b0,ed=smoothstep(.10,.0,min(fract(az),1.-fract(az)));float b2=step(R.y,bh);k=mix(k,(mix(vec3(.05,.16,.13),vec3(.02,.05,.045),b2)+vec3(.16,.50,.36)*ed*b2+vec3(.4,.8,.6)*smoothstep(.03,0.,abs(R.y-bh)))*1.1,pu*.86);}}
    c=mix(c,inv(film(k*.92))+lc*(ln*.22+l2*.06)*see+gc3*gr*.10,sw);}
  // where he stands
  {vec3 f=uFeet-vW;float d=dot(f*vec3(1.,.5,1.),f);c*=1.-.72*exp(-d*7.)*max(up,0.);vec3 b=uHero-vW;c+=vec3(.55,.03,.02)*exp(-dot(b,b)*.45)*.18*(1.-bl)*(1.-sw)*(gr*2.+.25);}
  c=mix(c,lc*1.35+vec3(.2),clamp(vG,0.,1.)*(1.-uFlat)*(ln*.9+l2*.6+step(.82,H(floor(vW.yy*7.)+floor(uT*20.)))*.5)*(1.-bl));if(vKd>=2.9&&vKd<3.9)c=c*.6+lc*(ln*.7)+vec3(.05,.055,.06);
  if(uFlat>.01){float dz=abs(dot(vW-uHero,uView)),fk=smoothstep(17.,46.,dz);vec3 bc=mix(uFogC,fg,.42);float tp=smoothstep(.30,.0,tpe)*(1.-abs(up));if(way)fk=0.;vec3 fb=mix(c*.8+lc*tp*.45*(1.-bl),bc*1.15,fk*.94);if(way)fb=mix(bc*.35+lc*(.25+.75*tp),vec3(.12,.14,.18),bl);c=mix(c,fb,uFlat);}
  float fd=dist*(1.-uFlat)+uFlat*8.,f=1.-exp(-max(fd-9.,0.)*(vKd>2.9&&vKd<3.9?.0021:.0145));vec3 fc=mix(uFogC,fg,.42)*(1.12+.75*pow(1.-abs(E.y/dist),3.));f*=mix(1.,.55,da*(1.-uFogC.r));c=mix(c,fc,f)+lc*(ln*1.15+l2*.25)*f*exp(-fd*.0046)*(1.-bl)*(1.-uFlat)*mix(1.,.12,da)*mix(1.,.4,sw);
  if(!(dot(c,c)<1e8))c=vec3(0.);gl_FragColor=vec4(min(c,vec3(12.)),1.);}`;
const WU={uFogC:{value:V(.13,.15,.17)},uRc:{value:RC},uCk:{value:[...Array(4)].map(()=>new THREE.Vector4(0,0,0,-99))},uFr:{value:1},uFallR:{value:1e4},uFallD:{value:new THREE.Vector2(0,1)},uSeg:{value:[0,0,0,0,0]},uBirth:{value:0},uNight:{value:0},uLift:{value:0},uFp:{value:0},uPull:{value:0},uTip:{value:V()},uCt:SU.uCt,uFeet:SU.uFeet,uGl:{value:0},...U};
const lG=(()=>{const b=new THREE.BufferGeometry();for(const k of['position','normal'])b.setAttribute(k,boxG.attributes[k]);b.setIndex(boxG.index);b.setAttribute('aF',new THREE.Float32BufferAttribute(new Float32Array(72),3));
  const p=[],n=[],f=[],v=(a,b,c,x,y,z,u,w,t)=>{p.push(a,b,c);n.push(x,y,z);f.push(u,w,t)};for(let i=0;i<6;i++){const a=i*Math.PI/3,q=a+Math.PI/3,m=a+Math.PI/6,A=[Math.cos(a)*.5,Math.sin(a)*.5],B=[Math.cos(q)*.5,Math.sin(q)*.5],N=[Math.cos(m),Math.sin(m)];
    for(const[P,y,u,w]of[[A,-.5,0,0],[B,.5,1,1],[B,-.5,1,0],[A,-.5,0,0],[A,.5,0,1],[B,.5,1,1]])v(P[0],y,P[1],N[0],0,N[1],u,w,0);v(0,.5,0,0,1,0,0,0,1);v(B[0],.5,B[1],0,1,0,0,0,1);v(A[0],.5,A[1],0,1,0,0,0,1);v(0,-.5,0,0,-1,0,0,0,1);v(A[0],-.5,A[1],0,-1,0,0,0,1);v(B[0],-.5,B[1],0,-1,0,0,0,1)}
  const h=new THREE.BufferGeometry();h.setAttribute('position',new THREE.Float32BufferAttribute(p,3));h.setAttribute('normal',new THREE.Float32BufferAttribute(n,3));h.setAttribute('aF',new THREE.Float32BufferAttribute(f,3));return{b,h}})();
// three versions of one surface: right around him it can be seen through, further off it is only solid, and far away it is simple
const lMk=d=>new THREE.ShaderMaterial({uniforms:WU,defines:d,vertexShader:landV,fragmentShader:landF}),LMS=[[lMk({SEE:1}),lMk({}),lMk({FAR:1})],[lMk({SEE:1,HEX:1}),lMk({HEX:1}),lMk({FAR:1,HEX:1})]];
// one thing to draw: x y z, w h d, hexagonal?, kind (0 ground 1 cliff 2 loose 3 house), part
const LB=[];let TINY=0;const blk=(x,y,z,w,h,d,hex=0,k=0,part=0)=>{LB.push([x,y,z,w,h,d,hex,k,part,TINY])};
const lsolid=(x,y,z,w,h,d,o={})=>{const s={...o,c:[x,y,z],h:[w/2,h/2,d/2],r:x*DIR5X+z*DIR5Z};if(o.big||w>14||d>14)LAND.big.push(s);else{const C=LAND.cs,a=Math.floor((x-w/2)/C),b=Math.floor((x+w/2)/C),c=Math.floor((z-d/2)/C),e=Math.floor((z+d/2)/C);for(let i=a;i<=b;i++)for(let j=c;j<=e;j++){const k=i*4096+j;let L0=LAND.cells.get(k);if(!L0)LAND.cells.set(k,L0=[]);L0.push(s)}}return s};
// something built by hand in the land
const built=(x,y,z,w,h,d,o={})=>{const C=o.one?[[x-w/2,y-h/2,z-d/2,x+w/2,y+h/2,z+d/2]]:split3([x-w/2,y-h/2,z-d/2,x+w/2,y+h/2,z+d/2],o.min||2.2,[]);for(const c of C)blk((c[0]+c[3])/2,(c[1]+c[4])/2,(c[2]+c[5])/2,c[3]-c[0],c[4]-c[1],c[5]-c[2],0,o.k||0,o.way?5:0);return lsolid(x,y,z,w,h,d,o)};
function makeLand(){seed=4242;const C=LAND.cs,N0=Math.ceil(280/C),W=[];const HX=1.2,sx=HX*1.5,sz=HX*1.7320508;
  const cliff=(x,z,m)=>{const r=Math.hypot(x,z);if(r<112)return 0;const out=ss(150,215,r),n=vN2(x*.021+31,z*.021+17);const k=n+out*.42-.60;return k>0?(9+78*k)*ss(4,-7,m):0};
  const split2=(x0,z0,x1,z1,mn,o)=>{const w=x1-x0,d=z1-z0,a=w*RR(.85,1.18)>d;const s=a?w:d;if(s<mn*1.75||s<mn*2.6&&R()<.25){o.push([x0,z0,x1,z1]);return o}const c=(a?x0:z0)+s*RR(.34,.66);if(a){split2(x0,z0,c,z1,mn,o);split2(c,z0,x1,z1,mn,o)}else{split2(x0,z0,x1,c,mn,o);split2(x0,c,x1,z1,mn,o)}return o};
  const put1=(x,z,w,d,hex,ww,dd)=>{if(hitFlat(x,z)&&hitFlat(x,z).no)return;rw(x,z,W);let m=inland(x,z);const fl=hitFlat(x,z);if(fl)m=Math.max(m,3);const g=ground(x,z,W);const rg=Math.hypot(x,z),lane=Math.abs(rg-RR0)<9||rg>112&&rg<RR0&&RC.some((c,i)=>i&&Math.abs(x*c.z-z*c.x)/RR0<7&&x*c.x+z*c.z>0);let hole=0;if(W[3]>.5&&m>3&&!fl&&!lane&&vN2(x*.09+3,z*.09)>.70)m=-1,hole=1;const ch=hole||lane?0:cliff(x,z,m);
    if(m<=0&&(ch<=0||m<-19))return;const r=Math.hypot(x,z),rough=ss(20,44,r)*(fl?.0:1);let top=g-.06+Math.pow(R(),2.2)*.72*rough,k=0;
    if(ch>0&&m<2.5){top=g+ch*(.45+.75*R())*(1+.25*W[2]);k=1}else if(rough&&!lane&&m>11&&R()<.12)top+=RR(.55,1.9);
    const dp=k?top-g+RR(8,30):RR(2.5,5)+Math.max(0,8-m)*R()*1.6+R()*R()*5;blk(x,top-dp/2,z,w,dp,d,hex,k);TINY=1;if(k&&!hex&&m>-9)for(let q=0,n=LOW?2:6;q<n;q++){const a=R()<.5,s=R()<.5?1:-1,yy=top-R()*Math.min(dp,26),z0=RR(.35,1.1);blk(x+(a?s*(w/2+z0*.15):RR(-.5,.5)*w),yy,z+(a?RR(-.5,.5)*d:s*(d/2+z0*.15)),z0*RR(.7,1.6),z0*RR(.6,2.2),z0*RR(.7,1.6),0,1)}
    if(!k&&rough>.4&&W[4]<.6&&R()<(LOW?.22:.62))for(let q=0,n=1+R()*5|0;q<n;q++){const s=RR(.18,.5);blk(x+RR(-.5,.5)*w,top+s*.12,z+RR(-.5,.5)*d,s*RR(.8,1.5),s*RR(.4,.8),s*RR(.7,1.2),hex&&R()<.5?1:0,0)}TINY=0;lsolid(x,top-dp/2,z,ww,dp,dd)};
  const hitFlat=(x,z)=>{for(const f of FLATS)if(Math.hypot(x-f.x,z-f.z)<f.r)return f;return null};
  for(let i=-N0;i<N0;i++)for(let j=-N0;j<N0;j++){const cx=(i+.5)*C,cz=(j+.5)*C,r=Math.hypot(cx,cz);if(r>278)continue;const m=inland(cx,cz);if(m<-32)continue;rw(cx,cz,W);if(W[2]>.5)continue;
    for(const[a,b,c,d]of split2(i*C,j*C,(i+1)*C,(j+1)*C,m<-3?4.4:LOW?1.8:1.3,[]))put1((a+c)/2,(b+d)/2,c-a-.02,d-b-.02,0,c-a,d-b)}
  // the region of columns stands on one honeycomb
  {const c=RC[2];for(let i=-60;i<=60;i++)for(let j=-60;j<=60;j++){const x=Math.round(c.x/sx)*sx+i*sx,z=c.z+(j+(((Math.round(c.x/sx)+i)%2+2)%2?.5:0))*sz;rw((Math.floor(x/C)+.5)*C,(Math.floor(z/C)+.5)*C,W);if(W[2]<=.5)continue;const m=inland(x,z);if(m<-24)continue;put1(x,z,HX*2-.03,HX*2-.03,1,sx,sz)}}
  // masses hanging from above, over the outer edge
  for(let i=0;i<(LOW?150:300);i++){const a=R()*6.283,r=RR(196,268),x=Math.sin(a)*r,z=-Math.cos(a)*r;rw(x,z,W);if(W[3]>.4||W[4]>.5)continue;const hx=W[2]>.5,w=RR(5,13),h=RR(26,78),y=RR(58,86)+h/2;for(let q=0;q<3;q++){const s=RR(.4,1);blk(x+RR(-w,w)*.6,y+RR(-8,16),z+RR(-w,w)*.6,w*s,h*RR(.5,1),hx?w*s:w*s*RR(.7,1.3),hx?1:0,1)}}
  // what broke off and never came down
  for(let i=0,n=LOW?1700:5200;i<n;i++){const a=R()*6.283,far=R()<.72,r=far?RR(120,262):RR(30,120),x=Math.sin(a)*r,z=-Math.cos(a)*r;rw(x,z,W);if(W[3]>.6)continue;const m=inland(x,z);const s=.16+2.1*Math.pow(R(),5)+(m<0?R()*.9:0),y=ground(x,z,W)+(m>0?RR(1,46)*Math.pow(R(),1.3)+2.4:RR(-16,40));blk(x,y,z,s*RR(.7,1.3),s*RR(.5,1.3),s*RR(.6,1.2),W[2]>.4&&R()<.6?1:0,2)}
  // every floor is made of smaller things, not all of them lying flat
  TINY=2;{const q=LB.filter(b=>!b[7]&&!b[9]&&b[3]<9&&b[5]<9&&b[1]+b[4]/2<20);for(const b of q){if(hitFlat(b[0],b[2])||Math.hypot(b[0],b[2])<22)continue;const hx=b[6],n=(LOW?1.3:3.4)*b[3]*b[5]/3,T=b[1]+b[4]/2;for(let i=0;i<n;i++){if(R()<.3)continue;const s=RR(.24,.60),lim=hx?.30:.42;blk(b[0]+RR(-lim,lim)*b[3],T+RR(-.02,.05),b[2]+RR(-lim,lim)*b[5],s*RR(.8,1.6),RR(.05,.15),s*RR(.8,1.5),hx,0)}
    // crumbs along the edges, and a few that hang just off the ground
    for(let i=0,m=n*(LOW?.8:1.5);i<m;i++){const e=R()<.5,s=R()<.5?-1:1,z=.05+.16*R()*R(),q=hx?.40:.49;blk(b[0]+(e?s*q:RR(-q,q))*b[3],T+z*.4,b[2]+(e?RR(-q,q):s*q)*b[5],z*RR(.8,1.7),z*RR(.7,1.3),z*RR(.8,1.6),hx&&R()<.5?1:0,0)}
    if(R()<(LOW?.3:.7)){const x=b[0]+RR(-.5,.5)*b[3],z=b[2]+RR(-.5,.5)*b[5];for(let i=0,m=2+R()*5|0;i<m;i++){const s=.05+.2*R()*R();blk(x+RR(-.6,.6),T+.5+R()*2.6,z+RR(-.6,.6),s*RR(.7,1.5),s*RR(.7,1.4),s,hx&&R()<.5?1:0,2)}}}}
  // and the dust of it: small pieces, in drifts
  TINY=1;for(let c=0,n=LOW?190:760;c<n;c++){const a=R()*6.283,r=R()<.3?RR(34,125):RR(112,236),x=Math.sin(a)*r,z=-Math.cos(a)*r;rw(x,z,W);if(W[3]>.6||W[0]>.7)continue;const y=ground(x,z,W)+RR(3,34)*Math.pow(R(),.7),dx=RR(-1,1),dz=RR(-1,1),up=RR(-.2,1.1),l=RR(8,26);for(let j=0,k=LOW?18:40;j<k;j++){const t=R()-.5,q=1.2+4.5*Math.abs(t),s=.14+1.25*Math.pow(R(),2.6);blk(x+dx*l*t+RR(-q,q),y+up*l*t+RR(-q,q),z+dz*l*t+RR(-q,q),s*RR(.7,1.5),s*RR(.5,1.4),s*RR(.6,1.3),W[2]>.4&&R()<.6?1:0,2)}}TINY=0;
  // the river of pieces that climbs from each region to the house
  for(let i=1;i<=NR;i++)for(let j=0;j<(LOW?70:150);j++){const t=R(),c=RC[i],r=mix(150,8,t),x=c.x/RR0*r+RR(-1,1)*(3+9*(1-t)),z=c.z/RR0*r+RR(-1,1)*(3+9*(1-t)),s=.25+1.3*Math.pow(R(),3);blk(x,mix(14,50,t*t)+RR(-4,4)+Math.sin(t*3.14)*8,z,s*RR(.7,1.4),s,s*RR(.6,1.2),0,2)}
  FEAT();house();for(const f of BUILD)f();
  // sorted into tiles, so what you cannot see is not drawn
  const T=new Map();for(const b of LB){const k=b[7]===3?'h':b[9]===2?'c'+Math.floor(b[0]/18)+','+Math.floor(b[2]/18):Math.floor(b[0]/56)+','+Math.floor(b[2]/56);const q=k+'|'+b[6];if(!T.has(q))T.set(q,[]);T.get(q).push(b)}
  for(const[k,L0]of T){const hx=k.endsWith('1'),src=hx?lG.h:lG.b,g=new THREE.InstancedBufferGeometry();for(const a of['position','normal','aF'])g.setAttribute(a,src.attributes[a]);if(src.index)g.setIndex(src.index);const n=L0.length,p=new Float32Array(n*3),s=new Float32Array(n*3),r=new Float32Array(n*4),kk=new Float32Array(n*2),bx=new THREE.Box3();L0.sort((a,b)=>a[9]-b[9]);const nB=L0.filter(b=>!b[9]).length;L0.forEach((b,i)=>{p.set(b.slice(0,3),i*3);s.set(b.slice(3,6),i*3);r.set([R(),R(),R(),R()],i*4);kk.set([b[7],b[8]],i*2);bx.expandByPoint(t1.set(b[0]-b[3],b[1]-b[4]*.6,b[2]-b[5]));bx.expandByPoint(t1.set(b[0]+b[3],b[1]+b[4]*.6,b[2]+b[5]))});
    g.setAttribute('iPos',new THREE.InstancedBufferAttribute(p,3));g.setAttribute('iSize',new THREE.InstancedBufferAttribute(s,3));g.setAttribute('iR',new THREE.InstancedBufferAttribute(r,4));g.setAttribute('iK',new THREE.InstancedBufferAttribute(kk,2));g.instanceCount=n;const S=bx.getBoundingSphere(new THREE.Sphere());S.radius+=k[0]==='h'?70:16;g.boundingSphere=S;
    const m=new THREE.Mesh(g,LMS[hx?1:0][0]);m.hx=hx?1:0;m.position.set(0,0,0);m.sc=S.center.clone();m.nB=nB;m.nA=L0.filter(b=>b[9]<2).length;m.nC=n;m.chip=k[0]==='c';m.onBeforeRender=()=>{};m.visible=false;scene.add(m);LAND.mesh.push(m)}
  LAND.n=LB.length;LAND.ready=true}
// a house, the way a child draws one, forty metres high
function house(){const Y=34,X=17,Z=13,H=20;const face=(f,part,skip)=>{for(let a=-1;a<1;a+=.25)for(let y=0;y<H;y+=4.2){if(skip&&skip(a,y))continue;f(a,y,part)}};
  const B=(x,y,z,w,h,d,p)=>blk(x,Y+y,z,w*RR(.86,1),h*RR(.86,1),d*RR(.7,1.2),0,3,p);
  const win=(a,y)=>(Math.abs(Math.abs(a+.125)-.5)<.2&&y>6&&y<13);
  face((a,y,p)=>B((a+.125)*X,y+2.1,-Z,X*.25,4.2,2.4,p),0,(a,y)=>win(a,y)||Math.abs(a+.125)<.2&&y<9);face((a,y,p)=>B((a+.125)*X,y+2.1,Z,X*.25,4.2,2.4,p),1,win);
  face((a,y,p)=>B(-X,y+2.1,(a+.125)*Z,2.4,4.2,Z*.25,p),2,win);face((a,y,p)=>B(X,y+2.1,(a+.125)*Z,2.4,4.2,Z*.25,p),3,win);
  for(let i=0;i<6;i++){const t=(i+.5)/6,x=(X+2.5)*(1-t),y=H+t*15;for(let j=-4;j<4;j++)for(const s of[-1,1])B(s*x,y,(j+.5)*3.9,(X+2.5)/6*1.25,3.2,3.9,4);for(const s of[-1,1])for(let q=-x+2;q<x;q+=4)B(q,y,s*Z,4,2.6,2.2,s<0?0:1)}
  B(9,H+14,4,3,9,3,4)}
const BUILD=[];
// what each place is known by, from far away
function FEAT(){const N=LOW?.55:1;{const c=RC[1];for(let i=0;i<900*N;i++){const t=Math.pow(R(),1.35),y=t*118,w=(1-t)*(1-t)*30+6.5,a=R()*6.283,q=Math.sqrt(R())*w,s=RR(.7,1.6)+(1-t)*RR(0,2.4);blk(c.x+16*Math.sin(t*2.2)+Math.cos(a)*q,RH[1]-3+y+RR(-1,1),c.z-52+t*30+Math.sin(a)*q*.7,s*RR(.8,1.5),s*RR(.6,1.1),s*RR(.8,1.3),0,t>.3&&R()<.35?2:1)}
   for(let i=0;i<54*N;i++){const sd=i%2?1:-1,x=c.x+sd*RR(30,66),z=c.z+RR(-58,30),w=RR(6,13),h=RR(24,60),y=RR(26,46);for(let q=0;q<4;q++)blk(x+RR(-.6,.6)*w,y+h/2+RR(-6,18),z+RR(-.6,.6)*w,w*RR(.35,.9),h*RR(.5,1),w*RR(.4,1),0,1)}}
  {const c=RC[2];for(let i=0;i<620*N;i++){const x=c.x+RR(-66,66),z=c.z+RR(-66,66),r=Math.hypot(x-c.x,z-c.z);if(r>68||r<13)continue;const y=30+r*.22+fB(x*.05,z*.05)*26,h=RR(16,46);blk(Math.round(x/2.175)*2.175,y+h/2,Math.round(z/2.511)*2.511,RR(2.8,5.0),h,RR(2.8,5.0),1,1)}}
  {const c=RC[5];for(let i=0;i<260*N;i++){const a=R()*6.283,r=RR(14,60),x=P5X+Math.cos(a)*r,z=P5Z+Math.sin(a)*r;if((x-P5X)*DIR5X+(z-P5Z)*DIR5Z<-6)continue;const s=RR(1.2,7);blk(x,RR(8,70)*(.4+r/60),z,s*RR(.6,1.6),s*RR(.6,2),s*RR(.6,1.3),0,R()<.5?1:2)}}
  // over the paths and the middle, a few heavy pieces that never fell
  for(let i=0;i<44*N;i++){const a=R()*6.283,r=RR(52,120),w=RR(3,9),h=RR(12,34),x=Math.sin(a)*r,z=-Math.cos(a)*r;const y=RR(24,60);for(let q=0;q<3;q++)blk(x+RR(-.7,.7)*w,y+h/2+RR(-5,9),z+RR(-.7,.7)*w,w*RR(.3,.9),h*RR(.4,1),w*RR(.3,1),0,1)}}
const P5X=RC[5].x/RR0*212,P5Z=RC[5].z/RR0*212;
// the crack in the sky over the last place
const rift=new THREE.Mesh(new THREE.PlaneGeometry(1,1,1,1),new THREE.ShaderMaterial({uniforms:WU,...ADD,side:THREE.DoubleSide,vertexShader:`varying vec2 v;void main(){v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:NOISE+`uniform float uT,uFlat;varying vec2 v;void main(){float y=v.y*130.,x=(v.x-.5)*70.,c=(vn(vec2(y*.09,3.))-.5)*16.+(vn(vec2(y*.42,9.))-.5)*5.+(vn(vec2(floor(y*.9),2.))-.5)*1.6,e=smoothstep(0.,.10,v.y)*smoothstep(1.,.8,v.y),w=(.5+2.2*vn(vec2(floor(y*.55),7.)))*e,d=abs(x-c);float k=smoothstep(w+.25,w-.15,d)*2.4+exp(-d*.42)*.55*e+exp(-d*.12)*.16*e;k*=.93+.07*sin(uT*7.+y*.3);gl_FragColor=vec4(vec3(.86,.80,1.)*k*(1.-uFlat),1.);}`}));
rift.scale.set(70,130,1);rift.position.set(P5X*1.17,52,P5Z*1.17);rift.rotation.y=Math.atan2(-P5X,-P5Z);rift.renderOrder=3;rift.visible=false;scene.add(rift);
// only what is near you can be touched
let solK='';
function solids(force){const C=LAND.cs,i=Math.floor(G.p.x/C),j=Math.floor(G.p.z/C),k=i+','+j+(G.fold?'f'+upA(G.fold):'')+(G.boss||G.up.y<.9?'b':'')+(WU.uFallR.value<900?Math.floor(G.t*6):'');if(k===solK&&!force)return;solK=k;const S=new Set(),w=G.fold?upA(G.fold):-1,n1=G.boss||G.up.y<.9?2:1,a=w===0?3:n1,b=w===2?3:n1,F=WU.uFallR.value;for(let x=-a;x<=a;x++)for(let z=-b;z<=b;z++){const L0=LAND.cells.get((i+x)*4096+j+z);if(L0)for(const s of L0)if(s.r<F-.5)S.add(s)}
  for(const s of LAND.big)if(!s.off&&Math.abs(s.c[0]-G.p.x)<s.h[0]+60&&Math.abs(s.c[2]-G.p.z)<s.h[2]+60)S.add(s);SOL=[...HOME,...LF.dyn,...S]}
let HOME=[];
/* the sky takes its colour from the regions around you */
const skyM=new THREE.Mesh(new THREE.SphereGeometry(1,24,16),new THREE.ShaderMaterial({uniforms:WU,side:THREE.BackSide,depthWrite:false,vertexShader:`varying vec3 d;void main(){d=position;vec4 p=projectionMatrix*mat4(mat3(viewMatrix))*vec4(position,1.);gl_Position=p.xyww;}`,fragmentShader:NOISE+UN+`uniform vec3 uFogC,uRc[6];uniform float uFlatS;varying vec3 d;
 float H(vec2 p){vec3 a=fract(vec3(p.xyx)*.1031);a+=dot(a,a.yzx+33.33);return fract((a.x+a.y)*a.z);}
 void main(){vec3 n=normalize(d);vec3 c=uFogC;vec3 t=vec3(0.);float s=1e-4;vec3 K[6];K[0]=vec3(.17,.20,.23);K[1]=vec3(.105,.250,.345);K[2]=vec3(.062,.230,.172);K[3]=vec3(.004,.005,.007);K[4]=vec3(1.55,1.50,1.38);K[5]=vec3(.165,.120,.300);
  for(int i=1;i<6;i++){vec2 q=uRc[i].xz-uHero.xz;float l=length(q);float w=exp((dot(normalize(q),normalize(n.xz+1e-4))-1.)*7.)*smoothstep(20.,90.,l)*60./(l+40.);t+=K[i]*w;s+=w;}
  c=mix(c,t/s,.34*exp(-abs(n.y)*2.4)*(1.-uFlat));c*=1.+.55*exp(-abs(n.y-.05)*5.)-.22*smoothstep(.1,.9,n.y)*(1.-smoothstep(.5,1.,uFogC.r));
  vec2 g=vec2(atan(n.x,n.z)*160.,n.y*170.);float h=H(floor(g));c+=step(.985,h)*smoothstep(.5,.1,length(fract(g)-.5))*(.25*fract(h*91.)+.05)*(uFogC*3.+.1)*(1.-smoothstep(.5,1.,uFogC.r));
  c*=.86+.28*fbm(vec2(atan(n.x,n.z)*3.,n.y*5.)+uT*.004);gl_FragColor=vec4(c,1.);}`}));skyM.frustumCulled=false;skyM.renderOrder=-1;skyM.visible=false;scene.add(skyM);
/* the picture */
const mW=pass(NOISE+`uniform sampler2D t,b;uniform float uT,uFade,uHurtC,uDashB,uGl,uPap,asp;uniform vec2 L;
 void main(){vec2 u=v;float tk=floor(uT*14.);if(uGl>.01){float r=floor(u.y*mix(9.,34.,h1(vec2(tk,2.)))),k=step(1.-uGl*.55,h1(vec2(r,tk)));u.x+=k*(h1(vec2(r,tk+5.))-.5)*.16*uGl;}
  vec2 q=(u-.5)*(.0009+.012*uHurtC)+vec2(.007*uGl,0.);vec3 c=vec3(texture2D(t,u+q).r,texture2D(t,u).g,texture2D(t,u-q).b);
  if(uDashB>.01){float r=dot(v-.5,v-.5);vec2 k=(u-L)*.09*uDashB*smoothstep(.03,.22,r);float w=1.;for(int i=1;i<7;i++){c+=texture2D(t,u-k*(float(i)+h1(gl_FragCoord.xy)-.5)/7.).rgb;w+=1.;}c/=w;}
  c+=texture2D(b,u).rgb*mix(.30,.02,uPap);c=1.-exp(-c*1.5);float r=dot(v-.5,v-.5);c*=1.-(1.05-.75*uPap)*r;c+=(h1(gl_FragCoord.xy+fract(uT)*61.)-.5)*.035;gl_FragColor=vec4(c*uFade,1.);}`,{t:mC.uniforms.t,b:mC.uniforms.b,L:mC.uniforms.L,uT:U.uT,uFade:mC.uniforms.uFade,uHurtC:HR.u.uHurt,uDashB:mF.uniforms.uDashB,uGl:WU.uGl,uPap:{value:0},asp:mC.uniforms.asp});
