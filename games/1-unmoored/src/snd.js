(async()=>{const{b,p}=await require('./t.js')({width:390,height:300});await p.click('#go');console.log(await p.evaluate(async()=>{const g=game,G=g.G,[AC,A]=g.AU();if(!AC)return 'no audio context';const an=AC.createAnalyser();an.fftSize=2048;A.out.connect(an);const buf=new Float32Array(2048),out=[AC.state];
const meas=async ms=>{let pk=0,e=0,n=0;const t=performance.now();while(performance.now()-t<ms){an.getFloatTimeDomainData(buf);let m=0;for(const v of buf){m=Math.max(m,Math.abs(v));e+=v*v;n++}pk=Math.max(pk,m);await new Promise(r=>setTimeout(r,40))}return 'peak '+pk.toFixed(2)+' rms '+Math.sqrt(e/n).toFixed(3)};
for(let k=0;k<7;k++){g.openVoid(0,k);g.stream(0,true);g.spawn(4);G.vs=7;for(let i=0;i<3;i++)g.advance(1/60);out.push(g.ST[k].n+' music '+await meas(3800))}
A.mus.gain.value=0;await meas(1500);
for(const k in g.FX){try{G.t+=5;g.FX[k](1)}catch(e){out.push('THROW '+k+' '+e.message)}out.push(k+' '+await meas(350))}
return out.join('\n')}));await b.close()})()
