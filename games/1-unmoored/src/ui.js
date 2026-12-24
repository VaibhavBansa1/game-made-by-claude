(async()=>{const o=JSON.parse(process.argv[2]);for(const[w,h,m,n]of o){const{b,p}=await require('./t.js')({width:w,height:h},m);
await p.waitForTimeout(300);const s=async x=>{const buf=await p.screenshot();require('fs').writeFileSync(`/tmp/game/ui_${n}${x}.png`,buf)};
await p.evaluate(()=>{const g=game;for(let i=0;i<5;i++)g.advance(1/60);g.draw();const r=g.ren.domElement.toDataURL();const im=new Image();im.src=r;im.style.cssText='position:absolute;inset:0;width:100%;height:100%';g.ren.domElement.after(im);window.im=im;return im.decode()});await s(0);
const shot=async(x,f)=>{console.log(n,x,await p.evaluate(f));await p.evaluate(()=>{const g=game;for(let i=0;i<50;i++)g.advance(1/60);g.draw();im.src=g.ren.domElement.toDataURL();return im.decode()});await p.waitForTimeout(700);await s(x)};
await p.click('#go');await p.waitForTimeout(2200);
const st=()=>document.querySelector('#tip').textContent+' | '+document.querySelector('#line').textContent+' | '+document.querySelector('#stage').className;
await shot(1,()=>{const g=game;g.G.bot={x:0,y:.6};for(let i=0;i<60;i++)g.advance(1/60);return document.querySelector('#tip').textContent});
await shot(2,()=>{const g=game;for(let s=0;s<200;s+=20)g.stream(s,true);const o={D:{s:g.OBS.find(o=>o.k==='hub').s0+9}};for(let s=0;s<200;s+=20)g.stream(s,true);g.spawn(o.D.s-3);g.G.bot={x:0,y:0};g.advance(1/60);return document.querySelector('#tip').textContent});
await shot(3,()=>{const g=game;for(let s=0;s<200;s+=20)g.stream(s,true);const o=g.OBS.find(o=>o.k==='float');g.spawn(o.s0+3);g.G.bot={x:0,y:0};g.G.hold=64;return document.querySelector('#tip').textContent});
await shot(5,()=>{const g=game;g.openVoid(0,5);g.stream(0,true);g.spawn(5);g.G.ch=null;g.G.scene=null;g.G.shown=0;g.G.bot={x:0,y:.4};g.G.got=13;return ''});
await shot(4,()=>{game.G.bot=null;document.querySelector('#pause').click();return document.querySelector('#txt').textContent});
if(m){ // real touches: thumb on the left walks, tap on the right jumps, quick tap on the left jumps
const cd=await p.context().newCDPSession(p);const T=(type,pts)=>cd.send('Input.dispatchTouchEvent',{type,touchPoints:pts});await p.evaluate(()=>{window.im.remove();const g=game;g.begin();g.G.bot=null});await p.click('#go');await p.waitForTimeout(1300);
const run=(n)=>p.evaluate(n=>{const g=game;let a=0;for(let i=0;i<n;i++){g.step(1/120);a=Math.max(a,g.G.y)}return 's='+g.G.s.toFixed(1)+' x='+g.G.x.toFixed(1)+' top='+a.toFixed(2)},n);
const X=w*.2,Y=h*.7;await T('touchStart',[{x:X,y:Y,id:1}]);await T('touchMove',[{x:X+8,y:Y-60,id:1}]);console.log(n,'walk',await run(100));await T('touchStart',[{x:X+8,y:Y-60,id:1},{x:w*.8,y:h*.5,id:2}]);console.log(n,'walk+tap',await run(60));await T('touchEnd',[]);await run(60);console.log(n,'let go',await run(60));await T('touchStart',[{x:X,y:Y,id:3}]);await T('touchEnd',[]);console.log(n,'left tap',await run(60))}
await b.close()}})()