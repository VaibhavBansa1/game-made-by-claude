// render the real sound code offline: levels, left/right, echo length, per land
(async()=>{const fs=require('fs');const{b,p}=await require('./t.js')({width:320,height:200});
await p.evaluate(()=>{window.AudioContext=window.webkitAudioContext=class extends OfflineAudioContext{constructor(){super(2,44100*3.2,44100);window.OC=this}get state(){return'running'}resume(){}}});
const one=await p.evaluate(async()=>{const g=game,out=[];g.SV=g.NEW();g.enter('w');g.closeMenu();g.SW().st=1;g.WS.bi=1;g.SV.tut=1;for(let i=0;i<30;i++)g.advance(1/60);
 const run=async(land,f)=>{const s=g.snd();g.WS.reg=land;s.reset();f(s);const B=await OC.startRendering();const l=B.getChannelData(0),r=B.getChannelData(1);const rms=(d,a,b)=>{let q=0;for(let i=a*44100|0;i<(b*44100|0);i++)q+=d[i]*d[i];return Math.sqrt(q/((b-a)*44100))};let pk=0;for(const d of[l,r])for(let i=0;i<d.length;i++)pk=Math.max(pk,Math.abs(d[i]));return`peak ${pk.toFixed(2)} L ${rms(l,0,.6).toFixed(4)} R ${rms(r,0,.6).toFixed(4)} tail ${(rms(l,1.4,2.6)*1000).toFixed(2)}`};
 out.push('nothing '+await run(0,s=>{}));out.push('no wind '+await run(0,s=>{s.A().wg.disconnect()}));out.push('no mus '+await run(0,s=>{s.A().mus.disconnect()}));return out;
 for(let i=0;i<6;i++)out.push('clink land '+i+' '+await run(i,s=>{s.FX.clink()}));
 for(const[n,x,z]of[['left',-8,0],['right',8,0],['far right',60,0]])out.push('crash '+n+' '+await run(0,s=>{const c=g.cam,q=c.quaternion,v=g.V(x,0,z).applyQuaternion(q).add(c.position);s.from3(v,()=>s.FX.crash())}));
 for(const k of['beat','gasp','grind','hurt','free','regain'])out.push(k+' '+await run(0,s=>k==='beat'?s.FX.beat(.8):s.FX[k]()));
 return out});console.log(one.join('\n'));await b.close()})().catch(e=>{console.log('FAIL',e.message.slice(0,900));process.exit(1)})
