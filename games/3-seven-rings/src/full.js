// one unbroken game from a fresh start through a door, a reload and the sounds; also idle hints and falling
(async()=>{const{b,p}=await require('./t.js')({width:320,height:200});
console.log(await p.evaluate(async()=>{const g=game,G=g.G,RM=g.RM,o=[];const adv=(n,b)=>{G.bot=b||{x:0,y:0};for(let i=0;i<n;i++)g.advance(1/60)};document.querySelector('#go').click();adv(60);
 // only ever running and jumping: do the hints and the thread arrive?
 for(let i=0;i<5000&&RM.lap<5;i++){if(G.ground&&!g.cast(G.p.clone().add(g.V(0,0,-.9)),g.V(0,-1,0),.1,2)||G.wall&&i%15==0)g.jump();g.C.yaw=0;adv(1,{x:-G.p.x*.3,y:1})}o.push(['laps',RM.lap,G.goal,document.querySelector('#way').className]);
 // run backwards for a lap
 const l0=RM.lap;for(let i=0;i<1500&&RM.lap===l0;i++){if(G.ground&&!g.cast(G.p.clone().add(g.V(0,0,.9)),g.V(0,-1,0),.1,2)||G.wall&&i%15==0)g.jump();adv(1,{x:-G.p.x*.3,y:-1})}o.push(['back lap',RM.lap,G.p.z.toFixed(1)]);
 // fall
 g.place(g.V(0,1,-15),g.V(0,1,0),0);adv(60);g.G.p.x=30;adv(240);o.push(['after fall',G.p.toArray().map(v=>v.toFixed(1)).join(),G.hp]);
 for(const k of ['a','b','c'])g.lightUp(k,G.p);o.push(['open',RM.open,G.goal]);for(let i=0;i<2000&&g.L.id==='r1';i++){if(G.ground&&!g.cast(G.p.clone().add(g.V(0,0,-.9)),g.V(0,-1,0),.1,2)||G.wall&&i%15==0)g.jump();g.C.yaw=0;adv(1,{x:-G.p.x*.3,y:1})}adv(120);o.push(['now in',g.L.id,'fold',g.SV.abil.fold]);
 g.openMenu('pause');o.push([document.querySelector('#h').textContent,document.querySelector('#leave').hidden]);let s=0;for(const k in g.FX){try{g.FX[k](1);s++}catch(e){o.push(k+e.message)}}o.push('sounds '+s);return o.join('\n')}));
await p.reload();await p.waitForFunction('window.game');console.log('reload',await p.evaluate(()=>[document.querySelector('#go').textContent,game.L.id].join()));await b.close()})()
