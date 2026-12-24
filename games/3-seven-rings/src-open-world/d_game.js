/* ---------- what you keep ---------- */
const NEW=()=>({v:1,place:'w',lamp:0,abil:{},shards:0,relics:[],eq:[],up:{dmg:0,hp:0,focus:0,slot:0},cp:0,pics:[],open:{},boss:{},met:{},tips:{},done:0,deaths:0});
let SV=NEW();try{const t=localStorage.getItem('unmoored-5');if(t)SV={...SV,...JSON.parse(t)}}catch{}
const save=()=>{try{localStorage.setItem('unmoored-5',JSON.stringify(SV))}catch{}};
const has=k=>SV.eq.includes(k),maxHp=()=>5+SV.up.hp+Math.floor(SV.pics.length/3),maxFo=()=>16+SV.up.focus*4,slots=()=>2+SV.up.slot,dmg=()=>1+SV.up.dmg*.5+(has('coat')?1:0);

/* ---------- bodies in a world where down can change ---------- */
const AX='xyz',ga=(v,a)=>v.getComponent(a),sa=(v,a,x)=>v.setComponent(a,x);
const upA=u=>Math.abs(u.x)>.5?0:Math.abs(u.y)>.5?1:2;
const card=(v,no)=>{let b=-1,m=-1;for(let a=0;a<3;a++)if(a!==no&&Math.abs(ga(v,a))>m){m=Math.abs(ga(v,a));b=a}const o=V();sa(o,b,Math.sign(ga(v,b))||1);return o};
const ext=(up,w,h)=>{const a=upA(up);return[a===0?h:w,a===1?h:w,a===2?h:w]};
const inside=(s,p,e,k=0)=>Math.abs(p.x-s.c[0])<s.h[0]+e[0]-k&&Math.abs(p.y-s.c[1])<s.h[1]+e[1]-k&&Math.abs(p.z-s.c[2])<s.h[2]+e[2]-k;
const live=s=>!s.gate||s.on;
const hitAny=(p,e,k=.002)=>{for(const s of SOL)if(live(s)&&inside(s,p,e,k))return s;return null};
// turning can leave a body half in a wall: leave by the shortest way
function unstick(p,e){for(let i=0;i<6;i++){const s=hitAny(p,e,.004);if(!s)return;let a=0,m=1e9,g=1;for(let k=0;k<3;k++){const d=ga(p,k)-s.c[k],q=s.h[k]+e[k]-Math.abs(d);if(q<m){m=q;a=k;g=d<0?-1:1}}sa(p,a,ga(p,a)+g*(m+.004))}}
// walls first, then the axis gravity pulls along
function moveBody(b,dt,step){const u=upA(b.up),su=ga(b.up,u),e=ext(b.up,b.w,b.h);b.ground=null;b.wall=false;b.wallS=null;unstick(b.p,e);const n=Math.max(1,Math.ceil(b.v.length()*dt/.3));dt/=n;
  for(let i=0;i<n;i++)for(const a of[(u+1)%3,(u+2)%3,u]){const v=ga(b.v,a);if(!v)continue;sa(b.p,a,ga(b.p,a)+v*dt);
    const s=hitAny(b.p,e);if(!s)continue;
    if(a!==u&&step){const o=ga(b.p,u),ft=o*su-b.h;let q=s,up=true;for(let t=0;q&&up;t++){const top=q.c[u]*su+q.h[u];if(t<4&&top-ft<.5&&top-ft>-.01){sa(b.p,u,(top+b.h+.004)*su);q=hitAny(b.p,e)}else up=false}if(up)continue;sa(b.p,u,o)}
    sa(b.p,a,s.c[a]-Math.sign(v)*(s.h[a]+e[a]+.002));sa(b.v,a,0);if(a===u){if(v*su<0)b.ground=s;}else{b.wall=true;b.wallS=s}}
  // standing is a fact about where you are, not about how far gravity pulled you this frame:
  // on a fast screen one frame of falling is thinner than the gap left under the feet
  if(!b.ground&&ga(b.v,u)*su<=0)settle(b,u,su,e,.03)}
// the floor just below, if there is one within reach, and down onto it
function settle(b,u,su,e,reach){const y=ga(b.p,u),ft=y*su-b.h;let T=-1e9,f=null;for(const s of SOL){if(!live(s))continue;let ok=true;for(let i=0;i<3&&ok;i++)if(i!==u&&Math.abs(ga(b.p,i)-s.c[i])>=s.h[i]+e[i]-.002)ok=false;if(!ok)continue;const t=s.c[u]*su+s.h[u];if(t<=ft+.004&&t>=ft-reach&&t>T){T=t;f=s}}
  if(!f)return false;sa(b.p,u,(T+b.h+.004)*su);if(hitAny(b.p,e)){sa(b.p,u,y);return false}sa(b.v,u,0);b.ground=f;return true}
// the first solid a body would meet going one way
function cast(p,dir,e,max=80){const a=upA(dir),s=ga(dir,a);let best=null,bd=max;for(const q of SOL){if(!live(q))continue;let ok=true;for(let i=0;i<3;i++)if(i!==a&&Math.abs(ga(p,i)-q.c[i])>q.h[i]+e*.4)ok=false;if(!ok)continue;const d=(q.c[a]-ga(p,a))*s-q.h[a];if(d>-.3&&d<bd){bd=d;best=q}}return best?{s:best,d:bd}:null}

