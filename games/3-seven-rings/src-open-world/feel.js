(async()=>{const fs=require('fs');const T=process.argv[2]==='t';const{b,p}=await require('./t.js')(T?{width:390,height:844}:{width:960,height:540},T);
const r=await p.evaluate(()=>{const g=game,G=g.G,V=g.V,o=[],shots={},adv=(s,dt=1/60)=>{for(let t=0;t<s;t+=dt)g.advance(dt)},snap=n=>{g.WU.uGl.value=0;G.fade=0;g.draw();shots[n]=document.querySelector('#c').toDataURL('image/jpeg',.9)};
 g.SV=g.NEW();g.enter('w');g.closeMenu();g.C.menu=0;const s=g.SW();s.st=1;g.WS.bi=1;G.bot={x:0,y:0,j:0};adv(.5);
 // tutorial with real actions
 const st=()=>g.FE.i+':'+document.querySelector('#tip').textContent;o.push(st());g.FE.did.look=1;adv(1);o.push(st());G.bot.x=1;adv(.7);G.bot.x=-1;adv(1);G.bot.x=0;adv(1);o.push(st());g.jump();adv(1.6);o.push(st());g.jump();G.bot.j=1;adv(.3);G.bot.j=0;g.jump();adv(1.8);o.push(st());g.dash();adv(1.2);o.push(st());g.strike();adv(1.2);o.push(st());
 G.bot.j=1;g.jump();adv(1.6);o.push('free '+(G.free>0)+' '+st());G.bot.j=0;adv(.1);g.jump();adv(2);o.push(st());g.G.botL=[0,1];adv(1.6);snap('lean');G.botL=null;adv(1.2);o.push('done '+g.SV.tut+' at '+G.p.toArray().map(v=>v.toFixed(0)));
 // boards
 for(const b of g.BOARD){const a=g.ENT.find(a=>a.t==='slab'&&a.b===b);const q=b.at(2,-1.9);G.p.set(q.x,q.y+1,q.z);g.solids(true);const h=g.topAt(q.x,q.z);g.place(V(q.x,(h??q.y)+.1,q.z),V(0,1,0),Math.PI);for(let i=0;i<30&&!g.SW().st;i++);
  const D=[[1,0],[-1,0],[0,1],[0,-1]],W=b.w.map(String),go=(x,z,d)=>{while(x+d[0]>=0&&x+d[0]<5&&z+d[1]>=0&&z+d[1]<5&&!W.includes([x+d[0],z+d[1]]+'')){x+=d[0];z+=d[1]}return[x,z]};
  const Q=[[b.s,[]]],see=new Set([b.s+'']);let path=null;while(Q.length&&!path){const[c,h]=Q.shift();for(const d of D){const n=go(c[0],c[1],d);if(see.has(n+''))continue;see.add(n+'');const H=[...h,d];if(n+''===b.t+'')path=H;Q.push([n,H])}}
  adv(.3);if(b.i===0)snap('board');for(const d of path){const f=g.fwd(),r=g.rgt();G.botL=[d[0]*r.x+d[1]*r.z,d[0]*f.x+d[1]*f.z];adv(.45);G.botL=null;adv(1.6);const c=g.V(b.at(2,-1.9).x,G.p.y,b.at(2,-1.9).z);if(G.p.distanceTo(c)>9){G.p.copy(c);G.p.y+=1}}
  o.push('board '+b.i+' moves '+path.length+' solved '+!!a.ok+' hp '+g.SV.up.hp+' foes '+g.ENT.filter(e=>e.t==='foe').length)}
 // push by walking
 // shatter
 G.hp=4;const was=g.WS.reg,h0=G.hp;adv(1);g.SW().got=[];let ok=g.shatterW();adv(2.5);o.push('shatter '+ok+' from '+was+' to '+g.WS.reg+' hp '+h0+'>'+G.hp+' ground '+!!G.ground+' dead '+G.dead);snap('fell');
 adv(9);G.panic=0;G.hp=4;
 // panic by zigzag
 let fpAt=null;for(let i=0;i<60&&!G.fpOn;i++){G.bot={x:i%2?1:-1,y:0,j:0};adv(.28)}o.push('panic '+G.panic.toFixed(2)+' fp '+G.fpOn);G.panic=.9;G.fpC=0;for(let i=0;i<40&&!G.fpOn;i++){G.panic=.9;adv(.5)}G.bot={x:0,y:1,j:0};adv(.7);snap('fp');g.C.pit=.75;adv(.05);snap('fpdown');g.C.pit=.08;g.strike();adv(.12);snap('fpstrike');G.bot={x:0,y:0,j:0};let t=0;while(G.fpOn&&t<12){adv(.1);t+=.1}o.push('calm after '+t.toFixed(1)+'s panic '+G.panic.toFixed(2));
 return{o,shots}});console.log(r.o.join('\n'));for(const k in r.shots)fs.writeFileSync('fe_'+k+'.jpg',Buffer.from(r.shots[k].split(',')[1],'base64'));if(T)await p.screenshot({path:'fe_t.jpg',type:'jpeg'});await b.close()})().catch(e=>{console.log('FAIL',e.message.slice(0,1500));process.exit(1)})
