import re
def ed(f,L):
    s=open(f).read()
    for a,b in L:
        assert a in s,(f,a[:70]); s=s.replace(a,b,1)
    open(f,'w').write(s)
# ---------- level
ed('level.txt',[
("seq:['gap','mono','iso','slab','glide','gap']","seq:['hub','mono','raft','iso','slab','hub','glide']"),
("seq:['gap','slab','hole','fold','iso','block','float']","seq:['gap','slab','hub','hole','fold','raft','iso','block','hub','float']"),
("seq:['swim','swim','mono','swim','float','swim']","seq:['swim','hub','swim','mono','raft','swim','hub','float']"),
("seq:['drum','gap','move','fold','side','drum','hole','move']","seq:['drum','hub','move','fold','raft','side','drum','hub','hole','move']"),
("seq:['gap','glide','block','fold','gap','glide','block','float']","seq:['gap','glide','hub','block','fold','raft','glide','hub','float']"),
("seq:['gap','mono','float','fold','side','slab','gap']","seq:['hub','mono','float','raft','fold','side','hub','slab']"),
("seq:['piston','block','glide','fold','piston','mono','block']","seq:['piston','hub','glide','fold','raft','piston','mono','hub','block']"),
("const LESSON=['walk','gap','mono','slab','hole','glide','float'];","""const LESSON=['walk','gap','mono','hub','raft','glide','float'];
// how hard the path is written. It rises while you do well and drops when you fall
const SK={v:TOUCH?.15:.55};"""),
("const real=p=>!p.block&&!p.dyn;","const real=p=>!p.block&&!p.dyn&&!p.side;"),
("g=RR(2.1,mix(2.9,4,I)),s=gen.s","g=RR(2.0,mix(2.5,4,I))*mix(.88,1.22,SK.v),s=gen.s"),
("  iso(){zone('iso')}","""  // a raft with no engine: it slides whichever way you tilt the world
  raft(){const a=put(12,6),g=RR(20,28),bend=(R()<.5?-1:1)*RR(3,5),D={t:'raft',slot:gen.slot++%8,x:a.x,y:a.y,s:a.s1+.1,H:4.6,w:4.4,ox:0,os:0,vx:0,vs:0,done:false,g};raft(D);DYN.push(D);
    D.p={x:D.x,y:D.y,s0:D.s,s1:D.s+D.H,w:D.w,kind:0,amp:0,ph:0,disp:0,dyn:true,raft:D};P.push(D.p);gen.s+=g;gen.x+=RR(-1.5,1.5);const b=put(16,9);D.next=b;D.end=b.s0-.1;obs('raft',a.s0+3,b.s0+.5,{D});
    for(let i=0;i<7;i++){const t=(i+1)/8;FR.push({x:mix(a.x,b.x,t)+Math.sin(t*6.28)*bend,y:a.y+.9,s:mix(D.s+3,b.s0-1,t),t:0})}},
  // an open place: something to find on one side, a door or a second road on the other
  hub(){const s=gen.s,h=put(17,12.5,{hub:1}),z0=h.s0+8,sd=R()<.5?-1:1;obs('hub',s+1,h.s1-1);
    island(h,sd,z0,'find');const hard=R()<.5||!LEARNED.v;if(hard)road(h,-sd,z0);else island(h,-sd,z0,'door');
    const p=put(30,5.6);row(p.s0+4,p.s0+12,3)},
  iso(){zone('iso')}"""),
("function zone(k){","""// ground beside the path. You never have to go there
function off(x,y,s0,len,w,o={}){const p={x,y,s0,s1:s0+len,w,kind:0,amp:0,ph:0,disp:0,side:true,...o};P.push(p);emit(p);return p}
function island(h,sd,z,what){let x=h.x+sd*h.w/2,y=h.y;const n=1+Math.floor(R()*2);
  for(let i=0;i<n;i++){x+=sd*(mix(1.7,2.5,SK.v)+1.8);y+=RR(-.2,.55);const p=off(x,y,z-1.9+RR(-.6,.6),3.8,3.6);FR.push({x,y:y+.9,s:(p.s0+p.s1)/2,t:0});x+=sd*1.8}
  x+=sd*(mix(1.7,2.5,SK.v)+4);y+=RR(-.1,.4);const p=off(x,y,z-5,10,8);SPOT.push({t:what,x:x+sd*1.4,y,s:z+1.2,p,...(what==='find'?{i:nextFind()}:{k:nextDoor()})});place(SPOT[SPOT.length-1])}
function road(h,sd,z){let x=h.x+sd*(h.w/2+mix(1.7,2.3,SK.v)+1.7),y=h.y+.3,s=z-2;for(let i=0;i<6;i++){const p=off(x,y,s,4.6,3.2);for(const q of[1.2,3.2])FR.push({x,y:y+.9,s:s+q,t:0});s+=4.6+mix(1.8,2.9,SK.v);y+=i<3?.45:-.4;x+=RR(-.5,.5)}}
const SPOT=[];let FOUND=[];try{FOUND=JSON.parse(localStorage.getItem('unmoored-found')||'[]')}catch{}
let findI=0;const nextFind=()=>{const o=FIND.map((_,i)=>i).filter(i=>!FOUND.includes(i)&&!SPOT.some(s=>s.i===i));return o.length?o[Math.floor(R()*o.length)]:findI++%FIND.length};
const nextDoor=()=>{const o=[0,1,2,3,4,5,6].filter(k=>k!==gen.k);return o[Math.floor(R()*o.length)]};
function zone(k){"""),
("DYN.length=OBS.length=FR.length=0","DYN.length=OBS.length=FR.length=SPOT.length=0"),
])
# ---------- geometry
ed('geo.txt',[
("if(!p.amp&&!p.drum)for(let i=0,n=L*(LOW?5:9)","if(!p.amp&&!p.drum&&!p.side&&!p.hub)for(let i=0,n=L*(LOW?4:9)"),
("lo=Math.min(a.x,b.x,e.x)-5.2,hi=Math.max(a.x,b.x,e.x)+5.2;","ex=reach(s-d/2-3,s+d/2+3),lo=Math.min(a.x-5.2,b.x-5.2,e.x-5.2,ex[0]),hi=Math.max(a.x+5.2,b.x+5.2,e.x+5.2,ex[1]);"),
("const solidAt=","const reach=(a,b)=>{let l=1e9,h=-1e9;for(const p of P)if((p.side||p.hub)&&p.s1>a&&p.s0<b){l=Math.min(l,p.x-p.w/2-2.5);h=Math.max(h,p.x+p.w/2+2.5)}return[l,h]};\nconst solidAt="),
("if(R()<.42){const sd=","const open=reach(s-6,s+6)[0]>1e8;if(open&&R()<.42){const sd="),
("if(R()<.3){const sd=","if(open&&R()<.3){const sd="),
("// memories around the path:","""function raft(D){const m=[D.slot,0,0,6];hexes(D.x-D.w/2+.2,D.s,D.x+D.w/2-.2,D.s+D.H,(x,z)=>prism(1,x,D.y-R()*.06,z,HX,RR(.4,1.6),HX,m))}
// what waits on the islands, drawn in plain lines. A tall thread of light marks each one from far away
const FIND=[['A chair','Someone kept your seat.'],['A bed','You slept here for a week.'],['Two cups','One is still full.'],['A lamp','It was left on for you.'],['A swing','Higher, you used to say.'],['A piano','You know this song.'],['A clock','It stopped that afternoon.'],['A window','You waited here.'],['A ladder','It never reached.'],['A phone','You did not pick up.'],['A suitcase','Packed, never used.'],['A tree','It kept growing.']];
function place(o){const m=[0,0,0,0],x=o.x,y=o.y,s=o.s,L=(a,b)=>ln([x+a[0],y+a[1],s+a[2]],[x+b[0],y+b[1],s+b[2]],m,.99,.4),B=(a,b,c,d,e,f)=>{const v=(i,j,k)=>[i?d:a,j?e:b,k?f:c];for(const[p,q]of[[0,1],[1,3],[3,2],[2,0],[4,5],[5,7],[7,6],[6,4],[0,4],[1,5],[2,6],[3,7]])L(v(p&1,p&2,p&4),v(q&1,q&2,q&4))};
  for(let i=0;i<3;i++)ln([x+RR(-.05,.05),y+3.4,s],[x+RR(-.1,.1),y+26,s],m,.99,1.5);
  if(o.t==='door'){for(let q=0;q<4;q++){const w=1.1+q*.16,h=3+q*.22,z=q*.22;L([-w,0,z],[-w,h,z]);L([w,0,z],[w,h,z]);L([-w,h,z],[w,h,z])}for(let i=0;i<500*DENS;i++)pt(x+RR(-1,1),y+R()*2.9,s+.1,m,R());return}
  const F=[()=>{B(-.4,.75,-.4,.4,.85,.4);for(const a of[-.38,.38])for(const c of[-.38,.38])L([a,0,c],[a,.75,c]);B(-.4,.85,.32,.4,1.9,.4)},()=>{B(-.8,.3,-1.3,.8,.7,1.3);B(-.6,.7,.7,.6,.88,1.2);B(-.8,0,1.3,.8,1.4,1.4)},
   ()=>{B(-.9,.85,-.5,.9,.95,.5);for(const a of[-.85,.85])for(const c of[-.45,.45])L([a,0,c],[a,.85,c]);B(-.6,.95,-.1,-.36,1.25,.14);B(.36,.95,-.1,.6,1.25,.14)},()=>{L([0,0,0],[0,2,0]);B(-.3,0,-.3,.3,.08,.3);for(const c of[-1,1]){L([-.5*c,1.9,0],[-.25*c,2.6,0]);L([0,1.9,-.5*c],[0,2.6,-.25*c])}L([-.5,1.9,0],[0,1.9,.5]);L([0,1.9,.5],[.5,1.9,0]);L([.5,1.9,0],[0,1.9,-.5]);L([0,1.9,-.5],[-.5,1.9,0])},
   ()=>{for(const a of[-1.2,1.2]){L([a,0,-.8],[a,2.8,0]);L([a,0,.8],[a,2.8,0])}L([-1.2,2.8,0],[1.2,2.8,0]);L([-.35,2.8,0],[-.35,.8,.5]);L([.35,2.8,0],[.35,.8,.5]);B(-.4,.72,.3,.4,.8,.7)},()=>{B(-1,.0,0,1,1.7,.6);B(-1,.9,-.45,1,1.05,0);for(let i=-9;i<10;i++)L([i*.1,1.06,-.45],[i*.1,1.06,0])},
   ()=>{B(-.35,0,-.25,.35,2.5,.25);for(let i=0;i<12;i++){const a=i*.5236,b=a+.5236;L([Math.cos(a)*.27,2.05+Math.sin(a)*.27,-.27],[Math.cos(b)*.27,2.05+Math.sin(b)*.27,-.27])}L([0,2.05,-.28],[0,2.24,-.28]);L([0,2.05,-.28],[.14,2.0,-.28])},()=>{B(-1,.9,0,1,2.9,.12);L([0,.9,0],[0,2.9,0]);L([-1,1.9,0],[1,1.9,0]);L([-1.2,.9,-.3],[1.2,.9,-.3])},
   ()=>{for(const a of[-.35,.35])L([a,0,-.4],[a*.9,4.6,.5]);for(let i=1;i<11;i++){const t=i/11;L([-.35,4.6*t,-.4+.9*t],[.35,4.6*t,-.4+.9*t])}},()=>{B(-.6,0,-.6,.6,2.7,.6);B(-.2,1.2,.3,.2,1.8,.5);for(const h of[.7,1.4,2.1])L([-.6,h,-.6],[.6,h,-.6])},
   ()=>{B(-.65,0,-.25,.65,.9,.25);B(-.18,.9,-.05,.18,1.08,.05);for(const a of[-.4,.4])L([a,0,-.26],[a,.9,-.26])},()=>{const g=(a,n,r,d)=>{if(!n)return;const b=[a[0]+Math.sin(d)*r,a[1]+Math.cos(d)*r,a[2]+RR(-.3,.3)];L(a,b);for(const q of[-.5,.12,.55])g(b,n-1,r*.68,d+q+RR(-.1,.1))};g([0,0,0],5,1.3,0)}];F[o.i]()}
// memories around the path:"""),
("cut(OBS,o=>o.s1)","cut(OBS,o=>o.s1);cut(SPOT,o=>o.s+12)"),
])
# ---------- shaders: rafts travel, phones do less work per pixel
ed('inst.txt',[
("else c.x+=D.x;}","else{c.x+=D.x;c.z+=D.y;}}"),
("for(int i=0;i<4;i++){vec2 s=vS*z","for(int i=0;i<SUB;i++){vec2 s=vS*z"),
("cl=fbm(vW.xz*.7+vW.y*.6+3.)","cl=CLOUD(vW.xz*.7+vW.y*.6+3.)"),
("const mI=new THREE.ShaderMaterial({uniforms:U,","const mI=new THREE.ShaderMaterial({uniforms:U,defines:{SUB:LOW?2:4,CLOUD:LOW?'vn':'fbm'},"),
])
ed('build.py',[("lp=rep(lp,\"if(scale>.6)","lp=rep(lp,\"++n>=50\",\"++n>=(LOW?24:50)\")\nlp=rep(lp,\"if(scale>.6)"),
("re_=rep(re_,\"mC.uniforms.asp","re_=rep(re_,\"let scale=1,frac=1\",\"let scale=TOUCH?.72:1,frac=TOUCH?.7:1\")\nre_=rep(re_,\"mC.uniforms.asp"),
("inp,gen","inp,gen,SPOT,FOUND,SK,stick,PM:()=>device"),("if(scale>.5){scale=Math.max(.5,scale*.86)","if(scale>.42){scale=Math.max(.42,scale*.86)")])
# ---------- input
s=open('game_a.txt').read()
i=s.index("const pads={};");j=s.index("const letGo=");
s=s[:i]+"""const pads={walk:{x:0,y:0},tilt:{x:0,y:0}};
{const el=$('tilt'),kn=el.querySelector('i');let pid=null;const o=pads.tilt;
  const mv=e=>{const r=el.getBoundingClientRect(),q=r.width*.36;let x=e.clientX-r.left-r.width/2,y=e.clientY-r.top-r.height/2;const l=Math.hypot(x,y),k=l>q?q/l:1;o.x=x*k/q;o.y=-y*k/q;kn.style.transform=`translate(${x*k}px,${y*k}px)`};
  const up=e=>{if(e&&e.pointerId!==pid)return;pid=null;o.x=o.y=0;kn.style.transform=''};o.up=()=>{pid=null;up()};
  el.addEventListener('pointerdown',e=>{pid=e.pointerId;try{el.setPointerCapture(pid)}catch{}mv(e)});el.addEventListener('pointermove',e=>{if(e.pointerId===pid)mv(e)});for(const t of['pointerup','pointercancel','lostpointercapture'])el.addEventListener(t,up)}
/* On a phone the left half of the screen is a stick that starts wherever the
   thumb lands, and follows it. A tap anywhere jumps. */
const stick={id:null,ox:0,oy:0,t:0,far:0};
{const o=pads.walk,el=$('walk'),kn=el.querySelector('i'),R1=46;
  const mv=e=>{let x=e.clientX-stick.ox,y=e.clientY-stick.oy,l=Math.hypot(x,y);stick.far=Math.max(stick.far,l);if(l>R1){stick.ox+=x*(1-R1/l);stick.oy+=y*(1-R1/l);x*=R1/l;y*=R1/l}
    el.style.left=stick.ox-64+'px';el.style.top=stick.oy-64+'px';el.style.bottom='auto';kn.style.transform=`translate(${x}px,${y}px)`;x/=R1;y/=-R1;l=Math.hypot(x,y);
    if(l<.2)x=y=0;else{if(Math.abs(x)<Math.abs(y)*.42)x=0;else if(Math.abs(y)<Math.abs(x)*.35)y=0;const k=Math.min(1,l*1.35)/Math.hypot(x,y);x*=k;y*=k}o.x=x;o.y=y};   // nearly straight counts as straight
  o.up=()=>{stick.id=null;o.x=o.y=0;kn.style.transform='';el.style.left=el.style.top=el.style.bottom='';el.classList.remove('held')};
  $('c').addEventListener('pointerdown',e=>{if(!G.on)return;
    if(e.pointerType==='mouse'||device==='motion'||e.clientX>W*.52||stick.id!=null){inp.jump=JB;return}
    stick.id=e.pointerId;stick.ox=e.clientX;stick.oy=e.clientY;stick.t=performance.now();stick.far=0;el.classList.add('held');try{$('c').setPointerCapture(e.pointerId)}catch{}mv(e)});
  $('c').addEventListener('pointermove',e=>{if(e.pointerId===stick.id)mv(e)});
  for(const t of['pointerup','pointercancel'])$('c').addEventListener(t,e=>{if(e.pointerId!==stick.id)return;if(t==='pointerup'&&stick.far<12&&performance.now()-stick.t<220)inp.jump=JB;o.up()})}
$('jump').addEventListener('pointerdown',()=>inp.jump=JB);
"""+s[j:]
s=s.replace("const JB=.16;","const JB=TOUCH?.26:.16;").replace("device='pc';setMode(false)","setMode('pc')").replace("let device=TOUCH?'btn':'pc';","let device=TOUCH?'btn':'pc';                 // pc, tilt (stick + real tilt), btn (all on screen), motion (walk for real)")
open('game_a.txt','w').write(s)
s=open('mp2.txt').read()
i=s.index("let modeWanted");s=s[:i]+"""const MODES=['tilt','btn','motion'],MNAME={tilt:'Stick + tilt',btn:'Buttons only',motion:'Walk for real',pc:'Keyboard'};
const setMode=m=>{m=m===true?'motion':m||'btn';device=m;MO.on=m==='tilt'||m==='motion';MO.steps=m==='motion';MO.base=null;MO.go=0;MO.dir=null;MO.tf=MO.tr=MO.x=MO.y=0;for(const k of['pc',...MODES])$('stage').classList.toggle('m-'+k,k===m);$('mode').textContent=MNAME[m];tipKey=' ';sheet()};
async function askMotion(){"""+s[s.index("async function askMotion(){")+len("async function askMotion(){"):]
i=s.index("async function wantMotion");s=s[:i]+"""async function wantMotion(m){
  if(m==='btn'){setMode(m);store('mode',m);return}
  $('mode').textContent='Asking';const ok=MO.seen&&performance.now()/1000-MO.seen<1||await askMotion();setMode(ok?m:'btn');if(ok)store('mode',m);else say('No motion sensor here',2.5)}
$('mode').onclick=()=>{$('mode').blur();wantMotion(MODES[(MODES.indexOf(device)+1)%3])};
"""
s=s.replace("if(!MO.on)return;MO.go-=dt","if(!MO.steps)return;MO.go-=dt")
s=s.replace("let dp=MO.base.p-pitch;","{const k=dt*(Math.abs(MO.tf)+Math.abs(MO.tr)<.02?.5:.05);let d=pitch-MO.base.p;d=Math.atan2(Math.sin(d),Math.cos(d));MO.base.p+=d*k;MO.base.r+=(roll-MO.base.r)*k}   // level follows the way you hold it\n  let dp=MO.base.p-pitch;")
open('mp2.txt','w').write(s)
