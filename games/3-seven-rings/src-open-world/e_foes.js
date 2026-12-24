/* ---------- the ones who live in the dark ---------- */
const footing=(e,d)=>{t3.copy(e.p).addScaledVector(d,e.w+.5);const c=cast(t3,t4.copy(e.up).negate(),.1,e.h+1.2);return!!c};
const near=(e,r)=>flatD(e.p,G.p)<r&&(G.fold||Math.abs(t1.copy(G.p).sub(e.p).dot(e.up))<2.4+e.h*.5);
function stepFoe(e,dt){
  if(e.dead){e.dead+=dt*1.5;e.u.uDie.value=Math.min(1,e.dead);if(e.dead>1){drop(e);e.gone=1}return}
  if(L.w&&!e.boss&&isFar(e)){e.u.uShow.value=e.show=Math.min(1,e.show+dt*1.6);e.m.visible=e.p.distanceTo(G.p)<90;pose1(e);return}e.m&&(e.m.visible=true);
  e.tm+=dt;e.inv=(e.inv||0)-dt;e.hit-=dt;e.u.uHit.value*=Math.exp(-dt*11);e.show=Math.min(1,e.show+dt*1.6);e.u.uShow.value=e.show;
  // nobody stands inside anybody
  if(!G.fold&&!G.dead&&G.dash<=0&&e.k!=='watcher'&&e.k!=='crease'&&!e.kneel&&G.up.dot(e.up)>.9){const d=t1.copy(G.p).sub(e.p),v=d.dot(e.up);if(Math.abs(v)<e.h+G.h*.8){d.addScaledVector(e.up,-v);const m=e.w*1.1+.4-d.length();if(m>0){if(d.lengthSq()<.001)d.copy(e.f);const o=G.p.clone();d.normalize();const st=Math.min(m,dt*9),dn=t2.copy(G.up).negate().clone();
    // they never shove you off an edge
    if(!G.ground||!cast(t3.copy(G.p).addScaledVector(d,.7),dn,.1,G.h+1)){const ep=e.p.clone();e.p.addScaledVector(d,-st);if(hitAny(e.p,ext(e.up,e.w,e.h)))e.p.copy(ep)}
    else{G.p.addScaledVector(d,st);if(hitAny(G.p,ext(G.up,G.w,G.h)))G.p.copy(o)}}}}
  if(L.w&&e.boss&&!e.awake&&isFar(e)){e.v.set(0,0,0);if(e.rig){e.rig.hero.position.copy(e.p).addScaledVector(e.up,-e.h);orient(e.rig.hero,e.f,e.up)}else if(e.k!=='crease')pose1(e);return}
  if(e.boss){BOSS[e.k](e,dt);return}
  const to=flatV(G.p,e.p),ds=to.length(),lv=to.clone().addScaledVector(e.up,-to.dot(e.up)),ld=lv.length()||1;lv.multiplyScalar(1/ld);const same=G.up.dot(e.up)>.9,awake=ds<(e.k==='watcher'?30:15)&&!G.dead&&(same||e.k==='watcher');
  let sp=t2.set(0,0,0).clone(),W=e.u.uWarn;const vu=e.v.dot(e.up);
  if(e.st==='float'){e.v.multiplyScalar(Math.exp(-dt*.7)).addScaledVector(e.up,.5*dt);e.f.applyAxisAngle(t1.crossVectors(e.up,e.f).normalize(),e.spin*dt*1.6).normalize();W.value*=.9;moveBody(e,dt);pose1(e);return}
  if(e.st==='fall'){e.v.addScaledVector(e.up,-GR*1.2*dt);moveBody(e,dt,false);W.value*=.9;
    if(e.ground){const h=e.from?e.from.distanceTo(e.p):0;e.st='rec';e.tm=e.k==='anvil'?-1.6:-.7;e.v.set(0,0,0);if(e.up.dot(e.f)>.3||e.up.dot(e.f)<-.3)e.f.copy(card(V(.3,.2,1),upA(e.up)));FX.land(1);sparks(e.p,24,7,CW,.7,1);const s=e.slam;e.slam=0;if(h>2.5||s){if(e.shell){e.shell=0;FX.crash();G.stop=.08}e.inv=0;const was=e.shell;hitFoe(e,e.k==='anvil'?1:s?L.w?2:1:2,V(),true);if(!e.dead){e.st='rec';e.tm=e.k==='anvil'?-1.6:-.7}}}
    else if(e.tm>3.2||e.p.distanceTo(G.p)>75){e.hp=0;kill(e)}pose1(e);return}
  if(e.k==='watcher'){if(awake){const q=t3.copy(G.p).sub(e.home).dot(e.up)+2.1;if(Math.abs(q)>1.2)e.home.addScaledVector(e.up,Math.sign(q)*Math.min(Math.abs(q),dt*2.6))}const b=t3.copy(e.home).addScaledVector(e.up,Math.sin(G.t*1.1+e.home.x)*.5);e.p.lerp(b,Math.min(1,dt*1.5));e.p.addScaledVector(e.v,dt);e.v.multiplyScalar(Math.exp(-dt*4));if(ds>.1)e.f.lerp(t1.copy(to).normalize(),Math.min(1,dt*5)).normalize();
    if(awake){if(e.tm>2.3){W.value=ss(2.3,2.95,e.tm);if(e.tm>3){e.tm=Math.random()*.4;W.value=0;const v=to.clone().normalize().multiplyScalar(10.5);shoot(e.p,v,{own:e})}}}else{e.tm=Math.min(e.tm,1);W.value=0}pose1(e);return}
  if(e.k==='page'){const g=t3.copy(G.p).addScaledVector(e.up,.3).sub(e.p);if(G.fold)g.addScaledVector(G.fold,-g.dot(G.fold));
    if(e.st==='idle'){if(awake&&ds<17)e.st='go';sp.set(0,0,0)}
    else if(e.st==='go'){sp.copy(g).setLength(ds>2.9?3.1:.4);e.f.lerp(lv,Math.min(1,dt*4)).normalize();if(ds<3.1&&e.tm>1.1){e.st='wind';e.tm=0}}
    else if(e.st==='wind'){W.value=ss(0,.5,e.tm);e.f.lerp(lv,Math.min(1,dt*3)).normalize();if(e.tm>.58){e.st='lunge';e.tm=0;e.dir=g.clone().normalize();FX.swing(1)}}
    else if(e.st==='lunge'){sp.copy(e.dir).multiplyScalar(13);if(ds<1.15)hurt(1,e.p);if(e.tm>.34){e.st='go';e.tm=-.6;W.value=0}}
    else{if(e.tm>.5){e.st='go';e.tm=.3}}
    e.v.lerp(sp,Math.min(1,dt*(e.st==='lunge'?20:4)));e.p.addScaledVector(e.v,dt);pose1(e);return}
  // walkers
  if(e.st==='idle'){if(awake&&near(e,14))e.st='go'}
  else if(e.st==='go'){if(!awake&&ds>20)e.st='idle';e.f.lerp(lv,Math.min(1,dt*6)).addScaledVector(e.up,-e.f.dot(e.up)).normalize();const r=e.k==='anvil'?3.1:2.7;if(near(e,r)&&e.tm>.5){e.st='wind';e.tm=0}else if(ld>r*.7)sp.copy(lv).multiplyScalar(e.k==='anvil'?2.1:4.1)}
  else if(e.st==='wind'){const T=(e.k==='anvil'?.85:.46)*(TOUCH?1.45:1);W.value=ss(0,T*.8,e.tm);if(e.k==='anvil'&&!e.rg)e.rg=ring(t4.copy(e.p).addScaledVector(e.up,-e.h),e.up,4.6,T,[1.1,.6,.14],{tele:1});if(e.tm>T){e.rg=null;e.tm=0;if(e.k==='anvil'){e.st='rec';e.tm=-.9;FX.crash();G.shake=Math.max(G.shake,.5);const m=ring(t4.copy(e.p).addScaledVector(e.up,-e.h),e.up,4.8,.4,[1.1,.6,.14]);if(ds<4.7&&G.ground&&same)hurt(1,e.p)}else{e.st='lunge';e.dir=lv.clone();FX.swing(1)}}}
  else if(e.st==='lunge'){sp.copy(e.dir).multiplyScalar(11.5);if(near(e,1.25))hurt(1,e.p);if(e.tm>.3){e.st='rec';e.tm=-.35;W.value=0}}
  else if(e.st==='rec'){W.value*=.85;if(e.tm>.35){e.st='go';e.tm=.1}}
  if(sp.lengthSq()>.01&&!footing(e,t4.copy(sp).normalize().clone()))sp.set(0,0,0);
  const h=e.v.clone().addScaledVector(e.up,-vu);h.lerp(sp,Math.min(1,dt*(e.st==='lunge'?25:9)));e.v.copy(h).addScaledVector(e.up,vu-GR*dt);moveBody(e,dt,true);if(L.w&&e.wall&&e.ground&&e.st==='go'&&e.k!=='anvil')e.v.addScaledVector(e.up,7.6);e.u.uWalk.value+=h.length()*dt*4.5;
  if(!e.ground){e.air=(e.air||0)+dt;if(e.air>.5&&!cast(e.p,t1.copy(e.up).negate().clone(),e.w,60)){e.st='fall';e.tm=1;e.from=e.p.clone()}}else e.air=0;pose1(e)}
