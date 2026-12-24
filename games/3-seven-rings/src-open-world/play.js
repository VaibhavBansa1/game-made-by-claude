// a bot plays the whole story. node play.js [t] [filmdir]
(async()=>{const fs=require('fs');const T=process.argv[2]==='t';const{b,p}=await require('./t.js')(T?{width:390,height:844}:{width:960,height:540},T);
const out=await p.evaluate(async()=>{const g=game,G=g.G,V=g.V,log=[];g.SV=g.NEW();g.enter('w');g.closeMenu();g.C.menu=0;let falls=0;const shots=[];let sN=0;
 const snap=n=>{g.draw();shots.push([n,document.querySelector('#c').toDataURL('image/jpeg',.8)])};
 let last=V(),st=0,T=0,lines=[],pl='',minFps=0;const tick=(n,b)=>{G.bot=b||{x:0,y:0,j:0};for(let i=0;i<n;i++){const f=G.fade;g.advance(1/60);T+=1/60;if(G.fade>f+.5&&T>2)falls++;const l=document.querySelector('#line').textContent+'|'+document.querySelector('#toast').textContent;if(l!==pl){pl=l;lines.push(T.toFixed(1)+' '+l)}}};
 // walk toward a point: turn the camera to it, jump when blocked or at an edge
 const walk=(f,max,until)=>{let t=0,stuck=0,away=0;last.copy(G.p);const t0=T;while(T-t0<max){if(until())return true;const q=f();if(!q){tick(10);continue}const dx=q.x-G.p.x,dz=q.z-G.p.z,d=Math.hypot(dx,dz);let yaw=Math.atan2(-dx,-dz);if(away>0){yaw+=away%2?1.1:-1.1}G.C;g.C.yaw=yaw;g.C.drag=0;
   const fx=-Math.sin(yaw),fz=-Math.cos(yaw),dn=V(0,-1,0);const c=g.cast(V(G.p.x+fx*1.5,G.p.y+.4,G.p.z+fz*1.5),dn,G.w,30);const gap=!c||c.d>3.2;const need=(gap||stuck>12)&&(G.ground||G.air>.45&&G.jumps<2&&G.v.y<0);if(need)g.jump();if(G.air>.8&&gap)g.dash();
   tick(4,{x:0,y:1,j:1});const m=Math.hypot(G.p.x-last.x,G.p.z-last.z);stuck=m<.18?stuck+4:Math.max(0,stuck-2);if(stuck>70){away=away?away+1:1;stuck=0;t=0}if(away&&(t+=4)>70){t=0;stuck=0;away=(away+1)%2?0:0}last.copy(G.p)}return false};
 const go=(k,max,until)=>walk(()=>{const q=g.goalW();return q.p||g.RC[k]},max,until);const near=k=>()=>Math.hypot(G.p.x-g.RC[k].x,G.p.z-g.RC[k].z)<50;const S=()=>g.SW(),got=()=>S().got.join();const say=(...a)=>log.push(T.toFixed(0)+'s '+a.join(' '));
 snap('home');tick(60);walk(()=>V(-2.6,0,-1),6,()=>S().st>0);say('phone',S().st);tick(90);snap('break1');tick(60);snap('break2');tick(100);snap('house');tick(120);say('home broke',S().st,'birth',g.WU.uBirth.value.toFixed(2));
 const Rg=g.RC;
 // 1 walls
 let ok=walk(()=>V(-6,0,-146),70,()=>Math.hypot(G.p.x+6,G.p.z+146)<2);say('walk to walls',ok,G.p.toArray().map(v=>v.toFixed(1)),'falls',falls);snap('walls');
 const s0=g.STAIR[0];walk(()=>V(s0.x-2.6,0,s0.z),30,()=>Math.hypot(G.p.x-s0.x+2.6,G.p.z-s0.z)<1);g.C.yaw=0;tick(10);snap('stair3d');g.foldIn();tick(40);snap('stairflat');say('fold',!!G.fold,G.fold&&G.fold.toArray());
 for(let i=0;i<900&&!S().got.includes(1);i++){const nx=g.STAIR.find(s=>s.y>G.p.y-G.h+.65&&s.x-1.3>G.p.x-.6);if(G.ground&&nx&&nx.x-1.3-G.p.x<1.1)g.jump();tick(1,{x:1,y:0,j:1});if(!G.fold){tick(200);g.C.yaw=0;g.foldIn();say('ran out at',G.p.x.toFixed(1),G.p.y.toFixed(1))}}
 say('walls got',got(),G.p.toArray().map(v=>v.toFixed(1)));tick(30);snap('wallsgot');tick(330);snap('piecehome');tick(200);
 // 2 green
 g.WS.tg=2;ok=walk(()=>{g.WS.tg=2;return g.goalW().p},150,()=>Math.hypot(G.p.x-g.TOW.x+3,G.p.z-g.TOW.z)<1.5);say('walk to green',ok,'falls',falls,G.p.toArray().map(v=>v.toFixed(1)));G.face.set(1,0,0);g.C.yaw=-Math.PI/2;tick(20);snap('green');g.gravBtn();tick(50);say('up',G.up.toArray().map(v=>Math.round(v)));snap('greenwall');
 {let st=0,t0=T;while(!S().got.includes(2)&&T-t0<40){g.C.yaw+=0;const f=g.fwd(),want=V(0,1,0);const r=g.rgt();const d=V(0,g.TOW.y-G.p.y,g.TOW.z-G.p.z).normalize();const y0=G.p.y;if(st>8&&(G.ground||G.air>.4&&G.jumps<2))g.jump();tick(3,{x:d.dot(r),y:d.dot(f),j:1});st=Math.abs(G.p.y-y0)<.1?st+3:0}}
 say('green got',got());tick(40);snap('greengot');tick(560);say('down',G.up.y.toFixed(1),G.p.toArray().map(v=>v.toFixed(1)));
 // 3 dark
 ok=walk(()=>{g.WS.tg=3;return g.goalW().p||g.RC[3]},150,near(3));say('to dark',ok,'falls',falls,G.p.toArray().map(v=>v.toFixed(1)));snap('dark');for(let k=0;k<3;k++){ok=walk(()=>{const a=g.ENT.find(a=>a.t==='phone'&&a.k===3);return a&&a.p},90,()=>S().got.includes(3)||g.WS.spot>k);say('dark',k,ok,'falls',falls,G.p.toArray().map(v=>v.toFixed(1)));if(k<2){tick(70);snap('dark'+k)}}
 say('dark got',got());tick(560);
 ok=walk(()=>{g.WS.tg=4;return g.goalW().p||g.RC[4]},150,near(4));say('to blank',ok,'falls',falls,G.p.toArray().map(v=>v.toFixed(1)));
 for(let k=0;k<3;k++){const a=g.ENT.filter(e=>e.wp&&!e.gone).sort((p,q)=>p.p.distanceTo(G.p)-q.p.distanceTo(G.p))[0];if(!a)break;const ax=a.ax;ok=walk(()=>V(a.p.x+ax.x*4,0,a.p.z+ax.z*4),90,()=>Math.hypot(G.p.x-a.p.x-ax.x*4,G.p.z-a.p.z-ax.z*4)<1.2);g.C.yaw=Math.atan2(ax.x,ax.z);tick(20);if(k===0)snap('blank');g.foldIn();tick(30);if(k===0)snap('blankflat');for(let i=0;i<200&&!a.gone;i++){const r=V().crossVectors(G.fold||V(0,0,1),G.up),dd=a.p.clone().sub(G.p).dot(r);tick(2,{x:Math.sign(dd)*(Math.abs(dd)>.3?1:.3),y:0,j:0})}say('pic',a.i,!!a.gone,ok,'falls',falls);if(G.fold)g.foldOut();tick(60)}
 tick(200);walk(()=>g.ENT.find(a=>a.t==='phone'&&a.k===4)?.p,30,()=>S().got.includes(4));say('blank got',got());tick(560);
 // 5 break
 ok=walk(()=>g.goalW().p,150,()=>S().got.includes(5));say('break got',got(),ok,'falls',falls);tick(20);snap('fall0');walk(()=>g.goalW().p,6,()=>false);snap('fall1');walk(()=>g.goalW().p,60,()=>!g.WS.fall);say('escaped',!g.WS.fall,'falls',falls,G.p.toArray().map(v=>v.toFixed(1)));tick(360);
 ok=walk(()=>g.goalW().p,80,()=>Math.hypot(G.p.x,G.p.z)<30);ok=walk(()=>V(0,0,-11),30,()=>Math.hypot(G.p.x,G.p.z+11)<1.5);tick(260);snap('homeagain');walk(()=>V(0,0,-3.6),8,()=>G.p.z>-4);ok=walk(()=>V(-2.6,0,-1),10,()=>g.WS.fin>0);say('home',ok,G.p.toArray().map(v=>v.toFixed(1)));tick(480);snap('end1');tick(420);snap('end2');tick(200);snap('end3');tick(400);say('end',document.querySelector('#h').textContent,document.querySelector('#menu').className);
 return{log,lines,shots}});
console.log(out.log.join('\n'));if(process.argv[3]){fs.mkdirSync(process.argv[3],{recursive:true});out.shots.forEach(([n,u],i)=>fs.writeFileSync(`${process.argv[3]}/${String(i).padStart(2,'0')}_${n}.jpg`,Buffer.from(u.split(',')[1],'base64')))}
fs.writeFileSync('lines.txt',out.lines.join('\n'));await b.close()})().catch(e=>{console.log('FAIL',e.message.slice(0,1500));process.exit(1)})
