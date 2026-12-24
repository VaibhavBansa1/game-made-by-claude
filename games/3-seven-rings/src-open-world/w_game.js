/* ---------- the story, played in the land ----------
   The phone rang at home and he ran, and home broke. Its five pieces lie in five places, and each place
   is a way he found not to answer: walls, letting it grow over, lights off, painting it blank, breaking it.
   A phone still rings in every one of them. Home, five calls, home again: seven rings. */
const DIR=RC.map(c=>V(c.x/RR0,0,c.z/RR0));
const T3=V(RC[3].x,0,RC[3].z),SPOT=[[-22,-12],[24,2],[-2,26]].map(([x,z])=>V(T3.x+x,0,T3.z+z));
const P5=V(DIR[5].x*212,0,DIR[5].z*212);
const PLC=[null,
 {n:'The walls',piece:'the front wall',a:'You put up walls.',m:'“It is me. You put up walls. I can hear you behind them.”'},
 {n:'The overgrown place',piece:'the back wall',a:'You let it all grow over.',m:'“It is me again. You let it grow over so you would not see it.”'},
 {n:'The dark',piece:'the window wall',a:'You turned off the lights.',m:'“I know you are home. You only turned off the lights.”'},
 {n:'The blank page',piece:'the far wall',a:'You painted over everything.',m:'“You told everyone that nothing happened.”'},
 {n:'The break',piece:'the roof',a:'You broke it so it would stop.',m:'“You broke it so it would stop ringing. It did not stop.”'}];
const VOICE=['You know this voice.','It sounds tired. So are you.','It knows things only you know.','It breathes when you breathe.','It is your own voice.'];
const PICS=[[1,-31,-34,[0,0,1]],[3,58,-150,[0,0,1]],[4,150,30,[1,0,0]],[6,-60,-150,[1,0,0]],[7,-150,40,[0,0,1]],[8,30,44,[1,0,0]],[10,-34,28,[0,0,1]],[11,178,-92,[1,0,0]],[5,-178,-96,[0,0,1]]],WP=[[0,-16,-8,[0,0,1]],[2,17,-2,[1,0,0]],[9,2,20,[0,0,1]]];
FLATS.push({x:0,z:0,r:15,h:0},{x:RC[1].x,z:RC[1].z,r:25,h:RH[1]},{x:RC[2].x,z:RC[2].z,r:19,h:RH[2]},{x:P5.x,z:P5.z,r:9,h:RH[5]});
for(const s of SPOT)FLATS.push({x:s.x,z:s.z,r:5,h:RH[3]});for(const[,x,z]of WP)FLATS.push({x:RC[4].x+x,z:RC[4].z+z,r:7,h:RH[4]});for(const p of PICS)FLATS.push({x:p[1],z:p[2],r:4.5,h:0,pic:1});
{const w=[];for(const f of FLATS)if(f.pic){f.h=0;const F2=FLATS.splice(0);rw(f.x,f.z,w);f.h=ground(f.x,f.z,w);FLATS.push(...F2)}}
const WS={st:0,t:0,q:[],ring:.6,spot:0,look:0,fin:0,fall:0,path:[],lag:0,ck:4,cki:0,gl:0,w:[1,0,0,0,0,0],reg:0,seen:{},homeW:[],hint:0,dp:V(),dsh:0,big:0};
const SW=()=>SV.w||={st:0,got:[],p:null};
const STAIR=[];
BUILD.push(()=>{ // the stair that only holds together from one side
  const c=RC[1];let y=RH[1];const rise=[.65,.6,.6,1.3,.6,.6,.6,1.3,.6,.6,.6,.6],zs=[2,-13,9,-9,15,-15,7,-8,14,-13,10,-4];
  rise.forEach((r,i)=>{y+=r;const x=c.x-15.5+i*2.75,z=c.z+zs[i];STAIR.push(V(x,y,z));built(x,y-.5,z,2.7,1,3.4,{min:1.1,way:1});for(let q=0;q<3;q++)blk(x+RR(-1,1),y-1.4-R()*2.4,z+RR(-1.2,1.2),RR(.5,1.3),RR(.8,3),RR(.5,1.3))});
  const X=c.x+20.5;built(X,y+.4-7,c.z-2,8,14,9,{min:2.2,way:1});STAIR.top=V(X+1,y+.4,c.z-2);
  // three great walls behind it: what the place is
  for(const[x,z,w,h]of[[-24,-34,16,34],[2,-40,24,52],[28,-33,14,40]])for(let q=0;q<5;q++){const k=RR(.6,1),H=h*RR(.55,1.1);const bx=c.x+x+RR(-.4,.4)*w,bz=c.z+z+RR(-3,3),bw=w*k*.7,bd=RR(4,8);blk(bx,H/2-4,bz,bw,H+8,bd,0,1);lsolid(bx,H/2-4,bz,bw,H+8,bd,{big:1})}
  // the column that has to be walked up
  const g=RC[2],gx=g.x+4;built(gx,RH[2]+15,g.z,11,34,12,{min:2.4,big:1});TOW.x=gx-5.5;TOW.y=RH[2]+27;TOW.z=g.z;
  for(const[y2,z2,h2]of[[6,-3.4,1.1],[11,2.8,1.6],[17,-1.5,1.2],[21.5,3.6,1]])built(TOW.x-h2/2+.2,RH[2]+y2,g.z+z2,h2+.4,2.4,4.6,{min:1});
  for(let i=0;i<46;i++){const a=R()*6.283,r=RR(9,17),H=RR(3,36)*(1-r/26),x=gx+5+Math.cos(a)*r,z=g.z+Math.sin(a)*r;if(x<gx+4&&Math.abs(z-g.z)<9)continue;blk(x,RH[2]+H/2-3,z,3.2,H+6,3.2,1,1);lsolid(x,RH[2]+H/2-3,z,2.8,H+6,2.8)}
  // home: one room, four walls and half a roof
  built(0,-.2,.5,13.4,.44,12.4,{min:1.5});HOMEB()});