/* ---------- the state of play ---------- */
const G={on:false,t:0,up:V(0,1,0),p:V(0,2,0),v:V(),w:.34,h:.9,face:V(0,0,-1),hp:5,fo:9,inv:0,flat:0,fold:null,ground:null,air:0,jumps:0,buf:0,atk:0,atkT:9,combo:0,atkBuf:0,dash:0,dashCd:0,dashAir:0,ph:0,land:0,cam:0,stop:0,slow:1,fade:1,dead:0,tcd:0,turned:0,kills:0,way:0,idle:0,shake:0,fight:0,safe:{p:V(),up:V(0,1,0),q:new THREE.Quaternion()},hist:0,scene:null};
const TR=24,trail=Array.from({length:TR},()=>V());
const HR=makeRig(false),hero=HR.hero;let INK=null;
const Q=new THREE.Quaternion(),Qt=new THREE.Quaternion(),q1=new THREE.Quaternion(),q2=new THREE.Quaternion(),M4=new THREE.Matrix4(),t1=V(),t2=V(),t3=V(),t4=V();
const C={yaw:0,pit:.15,f:V(),drag:9,d:8.2,lock:0};
const fwd=()=>V(-Math.sin(C.yaw),0,-Math.cos(C.yaw)).applyQuaternion(Qt),rgt=()=>V(Math.cos(C.yaw),0,-Math.sin(C.yaw)).applyQuaternion(Qt);
const flatD=(a,b)=>{const d=t1.copy(a).sub(b);if(G.fold)d.addScaledVector(G.fold,-d.dot(G.fold));return d.length()};
const flatV=(a,b)=>{const d=V().copy(a).sub(b);if(G.fold)d.addScaledVector(G.fold,-d.dot(G.fold));return d};
let ENT=[],BO=null,LOOT=[],BL=[],gone={},cleared={};
const LMAX=200,lootM=new THREE.InstancedMesh(new THREE.OctahedronGeometry(.17,0),new THREE.ShaderMaterial({uniforms:U,...ADD,vertexShader:UN+`varying vec3 n;void main(){n=normalize(mat3(viewMatrix)*mat3(instanceMatrix)*normal);gl_Position=projectionMatrix*viewMatrix*instanceMatrix*vec4(position*vec3(.8,1.5,.8),1.);${FRONT}}`,fragmentShader:`uniform vec3 uC2;varying vec3 n;void main(){gl_FragColor=vec4(mix(uC2,vec3(1.),.5)*(.35+1.6*pow(1.-abs(n.z),1.5)),1.);}`}),LMAX);lootM.frustumCulled=false;lootM.renderOrder=8;lootM.count=0;scene.add(lootM);

/* ---------- shapes of the creatures and things ---------- */
const GEOS={};const shape=(k,f)=>GEOS[k]||=pieceGeo(f());
const SH={
  crawler:()=>{const L=[[0,.95,0,.95,.55,1.15],[.25,1.3,-.1,.5,.35,.6,0,0,.3],[-.3,1.22,.25,.45,.4,.5,0,.2],[0,.95,-.75,.55,.38,.5],[-.14,1.0,-1.02,.12,.12,.08,1],[.14,1.0,-1.02,.12,.12,.08,1],[.1,1.5,.35,.2,.5,.2,0,.5]];for(const s of[-1,1])for(let i=0;i<3;i++)L.push([s*.72,.75,-.5+i*.5,.5,.12,.12,2,0,0,s*.5],[s*1.02,.34,-.55+i*.55,.10,.75,.10,2]);return L},
  watcher:()=>{const L=[[0,0,0,.42,.42,.42,1,.6,.7]];for(let r=0;r<3;r++)for(let i=0;i<11;i++){const a=i/11*6.283+r,q=.75+r*.32,x=Math.cos(a)*q,y=Math.sin(a)*q;L.push([x,y,(R0(i+r*20)-.5)*.3,.12+R0(i*3+r)*.2,.34,.12,r===2?3:0,0,0,a])}for(let i=0;i<4;i++)L.push([(R0(i)-.5)*.7,-1.7-R0(i+4)*.8,0,.07,1.1,.07]);return L},
  page:()=>{const L=[];for(let i=0;i<7;i++)L.push([(R0(i)-.5)*.35,.55+i*.34,(R0(i+9)-.5)*.05,1.05+R0(i+3)*.6,.30,.03,0,0,0,(R0(i+5)-.5)*.22]);L.push([-.2,2.25,-.05,.16,.10,.04,1],[.2,2.25,-.05,.16,.10,.04,1],[-1.0,1.4,0,.9,.10,.03,0,0,0,.6],[1.0,1.4,0,.9,.10,.03,0,0,0,-.6]);return L},
  anvil:()=>{const L=[[0,1.2,0,1.2,1.3,1.2],[0,1.3,-.62,.5,.5,.16,1]];for(let i=0;i<22;i++){const a=R0(i)*6.283,y=.35+R0(i+30)*1.9;L.push([Math.cos(a)*1.0,y,Math.sin(a)*1.0,.6+R0(i+7)*.7,.5+R0(i+8)*.8,.6+R0(i+9)*.7,3])}for(const x of[-.6,.6])for(const z of[-.6,.6])L.push([x,.3,z,.5,.6,.5,2]);return L},
  chest:()=>[[0,.4,0,1.3,.8,.85],[0,.92,0,1.4,.28,.95,3],[0,.62,-.46,.24,.3,.08,1],[-.5,.4,0,.12,.86,.92],[.5,.4,0,.12,.86,.92]],
  jar:()=>[[0,.18,0,.34,.36,.34],[0,.55,0,.56,.42,.56],[0,.86,0,.30,.22,.30],[0,1.02,0,.40,.10,.40],[.1,.55,-.2,.12,.12,.2,1]],
  seed:()=>{const L=[[0,.9,0,.6,.6,.6,1,.7,.7]];for(let i=0;i<14;i++){const a=R0(i)*6.283,b=R0(i+9)*2-1;L.push([Math.cos(a)*.75,.9+b*.7,Math.sin(a)*.75,.18,.7,.18,3,b,0,a])}for(let i=0;i<6;i++){const a=i*1.05;L.push([Math.cos(a)*.7,.1,Math.sin(a)*.7,.16,.16,1.0,0,0,-a+1.57])}return L},
  lamp:()=>[[0,1.1,0,.07,2.2,.07],[0,.06,0,.7,.12,.7],[0,2.3,0,.26,.34,.26,1],[-.22,2.3,0,.05,.6,.05],[.22,2.3,0,.05,.6,.05],[0,2.62,0,.55,.06,.55]],
  table:()=>[[0,.95,0,2.4,.16,1.2],[-1,.45,-.4,.12,.9,.12],[1,.45,-.4,.12,.9,.12],[-1,.45,.4,.12,.9,.12],[1,.45,.4,.12,.9,.12],[.3,1.1,0,.5,.12,.35],[-.5,1.22,.1,.12,.36,.12,1],[.8,1.15,-.2,.2,.24,.2]],
  altar:()=>{const L=[];for(let q=0;q<3;q++){const w=1.0+q*.28,h=2.5+q*.4,z=q*.25;for(const s of[-1,1])L.push([s*w,h/2,z,.14,h,.14]);L.push([0,h,z,w*2+.14,.14,.14])}L.push([0,1.4,.1,.5,.5,.5,1,.7,.7]);return L},
  door:()=>{const L=[];for(let q=0;q<4;q++){const w=1.35+q*.2,h=3.3+q*.32,z=q*.3;for(const s of[-1,1])L.push([s*w,h/2,z,.16,h,.2]);L.push([0,h,z,w*2+.16,.16,.2])}return L},
  crease:()=>{const L=[[0,0,0,1.0,1.0,1.0,1,.6,.7]];for(let r=0;r<3;r++){const n=[14,20,28][r];for(let i=0;i<n;i++){const a=i/n*6.283,x=Math.cos(a)*(1.5+r*1.15)*1.25,y=Math.sin(a)*(1.5+r*1.15)*.72;L.push([x,y,0,.34,.9-r*.1,.34,4,0,0,Math.atan2(y,x)])}}for(let i=0;i<22;i++){const s=i%2?1:-1,t=R0(i+50);L.push([s*(4.8+t*4),(R0(i+80)-.5)*2.6*(1-t),0,1.2,.22,.22,4,0,0,(R0(i)-.5)*.5])}return L},
  weight:()=>{const L=[[0,2,0,2.0,2.0,2.0,1,.3,.4]];for(let i=0;i<70;i++){const f=i%6,a=(R0(i)-.5)*3.3,b=(R0(i+99)-.5)*3.3,o=(f%2?1:-1)*(1.35+R0(i+44)*.45),p=[0,0,0],x=f>>1;p[x]=o;p[(x+1)%3]=a;p[(x+2)%3]=b;L.push([p[0],p[1]+2,p[2],.8+R0(i+5)*1.0,.8+R0(i+6)*1.0,.8+R0(i+7)*1.0,3])}return L}};
