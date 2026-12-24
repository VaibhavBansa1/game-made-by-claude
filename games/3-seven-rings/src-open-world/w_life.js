/* ---------- what lives in the land ----------
   Things that were in his way before he ran, and things he left behind. Groups wait in every place
   and come back each time a piece of home goes up: the closer he is to answering, the less it wants him to.
   Letting go of gravity (hold Space) works everywhere, and it is what lifts the heavy things off what he lost. */
Object.assign(RELIC,{long:['Long thread','Your strike reaches much further.'],second:['Long breath','Gravity stays gone for twice as long.'],heavy:['Heavy landing','Coming down hard bursts everything near you.'],
  paper:['Paper cut','Folding the world cuts everything in line with you.'],mirror:['Mirror','Dashing through a bolt sends it back.'],clock:['Slow clock','Dodge at the last moment and time slows down.'],
  magnet:['Magnet','Shards come to you from far away.'],wound:['Open wound','Hit twice as hard when you have two threads or fewer.'],cup:['Warm cup','Every sixth thing you break mends one thread.'],
  echo:['Echo','Your third strike throws a wave.'],coat:['Glass coat','Hit harder, but every hit on you counts double.'],feather:['Feather','You drift much faster while gravity is gone.']});
const LF={nest:[],pile:[],lift:0,top:0,dyn:[],boss:[],t:0,free:0,duel:0};
const loc=(i,x,z)=>V(RC[i].x+x,0,RC[i].z+z),spk1=(i,r,o=0)=>V(DIR[i].x*r-DIR[i].z*o,0,DIR[i].z*r+DIR[i].x*o),midr=(k,r=RR0,o=0)=>{const a=(k-.5)*Math.PI*2/NR+o/r;return V(Math.sin(a)*r,0,-Math.cos(a)*r)};
// between the places, on the ring: two of them are waited for by something bigger
const AR=[{k:'crease',id:'crease',name:'The one with no sides',gives:'echo',p:midr(2)},{k:'weight',id:'weight',name:'What you will not put down',gives:'heavy',p:midr(3)}];
for(const a of AR)FLATS.push({x:a.p.x,z:a.p.z,r:15,h:0});FLATS.push({x:0,z:-29,r:11,h:0});for(const k of[1,4,5])FLATS.push({x:midr(k).x,z:midr(k).z,r:12,h:0});
{const w=[];for(const f of FLATS.slice(-6)){f.h=0;for(let i=0;i<=NR;i++){rw(f.x,f.z,w)}let h=0;for(let i=0;i<=NR;i++)h+=w[i]*RH[i];f.h=Math.hypot(f.x,f.z)<40?0:h}}
AR.forEach((a,i)=>a.p.y=FLATS[FLATS.length-6+i].h);
const NEST=[ // where, who
 [spk1(1,72),['crawler']],[spk1(1,118),['crawler','crawler']],[loc(1,33,12),['watcher','crawler']],[loc(1,-34,16),['crawler','page']],
 [spk1(2,116),['crawler','crawler']],[loc(2,-29,14),['anvil','crawler']],[loc(2,24,24),['anvil','watcher']],
 [spk1(3,116),['watcher']],[loc(3,-6,-26),['crawler','crawler']],[loc(3,14,18),['watcher','crawler']],
 [spk1(4,116),['page']],[loc(4,-26,18),['page','page']],[loc(4,28,-20),['watcher','page']],
 [spk1(5,112),['crawler','watcher']],[spk1(5,176,10),['anvil','crawler']],[spk1(5,190,-14),['watcher']],
 [midr(4,RR0,21),['crawler','crawler','crawler','watcher']],[midr(5,RR0,21),['page','page','watcher']]];
