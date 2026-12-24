(async()=>{const{b,p}=await require('./t.js')({width:390,height:300},!!process.env.T);await p.addScriptTag({path:'/tmp/game/bot.js'});
console.log(await p.evaluate(()=>{const g=game,G=g.G,out=[];g.ren.setSize(4,4,false);g.LEARNED.v=true;
// 1. long jump: every distance, and just walking off
g.begin();G.on=true;for(let s=0;s<900;s+=20)g.stream(s,true);const fs=g.FRAC.filter(f=>f.gift).slice(0,2);
for(const f of fs){const r=[];for(let d=0;d<=8;d+=.8){g.spawn(f.a-d-3);G.hold=100;const f0=G.falls;let j=0;for(let i=0;i<1200;i++){g.projection();G.bot={x:0,y:1};if(d&&!j&&G.s>f.a-d){g.inp.jump=.1;j=1}g.step(1/120);if(G.falls>f0||(G.ground&&G.s>f.b+1))break}r.push((d||'walk off')+(G.falls>f0?' DIES':' ok'))}
 for(const x of[-1,1]){g.spawn(f.a-3);const f0=G.falls;for(let i=0;i<1200;i++){G.bot={x:G.fly?x:0,y:1};g.step(1/120);if(G.falls>f0||(G.ground&&G.s>f.b+1))break}r.push('steer '+x+(G.falls>f0?' DIES':' ok'))}
 g.spawn(f.a-3);{const f0=G.falls;for(let i=0;i<1200;i++){G.bot={x:0,y:G.fly?0:1};g.step(1/120);if(G.falls>f0||(G.ground&&G.s>f.b+1))break}r.push('let go '+(G.falls>f0?' DIES':' ok'))}
 out.push('float: '+r.join(', '))}
// 2. a sloppy human: late and early jumps, wandering, forgets one jump in twelve
for(let run=0;run<3;run++){g.begin();G.on=true;const bot=mkbot(g);let lf=0,n=0,fpN=0,fpo=false,scenes=0,so=null,ap=0;const d={},tx={};let th=.5,gd=null,drift=0;let t=0;
for(;t<500;t+=1/60){g.projection();if(n++%4===0)g.stream(G.s);bot();const B=G.bot;
 if(G.ground&&G.ground!==gd){gd=G.ground;th=Math.random()<.08?-1:.2+Math.random()*1.7;drift=(Math.random()-.5)*.9}
 if(gd&&G.ground&&!gd.block&&!g.FRAC.some(f=>G.s>f.s0-.5&&G.s<f.s1)){const e=gd.s1-G.s;const nx=g.P.find(p=>!p.block&&!p.side&&p.s0>gd.s1-.1);if(nx&&nx.s0-gd.s1>.5){if(th<0)g.inp.jump=0;else if(e<th)g.inp.jump=.05}}
 if(!B.x&&Math.random()<.5&&B.y)B.x=drift*Math.sin(t*1.3);if(Math.random()<.002)G.wob=.25;if(G.wob>0){G.wob-=1/60;B.y=-1}
 g.step(1/120);g.step(1/120);if(G.fpOn&&!fpo)fpN++;fpo=G.fpOn;if(G.scene&&G.scene!==so){so=G.scene;scenes++}if(G.sh&&!ap){ap=1;out.push('  apart at '+t.toFixed(0)+'s')}if(!G.sh)ap=0;
 if(G.falls>lf){lf=G.falls;const q=[...g.OBS].reverse().find(q=>G.s>=q.s0-1&&G.s<=q.s1+3);const pp=g.P.filter(p=>!p.block&&!p.side&&p.s1>G.s-14&&p.s0<G.s+9).map(p=>`${p.s0.toFixed(1)}..${p.s1.toFixed(1)}${p.slick?'S':''}${p.kind||''}y${p.y.toFixed(1)}`);if(!q)out.push('   ? s='+G.s.toFixed(1)+' x='+G.x.toFixed(1)+' col='+G.col.toFixed(0)+' '+pp.join(' '));const k=g.ST[g.STG.filter(q=>q.s<=G.s).pop().k].n+':'+(q?q.k:'?');d[k]=(d[k]||0)+1;tx[k]=document.querySelector('#line').textContent}}
out.push(`sloppy ${run}: ${(G.s-g.off()).toFixed(0)} m, falls ${G.falls}, lights ${G.got}, panic views ${fpN}, scenes ${scenes}, `+JSON.stringify(d)+JSON.stringify(tx))}
// 3. somebody who only holds W
g.begin();G.on=true;{let lf=0;const w=[];for(let t=0;t<60;t+=1/60){g.stream(G.s);G.bot={x:0,y:1};g.projection();g.step(1/120);g.step(1/120);if(G.falls>lf){lf=G.falls;w.push(document.querySelector('#line').textContent)}}out.push('only W: falls '+G.falls+' at '+G.s.toFixed(0)+' '+[...new Set(w)].join('|'))}
return out.join('\n')}));await b.close()})()
