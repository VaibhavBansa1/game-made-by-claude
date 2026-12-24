/* ---------- stone and light ----------
   Everything that never moves was lit once, in advance (bake/bake.c). This file puts it back together:
   blocks, one sheet of soft bounced light, one sheet of sunlight. Live on top: the figure, its shadow, the air. */
const SL=V(-.26,.93,-.25).normalize(),VOID=new THREE.Color(.020,.031,.044);
const SU={uLm:{value:null},uSm:{value:null},uCt:{value:null},uHS:{value:null},uHM:{value:new THREE.Matrix4()},uHv:{value:1},uSL:{value:SL},uVoid:{value:VOID},uLines:{value:.35},uFeet:{value:V()}};
const SG={on:false,ready:false,ch:[],env:[],sh:null,pr:null,shafts:[]};
// one tile of concrete, drawn once: height, stains, and the slope of its bumps
const conc=(()=>{const S=LOW?512:1024,h=new THREE.WebGLRenderTarget(S,S,{type:HF,depthBuffer:false}),t=new THREE.WebGLRenderTarget(S,S,{depthBuffer:false,generateMipmaps:true,minFilter:THREE.LinearMipmapLinearFilter,wrapS:THREE.RepeatWrapping,wrapT:THREE.RepeatWrapping,anisotropy:LOW?2:8});
  h.texture.wrapS=h.texture.wrapT=THREE.RepeatWrapping;h.texture.minFilter=h.texture.magFilter=THREE.NearestFilter;
  const N=`float H(vec2 p){vec3 a=fract(vec3(p.xyx)*.1031);a+=dot(a,a.yzx+33.33);return fract((a.x+a.y)*a.z);}
   float n(vec2 p,float k){vec2 i=floor(p),f=fract(p);f=f*f*f*(f*(f*6.-15.)+10.);
    #define W(q) mod(q,vec2(k))
    return mix(mix(H(W(i)+k),H(W(i+vec2(1,0))+k),f.x),mix(H(W(i+vec2(0,1))+k),H(W(i+vec2(1,1))+k),f.x),f.y);}
   float fb(vec2 u,float k,int o){float s=0.,a=.5;for(int i=0;i<o;i++){s+=a*n(u*k+float(i)*3.7,k);k*=2.;a*=.5;}return s;}`;
  // the first pass is height (r), tone (g), stain (b), crack (a)
  const A=pass(N+`void main(){vec2 u=v;vec2 w=vec2(fb(u+.3,4.,5),fb(u+.7,4.,5))-.47;float big=fb(u,4.,6),fine=fb(u+.13,24.,5),mid=fb(u+.41,11.,6);
    float r=abs(fb(u+w*.16,3.,5)-.47),r2=abs(fb(u.yx+.21+w*.12,6.,4)-.47),ck=max(smoothstep(.0075,.0015,r)*smoothstep(.36,.46,fb(u+.5,3.,3)),.7*smoothstep(.007,.001,r2)*smoothstep(.50,.60,fb(u+.77,4.,3)));
    float p=pow(clamp(n(u*52.,52.)*1.7-1.05,0.,1.),1.3)+.6*pow(clamp(n(u*117.+5.,117.)*1.6-1.,0.,1.),1.2);
    float h=.50*fine+.42*mid-.55*ck-.55*p+.07*n(u*260.,260.);gl_FragColor=vec4(h,clamp(.5+.75*(fine-.47)+.55*(mid-.47)+.22*(big-.47)-.45*p,0.,1.),clamp(fb(u+.9,7.,6)*3.-1.45,0.,1.),ck);}`,{});
  const B=pass(`uniform sampler2D t;void main(){vec2 e=vec2(1./${S}.,0.);vec4 c=texture2D(t,v);float x=texture2D(t,v+e.xy).r-texture2D(t,v-e.xy).r,y=texture2D(t,v+e.yx).r-texture2D(t,v-e.yx).r;gl_FragColor=vec4(clamp(vec2(x,y)*${(S/1024*2.4).toFixed(2)}+.5,0.,1.),c.g*(1.-.75*c.a),c.b);}`,{t:{value:h.texture}});
  return()=>{blit(A,h);blit(B,t);h.dispose();ren.setRenderTarget(null);return t.texture}})();