// heavy things. What is under them can only be reached when nothing weighs anything
const PILES=[[spk1(1,31,5),''],[loc(1,-30,-6),'magnet'],[spk1(1,96,3),''],[loc(2,-24,-20),'feather'],[loc(2,30,2),''],[loc(3,28,-20),'clock'],[loc(3,-30,14),''],[loc(4,-30,-6),'mirror'],[loc(4,12,30),''],[loc(5,24,10),'second'],[loc(5,-22,-16),''],[midr(1,RR0,17),''],[spk1(3,56,4),''],[spk1(4,84,3),''],[spk1(5,84,3),''],[spk1(2,84,3),'']];
// up where only someone without weight can go
const HIGH=[[loc(1,44,-6),'long'],[loc(2,-42,-4),'cup'],[loc(3,40,24),'wound'],[loc(4,-44,24),'paper'],[loc(5,-30,30),'coat']];
const LAMPS=[spk1(1,40,-5),spk1(1,130,-6),spk1(2,130,-6),spk1(3,130,-6),spk1(4,130,-6),spk1(5,130,-6)];
const JARS=[[1,-14,28],[1,18,27],[1,30,-10],[2,-20,4],[2,4,24],[2,26,-14],[3,6,-24],[3,-28,0],[3,20,22],[4,-8,-26],[4,26,8],[4,-20,24],[5,10,20],[5,-18,8],[5,24,-6]];
SH.pile=()=>{const L=[[0,.35,0,1.1,.5,1.1,1,.4,.7]];for(let i=0;i<26;i++){const y=.35+R0(i*3)*2.3,q=1.25*(1-y*.14);L.push([(R0(i)-.5)*2*q,y,(R0(i+40)-.5)*2*q,.7+R0(i+7)*1.0,.5+R0(i+8)*.8,.7+R0(i+9)*1.0,3])}return L};
SH.shade=()=>{const L=[[0,1.0,0,2.2,.12,1.1],[0,1.12,0,.34,.14,.34,1]];for(const a of[-.95,.95])for(const b of[-.42,.42])L.push([a,.5,b,.10,1,.10]);for(const a of[-1.3,1.3])L.push([a,1.4,.75,.12,2.8,.12]);L.push([0,2.75,.75,2.8,.16,.3]);for(let i=0;i<5;i++)L.push([-1+i*.5,2.45-R0(i)*.2,.75,.05,.5+R0(i+4)*.4,.05]);return L};
// the height you would stand at
function topAt(x,z,max=1e9){const C=LAND.cs,L0=LAND.cells.get(Math.floor(x/C)*4096+Math.floor(z/C))||[];const g=ground(x,z,rw(x,z,[]));let b=null;for(const s of L0)if(Math.abs(x-s.c[0])<=s.h[0]+.01&&Math.abs(z-s.c[2])<=s.h[2]+.01){const t=s.c[1]+s.h[1];if(t<g+Math.min(max,3)&&(b===null||t>b))b=t}return b}
// the widest level spot near a point
function spot(p,r=.9){for(let k=0;k<40;k++){const a=k*2.4,d=Math.sqrt(k)*.9,x=p.x+Math.cos(a)*d,z=p.z+Math.sin(a)*d,h=topAt(x,z);if(h===null)continue;let ok=true;for(const[u,v]of[[r,0],[-r,0],[0,r],[0,-r]]){const q=topAt(x+u,z+v);if(q===null||Math.abs(q-h)>.45)ok=false}if(ok)return V(x,h,z)}const h=topAt(p.x,p.z);return h===null?null:V(p.x,h,p.z)}
BUILD.push(()=>{ // walls to drop the heavy one from, and shelves in the sky
  {const p=AR[1].p,n=V(p.x,0,p.z).normalize();for(const s of[-1,1])for(let q=-1;q<2;q++){const x=p.x+n.x*s*19-n.z*q*9,z=p.z+n.z*s*19+n.x*q*9;built(x,p.y+(s>0?11:6)-3,z,9,s>0?28:18,9,{min:2.4})}}
  {const p=AR[0].p;for(let i=0;i<10;i++){const a=i*.628+.3;if(Math.abs(Math.sin(a*2))<.2)continue;const h=3+R()*9;blk(p.x+Math.cos(a)*19,p.y+h/2-1,p.z+Math.sin(a)*19,RR(.8,2),h,RR(.8,2))}}
  for(const h of HIGH){const p=h[0];p.y=ground(p.x,p.z,rw(p.x,p.z,[]))+9.6;built(p.x,p.y-.6,p.z,6,1.2,6,{min:1.2});for(let i=0;i<14;i++){const s=RR(.4,1.5);blk(p.x+RR(-3,3),p.y-1.2-R()*3.4,p.z+RR(-3,3),s,s*RR(.8,2.4),s)}}});