const SZ={crawler:[.55,.7,.9],watcher:[.7,.7,1.0],page:[.4,1.3,1.0],anvil:[1.0,1.15,1.35],weight:[1.7,2,2.5],crease:[1,1,1.3],you:[.34,.9,.7]},HP={crawler:3,watcher:2,page:3,anvil:4,crease:36,weight:32,you:42};
const orient=(m,f,u0)=>{const u=u0.clone(),r=t3.crossVectors(f,u).normalize();M4.makeBasis(r,u,t4.copy(f).negate());m.quaternion.setFromRotationMatrix(M4)};
function spawnFoe(k,p,up,tag){const m=creature(shape(k,SH[k])),[w,h,r]=SZ[k];scene.add(m);const e={t:'foe',k,m,u:m.u,p:p.clone(),up:up.clone(),v:V(),w,h,r,hp:HP[k],tag,st:'idle',tm:Math.random(),f:V(0,0,1),home:p.clone(),hit:0,fall:0,show:0};e.p.addScaledVector(up,k==='watcher'?0:h+.02);const o=card(V(.3,.2,1),upA(up));e.f.copy(o);if(k==='anvil')e.shell=1;ENT.push(e);return e}

/* ---------- entering a place ---------- */
const at=w=>V(w[0],w[1],w[2]);let LAMP=[],waved={},NEXT=[];
function enter(id,lamp=0,fresh=true){
  L=PLACES[id];L.id=id;roomReset();if(id==='r1')SV.abil={};if(L.grey)SV.abil={grav:SV.cp>1?1:0};if(id==='r2')SV.pics=[];if(LAND.ready&&!L.w)leaveWorld();seed=1000+id.length*77+id.charCodeAt(0);ACT=[];
  for(const e of ENT)drop(e);ENT=[];BO=null;NEXT=[];waved={};for(const b of bolts)b.visible=false;BL=[];LOOT=[];
  buildGeo(()=>{const uf=L.build.bind(L);uf();for(const a of ACT)if(a.t==='lamp'||a.t==='altar'&&!SV.abil[a.gives]){const u=a.p;if(a.up.y>.5)beam(u.x,u.y+(a.t==='lamp'?2.6:3),u.z,a.t==='lamp'?10:30)}});
  if(fresh){gone={};cleared={}}
  LAMP=[];
  for(const a of ACT){
    if(a.t==='bits'){const k='b'+a.p.toArray();if(!gone[k])for(let i=0;i<a.n;i++)LOOT.push({p:a.p.clone().addScaledVector(V(...a.d),i).addScaledVector(a.up,.9),v:V(),up:a.up.clone(),t:1,k:0,st:1,key:k});continue}
    if(a.t==='foe'){if(!cleared[a.tag])spawnFoe(a.k,a.p,a.up,a.tag);continue}
    if(a.t==='boss'){if(!SV.boss[id])spawnBoss(a);continue}
    if(a.t==='pic'||a.t==='kept'){if(a.t==='pic'&&SV.pics.includes(a.i))continue;const ax=a.ax?V(...a.ax):V(0,0,1);a.m=picture(a.i,ax,a.t==='pic'?1:0);a.ax=ax;a.sc=1;a.m.position.copy(a.p);
      if(a.t==='pic'){const f=V();if(upA(a.up)===1)f.copy(ax);else f.copy(ax);const u=a.up,fw=f.clone();orient(a.m,fw,u);a.m.updateMatrix()}else{a.m.rotation.y=Math.atan2(a.p.x,a.p.z)}
      scene.add(a.m);ENT.push(a);continue}
    if(a.t==='jar'&&gone[a.p.toArray().join()])continue;if(a.t==='seed'&&(cleared[a.tag]||SV.boss[id]))continue;
    if(a.t==='altar'&&SV.abil[a.gives])continue;
    const m=a.m=creature(shape(a.shp||a.t,SH[a.shp||a.t]));a.u=m.u;scene.add(m);m.position.copy(a.p);
    let f=card(V(.1,.05,-1),upA(a.up));if(a.yaw!=null)f=V(-Math.sin(a.yaw),0,-Math.cos(a.yaw)).negate();if(a.t==='door')f.negate();orient(m,f.negate(),a.up);
    if(a.t==='chest'){a.id=id+':'+a.r;if(SV.open[a.id]){a.done=1;a.u.uOpen.value=.8}}
    if(a.t==='door'){a.open=!a.need||SV.boss[a.need];if(!a.open)a.u.uGhost.value=.8}
    if(a.t==='lamp')LAMP[a.i]=a;ENT.push(a)}
  if(SV.boss[id])endDoor();
  for(const s of SOL)if(s.gate&&(s.open||cleared[s.gate]||SV.boss[id]))openGate(s);
  U.uDark.value=L.dark?1:0;U.uGrow.value=L.grow?1:0;mC.uniforms.uDark.value=L.dark?1:0;mC.uniforms.uPaper.value=L.paper?1:0;$('stage').classList.toggle('paper',!!L.paper);
  U.uC1.value.set(...L.c1);U.uC2.value.set(...L.c2);U.uForm.value=L.grey?900:46;U.uGrey.value=L.grey?1:0;U.uSee.value=0;
  SV.place=id;SV.lamp=lamp;save();const l=LAMP[lamp];
  const s=lamp>0&&l?[l.p.x+(l.p.x>0?-1.2:1.2),l.p.y,l.p.z+1]:L.start;place(V(...s),V(0,1,0),lamp?0:L.yaw);G.way=0;if(lamp)for(let i=0;i<L.way.length;i++)if(at(L.way[i]).distanceTo(l.p)<14)G.way=i;
  G.hp=maxHp();G.fo=maxFo();G.fade=1;G.dead=0;G.boss=null;G.goal='';dress();if(L.grey)backTo(SV.cp||0,true);if(L.w){enterWorld();lifeEnter()}A.next=0;if(!L.w)say(L.name,2.6);SV.met[id]=1;hud()}
