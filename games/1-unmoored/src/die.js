(async()=>{const{b,p}=await require('./t.js')({width:390,height:780});
console.log(await p.evaluate(()=>{const g=game,G=g.G,o=[];
// jump at every distance before a long-gap edge, and see which arrive
g.begin();G.on=true;for(let s=0;s<900;s+=20)g.stream(s,true);const f=g.FRAC.find(f=>f.gift);if(!f)return 'none';
for(let d=.2;d<7;d+=.8){g.spawn(f.s1-.6-d-5);G.bot={x:0,y:1};const f0=G.falls;let j=0;for(let i=0;i<900;i++){g.projection();if(!j&&G.s>f.s1-.6-d){g.inp.jump=.1;j=1}g.step(1/120);if(G.falls>f0)break;if(j&&G.ground&&G.s>f.s1+5)break}o.push(d.toFixed(1)+(G.falls>f0?' dies':' ok'))}
return 'long jump, metres before the edge: '+o.join(', ')}));await b.close()})()