const nestMul=()=>$('calm')?1:1;
function lifeBuild(){const s=SW();s.kl||=[];s.pl||=[];LF.nest=NEST.map(([p,k],i)=>({i,p:spot(p)||p,k,on:0}));LF.dyn=[];LF.lift=0;LF.boss=[];BO=null;
  for(const[i,p]of LAMPS.entries()){const q=spot(p);if(q)put('lamp',q.x,q.y,q.z,{i})}
  for(const[i,p]of LAMPS.entries())if(i){const q=spot(V(p.x-DIR[i].z*-4,0,p.z+DIR[i].x*-4),1.2);if(q)put('table',q.x,q.y,q.z,{yaw:Math.atan2(-DIR[i].x,-DIR[i].z),shp:'shade'})}
  for(const[p,r]of HIGH)put('chest',p.x,p.y,p.z,{r,yaw:0});
  for(const[i,x,z]of JARS){const q=spot(loc(i,x,z),.5);if(q)put('jar',q.x,q.y,q.z)}
  PILES.forEach(([p,r],i)=>{if(s.pl.includes(i))return;const q=spot(p,1.4);if(q)put('pile',q.x,q.y,q.z,{i,r,st:0,y0:q.y,yaw:i*1.3})})}
{const b=PLACES.w.build;PLACES.w.build=function(){b.call(this);lifeBuild()}}
const pileSol=a=>a.sol={c:[a.p.x,a.p.y+1.35,a.p.z],h:[1.35,1.35,1.35],r:-1e9,dyn:1,pile:a};
function lifeEnter(){LF.dyn=[];LF.free=0;for(const a of ENT)if(a.t==='pile'){a.u.uShow.value=1;LF.dyn.push(pileSol(a))}feelEnter();bridgeEnter();if(G.hp<maxHp())G.hp=maxHp();$('boss').classList.remove('on')}
const isFar=e=>{const C=LAND.cs,n=G.boss?2:1;return Math.abs(Math.floor(e.p.x/C)-Math.floor(G.p.x/C))>n||Math.abs(Math.floor(e.p.z/C)-Math.floor(G.p.z/C))>n};
// put back on his feet at the last lamp. What he mended stays mended
function reviveW(){G.dead=0;G.hp=maxHp();G.fo=maxFo();G.panic=0;U.uBreak.value=0;for(const b of BL)b.t=99;const l=LAMP[SW().st>=2||SV.lamp===5&&SW().got.includes(5)?0:SV.lamp]||LAMP[SV.lamp],p=WS.fall?G.safe.p.clone().setY(G.safe.p.y-G.h):l?V(l.p.x+DIR[1].z*0+1.4,l.p.y,l.p.z+1.2):V(0,.05,-9);const h=topAt(p.x,p.z);if(h!==null)p.y=h;G.p.copy(p);solids(true);place(V(p.x,p.y+.05,p.z),V(0,1,0),C.yaw);solids(true);G.inv=1.5;G.fade=1;
  feelCalm();for(const n of LF.nest)if(n.on)nestOff(n);if(BO){BO.max=Math.max(12,BO.max*.88);bossSleep(BO);BO.hp=Math.min(BO.hp,BO.max)}say('You come back together where the light was.',2.6);hud()}
