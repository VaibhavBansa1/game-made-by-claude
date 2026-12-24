(async()=>{const mob=process.argv[2]==='m';const spots=process.argv.slice(3).map(Number);
const{b,p}=await require('./t.js')(mob?{width:390,height:780}:{width:960,height:560},mob);
await p.evaluate(()=>{document.querySelector('#go').click()});
for(const s of spots){const u=await p.evaluate(s=>{const g=game,G=g.G;const q=[...g.P].reverse().find(p=>p.s0<=s&&p.kind===0);g.spawn(Math.min(Math.max(s,q.s0+1),q.s1-6));G.bot={x:0,y:1};for(let i=0;i<45;i++){g.advance(1/60);if(G.s>q.s1-1.5)G.bot.y=0}g.draw();return document.querySelector('#c').toDataURL('image/jpeg',.85)},s);
require('fs').writeFileSync(`/tmp/game/s_${mob?'m':'d'}_${s}.jpg`,Buffer.from(u.split(',')[1],'base64'))}
await b.close()})()