function pose1(e){const fl=e.k==='watcher'||e.k==='page';e.m.position.copy(e.p).addScaledVector(e.up,e.k==='watcher'?0:-e.h);const f=t2.copy(e.f);if(e.st!=='float'&&!(e.k==='watcher'))f.addScaledVector(e.up,-f.dot(e.up));if(f.lengthSq()<.01||Math.abs(f.dot(e.up))>.98&&f.normalize())f.copy(card(V(.3,.2,1),upA(e.up)));orient(e.m,f.normalize().clone(),e.up);if(e.k==='anvil')e.u.uOpen.value+=((e.shell?0:4)-e.u.uOpen.value)*.12;if(e.k==='page'&&!G.fold)e.m.rotateY(Math.sin(G.t*2.3+e.home.x)*.35)}

/* ---------- three of them are more than that ---------- */
function spawnBoss(a){const s={crease:1,weight:1,you:1}[a.k];let e;
  if(a.k==='you'){if(!INK)INK=makeRig(true);INK.hero.visible=true;INK.u.uSt.value=1;e={t:'foe',k:'you',rig:INK,u:{uWarn:{value:0},uHit:INK.u.uHurt,uDie:{value:0},uShow:{value:1}},p:a.p.clone(),up:a.up.clone(),v:V(),w:.34,h:.9,r:.7,hp:HP.you,f:V(0,0,1),home:a.p.clone(),st:'idle',tm:0,hit:0,show:1,ph:0,atkT:9,fl:0};e.p.y+=.95;ENT.push(e)}
  else e=spawnFoe(a.k,a.p,a.up);
  e.boss=a;e.max=e.hp;e.c=a.p.clone();e.phase=0;e.n=0;BO=e;
  if(a.k==='crease'){e.p.copy(a.p).addScaledVector(e.up,3.1);e.ax=V(0,0,1);e.sw=0;e.yaw=0}if(a.k==='weight')e.open=0}
