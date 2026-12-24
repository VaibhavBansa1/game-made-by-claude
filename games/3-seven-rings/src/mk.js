// random hands: wander, jump, dash and turn gravity anywhere, then ask: inside a wall? stuck? still solvable? camera in a wall?
const fs=require('fs');(async()=>{const{b,p}=await require('./t.js')({width:320,height:200});await p.evaluate(fs.readFileSync('/tmp/g5/botlib.js','utf8'));
for(const cp of [1,2,3,4,5,6,7,8]){const r=await p.evaluate(([cp,n])=>{const g=game,G=g.G,V=g.V;g.SV=g.NEW();g.enter('c1');const B=mkBot();const out={cp,inside:0,cam:0,camN:0,falls:0,stuck:0,uns:0,turns:0,far:0,ex:[],zmin:0,zmax:-999};
 const ins=(q,m)=>g.SOL.find(s=>(!s.gate||s.on)&&[0,1,2].every(i=>Math.abs(q.getComponent(i)-s.c[i])<s.h[i]-m));
 for(let k=0;k<n;k++){g.SV.abil={grav:cp>1?1:0};g.G.on=true;g.C.menu=0;g.G.go=null;g.SCN.ph=3;g.backTo(cp,true);for(let c=0;c<40;c++){const dx=Math.random()*2-1,dy=Math.random()*2-1,L=20+Math.random()*50|0;const a=Math.random();if(a<.35)g.jump();else if(a<.6){const u=G.up.clone();g.gravBtn();if(u.dot(G.up)<.9)out.turns++}else if(a<.7)g.dash();g.C.yaw+=(Math.random()-.5)*1.2;
   for(let i=0;i<L;i++){if(i%17==9&&Math.random()<.3)g.jump();const q=G.p.clone();B.step({x:dx,y:dy});if(G.fade>.95&&q.distanceTo(G.p)>3)out.falls++;const s=ins(G.p,.05);if(s){out.inside++;if(out.ex.length<4)out.ex.push('in '+G.p.toArray().map(v=>v.toFixed(1))+' dyn'+(s.dyn||0)+' up'+G.up.toArray())}
     if(i%5==0&&G.t%1<.9){out.camN++;const s2=ins(g.cam.position,.02);if(s2){out.cam++;if(out.ex.length<8&&Math.random()<.2)out.ex.push('sh'+G.shake.toFixed(2)+' cd'+g.C.cd.toFixed(2)+' depth'+Math.min(...[0,1,2].map(i=>s2.h[i]-Math.abs(g.cam.position.getComponent(i)-s2.c[i]))).toFixed(2)+' cam '+g.cam.position.toArray().map(v=>v.toFixed(1))+' p '+G.p.toArray().map(v=>v.toFixed(1))+' dyn'+(s2.dyn||0))}}
     out.zmin=Math.min(out.zmin,G.p.z);out.zmax=Math.max(out.zmax,G.p.z)}
   if(G.pz&&!g.answer(G.pz))out.uns++}
   // can the body still move?
   for(let i=0;i<120;i++)B.step();const q=G.p.clone();let mv=0;for(const[x,y]of[[1,0],[-1,0],[0,1],[0,-1]]){for(let i=0;i<30;i++)B.step({x,y});mv=Math.max(mv,q.distanceTo(G.p))}if(mv<.5){out.stuck++;out.ex.push('stuck '+G.p.toArray().map(v=>v.toFixed(1)))}}
 return out},[cp,+process.argv[2]||25]);console.log(JSON.stringify(r))}await b.close()})()