function drop(e){if(e.pt)scene.remove(e.pt);if(e.m){scene.remove(e.m);e.m.traverse?.(o=>{if(o.material&&o.material!==mI)o.material.dispose()})}if(e.rig)e.rig.hero.visible=false}
function place(p,up,yaw){G.mant=null;G.up.copy(up);G.p.copy(p).addScaledVector(up,G.h+.02);G.v.set(0,0,0);if(yaw!=null){Qt.identity();C.yaw=yaw;Q.copy(Qt)}G.fold=null;G.flat=0;G.free=0;G.slam=0;U.uBreak.value=0;G.face.copy(fwd());C.f.copy(G.p);G.safe.p.copy(G.p);G.safe.up.copy(up);G.safe.q.copy(Qt);G.safe.yaw=C.yaw;trail.forEach(t=>t.copy(G.p));C.pit=L&&.15;G.air=0;G.dash=0}
function endDoor(){if(!L.end)return;const a={t:'door',to:'home',p:V(...L.end),up:V(0,1,0),open:true};a.m=creature(shape('door',SH.door));a.u=a.m.u;a.m.position.copy(a.p);scene.add(a.m);ENT.push(a)}

/* ---------- folding, turning ---------- */
function foldIn(){if(!SV.abil.fold||G.fold||G.dead)return;if(G.fo<1.5){FX.no();say('Rest a moment',1);return}
  let w=card(fwd(),upA(G.up));{const W=L.way[G.way]?.[4];if(W?.fold&&!SV.tips['w:'+L.id+G.way]&&!G.boss&&Math.abs(W.fold[upA(G.up)])<.5){const v=V(...W.fold);w=v.dot(fwd())<0?v.negate():v;SV.tips['w:'+L.id+G.way]=1}}if(L.w)w=foldHint()||w;G.fold=w;U.uView.value.copy(w);C.df=C.f.dot(w);G.fline=G.p.dot(w);FX.fold();G.met=1;learn('fold');pulseAt(G.p);sparks(G.p,26,9,CR,.6,0);
  if(has('paper'))for(const e of ENT)if(e.t==='foe'&&!e.dead&&flatD(e.p,G.p)<7&&Math.abs(t1.copy(e.p).sub(G.p).dot(G.up))<2.2)hitFoe(e,dmg(),V(),true)}
function foldOut(){if(!G.fold)return;SV.tips.unf=(SV.tips.unf||0)+1;const w=G.fold;G.fold=null;G.unf=w.clone();FX.unfold();C.yaw=yawOf(w);pulseAt(G.p)}
const yawOf=w=>{const l=t1.copy(w).applyQuaternion(q1.copy(Qt).invert());return Math.atan2(-l.x,-l.z)};
function turn(dir,force){if(!force)G.mant=null;if(G.tcd>0&&!force||G.dead)return false;const c=cast(G.p,dir,G.w,L.grey?22:90);if(!c&&!force){FX.no();say('Nothing there to land on',1.3);return false}
  const old=G.up.clone(),nu=dir.clone().negate();if(nu.dot(old)>.9)return false;
  const flip=nu.dot(old)<-.9,ax=flip?fwd():V().crossVectors(dir,old).normalize();if(flip){const a=card(ax,upA(old));ax.copy(a)}
  q1.setFromAxisAngle(ax,flip?Math.PI:Math.PI/2);const wantW=G.fold;Qt.premultiply(q1).normalize();
  const f=G.face.clone();G.up.copy(nu);G.ground=null;
  G.face.copy(flip?card(f,upA(nu)):old).addScaledVector(nu,-G.face.dot(nu)).normalize();
  if(wantW)C.yaw=yawOf(wantW);else if(!flip){C.yaw=yawOf(G.face);if(L.grey&&Math.abs(G.up.z)<.1)C.yt=yawOf(V(0,0,-1))}
  const e=ext(G.up,G.w,G.h);unstick(G.p,e);
  G.v.copy(dir).multiplyScalar(7);C.pit=Math.max(C.pit,L.w?.26:.52);C.drag=0;G.tcd=.45;G.turned=G.t;G.air=0;G.fell=0;G.from=G.p.clone();G.gfall=1;FX.grav();learn('grav');if(flip)learn('flip');G.shake=Math.max(G.shake,.35);pulseAt(G.p);sparks(G.p,30,8,CW,.8,3);
  for(const q of ENT){if(q.t!=='foe'||q.dead||q.p.distanceTo(G.p)>46||q.boss&&!q.awake)continue;if(q.k==='watcher'||q.k==='page'||q.k==='crease'){q.up.copy(nu);continue}
    q.up.copy(nu);q.ground=null;q.v.copy(dir).multiplyScalar(4+Math.random()*3);q.from=q.p.clone();q.st='fall';q.tm=0;q.f.copy(card(q.f,upA(nu)))}
  for(const l of LOOT)l.up=nu;return true}
