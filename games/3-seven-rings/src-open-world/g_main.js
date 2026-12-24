/* ---------- words ---------- */
let lineT=0,tipNow='';
function say(t,s=2){const l=$('line');l.textContent=t;l.classList.add('on');lineT=s}
// a hint goes away once you have done the thing it asks for, in the place it asks for it
const ACTN={fold1:'fold',fold2:'fold',page:'fold',wfold:'fold',cfold:'fold',grav1:'grav',grav2:'grav',throw:'grav'};
const learn=k=>{FE.did[k]=1;const o=tipNow&&(ACTN[tipNow]||tipNow)===k?'t:'+tipNow:'';if(SV.tips[k]&&!(o&&!SV.tips[o]))return;SV.tips[k]=1;if(o)SV.tips[o]=1;save()};
function tips(){let T=null;const gt=L.grey?greyTip():null;const gl=goal();if(gl.t!==G.goal){G.goal=gl.t;$('goal').textContent=gl.t;$('goal').classList.remove('new');void $('goal').offsetWidth;$('goal').classList.add('new')}if(!G.dead&&lineT<=0&&toastT<=0)for(const[id,at,r,k,b,t,need]of L.tips||[]){if(SV.tips['t:'+id]||!ACTN[id]&&SV.tips[id]||need&&!SV.abil[need])continue;if(V(...at).distanceTo(G.p)<r){T=[id,k,b,t];break}}
  if(G.free)T=['back','Space','Jump','Press again to bring gravity back'];
  else if(G.fold&&(SV.tips.unf||0)<4)T=['unf','E','Fold','Walk along it, then fold back'];
  else if(L.id==='r1'&&!L.w&&!T){if(!(SV.met.walk>1.2))T=['walk','WASD','Left thumb','Run'];else if(!SV.tips.look)T=['look','Mouse drag','Right thumb','Look around']}
  if(L.w){const u=tutTip();if(u&&!G.fold)T=u;else if(!G.fold&&!G.free)T=tipW()}if(L.grey&&!G.fold)T=gt&&gt.length?gt:null;const n=T?T[0]+T[3]:'';if(n!==tipNow){tipNow=n;$('tip').classList.toggle('on',!!T);if(T)$('tip').innerHTML=`<span class="k"><kbd>${TOUCH?T[2]:T[1]}</kbd></span><span>${T[3]}</span>`}
  for(const b of ['jump','strike','dash','fold','grav'])$('b-'+b)?.classList.toggle('want',!!T&&TOUCH&&T[2].toLowerCase().replace('hold ','').startsWith(b==='grav'?'grav':b))}
function hud(){const m=maxHp();$('hp').innerHTML=[...Array(m)].map((_,i)=>`<i class="${i<G.hp?'on':''}"></i>`).join('');$('sh').textContent=SV.shards;$('b-fold').hidden=!SV.abil.fold;$('b-grav').hidden=!SV.abil.grav;$('fo').parentNode.style.visibility=SV.abil.fold?'':'hidden';$('fo').parentNode.style.width=70+maxFo()*4+'px';if(G.boss)$('bbar').style.transform=`scaleX(${Math.max(0,G.boss.hp/G.boss.max)})`}

/* ---------- things you use ---------- */
function gainRelic(r){if(SV.relics.includes(r))return;SV.relics.push(r);if(SV.eq.length<slots())SV.eq.push(r);FX.find();toast(RELIC[r][0],RELIC[r][1]);save();hud()}
let toastT=0;function toast(a,b){$('toast').innerHTML=`<b>${a}</b><span>${b}</span>`;$('toast').classList.add('on');toastT=4.2;lineT=0;$('line').classList.remove('on')}
function use(a){if(a.t==='table'){openMenu('table');return}
  if(a.t==='chest'){a.done=1;SV.open[a.id]=1;a.u.uOpen.value=.01;gainRelic(a.r);gift(a.p.clone().addScaledVector(a.up,1),8,a.up,true);sparks(t4.copy(a.p).addScaledVector(a.up,.8).clone(),50,7,CW,1.2,-.5);pulseAt(a.p)}
  if(a.t==='altar'){a.done=1;SV.abil[a.gives]=1;save();FX.find();FX.chord(.07,0);G.shake=.6;pulseAt(a.p);sparks(t4.copy(a.p).addScaledVector(a.up,1.4).clone(),90,9,CW,1.6,-.6);a.dead=.001;const g=a.gives==='grav';toast(g?'You can turn gravity':'You can fold the world',g?'Face a wall and it becomes the floor.':'Depth disappears. What lines up, touches.');G.fo=maxFo();hud()}}
