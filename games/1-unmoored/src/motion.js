(async()=>{const{b,p}=await require('./t.js')({width:390,height:780},true);
console.log(await p.evaluate(()=>{const g=game,G=g.G,M=g.MO;let T=1e6;performance.now=()=>T;const out=[];
const go=(sec,fn,sg)=>{const n=sec*60;for(let i=0;i<n;i++){T+=1000/60;const t=i/60,r=fn(t),p=r.p,q=r.r||0;const gv=[-Math.sin(q)*9.8,Math.sin(p)*Math.cos(q)*9.8,Math.cos(p)*Math.cos(q)*9.8];
 const u=gv.map(v=>v/9.8),f=[0,Math.cos(p),-Math.sin(p)];const a=[0,1,2].map(k=>u[k]*(r.u||0)+f[k]*(r.f||0)+(k==0?(r.x||0):0));
 const s=sg;g.onMotion({acceleration:{x:a[0]*s,y:a[1]*s,z:a[2]*s},accelerationIncludingGravity:{x:(gv[0]+a[0])*s,y:(gv[1]+a[1])*s,z:(gv[2]+a[2])*s}});g.projection();g.step(1/120);g.step(1/120)}};
for(const sg of[1,-1]){g.begin();G.on=true;g.setMode(true);M.sg=0;M.seen=0;M.g=[0,0,0];const P=1.0,s=()=>`s=${G.s.toFixed(1)} x=${G.x.toFixed(1)} down=${G.down} tf=${M.tf.toFixed(2)} tr=${M.tr.toFixed(2)}`;
go(1,t=>({p:P}),sg);out.push(`sign ${sg} still: `+s());
const gait=t=>3*Math.max(0,Math.sin(t*2*Math.PI*1.8))-1.2;
go(2,t=>({p:P+.05*Math.sin(t*11),u:gait(t),f:t<.3?2.5:.8*Math.sin(t*22)}),sg);out.push('walk fwd 2s: '+s());
go(1.5,t=>({p:P}),sg);out.push('stop: '+s());
go(1.2,t=>({p:P,u:gait(t),f:t<.3?-2.5:0}),sg);out.push('walk back 1.2s: '+s());go(1.5,t=>({p:P}),sg);
go(.5,t=>({p:P,x:t<.25?2.5:0}),sg);out.push('push right: '+s());go(1.5,t=>({p:P}),sg);
go(.9,t=>({p:P-Math.min(.6,t*2)}),sg);out.push('tilt fwd: '+s());go(3,t=>({p:P}),sg);
g.begin();G.on=true;go(.9,t=>({p:P,r:Math.min(.6,t*2)}),sg);out.push('tilt right: '+s());go(2,t=>({p:P}),sg);
g.begin();G.on=true;go(1.2,t=>({p:P,x:30*Math.sin(t*2*Math.PI*4)}),sg);out.push('hard shake: sh='+G.sh.toFixed(2)+' '+G.fate);}
return out.join('\n')}));
await b.close()})()