const TOW=V();
function HOMEB(){const W=(x,y,z,w,h,d)=>{const C=split3([x-w/2,y-h/2,z-d/2,x+w/2,y+h/2,z+d/2],.95,[]);for(const c of C)blk((c[0]+c[3])/2,(c[1]+c[4])/2,(c[2]+c[5])/2,c[3]-c[0]-.01,c[4]-c[1]-.01,c[5]-c[2]-.01,0,4);WS.homeW.push({c:[x,y,z],h:[w/2,h/2,d/2]})};
  W(-6.4,2.3,.5,.8,4.6,12.6);W(6.4,2.3,.5,.8,4.6,12.6);W(0,2.3,6.4,12,4.6,.8);W(-3.75,2.3,-5.4,4.5,4.6,.8);W(3.75,2.3,-5.4,4.5,4.6,.8);W(0,3.9,-5.4,3,1.4,.8);W(-3.4,4.95,3.4,7.6,.7,6.8);W(4.4,4.95,.4,4.8,.7,12.6);
  const T=(x,y,z,w,h,d)=>built(x,y,z,w,h,d,{one:1});T(-3.3,.95,-1.5,2.2,.12,1.4);for(const a of[-4.3,-2.3])for(const b of[-2.1,-.9])T(a,.45,b,.12,.9,.12);T(-1.2,.46,-.1,.55,.08,.55);T(-.96,.82,-.1,.07,.65,.55);T(4.7,.25,-2.6,2,.5,3.2);T(4.7,.6,-3.7,1.5,.2,.6);T(5.5,1.2,2.6,1,2.4,2.2)}
SH.phone=()=>{const L=[[0,.45,0,.62,.9,.62],[0,.95,0,.86,.10,.86],[0,1.08,0,.50,.16,.36],[0,1.24,0,.62,.10,.16,1],[-.27,1.18,0,.12,.12,.18],[.27,1.18,0,.12,.12,.18],[0,1.09,.19,.22,.12,.03,1]];return L};
SH.phoneH=()=>[[0,1.09,0,.50,.16,.36],[0,1.25,0,.62,.10,.16,1],[-.27,1.19,0,.12,.12,.18],[.27,1.19,0,.12,.12,.18],[0,1.10,.19,.22,.12,.03,1]];
SH.part=()=>{const L=[];for(let i=0;i<5;i++)for(let j=0;j<4;j++)L.push([(i-2)*.44,(j-1.5)*.44,(R0(i*7+j)-.5)*.16,.42,.42,.2+R0(i+j*5)*.16]);return L};
const phoneAt=(k,p,up=[0,1,0])=>put('phone',p.x,p.y,p.z,{k,up,yaw:0});
PLACES.w={name:'Seven Rings',w:1,fig:0,c1:[.2,.26,.32],c2:[.86,.92,.96],song:5,st:'box',start:[2,.03,3.4],yaw:.12,way:[],end:null,bend:0,tips:[],
 build(){if(!LAND.ready){makeLand();solids(true)}const s=SW(),g=s.got;phoneAt(0,V(-3.3,0,-1.5));
   if(!g.includes(1))phoneAt(1,STAIR.top);if(!g.includes(2))phoneAt(2,V(TOW.x,TOW.y,TOW.z),[-1,0,0]);if(!g.includes(3))phoneAt(3,V(SPOT[0].x,RH[3],SPOT[0].z));if(!g.includes(5))phoneAt(5,V(P5.x,RH[5],P5.z));
   const gy=(x,z)=>ground(x,z,rw(x,z,[]))-.05;for(const[i,x,z,ax]of PICS)put('pic',x,gy(x,z),z,{i,ax});
   if(!g.includes(4)){for(const[i,x,z,ax]of WP)put('pic',RC[4].x+x,RH[4]-.05,RC[4].z+z,{i,ax,wp:1});}}};
