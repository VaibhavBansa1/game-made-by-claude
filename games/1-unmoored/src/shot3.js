// node shot3.js WxH spec...   spec = piece kind or region:N or menu / scene / memory
(async()=>{const fs=require('fs');const[w,h]=process.argv[2].split('x').map(Number);const tag=process.argv[3];const{b,p}=await require('./t.js')({width:w,height:h},w<h);
let i=0;for(const k of process.argv.slice(4)){
const u=await p.evaluate(k=>{const g=game,G=g.G;g.LEARNED.v=true;Math.random=(()=>{let s=7;return()=>(s=(s*16807)%2147483647)/2147483647})();
 const adv=(n,b)=>{G.bot=b;for(let i=0;i<n;i++){g.advance(1/60);}};
 if(k==='scene'){g.begin();G.on=true;G.cin=1;g.openVoid(0,1);g.stream(0,true);g.spawn(7);G.scene={t:2.4,d:5,from:0,to:1,a:0};g.hU.uSt.value=1;G.shown=1;adv(6,{x:0,y:0})}
 else if(k.startsWith('mem')){g.begin();G.on=true;G.cin=0;G.mem=+k[3];G.got=19;g.FR.length=0;g.FR.push({x:0,y:.9,s:8,t:0});g.spawn(6.5);adv(200,{x:0,y:.35})}
 else if(k==='menu'){g.begin();G.on=false;G.cin=1;adv(90,{x:0,y:0})}
 else{g.begin();G.on=true;G.cin=0;const[a,r,n]=k.split(':');
  if(r!=null){g.setOff(0);g.openVoid(0,+r);g.stream(0,true);G.shown=0;g.spawn(0)}
  let o=null;if(a==='island'||a==='door'){for(let s=0;s<900&&!g.SPOT.some(q=>q.t===(a==='door'?'door':'find'));s+=20)g.stream(s,true)}else if(a==='iso'||a==='side'){for(let s=0;s<900&&!o;s+=20){g.stream(s,true);o=g.ZONES.find(z=>z[2]===a)}g.spawn(o[0]+20)}else if(a!=='start'){for(let s=0;s<900&&!o;s+=20){g.stream(s,true);o=g.OBS.find(q=>q.k===a&&q.s0>8)}if(!o)return null;
   g.spawn(Math.max(o.s0-(a==='hub'?-1:2),0))}
  if(a==='raft'){g.spawn(o.D.s-1);adv(40,{x:0,y:.5});adv(+(n||80),{x:0,y:0,tf:1,tr:.4})}
  else if(a==='island'||a==='door'){const q=g.SPOT.find(q=>q.t===(a==='door'?'door':'find'));if(!q)return null;g.spawn(q.s-5);Object.assign(G,{x:q.x-.6,y:q.p.y,s:q.s-4.2,offroad:true});adv(30,{x:0,y:0});adv(+(n||8),{x:0,y:.4})}
  else if(a==='mono'||a==='slab')adv(+(n||50),{x:0,y:0,tf:a==='mono'?1:0,tr:a==='slab'?-o.D.dir:0});
  else if(a==='float'||a==='glide')adv(+(n||110),{x:.3,y:1,tf:a==='glide'?1:0});
  else adv(+(n||45),{x:0,y:.7});}
 g.draw();return document.querySelector('#c').toDataURL('image/jpeg',.88)},k);
if(u)fs.writeFileSync(`/tmp/game/${tag}_${i++}.jpg`,Buffer.from(u.split(',')[1],'base64'));else console.log('no',k)}
await b.close()})()