const SHV=`uniform sampler2D uHS;uniform mat4 uHM;uniform float uHv;`;
const mS_=(env,box)=>new THREE.ShaderMaterial({uniforms:{...SU,uT:U.uT,uHero:U.uHero,uUp:U.uUp,uEnv:{value:env},uB0:{value:box[0]},uB1:{value:box[1]},uBc:{value:box[2]}},defines:{TAPS:LOW?5:12,HI:LOW?0:1},
vertexShader:`attribute vec3 aN,aT;attribute vec2 aUV,aL,aS,aI;varying vec3 vW,vN,vT;varying vec2 vU,vL,vS;varying vec2 vI;void main(){vW=position;vN=aN;vT=aT;vU=aUV;vL=aL;vS=aS;vI=aI;gl_Position=projectionMatrix*viewMatrix*vec4(position,1.);}`,
fragmentShader:SHV+`uniform sampler2D uLm,uSm,uCt;uniform samplerCube uEnv;uniform vec3 uSL,uVoid,uHero,uUp,uB0,uB1,uBc,uFeet;uniform float uT,uLines;varying vec3 vW,vN,vT;varying vec2 vU,vL,vS;varying vec2 vI;
float H(vec2 p){vec3 a=fract(vec3(p.xyx)*.1031);a+=dot(a,a.yzx+33.33);return fract((a.x+a.y)*a.z);}
float D(vec3 N,vec3 h,float r){float a=max(r*r,.012),n=max(dot(N,h),0.),d=n*n*(a*a-1.)+1.;return min(a*a/(3.14*d*d)*.25,9.);}
float bay(vec2 p){p=mod(floor(p),4.);float x=mod(p.x+2.*p.y,4.);return (mod(p.x*3.+p.y*5.+floor(x)*2.,16.)+.5)/16.;}
void main(){{float n=distance(vW,cameraPosition),h=distance(uHero,cameraPosition);vec3 a=vW-cameraPosition,b=uHero+uUp*.2-cameraPosition;float t=clamp(dot(a,b)/dot(b,b),0.,1.),r=length(a-b*t);float k=max(smoothstep(1.9,.9,n),(1.-smoothstep(.75,1.25,r))*(1.-smoothstep(.72,.90,t))*step(.05,t));if(k>bay(gl_FragCoord.xy))discard;}
 vec3 Ng=normalize(vN),T=normalize(vT),B=cross(Ng,T),E=cameraPosition-vW;float dist=length(E);vec3 V=E/dist;float m=floor(vI.y+.5),sd=vI.x;
 bool stone=m<1.5;
 // no two blocks show the same piece of the tile
 float q=floor(sd*4.);vec2 o=vec2(fract(sd*17.3),fract(sd*41.7)),l=vL;vec2 c2=q<1.?l:q<2.?vec2(-l.y,l.x):q<3.?-l:vec2(l.y,-l.x);
 vec4 a1=texture2D(uCt,c2*.34+o),a2=texture2D(uCt,c2*1.27+o.yx);
 vec2 g=(a1.xy-.5)*2.6+(a2.xy-.5)*1.5;g=q<1.?g:q<2.?vec2(g.y,-g.x):q<3.?-g:vec2(-g.y,g.x);
 float tone=a1.z*.62+a2.z*.38,st=a1.w;
 // water runs down the walls and leaves its mark
 float wall=1.-abs(Ng.y),run=wall*smoothstep(.45,.95,texture2D(uCt,vec2(dot(vW.xz,vec2(.23,.19)),vW.y*.018)).w);
 vec3 al=m<.5?vec3(.50,.50,.515):m<1.5?vec3(.05,.46,.17):m<2.5?vec3(.17,.18,.21):m<3.5?vec3(.88,.87,.83):m<5.5?vec3(.26,.013,.012):m<6.5?vec3(.34,.20,.11):vec3(.62,.60,.55);
 float bump=stone?1.:m<2.5?.35:m<3.5?.7:.5;
 float ro=m<.5||m<1.5?clamp(.60+.5*(tone-.47),.3,1.):m<2.5?.34+.2*tone:.75;
 float wear=clamp(.75*run+.55*st,0.,1.);
 al*=(.35+1.25*mix(.52,tone,m>4.5&&m<5.5?.4:1.))*mix(vec3(1.),vec3(.42,.39,.35),stone?wear:wear*.3);if(stone)al*=.82+.36*fract(sd*7.1);
 if(m>2.5&&m<3.5){float w=smoothstep(.30,.52,a2.z*.6+a1.z*.4);al=mix(vec3(.30),al,w);}   // the worn white line
 if(m>5.5&&m<6.5){float gr=texture2D(uCt,vec2(l.x*.12,l.y*1.6)+o).z;al*=.55+.9*gr;}
 // floors are polished, and water lies in the low places
 float up=step(.9,Ng.y)*step(m,.5),wet=0.;if(up>.5){float p=texture2D(uCt,vW.xz*.085+.37).z*.7+texture2D(uCt,vW.zx*.21).z*.3;wet=smoothstep(.555,.63,p);ro=mix(ro*.62,.035,wet);bump=mix(.7,.03,wet);al*=1.-.42*wet;}
 // edges are chamfered, and a little chipped
 vec2 e=min(vL,vS-vL);float w=(.014+.028*a2.z*(stone?1.:.3))*(m>1.5&&m<2.5?.6:1.);vec2 k=1.-smoothstep(0.,w,e);vec2 sg=sign(vL-vS*.5);float px=max(fwidth(vL.x),fwidth(vL.y));k*=1.-smoothstep(.25,1.4,px/w);
 vec3 N=normalize(Ng-(T*g.x+B*g.y)*bump*(1.-smoothstep(12.,45.,dist)*.7)+(T*sg.x*k.x+B*sg.y*k.y)*.9);float edge=max(k.x,k.y);
 vec3 li=texture2D(uLm,vU).rgb;li*=li*8.;li*=vec3(1.07,1.,.90);li+=.085*sqrt(li);float vis=texture2D(uSm,vU).r;
 // the one live shadow: sharp at the feet, softer the further it falls
 if(vis>.01&&uHv>.5){vec4 h=uHM*vec4(vW+Ng*.02,1.);vec3 u=h.xyz*.5+.5;if(u.x>0.&&u.x<1.&&u.y>0.&&u.y<1.&&u.z<1.){float an=H(gl_FragCoord.xy)*6.28,s=0.;float bd=0.,bn=0.;for(int i=0;i<4;i++){float r=.018,t=an+float(i)*1.57;float z=texture2D(uHS,u.xy+r*vec2(cos(t),sin(t))).r;if(z<u.z-.004){bd+=z;bn+=1.;}}
   float z0=texture2D(uHS,u.xy).r;if(z0<u.z-.004){bd+=z0;bn+=1.;}float rad=bn>0.?clamp((u.z-bd/bn)*.075,.0016,.030):.003;
   for(int i=0;i<TAPS;i++){float f=(float(i)+.5)/float(TAPS),t=an+float(i)*2.4;s+=step(texture2D(uHS,u.xy+sqrt(f)*rad*vec2(cos(t),sin(t))).r,u.z-.004);}vis*=1.-.97*s/float(TAPS);}}
 // and the light it takes from whatever it stands next to
 vec3 dh=uHero-vW;float hu=dot(dh,uUp);dh-=uUp*clamp(hu,-.55,.75);float d2=dot(dh,dh);li*=1.-.62*clamp(dot(Ng,normalize(dh))*.6+.5,0.,1.)*clamp(.16/(d2+.05),0.,1.);
 {vec3 f=uFeet-vW;float fd=dot(f,f);li*=1.-.5*exp(-fd*16.);}
 float nl=max(dot(N,uSL),0.);vec3 S=vec3(3.9,3.62,3.2)*vis;
 vec3 c=al*(S*nl*.62+li*(1.+.7*dot(N-Ng,normalize(uSL+vec3(0.,.4,0.)))));
 vec3 h=normalize(V+uSL);c+=S*nl*D(N,h,max(ro,.10))*.30*(1.-.5*wall);
 float nv=clamp(dot(N,V),0.,1.),f0=m>1.5&&m<2.5?.32:.045,fr=f0+(1.-f0)*pow(1.-nv,5.);
 #if HI==0
 if(up>.5||m>1.5&&m<2.5)
 #endif
 {vec3 R=reflect(-V,N);vec3 t0=(uB0-vW)/R,t1=(uB1-vW)/R,tm=max(t0,t1);float t=min(tm.x,min(tm.y,tm.z));vec3 r2=vW+R*max(t,0.)-uBc;vec3 rf=textureCubeLodEXT(uEnv,r2,ro*6.5).rgb;
  float lum=dot(li,vec3(.33));c+=rf*fr*pow(1.-ro,1.4)*(up>.5?1.7:.8)*mix(clamp(lum*1.8,.15,1.),1.,wet);}
 c+=edge*(1.-wet)*(al*(S*.20*max(dot(Ng,uSL)+.35,0.)+li*.85));
 // the lines are still there, drawn by the light itself
 {float w2=px*1.1;float ln=1.-smoothstep(w2*.4,w2*1.5,min(e.x,e.y));c+=ln*uLines*(li*.35+vis*.25)*vec3(.62,.85,1.)*exp(-dist*.05)*(1.-.7*edge)*step(m,3.5)*(1.-smoothstep(.06,.22,px));}
 if(m>3.5&&m<4.5)c=vec3(3.0,3.3,3.55)*(.55+.45*smoothstep(0.,.05,min(e.x,e.y)));
 float fg=1.-exp(-max(dist-5.,0.)*(dist>120.?.0052:.0125));c=mix(c,uVoid*(1.+.6*clamp(-V.y*.5+.5,0.,1.)),fg*(m>3.5&&m<4.5?.35:1.));
 if(!(dot(c,c)<1e8))c=vec3(0.);gl_FragColor=vec4(clamp(c,0.,24.),1.);}`.replace('textureCubeLodEXT','textureLod')});
