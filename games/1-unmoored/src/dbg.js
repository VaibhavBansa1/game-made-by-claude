(async()=>{const{b,p}=await require('./t.js')({width:390,height:780});
console.log(await p.evaluate(()=>{const g=game,G=g.G;const o=[];G.on=true;G.bot={x:0,y:1};let t=0;
for(;t<200&&G.falls<2;t+=1/120){g.projection();if((t*120|0)%6===0)g.stream(G.s);const f=g.FRAC.find(f=>G.s>f.s0-.5&&G.s<f.s1+.5);if(G.ground&&!G.ground.block){const e=G.ground.s1-G.s;if(f?(f.gift&&e<1):(e<.45))g.inp.jump=.05}g.step(1/120);if(G.s>345&&(t*120|0)%12==0&&G.falls<1)o.push([G.s,G.x,G.y,G.vs,G.vy,G.heavy].map(v=>v.toFixed(2)).join(' '))}
o.push(...g.P.filter(p=>p.s1>335&&p.s0<390).map(p=>JSON.stringify(p,(k,v)=>typeof v==='number'?+v.toFixed(2):v)),JSON.stringify(g.FRAC),JSON.stringify(g.ZONES));return o.join('\n')}));await b.close()})()