function stepThings(dt){const ft=feet();
  for(const N of NEXT)if((N.t-=dt)<=0){for(const[k,x,y,z]of WAVES[N.tag]){const e=spawnFoe(k,V(x,y,z),V(0,1,0),N.tag);e.st=k==='watcher'?'idle':'go';sparks(e.p,24,6,CW,.8,-1);pulseAt(e.p);if(G.up.y<.9&&k!=='watcher'){e.up.copy(G.up);e.st='fall';e.from=e.p.clone()}}N.done=1}NEXT=NEXT.filter(n=>!n.done);
  for(const a of ENT){if(a.t==='foe'){A.at=a.p;A.atN=null;stepFoe(a,dt);A.at=null;A.atN=null;continue}if(stepRoom(a,dt))continue;
    if(a.dead){a.dead+=dt*1.6;a.u.uDie.value=Math.min(1,a.dead);if(a.dead>1){drop(a);a.gone=1}continue}
    const d=a.p.distanceTo(ft);
    if(a.t==='chest'&&a.done)a.u.uOpen.value+=(.8-a.u.uOpen.value)*dt*4;
    if(a.t==='altar'&&!a.done&&d<1.6&&!G.free)use(a);
    if(a.t==='lamp'){if(d<2.6&&G.ground&&!(a.lit>0)){a.lit=1;if(SV.lamp!==a.i||G.hp<maxHp()){SV.lamp=a.i;G.hp=maxHp();save();hud();FX.chord(.04,1);pulseAt(a.p);say('You will come back here',1.4)}}if(d>4)a.lit=0;a.u.uHit.value+=((a.lit?.35:0)-a.u.uHit.value)*dt*4}
    if(a.t==='door'&&d<1.5&&!G.dead&&!G.go){if(!a.open){if(!a.sd){a.sd=1;FX.no();say(a.need==='black'?'Finish the black place first':'Finish the green place first',1.8)}}else if(L.id!=='home'||a.to){G.go={to:a.to,t:0};FX.chord(.05,0)}}else if(d>3)a.sd=0;
    if(a.t==='table'){const n=d<2.6;$('use').classList.toggle('on',n&&G.on);if(n)$('use').innerHTML=`<kbd>${TOUCH?'Strike':'J'}</kbd> Use the table`}
    if(a.t==='pic'){const al=G.fold&&Math.abs(G.fold.dot(a.ax))>.9;a.sc+=((al?0:1)-a.sc)*Math.min(1,dt*6);a.m.u.uScat.value=a.sc;a.m.u.uA.value=.75+.35*Math.sin(G.t*2);if(al&&a.sc<.2&&flatD(t4.copy(a.p).addScaledVector(a.up,1),G.p)<1.8){a.gone=1;drop(a);SV.pics.push(a.i);save();FX.find();const n=SV.pics.length;toast(FIND[a.i],'You dropped it when you ran.');sparks(t4.copy(a.p).addScaledVector(a.up,1).clone(),60,6,CW,1.4,-.4);pulseAt(G.p);gift(G.p,10,G.up);hud()}}}
  ENT=ENT.filter(e=>!e.gone);
  // loot
  const mg0=has('magnet')?13:3.6;let n=0;for(const l of LOOT){l.t+=dt;const d=flatV(G.p,l.p),ds=d.length(),mg=l.st?Math.min(mg0,G.fold?1.6:2.6):mg0;if(l.t>.35&&ds<mg||l.t>.35&&l.pull){l.pull=1;l.v.lerp(d.normalize().multiplyScalar(17),Math.min(1,dt*9));if(G.fold&&ds<1)l.p.addScaledVector(G.fold,-t1.copy(l.p).sub(G.p).dot(G.fold))}
    else if(l.st);else if(G.free)l.v.multiplyScalar(1-dt);else{const c=cast(l.p,t1.copy(l.up).negate().clone(),.05,.35);if(c&&l.v.dot(l.up)<0){l.v.set(0,0,0)}else l.v.addScaledVector(l.up,-15*dt)}
    l.p.addScaledVector(l.v,dt);if(ds<.95&&l.t>.3){l.gone=1;if(l.key)gone[l.key]=1;if(l.k){if(G.hp<maxHp())G.hp++;FX.chord(.03,1)}else{SV.shards++;FX.light()}hud()}if(l.t>40&&!l.st)l.gone=1;
    if(n<LMAX&&!l.gone&&(!l.st||ds<60)){M4.makeRotationY(G.t*2+l.p.x);const s=l.k?2.1:1;M4.scale(t1.set(s,s,s));M4.setPosition(l.p);lootM.setMatrixAt(n++,M4)}}
  LOOT=LOOT.filter(l=>!l.gone);lootM.count=n;lootM.instanceMatrix.needsUpdate=true;
  // bolts
  for(const b of BL){b.t+=dt;if(!G.free||b.mine)b.p.addScaledVector(b.v,dt);if(b.v.lengthSq()>0)b.m.quaternion.setFromUnitVectors(t1.set(0,0,1),t2.copy(b.v).normalize());let off=b.t>(b.mine?1.6:4);
    if(b.mine){for(const e of ENT){if((e.t==='foe'||e.t==='seed'||e.t==='jar')&&!e.dead&&!(b.hs&&b.hs.has(e))&&flatD(t4.copy(e.p).addScaledVector(e.up,e.t==='foe'?0:.7),b.p)<(e.r||.6)+(b.wave?.9:.45)){(b.hs||=new Set()).add(e);if(e.t==='foe')hitFoe(e,b.wave?dmg():2,b.v.clone().normalize());else breakIt(e);if(!b.wave)off=true}}}
    else{const d=flatD(b.p,G.p);if(d<.75){if(G.dash>0){if(G.mir>0)send(b)}else if(hurt(1,b.p))off=true}
      if(!G.fold&&b.t>.25&&hitAny(b.p,[.05,.05,.05])){off=true;sparks(b.p,8,4,CA,.4,0)}}
    if(off){b.m.visible=false;b.gone=1}}BL=BL.filter(b=>!b.gone);
  for(const m of arcs)if(m.visible){m.t+=dt;m.u.uA.value=m.t/m.d;if(m.t>m.d)m.visible=false}
  for(const m of rings)if(m.visible){m.t+=dt;const k=m.t/m.d;if(m.tele){m.scale.setScalar(m.r);m.u.uA.value=-Math.max(.001,k)}else{const s=m.r*(m.wave?k:1-Math.pow(1-k,3));m.scale.setScalar(Math.max(.01,s));m.u.uA.value=m.wave?k*.6:k;if(m.wave&&!m.hitd&&G.up.dot(m.up)>.9){const q=flatD(t4.copy(m.position),ft),hgt=t1.copy(ft).sub(m.position).dot(m.up);if(Math.abs(q-s)<.7&&Math.abs(hgt)<.55&&G.ground){m.hitd=true;hurt(1,m.position)}}}if(k>=1)m.visible=false}
}
function finale(e){if(L.w)return finaleW(e);G.end=1;SV.done=1;SV.boss.white=1;save();for(let i=0;i<5;i++)setTimeout(()=>pulseAt(G.p),i*500);FX.chord(.09,0);setTimeout(()=>FX.find(),700);G.scene={t:0,d:10};say('You sat down beside yourself.',4);$('stage').classList.add('scene')}

/* ---------- controls ---------- */
const K={},KEY={KeyW:'u',ArrowUp:'u',KeyS:'d',ArrowDown:'d',KeyA:'l',ArrowLeft:'l',KeyD:'r',ArrowRight:'r'};
addEventListener('keydown',e=>{if(e.code==='Tab')return;if(!G.on){if(e.code==='Escape'&&G.started)closeMenu();return}if(['Space','ArrowUp','ArrowDown','ArrowLeft','ArrowRight'].includes(e.code))e.preventDefault();if(e.repeat)return;K[e.code]=1;audio();
  if(e.code==='Space')jump();if(e.code==='KeyJ'||e.code==='KeyF')strike();if(e.code==='ShiftLeft'||e.code==='ShiftRight'||e.code==='KeyK')dash();if(e.code==='KeyE')tog();if(e.code==='KeyQ')gravBtn();if(e.code==='Escape'||e.code==='KeyP')openMenu('pause')});
addEventListener('keyup',e=>{K[e.code]=0});addEventListener('blur',()=>{for(const k in K)K[k]=0});
const tog=()=>{if(G.scene)return;G.fold?foldOut():foldIn()};
const ST_={id:null,x:0,y:0,ox:0,oy:0},DR={id:null,x:0,y:0,m:0,t:0};let jHold=0;
const cv=$('c');
cv.addEventListener('pointerdown',e=>{audio();if(!G.on)return;if(e.pointerType==='touch'&&e.clientX<innerWidth*.46&&ST_.id===null){ST_.id=e.pointerId;ST_.ox=e.clientX;ST_.oy=e.clientY;ST_.x=ST_.y=0;stick()}else if(DR.id===null){DR.id=e.pointerId;DR.x=e.clientX;DR.y=e.clientY;DR.m=0;DR.t=performance.now();DR.b=e.button}try{cv.setPointerCapture(e.pointerId)}catch{}});
cv.addEventListener('pointermove',e=>{if(e.pointerId===ST_.id){let x=e.clientX-ST_.ox,y=e.clientY-ST_.oy,l=Math.hypot(x,y),M=52;if(l>M){ST_.ox+=x*(1-M/l);ST_.oy+=y*(1-M/l);x*=M/l;y*=M/l}ST_.x=x/M;ST_.y=y/M;stick()}
  else if(e.pointerId===DR.id){const x=e.clientX-DR.x,y=e.clientY-DR.y;DR.x=e.clientX;DR.y=e.clientY;DR.m+=Math.abs(x)+Math.abs(y);if(DR.m>7){if(DR.m>120)learn('look');const s=TOUCH?.0062:.0042;C.yaw-=x*s;C.pit=clamp(C.pit+y*s,-.45,1.25);C.drag=0}}});