function gravBtn(){if(!SV.abil.grav)return;if(G.ground||G.air<.12||G.free){if(G.free){G.free=0;for(const e of ENT)if(e.st==='float')e.st='fall'}
  // the first time, it turns the way you need to go
  const W=L.way[G.way]?.[4];if(W?.grav&&!SV.tips['w:'+L.id+G.way]&&G.up.dot(V(...W.grav))>-.5&&Math.abs(G.up.dot(V(...W.grav)))<.5&&cast(G.p,V(...W.grav),G.w,90)){SV.tips['w:'+L.id+G.way]=1;turn(V(...W.grav));return}
  {const w=turnWay(G.face);if(w==='no'){FX.no();say('Face a side wall',1.2);return}turn(w||card(G.face,upA(G.up)))}}else turn(G.up.clone())}

/* ---------- hurting and being hurt ---------- */
function hurt(n,from){if(G.inv>0||G.dead||G.dash>0||G.scene)return false;if(has('coat'))n*=2;G.hp-=n;G.inv=TOUCH?1.7:1.1;HR.u.uHurt.value=1;G.stop=.09;G.shake=.8;FX.hurt();sparks(G.p,40,8,CR,.9,1);if(from){const d=flatV(G.p,from);d.addScaledVector(G.up,-d.dot(G.up));if(d.lengthSq()<.01)d.copy(G.face).negate();d.normalize();const ok=!!cast(t3.copy(G.p).addScaledVector(d,3.4),t2.copy(G.up).negate().clone(),.1,G.h+1.5);G.v.copy(d.multiplyScalar(G.fold||ok?7:1.5)).addScaledVector(G.up,ok?4:3)}
  if(G.hp<=0){G.hp=0;G.dead=.001;SV.deaths++;G.free=0;if(G.fold)foldOut();FX.die();say('Come apart. Begin again.',2)}hud();return true}
function fellOut(){if(G.dead)return;if(L.grey){SCN.ft=(SCN.ft||[]).filter(t=>G.t-t<3);SCN.ft.push(G.t);if(SCN.ft.length>3){SCN.ft=[];backTo(SV.cp||0);return}}const s=G.safe;FX.hurt();G.fade=1;G.up.copy(s.up);G.p.copy(s.p);G.v.set(0,0,0);Qt.copy(s.q);C.yaw=s.yaw;Q.copy(Qt);C.f.copy(G.p);G.fold=null;G.free=0;G.slam=0;G.inv=1.5;G.air=0;G.gfall=0;for(const t of trail)t.copy(G.p);if(G.hp<=0){G.hp=0;G.dead=.001;SV.deaths++}hud()}
function gift(p,n,up,heal){for(let i=0;i<n;i++)LOOT.push({p:p.clone(),v:V(Math.random()-.5,Math.random()-.5,Math.random()-.5).multiplyScalar(7).addScaledVector(up,4),up:up.clone(),t:0,k:0});if(heal)LOOT.push({p:p.clone(),v:up.clone().multiplyScalar(5),up:up.clone(),t:0,k:1})}
function hitFoe(e,n,dir,sure){if(e.dead||e.inv>0||e.kneel)return;
  const vul=e.k==='page'?!!G.fold||sure:e.k==='anvil'?!e.shell:e.k==='crease'?e.see:e.k==='weight'?e.open>0:e.k==='you'?e.st!=='guard'&&!e.kneel:true;
  if(!vul){FX.clink();sparks(e.p,12,7,CA,.35,0);e.u.uHit.value=.35;G.v.addScaledVector(dir,-5);if(e.k==='you'){e.st='counter';e.tm=0}return}
  if(has('wound')&&G.hp<=2)n*=2;e.hp-=n;e.hit=.18;e.u.uHit.value=1;e.inv=.12;G.stop=Math.max(G.stop,e.hp<=0?.10:.055);G.shake=Math.max(G.shake,.3);FX.hit();sparks(e.p,LOW?14:26,10,CW,.6,1,t2.copy(dir).multiplyScalar(.7));
  if(!e.boss){e.v.addScaledVector(dir,e.k==='anvil'?2:7);if(e.st!=='fall'&&e.k!=='anvil'){e.st='rec';e.tm=.35}e.u.uWarn.value=0}
  if(e.boss)bossHit(e,n);else if(e.hp<=0)kill(e)}
function kill(e){if(e.dead)return;e.dead=.001;e.u.uWarn.value=0;FX.kill();G.kills++;if(has('cup')&&G.kills%6===0&&G.hp<maxHp()){G.hp++;hud()}
  gift(e.p,{crawler:4,watcher:5,page:6,anvil:9}[e.k]||4,e.up,Math.random()<.22||G.hp<=2&&Math.random()<.5);if(e.tag)checkTag(e.tag)}
function checkTag(t){if(cleared[t]||ENT.some(q=>q.tag===t&&!q.dead))return;
  if(WAVES[t]&&!waved[t]){waved[t]=1;G.fight=1;NEXT.push({t:1.1,tag:t});FX.boss();return}
  cleared[t]=1;for(const s of SOL)if(s.gate===t&&s.on){openGate(s);FX.open();pulseAt(V(...s.c));say('The way is open',1.6)}}
