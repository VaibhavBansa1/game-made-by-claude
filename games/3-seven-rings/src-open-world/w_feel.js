/* ---------- what it does to him ----------
   Lean: arrow keys, or tipping the phone. The world tips, he is heavy and is dragged that way, and so is everything loose.
   Shake: hold X, or shake the phone hard. The world comes apart and he comes down in another part of it.
   Panic: sharp turns, being hit, being chased and forcing his way up all feed it. Past a point the view may close in to his own eyes. Standing still calms him. */
const BOARD=[ // blocks that only slide when the world leans, or when gravity turns, and stop only when something stops them
 {k:1,w:[[1,0],[1,3]],s:[3,2],t:[2,4]},{k:4,w:[[2,2],[4,3]],s:[0,4],t:[3,0]},{k:5,w:[[1,0],[2,4]],s:[2,0],t:[4,1]}],BS=2.6;
BOARD.forEach((b,i)=>{b.i=i;b.c=midr(b.k);const f=FLATS.find(f=>Math.hypot(f.x-b.c.x,f.z-b.c.z)<.1);b.c.y=f?f.h:0;b.at=(x,z)=>V(b.c.x+(x-2)*BS,b.c.y,b.c.z+(z-2)*BS)});
SH.slab=()=>{const L=[[0,.95,0,2.05,1.6,2.05]];for(let i=0;i<26;i++){const f=i%4,a=(R0(i)-.5)*1.7,y=.25+R0(i+30)*1.4,s=.95+R0(i+9)*.12;L.push([f<2?(f?1:-1)*s:a,y,f<2?a:(f>2?1:-1)*s,.3+R0(i+5)*.5,.25+R0(i+6)*.5,.3+R0(i+7)*.5,3])}L.push([0,1.8,0,.7,.1,.7,1]);return L};
SH.seat=()=>{const L=[];for(const s of[-1,1])L.push([s*1.15,.04,0,.10,.10,2.4,1],[0,.04,s*1.15,2.4,.10,.10,1]);for(const s of[-1,1])for(const q of[-1,1])L.push([s*.75,.03,q*.75,.35,.06,.35]);return L};
BUILD.push(()=>{for(const b of BOARD){const H=BS*2.5+.35,c=b.c;for(const s of[-1,1]){built(c.x+s*H,c.y+.3,c.z,.6,1.3,H*2+.6,{min:.9});built(c.x,c.y+.3,c.z+s*H,H*2-.6,1.3,.6,{min:.9})}for(const[x,z]of b.w){const p=b.at(x,z);built(p.x,p.y+1,p.z,2.1,3.2,2.1,{min:.8})}}});
{const f=PLACES.w.build;PLACES.w.build=function(){f.call(this);const s=SW();s.sb||=[];LF.slab=[];for(const b of BOARD){const d=s.sb.includes(b.i),p=b.at(...(d?b.t:b.s)),q=b.at(...b.t);put('seat',q.x,q.y,q.z,{b,yaw:0});put('slab',p.x,p.y,p.z,{b,x:d?b.t[0]:b.s[0],z:d?b.t[1]:b.s[1],ok:d,yaw:0})}}}
function feelEnter(){Object.assign(G,{panic:0,fpOn:false,fpv:0,fpT:0,fpC:4,roll:0,lx:0,ly:0,slip:0,slT:0,xT:0,xC:0});FE.did={};FE.i=0;FE.t=0;for(const a of ENT)if(a.t==='slab'){a.u.uShow.value=1;a.sol={c:[a.p.x,a.p.y+.9,a.p.z],h:[1.1,.9,1.1],r:-1e9,dyn:1};LF.dyn.push(a.sol)}solids(true)}
const FE={did:{},i:0,t:0,hb:0,px:0,py:0};
const free5=(b,x,z)=>x>=0&&z>=0&&x<5&&z<5&&!b.w.some(w=>w[0]===x&&w[1]===z);
function stepSlab(a,dt){const p=G.p,b=a.b,d=Math.hypot(a.p.x-p.x,a.p.z-p.z),m=a.mv;
  if(a.ok){a.u.uHit.value=.18+.08*Math.sin(G.t*2);return}
  if(!m){let dx=0,dz=0;const inB=Math.max(Math.abs(b.c.x-p.x),Math.abs(b.c.z-p.z))<12;
    if(d<24){if(G.up.y<.5&&G.gfall!==2){dx=-Math.round(G.up.x);dz=-Math.round(G.up.z)}
      else if(inB&&Math.hypot(G.lx,G.ly)>.6){const w=t1.copy(rgt()).multiplyScalar(G.lx).addScaledVector(fwd(),G.ly);if(Math.abs(w.x)>Math.abs(w.z))dx=Math.sign(w.x);else dz=Math.sign(w.z)}
      else if(G.wallS===a.sol&&G.ground&&Math.hypot(IN.x,IN.y)>.4&&p.y-G.h<a.p.y+.6){a.ps=(a.ps||0)+dt;if(a.ps>.28){const x=a.p.x-p.x,z=a.p.z-p.z;if(Math.abs(x)>Math.abs(z))dx=Math.sign(x);else dz=Math.sign(z);a.ps=0}}else a.ps=0}
    a.u.uHit.value=d<14?.08+.08*Math.sin(G.t*3):0;
    if((dx||dz)&&free5(b,a.x+dx,a.z+dz)){let x=a.x,z=a.z;while(free5(b,x+dx,z+dz)){x+=dx;z+=dz}a.mv={x,z,dx,dz,v:0};FX.grind()}return}
  const q=b.at(m.x,m.z);m.v=Math.min(13,m.v+dt*26);const l=Math.hypot(q.x-a.p.x,q.z-a.p.z),s=Math.min(l,m.v*dt);a.p.x+=m.dx*s;a.p.z+=m.dz*s;a.sol.c[0]=a.p.x;a.sol.c[2]=a.p.z;
  // it shoves him along, never through him
  if(!G.mant&&hitOne(G.p,ext(G.up,G.w,G.h),a.sol)){const o=G.p.clone();G.p.x+=m.dx*(s+.03);G.p.z+=m.dz*(s+.03);if(SOL.some(z=>z!==a.sol&&live(z)&&hitOne(G.p,ext(G.up,G.w,G.h),z))){G.p.copy(o);G.p.y=a.p.y+1.82+G.h}}
  if(l<=s+.001){a.p.set(q.x,a.p.y,q.z);a.sol.c[0]=q.x;a.sol.c[2]=q.z;a.x=m.x;a.z=m.z;a.mv=null;FX.lock();G.shake=Math.max(G.shake,.35);crackAt(q.x,q.y,q.z,0);sparks(q,18,5,CW,.6,1);
    if(a.x===b.t[0]&&a.z===b.t[1]){a.ok=true;SW().sb.push(b.i);if(SV.up.hp<4)SV.up.hp++;G.hp=maxHp();save();hud();FX.find();FX.open();pulseAt(a.p);gift(a.p.clone().setY(a.p.y+2.2),12,V(0,1,0),true);sparks(a.p,70,8,CW,1.4,-.5);toast('Another thread','It fits. You can take one more hit.')}}
  a.m.position.copy(a.p)}