const upP=e=>{if(e.pointerId===ST_.id){ST_.id=null;ST_.x=ST_.y=0;stick()}if(e.pointerId===DR.id){DR.id=null;if(DR.m<=7&&performance.now()-DR.t<350&&G.on&&e.type==='pointerup'){if(e.pointerType==='touch'||DR.b===0)strike();else if(DR.b===2)dash()}}};
cv.addEventListener('pointerup',upP);cv.addEventListener('pointercancel',upP);cv.addEventListener('contextmenu',e=>e.preventDefault());
cv.addEventListener('wheel',e=>{C.zoom=clamp((C.zoom||1)*(1+Math.sign(e.deltaY)*.08),.65,1.5)},{passive:true});
function stick(){const s=$('stick');s.classList.toggle('held',ST_.id!==null);if(ST_.id!==null){s.style.left=ST_.ox+'px';s.style.top=ST_.oy+'px';s.style.bottom='auto'}else{s.style.left=s.style.top=s.style.bottom=''}s.firstElementChild.style.transform=`translate(${ST_.x*38}px,${ST_.y*38}px)`}
for(const[b,f]of[['jump',jump],['strike',strike],['dash',dash],['fold',tog],['grav',gravBtn]]){const el=$('b-'+b);el.addEventListener('pointerdown',e=>{e.preventDefault();e.stopPropagation();audio();el.classList.add('dn');if(b==='jump')jHold=1;if(G.on)f()});for(const v of['pointerup','pointercancel','pointerleave'])el.addEventListener(v,()=>{el.classList.remove('dn');if(b==='jump')jHold=0})}
function readInput(dt){lean(dt);const ar=L.w?0:1;let x=(K.KeyD||ar&&K.ArrowRight?1:0)-(K.KeyA||ar&&K.ArrowLeft?1:0)+(G.lx||0)+(MO.on?MO.x:0),y=(K.KeyW||ar&&K.ArrowUp?1:0)-(K.KeyS||ar&&K.ArrowDown?1:0)+(G.ly||0)+(MO.on?MO.y:0);if(MO.on)moveMotion(dt);if(ST_.id!==null){const l=Math.hypot(ST_.x,ST_.y),k=l<.16?0:clamp((l-.1)/.7)/(l||1);x+=ST_.x*k;y-=ST_.y*k}
  let j=K.Space||jHold;const gp=navigator.getGamepads?.()[0];if(gp){const d=v=>Math.abs(v)<.18?0:v;x+=d(gp.axes[0]);y-=d(gp.axes[1]);C.yaw-=d(gp.axes[2]||0)*dt*2.8;C.pit=clamp(C.pit+d(gp.axes[3]||0)*dt*2,-.45,1.25);if(d(gp.axes[2]||0))C.drag=0;const P=G.gp||[],b=gp.buttons.map(b=>b.pressed);const e=i=>b[i]&&!P[i];if(e(0))jump();if(e(2))strike();if(e(1))dash();if(e(3))tog();if(e(5)||e(4))gravBtn();if(e(9))openMenu('pause');G.gp=b;j=j||b[0]}
  if(G.bot){x=G.bot.x;y=G.bot.y;j=G.bot.j??1}const l=Math.hypot(x,y);IN.x=l>1?x/l:x;IN.y=l>1?y/l:y;IN.jump=!!j;if(l>.3&&(L.id==='r1'||L.grey||L.w)&&!(SV.met.walk>1.2)){SV.met.walk=(SV.met.walk||0)+dt;}}
/* Motion sensor. Gravity gives the tilt. Steps and pushes give the walking: a phone cannot measure how far
   it moved, but it feels each step clearly, and the first push of a movement tells which way you set off. */
const MO={on:false,seen:0,base:null,g:[0,0,0],vF:0,vR:0,dir:null,go:0,last:0,pk:0,hits:[],up:0,sg:0,x:0,y:0,tf:0,tr:0};
function onMotion(e){const q=e.accelerationIncludingGravity;if(!q||q.x==null)return;const now=performance.now()/1000,dt=clamp(now-(MO.seen||now-.016),.004,.1);
  if(!MO.sg)MO.sg=(q.y+q.z)<0?-1:1;const I=[q.x*MO.sg,q.y*MO.sg,q.z*MO.sg],k=MO.seen?1-Math.exp(-dt*5):1,a0=e.acceleration;let a;
  if(a0&&a0.x!=null){a=[a0.x*MO.sg,a0.y*MO.sg,a0.z*MO.sg];for(let i=0;i<3;i++)MO.g[i]+=(I[i]-a[i]-MO.g[i])*Math.min(1,k*3)}else{for(let i=0;i<3;i++)MO.g[i]+=(I[i]-MO.g[i])*k;a=I.map((v,i)=>v-MO.g[i])}
  MO.seen=now;if(!MO.on)return;const l=Math.hypot(...MO.g)||9.8,u=MO.g.map(v=>v/l),sideways=(screen.orientation?.angle??window.orientation??0);
  // turned on its side, the phone's own axes turn with it
  const rt=sideways===90?[0,-1,0]:sideways===270||sideways===-90?[0,1,0]:[1,0,0],tp=sideways===90?[1,0,0]:sideways===270||sideways===-90?[-1,0,0]:[0,1,0];
  const dot=(p,q)=>p[0]*q[0]+p[1]*q[1]+p[2]*q[2],pitch=Math.atan2(dot(u,tp),u[2]),roll=Math.asin(clamp(-dot(u,rt),-1,1));
  if(!MO.base){MO.n=(MO.n||0)+1;if(MO.n>12)MO.base={p:pitch,r:roll};return}
  const dz=v=>Math.sign(v)*clamp((Math.abs(v)-.14)/.42);let dp=MO.base.p-pitch;dp=Math.atan2(Math.sin(dp),Math.cos(dp));MO.tf=dz(dp);MO.tr=dz(roll-MO.base.r);
  const flat=v=>{const d=dot(v,u),w=v.map((c,i)=>c-d*u[i]),n=Math.hypot(...w)||1;return w.map(c=>c/n)},aU=dot(a,u),aF=dot(a,flat([tp[0],tp[1],-1])),aR=dot(a,flat(rt)),mag=Math.hypot(...a),dec=Math.exp(-dt/.45);
  MO.vF=MO.vF*dec+aF*dt;MO.vR=MO.vR*dec+aR*dt;const v=Math.hypot(MO.vF,MO.vR);if(MO.go<=0&&v>.32){MO.dir=[MO.vR/v,MO.vF/v];MO.go=.55}
  MO.up+=(aU-MO.up)*(1-Math.exp(-dt*18));if(MO.up>1.15&&!MO.pk&&now-MO.last>.26){MO.pk=1;MO.last=now;if(!MO.dir)MO.dir=[0,1];MO.go=.58}else if(MO.up<.3)MO.pk=0;
  if(mag>20){if(!MO.hits.length||now-MO.hits[MO.hits.length-1]>.09)MO.hits.push(now);MO.hits=MO.hits.filter(t=>now-t<1.1);if(MO.hits.length>=4&&G.on&&L.w){MO.hits.length=0;shatterW()}}else if(mag>11&&G.on)G.panic=(G.panic||0)+dt*.5}