function shoot(p,v,o={}){const m=take(bolts);m.position.copy(p);m.u.uK.value.set(...(o.mine?[1,.12,.07]:[1.1,.62,.14]));m.scale.setScalar(o.s||1);BL.push({m,p:m.position,v:v.clone(),mine:o.mine,t:0,own:o.own,wave:o.wave});if(!o.mine)FX.shoot()}
function ring(p,up,r,d,k,o={}){const m=take(rings);m.position.copy(p).addScaledVector(up,.09);m.quaternion.setFromUnitVectors(t1.set(0,1,0),up);m.r=r;m.d=d;m.tele=o.tele;m.u.uK.value.set(...k);m.wave=o.wave;m.up=up.clone();m.hitd=false;return m}

/* ---------- the hero ---------- */
const SPD=8.4,GR=19,JV=8.8,IN={x:0,y:0,jump:false};
const feet=()=>V().copy(G.p).addScaledVector(G.up,-G.h);
function strike(){if(G.dead||G.scene)return;if(G.atkT<.24){G.atkBuf=.2;return}
  for(const a of ENT)if((a.t==='chest'&&!a.done||a.t==='table'||a.t==='altar'&&!a.done)&&a.p.distanceTo(feet())<2.6){use(a);return}
  G.combo=G.atkT<.75?(G.combo+1)%3:0;G.atkT=0;G.atk=1;G.hitS=new Set();learn('strike');
  let b=null,bd=5.2;for(const e of ENT){if(!(e.t==='foe'&&!e.dead||(e.t==='jar'||e.t==='seed')&&!e.dead))continue;const c=e.t==='foe'?e.p:t4.copy(e.p).addScaledVector(e.up,.6),d=flatV(c,G.p),q=d.length()-(e.r||.4);if(Math.abs(d.dot(G.up))>3)continue;const w=q+(e.t==='foe'?0:1.6)+(d.normalize().dot(G.face)<0?1.4:0);if(w<bd){bd=w;b=d.clone()}}
  if(b){b.addScaledVector(G.up,-b.dot(G.up));if(b.lengthSq()>.02)G.face.copy(b.normalize())}
  const k=b?clamp(bd,0,3)*3.2+2:3;const u=G.v.dot(G.up);G.v.copy(G.face).multiplyScalar(k).addScaledVector(G.up,Math.max(u,G.ground?0:.5));
  FX.swing(G.combo)}
function cut(){                                       // the moment the strike lands
  const r=(has('long')?3.5:2.45)+(G.combo===2?.4:0),dir=G.face;
  const m=take(arcs);m.position.copy(G.p).addScaledVector(G.up,.12);orient(m,dir,G.up);m.rotateOnAxis(t1.set(0,0,1),[.35,-.4,0][G.combo]);if(G.combo===1)m.scale.set(-1,1,1);else m.scale.set(1,1,1);m.scale.multiplyScalar(r/2.45);m.d=.26;m.u.uK.value.set(1,.10,.06);
  pulseAt(G.p);
  for(const e of ENT){if(G.hitS.has(e))continue;const foe=e.t==='foe'&&!e.dead,thing=(e.t==='jar'||e.t==='seed')&&!e.dead;if(!foe&&!thing)continue;const c=foe?e.p:t4.copy(e.p).addScaledVector(e.up,.7),d=flatV(c,G.p),l=d.length();if(l-(e.r||.45)>r)continue;d.normalize();if(l>1.1+(e.r||0)*.6&&d.dot(dir)<-.05)continue;G.hitS.add(e);
    if(foe)hitFoe(e,dmg()*(G.combo===2?1.5:1),dir);else breakIt(e)}
  for(const b of BL)if(!b.mine&&flatD(b.p,G.p)<r+.6){send(b)}
  if(G.combo===2&&has('echo'))shoot(t4.copy(G.p),t2.copy(dir).multiplyScalar(17),{mine:1,s:2,wave:1})}
function send(b){b.mine=true;b.t=0;b.m.u.uK.value.set(1,.12,.07);const o=b.own&&!b.own.dead?flatV(b.own.p,b.p).normalize():b.v.clone().normalize().negate();b.v.copy(o).multiplyScalar(22);FX.clink();sparks(b.p,14,7,CR,.4,0);G.stop=.05}
function breakIt(e){e.dead=.001;from3(e.p,()=>FX.jar());if(e.t==='jar'){gone[e.p.toArray().join()]=1;gift(t4.copy(e.p).addScaledVector(e.up,.7).clone(),2+Math.floor(Math.random()*3),e.up,Math.random()<.16)}else{gift(t4.copy(e.p).addScaledVector(e.up,1).clone(),6,e.up);pulseAt(e.p);learn('seeds');const n=ENT.filter(q=>q.tag===e.tag&&!q.dead).length;if(n)say(n+' left',1.4);checkTag(e.tag)}}
function dash(){if(G.dashCd>0||G.dead||G.scene||(!G.ground&&G.dashAir))return;const d=wish();if(d.lengthSq()>.04)G.face.copy(d.normalize());G.dash=.2;G.dashCd=.5;G.dashAir=1;FX.dash();learn('dash');sparks(G.p,18,4,CR,.5,0);
  if(has('clock')&&ENT.some(e=>e.t==='foe'&&!e.dead&&(e.u.uWarn.value>.4||e.st==='lunge')&&flatD(e.p,G.p)<6)){G.slow=.35;G.slowT=1.3;FX.slow()}
  if(has('mirror'))G.mir=.25}
function wish(){if(G.fold){const r=V().crossVectors(G.fold,G.up);return r.multiplyScalar(Math.abs(IN.x)>.15?IN.x:0)}return rgt().multiplyScalar(IN.x).addScaledVector(fwd(),IN.y)}
function jump(){G.buf=.15}
// Space, held or pressed again in the air: gravity goes away, for you and for everything else
function letGo(){G.buf=0;G.held=0;if(G.fo<1.2||G.dead){FX.no();G.slam=G.slam||0;G.buf=0;return}
  G.free=.001;FX.free();learn('free');G.shake=Math.max(G.shake,.4);pulseAt(G.p);sparks(G.p,LOW?40:90,11,CA,1.6,-1.2);
  for(const e of ENT)if(e.t==='foe'&&!e.dead&&!e.boss&&e.k!=='watcher'&&e.p.distanceTo(G.p)<40){e.st='float';e.tm=0;e.spin=Math.random()*2-1;e.v.copy(e.up).multiplyScalar(2+Math.random()*2.4);e.u.uWarn.value=0}
  for(const l of LOOT)l.v.copy(l.up).multiplyScalar(2+Math.random()*2)}
