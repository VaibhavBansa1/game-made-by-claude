// runs inside the page: a test player that uses only what a person can press
window.mkBot=()=>{const g=game,G=g.G,V=g.V,D=1/60;g.closeMenu();g.C.menu=0;const log=[];let falls=0,lastHp=G.hp;
 const B={log,t:0,falls:0,hits:0,step(b){const hp=G.hp,p=G.p.clone();G.bot=b||{x:0,y:0};g.advance(D);B.t+=D;if(G.hp<hp){if(G.p.distanceTo(p)>4)B.falls++,log.push('fell '+p.toArray().map(v=>v.toFixed(0)));else B.hits++}if(B.god)G.hp=Math.max(G.hp,5),G.dead=0},
  wait(s){for(let i=0;i<s*60;i++)B.step()},pos(){return G.p.toArray().map(v=>+v.toFixed(1))},
  dir(t){const d=t.clone().sub(G.p);d.addScaledVector(G.up,-d.dot(G.up));return d},
  go(x,y,z,o={}){const t=V(x,y,z);let i=0,lim=(o.t||14)*60;for(;i<lim;i++){const d=B.dir(t);if(d.length()<(o.r||.9)&&(G.ground||o.air))break;d.normalize();const q=G.p.clone().addScaledVector(d,.9);const foot=g.cast(q,G.up.clone().negate(),.1,G.h+.9);if(G.ground&&!foot&&!o.nojump||o.jump&&i===10)g.jump();else if(G.ground&&G.wall&&i%20===0)g.jump();g.C.drag=0;B.step({x:d.dot(g.rgt()),y:d.dot(g.fwd()),j:0})}
    if(i>=lim){log.push('STUCK going '+[x,y,z]+' at '+B.pos());return false}return true},
  yaw(d){const v=V(...d),l=v.clone().applyQuaternion(qInv());g.C.yaw=Math.atan2(-l.x,-l.z);g.C.drag=0},
  fold(d){B.yaw(d);g.foldIn();B.wait(.3);if(!G.fold){log.push('fold refused at '+B.pos())}},unfold(){g.foldOut();B.wait(.5)},
  fgo(axis,v,o={}){const a='xyz'.indexOf(axis);let i=0;const lim=(o.t||12)*60;for(;i<lim;i++){const c=G.p.getComponent(a);if(Math.abs(c-v)<.35&&G.ground)break;const s=Math.sign(v-c),r=V().crossVectors(G.fold,G.up).getComponent(a)>0?1:-1;const o0=B.lp;B.lp=c;const w='xyz'[g.upA(G.fold)],W2=g.upA(G.fold),u=g.upA(G.up),su=G.up.getComponent(u),ft=G.p.getComponent(u)*su-G.h;const un=(v,lo,hi)=>g.SOL.some(q=>(!q.gate||q.on)&&Math.abs(v-q.c[a])<q.h[a]+.1&&q.c[u]*su+q.h[u]>=lo&&q.c[u]*su+q.h[u]<=hi);
   let X=s*r;if(G.ground){B.f0=ft;if(!un(c+s*.6,ft-.4,ft+.3)||o0!=null&&Math.abs(o0-c)<.01&&i>8)g.jump()}else if(un(c,B.f0+.4,ft+.05))X=0;B.step({x:X,y:0});if(!G.fold){log.push('fold ended at '+B.pos());return false}}if(i>=lim){log.push('FSTUCK '+axis+v+' at '+B.pos());return false}return true},
  grav(d,air){if(air){g.jump();B.wait(.25)}else{G.face.set(...d);}const u=G.up.clone();g.gravBtn();if(G.up.dot(u)>.9){log.push('grav refused '+d+' at '+B.pos());return false}for(let i=0;i<300&&!(G.ground&&i>5);i++)B.step();B.wait(.2);return true},
  clear(){for(let k=0;k<2;k++){for(const e of g.ENT)if(e.t==='foe'&&!e.boss&&!e.dead)g.kill(e);B.wait(1.6)}},
  fight(tag,lim=60){let i=0;const alive=()=>g.ENT.filter(e=>e.t==='foe'&&!e.dead&&!e.kneel&&(tag==='boss'?true:e.tag===tag));B.w=0;for(;i<lim*60;i++){const A=alive();if(!A.length){if(tag!=='boss'&&!g.gone[tag]&&B.w<120){B.w=(B.w||0)+1;B.step();continue}break}B.w=0;if(G.dead){log.push('DIED fighting '+tag);return false}
     A.sort((a,b)=>a.p.distanceTo(G.p)-b.p.distanceTo(G.p));let e=A[0];const boss=A.find(q=>q.boss);if(boss&&A.length===1||boss&&boss.see)e=boss;const d=B.dir(e.p),dl=d.length();let x=0,y=0;
     const warn=A.some(q=>(q.u.uWarn.value>.75||q.st==='lunge')&&q.p.distanceTo(G.p)<5.5)&&!B.nodash;
     if(e.k==='page'||e.k==='crease'||e.k==='watcher'&&Math.abs(e.p.clone().sub(G.p).dot(G.up))>1.6){if(!G.fold&&G.fo>5&&G.ground){let dd=e.k==='crease'?(e.phase%2?[1,0,0]:[0,0,1]):null;if(dd)B.yaw(dd);else B.yaw(g.card(V().crossVectors(d,G.up),g.upA(G.up)).toArray());g.foldIn()}}
     else if(G.fold&&!boss)g.foldOut();
     if((e.k==='anvil'&&e.shell||e.k==='weight'&&e.open<=0&&e.st==='rest'&&e.ground)&&g.SV.abil.grav&&G.ground&&G.tcd<=0&&B.t-(B.lg||0)>2.5){B.lg=B.t;for(const f of [g.fwd(),g.rgt(),g.rgt().negate(),g.fwd().negate()]){const c=g.card(f,g.upA(G.up));const h=g.cast(G.p,c,.3,90);if(h&&h.d>6){G.face.copy(c);g.gravBtn();break}}}
     if(G.fold){const r=V().crossVectors(G.fold,G.up);const q=e.p.clone().sub(G.p);const a=q.dot(r);x=Math.abs(a)>(e.r||1)+1?Math.sign(a):0;if(q.dot(G.up)>2.2&&Math.abs(a)<3&&G.ground)g.jump();if(Math.hypot(a,q.dot(G.up))<e.r+2.3&&i%16===0)g.strike()}
     else{d.normalize();const s=e.k==='weight'&&e.open<=0||e.k==='page'?-.4:dl>2.4?1:0;const q=G.p.clone().addScaledVector(d,1.4*Math.sign(s));const ok=g.cast(q,G.up.clone().negate(),.1,G.h+1.5);if(ok){x=d.dot(g.rgt())*s;y=d.dot(g.fwd())*s}if(e.p.distanceTo(G.p)<e.r+2.6&&i%16===0&&!warn)g.strike()}
     if(warn&&G.dashCd<=0){const sd=G.fold?null:V().crossVectors(d,G.up).normalize();if(sd){for(const m of[1,-1]){const q=G.p.clone().addScaledVector(sd,4*m);if(g.cast(q,G.up.clone().negate(),.1,G.h+1)){const w=sd.multiplyScalar(m);G.bot={x:w.dot(g.rgt()),y:w.dot(g.fwd())};g.advance(D);B.t+=D;g.dash();break}}}else g.dash()}
     B.step({x,y})}
    if(G.fold)g.foldOut();const ok=!alive().length;log.push((ok?'won ':'TIMEOUT ')+tag+' in '+(i/60).toFixed(0)+'s hp '+G.hp+' hits '+B.hits);return ok}};
 const qInv=()=>{const m=g.fwd();const f0=V(-Math.sin(g.C.yaw),0,-Math.cos(g.C.yaw));const r=g.rgt(),r0=V(Math.cos(g.C.yaw),0,-Math.sin(g.C.yaw));const M=new (g.THREE.Matrix4)().makeBasis(r,G.up,m.clone().negate()),N=new g.THREE.Matrix4().makeBasis(r0,V(0,1,0),f0.clone().negate());return new g.THREE.Quaternion().setFromRotationMatrix(N.multiply(M.invert()))};
 return B};