const hitOne=(p,e,s)=>{for(let i=0;i<3;i++)if(Math.abs(ga(p,i)-s.c[i])>=s.h[i]+e[i]-.001)return false;return true};
/* ---------- leaning ---------- */
function lean(dt){let x=0,y=0;if(MO.on){x=MO.tr;y=MO.tf}if(L.w){x+=(K.ArrowRight?1:0)-(K.ArrowLeft?1:0);y+=(K.ArrowUp?1:0)-(K.ArrowDown?1:0)}if(G.botL){x=G.botL[0];y=G.botL[1]}const l=Math.hypot(x,y);if(l>1){x/=l;y/=l}if(!G.on||G.dead||G.scene)x=y=0;const k=1-Math.exp(-dt*5);G.lx=(G.lx||0)+(x-(G.lx||0))*k;G.ly=(G.ly||0)+(y-(G.ly||0))*k;if(Math.abs(G.lx)<.01)G.lx=0;if(Math.abs(G.ly)<.01)G.ly=0}
/* ---------- hold X, or shake it hard ---------- */
function shatterW(){const s=SW();G.xT=0;if(G.dead||G.boss||WS.fall||WS.fin||WS.look>0||WS.lift||s.st!==1||G.scene||G.xC>0||!L.w){FX.no();say('It holds, for now.',1.4);return false}
  G.xC=8;FE.did.shake=1;for(let i=0;i<4;i++)crackAt(G.p.x+RRm(-7,7),G.p.y,G.p.z+RRm(-7,7),1);FX.boss();G.shake=1;U.uBreak.value=.8;
  if(G.hp<=1){G.inv=0;G.dash=0;hurt(9);return true}
  if(G.fold)foldOut();G.free=0;G.mant=null;for(const n of LF.nest)if(n.on)nestOff(n);const o=[1,2,3,4,5].filter(i=>i!==WS.reg),i=o[Math.random()*o.length|0];
  const t=spk1(i,132,3);G.p.copy(t);G.p.y=60;solids(true);const q=spot(t)||t;G.p.copy(q);solids(true);place(V(q.x,q.y+24,q.z),V(0,1,0),Math.atan2(-DIR[i].x,-DIR[i].z));solids(true);G.safe.p.copy(q);G.safe.p.y+=G.h+.05;G.hp--;G.inv=2.5;G.fade=1;G.shake=1;hud();WS.path.length=0;
  WS.q=[];say('It all comes apart. You come down somewhere else.',3);return true}