function moveMotion(dt){MO.go-=dt;if(MO.go<=0){MO.go=0;if(performance.now()/1000-MO.last>.9)MO.dir=null}const d=MO.go>0&&MO.dir?MO.dir:[0,0],k=Math.min(1,dt*7);let[x,y]=d;if(Math.abs(y)>Math.abs(x)*1.3)x=0;else if(Math.abs(x)>Math.abs(y)*1.3)y=0;MO.x+=(x-MO.x)*k;MO.y+=(y-MO.y)*k}
function setMode(m){MO.on=m;MO.base=null;MO.n=0;MO.go=0;MO.dir=null;MO.tf=MO.tr=MO.x=MO.y=0;$('stage').classList.toggle('motion',m);$('mot').textContent=m?'Buttons':'Motion';$('mot').setAttribute('aria-pressed',m);$('tilt').checked=m}
async function askMotion(){try{if(!('DeviceMotionEvent'in window))return false;const i=DeviceMotionEvent.requestPermission;if(i&&await i.call(DeviceMotionEvent)!=='granted')return false;
  if(window.claude?.use){const p=await Promise.race([claude.use('permissions'),new Promise(r=>setTimeout(r,4000,null))]);if(p?.request){try{sessionStorage.setItem('motion','1')}catch{}save();try{await p.request(['motion'])}catch{}}}
  MO.seen=0;removeEventListener('devicemotion',onMotion);addEventListener('devicemotion',onMotion);for(let i=0;i<14&&!MO.seen;i++)await new Promise(r=>setTimeout(r,100));try{sessionStorage.removeItem('motion')}catch{}return!!MO.seen}catch{return false}}
async function wantMotion(on){if(!on){setMode(false);return}$('mot').textContent='Asking';const ok=await askMotion();setMode(ok);const m=ok?'Hold the phone how you like. That is level now.':'Motion is not available here. Open this page in Chrome or Safari on your phone.';if(G.on)say(m,ok?3.4:5.5);else $('txt').textContent=m}

/* ---------- one step of the world ---------- */
function step(dt){G.t+=dt;stepHero(dt);if(G.dead)return;stepLoop(dt);stepThings(dt);
  for(let k=0;k<3&&G.way<L.way.length;k++){const w=L.way[G.way],o=w[4]||{};if((o.gate?cleared[o.gate]:at(w).distanceTo(G.p)<(o.r||7))&&(!o.abil||SV.abil[o.abil])&&!G.fold)G.way++;else break}
  if(!G.fold)for(let i=L.way.length-1;i>G.way;i--)if(!L.way[i][4]?.gate&&at(L.way[i]).distanceTo(G.p)<5&&!(L.way[G.way][4]?.gate&&i<G.way+2)){G.way=i+1;break}}
function advance(dt,noThrottle){
  readInput(dt);if(G.slowT>0){G.slowT-=dt;if(G.slowT<=0)G.slow=1}
  if(G.on){if(G.stop>0)G.stop-=dt;else{let d=dt*G.slow;const n=Math.max(1,Math.ceil(d/.017));for(let i=0;i<n;i++)step(d/n)}
    if(G.dead){G.dead+=dt;if(G.dead>1.5&&L.w)reviveW();else if(G.dead>1.5){const l=SV.lamp;enter(L.id,l,false);G.fade=1}}
    if(G.go){G.go.t+=dt;G.fade=ss(0,.5,G.go.t);if(G.go.t>.55){const to=G.go.to;G.go=null;if(to==='end')theEnd();else enter(to,0);G.fade=1}}else G.fade=Math.max(0,G.fade-dt*1.6);
    if(G.scene){G.scene.t+=dt;if(G.scene.w){}else if(G.scene.t>4.5&&!G.scene.s){G.scene.s=1;say('Nothing here needed to be beaten.',4)}if(G.scene&&!G.scene.w&&G.scene.t>10){G.scene=null;$('stage').classList.remove('scene');G.end=0;say('',.01);G.go={to:'home',t:0}}}}
  else{G.t+=dt*.6;G.fade=Math.max(0,G.fade-dt)}
  if(lineT>0){lineT-=dt;if(lineT<=0)$('line').classList.remove('on')}if(toastT>0){toastT-=dt;if(toastT<=0)$('toast').classList.remove('on')}
  if(G.on)tips();
  const fg=ENT.filter(e=>e.t==='foe'&&!e.dead&&!e.kneel&&e.st!=='idle'&&(!e.boss||e.awake)&&e.p.distanceTo(G.p)<22).length;busy+=((G.boss?1:clamp(fg*.3+.15*clamp(G.v.length()/7)))-busy)*Math.min(1,dt*.8);
  view(dt)}
