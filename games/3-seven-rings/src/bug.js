// turn gravity twice, then jump, from many places on every surface; count real falls through a floor
(async()=>{for(const[nm,f,id]of[['Folded Rooms','/tmp/g4/index.html','green'],['Seven Rings','/tmp/g5/index.html','r3']]){process.env.PG=f;const{b,p}=await require('./t.js')({width:160,height:100});
console.log(nm,await p.evaluate(id=>{const g=game,G=g.G,V=g.V;g.closeMenu();g.C.menu=0;g.SV=g.NEW();g.SV.abil={fold:1,grav:1};g.enter(id);const adv=(n,j)=>{for(let i=0;i<n;i++){G.bot={x:0,y:0,j};g.advance(1/60);for(const e of g.ENT)if(e.t==='foe')e.p.y=-500}};
 let n=0,ref=0,bad=[],inside=0,fell=0;const D=[[1,0,0],[-1,0,0],[0,0,1],[0,0,-1]];const fl=g.SOL.filter(s=>s.h[0]>1.5&&s.h[2]>1.5&&!s.gate).slice(0,40);
 const over=()=>g.SOL.some(s=>(!s.gate||s.on)&&[0,1,2].every(a=>Math.abs(G.p.getComponent(a)-s.c[a])<s.h[a]+(Math.abs(G.up.getComponent(a))>.5?.9:.34)-.05));
 for(const s of fl)for(const a of D)for(const b of D)for(const w of[5,45,110])for(const o of[0,.8]){
  g.place(V(s.c[0]+s.h[0]*o*.9,s.c[1]+s.h[1],s.c[2]),V(0,1,0),0);G.fo=9;adv(4);if(!G.ground)continue;const t0=G.p.clone();
  G.face.set(...a);G.tcd=0;let u=G.up.clone();g.gravBtn();if(G.up.dot(u)>.9){ref++;continue}adv(w);const st1=!!G.ground,q=G.p.clone();
  const f=g.card(V(...b),g.upA(G.up));G.face.copy(f);G.tcd=0;u=G.up.clone();g.gravBtn();adv(w);const gr=G.ground,pp=G.p.clone();const up2=G.up.clone();g.jump();adv(50,true);
  // a floor straight below when jumping, but not standing on it (or anything) three seconds later and lower than it
  const m=G.gfall;let k=0;adv(100);n++;if(over())inside++;
  if(gr&&G.up.dot(up2)>.9){const drop=pp.clone().sub(G.p).dot(up2);if(drop>1.2)bad.push([pp.toArray().map(v=>v.toFixed(1)).join(),up2.toArray().join(),drop.toFixed(1),!!G.ground].join(' '))}}
 return JSON.stringify({tried:n,refused:ref,inside,fellThrough:bad.length,ex:bad.slice(0,6)})},id));await b.close()}})()
