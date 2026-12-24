/* ---------- the corridor that comes back ---------- */
// what this room remembers: lamps lit, laps run, and everything you did on the last lap
const RM={lit:{},lap:0,mark:0,base:0,rec:[],echo:null,et:0,rt:0,q:0,open:0,sit:0,stuck:0,gt:{}};
const roomReset=()=>Object.assign(RM,{lit:{},lap:0,mark:0,base:0,rec:[],echo:null,et:0,rt:0,q:0,open:0,sit:0,stuck:0,gt:{},ring:1.2,held:{},sawp1:0});
Object.assign(SH,{
  lit:()=>SH.lamp(),
  plate:()=>{const L=[[0,.05,0,2.2,.10,2.2]];for(let i=0;i<4;i++){const a=i*1.571;L.push([Math.cos(a)*1.2,.09,Math.sin(a)*1.2,i%2?1.9:.14,.18,i%2?.14:1.9])}L.push([0,.12,0,.5,.06,.5,1]);return L},
  grav:()=>SH.altar(),keep:()=>[[0,0,0,.5,.7,.04,1],[0,0,.03,.62,.82,.03]],far:()=>[[0,-50,0,.01,.01,.01]],exit:()=>[[0,-50,0,.01,.01,.01]],
  arch:()=>{const L=[];for(let q=0;q<5;q++){const w=2.1+q*.26,h=4+q*.30,z=q*.34;for(const s of[-1,1])L.push([s*w,h/2,z,.17,h,.22]);L.push([0,h,z,w*2+.17,.17,.22])}return L}});
let ECH=null;const EP=V(),EF=V(0,0,-1);let epOn=false,eph=0;
const near3=(a,b)=>{const d=t1.copy(a).sub(b);if(G.fold)d.addScaledVector(G.fold,-d.dot(G.fold));return d.length()};
// distance that does not care which copy of the corridor a thing is in
const loopD=(a,b)=>{const l=L.len;let z=a.z-b.z;z-=Math.round(z/l)*l;return Math.hypot(a.x-b.x,a.y-b.y,z)};
const nLit=()=>L.need.filter(k=>RM.lit[k]).length;
function lightUp(k,p){if(RM.lit[k])return;RM.lit[k]=1;RM.stuck=0;G.shake=.35;pulseAt(p);sparks(t4.copy(p).add(t3.set(0,2.3,0)).clone(),50,6,CW,1.2,-.3);FX.chord(.06,1);const n=nLit();if(n<L.need.length)say(`${n} of ${L.need.length}`,1.6);else{RM.open=1;FX.find();say('The way out is open',2.6);for(const a of ENT)if(a.t==='arch')pulseAt(a.p)}}
function stepRoom(a,dt){if(L.w)return stepWorldThing(a,dt);
  if(L.grey&&stepGreyThing(a))return true;if(a.cp!=null){a.u.uGhost.value=(SV.cp||0)>=a.cp?0:.7;return true}
  if(a.t==='lit'){const on=a.on||RM.lit[a.key],ft=feet();a.u.uGhost.value+=((on?0:.82)-a.u.uGhost.value)*Math.min(1,dt*5);a.u.uHit.value+=((on?.22:0)-a.u.uHit.value)*Math.min(1,dt*3);
    a.u.uWarn.value=on?0:.34+.3*Math.sin(G.t*3);
    if(!on&&near3(a.p,ft)<2.3&&(G.ground||G.fold)){if(a.both){const w=epOn&&loopD(a.p,EP)<3;if(w)lightUp(a.key,a.p);else if(!a.sd){a.sd=1;FX.no();say('Not alone',1.6)}}else lightUp(a.key,a.p)}else if(a.sd&&near3(a.p,ft)>4)a.sd=0;return true}
  if(a.t==='plate'){const p=RM.held[a.key];a.u.uHit.value+=((p?.8:0)-a.u.uHit.value)*Math.min(1,dt*9);a.m.position.y=a.p.y-(p?.05:0);return true}
  if(a.t==='arch'){{const q=(a.p.z-G.p.z)*-Math.sign(camF.z||-1);a.m.visible=G.fold||!(q>.5&&q<16)}a.u.uGhost.value+=((RM.open?0:.7)-a.u.uGhost.value)*Math.min(1,dt*3);a.u.uHit.value=RM.open?.25+.15*Math.sin(G.t*4):0;
    if(RM.open&&!G.go&&!G.fold&&Math.abs(G.p.z-a.p.z)<.7&&Math.abs(G.p.x)<L.need.length*2){G.go={to:L.next,t:0};FX.chord(.07,0)}return true}
  return false}
