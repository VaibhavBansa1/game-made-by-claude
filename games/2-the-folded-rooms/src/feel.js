(async()=>{const{b,p}=await require('./t.js')({width:320,height:200});
const key=(t,c)=>p.evaluate(([t,c])=>dispatchEvent(new KeyboardEvent(t,{code:c,key:c==='Space'?' ':c.slice(-1).toLowerCase(),bubbles:true})),[t,c]);
const adv=(s)=>p.evaluate(s=>{const g=game;let m=-99,f=0;for(let i=0;i<s*60;i++){g.advance(1/60);const h=g.G.p.clone().dot(g.G.up);m=Math.max(m,h);if(g.G.free)f=1}return{m:+m.toFixed(2),f,p:g.G.p.toArray().map(v=>+v.toFixed(1)),gr:!!g.G.ground}},s);
const start=(id,x,y,z)=>p.evaluate(([id,x,y,z])=>{const g=game;g.SV=g.NEW();g.closeMenu();g.C.menu=0;g.enter(id,0);g.place(g.V(x,y,z),g.V(0,1,0),0);g.G.bot=null;for(let i=0;i<60;i++)g.advance(1/60);window.__y0=g.G.p.y},[id,x,y,z]);
const press=async(s)=>{await key('keydown','Space');const r=await adv(s);await key('keyup','Space');return r};
for(const h of [.05,.2,.35,.5,.65,.8,1]){await start('black',0,1,0);const a=await press(h),c=await adv(1.2);console.log('hold',h,'free',a.f|c.f,'peak',Math.max(a.m,c.m))}
await start('black',0,1,0);let a=await press(.1);a=await adv(.2);let c=await press(.1),d=await adv(1.2);console.log('double tap',a.f|c.f|d.f,'peak',Math.max(a.m,c.m,d.m));
await start('black',0,1,0);let fr=0;for(let i=0;i<8;i++){fr|=(await press(.08)).f;fr|=(await adv(.12)).f}console.log('mashing free',fr);
// run at boxes of growing height
for(const H of [.8,1.5,2.2,3,3.6,4.2,5]){for(const mode of ['walk','one','two']){await start('black',0,1,0);await p.evaluate(H=>{const g=game,q=g.G.p.clone();g.SOL.push({c:[0,H/2,q.z-5],h:[4,H/2,2.5]})},H);await key('keydown','KeyW');let f=0;if(mode==='walk')await adv(1.5);else{await adv(.25);f|=(await press(.12)).f;await adv(.2);if(mode==='two')f|=(await press(.12)).f}await adv(.5);await key('keyup','KeyW');const e=await adv(.8);console.log('box',H,mode,'end y',e.p[1],'free',f|e.f)}}
await b.close()})()