const inkA=o=>{o.traverse(m=>{if(m.material)m.material.blendEquation=THREE.ReverseSubtractEquation})};
function enterWorld(){const s=SW();if(!LAND.ready)makeLand();if(!SU.uCt.value)SU.uCt.value=conc();ren.setClearColor(0,1);SV.abil={fold:1,grav:1};
  Object.assign(WS,{q:[],ring:.6,spot:0,look:0,fin:0,fall:0,path:[],lag:0,ck:5,gl:0,seen:s.seen||={},hint:0,dsh:0,big:0});for(let i=0;i<5;i++)WU.uSeg.value[i]=s.got.includes(i+1)?1:0;WU.uFallR.value=s.got.includes(5)?128:1e4;WU.uFallD.value.set(DIR[5].x,DIR[5].z);WU.uFr.value=1;WU.uBirth.value=WS.bi=s.st>=1&&s.st<3?1:0;U.uForm.value=26;
  for(const m of LAND.mesh)m.visible=true;skyM.visible=rift.visible=true;HOME=s.st===0||s.st>=3?WS.homeW:[];
  for(const a of ENT){if(a.wp)inkA(a.m);if(a.t==='phone')dressPhone(a)}
  if(s.p&&s.st>0){G.p.set(...s.p);G.p.y+=.05;solids(true);place(V(s.p[0],s.p[1]-G.h+.05,s.p[2]),V(0,1,0),s.y||0)}solids(true);WS.path=[]}
function dressPhone(a){a.home=a.k===0;if(a.m)drop(a);const m=a.m=creature(a.home?shape('phoneH',SH.phoneH):shape('phone',SH.phone));a.u=m.u;scene.add(m);m.position.copy(a.p);if(a.home)m.rotation.y=.4;else{a.pt=creature(shape('part',SH.part));scene.add(a.pt);a.u2=a.pt.u}orientP(a)}
function orientP(a){if(a.home)return;const f=a.up.y>.5?t2.set(a.p.x,0,a.p.z).multiplyScalar(-1):t2.set(0,1,0);f.addScaledVector(a.up,-f.dot(a.up)).normalize();if(f.lengthSq()<.1)f.set(0,0,1);orient(a.m,f.clone().negate(),a.up)}
function leaveWorld(){for(const m of LAND.mesh)m.visible=false;for(const m of SHAFT)m.visible=false;skyM.visible=rift.visible=false;thr.u.uPp.value=0;thr.material.blendEquation=THREE.AddEquation;HOME=[];U.uForm.value=46}
const talk=(...L)=>{WS.q.push(...L)};
const crackAt=(x,y,z,big)=>{WU.uCk.value[WS.cki++%4].set(x,y,z,U.uT.value);WS.gl=Math.max(WS.gl,big?.9:.5);if($('calm').checked)WS.gl*=.2;G.shake=Math.max(G.shake,big?.8:.42);if(big)FX.crash();else{burst(240,.5,.32,60);burst(2600,.12,.14,400,0,3)}};
const ringV=v=>{if(!AC||v<.03)return;for(let r=0;r<2;r++)for(let i=0;i<14;i++)voice('sine',i%2?1245:1480,now()+r*.62+i*.032,.002,.10,.05*v,A.out,{wet:.8,fm:2.76,fa:.5,fd:.05})};
function breakHome(){const s=SW();s.st=1;for(const a of ENT)if(a.home)a.sd=1;save();WS.look=5;HOME=[];solids(true);FX.crash();FX.boss();G.shake=1;WS.big=1.2;for(let i=0;i<4;i++)crackAt((i%2?1:-1)*3,0,(i>1?1:-1)*4,1);for(let i=0;i<4;i++)pulseAt(V(0,1,0));talk(['You ran, and home broke behind you.',3.4],['Its pieces fell in five places. Each one is a way you found not to answer.',5],['Bring them back.',2.6])}
function answerCall(a){const s=SW(),k=a.k;if(s.got.includes(k))return;s.got.push(k);const n=s.got.length;s.kl=(s.kl||[]).filter(i=>Math.hypot(LF.nest[i].p.x-G.p.x,LF.nest[i].p.z-G.p.z)<75);a.dead=.001;scene.remove(a.pt);if(G.fold)foldOut();FX.find();pulseAt(a.p);sparks(t4.copy(a.p).addScaledVector(a.up,2).clone(),90,9,CW,1.6,-.6);WS.q=[];talk([PLC[k].m,4.6],[VOICE[n-1],3.2]);WS.lift=k;WS.liftT=k===5?0:-4.4;if((n===2||n===4)&&k!==5)SKY.q=17;if(n===5)s.st=2;
  if(k===5){WS.fall=1;WU.uFallR.value=262;FX.boss();talk(['It is coming down. Run home.',2.6])}if(k===2)WS.down=5;s.p=null;save();hud()}
