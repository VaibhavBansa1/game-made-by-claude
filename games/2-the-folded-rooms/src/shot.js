// node shot.js WxH tag 'js expr' ...   each expression sets a scene up; g=game
(async()=>{const fs=require('fs');const[w,h]=process.argv[2].split('x').map(Number),tag=process.argv[3];const{b,p}=await require('./t.js')({width:w,height:h},w<h);let i=0;
for(const k of process.argv.slice(4)){const u=await p.evaluate(k=>{const g=game,G=g.G;const adv=(n,b)=>{G.bot=b||{x:0,y:0};for(let i=0;i<n;i++)g.advance(1/60)};const go=(id,x,y,z,f)=>{g.enter(id,0);const v=g.V(x,y,z);g.place(v,g.V(0,1,0),f||0)};
 g.closeMenu();g.C.menu=0;g.SV.abil={fold:1,grav:1};const V=g.V;let r;try{r=eval(k)}catch(e){return'!'+e.stack}g.draw();return document.querySelector('#c').toDataURL('image/jpeg',.88)},k);
 if(u[0]==='!')console.log(k,u);else fs.writeFileSync(`/tmp/g4/${tag}_${i}.jpg`,Buffer.from(u.split(',')[1],'base64'));i++}await b.close()})()