function wakeBoss(e){if(e.awake)return;e.awake=1;G.boss=e;$('bname').textContent=e.boss.name;$('boss').classList.add('on');FX.boss();say(e.boss.name,2.4);pulseAt(e.p)}
function bossHit(e,n){hud();if(e.hp<=0&&e.k!=='you'){bossDown(e);return}
  if(e.k==='crease'){e.n+=n;if(e.n>=7){e.n=0;e.phase++;e.sw=1;e.tm=-1.2;if(G.fold)foldOut();G.fo=Math.max(G.fo,3);ring(e.c,e.up,13,.8,[1.1,.6,.14]);FX.crash();G.shake=1;const d=flatV(G.p,e.p);d.addScaledVector(e.up,-d.dot(e.up));G.v.copy(d.lengthSq()>.1?d.normalize().multiplyScalar(13):V(0,0,13)).addScaledVector(e.up,5);for(let i=0;i<Math.min(3,e.phase+1);i++){const a=i*2.1+e.phase;adds(i===2?'watcher':'crawler',e.c.clone().add(V(Math.cos(a)*10,i===2?4:0,Math.sin(a)*10)),e.up)}}}
  if(e.k==='weight'){e.n+=n;if(e.n>=9){e.n=0;e.phase++;e.open=.01;for(let i=0;i<2;i++)adds('crawler',G.p.clone().addScaledVector(G.up,-G.h).addScaledVector(rgt(),i?3.5:-3.5),G.up)}}}