/* the figure, seen from the sun */
const SHD=(()=>{const S=LOW?384:768,t=new THREE.WebGLRenderTarget(S,S,{type:HF,format:THREE.RedFormat,depthBuffer:true,minFilter:THREE.NearestFilter,magFilter:THREE.NearestFilter});const c=new THREE.OrthographicCamera(-1.7,1.7,1.7,-1.7,.1,30);
  const mk=cl=>new THREE.ShaderMaterial({side:THREE.DoubleSide,vertexShader:`${cl?'attribute vec3 aRest;varying float vy;varying float an;':''}void main(){${cl?'vy=aRest.y;an=atan(aRest.z,aRest.x);':''}gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:`${cl?'varying float vy;varying float an;':''}void main(){${cl?'if(vy<-.74-.03*sin(an*9.))discard;':''}gl_FragColor=vec4(gl_FragCoord.z,0.,0.,1.);}`});
  return{t,c,m:mk(0),k:mk(1),bias:new THREE.Matrix4()}})();
function heroShadow(){if(!SG.list){SG.list=[];hero.traverse(o=>{if(o.isMesh&&!o.isInstancedMesh&&o.material!==hX&&!(o.geometry instanceof THREE.InstancedBufferGeometry))SG.list.push(o)});SG.sc=new THREE.Scene()}
  const c=SHD.c;c.position.copy(G.p).addScaledVector(SL,9);c.up.set(0,0,1);c.lookAt(G.p);c.updateMatrixWorld();const old=[],sc=SG.sc;sc.matrixWorldAutoUpdate=false;
  for(const o of SG.list){let p=SG.px?.get(o);if(!p){SG.px||=new Map();p=new THREE.Mesh(o.geometry,o===HR.skirt.m?SHD.k:SHD.m);p.frustumCulled=false;p.matrixAutoUpdate=false;p.matrixWorldAutoUpdate=false;SG.px.set(o,p);sc.add(p)}p.matrixWorld.copy(o.matrixWorld)}
  const cc=ren.getClearColor(new THREE.Color()).clone();ren.setClearColor(0xffffff,1);ren.setRenderTarget(SHD.t);ren.clear();ren.render(sc,c);ren.setClearColor(cc,1);SU.uHM.value.multiplyMatrices(c.projectionMatrix,c.matrixWorldInverse);SU.uHS.value=SHD.t.texture}
// light where the figure is: is the sun on it, and what comes from each side
const HL={sun:{value:0},amb:{value:[...Array(6)].map(()=>V(.3,.33,.36))},on:{value:0}};Object.assign(HR.u,{uSunV:HL.sun,uAmb:HL.amb,uLit:HL.on,uSL:SU.uSL});
haze.material.uniforms.uLit=HL.on;
function probe(p,out){const R=ROOMS;let j=0,bd=1e9;for(let i=0;i<R.length;i++){const m=R[i];let e=0;for(let a=0;a<3;a++){const x=ga(p,a),z=x<m[a*2]?m[a*2]-x:x>m[a*2+1]?x-m[a*2+1]:0;e+=z*z}if(e<bd){bd=e;j=i}}const m=R[j],[o,nx,ny,nz]=STONE.probes[j],f=(x,a,n)=>clamp((x-m[a*2]-.35)/(m[a*2+1]-m[a*2]-.7))*(n-1),X=f(p.x,0,nx),Y=f(p.y,1,ny),Z=f(p.z,2,nz),i=Math.min(nx-2,X|0),k=Math.min(ny-2,Y|0),l=Math.min(nz-2,Z|0),d=SG.pr;for(const v of out)v.set(0,0,0);
  for(let c=0;c<8;c++){const x=c&1,y=c>>1&1,z=c>>2,w=(x?X-i:1-X+i)*(y?Y-k:1-Y+k)*(z?Z-l:1-Z+l),q=(o+i+x+(k+y+(l+z)*ny)*nx)*18;for(let s=0;s<6;s++){const h=q+s*3;out[s].x+=w*d[h]*d[h];out[s].y+=w*d[h+1]*d[h+1];out[s].z+=w*d[h+2]*d[h+2]}}for(const v of out)v.multiplyScalar(6/65025);return j}
const sunAt=(p,skip)=>{for(const s of SOL){if(!live(s)||s.hid&&!s.dyn||s.gate||s===skip)continue;let a=0,b=80;for(let i=0;i<3&&a<b;i++){const o=ga(p,i)-s.c[i],v=ga(SL,i),h=s.h[i];let x=(-h-o)/v,y=(h-o)/v;if(x>y)[x,y]=[y,x];a=Math.max(a,x);b=Math.min(b,y)}if(a<b)return 0}return 1};
const amb0=[...Array(6)].map(()=>V());
function stoneTick(dt){if(!SG.on)return;probe(G.p,amb0);const k=Math.min(1,dt*8);for(let i=0;i<6;i++)HL.amb.value[i].lerp(amb0[i],k);let s=0;for(const h of[-.6,0,.65])s+=sunAt(a1.copy(G.p).addScaledVector(G.up,h));HL.sun.value+=(s/3-HL.sun.value)*Math.min(1,dt*12);
  // eyes take a moment to get used to the light
  let lu=0;for(const v of amb0)lu+=v.y/6;const ex=clamp(.74/(.42+.62*(lu*1.3+HL.sun.value*.55)),.40,1.15);mF.uniforms.uExp.value+=(ex-mF.uniforms.uExp.value)*Math.min(1,dt*1.8);
  for(let i=0;i<SG.shafts.length;i++){const h=HOLES[i];SG.shafts[i].visible=Math.abs((h[2]+h[3])/2-G.p.z)<36}
  SU.uHv.value=HL.sun.value>.01||s?1:0;SU.uFeet.value.copy(G.p).addScaledVector(G.up,-G.h-(G.ground?0:.6));
  for(const P of PZ)for(const b of P.b)if(b.m?.u.uAmb){probe(b.m.position,b.m.u.uAmb.value);b.m.u.uSun.value+=(sunAt(a1.copy(b.m.position).addScaledVector(SL,1.8),b.s)-b.m.u.uSun.value)*k}}
/* putting it together */
const unz=async s=>new Uint8Array(await new Response(new Blob([Uint8Array.from(atob(s),c=>c.charCodeAt(0))]).stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer());
const img=async s=>{const i=new Image();i.src=s;await i.decode();const t=new THREE.Texture(i);t.flipY=false;t.generateMipmaps=false;t.minFilter=t.magFilter=THREE.LinearFilter;t.colorSpace=THREE.NoColorSpace;t.needsUpdate=true;return t};
async function loadStone(){const[bx,fc,pd,a,b]=await Promise.all([unz(STONE.boxes),unz(STONE.faces),unz(STONE.pd),img(STONE.ind),img(STONE.sun)]);SG.pr=pd;SU.uLm.value=a;SU.uSm.value=b;SU.uCt.value=conc();
  const F=new Float32Array(bx.buffer),I=new Int16Array(bx.buffer),q=new Uint16Array(fc.buffer),n=q.length/6,R=ROOMS.map(r=>r.slice()),ch=R.map(()=>[]);
  for(let i=0;i<n;i++){const b=q[i*6]*10,x=F[b],y=F[b+1],z=F[b+2];let j=0,bd=1e9;for(let k=0;k<R.length;k++){const m=R[k];const dx=Math.max(m[0]-x,0,x-m[1]),dy=Math.max(m[2]-y,0,y-m[3]),dz=Math.max(m[4]-z,0,z-m[5]),d=dx*dx+dy*dy+dz*dz;if(d<bd){bd=d;j=k}}ch[j].push(i)}
  const ax=[V(),V(),V()],c=V(),p=V();
  R.forEach((m,j)=>{const L0=ch[j],k=L0.length;if(!k)return;const P=new Float32Array(k*12),N=new Int8Array(k*16),T=new Int8Array(k*16),uv=new Float32Array(k*8),l=new Float32Array(k*8),s=new Float32Array(k*8),id=new Float32Array(k*8),ix=new Uint32Array(k*6);
    L0.forEach((i,o)=>{const Q=q[i*6]*10,S=Q*2+12,h=[F[Q+3],F[Q+4],F[Q+5]];c.set(F[Q],F[Q+1],F[Q+2]);ax[0].set(I[S],I[S+1],I[S+2]).normalize();ax[1].set(I[S+3],I[S+4],I[S+5]).normalize();ax[2].crossVectors(ax[0],ax[1]);const mat=I[S+6]&255,sd=(I[S+7]+32768)/65536,f=q[i*6+1],a=f>>1,u=(a+1)%3,w=(a+2)%3,g=f&1?1:-1,X=q[i*6+2],Y=q[i*6+3],w0=q[i*6+4],h0=q[i*6+5];
      for(let e=0;e<4;e++){const x=e&1,y=e>>1,v=o*4+e;p.copy(c).addScaledVector(ax[a],g*h[a]).addScaledVector(ax[u],(x*2-1)*h[u]).addScaledVector(ax[w],(y*2-1)*h[w]);P.set([p.x,p.y,p.z],v*3);N.set([ax[a].x*g*127,ax[a].y*g*127,ax[a].z*g*127,0],v*4);T.set([ax[u].x*127,ax[u].y*127,ax[u].z*127,0],v*4);uv.set([(X+.5+x*(w0-1))/STONE.W,(Y+.5+y*(h0-1))/STONE.H],v*2);l.set([x*2*h[u],y*2*h[w]],v*2);s.set([2*h[u],2*h[w]],v*2);id.set([(sd+f*.137)%1,mat],v*2)}
      ix.set(g>0?[o*4,o*4+1,o*4+3,o*4,o*4+3,o*4+2]:[o*4,o*4+3,o*4+1,o*4,o*4+2,o*4+3],o*6)});
    const G0=new THREE.BufferGeometry(),A=(n,a,z,nm)=>G0.setAttribute(n,new THREE.BufferAttribute(a,z,nm));A('position',P,3);A('aN',N,4,true);A('aT',T,4,true);A('aUV',uv,2);A('aL',l,2);A('aS',s,2);A('aI',id,2);G0.setIndex(new THREE.BufferAttribute(ix,1));G0.computeBoundingSphere();
    const bc=V((m[0]+m[1])/2,m[2]+Math.min(2.2,(m[3]-m[2])*.45),(m[4]+m[5])/2),t=new THREE.WebGLCubeRenderTarget(LOW?64:128,{type:HF,generateMipmaps:true,minFilter:THREE.LinearMipmapLinearFilter});
    const M=new THREE.Mesh(G0,mS_(t.texture,[V(m[0],m[2],m[4]),V(m[1],m[3],m[5]),bc]));M.renderOrder=0;M.visible=false;scene.add(M);SG.ch.push({M,t,bc,done:false,m})});
  for(const h of HOLES){const x=(h[0]+h[1])/2,z=(h[2]+h[3])/2;let y=-1e9;for(const s of SOL)if(!s.hid&&Math.abs(x+(h[4]-s.c[1]-s.h[1])*.28-s.c[0])<s.h[0]&&Math.abs(z+(h[4]-s.c[1]-s.h[1])*.27-s.c[2])<s.h[2]&&s.c[1]+s.h[1]<h[4]-1)y=Math.max(y,s.c[1]+s.h[1]);if(y<-1e8)y=h[4]-12;SG.shafts.push(shaft(h,y+.03))}
  SG.ready=true;stoneOn(!!L?.grey)}
// a beam of light: the slanted box the sun cuts through the air, thickness worked out exactly
function shaft(h,y0){const y1=h[4]+.7,H=y1-y0,m=new THREE.Mesh(boxG,new THREE.ShaderMaterial({uniforms:{uT:U.uT,uC:{value:V((h[0]+h[1])/2,y1,(h[2]+h[3])/2)},uH:{value:V((h[1]-h[0])/2,H,(h[2]-h[3])/2)},uK:{value:V(-SL.x/SL.y,0,-SL.z/SL.y)}},...ADD,side:THREE.BackSide,
  vertexShader:`uniform vec3 uC,uH,uK;varying vec3 vP;void main(){float d=(.5-position.y)*uH.y;vP=uC+vec3(position.x*2.*uH.x*1.02,-d,position.z*2.*uH.z*1.02)+uK*d;gl_Position=projectionMatrix*viewMatrix*vec4(vP,1.);}`,
  fragmentShader:NOISE+`uniform vec3 uC,uH,uK;uniform float uT;varying vec3 vP;void main(){vec3 a=cameraPosition-uC,b=vP-uC;a.xz+=uK.xz*a.y;b.xz+=uK.xz*b.y;a.y+=uH.y*.5;b.y+=uH.y*.5;vec3 d=b-a,h=vec3(uH.x,uH.y*.5,uH.z);vec3 t0=(-h-a)/d,t1=(h-a)/d,n=min(t0,t1),f=max(t0,t1);float s=max(max(n.x,n.y),max(n.z,0.)),e=min(min(f.x,f.y),min(f.z,1.));if(e<=s)discard;
   vec3 m=mix(a,b,(s+e)*.5);float th=(e-s)*length(vP-cameraPosition);vec2 q=abs(m.xz)/h.xz;float so=smoothstep(1.,.45,q.x)*smoothstep(1.,.45,q.y);float dn=.55+.75*vn(vec2(m.x*1.3+m.z*.9+uT*.05,m.y*.22-uT*.03))*vn(vec2(m.z*2.1-uT*.04,m.x*1.7));
   gl_FragColor=vec4(vec3(1.,.95,.86)*(1.-exp(-th*.22))*so*dn*.60*mix(.45,1.,clamp(m.y/uH.y+.5,0.,1.)),1.);}`}));m.frustumCulled=false;m.renderOrder=9;m.visible=false;scene.add(m);return m}
function stoneOn(on){on=on&&SG.ready;SG.on=on;for(const c of SG.ch)c.M.visible=on;for(const s of SG.shafts)s.visible=on;HL.on.value=on?1:0;ren.setClearColor(on?VOID:0x000000,1)}
// what a wet floor sees: the room, taken from its middle, when you first get near
const cubeC=new THREE.CubeCamera(.1,120,null);
function mirrors(){if(!SG.on)return;let b=null,bd=26*26;for(const c of SG.ch){if(c.done)continue;const m=c.m,z=Math.max(m[4]-G.p.z,0,G.p.z-m[5]),d=z*z;if(d<bd){bd=d;b=c}}if(!b)return;b.done=true;const hid=[];scene.traverse(o=>{if(o.visible&&(o.isPoints||o===hero||o===haze||o===thr||SG.shafts.includes(o))){hid.push(o);o.visible=false}});const ta=toneMapNone();cubeC.renderTarget=b.t;cubeC.position.copy(b.bc);cubeC.updateMatrixWorld();const ac=ren.autoClear;ren.autoClear=true;const e=b.M.material.uniforms.uEnv,v=e.value;e.value=blackCube();cubeC.update(ren,scene);e.value=v;ren.autoClear=ac;for(const o of hid)o.visible=true}
const toneMapNone=()=>0,blackCube=()=>{if(!SG.bk){SG.bk=new THREE.WebGLCubeRenderTarget(1);}return SG.bk.texture};
/* the picture: film, not screen */
const mF=pass(NOISE+`uniform sampler2D t,b,g;uniform float uT,uFade,asp,uExp,uHurtC,uDashB,uGr,uPan;uniform vec2 L;
 vec3 S(vec2 u){vec2 k=(u-.5)*(.0008+.014*uHurtC);return vec3(texture2D(t,u+k).r,texture2D(t,u).g,texture2D(t,u-k).b);}
 void main(){vec2 u=v,e=v-.5;vec3 c=S(u);float r=dot(e,e);if(uDashB>.01){vec2 k=(u-L)*.10*uDashB*smoothstep(.03,.22,r);float w=1.;for(int i=1;i<8;i++){c+=S(u-k*(float(i)+h1(gl_FragCoord.xy)-.5)/8.);w+=1.;}c/=w;}
  vec3 bl=texture2D(b,u).rgb;c=(c+bl*.10)*uExp;
  c=(c*(2.51*c+.03))/(c*(2.43*c+.59)+.14);c=pow(clamp(c,0.,1.),vec3(1./2.2));
  float y=dot(c,vec3(.3,.59,.11));vec3 k=mix(vec3(y),c,1.12);k=k*k*(3.-2.*k)*.45+k*.55;k+=vec3(-.020,.004,.022)*(1.-y)*(1.-y)*smoothstep(0.,.12,y)+vec3(.030,.014,-.022)*y;c=k;
  c*=1.-(.62+uPan*.6)*smoothstep(.12,.62,r*1.25);c+=(h1(gl_FragCoord.xy+fract(uT)*61.)-.5)*.045*(1.-y*.6);gl_FragColor=vec4(c*uFade,1.);}`,{t:mC.uniforms.t,b:mC.uniforms.b,g:mC.uniforms.g,L:mC.uniforms.L,uT:U.uT,uFade:mC.uniforms.uFade,asp:mC.uniforms.asp,uHurtC:HR.u.uHurt,uDashB:{value:0},uExp:{value:1},uGr:{value:0},uPan:mC.uniforms.uPan});
