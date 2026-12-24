// what share of a walk counts as standing on the ground, at several frame rates
(async()=>{const{b,p}=await require('./t.js')({width:480,height:270},false);
console.log(JSON.stringify(await p.evaluate(()=>{const g=game,G=g.G,V=g.V,out={};g.closeMenu();g.C.menu=0;const A=g.AN||null;
const rates={30:()=>1/30,50:()=>1/50,'60 even':()=>1/60,'60 real (jitter)':()=>1/60+(Math.random()-.5)*.003,75:()=>1/75,90:()=>1/90,120:()=>1/120,144:()=>1/144,165:()=>1/165,240:()=>1/240,'uneven 20-60':()=>1/60+Math.random()*.033};
for(const lane of[0,1,2,3,4,5])for(const k in rates){const c=g.RC[lane];g.SW().st=1;g.WS.look=0;const X=c.x+(lane?4:0),Z=c.z+(lane?8:-12);G.up.set(0,1,0);G.p.set(X,30,Z);g.solids(true);let q=null;for(const s of g.SOL)if(Math.abs(X-s.c[0])<s.h[0]&&Math.abs(Z-s.c[2])<s.h[2]){const t=s.c[1]+s.h[1];if(t<30&&(q===null||t>q))q=t}
 g.place(V(X,(q??0)+.02,Z),V(0,1,0),0);G.bot={x:0,y:0,j:0};let t=0;while(t<1){const d=rates[k]();g.advance(d);t+=d}
 let on=0,n=0,lands=0,w=!!G.ground,cy=0,hy=0;t=0;let x0=G.p.clone();while(t<3){G.bot={x:0,y:1,j:0};const d=rates[k]();g.advance(d);t+=d;n++;const o=!!G.ground;if(o)on++;if(o&&!w)lands++;w=o}
 (out[k]||=[]).push(`${Math.round(on/n*100)}%/${lands}`)}
return out}),null,1).replace(/\n\s+"\d%/g,' '));await b.close()})()