// how far a line runs before it meets something solid; g fattens the walls, but not one you already touch
function ray(o,d,l,g){let m=l;for(const s of SOL){if(s.gate&&!s.on||s.hid&&!s.dyn)continue;let a=0,b=l;for(let i=0;i<3&&a<b;i++){const q=ga(o,i)-s.c[i],v=ga(d,i),h=s.h[i]+g;if(Math.abs(v)<1e-4){if(Math.abs(q)>h)a=1e9;continue}let p=(-h-q)/v,r=(h-q)/v;if(p>r)[p,r]=[r,p];a=Math.max(a,p);b=Math.min(b,r)}if(a<b&&a>(g?1e-3:-1)&&a<m)m=a}return m}
const look=V(),eye=V(),camF=V(),camU=V();
function view(dt){
  const calm=$('calm').checked?.25:1,on=G.fold?1:0;G.flat+=(on-G.flat)*Math.min(1,dt*(on?9:7));if(Math.abs(on-G.flat)<.004)G.flat=on;const fl=G.flat,ef=fl*fl*(3-2*fl);
  Q.slerp(Qt,1-Math.exp(-dt*(calm<1?14:7.5)));
  // the camera drifts behind you unless you are holding it
  C.drag+=dt;const mv=G.v.length();if(G.on&&!G.fold&&C.drag>1.4&&mv>2.5&&!G.gfall){const d=yawOf(G.face)-C.yaw,a=Math.atan2(Math.sin(d),Math.cos(d));if(Math.abs(a)<2.4)C.yaw+=a*Math.min(1,dt*.95);C.pit+=((L.w?.15:.15)-C.pit)*Math.min(1,dt*.7)}
  // after a turn the view rolls round to the far door again, gently, unless you take the camera yourself
  if(C.yt!=null){const d=C.yt-C.yaw,a=Math.atan2(Math.sin(d),Math.cos(d));C.yaw+=a*Math.min(1,dt*5.5);if(Math.abs(a)<.03||C.drag<dt*2&&G.t-G.turned>.3)C.yt=null}
  if(G.fold){const y=yawOf(G.fold),d=y-C.yaw;C.yaw+=Math.atan2(Math.sin(d),Math.cos(d))*Math.min(1,dt*11)}
  const tg=t1.copy(G.p).addScaledVector(G.up,.45).clone();if(G.fold)tg.addScaledVector(G.fold,C.df-tg.dot(G.fold));const k=Math.min(1,dt*(G.gfall?12:G.unf?7:9));C.f.lerp(tg,k);if(G.unf&&C.f.distanceTo(tg)<.5)G.unf=null;
  const asp=W/H,hh=mix(Math.max((L.w?4.3:3.5)*(C.zoom||1)*(G.boss?1.22:1),(L.w?3.9:2.7)/Math.min(asp,1)),Math.max(8.2,6.6/asp),ef)*(1+.16*(G.free?1:0)*0+(C.fz||0));C.fz=(C.fz||0)+((G.free?.28:G.gfall?.2:0)-(C.fz||0))*Math.min(1,dt*3);
  C.hh=(C.hh||hh)+(hh-(C.hh||hh))*Math.min(1,dt*6);let fov=Math.exp(mix(Math.log(asp<1?66:58),Math.log(2.2),Math.pow(ef,.7))),dist=C.hh/Math.tan(fov*Math.PI/360),pit=mix(C.pit+(C.lift=(C.lift||0)+(clamp(1.15-(C.cd||9)/3.2)*.40-(C.lift||0))*Math.min(1,dt*4)),0,ef),yaw=C.yaw;
  let menu=C.menu=(C.menu??1)+((G.on&&(!G.scene||G.scene.w)?0:1)-(C.menu??1))*Math.min(1,dt*2.2);
  if(menu>.001){yaw+=menu*(Math.PI*.82+Math.sin(G.t*.14)*.35);pit=mix(pit,.06,menu);dist=mix(dist,G.scene?6.5:5.4,menu)}
  camF.set(-Math.sin(yaw)*Math.cos(pit),-Math.sin(pit),-Math.cos(yaw)*Math.cos(pit)).applyQuaternion(Q);camU.set(0,1,0).applyQuaternion(Q);
  look.copy(C.f).addScaledVector(camU,mix(.55,.9,ef));
  // the eye never backs into a wall
  if(!G.fold&&ef<.2){
    // first from the body to the point we look at, then from there to the eye
    const o=t1.copy(G.p),d=t2.copy(look).sub(o),l=d.length();if(l>.05){d.divideScalar(l);const f=ray(o,d,l+.35,0)-.35;if(f<l)look.copy(o).addScaledVector(d,Math.max(0,f))}
    d.copy(camF).negate();const hard=ray(look,d,dist+.3,0)-.16,m=Math.max(.05,Math.min(dist,hard,ray(look,d,dist+.6,.10)-.12));
    C.cd=(C.cd||m)+(m-(C.cd||m))*Math.min(1,dt*(m<(C.cd||m)?16:3));C.cd=Math.max(.02,Math.min(C.cd,hard));dist=Math.min(dist,C.cd)}else C.cd=dist;
  hero.visible=G.fold||dist>.95;
  eye.copy(look).addScaledVector(camF,-dist);
  // his own eyes
  G.fpv=(G.fpv||0)+((G.fpOn&&!G.fold&&G.on?1:0)-(G.fpv||0))*Math.min(1,dt*(G.fpOn?9:4));if(G.fpv<.004)G.fpv=0;const fp=G.fpv;WU.uFp.value=U.uEye.value=fp;if(fp){const b=Math.sin(G.ph*Math.PI*2)*.035*clamp(mv/7);t1.copy(G.p).addScaledVector(G.up,.66+b).addScaledVector(t2.copy(camF).addScaledVector(G.up,-camF.dot(G.up)).normalize(),.20);eye.lerp(t1,fp);fov=mix(fov,asp<1?84:76,fp);dist=mix(dist,.6,fp)}
  G.shake*=Math.exp(-dt*6);const sh=dist<.6?0:$("shk").checked?G.shake*G.shake*.45*calm:0;if(sh>.001){const s=sh*(1+ef*2);eye.addScaledVector(camU,(Math.random()-.5)*s);eye.addScaledVector(t2.crossVectors(camF,camU),(Math.random()-.5)*s)}
  cam.position.copy(eye);cam.up.copy(camU);cam.lookAt(t2.copy(eye).add(camF));if(calm===1&&(G.lx||G.ly)){cam.rotateZ(-G.lx*.13);cam.rotateX(-G.ly*.07)}if(fp&&calm===1)cam.rotateZ(Math.sin(G.t*1.7)*.025*fp);WU.uTip.value.copy(rgt()).multiplyScalar(G.lx||0).addScaledVector(fwd(),G.ly||0).multiplyScalar((L.w?.16:0)*(1-ef));if(G.free&&calm===1)cam.rotateZ(Math.sin(G.t*.9)*.06);
  {const s=G.on&&!G.fold?clamp((mv-7)/10):0;C.fk=(C.fk||0)+(s-(C.fk||0))*Math.min(1,dt*5);fov+=C.fk*9*calm*(1-ef)}cam.fov=fov;cam.near=Math.max(.1,dist-150);cam.far=dist+(ef>.5?190:L.w?430:330);cam.aspect=W/H;cam.updateProjectionMatrix();
  if(menu>.01&&!G.scene){const a=W/H>1;cam.projectionMatrix.elements[8]=(a?-.40:0)*menu;cam.projectionMatrix.elements[9]=(a?0:-.36)*menu;cam.projectionMatrixInverse.copy(cam.projectionMatrix).invert()}
  // light, air and what the shaders need
  {const n=clamp(RM.lap/4),s=(L.bend||0)*calm;U.uBend.value.set(Math.sin(G.t*.11)*.0016*s*(.35+n),(.0016+.0036*n)*s);U.uOdo.value=0-RM.base}U.uT.value=G.t%3000;U.uPOn.value=U.uPul.value.some(p=>{const a=U.uT.value-p.w;return a>-.05&&a<2.2})?1:0;U.uHero.value.copy(G.p);U.uUp.value.lerp(G.up,Math.min(1,dt*6)).normalize();if(U.uUp.value.dot(G.up)<-.95)U.uUp.value.copy(G.up).addScaledVector(camF,.2).normalize();U.uFlat.value=ef;U.uCamD.value=mix(Math.min(dist,9),dist,ef>0?1:0);
  const b=G.free?.50:G.dead?1:G.chg>.24?.1*(G.chg-.24)/.4:0;U.uBreak.value+=(b-U.uBreak.value)*Math.min(1,dt*(G.free?1.9:G.dead?1.5:G.slam?9:5));
  const c=mC.uniforms,am=clamp(U.uBreak.value*1.7)*(G.dead||L.paper||L.w?0:1);U.uC1.value.set(mix(L.c1[0],.78,am),mix(L.c1[1],.40,am),mix(L.c1[2],.05,am));U.uC2.value.set(mix(L.c2[0],1,am),mix(L.c2[1],.82,am),mix(L.c2[2],.42,am));
  if(G.end)U.uSee.value=Math.min(1,U.uSee.value+dt*.3);if(SV.boss.black&&L.dark)U.uSee.value=.45;
  c.uBreak.value=U.uBreak.value*.35*calm;c.uFade.value=1-G.fade;c.uFlash.value*=Math.exp(-dt*7);c.uPan.value=Math.max(G.hp<=1&&G.on?.35+.2*Math.sin(G.t*5):0,G.on&&L.w?clamp((G.panic-.42)*1.1)*(.8+.2*Math.sin(G.t*7)):0);c.uDots.value=0;U.uI.value=.18;
  // the figure
  const h=t2.copy(G.v).addScaledVector(G.up,-G.v.dot(G.up)).length(),op=G.ph;
  G.land*=Math.exp(-dt*9);hero.position.copy(G.p).addScaledVector(G.up,-G.h-(G.scene&&!G.scene.w?ss(0,1.4,G.scene.t)*.42:0));orient(hero,G.face,G.upS=(G.upS||G.up.clone()).lerp(G.up,Math.min(1,dt*10)).normalize());
  const fr=G.fr=(G.fr||0)+((G.free?1:0)-(G.fr||0))*Math.min(1,dt*3);if(fr>.01){G.sp=(G.free?(G.sp||0)+dt*.9:(G.sp||0)*Math.exp(-dt*9));t3.set(0,.95,0).applyQuaternion(hero.quaternion);hero.position.add(t3);hero.rotateX(-Math.sin(G.sp)*.9*fr);hero.rotateZ(Math.sin(G.sp*.7)*.5*fr);t3.set(0,-.95,0).applyQuaternion(hero.quaternion);hero.position.add(t3)}else G.sp=0;
  const u=HR.u;u.uSt.value+=(Math.min(2,L.fig+(L.w&&!G.scene?1.1*Math.pow(1-clamp(G.hp/maxHp()),1.3):0))-u.uSt.value)*Math.min(1,dt*1.2);u.uRun.value+=(clamp(h/7+(G.dash>0?1:0))-u.uRun.value)*Math.min(1,dt*6);u.uHurt.value*=Math.exp(-dt*7);u.uBreak.value=G.dead?G.dead*1.2:(G.dash>0?.12:0)+(G.free?.05:0)+(L.w?.15*Math.pow(1-clamp(G.hp/maxHp()),1.2)*(1+.25*Math.sin(G.t*3)):0);hero.visible=G.dead<1&&(G.inv<=0||G.inv>.95||Math.sin(G.t*38)>-.4||!!G.scene);
  if(C.cd<.7&&!G.fold&&G.on&&!G.scene)hero.visible=false;if(G.scene&&G.scene.w)hero.visible=true;
  stoneTick(dt);mF.uniforms.uDashB.value+=((G.dash>0?1:0)*calm-mF.uniforms.uDashB.value)*Math.min(1,dt*(G.dash>0?20:6));
  if(!G.scene||G.scene.w)animate(dt);else pose(HR,{ph:G.ph,mv:clamp(h/6.5)*(G.ground?1:.3),air:G.ground?0:1,atk:G.atkT,combo:G.combo,land:G.land,dash:G.dash>0?1:0,free:Math.max(fr,G.gfall?.5:0),kneel:G.scene?ss(0,1.4,G.scene.t):0},dt);
  for(let i=TR-1;i>0;i--)trail[i].lerp(trail[i-1],Math.min(1,dt*26));trail[0].copy(hero.position);
  haze.position.copy(G.p);haze.material.uniforms.uPow.value=(G.dead?Math.max(0,1-G.dead*2):1)*(1-ef)*(1-c.uPaper.value*.7)*(1-menu*.4);haze.visible=ef<.9;
  t3.copy(G.p).project(cam);c.L.value.set(t3.x*.5+.5,t3.y*.5+.5);
  // where gravity would take you
  const aim=aimM;aim.visible=false;if(G.on&&SV.abil.grav&&!G.fold&&!(L.w&&G.up.y>.5&&!(Math.hypot(G.p.x-RC[2].x,G.p.z-RC[2].z)<17))&&(G.ground||G.free)&&!G.dead){const d=card(G.face,upA(G.up)),q=cast(G.p,d,G.w,90);if(q&&q.d>2.6){aim.visible=true;const a=upA(d);t2.copy(G.p);sa(t2,a,q.s.c[a]-ga(d,a)*(q.s.h[a]+.12));aim.position.copy(t2);aim.quaternion.setFromUnitVectors(t1.set(0,1,0),t4.copy(d).negate());aim.scale.setScalar(1.1+.12*Math.sin(G.t*4));aim.u.uA.value=.12}}
  // the next place to go
  const w=$('way'),go=G.on?goal():{};let ws=false;if(go.p&&!G.scene&&!G.dead){t2.copy(go.p);const d=flatD(t2.clone(),G.p);t2.copy(go.p).addScaledVector(G.up,1.6);{const d=t2.z-G.p.z,k=Math.min(d*d,6400)*(1-ef);t2.x+=U.uBend.value.x*k*Math.sign(d);t2.y+=U.uBend.value.y*k}t3.copy(t2).applyMatrix4(cam.matrixWorldInverse);const bh=t3.z>0;t2.project(cam);let x=t2.x,y=t2.y;if(bh){x=-x;y=-y}const m=Math.max(Math.abs(x)/.88,Math.abs(y)/.66),off=bh||m>1;if(off){x/=m||1;y/=m||1}ws=d>4;w.style.transform=`translate(${(x*.5+.5)*W}px,${(-y*.5+.5)*H}px)`;w.firstElementChild.style.transform=`rotate(${off?Math.atan2(-y*H,x*W)*57.3+45:135}deg)`;const n=Math.round(d)+' m';if(w.lastElementChild.textContent!==n)w.lastElementChild.textContent=n}w.classList.toggle('on',ws);
  thr.visible=!!(go.p&&!G.scene&&G.on&&!G.free);if(thr.visible){thr.u.uA.value.copy(G.p).addScaledVector(G.up,-G.h+.12);thr.u.uB.value.copy(go.p).addScaledVector(G.up,.15);if(G.fold)thr.u.uB.value.addScaledVector(G.fold,-t1.copy(thr.u.uB.value).sub(G.p).dot(G.fold))}
  chM.visible=G.chg>.24||G.free>0;if(chM.visible){chM.position.copy(G.p);chM.quaternion.copy(cam.quaternion);chM.rotateX(Math.PI/2);chM.scale.setScalar(L.w?1.15:1.5);chM.u.uK.value.set(...(L.w?[.22,.23,.25]:[1,.62,.14]));chM.u.uA.value=-(G.free?clamp(G.fo/maxFo(),.01,1):clamp((G.chg-.24)/.4,.01,1))}
  if(G.fo!==G.foS){G.foS=G.fo;$('fo').style.transform=`scaleX(${clamp(G.fo/maxFo())})`;$('fo').parentNode.classList.toggle('low',G.fo<1.5)}
  if(A.wg&&L.w)roomTone(dt);else if(A.wg){if(A.room!==0)roomTone(dt);A.wg.gain.setTargetAtTime(G.on&&!muted?.02+.05*(G.gfall||G.free?1:0):0,AC.currentTime,.2);A.wf.frequency.setTargetAtTime(G.free?700:260+h*30,AC.currentTime,.2);A.lp.frequency.setTargetAtTime(G.free?700:G.fold?1500:SONG[MUS()].lp,AC.currentTime,.12)}
  if(L.w)viewWorld(dt,ef);GEO[3].geometry.setDrawRange(0,Math.floor(GEO.n*frac))}