const mark3=V();
// the way on foot: out along a spoke, or round the ring. The thread and the marker follow it
function route(to){const x=G.p.x,z=G.p.z,r=Math.hypot(x,z),q=mark3.copy(to).clone();if(Math.hypot(to.x-x,to.z-z)<58)return q;const an=(a,b)=>Math.atan2(a,-b),A=an(x,z),B=Math.hypot(to.x,to.z)<20?null:an(to.x,to.z),pt=(a,R)=>V(Math.sin(a)*R,G.p.y,-Math.cos(a)*R),st=Math.PI*2/NR,sp=Math.round(A/st)*st,off=Math.abs(A-sp)*r,wd=v=>Math.atan2(Math.sin(v),Math.cos(v));
  if(B===null)return r<60?q:off<20||r<130?pt(sp,Math.max(36,r-24)):pt(A+Math.sign(wd(sp-A))*24/r,RR0);
  // the broken place is gone once its roof is taken: go round, never across it
  const G5=SW().got.includes(5)&&!WS.fall,A5=an(RC[5].x,RC[5].z);let k=wd(B-A);if(G5&&r>=56&&r<154&&off<20&&Math.abs(wd(sp-A5))<.1)return pt(sp,off>8?r-6:Math.max(34,r-24));if(G5&&r>=118){const m=wd(A5-A);if(Math.sign(m)===Math.sign(k)&&Math.abs(m)<Math.abs(k))k=k>0?k-Math.PI*2:k+Math.PI*2}if(r<56)return Math.abs(k)*r>12?pt(B,40):pt(B,r+24);if(Math.abs(k)*r<20&&r<142)return pt(B,r+24);if(r<118||r<154&&off<20)return pt(sp,r+(off>8?6:24));return pt(A+Math.sign(k)*Math.min(Math.abs(k),24/RR0),RR0)}
function goalW(){const s=SW();if(WS.fin||WS.look>0)return{t:''};if(s.st===0)return{t:'The phone is ringing',p:mark3.set(-3.3,0,-1.5).clone()};
  if(s.st>=2&&!WS.fall&&!s.duel&&BO&&BO.k==='you'&&Math.hypot(G.p.x,G.p.z)<70)return{t:BO.kneel?'Go to him, and stay':BO.awake?'He knows everything you know':'He is waiting outside the house',p:BO.p.clone()};
  if(G.boss)return{t:G.boss.k==='crease'?'Fold the world while you face it. Then it can be hurt':G.boss.k==='weight'?'Let go of gravity, then slam it down to crack it':G.boss.boss.name,p:G.boss.p.clone()};
  if(s.st>=2)return{t:WS.fall?'Run':'Home is whole again. Go and answer the phone',p:Math.hypot(G.p.x,G.p.z)<34?V(-3.3,0,-1.5):route(V(0,0,0))};if(WS.fall)return{t:'Run home',p:route(V(0,0,0))};
  // the nearest call you have not taken, unless you are already walking into another
  let b=0,bd=1e9;for(let i=1;i<=5;i++)if(!s.got.includes(i)){const d=Math.hypot(G.p.x-RC[i].x,G.p.z-RC[i].z)-(i===WS.tg?34:0)-(s.got.length===0&&i===1&&Math.hypot(G.p.x,G.p.z)<70?60:0);if(d<bd){bd=d;b=i}}WS.tg=b;const P=PLC[b],n=s.got.length,near0=Math.hypot(G.p.x-RC[b].x,G.p.z-RC[b].z)<62;
  const ph=ENT.find(a=>a.t==='phone'&&a.k===b&&!a.dead);
  if(near0){if(b===1){const up=G.p.y>RH[1]+2||G.fold;return{t:'Climb to the phone. The stair is only whole when the world is flat',p:up?STAIR.top.clone():STAIR[0].clone().add(t1.set(-2.5,-.4,0))}}if(b===2)return{t:'The phone is on the wall. Make the wall your floor',p:G.up.x<-.5?ph?.p.clone():V(TOW.x-3,RH[2],TOW.z)};if(b===3)return{t:'Follow the ringing'};
    if(b===4){if(ph)return{t:'It was a phone. Answer it',p:ph.p.clone()};const L0=ENT.filter(e=>e.wp&&!e.gone).sort((p,q)=>p.p.distanceTo(G.p)-q.p.distanceTo(G.p));return{t:`Fold the world to see what was painted over, ${3-L0.length} of 3`,p:L0[0]?.p.clone()}}if(b===5&&ph)return{t:'Take the roof',p:ph.p.clone()}}
  return{t:`Bring back ${P.piece}. ${n} of 5 are home`,p:route(b===1?STAIR[0]:b===2?mark3.set(TOW.x-3,0,TOW.z):b===3?RC[3]:ph?ph.p:RC[b])}}