function regain(){if(!G.free)return;G.free=0;G.slam=1;FX.regain();G.shake=Math.max(G.shake,.6);
  for(const e of ENT)if(e.t==='foe'&&!e.dead&&e.st==='float'){e.st='fall';e.tm=0;e.slam=1;e.from=e.p.clone();e.v.copy(e.up).multiplyScalar(-16)}}
// hands on an edge: up first, then over. The body follows this path and nothing else moves it
function grab(u,su,wl){const s=G.wallS,T=s.c[u]*su+s.h[u]-(ga(G.p,u)*su-G.h),e=ext(G.up,G.w,G.h);if(T<.5||T>(G.ground?1.2:1.95)||G.ground&&wl<.6||G.v.dot(G.up)>7)return;
  let a=-1,bd=.2;for(let i=0;i<3;i++)if(i!==u){const d=Math.abs(Math.abs(ga(G.p,i)-s.c[i])-s.h[i]-e[i]);if(d<bd){bd=d;a=i}}if(a<0)return;const n=Math.sign(s.c[a]-ga(G.p,a)),to=G.p.clone();
  sa(to,a,s.c[a]-n*(s.h[a]-.42));sa(to,u,(s.c[u]*su+s.h[u]+G.h+.004)*su);for(let t=0;t<3;t++){const q=hitAny(to,e);if(!q)break;const h=q.c[u]*su+q.h[u];if(h-(ga(G.p,u)*su-G.h)>(G.ground?1.25:1.95))return;sa(to,u,(h+G.h+.004)*su)}const mid=G.p.clone();sa(mid,u,ga(to,u));if(hitAny(to,e)||hitAny(mid,e))return;
  const ed=G.p.clone();sa(ed,a,s.c[a]-n*(s.h[a]-.05));sa(ed,u,(s.c[u]*su+s.h[u])*su);G.face.set(0,0,0);sa(G.face,a,n);
  G.mant={k:0,d:G.ground?.26+T*.12:.30+T*.13,a:G.p.clone(),b:to,e:ed,s,c:s.c.join(),up:G.up.clone(),ax:a,u};G.v.set(0,0,0);G.ground=null;FX.land(.15);sparks(ed,5,1.5,CW,.3,.5)}
function mantle(dt){const m=G.mant;if(m.up.dot(G.up)<.9||m.c!==m.s.c.join()||G.dead){G.mant=null;return false}m.k=Math.min(1,m.k+dt/m.d);const v=ss(.08,.78,m.k),h=ss(.55,1,m.k),o=G.p.clone();
  G.p.copy(m.a);sa(G.p,m.u,mix(ga(m.a,m.u),ga(m.b,m.u),v));sa(G.p,m.ax,mix(ga(m.a,m.ax),ga(m.b,m.ax),h));G.v.copy(G.p).sub(o).divideScalar(Math.max(dt,.001)).clampLength(0,6);G.buf-=dt;G.air=.05;G.fell=0;
  if(m.k>=1){G.mant=null;G.jumps=0;G.gfall=0;G.v.copy(G.face).multiplyScalar(2);G.air=0;G.hist=0}return true}
