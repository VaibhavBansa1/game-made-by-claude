(async()=>{const{b,p}=await require('./t.js')({width:640,height:360});const E=(f,a)=>p.evaluate(f,a);await E(()=>{window.adv=(n,b)=>{const g=game;g.G.bot=b||{x:0,y:0};for(let i=0;i<n;i++)g.advance(1/60)};localStorage.clear()});
console.log('fresh',await E(()=>document.getElementById('go').textContent));
// death and coming back
console.log('death',await E(()=>{const g=game,G=g.G;g.closeMenu();g.enter('black',0);g.SV.lamp=1;G.hp=1;g.place(g.V(0,0,-13),g.V(0,1,0),0);adv(20);G.inv=0;const e=g.ENT.find(e=>e.k==='crawler');for(let i=0;i<900&&!G.dead;i++)adv(1);const d=G.dead>0;adv(140);return[d,G.hp,G.p.toArray().map(v=>v.toFixed(1))+'',g.SV.deaths]}));
// walking home through a door, buying
console.log('door',await E(()=>{const g=game,G=g.G;g.SV.boss.black=1;g.enter('black',3);const d=g.ENT.find(e=>e.t==='door');g.place(d.p.clone().add(g.V(0,0,1)),g.V(0,1,0),0);adv(60);const a=g.L.id;adv(60);g.SV.shards=200;g.openMenu('table');for(const q of [...document.querySelectorAll('.it')].slice(0,6)){q.isConnected&&q.click()}const x=[...document.querySelectorAll('.it')];x[1].click();return[a,g.L.id,g.SV.shards,JSON.stringify(g.SV.up),document.querySelectorAll('.it').length,g.ENT.filter(e=>e.t==='door').map(e=>e.to+e.open)+'']}));
// the ending
const r=await E(async()=>{const g=game,G=g.G;g.closeMenu();g.SV.abil={fold:1,grav:1};g.enter('white',3);const e=g.ENT.find(e=>e.boss);g.place(e.p.clone().add(g.V(0,-.9,2)),g.V(0,1,0),0);adv(5);e.awake=1;e.hp=0;adv(200);return[e.kneel,G.end,!!G.scene]});console.log('end',r);await E(()=>{adv(120);game.draw()});await p.screenshot({path:'/tmp/g4/e_0.jpg',type:'jpeg'});console.log('after',await E(()=>{adv(700);return[game.L.id,game.SV.done]}));await E(()=>{adv(40);game.draw()});await p.screenshot({path:'/tmp/g4/e_1.jpg',type:'jpeg'});
// saved and read back
await p.reload();await p.waitForFunction('window.game');console.log('reload',await E(()=>{game.stop();return[document.getElementById('go').textContent,game.SV.done,game.SV.shards,game.L.id]}));
// every sound once
console.log('sound',await E(()=>{const g=game;g.closeMenu();let bad=[];for(const k in g.FX)try{g.FX[k](1)}catch(e){bad.push(k+e.message)}return bad+''+Object.keys(g.FX).length}));
// relics each on
console.log('relics',await E(()=>{const g=game,G=g.G;window.adv=(n,b)=>{G.bot=b||{x:0,y:0};for(let i=0;i<n;i++)g.advance(1/60)};g.SV.relics=g.SV.eq=['long','second','heavy','paper','mirror','clock','magnet','wound','cup','echo','coat','feather'];g.enter('white',1);G.hp=5;for(let i=0;i<8;i++){for(let k=0;k<3;k++){g.strike();adv(20)}g.dash();adv(20);g.foldIn();adv(30);g.foldOut();g.jump();adv(30,{x:0,y:0,j:1});adv(60)}return[g.ENT.filter(e=>e.t==='foe'&&!e.dead).length,G.hp]}));
await b.close()})()