function tipW(){const s=SW();if(WS.look>0||WS.fin)return null;if(!(SV.met.walk>1.2))return['walk','WASD','Left thumb','Run'];if(!SV.tips.look)return['look','Mouse drag','Right thumb','Look around'];if(s.st&&!SV.tips.jump)return['jump','Space','Jump','Jump. Again in the air to go higher'];
  const r=Math.hypot(G.p.x-RC[WS.tg||0].x,G.p.z-RC[WS.tg||0].z);if(s.st===1&&!G.fold){if(WS.tg===1&&r<27&&G.p.y<RH[1]+7)return['f1','E','Fold','Flatten the world. The steps line up'];if(WS.tg===2&&r<20&&G.up.y>.5)return['g1','Q','Gravity','Face the tall wall. It becomes the floor'];
    if(WS.tg===4){const a=ENT.find(e=>e.wp&&!e.gone&&e.p.distanceTo(G.p)<9);if(a)return['f4','E','Fold','Look at it from the right side, then fold']}
    const a=ENT.find(e=>e.t==='pic'&&!e.wp&&!e.gone&&e.p.distanceTo(G.p)<7);if(a)return['f5','E','Fold','Something you lost. Fold to see it whole']}
  if(s.st){const f=ENT.some(e=>e.t==='foe'&&!e.dead&&e.p.distanceTo(G.p)<11||e.t==='jar'&&e.p.distanceTo(G.p)<4);if(f&&!SV.tips.strike)return['strike','J or click','Strike','Strike'];const pl=ENT.some(e=>e.t==='pile'&&e.st===0&&e.p.distanceTo(G.p)<9);if(pl&&(SV.tips.free||0)<1)return['free','Hold Space','Hold Jump','Let go of gravity. Heavy things lift'];if(!SV.tips.free&&s.got.length&&G.ground)return['free','Hold Space','Hold Jump','Let go of gravity. Press again to slam it back']}
  {const q=ENT.find(e=>e.t==='slab'&&!e.ok&&Math.hypot(e.b.c.x-G.p.x,e.b.c.z-G.p.z)<11);if(q&&!G.boss)return['slab','Arrow keys',MO.on?'Tip the phone':'Walk','Lean the world, or push. The block slides until something stops it. Bring it to the lit square'.replace(TOUCH&&!MO.on?'Lean the world, or push. ':'~',TOUCH&&!MO.on?'Push the block. ':'~').replace(TOUCH&&!MO.on?'The block':'~',TOUCH&&!MO.on?'It':'~')]}
  if(s.st&&!SV.tips.dash&&(WS.fall||SV.tips.jump&&Math.hypot(G.p.x,G.p.z)>50))return['dash','Shift','Dash','A burst of speed'];return null}
// folding looks along the side that matters here
const foldHint=()=>{const f=fwd();const S=v=>v.dot(f)<0?v.negate():v;if(G.up.y<.5)return null;if(Math.hypot(G.p.x-RC[1].x,G.p.z-RC[1].z)<32)return V(0,0,f.z>0?1:-1);const a=ENT.filter(e=>e.t==='pic'&&!e.gone&&e.p.distanceTo(G.p)<8)[0];return a&&Math.abs(a.ax.dot(f))>.6?S(a.ax.clone()):null};
function stepWorldThing(a,dt){if(a.t!=='phone')return false;const s=SW();
  if(a.dead){a.dead+=dt*1.6;a.u.uDie.value=Math.min(1,a.dead);if(a.dead>1){drop(a);a.gone=1}return true}
  const ft=feet(),d=flatD(a.p,ft),rg=(WS.ringT||0)<1.3;a.u.uHit.value=rg&&(!a.home||s.st!==1)?.25+.25*Math.sin(G.t*50):0;
  if(a.pt){a.pt.position.copy(a.p).addScaledVector(a.up,2.7+Math.sin(G.t*1.1)*.15);a.pt.quaternion.setFromUnitVectors(t1.set(0,1,0),a.up);a.pt.rotateY(G.t*.5);a.u2.uOpen.value=0;a.u2.uHit.value=.05}
  if(a.home){if(s.st===0&&d<2.3){talk(['You know who it is. You cannot answer.',2.2]);WS.run=1.7;s.st=.5}else if(s.st>=2&&!WS.fall&&d<2.4&&!WS.fin&&s.duel)WS.fin=.001;else if(s.st===1&&d<2.4&&!a.sd){a.sd=1;say('Not yet. Home is still in pieces.',2.4)}else if(d>6)a.sd=0;return true}
  if(a.k===3&&d<3&&WS.spot<2&&!a.mv){a.mv=1;WS.spot++;FX.lock();sparks(t4.copy(a.p).setY(a.p.y+1).clone(),40,6,CW,1,-.3);const q=SPOT[WS.spot];a.p.set(q.x,RH[3],q.z);a.m.position.copy(a.p);WS.ringT=-1;say(WS.spot===1?'It stops. Then it rings somewhere else.':'Once more. It cannot go far.',2.6);setTimeout(()=>a.mv=0,300);return true}
  if(d<(G.fold?1.6:2)&&!G.dead&&!G.mant)answerCall(a);return true}
