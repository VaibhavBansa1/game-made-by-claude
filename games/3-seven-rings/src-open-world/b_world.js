/* ---------- building a place ----------
   A place is written by hand as a list of solids. What you touch is an exact box;
   what you see is that box grown out of uneven merged pieces. */
let SOL=[],GEO=null,L=null;
const ST=[],HOLES=[],ROOMS=[],ROOMS_=0;let STONE=window.STONE||null;const STONE_FAIL=()=>{STONE=null;enter(L.id)};     // what the light was baked for: blocks, holes in the roof, rooms
                     // solids, meshes of this place, the place itself
const mk=()=>({p:[],r:[],m:[],z:[]});
let bB,bH,bP,bL;
const prism=(hex,x,y,z,w,h,d,m,yaw=0)=>{const b=hex?bH:bB;b.p.push(x,y,z);b.z.push(w,h,d,yaw);b.r.push(R(),R(),R(),R());b.m.push(...m)};
const PT=(x,y,z,m,c)=>{bP.p.push(x,y,z);bP.r.push(R(),R(),R(),c??R());bP.m.push(...m)};
const LN=(a,b,m,c=.9,step=2.5)=>{const n=Math.max(1,Math.ceil(Math.hypot(b[0]-a[0],b[1]-a[1],b[2]-a[2])/step));for(let i=0;i<n;i++){const r=[R(),R(),R(),c];for(const e of[i,i+1]){const t=e/n;bL.p.push(mix(a[0],b[0],t),mix(a[1],b[1],t),mix(a[2],b[2],t));bL.r.push(...r);bL.m.push(...m)}}};
function split3(b,min,out,dep=0){const s=[b[3]-b[0],b[4]-b[1],b[5]-b[2]],a=s[0]*RR(.8,1.2)>s[1]*RR(.8,1.2)?(s[0]>s[2]?0:2):(s[1]*1.0>s[2]?1:2);
  if(s[a]<min*1.7||(s[a]<min*3&&R()<.3)){out.push(b);return out}const c=b[a]+s[a]*RR(.32,.68),p=b.slice(),q=b.slice();p[a+3]=c;q[a]=c;split3(p,min,out);split3(q,min,out);return out}
function solid(x,y,z,w,h,d,o={}){const s={...o,c:[x,y,z],h:[w/2,h/2,d/2]};SOL.push(s);if(o.gate){s.on=true;const m0=bB.p.length/3;prism(0,x,y,z,w,h,d,[2,0,0,0]);s.gi=m0;return s}if(o.hid)return s;
  if(L.grey){ST.push([x,y,z,w,h,d,o.m||0,o.one?1:0,o.g||0]);if(!STONE)prism(0,x,y,z,w,h,d,[0,0,0,Math.max(w,h,d)*.5]);return s}
  const m=[0,0,0,Math.min(12,Math.max(w,h,d)*.3)],x0=x-w/2,y0=y-h/2,z0=z-d/2,mx=Math.max(w,h,d),st=o.st||L.st||'mix',hex=st==='hex'||(st==='mix'&&R()<.42&&Math.min(w,h,d)<5);
  if(hex){const a=h<=w&&h<=d?0:w<=d?1:2,[A,B,T]=a===0?[w,d,h]:a===1?[h,d,w]:[w,h,d],r=clamp(Math.sqrt(A*B)/15,.55,1.3)*(LOW?1.25:1),dx=r*1.5,dz=r*1.732;let i=0;
    for(let u=-A/2+r*.45;u<A/2+r*.2;u+=dx,i++)for(let v=-B/2+(i%2?dz/2:0)+r*.4;v<B/2+r*.1;v+=dz){const j=RR(-.07,.05),t=T+j*2;if(a===0)prism(1,x+u,y,z+v,r,t,r,[0,0,0,m[3]]);else if(a===1)prism(1,x,y+u,z+v,r,t,r,[0,1,0,m[3]]);else prism(1,x+u,y+v,z,r,t,r,[0,2,0,m[3]]);
      if(R()<.14){const q=r*RR(.35,.6),k=T/2+j+RR(.0,.05);if(a===0)prism(1,x+u,y+k-.3,z+v,q,.6,q,[0,0,0,m[3]])}}}
  else{const min=Math.max(o.min||1.25,mx/(LOW?9:13)),C=split3([x0,y0,z0,x0+w,y0+h,z0+d],min,[]);
    for(const c of C){const e=[0,0,0,0,0,0];let sf=false;const lo=[x0,y0,z0],hi=[x0+w,y0+h,z0+d];for(let a=0;a<3;a++){if(c[a]<=lo[a]+.001){e[a]=RR(-.05,.08);sf=true}if(c[a+3]>=hi[a]-.001){e[a+3]=RR(-.08,.05);sf=true}}if(!sf)continue;const k=c.map((v,i)=>v+e[i]);prism(0,(k[0]+k[3])/2,(k[1]+k[4])/2,(k[2]+k[5])/2,k[3]-k[0],k[4]-k[1],k[5]-k[2],m)}}
  // rubble grown onto the sides, and roots hanging into the void
  if(o.root!==0&&(o.root||L.root)&&h<6){const n=(w+d)*1.1;for(let i=0;i<n;i++){const sx=R()<w/(w+d),sg=R()<.5?-1:1,q=RR(.35,1.1),X=sx?x+RR(-w/2,w/2):x+sg*(w/2+RR(-.1,.35)),Z=sx?z+sg*(d/2+RR(-.1,.35)):z+RR(-d/2,d/2);prism(R()<.35?1:0,X,y+h/2-RR(.35,1.4)-h*.35,Z,q,RR(.6,h*.8+.6),q*RR(.7,1.4),m)}
    for(let i=0,k=w*d*.13*(LOW?.6:1);i<k;i++){const X=x+RR(-w/2,w/2)*.9,Z=z+RR(-d/2,d/2)*.9,e=1-Math.max(Math.abs(X-x)/(w/2),Math.abs(Z-z)/(d/2)),H=1+e*RR(2,9),q=RR(.5,1.5);prism(R()<.4?1:0,X,y0-H/2+.2,Z,q,H,q,m)}}
  const area=2*(w*h+w*d+h*d);for(let i=0,k=Math.min(3000,area*3.2)*DENS;i<k;i++){const a=R()*area/2,f=R()<.5?-1:1;let u=RR(-.5,.5),v=RR(-.5,.5);const j=.04+R()*R()*.3;if(a<w*d)PT(x+u*w,y+f*(h/2+j),z+v*d,m,R()*.85);else if(a<w*d+w*h)PT(x+u*w,y+v*h,z+f*(d/2+j),m,R()*.7);else PT(x+f*(w/2+j),y+u*h,z+v*d,m,R()*.7)}
  if(!o.dim){const X=[x-w/2,x+w/2],Y=[y-h/2,y+h/2],Z=[z-d/2,z+d/2],q=[2,0,0,m[3]];for(const a of[0,1])for(const b of[0,1]){LN([X[0],Y[a],Z[b]],[X[1],Y[a],Z[b]],q,a?.75:.35);LN([X[a],Y[0],Z[b]],[X[a],Y[1],Z[b]],q,.35);LN([X[a],Y[b],Z[0]],[X[a],Y[b],Z[1]],q,b?.75:.35)}}
  return s}
