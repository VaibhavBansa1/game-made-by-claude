(async()=>{const{b,p}=await require('./t.js')({width:390,height:300});console.log(await p.evaluate(()=>{const g=game,G=g.G,out=[];g.LEARNED.v=true;
for(const k of[0,1,3,4,5,6]){g.setOff(-500);g.openVoid(0,k);for(let s=0;s<300;s+=20)g.stream(s,true);
 for(const o of g.OBS.filter(o=>o.k==='gap'&&o.s0>20&&o.s1<300).slice(0,4)){const p0=[...g.P].reverse().find(p=>!p.block&&!p.side&&!p.dyn&&p.s0<o.s0-1);g.spawn(Math.max(p0.s0+1,o.s0-8));G.sh=0;G.hold=100;const f0=G.falls;const log=[];let L=0;
  for(let i=0;i<120*30;i++){G.hold=100;const pos=G.s-o.s1;/* jump far too early, then walk off sideways of the next block */G.bot={x:0,y:1};if(!G.ground&&!G.fly&&!G.dead){G.bot.y=0;G.vs=0;G.s=Math.min(G.s,o.s0+.3)}g.step(1/120);if(G.falls>L+f0){L=G.falls-f0;log.push(G.s.toFixed(1))}if(G.ground&&G.s>o.s1+.5)break}
  out.push(g.ST[k].n+' gap '+o.s0.toFixed(0)+' falls '+(G.falls-f0)+(G.s>o.s1?' passed':' STUCK ')+' cs='+G.cs.toFixed(1)+' '+log.slice(0,6))}}
return out.join('\n')}));await b.close()})()