// a red thread runs from your feet to the next place
const thr=(()=>{const n=LOW?420:900,p=[],r=[];for(let i=0;i<n;i++){p.push(0,0,0);r.push(R(),R(),R(),R())}const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(p,3));g.setAttribute('aRnd',new THREE.Float32BufferAttribute(r,4));
 const m=new THREE.Points(g,new THREE.ShaderMaterial({uniforms:{...U,uA:{value:V()},uB:{value:V()},uPp:{value:0}},...ADD,vertexShader:UN+`attribute vec4 aRnd;uniform vec3 uA,uB;varying float vA;void main(){float L=length(uB-uA),l=min(L,34.),t=fract(aRnd.x+uT*.05);float d=t*l;vec3 p=mix(uA,uB,d/max(L,.01));vec3 s=normalize(cross(uB-uA,uUp)+1e-4);float e=sin(3.14*min(1.,d/max(L,.01)));p+=s*(sin(d*.55+uT*.7)*.35*e+(aRnd.y-.5)*.07)+uUp*(sin(d*.8-uT)*.10*e+(aRnd.z-.5)*.05+.1*e);vec4 c=viewMatrix*vec4(p,1.);gl_Position=projectionMatrix*c;gl_PointSize=clamp(.075*(.5+aRnd.w)*uPS/gl_Position.w,1.3*uPx,7.*uPx);vA=smoothstep(.6,2.2,d)*(1.-smoothstep(l*.75,l,d)*step(33.9,l))*(.55+.45*sin(d*1.2-uT*5.));${FRONT}}`,fragmentShader:`uniform float uPp;varying float vA;void main(){gl_FragColor=vec4(mix(vec3(1.,.10,.06),vec3(.15,1.5,1.5),uPp)*vA*smoothstep(.5,.05,length(gl_PointCoord-.5)),1.);}`}));m.frustumCulled=false;m.renderOrder=7;m.visible=false;m.u=m.material.uniforms;scene.add(m);return m})();
