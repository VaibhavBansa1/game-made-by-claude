(async()=>{const{b,p}=await require('./t.js')({width:1280,height:720});let i=0;
const shot=async()=>{await p.evaluate('game.draw()');await p.waitForTimeout(250);await p.screenshot({path:`/tmp/g5/gl_${i++}.jpg`,type:'jpeg',quality:88})};
const adv=n=>p.evaluate(`for(let i=0;i<${n};i++)game.advance(1/60)`);
await adv(120);await shot();await p.click('#go');await adv(10);await shot();await adv(25);await shot();
await p.keyboard.down('KeyW');await p.keyboard.down('KeyA');await adv(30);await shot();await adv(40);await shot();await adv(40);await shot();await p.keyboard.up('KeyW');await p.keyboard.up('KeyA');await adv(60);await shot();await adv(60);await shot();
await p.evaluate('game.place(game.V(-3.3,0,-2.75),game.V(0,1,0),0)');await adv(30);await shot();await b.close()})()