/* ---------- panic ---------- */
function feel(dt){if(!L.w)return;const l=Math.hypot(IN.x,IN.y),calm=$('calm').checked,safe=FE.i<TUT.length&&!SV.tut;
  G.xC=Math.max(0,(G.xC||0)-dt);if(K.KeyX&&G.on){G.xT+=dt;G.shake=Math.max(G.shake,.25+G.xT*.5);WS.gl=Math.max(WS.gl,G.xT*.6);if(G.xT>.8){K.KeyX=0;shatterW()}}else G.xT=0;
  // sharp turns, one after another
  const a=Math.hypot(FE.px,FE.py);if(l>.4&&a>.4&&(IN.x*FE.px+IN.y*FE.py)/(l*a)<-.1){G.panic+=.10;FE.px=IN.x;FE.py=IN.y}const k=Math.min(1,dt*6);FE.px+=(IN.x-FE.px)*k;FE.py+=(IN.y-FE.py)*k;
  if(G.hp<FE.hp)G.panic+=.26;FE.hp=G.hp;if(G.mant&&!FE.mt)G.panic+=.035;FE.mt=!!G.mant;if(WS.fall===1)G.panic+=.085*dt;if(G.slip)G.panic+=.09*dt;
  let n=0;for(const e of ENT)if(e.t==='foe'&&!e.dead&&!e.kneel&&e.st!=='idle'&&e.st!=='float'&&e.st!=='rest'&&e.p.distanceTo(G.p)<9)n++;if(n)G.panic+=(.05+.025*n)*dt;
  const still=l<.1&&G.ground;G.panic=clamp(G.panic-(still?.30:.06)*dt);if(safe||calm||G.dead||G.scene||WS.fin||WS.look>0){G.fpOn=false;if(safe||calm)G.panic=Math.min(G.panic,.5)}
  else if(!G.fpOn){G.fpC-=dt;if(G.panic>.6&&G.fpC<=0&&!G.fold&&!G.free&&!G.gfall&&G.up.y>.9){G.roll-=dt;if(G.roll<=0){G.roll=1.4;if(Math.random()<.22+(G.panic-.6)*.9){G.fpOn=true;G.fpT=0;FX.gasp();if(!SV.met.fp){SV.met.fp=1;save();WS.q=[];say('Panic. Stand still and it passes.',2.6)}}}}}
  else{G.fpT+=dt;if(G.fpT>1.5&&G.panic<.3||G.fpT>10||G.fold||G.gfall||G.free){G.fpOn=false;G.fpC=14;G.panic=Math.min(G.panic,.4)}}
  if(G.panic>.42||G.fpOn){FE.hb-=dt;if(FE.hb<=0){FE.hb=mix(1.0,.44,clamp((G.panic-.4)/.6));FX.beat(clamp((G.panic-.3)*1.5))}}
  if(G.fpv>.5&&l<.1)G.face.lerp(t1.copy(fwd()),Math.min(1,dt*8)).normalize();
  // leaning too long, too far: his feet go
  const q=Math.hypot(G.lx,G.ly);G.slT=q>.82&&G.ground?G.slT+dt:Math.max(0,G.slT-dt*3);G.slip=G.slT>.5?1:0;if(q>.7)FE.did.lean=1;
  if(q>.5&&G.on){const w=t3.copy(rgt()).multiplyScalar(G.lx).addScaledVector(fwd(),G.ly).clone();for(const e of ENT)if(e.t==='foe'&&!e.dead&&!e.boss&&e.k!=='watcher'&&e.ground&&e.p.distanceTo(G.p)<34){const o=e.p.clone();e.p.addScaledVector(w,dt*4.6*q);if(hitAny(e.p,ext(e.up,e.w,e.h)))e.p.copy(o);else e.tm=Math.min(e.tm,e.st==='go'?.3:e.tm)}}
  tut(dt)}
