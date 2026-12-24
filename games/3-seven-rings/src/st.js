// stone pictures: node st.js WxH tag 'expr'...
(async()=>{const fs=require('fs');const[w,h]=process.argv[2].split('x').map(Number),tag=process.argv[3];const{b,p}=await require('./t.js')({width:w,height:h},w<h);let i=0;await p.waitForFunction('game.SG.ready',null,{timeout:60000}).catch(()=>console.log('not ready'));
for(const k of process.argv.slice(4)){const u=await p.evaluate(k=>{const g=game,G=g.G,V=g.V;const adv=(n,b)=>{G.bot=b||{x:0,y:0};for(let i=0;i<n;i++)g.advance(1/60)};const at=(x,y,z,yaw=0)=>{g.place(V(x,y,z),V(0,1,0),yaw);G.fade=0};
 g.closeMenu();g.C.menu=0;document.querySelector('#hud').style.display='none';try{eval(k)}catch(e){return'!'+e.stack}g.draw();return document.querySelector('#c').toDataURL('image/jpeg',.92)},k);
 if(u[0]==='!')console.log(k,u);else fs.writeFileSync(`/tmp/g5/${tag}_${i}.jpg`,Buffer.from(u.split(',')[1],'base64'));i++}await b.close()})()