const ringM=()=>{const m=new THREE.Mesh(rings[0].geometry,rings[0].material.clone());m.material.uniforms={...U,uA:{value:.1},uK:{value:V(1,.62,.14)}};m.u=m.material.uniforms;m.frustumCulled=false;m.renderOrder=8;m.visible=false;scene.add(m);return m},chM=ringM();
const aimM=(()=>{const m=new THREE.Mesh(rings[0].geometry,rings[0].material.clone());m.material.uniforms={...U,uA:{value:.1},uK:{value:V(1,.13,.08)}};m.u=m.material.uniforms;m.frustumCulled=false;m.renderOrder=8;m.visible=false;scene.add(m);return m})();
{const n=Math.floor(1700*DENS),p=[],r=[];for(let i=0;i<n;i++){p.push(RR(-1,1),R(),RR(-1,1));r.push(R(),R(),R(),R())}const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(p,3));g.setAttribute('aRnd',new THREE.Float32BufferAttribute(r,4));
 const m=new THREE.Points(g,new THREE.ShaderMaterial({uniforms:{...U,uTr:{value:trail},uLit:HL.on},...ADD,vertexShader:UN+`attribute vec4 aRnd;uniform float uLit;uniform vec3 uTr[${TR}];varying float vA;void main(){float life=fract(uT*(.35+aRnd.x*.4)+aRnd.y),i=life*${TR-2}.*aRnd.w;int a=int(i);vec3 p=mix(uTr[a],uTr[a+1],fract(i))+position*vec3(.2,.0,.2)+uUp*(.2+position.y*.6+life*life*(.4+aRnd.x))+(aRnd.xyz-.5)*life*.6;gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);gl_PointSize=clamp(.034*(.5+aRnd.x)*uPS/gl_Position.w,uPx,6.*uPx);vA=smoothstep(.16,.42,life)*(1.-life)*(1.-life)*1.1*(1.-.75*uLit);${FRONT}}`,fragmentShader:`varying float vA;void main(){gl_FragColor=vec4(vec3(.85,.07,.05)*vA*smoothstep(.5,.05,length(gl_PointCoord-.5)),1.);}`}));m.frustumCulled=false;m.renderOrder=7;scene.add(m)}

/* ---------- menus ---------- */
const UPS={dmg:['Sharper','Your strike cuts deeper.',[30,60,110,180]],hp:['Another thread','One more mistake.',[35,70,120,180]],focus:['Deeper breath','Fold for longer.',[25,55,95]],slot:['Open hand','Carry one more relic.',[60,140]]},SHOP={coat:70,wound:80,cup:65,clock:0,mirror:0};
function openMenu(k){if(G.started&&k!=='start')FX.lock();G.on=false;$('stage').classList.remove('play');$('menu').classList.remove('off');$('use').classList.remove('on');$('menu').dataset.k=k;for(const c in K)K[c]=0;ST_.id=null;stick();sheet()}
function closeMenu(){$('menu').classList.add('off');$('stage').classList.add('play');G.on=true;G.started=1;if(!SV.begun){SV.begun=1;save()}audio();hud();document.activeElement?.blur()}
const keyRows=()=>{const f=SV.abil.fold,g=SV.abil.grav,w=L.w;return TOUCH?[['Left thumb','Run'],['Right thumb','Look around'],['Jump','Tap to jump, tap again in the air to go higher'],...(w?[['Hold Jump','Until the ring closes: gravity lets go of everything. Tap to slam it back'],['Strike','Hit, break things open, send bolts back']]:[]),['Dash','A burst of speed. Nothing can hurt you in it'],...(w&&MO.on?[['Tip the phone','Lean the world. You slide, and so does everything loose'],['Walk','Take real steps and he walks'],['Shake hard','Break it apart. It costs a thread and drops you somewhere else']]:[]),...(f?[['Fold','Flatten the world']]:[]),...(g?[['Gravity','The wall you face becomes the floor']]:[])]
  :[['WASD','Run'],['Mouse drag','Look around'],['Space','Jump. Press again in the air to go higher'],...(w?[['Hold Space','Until the ring closes: gravity lets go of everything. Press to slam it back'],['J or click','Strike. Break things open, send bolts back']]:[]),['Shift','A burst of speed. Nothing can hurt you in it'],...(w?[['Arrow keys','Lean the world. You slide, and so does everything loose'],['Hold X','Shake it apart. It costs a thread and drops you somewhere else']]:[]),...(f?[['E','Flatten the world']]:[]),...(g?[['Q','The wall you face becomes the floor']]:[])]};
