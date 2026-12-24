// walk to every island and along every side road, sideways jumps only by looking at where you stand
(async()=>{const{b,p}=await require('./t.js')({width:390,height:300},!!process.env.T);console.log(process.env.T?'touch':'pc',await p.evaluate(()=>{const g=game,G=g.G,out=[];g.LEARNED.v=true;let ok=0,n=0,bad=[],falls=0,lights=0,roads=0,rok=0;
for(const k of[0,1,2,3,4,5,6]){g.setOff(-400);g.openVoid(0,k);for(let s=0;s<400;s+=20)g.stream(s,true);
 for(const o of[...g.SPOT]){if(o.s>330)continue;n++;const hub=[...g.P].reverse().find(p=>p.hub&&p.s0<o.s);const f0=G.falls;let done=false;const chain=g.P.filter(p=>p.side&&p.s0<o.s+8&&p.s1>o.s-8&&Math.sign(p.x-hub.x)===Math.sign(o.x-hub.x)).sort((a,b)=>Math.abs(a.x-hub.x)-Math.abs(b.x-hub.x));
  g.spawn(hub.s0+7);let tries=0;for(let i=0;i<120*40&&!done;i++){const cur=G.ground;let t=o;if(cur&&cur!==o.p){const idx=cur.hub?0:chain.indexOf(cur)+1;t=chain[idx]||o.p;t={x:t.x,s:(t.s0+t.s1)/2}}else if(!cur&&G.tgt)t=G.tgt;if(cur)G.tgt=t;
   const dx=t.x-G.x,ds=t.s-G.s,l=Math.hypot(dx,ds)||1;G.bot={x:dx/l,y:Math.abs(ds)<.3?0:ds/l};if(cur&&cur!==o.p){const e=cur.w/2-(G.x-cur.x)*Math.sign(dx);if(e<.5)g.inp.jump=.05}
   const kOff=g.off();g.step(1/120);if(G.dead&&!G._d){G._d=1;tries++}if(!G.dead)G._d=0;if(o.used||tries>2){done=true}}
  if(o.used)ok++;else bad.push(g.ST[k].n+' '+o.t+' '+o.s.toFixed(0));falls+=G.falls-f0;if(o.t==='door'&&o.used)break}}
return `islands reached ${ok}/${n}, falls on the way ${falls}, missed: ${bad}`}));await b.close()})()