function shift(dz){for(const v of[G.p,C.f,G.safe.p,...trail])v.z+=dz;for(const p of U.uPul.value)p.z+=dz;for(const m of[...rings,...arcs])if(m.visible)m.position.z+=dz;for(let i=0;i<SPN;i++)spk.p[i*4+2]+=dz;spG.attributes.aP.needsUpdate=true;RM.base-=dz}
function lapDone(dir){RM.lap++;RM.stuck++;RM.mark-=dir*L.len;RM.echo=RM.rec.length>30?RM.rec:RM.echo;RM.rec=[];RM.rt=0;RM.et=0;RM.q=0;FX.ring();G.shake=Math.max(G.shake,.4);if(!RM.open)say(L.laps[Math.min(RM.lap-1,L.laps.length-1)],2.4)}
function stepLoop(dt){
  if(L.w)return stepWorld(dt);if(L.grey)return stepGrey(dt);if(!L.len)return;const l=L.len;
  if(!G.fold&&!G.go){if(G.p.z<-l)shift(l);else if(G.p.z>0)shift(-l);
    const o=G.p.z+RM.base;if(o-RM.mark<=-l)lapDone(1);else if(o-RM.mark>=l)lapDone(-1)}
  if(RM.ring>0&&(RM.ring-=dt)<=0){FX.ring();if(L.gives&&!SV.abil[L.gives]){SV.abil[L.gives]=1;save();hud();toast('You can fold the world','Depth disappears. What lines up, touches.');FX.chord(.07,0)}}
  if(L.id==='r2'&&!RM.lit.pic&&SV.pics.includes(9))lightUp('pic',feet());
  // remember, and repeat
  RM.rt+=dt;while(RM.rt>=.05){RM.rt-=.05;if(RM.rec.length<2400&&!G.fold)RM.rec.push([G.p.x,G.p.y-G.h,G.p.z+RM.base,G.face.x,G.face.z,G.ground?0:1])}
  const E=RM.echo,sh=E&&(L.echo||RM.lap>=2);epOn=!!sh;if(sh){RM.et+=dt;let i=RM.et*20;if(i>=E.length-1){RM.et=0;i=0}const k=Math.floor(i),f=i-k,a=E[k],b=E[Math.min(k+1,E.length-1)];const ox=EP.x,oz=EP.z;
    EP.set(mix(a[0],b[0],f),mix(a[1],b[1],f),mix(a[2],b[2],f)-RM.base);EP.z-=Math.round((EP.z-G.p.z)/l)*l;EF.set(a[3],0,a[4]);const sp=k+1<E.length?Math.hypot(b[0]-a[0],b[2]-a[2])*20:0;
    if(!ECH)ECH=makeRig(true);ECH.hero.visible=true;ECH.hero.position.copy(EP);orient(ECH.hero,EF.lengthSq()>.1?EF:t2.set(0,0,-1),t4.set(0,1,0));ECH.u.uSt.value=L.fig;ECH.u.uBreak.value=.12+.5*Math.max(0,1-RM.et*2);ECH.u.uRun.value=clamp(sp/8);eph+=sp*dt*1.55;pose(ECH,{ph:eph,mv:clamp(sp/7),air:a[5],atk:9,combo:0,land:0,free:0},dt)}
  else if(ECH)ECH.hero.visible=false;
  // plates and the doors they hold
  for(const a of ENT)if(a.t==='plate'&&Math.abs(a.p.z+l/2)<l/2+.1){const me=!G.fold&&G.ground&&loopD(a.p,feet())<1.5,it=epOn&&loopD(a.p,EP)<1.5;const was=RM.held[a.key];RM.held[a.key]=(me?1:0)+(it?2:0);if(it&&a.key==='p1')RM.sawp1=1;if(!was&&RM.held[a.key]){FX.lock();pulseAt(a.p)}}
  if(L.id==='r3'){const h=RM.held;const want={v1:!!h.p1,v2:RM.gt.v2||!!(h.p2&&h.p3)};if(want.v2&&!RM.gt.v2){RM.gt.v2=1;say('The left door stays open',2)}
    for(const s of SOL)if(s.gate&&want[s.gate]!==!s.on){if(want[s.gate]){openGate(s);if(Math.abs(s.c[2]+l/2)<l/2)FX.open()}else if(Math.abs(G.p.x-s.c[0])>1.2||Math.abs(G.p.z-s.c[2])>4.6){
        // never lock someone in
        if(!(Math.abs(G.p.x)>5&&Math.abs(G.p.z-s.c[2])<4.6&&Math.sign(G.p.x)===Math.sign(s.c[0])))shutGate(s)}}}}
// what to do now
function goal(){if(L.w)return goalW();if(L.grey)return greyGoal();if(!L.need)return{t:''};if(RM.open)return{t:'The way out is open. Run',p:ENT.filter(a=>a.t==='arch'&&a.p.z<G.p.z-1).sort((a,b)=>b.p.z-a.p.z)[0]?.p};
  const n=nLit(),h=RM.stuck>=2&&L.hint?.(),t=h||L.todo(n);let p=null;
  // after going round without finding anything, the thread shows the nearest one
  if(RM.stuck>=2){const c=ENT.filter(a=>(a.t==='lit'&&!a.on&&!RM.lit[a.key]||a.t==='pic')).sort((a,b)=>a.p.distanceTo(G.p)-b.p.distanceTo(G.p));let q=c[0];if(L.id==='r2'){const k=!RM.lit.a?'a':!RM.lit.pic?'pic':'b';q=c.find(a=>a.key===k||a.t===k)||q}if(L.id==='r3'){const k=!RM.lit.a?(epOn&&RM.sawp1?'a':'p1'):!RM.lit.b?'p3':'c';q=ENT.filter(a=>a.key===k).sort((a,b)=>a.p.distanceTo(G.p)-b.p.distanceTo(G.p))[0]}p=q?.p}
  return{t,p}}
function theEnd(){const g=L.grey;SV.done=1;SV.place='w';SV.cp=0;save();G.on=false;enter('w');openMenu(g?'gend':'end')}
