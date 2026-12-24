(async()=>{const mode=process.argv[2];const{b,p}=await require('./t.js')({width:390,height:300},!!process.env.T);await p.addScriptTag({path:'/tmp/game/bot.js'});
console.log(await p.evaluate(mode=>{const g=game,G=g.G,out=[];g.ren.setSize(4,4,false);
const run=(max,o,stop)=>{const bot=mkbot(g,o);let lf=G.falls,n=0,fp=0;const d=[],st=[];let seen=null;for(let t=0;t<max;t+=1/60){g.projection();if((n++)%4===0)g.stream(G.s);bot();g.step(1/120);g.step(1/120);if(G.fpOn)fp+=1/60;
 const sg=g.STG.filter(q=>q.s<=G.s).pop();if(sg!==seen){seen=sg;st.push(g.ST[sg.k].n+'@'+t.toFixed(0)+'s')}
 if(G.falls>lf){lf=G.falls;const q=[...g.OBS].reverse().find(q=>G.s>=q.s0-1&&G.s<=q.s1+3);d.push(g.ST[sg.k].n+':'+(q?q.k:'?')+'@'+(G.s-(q?q.s0:0)).toFixed(1)+' "'+document.querySelector('#line').textContent.slice(0,30)+'"')}if(stop&&stop())break}
 return{m:(G.s-g.off()).toFixed(0),d,st,fp:fp.toFixed(0),got:G.got,mem:G.mem,hold:G.hold.toFixed(0),panic:G.panic.toFixed(2)}};
if(mode==='lesson'){localStorage.clear();g.LEARNED.v=false;g.begin();G.on=true;const r=run(200,{},()=>g.STG.filter(q=>q.s<=G.s).length>1&&G.s>g.STG[1].s+8);out.push(JSON.stringify(r)+' learned='+g.LEARNED.v)}
if(mode.startsWith('long')){g.LEARNED.v=true;g.begin();G.on=true;const r=run(700,{jumpAt:mode==='long2'?3:null});out.push(JSON.stringify(r,null,0))}
if(mode.startsWith('r')){const k=+mode[1];g.LEARNED.v=true;g.begin();G.on=true;for(let rep=0;rep<4;rep++){g.setOff(-(rep*300+1));g.openVoid(0,k);g.stream(0,true);g.spawn(0);G.sh=0;const e=()=>g.STG[1]&&G.s>g.STG[1].s+2;const r=run(200,{},e);out.push(g.ST[k].n+' '+JSON.stringify(r))}}
return out.join('\n')},mode));await b.close()})()
