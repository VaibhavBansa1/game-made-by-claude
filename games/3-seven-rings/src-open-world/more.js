(async()=>{const fs=require('fs');const{b,p}=await require('./t.js')({width:960,height:540});
const r=await p.evaluate(()=>{const g=game,G=g.G,V=g.V,o=[],sh={},adv=(s,dt=1/60)=>{for(let t=0;t<s;t+=dt)g.advance(dt)},snap=n=>{g.WU.uGl.value=0;G.fade=0;g.draw();sh[n]=document.querySelector('#c').toDataURL('image/jpeg',.9)};
 g.SV=g.NEW();g.enter('w');g.closeMenu();g.C.menu=0;const s=g.SW();s.st=1;g.WS.bi=1;g.SV.tut=1;G.bot={x:0,y:0,j:0};const to=(x,z,yaw)=>{G.p.set(x,30,z);g.solids(true);const q=g.spot(V(x,0,z));g.place(q,V(0,1,0),yaw);g.solids(true)};
 to(-8,14,2.4);adv(1);snap('0home');
 const c=g.RC[1];to(c.x*.72,c.z*.72,Math.atan2(-c.x,-c.z));g.enter;adv(2.2);snap('1shot');o.push('shot '+!!g.WS.sho);adv(3);
 const d=g.RC[5];to(d.x,d.z,Math.atan2(-d.x,-d.z));adv(5);G.hp=9;g.skyFall(6);let n=0;for(let i=0;i<30;i++){adv(.1);n=Math.max(n,g.SKY.live.length);if(i===21)snap('2sky')}adv(6);o.push('rocks '+n+' left '+g.SKY.live.length+' hp '+G.hp);
 const e=g.RC[2];to(e.x*.7,e.z*.7,Math.atan2(-e.x,-e.z));adv(6);g.FAR.cd=0;G.inv=99;for(let i=0;i<40&&!(g.FAR.t>0);i++){g.FAR.cd=0;adv(.1)}adv(.3);o.push('far '+(g.FAR.t>0)+' dist '+g.FAR.p.distanceTo(G.p).toFixed(0));snap('3far');
 to(e.x*.7,e.z*.7,0);G.hp=1;adv(1);g.C.zoom=.65;adv(1.2);G.inv=0;snap('4hurt');g.C.zoom=1;const f=g.RC[4];to(f.x*.8,f.z*.8,0);const L=[];for(let i=0;i<300;i++){adv(.1);const t=document.querySelector('#line').textContent;if(L[L.length-1]!==t)L.push(t)}o.push(L.join(' | '));
 return{o,sh}});console.log(r.o.join('\n'));for(const k in r.sh)fs.writeFileSync('mo_'+k+'.jpg',Buffer.from(r.sh[k].split(',')[1],'base64'));await b.close()})().catch(e=>{console.log('FAIL',e.message.slice(0,1500));process.exit(1)})