const lines3=[[.17,.20,.23],[.125,.275,.365],[.095,.265,.208],[.004,.005,.007],[1.55,1.50,1.38],[.190,.150,.325]],K1=[[.26,.32,.38],[.13,.40,.62],[.06,.42,.25],[.17,.185,.21],[.16,.19,.24],[.38,.28,.62]],K2=[[.86,.92,.96],[.72,.92,1],[.55,1,.72],[.90,.95,1],[.7,.76,.85],[.86,.76,1]],SNG=[5,0,2,4,5,3];
function stepWorld(dt){const s=SW(),p=G.p,calm=$('calm').checked;s.st===.5&&(WS.run-=dt)<=0&&breakHome();if(s.st===0&&Math.hypot(p.x,p.z)>8.5){talk(['You did not answer.',1.8]);s.st=.5;WS.run=.8}
  solids();
  // which place this is
  rw(p.x,p.z,WS.w);let b=0;for(let i=1;i<6;i++)if(WS.w[i]>WS.w[b])b=i;if(b!==WS.reg){WS.reg=b;L.song=SNG[b];L.dark=b===3?1:0;L.paper=b===4?1:0;L.grow=b===2?1:0;$('stage').classList.toggle('paper',b===4);if(b&&!WS.seen[b]&&WS.w[b]>.5){}}
  if(b&&!WS.seen[b]&&Math.hypot(p.x-RC[b].x,p.z-RC[b].z)<72&&s.st){WS.seen[b]=1;s.seen=WS.seen;toast(PLC[b].n,PLC[b].a);firstLook(b);crackAt(p.x,p.y,p.z,1);save()}
  // words, one after another
  if(lineT<=0&&toastT<=0&&WS.q.length){const[t,d]=WS.q.shift();say(t,d)}
  // the third thing you see whole was the phone all along
  if(!s.got.includes(4)&&!ENT.some(a=>a.wp)&&!ENT.some(a=>a.t==='phone'&&a.k===4)){const c=WS.w4||WP.map(w=>V(RC[4].x+w[1],RH[4],RC[4].z+w[2])).sort((a,b)=>a.distanceTo(p)-b.distanceTo(p))[0],q=c.clone();q.x+=q.x-p.x<0?-3:3;const a={t:'phone',k:4,p:q,up:V(0,1,0)};dressPhone(a);ENT.push(a);sparks(t4.copy(q).setY(q.y+1).clone(),70,6,CW,1.4,-.3);pulseAt(q);WS.ringT=9;s.x4=[q.x,q.y,q.z];say('And under it, the phone is still ringing.',2.8)}
  // the phones
  WS.ringT=(WS.ringT||0)+dt;if(WS.ringT>3.4&&!WS.fin){WS.ringT=0;let v=0,w=null;for(const a of ENT)if(a.t==='phone'&&!a.dead&&(!a.home||s.st!==1)){const d=a.p.distanceTo(p),q=clamp(1.1-d/70);if(q>v){v=q;w=a.p}if(d<64)pulseAt(a.p)}if(w){const l=cam.position.distanceTo(w),k=t2.copy(w).sub(cam.position).setLength(Math.min(l,7)).add(cam.position).clone();from3(k,()=>ringV(v))}}
  // the world gives way as you walk into it
  const h=Math.hypot(G.v.x,G.v.z);if(s.st>=1&&G.on&&!WS.fin&&h>3&&G.ground&&(WS.ck-=dt)<0){WS.ck=RRm(5.5,11)*(1-.09*s.got.length);const f=t1.copy(G.v).normalize(),q=Math.random()<.3;crackAt(p.x+f.x*RRm(7,13)+RRm(-3,3),p.y,p.z+f.z*RRm(7,13)+RRm(-3,3),q)}
  WS.gl*=Math.exp(-dt*7);if(WS.gl<.03)WS.gl=0;const drift=Math.max(0,Math.sin(G.t*.9)*Math.sin(G.t*2.3)*Math.sin(G.t*5.1)-.62)*(s.st?1:0)*.35;WU.uGl.value=(WS.gl+drift)*(calm?.15:1)*(WS.fin?0:1);
  // a piece goes home
  if(WS.lift&&(WS.liftT+=dt)>0){if(!WS.lk){WS.lk=1;if(!WS.fall)WS.look=4.2}const k=clamp(WS.liftT/3.2);WU.uSeg.value[WS.lift-1]=k*k*(3-2*k);if(k>=1){WS.lift=0;WS.lk=0;FX.open();FX.lock();if(s.st===2)talk(['Home is whole again. Go back, and answer.',3.6])}}
  if(WS.down&&(WS.down-=dt)<=0){WS.down=0;if(G.up.y<.9)turn(V(0,-1,0),true)}
  // the break comes down behind you
  if(WS.fall===1){const pr=p.x*DIR[5].x+p.z*DIR[5].z;WU.uFallR.value=Math.max(128,WU.uFallR.value-dt*Math.max(6.2,Math.min(13,(WU.uFallR.value-pr)*.42)));if(Math.random()<dt*2.2)crackAt(p.x+DIR[5].x*8+RRm(-8,8),p.y,p.z+DIR[5].z*8+RRm(-8,8),0);if(G.inv>1.3&&!WS.fb){WS.fb=1;WU.uFallR.value=pr+34}if(G.inv<0)WS.fb=0;if(pr<112){WS.fall=0;WU.uFallR.value=128;WS.lift=5;WS.liftT=0;say('The ground behind you is gone.',2.4)}}
  // home flies up, and later comes down again
  const nearH=Math.hypot(p.x,p.z)<34&&s.st>=2&&!WS.fall&&!WS.lift||WS.fin;const to=s.st<1?0:nearH?0:1;WS.bi+=(to>WS.bi?1:-1)*Math.min(Math.abs(to-WS.bi),dt*(to?.30:.36));WU.uBirth.value=WS.bi;if(s.st>=2&&WS.bi<=0&&!HOME.length&&Math.max(Math.abs(p.x),Math.abs(p.z))<5.4||s.st>=2&&WS.bi<=0&&!HOME.length&&Math.max(Math.abs(p.x),Math.abs(p.z))>8.5){HOME=WS.homeW;solids(true)}
  // the one who walks in your steps
  stepLife(dt);lifeAfter(dt);if(SKY.q&&(SKY.q-=dt)<=0){SKY.q=0;skyFall(6)}if(BO&&BO.k==='you'||LF.gone){if(ECH)ECH.hero.visible=false}else stepOther(dt);stepMore(dt);if(WS.fin)stepEnd(dt);
  L.fig=WS.fin>13?0:Math.min(2,s.got.length*.5);
  s.sv=(s.sv||0)+dt;if(s.sv>6&&G.ground&&G.up.y>.9&&!G.fold&&!WS.fall&&!WS.fin&&s.st>=1){s.sv=0;s.p=G.safe.p.toArray().map(v=>+v.toFixed(2));s.y=+C.yaw.toFixed(2);save()}}
