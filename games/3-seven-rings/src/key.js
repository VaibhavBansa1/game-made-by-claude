(async()=>{const{b,p}=await require('./t.js')({width:320,height:200});
const ev=s=>p.evaluate(s);await p.click('#go');await ev('for(let i=0;i<30;i++)game.advance(1/60)');
const jump=async(hold)=>{await p.keyboard.down('Space');const r=await ev(`(()=>{const G=game.G,y0=G.p.y;let m=0;window.y0=y0;for(let i=0;i<${hold};i++){game.advance(1/60);m=Math.max(m,G.p.y-y0)}return m})()`);await p.keyboard.up('Space');return ev(`(()=>{let m=${r};for(let i=0;i<120;i++){game.advance(1/60);m=Math.max(m,game.G.p.y-y0)}return m.toFixed(2)+' free '+game.G.free+' y '+(game.G.p.y-y0).toFixed(2)})()`)};
console.log('tap',await jump(3),'| hold',await jump(40),'| hold 3s',await jump(180));
await ev('game.backTo(5);game.SV.abil={grav:1};for(let i=0;i<60;i++)game.advance(1/60)');
await p.keyboard.down('KeyW');await ev('for(let i=0;i<50;i++)game.advance(1/60)');await p.keyboard.up('KeyW');await p.keyboard.down('KeyD');await ev('for(let i=0;i<20;i++)game.advance(1/60)');await p.keyboard.up('KeyD');await p.keyboard.press('KeyQ');await ev('for(let i=0;i<100;i++)game.advance(1/60)');
console.log('Q',await ev('[game.G.up.toArray()+"",game.G.pz&&game.G.pz.b[0].at+"",game.G.p.toArray().map(v=>v.toFixed(1))+"",document.querySelector("#goal")?.textContent]'));
await p.reload();await p.waitForFunction('window.game');await ev('game.stop()');console.log('reload',await ev('[document.querySelector("#go").textContent,document.querySelector("#h").textContent,game.SV.cp,game.SV.abil.grav,game.G.p.z.toFixed(0)]'));
await p.click('#go');await ev('for(let i=0;i<60;i++)game.advance(1/60)');await p.click('#pause').catch(()=>{});await p.keyboard.press('Escape');console.log('menu',await ev('[G=game.G.on,document.querySelector("#leave").textContent,document.querySelector("#old").hidden]'));
await ev('document.querySelector("#old").click();for(let i=0;i<200;i++)game.advance(1/60)');console.log('old rooms',await ev('[game.L.id,game.L.name,game.G.on]'));await b.close()})()