function nestOff(n){n.on=0;for(const e of ENT)if(e.tag==='n'+n.i&&!e.dead){drop(e);e.gone=1}}
function bossSleep(e){e.awake=0;G.boss=null;$('boss').classList.remove('on');e.p.copy(e.c);if(e.k!=='crease')e.p.addScaledVector(e.up.set(0,1,0),e.h+.05);e.v.set(0,0,0);e.st=e.k==='you'?'idle':'rest';e.tm=0;e.tg=null;if(e.k!=='you')e.hp=Math.max(e.hp,e.max*.5)}
function lifeHas(a){return a.t==='foe'}
const lifePieces=()=>SW().got.length;
function stepLife(dt){const s=SW(),p=G.p;LF.t+=dt;
  // groups near you wake, far ones are put away
  if((LF.nt=(LF.nt||0)-dt)<0){LF.nt=.4;if(s.st>=1&&!WS.fin&&!tutOn())for(const n of LF.nest){const d=Math.hypot(n.p.x-p.x,n.p.z-p.z),k=s.kl.includes(n.i);if(!n.on&&!k&&d<62&&d>14&&!(WS.fall&&n.i>12)){n.on=1;const N=n.k.slice(0,s.got.length===0&&n.i>1?1+(n.k.length>1):9);N.forEach((k,j)=>{const a=j*2.2+n.i,q=spot(V(n.p.x+Math.cos(a)*(N.length>1?3.2:0),0,n.p.z+Math.sin(a)*(N.length>1?3.2:0)))||n.p;spawnFoe(k,V(q.x,q.y+(k==='watcher'?4.4:.05),q.z),V(0,1,0),'n'+n.i)})}
      else if(n.on&&d>95)nestOff(n);else if(n.on&&!ENT.some(e=>e.tag==='n'+n.i&&!e.dead)){n.on=0;s.kl.push(n.i);save();if(!SV.met.nest){SV.met.nest=1;say('Quiet again.',1.6)}}}
    // the ones that are waited for
    for(const a of AR){if((s.bs||[]).includes(a.id)||s.got.length<1)continue;const d=Math.hypot(a.p.x-p.x,a.p.z-p.z);if(d<74&&!BO){spawnBoss({t:'boss',k:a.k,id:a.id,name:a.name,gives:a.gives,p:a.p.clone(),up:V(0,1,0)});}}
    if(s.st>=2&&!WS.fall&&!s.duel&&!BO&&!WS.lift&&Math.hypot(p.x,p.z)<74){spawnBoss({t:'boss',k:'you',id:'you',name:'The one who followed you',p:V(0,0,-29),up:V(0,1,0)});BO.p.y=BO.h+.05;BO.hp=BO.max=TOUCH?24:32}
    if(BO&&(BO.dead||BO.gone||BO.done)){if(BO.dead>1||BO.done)BO=null}else if(BO){const d=Math.hypot(BO.c.x-p.x,BO.c.z-p.z);if(BO.awake&&d>38&&!BO.kneel)bossSleep(BO);if(d>100&&!BO.awake){drop(BO);BO.gone=1;ENT=ENT.filter(e=>e!==BO);BO=null}}
    for(const a of ENT){if(!a.m||a.t==='foe')continue;if(a.t==='jar'||a.t==='chest'||a.t==='lamp'||a.t==='table'||a.t==='pile'||a.t==='slab'||a.t==='seat')a.m.visible=Math.hypot(a.p.x-p.x,a.p.z-p.z)<120}}
  const ink=WS.w[0]+WS.w[4]>.5?2:1;if(ECH)ECH.u.uInk.value=WS.fin?1:ink;if(INK)INK.u.uInk.value=2;
  feel(dt);for(const a of ENT)if(a.t==='slab')stepSlab(a,dt);
  // the heavy things
  const F=G.free>0;for(const a of ENT)if(a.t==='pile'){a.v||=0;const d=Math.hypot(a.p.x-p.x,a.p.z-p.z);
    if(a.st===0){a.u.uHit.value=d<16?.10+.10*Math.sin(G.t*3):0;if(F&&d<18){a.st=1;a.v=1.2;LF.dyn=LF.dyn.filter(q=>q!==a.sol);solids(true);const o=a.p.clone().setY(a.y0+.5);FX.open();gift(o,a.r?6:9,V(0,1,0),true);sparks(o,40,6,CW,1.4,-.6);if(a.r&&!SV.relics.includes(a.r)){const r=a.r;setTimeout(()=>{if(L.w)gainRelic(r)},900)}s.pl.push(a.i);save()}}
    else if(a.st===1){if(F){a.v+=(2.2-a.v)*Math.min(1,dt*2);a.p.y+=a.v*dt;a.m.rotation.x+=dt*.22;a.m.rotation.z+=dt*.15;if(a.p.y>a.y0+7)a.v=0}else{a.st=2;a.v=-14}}
    else if(a.st===2){a.v-=40*dt;a.p.y+=a.v*dt;if(a.p.y<=a.y0){a.p.y=a.y0;a.st=3;a.dead=.001;from3(a.p,()=>FX.crash());G.shake=Math.max(G.shake,.7);crackAt(a.p.x,a.p.y,a.p.z,1);sparks(a.p,50,9,CW,1,1);ring(a.p,V(0,1,0),5.5,.4,CW);for(const e of ENT)if(e.t==='foe'&&!e.dead&&e.p.distanceTo(a.p)<5.5)hitFoe(e,4,flatV(e.p,a.p).normalize(),true);if(Math.hypot(d,p.y-a.p.y)<1.9)hurt(1,a.p)}}
    a.m.position.copy(a.p);if(a.dead){a.dead+=dt*1.4;a.u.uDie.value=Math.min(1,a.dead);if(a.dead>1){drop(a);a.gone=1}}}
  // no weight anywhere: the ground itself comes loose around you
  LF.lift+=((F?1:0)-LF.lift)*(1-Math.exp(-dt*(F?1.5:16)));WU.uLift.value=LF.lift;
  if(F)LF.free+=dt;else if(LF.free){const T=LF.free;LF.free=0;LF.slam=T;if(BO&&BO.k==='weight'&&BO.lifted){BO.st='fall';BO.from=BO.p.clone().addScaledVector(BO.up,8);BO.v.set(0,-16,0);BO.lifted=0}}
  if(F&&BO&&BO.k==='weight'&&BO.awake&&BO.p.distanceTo(p)<24){BO.lifted=1;BO.open=0;BO.st='float';BO.v.set(0,0,0);BO.p.y+=dt*2.1;BO.u.uWarn.value=0}
  if(LF.slam&&G.ground){const T=LF.slam;LF.slam=0;if(T>.35){const k=clamp(T/2.5),f=feet();ring(f,G.up,6+5*k,.55,CW);crackAt(p.x,p.y-G.h,p.z,1);G.shake=Math.max(G.shake,.7);FX.crash();for(const e of ENT)if(e.t==='foe'&&!e.dead&&!e.boss&&e.p.distanceTo(p)<5+5*k)hitFoe(e,1+dmg()*k*2,flatV(e.p,p).normalize(),e.k!=='page');for(const e of ENT)if(e.t==='jar'&&!e.dead&&e.p.distanceTo(f)<6)breakIt(e)}}}
// a boss of the land falls
function lifeBossDown(e){const s=SW();(s.bs||=[]).push(e.boss.id);save()}
// he kneels, you sit, and then there is only the phone
function finaleW(e){const s=SW();s.duel=1;e.done=1;e.awake=0;save();FX.chord(.09,0);for(let i=0;i<3;i++)pulseAt(G.p,i*.4);say('You sit down beside yourself. He was only ever afraid.',4.2);e.fadeOut=.001;ENT=ENT.filter(q=>q!==e);LF.gone=e}
function lifeAfter(dt){const e=LF.gone;if(!e)return;e.fadeOut+=dt*.45;const r=e.rig;r.u.uBreak.value=e.fadeOut*2;if(e.fadeOut>1){r.hero.visible=false;LF.gone=null}}