function adds(k,p,up){if(ENT.filter(q=>q.t==='foe'&&!q.boss&&!q.dead).length>5)return;const q=spawnFoe(k,p,up);if(hitAny(q.p,ext(up,q.w,q.h))){drop(q);ENT.pop();return}q.st='go';sparks(p,30,6,CW,.8,-1)}
function bossDown(e){if(e.dead)return;if(L.w)lifeBossDown(e);e.dead=.001;e.u.uWarn.value=0;if(!L.w)SV.boss[L.id]=1;cleared.boss=1;gift(e.p,34,e.up,true);FX.bossDown();G.stop=.25;G.slow=.25;G.slowT=1.2;G.shake=1;$('boss').classList.remove('on');G.boss=null;for(const q of ENT)if(q.t==='foe'&&!q.boss&&!q.dead){q.hp=0;kill(q)}for(let i=0;i<4;i++)setTimeout(()=>pulseAt(e.p),i*350);
  for(const s of SOL)if(s.gate)openGate(s);if(e.boss.gives){gainRelic(e.boss.gives)}endDoor();for(const b of BL)b.t=99;save();if(G.fold)foldOut()}
const fan=(e,n,sp,wd)=>{const d=flatV(G.p,e.p);for(let i=0;i<n;i++){const v=d.clone().normalize().applyAxisAngle(G.fold?G.fold:e.up,(i-(n-1)/2)*wd).multiplyScalar(sp);shoot(e.p.clone().addScaledVector(v,.12),v,{own:e})}};
const BOSS={
  // a picture taken apart along one line of sight. Fold along that line and it is whole, and can be hurt
  crease(e,dt){const u=e.u,d=flatD(G.p,e.c);if(!e.awake){if(e.c.distanceTo(G.p)<13.5)wakeBoss(e);}
    e.p.copy(e.c).addScaledVector(e.up,2.7+Math.sin(G.t*1.3)*.18);const go=e.phase%2?Math.PI/2:0;e.yaw+=(go-e.yaw)*Math.min(1,dt*2.2);const ax=V(Math.sin(go),0,Math.cos(go));
    e.see=!!G.fold&&Math.abs(G.fold.dot(ax))>.9;u.uAxis.value.set(0,0,1);u.uScat.value+=((e.see?.0:1)-u.uScat.value)*Math.min(1,dt*(e.see?7:3));
    e.m.position.copy(e.p);e.m.quaternion.setFromAxisAngle(t1.set(0,1,0),e.yaw);e.m.scale.setScalar(1.02+.03*Math.sin(G.t*2));
    if(!e.awake||G.dead)return;const T=e.phase>1?2.1:2.7;u.uWarn.value=e.tm>T-.55?ss(T-.55,T,e.tm):u.uWarn.value*.9;
    if(e.tm>T){e.tm=0;e.a=(e.a||0)+1;const k=e.a%3;if(k===0||(k===1&&e.phase>1)){const m=ring(e.c,e.up,17,1.9,[1.1,.62,.14],{wave:1});FX.crash()}else fan(e,e.see?1:3+e.phase,e.see?7:9,.3)}
    if(e.see&&flatD(e.p,G.p)<1.5)hurt(1,e.p)},
  // it obeys gravity as much as you do. Drop it from far enough and its shell comes off
  weight(e,dt){const u=e.u;if(!e.awake){if((L.w||G.p.x>108.5)&&G.p.distanceTo(e.p)<17)wakeBoss(e);pose1(e);return}
    if(e.lifted){pose1(e);return}if(!L.w){const s=e.door||=SOL.find(s=>s.gate==='bossin'),i=G.p.x>108;if(s&&i!==s.on)(i?shutGate:openGate)(s)}
    const lo=t2.copy(G.p).sub(e.p),vu=e.v.dot(e.up);let sp=V();
    if(e.open>0){e.open-=dt;if(e.open<=0)FX.lock()}u.uOpen.value+=((e.open>0?1:0)-u.uOpen.value)*Math.min(1,dt*(e.open>0?12:5));
    if(e.st==='fall'||e.st==='air'){e.v.addScaledVector(e.up,-GR*(e.st==='air'?1.5:1.25)*dt);moveBody(e,dt,false);if(e.p.distanceTo(G.p)<2.5&&e.v.length()>6)hurt(1,e.p);
      if(e.ground){const h=e.st==='fall'&&e.from?Math.abs(t1.copy(e.from).sub(e.p).dot(e.up)):0;FX.crash();G.shake=1;const f=e.p.clone().addScaledVector(e.up,-e.h);ring(f,e.up,e.st==='fall'?4:5.2,.45,[1.1,.62,.14]);pulseAt(f);sparks(f,40,10,CW,.9,1);if(e.st==='air'&&G.ground&&G.up.dot(e.up)>.9&&flatD(f,feet())<4.4)hurt(1,e.p);
        if(h>7){e.open=4.6;FX.open();say('It cracked',1)}e.st='rest';e.tm=e.open>0?-3.8:0;e.v.set(0,0,0);if(e.phase>0&&!h)fan(e,3+e.phase*2,9,.4)}}
    else{if(e.up.dot(G.up)>.9&&e.st==='rest'){const l=flatV(G.p,e.p);l.addScaledVector(e.up,-l.dot(e.up));if(l.length()>.3)e.f.lerp(l.normalize(),dt*3).normalize()}
      const T=1.9-e.phase*.3;u.uWarn.value=e.open>0?0:ss(T-.7,T,e.tm);if(e.st!=='rest'){e.st='rest';e.tm=0}
      if(e.open<=0&&e.tm>T-.75&&!e.tg){e.tg=feet();e.tg.addScaledVector(G.up,-(t1.copy(e.tg).sub(e.p).dot(G.up)+e.h));e.tele=ring(e.tg,e.up,4.4,1.7,[1.1,.62,.14],{tele:1})}
      if(e.tm>T&&e.open<=0&&!G.dead){const l=t1.copy(e.tg||G.p).sub(e.p);l.addScaledVector(e.up,-l.dot(e.up));e.tg=null;const tf=2*13/(GR*1.5);e.v.copy(l.multiplyScalar(1/tf)).clampLength(0,15).addScaledVector(e.up,13);e.st='air';e.tm=0;u.uWarn.value=0;FX.dash()}
      else if(!e.ground){e.v.addScaledVector(e.up,-GR*dt);moveBody(e,dt)}else e.v.set(0,0,0)}
    pose1(e)},
  // the last one knows everything you know
  you(e,dt){const W=e.u.uWarn,to=flatV(G.p,e.p),ds=to.length(),l=to.clone().addScaledVector(e.up,-to.dot(e.up));if(l.lengthSq()>.01)l.normalize();else l.copy(e.f);
    e.atkT+=dt;const vu=e.v.dot(e.up);let sp=V();if(!e.awake){if(ds<13)wakeBoss(e)}
    if(e.hp<=0&&!e.kneel){e.kneel=1;e.st='kneel';W.value=0;if(G.fold)foldOut();G.free=0;for(const b of BL)b.t=99;for(const q of ENT)if(q.t==='foe'&&q!==e&&!q.dead){q.hp=0;kill(q)}$('boss').classList.remove('on');G.boss=null;FX.chord(.05,0);G.slow=.4;G.slowT=1.5}
    if(e.kneel){e.kn=Math.min(1,(e.kn||0)+dt*.8);if(e.kn>=1&&!e.sd){e.sd=1;say('Stay with it',2.5)}if(ds<3.4&&G.ground&&IN.x===0&&IN.y===0&&!G.end){e.sit=(e.sit||0)+dt;if(e.sit>.9)finale(e)}else e.sit=0}
    else if(e.awake&&!G.dead){const ph=e.hp>e.max*.66?0:e.hp>e.max*.33?1:2;if(ph>e.phase){e.phase=ph;e.st='rise';e.tm=0;say(ph===1?'It turns the room':'It folds the world',1.6);FX.boss();W.value=1}
      if(e.st==='idle')e.st='go';
      if(e.st==='rise'){W.value=1;if(e.tm>.9){W.value=0;e.st='go';e.tm=0;if(e.phase===1&&L.w){if(G.fold)foldOut();if(!G.free){G.fo=Math.max(G.fo,8);letGo()}e.v.addScaledVector(e.up,5);fan(e,7,8,.5)}else if(e.phase===1){if(G.fold)foldOut();const D=card(fwd().multiplyScalar(-1).addScaledVector(rgt(),(Math.random()-.5)*3),upA(G.up)),c=cast(G.p,D,G.w,60)||null;const dir=c?D:D.negate();turn(dir,true);e.up.copy(G.up);e.st='drop';e.v.copy(dir).multiplyScalar(8)}else{if(!G.fold){G.fo=Math.max(G.fo,6);foldIn()}}e.last=G.t}}
      else if(e.st==='drop'){if(e.ground){e.st='go';e.tm=0;FX.land(1)}}
      else if(e.st==='go'){const side=V().crossVectors(l,e.up).multiplyScalar(Math.sin(G.t*.7)>0?1:-1);if(G.fold)side.set(0,0,0);sp.copy(l).multiplyScalar(ds>4.6?4.6:ds<3?-2.5:0).addScaledVector(side,2.6);e.f.lerp(l,Math.min(1,dt*9)).normalize();
        if(e.phase>0&&G.t-(e.last||0)>13&&e.up.dot(G.up)>.9){e.st='rise';e.tm=0;e.phase===2&&Math.random()<.5&&(e.alt=1)}
        else if(e.tm>1.25-e.phase*.22){const r=Math.random();e.st=r<.55?'wind':r<.8?'throw':'guard';e.tm=0;e.cn=0}}
      else if(e.st==='wind'){W.value=ss(0,.36,e.tm);e.f.lerp(l,Math.min(1,dt*8)).normalize();if(e.tm>(e.cn?.26:.5)*(TOUCH?1.4:1)){e.st='lunge';e.tm=0;e.dir=l.clone();e.atkT=0;FX.swing(e.cn%3)}}
      else if(e.st==='lunge'){sp.copy(e.dir).multiplyScalar(17);W.value=.5;if(e.tm>.08&&!e.did){e.did=1;const m=take(arcs);m.position.copy(e.p).addScaledVector(e.up,.12);orient(m,e.dir,e.up);m.scale.setScalar(1);m.d=.28;m.u.uK.value.set(1.2,1.2,1.2)}if(near(e,1.7))hurt(1,e.p);if(e.tm>.26){e.did=0;W.value=0;e.cn++;if(e.cn<1+e.phase&&Math.random()<.8){e.st='wind';e.tm=0}else{e.st='rec';e.tm=0}}}
      else if(e.st==='throw'){W.value=ss(0,.5,e.tm);if(e.tm>.6){fan(e,3+e.phase*2,10,.24);W.value=0;e.st='rec';e.tm=.3}}
      else if(e.st==='guard'){W.value=.25;e.f.lerp(l,Math.min(1,dt*9)).normalize();if(e.tm>1.1){e.st='go';e.tm=.6;W.value=0}}
      else if(e.st==='counter'){W.value=1;if(e.tm>.18){e.st='lunge';e.tm=0;e.dir=l.clone();e.atkT=0;e.cn=9}}
      else if(e.st==='rec'){if(e.tm>.95){e.st='go';e.tm=0}}}
    if(e.st==='float')e.st='go';
    const h=e.v.clone().addScaledVector(e.up,-vu);h.lerp(sp,Math.min(1,dt*(e.st==='lunge'?26:8)));let v2=vu-GR*dt;if(G.free&&!e.kneel)v2=mix(vu,1.2,.1);e.v.copy(h).addScaledVector(e.up,v2);
    if(e.awake||1)moveBody(e,dt,true);if(e.awake&&(!e.ground&&v2<-8&&!cast(e.p,t1.copy(e.up).negate().clone(),e.w,60)||e.p.distanceTo(G.p)>45)){e.up.copy(G.up);e.p.copy(G.safe.up.dot(G.up)>.9?G.safe.p:G.p).addScaledVector(G.up,.5);e.v.set(0,0,0);if(e.st!=='kneel')e.st='go'}
    e.ph+=h.length()*dt*1.62;const g=e.rig.hero;g.position.copy(e.p).addScaledVector(e.up,-e.h-(e.kn||0)*.42);orient(g,e.f,e.up);INK.u.uHurt.value=Math.max(INK.u.uHurt.value*Math.exp(-dt*8),0);INK.u.uBreak.value=W.value*.10*(1+Math.sin(G.t*60)*.5)+(e.fade||0);
    pose(INK,{ph:e.ph,mv:clamp(h.length()/7),air:e.ground?0:1,vu:v2,atk:e.atkT,combo:e.cn||0,land:0,wind:e.st==='wind'||e.st==='throw'?W.value:0,guard:e.st==='guard'?1:0,kneel:e.kn||0},dt)}};