const F=(x,z,w,d,top=0,o={})=>{const h=o.h||2.2;return solid(x,top-h/2,z,w,h,d,o)};       // a floor, by the height you stand on
const Wl=(x,z,w,d,y0,y1,o={})=>solid(x,(y0+y1)/2,z,w,y1-y0,d,{root:0,...o});
// far away: the parts of the mind too large to walk to
function horizon(cx,cy,cz,r,n,tall){const m=[1,0,0,0];for(let i=0;i<n;i++){const a=R()*6.283,q=r+R()*R()*r*1.1,x=cx+Math.cos(a)*q,z=cz+Math.sin(a)*q,y=cy+RR(-30,34),w=RR(5,14),hx=R()<.4;
    for(let j=0;j<(LOW?3:6);j++){const k=RR(.35,1),W=w*k;prism(hx?1:0,x+RR(-w,w)*.6,y+RR(-w,w)*.8,z+RR(-w,w)*.6,hx?W*.6:W,RR(6,tall)*k,hx?W*.6:W*RR(.7,1.3),m,hx?0:R()<.8?0:RR(-.5,.5))}
    for(let j=0;j<90*DENS;j++)PT(x+RR(-w,w),y+RR(-tall,tall)*.6,z+RR(-w,w),m,R()*.9)}
  for(let i=0;i<n*.8;i++){const a=R()*6.283,q=r*.8+R()*r,x=cx+Math.cos(a)*q,z=cz+Math.sin(a)*q,y=cy+RR(-20,30);LN([x,y,z],[x+RR(-3,3),y+RR(-24,24),z+RR(-3,3)],m,.8,4)}}
const beam=(x,y,z,h=26)=>{for(let i=0;i<240*DENS;i++){const a=R()*6.28,r=.1+R()*.35;PT(x+Math.cos(a)*r,y,z+Math.sin(a)*r,[4,0,0,h],.95)}for(let i=0;i<2;i++)LN([x+RR(-.06,.06),y,z],[x+RR(-.1,.1),y+h,z],[2,0,0,0],.95,2)};
function buildGeo(f){
  if(GEO)for(const m of GEO){scene.remove(m);m.geometry.dispose()}
  bB=mk();bH=mk();bP=mk();bL=mk();SOL=[];ST.length=HOLES.length=ROOMS.length=0;f();
  const g=(b)=>{const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(b.p,3));g.setAttribute('aRnd',new THREE.Float32BufferAttribute(b.r,4));g.setAttribute('aMeta',new THREE.Float32BufferAttribute(b.m,4));return g};
  // shuffled, so a slower machine can draw fewer grains without losing one corner
  {const n=bP.p.length/3;for(let i=n-1;i>0;i--){const j=Math.floor(R()*(i+1));for(const[a,s]of[[bP.p,3],[bP.r,4],[bP.m,4]])for(let c=0;c<s;c++){const t=a[i*s+c];a[i*s+c]=a[j*s+c];a[j*s+c]=t}}}
  GEO=[new THREE.Mesh(instGeo(bB,boxG),mI),new THREE.Mesh(instGeo(bH,hexG),mI),new THREE.LineSegments(g(bL),mL),new THREE.Points(g(bP),mP)];GEO.forEach((m,i)=>{m.frustumCulled=false;m.renderOrder=i;scene.add(m)});GEO.n=bP.p.length/3;
}
const openGate=s=>{if(!s.on)return;s.on=false;const a=GEO[0].geometry.attributes.aMeta;a.array[s.gi*4+2]=1;a.needsUpdate=true};
const shutGate=s=>{s.on=true;const a=GEO[0].geometry.attributes.aMeta;a.array[s.gi*4+2]=0;a.needsUpdate=true};
