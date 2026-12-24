(async()=>{const{b,p}=await require('./t.js')({width:390,height:780},true);const fs=require('fs');let i=0;
await p.evaluate(()=>{game.G.on=true});
for(const[form,back,fp]of[[0,0,0],[1,0,0],[2,0,0],[0,1,0],[0,0,1],[1,0,1],[2,0,1],[2,1,0]]){
const u=await p.evaluate(([form,back,fp])=>{const g=game,G=g.G;g.begin();G.on=true;G.form=form;g.spawn(4);G.bot={x:0,y:.5};g.hU.uSt.value=form;for(let i=0;i<60;i++)g.advance(1/60);if(fp){G.panic=.9;G.fpOn=true;G.fpT=0;for(let i=0;i<50;i++)g.advance(1/60);g.draw()}
 else{const c=g.cam;c.fov=40;const a=back?2.5:.35;c.position.set(Math.sin(a)*3.2,1.5,Math.cos(a)*3.2);c.up.set(0,1,0);c.lookAt(-.1,1.0,0);c.updateProjectionMatrix();c.updateMatrixWorld();g.draw()}return document.querySelector('#c').toDataURL('image/jpeg',.9)},[form,back,fp]);
fs.writeFileSync(`/tmp/game/n_${i++}.jpg`,Buffer.from(u.split(',')[1],'base64'))}await b.close()})()