const RRm=(a,b)=>a+(b-a)*Math.random();
function stepOther(dt){const s=SW(),p=G.p;if(s.st<1){if(ECH)ECH.hero.visible=false;return}if(!ECH)ECH=makeRig(true);const P=WS.path;
  if(!WS.fin){WS.pt=(WS.pt||0)+dt;if(WS.pt>.08&&G.ground&&G.up.y>.9&&!G.fold){WS.pt=0;const l=P[P.length-1];if(!l||Math.hypot(l.x-p.x,l.z-p.z)>.4)P.push(V(p.x,p.y-G.h,p.z));if(P.length>220)P.shift()}
    const D=Math.max(9,24-s.got.length*3.2);let i=P.length-1,d=0;while(i>0&&d<D){d+=P[i].distanceTo(P[i-1]);i--}WS.dsh-=dt;
    if(d<D||WS.dsh>0||G.up.y<.9){ECH.hero.visible=false;WS.oi=null;return}if(WS.oi==null){WS.oi=1;WS.dp.copy(P[i])}const o=t4.copy(P[i]).sub(WS.dp),l=o.length(),v=Math.min(l,dt*(l>4?16:7.5));if(l>.01)WS.dp.addScaledVector(o,v/l);WS.ov=v/Math.max(dt,.001);
    if(WS.dp.distanceTo(p)<4.6){sparks(t4.copy(WS.dp).setY(WS.dp.y+1).clone(),70,6,CW,1.2,.5);FX.jar();WS.dsh=9;P.length=0;WS.oi=null;if(!s.met){s.met=1;say('He walks in your steps. He is gone when you turn around.',3.6)}ECH.hero.visible=false;return}}
  const f=t2.set(p.x-WS.dp.x,0,p.z-WS.dp.z);if(f.lengthSq()<.01)f.set(0,0,1);f.normalize();ECH.hero.visible=true;ECH.hero.position.copy(WS.dp);orient(ECH.hero,f.clone(),t4.set(0,1,0));const sp=WS.ov||0;WS.oph=(WS.oph||0)+sp*dt*1.55;ECH.u.uSt.value=L.fig;ECH.u.uBreak.value=WS.fin?.02:.06+.05*Math.sin(G.t*9)*Math.sin(G.t*3.1);ECH.u.uRun.value=clamp(sp/8);pose(ECH,{ph:WS.oph,mv:clamp(sp/7),air:0,atk:9,combo:0,land:0,free:0},dt)}