function stepHero(dt){if(L.w&&WS.fin){IN.x=IN.y=0;G.buf=0}
  if(G.mant&&mantle(dt))return;
  G.inv-=dt;G.tcd-=dt;G.dashCd-=dt;G.buf-=dt;G.atkT+=dt;G.atkBuf-=dt;G.mir=(G.mir||0)-dt;
  const u=upA(G.up),su=ga(G.up,u),w=wish();if(w.length()>1)w.normalize();const wl=w.length();
  let vu=G.v.dot(G.up);const h=t2.copy(G.v).addScaledVector(G.up,-vu).clone();
  if(G.dash>0){G.dash-=dt;h.copy(G.face).multiplyScalar(19);vu=0;if(G.dash<=0)h.multiplyScalar(.4)}
  else{const tg0=wl*SPD,ac=(G.slip?.30:1)*(G.atkT<.22?18:G.ground?(tg0<h.length()?52:40):TOUCH?42:28),tg=t3.copy(w).multiplyScalar((G.slip?1.35:1)*SPD*(G.fold?.72:1)*(G.atkT<.22?.25:1)*(G.free?has('feather')?1.1:.68:1)).clone();const df=tg.sub(h),m=ac*dt;if(df.length()>m)df.setLength(m);h.add(df);
    if(wl>.1&&G.atkT>.2){const f=G.face,a=Math.min(1,dt*14);f.lerp(t1.copy(w).normalize(),a);if(f.lengthSq()<.05)f.copy(w);f.addScaledVector(G.up,-f.dot(G.up)).normalize()}
    if(G.free){vu+=((G.free<.5?3.4:IN.jump?2.6:.45)-vu)*Math.min(1,dt*5)}else{vu-=GR*(vu<0?1.25:1)*dt;vu=Math.max(vu,G.gfall||G.slam?-30:-24)}}
  if(G.free){G.free+=dt;G.fo-=dt*(has('second')?1.7:3.2);if(G.buf>0||G.fo<=0){G.buf=0;G.fo=Math.max(0,G.fo);regain();vu=-15}}
  else{G.chg=IN.jump&&G.held&&!G.gfall&&!G.slam&&G.fo>=1.2?(G.chg||0)+dt:0;if(!L.w)G.chg=0;else if(G.chg>.64){G.chg=0;letGo()}}
  if(!G.free&&(G.ground||G.air<.10)){if(G.buf>0){vu=JV;G.buf=0;G.air=1;G.ground=null;G.jumps=1;G.held=1;G.jv=1;G.chg=0;FX.jump();sparks(feet(),8,2.5,CW,.35,1);learn('jump');G.gfall=0}}
  else if(!G.free&&G.buf>0&&G.jumps<2&&!G.gfall&&!G.slam){vu=JV*.92;G.jumps=2;G.buf=0;G.held=1;G.chg=0;FX.jump();learn('jump2');sparks(feet(),14,4,CR,.4,0)}
  // let go early for a small jump
  if(G.jv&&G.air>.04+(G.air>=1?1:0)&&!IN.jump){if(vu>0)vu*=.52;G.jv=0}else if(vu<=0)G.jv=0;
  G.v.copy(h).addScaledVector(G.up,vu);
  if(!IN.jump&&G.buf<=.1)G.held=0;const was=G.ground,vy=vu;
  if(G.fold)moveFlat(dt,u,su);else{moveBody(G,dt,true);
    // a low step down is walked, not fallen
    if(was&&!G.ground&&!G.free&&!G.gfall&&G.jumps===0&&G.dash<=0&&G.v.dot(G.up)<=0)settle(G,u,su,ext(G.up,G.w,G.h),.52);
    // walk into something low, or just miss a ledge, and you climb it
    if(G.wallS&&(wl>.3||!G.ground)&&G.dash<=0&&!G.free&&!G.wallS.gate)grab(u,su,wl)}
  if(G.ground){if(!was&&G.air>.14){const f=clamp(-vy/18);G.land=f;FX.land(.3+f);if(f>.35){pulseAt(feet());sparks(feet(),Math.round(10+f*24),4+f*4,CW,.6,1)}
      if(G.gfall||G.slam){G.shake=Math.max(G.shake,.5);if(has('heavy')){const m=ring(feet(),G.up,6,.45,[1,.12,.07]);FX.burst();for(const e of ENT)if(e.t==='foe'&&!e.dead&&e.p.distanceTo(G.p)<6)hitFoe(e,dmg()*1.5,flatV(e.p,G.p).normalize())}}}
    G.air=0;G.jumps=0;G.dashAir=0;G.gfall=0;G.slam=0;G.fell=0;if(G.free&&G.free>.3)regain();
    G.hist+=dt;if(G.hist>.35&&!G.fold&&!G.ground.gate){const s=G.ground;let ok=true;for(let a=0;a<3;a++)if(a!==u&&Math.abs(ga(G.p,a)-s.c[a])>s.h[a]-.9)ok=false;if(ok&&!s.dyn){G.hist=0;G.safe.p.copy(G.p);G.safe.up.copy(G.up);G.safe.q.copy(Qt);G.safe.yaw=C.yaw}}}
  else{G.air+=dt;if(vu<0&&!G.free){if(cast(G.p,t1.copy(G.up).negate().clone(),G.w,90))G.fell=0;else G.fell=(G.fell||0)+dt;if(G.fell>(G.fold?.5:.75)||G.air>9)fellOut()}}
  if(G.atk&&G.atkT>.07){G.atk=0;cut()}if(G.atkBuf>0&&G.atkT>=.24)strike();
  // the fold costs a held breath
  if(G.free);else if(G.fold){G.fo-=dt;if(G.fo<=0&&(G.ground||G.fo<-1.5)){foldOut();G.fo=0}}else if(G.fo<maxFo())G.fo=Math.min(maxFo(),G.fo+dt*3.2)}
// flat, every floor in line with you is the same floor. Your real depth follows whatever you stand on
function moveFlat(dt,u,su){const w=upA(G.fold),r=3-u-w,e=ext(G.up,G.w,G.h),p=G.p;G.ground=null;
  const deps=(s,ft)=>{const o=ga(p,w),lim=Math.max(0,s.h[w]-G.w-.05);return s.c[w]+clamp(o-s.c[w],-lim,lim)};
  const top=s=>s.c[u]*su+s.h[u];
  const seat=(np,ft,lo,hi,mg=G.w*.5)=>{let best=null,bd=1e9;const od=ga(p,w),ou=ga(p,u);for(const s of SOL){if(!live(s)||s.hid)continue;const T=top(s);if(T<lo||T>hi||Math.abs(np-s.c[r])>s.h[r]+mg)continue;const d=deps(s);if(L.w&&!s.way&&Math.abs(d-G.fline)>15)continue;const c=Math.abs(d-od)+Math.abs(T-ft)*6-(s.way?100:0);if(c>=bd)continue;t1.copy(p);sa(t1,r,np);sa(t1,w,d);sa(t1,u,(T+G.h+.004)*su);if(hitAny(t1,e))continue;bd=c;best={s,d,T}}return best};
  const n=Math.max(1,Math.ceil(G.v.length()*dt/.3));dt/=n;
  for(let i=0;i<n;i++){const ft=ga(p,u)*su-G.h,vr=ga(G.v,r);let vu=ga(G.v,u)*su;
    if(vr){const o=ga(p,r),np=o+vr*dt;sa(p,r,np);if(hitAny(p,e)){sa(p,r,o);const s=seat(np,ft,ft-.35,ft+(L.w?.72:.5),L.w?G.w+.03:G.w*.5);if(s){sa(p,r,np);sa(p,w,s.d);sa(p,u,(s.T+G.h+.004)*su)}else{ // in the air, slip past at another depth
          sa(G.v,r,0)}}}
    const f0=ga(p,u)*su-G.h,f1=f0+vu*dt;if(vu<=0){const s=seat(ga(p,r),f0,f1-.02,f0+.8);if(s){sa(p,w,s.d);sa(p,u,(s.T+G.h+.004)*su);sa(G.v,u,0);G.ground=s.s;continue}
      sa(p,u,(f1+G.h)*su);if(hitAny(p,e)){sa(p,u,(f0+G.h)*su);if(hitAny(p,e)===null){sa(G.v,u,0);G.ground=hitAny(t1.copy(p).addScaledVector(G.up,-.06),e)||null}}}
    else{const o=ga(p,u);sa(p,u,(f1+G.h)*su);if(hitAny(p,e)){sa(p,u,o);sa(G.v,u,0)}}}}