function sheet(){const k=$('menu').dataset.k,st=!G.started,tb=k==='table';$('h').textContent=k==='wend'?'You answered':k==='gend'?'Chapter one, solved':k==='end'?'The phone rings a fourth time':st?'Seven Rings':'Paused';$('txt').textContent=k==='wend'?'The world holds still. It was you calling, all along.':k==='gend'?'This was the greybox. The art comes after you say how it plays.':k==='end'?'You got out of three rooms. Four more are still to come.':st?L.w?(SV.w&&SV.w.st?`Home broke when you ran from the phone. ${SW().got.length} of 5 pieces are back.`:'Your phone is ringing. It is the call you are afraid of.'):'The phone rang at home, and you ran.':tb?`${SV.shards} shards`:L.w?`${SW().got.length} of 5 pieces of home. ${SV.pics.length} lost things found.`:L.name;
  $('go').textContent=k==='end'||k==='gend'||k==='wend'?'Play again':st?(SV.begun?'Continue':'Begin'):'Go on';$('go').disabled=!!STONE&&!SG.ready;if($('go').disabled)$('go').textContent='Loading';$('new').hidden=!(st&&SV.begun||k==='sure');$('new').textContent=k==='sure'?'Yes, forget everything':'New game';$('leave').hidden=st||L.w||k==='end'||k==='gend';$('leave').textContent=L.grey?'Back to the checkpoint':'Restart this room';$('old').hidden=false;$('old').textContent=L.w?'Play the three earlier rooms':'Back to the world';;$('tl').hidden=!TOUCH||!L.w;
  $('keys').hidden=st||tb||k==='end'||k==='gend';$('keys').innerHTML=keyRows().map(([a,b])=>`<dt><kbd>${a}</kbd></dt><dd>${b}</dd>`).join('');
  const r=$('rel');r.hidden=st;r.innerHTML='';const row=(n,d,b,f,on,dis)=>{const q=document.createElement('button');q.className='it'+(on?' on':'');q.disabled=!!dis;q.innerHTML=`<b>${n}</b><span>${d}</span><i>${b}</i>`;q.onclick=()=>{f();save();hud();sheet()};r.append(q)};const hd=t=>{const q=document.createElement('h2');q.textContent=t;r.append(q)};
  if(tb){hd('Mend yourself');for(const u in UPS){const[n,d,c]=UPS[u],l=SV.up[u],p=c[l];row(n,d,p?p:'Full',()=>{if(SV.shards>=p){SV.shards-=p;SV.up[u]++;if(u==='hp')G.hp=maxHp();FX.find()}},0,!p||SV.shards<p)}
    const s=Object.keys(SHOP).filter(x=>SHOP[x]&&!SV.relics.includes(x));if(s.length){hd('Trade for relics');for(const x of s)row(...RELIC[x],SHOP[x],()=>{if(SV.shards>=SHOP[x]){SV.shards-=SHOP[x];SV.relics.push(x);if(SV.eq.length<slots())SV.eq.push(x);FX.find()}},0,SV.shards<SHOP[x])}}
}
$('go').onclick=closeMenu;$('pause').onclick=()=>openMenu('pause');$('old').onclick=()=>{closeMenu();if(G.fold)foldOut();G.go={to:L.w?'r1':'w',t:0}};$('leave').onclick=()=>{closeMenu();if(G.fold)foldOut();if(L.grey){backTo(SV.cp||0);return}G.go={to:L.id,t:0}};
$('new').onclick=()=>{if($('menu').dataset.k!=='sure'){$('menu').dataset.k='sure';sheet();return}SV=NEW();save();gone={};cleared={};enter('w');$('menu').dataset.k='start';sheet()};
$('tilt').onchange=()=>wantMotion($('tilt').checked);$('mot').onclick=()=>{$('mot').blur();wantMotion(!MO.on)};$('mot').hidden=!TOUCH;try{if(TOUCH&&sessionStorage.getItem('motion')){sessionStorage.removeItem('motion');wantMotion(true)}}catch{}
document.addEventListener('visibilitychange',()=>{if(document.hidden&&G.on&&!G.bot)openMenu('pause')});

/* ---------- loop, with quality that follows the frame rate ---------- */
let last=0,run=true,fT=0,fN=0,fps=60,qT=0;
function frame(t){if(!run)return;requestAnimationFrame(frame);const dt=clamp((t-last)/1000,0,.05);fT+=(t-last)/1000;fN++;last=t;
  if(fT>.7){fps=fN/fT;fT=fN=0;$('fps').textContent=Math.round(fps)+' fps';qT++;if(document.hidden);else if(fps<50&&scale>.42){scale=Math.max(.42,scale*(fps<34?.82:.92));frac=Math.max(.3,frac*.85);size();qT=0}else if(fps>58&&qT>7&&scale<(TOUCH?.9:1)){scale=Math.min(TOUCH?.9:1,scale*1.06);frac=Math.min(1,frac*1.1);size();qT=0}}
  advance(dt);draw()}
if(!PLACES[SV.place])SV.place='w';enter(SV.place,SV.lamp);say('',.01);$('line').classList.remove('on');G.fade=.6;openMenu('start');
requestAnimationFrame(t=>{last=t;frame(t)});
if(STONE){const w=$('go');w.disabled=true;w.textContent='Loading';loadStone().catch(e=>{console.warn('stone',e);STONE_FAIL()}).finally(()=>openMenu($('menu').dataset.k||'start'))}
window.game={BR,TELL,VIG,SKY,FAR,skyFall,firstLook,SHAFT,snd:()=>({A:()=>A,FX,from3,reset(){AC=null;for(const k in A)delete A[k];IRS=null;const si=window.setInterval;window.setInterval=()=>0;audio();window.setInterval=si;G.t+=1;const r=WS.reg;roomTone(.4);roomTone(.4);A.wg.gain.cancelScheduledValues(0);A.wg.gain.value=0}}),FE,TUT,BOARD,MO,K,shatterW,onMotion,setMode,LF,NEST,PILES,HIGH,AR,LAMPS,topAt,spot,reviveW,stepLife,get BO(){return BO},WS,WU,LAND,RC,STAIR,TOW,SPOT,P5,ground,rw,goalW,mW,SW,solids,SG,SU,loadStone,mF,ST,HOLES,ROOMS,RM,AN,CL,CP,PZ,SCN,answer,backTo,bridged,EP,lightUp,THREE,FX,G,C,U,IN,HR,mC,get SV(){return SV},set SV(v){SV=v},get L(){return L},get ENT(){return ENT},get SOL(){return SOL},get LOOT(){return LOOT},get BL(){return BL},get gone(){return cleared},PLACES,enter,advance,draw,strike,dash,jump,foldIn,foldOut,turn,gravBtn,letGo,regain,cast,place,fwd,rgt,card,upA,openMenu,closeMenu,hud,NEW,kill,V,cam,size,stop(){run=false},setScale(s,f){scale=s;frac=f;size()}};