const FIN=[[0,'You turn around.',2.6],[3.2,'He followed you the whole way. He has your face.',4],[7.8,'You pick up the phone.',2.6],[11,'“Hello?”',2],[13.6,'“It is me,” you say. “I am home.”',4.6]];
function stepEnd(dt){const t0=WS.fin,t=WS.fin+=dt;if(t0<.01){G.scene={t:0,d:99,w:1};$('stage').classList.add('scene');WS.dp.set(.2,.02,-9);WS.path.length=0;G.v.set(0,0,0);WS.q=[]}
  for(const[a,l,d]of FIN)if(t0<=a&&t>a)say(l,d);WS.ov=0;const to=t<13?-3.4:-1.6;if(WS.dp.z<to&&t>1){WS.ov=1.6;WS.dp.z+=dt*1.6}G.face.lerp(t1.set(WS.dp.x-G.p.x,0,WS.dp.z-G.p.z).normalize(),Math.min(1,dt*3)).normalize();
  if(t0<=13.4&&t>13.4){FX.chord(.1,0);FX.find();for(let i=0;i<5;i++)pulseAt(V(0,1,0))}if(t>13.4){WU.uFr.value*=Math.exp(-dt*1.1);U.uForm.value+=dt*42;WU.uFallR.value+=dt*30;ECH.u.uBreak.value=clamp((t-16)/2.4);if(t>18.4)ECH.hero.visible=false}
  if(t>21.5&&!WS.end){WS.end=1;SV.done=1;SV.w=null;SV.pics=[];SV.lamp=0;save();G.scene=null;$('stage').classList.remove('scene');WS.fin=0;enter('w');WS.end=0;openMenu('wend')}}
function viewWorld(dt,fl){const w=WS.w,m=(K,o)=>{for(let j=0;j<3;j++){let v=0;for(let i=0;i<6;i++)v+=K[i][j]*w[i];o[j]=v}};m(K1,L.c1);m(K2,L.c2);const f=WS.fc||=[0,0,0];m(lines3,f);WU.uFogC.value.set(...f);mW.uniforms.uPap.value=ss(.3,.75,w[4]);mC.uniforms.uPaper.value=mW.uniforms.uPap.value;U.uDark.value=0;
  thr.u.uPp.value=w[4]>.5?1:0;thr.material.blendEquation=w[4]>.5?THREE.ReverseSubtractEquation:THREE.AddEquation;WU.uFeet.value.copy(G.p).addScaledVector(G.up,-G.h);
  skyM.scale.setScalar(cam.far*.9);skyM.position.copy(cam.position);const reach=fl>.5?90:TOUCH?235:330;
  for(const o of LAND.mesh){if(o.chip){const q=Math.hypot(o.sc.x-cam.position.x,o.sc.z-cam.position.z);o.visible=q<(LOW?25:33)&&fl<.3&&frac>.45;if(o.visible){o.material=LMS[o.hx][q<27?0:1];o.renderOrder=-4+q*.002;o.geometry.instanceCount=Math.round(o.nC*clamp(frac*1.3-.3)*(q<22?1:.6))}continue}const d=fl>.3?t1.copy(o.sc).sub(G.p).addScaledVector(U.uView.value,-t1.dot(U.uView.value)).length():Math.hypot(o.sc.x-cam.position.x,o.sc.z-cam.position.z);o.visible=d-o.geometry.boundingSphere.radius<reach;o.renderOrder=-4+d*.002;const q=d-o.geometry.boundingSphere.radius;o.material=LMS[o.hx][fl>.002||q<14?0:q<(LOW?46:80)?1:2];o.geometry.instanceCount=q<16&&fl<.3&&frac>.45?o.nA+Math.round((o.nC-o.nA)*clamp(frac*1.3-.3)):o.nB+Math.round((o.nA-o.nB)*clamp((LOW?.8:1)*(.1+.9*frac)*(q<30?1:q<90?.7:.4)))}
  if(WS.fin){const k=ss(0,1.6,WS.fin),q=cam.quaternion.clone(),a=W/H<1;cam.position.lerp(t1.set(a?3.2:1.6,2.0,a?5.2:3.4),k);cam.up.set(0,1,0);cam.lookAt(t2.set(-1.9,1.15,-2.6));const q3=cam.quaternion.clone();cam.quaternion.copy(q).slerp(q3,k);cam.fov=mix(cam.fov,a?58:44,k);cam.updateProjectionMatrix();cam.updateMatrixWorld()}
  showView(dt,fl);
  // now and then, look up at what you have mended
  if(WS.look>0&&G.on){WS.look-=dt;const T=WS.lookT=(WS.lookT||0)+dt,k=ss(0,1.1,T)*ss(0,.9,WS.look),a=W/H;t1.set(0,WS.bi>.99?56:20+36*WS.bi,0);const e=cam.position.clone();const back=t2.copy(G.p).sub(t1).setY(0);if(back.length()<20)back.set(.35,0,1).normalize().multiplyScalar(46);else back.setLength(5);
      e.lerp(t3.copy(G.p).add(back).setY(G.p.y+(back.length()>20?7:3)),k);const q=cam.quaternion.clone();cam.position.copy(e);cam.up.set(0,1,0);cam.lookAt(t1);const q2=cam.quaternion.clone();cam.quaternion.copy(q).slerp(q2,k);const D=e.distanceTo(t1);cam.fov=mix(cam.fov,clamp(2*Math.atan(34/D/Math.min(1,a*.9))*57.3,16,82),k);cam.near=.2;cam.updateProjectionMatrix();cam.updateMatrixWorld()}else WS.lookT=0}
