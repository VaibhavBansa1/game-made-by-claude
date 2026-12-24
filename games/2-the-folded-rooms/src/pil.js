(async()=>{const{b,p}=await require('./t.js')({width:320,height:200});await p.evaluate(require('fs').readFileSync('/tmp/g4/botlib.js','utf8'));
console.log(await p.evaluate(()=>{const g=game,o=[];for(const mode of ['double','grav']){g.SV=g.NEW();g.enter('black',0);const B=mkBot();B.god=1;g.place(g.V(-7.6,2.5,-43),g.V(0,1,0),0);g.SV.abil={};for(const e of g.ENT)if(e.t==='foe')g.kill(e);for(let i=0;i<30;i++)B.step();let best=0;const d=()=>{const v=B.dir(g.V(-13.5,0,-43));v.normalize();return{x:v.dot(g.rgt()),y:v.dot(g.fwd())}};
 if(mode==='double'){g.jump();for(let i=0;i<120;i++){if(i===26)g.jump();B.step(i>5?d():{x:0,y:0});best=Math.max(best,g.G.p.y)}}
 else{g.jump();for(let i=0;i<330;i++){const q=g.G.free||window.dn?d():{x:0,y:0};B.step({...q,j:g.G.p.y<8.8&&!window.dn});best=Math.max(best,g.G.p.y);if(g.G.free&&g.G.p.x<-12.6){window.dn=1;g.jump()}}}
 o.push([mode,+best.toFixed(2),B.pos(),!!g.G.ground,B.log.join('|')])}return JSON.stringify(o)}));
// first gap with running jumps from different places, first person who only follows the goal text
console.log(await p.evaluate(()=>{const g=game,o=[];for(const z of [-5,-6,-6.6,-7,-7.3]){g.SV=g.NEW();g.enter('black',0);const B=mkBot();let j=0;for(let i=0;i<140;i++){if(!j&&g.G.p.z<z){g.jump();j=1}B.step({x:0,y:1})}o.push([z,B.pos(),B.log.join()])}return JSON.stringify(o)}));
await b.close()})()