/* ---------- one move at a time, where nothing can hurt him ---------- */
const TUT=[['look','Mouse drag','Right thumb','Look around'],['walk','WASD','Left thumb','Run'],['jump','Space','Jump','Tap for a jump'],['jump2','Space, Space','Jump, Jump','Press again in the air to go higher'],['dash','Shift','Dash','A burst of speed'],['strike','J or click','Strike','Strike'],['free','Hold Space','Hold Jump','Keep holding until the ring closes. Gravity lets go'],['slam','Space','Jump','Press again. Everything comes down'],['lean','Arrow keys','Tip the phone','Lean the world. You slide, and so does everything loose']];
function tutOn(){const s=SW();return L.w&&s.st===1&&!SV.tut&&s.got.length===0&&!WS.fin&&WS.look<=0}
function tut(dt){if(!tutOn())return;if(Math.hypot(G.p.x,G.p.z)>47){SV.tut=1;save();return}G.inv=Math.max(G.inv,.0);G.hp=maxHp();if(Math.hypot(IN.x,IN.y)>.5&&G.v.length()>4)FE.w=(FE.w||0)+dt;if(FE.w>.8)FE.did.walk=1;if(FE.fr&&!G.free&&G.ground){FE.did.slam=1}FE.fr=G.free>0||FE.fr&&!G.ground;
  const T=TUT[FE.i];if(!T)return;if(T[0]==='lean'&&TOUCH&&!MO.on)FE.did.lean=1;FE.t+=dt;if(FE.did[T[0]]){FE.dn=(FE.dn||0)+dt;if(FE.dn>.55){FE.dn=0;FE.i++;FE.t=0;const N=TUT[FE.i];if(N&&N[0]!=='slam')delete FE.did[N[0]];if(!N){SV.tut=1;save();toast('That is all he can do','The first piece is behind the walls.');FX.chord(.06,0);pulseAt(G.p)}}else if(FE.dn-dt<=0){FX.light();pulseAt(G.p)}}}
function tutTip(){if(!tutOn())return null;const T=TUT[FE.i];return T?[T[0],T[1],T[2],T[3]+`<small>${FE.i+1} of ${TUT.length}. Nothing can hurt you here</small>`]:null}
function feelCalm(){G.panic=0;G.fpOn=false;G.lx=G.ly=0;G.slT=G.slip=0}