/* ---------- one way of moving a body, shared ---------- */
function pose(r,s,dt){const S=Math.sin(s.ph),Qq=Math.cos(s.ph),mv=s.mv,air=s.air,idle=Math.sin(G.t*1.7)*.03,free=s.free||0,k=s.kneel||0,a=s.atk<.42?1-ss(.14,.42,s.atk):0,sw=s.atk<.42?ss(0,.12,s.atk):0;
  r.hips.position.y=.93+Math.abs(Qq)*.05*mv-(s.land||0)*.3;r.hips.rotation.x=-(.05+.17*mv)-a*.22-(s.dash||0)*.5+k*.1;
  const lg=(j,q,c)=>{j.rotation.x=mix(mix(q*.9*mv+.12*mv,q>0?.9:-.35,air*(1-free)),.3*Math.sign(q||1)+Math.sin(G.t*1.3+q)*.2,free);j.rotation.z=(j===r.lL?-1:1)*(.02+free*.3+a*.12);j.e.rotation.x=mix(-(.1+Math.max(0,c)*1.3*mv)-(s.land||0)*1.1,q>0?-1.2:-.5,air*(1-free*.5));if(k){j.rotation.x=mix(j.rotation.x,j===r.lL?1.45:.15,k);j.e.rotation.x=mix(j.e.rotation.x,j===r.lL?-1.5:-1.75,k)}};lg(r.lL,S,Qq);lg(r.lR,-S,-Qq);
  const ar=(j,q,z)=>{j.rotation.x=mix(-q*.85*mv,.45,air);j.rotation.z=z*(.10+idle+air*.9+free*.7);j.rotation.y=0;j.e.rotation.x=.22+.75*mv};ar(r.aL,S,-1);ar(r.aR,-S,1);
  if(a>0){const side=s.combo===1?-1:1,A=side>0?r.aR:r.aL;A.rotation.x=mix(1.5,1.35,sw);A.rotation.z=side*mix(1.5,-.75,sw)*a+A.rotation.z*(1-a);A.e.rotation.x=.1;if(s.combo===2){r.aL.rotation.x=mix(2.9,.7,sw);r.aR.rotation.x=mix(2.9,.7,sw);r.aL.rotation.z=.2;r.aR.rotation.z=-.2}}
  if(s.wind){r.aR.rotation.x=mix(r.aR.rotation.x,2.4,s.wind);r.aR.rotation.z=mix(r.aR.rotation.z,.7,s.wind)}if(s.guard){for(const j of[r.aL,r.aR]){j.rotation.x=1.35;j.e.rotation.x=1.5;j.rotation.z*=.2}}
  r.torso.rotation.y=S*.16*mv+a*(s.combo===1?-1:1)*mix(-.8,.8,sw);r.torso.rotation.x=-k*.5-(s.dash||0)*.3;r.head.rotation.x=.08+idle-k*.6}
