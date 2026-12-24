/* ---------- who lived here ----------
   Small things at home, one small scene in every land, and the bridge on the way to the dark. Each has one line, said once. */
const TELL=[];const tell=(x,y,z,r,t,home)=>TELL.push({p:V(x,y,z),r,t,home});
BUILD.push(()=>{const b=(x,y,z,w,h,d,k=0)=>blk(x,y,z,w,h,d,0,k);TINY=0;
  // the table was laid for two, and one chair went over
  for(const[x,z]of[[-3.9,-1.9],[-2.7,-1.1]]){b(x,1.10,z,.16,.18,.16);b(x+.11,1.10,z,.05,.09,.04)}
  b(-3.3,1.02,-1.95,.34,.03,.34);b(-4.95,.30,.35,.55,.55,.08);b(-4.95,.30,.62,.55,.07,.50);for(const s of[-1,1])b(-4.95+s*.22,.52,.86,.05,.05,.5);
  tell(-4.4,.5,.2,1.5,'Two cups. One chair went over.');
  // letters nobody opened
  for(let i=0;i<13;i++)b(1.75+RR(-.34,.34),.045+i*.022,-4.35+RR(-.3,.3),RR(.26,.34),.018,RR(.17,.22));tell(1.75,.2,-4.35,1.3,'Letters. None of them are open.');
  // shoes for two, and a bag that is still packed
  for(const[x,s]of[[-1.95,1],[-2.32,.62]])for(const q of[0,.16*s]){b(x+q,.08,-4.65,.12*s,.11,.31*s);b(x+q,.17,-4.53,.11*s,.14*s,.12*s)}
  b(-3.05,.32,-4.55,.82,.55,.30);b(-3.05,.63,-4.55,.24,.07,.06);for(const s of[-1,1])b(-3.05+s*.22,.32,-4.39,.07,.56,.03);tell(-2.6,.3,-4.4,1.3,'A bag, packed a long time ago.');
  // a house the way a child builds one. The same one that hangs in the sky
  {const X=2.1,Z=2.7;for(const[x,z,w,d]of[[-.4,0,.1,.62],[.4,0,.1,.62],[0,.28,.8,.1],[-.24,-.28,.3,.1],[.24,-.28,.3,.1]])b(X+x,.26,Z+z,w,.46,d);for(let i=0;i<4;i++)for(const s of[-1,1])b(X+s*(.42-i*.12),.55+i*.09,Z,.15,.08,.74);for(let i=0;i<6;i++)b(X+RR(.6,1.2),.07,Z+RR(-.6,.6),.12,.12,.12);tell(X,.3,Z,1.4,'You built this when you were small. It had a light in every window.')}
  // on the walls: five frames, one gone. The clock. The mirror with a sheet over it
  for(let i=0;i<5;i++){if(i===3)continue;const z=-3.2+i*1.5,y=2.1+(i%2)*.25,h=.62+(i%3)*.14;b(-5.94,y,z,.08,h,.05,4);b(-5.94,y,z+.55,.08,h,.05,4);b(-5.94,y+h/2,z+.275,.08,.05,.6,4);b(-5.94,y-h/2,z+.275,.08,.05,.6,4);b(-5.97,y,z+.275,.03,h-.1,.5,4)}tell(-5.2,1,1.4,1.3,'One picture is missing. You took it down yourself.',1);
  {for(let i=0;i<12;i++){const a=i/12*6.283;b(-1.2+Math.cos(a)*.42,2.95+Math.sin(a)*.42,5.93,.13,.13,.09,4)}b(-1.2,3.07,5.92,.04,.28,.05,4);b(-1.12,2.95,5.92,.2,.04,.05,4)}tell(-1.2,1,5.1,1.4,'The clock stopped when it first rang.',1);
  {b(2.7,1.35,5.85,1.15,2.5,.12,4);for(let i=0;i<7;i++)b(2.2+i*.165,1.2+R()*.12,5.75,.09,2.3,.06,4)}tell(2.7,1,5.0,1.3,'The mirror is covered.',1);
  // a plant that was left to it
  b(-5.2,.25,5.0,.5,.48,.5);for(let i=0;i<16;i++){const a=R()*6.283,l=RR(.3,1.1);b(-5.2+Math.cos(a)*l*.5,.55+R()*1.5*(1.2-l),5.0+Math.sin(a)*l*.45,.05+R()*.12,.12+R()*.4,.05+R()*.12)}
  // a blanket half off the bed
  b(4.15,.55,-1.9,1.1,.10,1.6);b(3.62,.28,-1.7,.09,.5,1.2);tell(3.4,.4,-2.2,1.2,'You have not slept here since.');
  // one scene for every way of not answering
  for(const v of VIG){const o=v.o,g=(x,y,z,w,h,d,hx=0)=>blk(o.x+x,o.y+y,o.z+z,w,h,d,hx,0),S=(x,y,z,w,h,d)=>built(o.x+x,o.y+y,o.z+z,w,h,d,{one:1});v.f(g,S);tell(o.x,o.y,o.z,4.6,v.t)}});
const VIG=[
 {i:1,t:'A door. You laid every one of these bricks from the inside.',f(g,S){for(const s of[-1,1])S(s*1.15,1.5,0,.24,3.1,.5);S(0,3.05,0,2.6,.26,.5);for(let y=0;y<9;y++)for(let x=0;x<4;x++){if(y>6&&x>2)continue;g(-.76+x*.5+(y%2?.12:-.06),.18+y*.32,(R()-.5)*.16,.46,.28,.4)}S(0,1.3,0,2,2.6,.36);for(let i=0;i<5;i++)g(1.9+R()*.9,.14,-.4+R()*1.2,.46,.28,.3);g(-1.9,.25,.6,.5,.45,.5)}},
 {i:2,t:'Somebody waited on this bench until it grew shut.',f(g,S){S(0,.5,0,2.6,.14,.7);S(0,1.0,.36,2.6,.5,.10);for(const s of[-1,1])S(s*1.1,.24,0,.14,.46,.6);for(let i=0;i<34;i++){const x=RR(-1.6,1.6),h=RR(.2,2.3);g(x,h/2,RR(-.5,.9),RR(.12,.3),h,RR(.12,.3),1)}}},
 {i:3,t:'A chair, turned to the wall. The switch is within reach.',f(g,S){S(0,1.7,1.5,3.6,3.4,.3);S(0,.5,0,.62,.08,.62);S(0,.95,-.3,.62,.85,.07);for(const a of[-.26,.26])for(const b of[-.26,.26])g(a,.24,b,.06,.48,.06);g(.9,1.3,1.32,.16,.24,.05);g(.9,1.33,1.28,.05,.09,.05)}},
 {i:4,t:'Every page says that it was a good year.',f(g,S){for(let i=0;i<46;i++){const a=R()*6.283,r=R()*3.4;g(Math.cos(a)*r,.03+R()*.05,Math.sin(a)*r,.34,.02,.46)}for(const x of[-.5,.5])S(x,.8,0,.1,1.7,.1);g(0,.85,.55,.1,1.75,.1);S(0,1.6,-.05,1.5,1.9,.08);S(1.9,.45,.4,.9,.9,.7)}},
 {i:5,t:'You remember the noise better than the reason.',f(g,S){for(const s of[-1,1]){S(s*1.0,.55,0,1.1,.12,1.2);g(s*1.45,.27,.45,.12,.54,.12);g(s*1.45,.27,-.45,.12,.54,.12);g(s*.45,.22,0,.5,.1,1.1)}for(let i=0;i<40;i++){const a=R()*6.283,r=.4+R()*2.6;g(Math.cos(a)*r,.05,Math.sin(a)*r,RR(.06,.24),.05,RR(.06,.24))}for(let i=0;i<4;i++)g(-2.2+R()*.5,.3+i*.05,1+R(),.6,.07,.6)}}];
for(const v of VIG){const p=spk1(v.i,v.i===5?118:148,v.i%2?10:-10);v.o=p;FLATS.push({x:p.x,z:p.z,r:4.2,h:0})}
{const w=[];for(const v of VIG){const f=FLATS.find(f=>f.x===v.o.x&&f.z===v.o.z);f.r=-20;v.o.y=ground(f.x,f.z,rw(f.x,f.z,w));f.r=4.2;f.h=v.o.y}}
function stepTell(dt){if(lineT>0||toastT>0||WS.q.length||G.boss||G.scene||!G.on||WS.look>0||WS.sho||tutOn()||G.panic>.5)return;const s=SW(),f=G.p,seen=s.tl||=[];for(let i=0;i<TELL.length;i++){const t=TELL[i];if(seen.includes(i)||t.home&&!HOME.length||Math.hypot(t.p.x-f.x,t.p.z-f.z)>t.r||Math.abs(f.y-G.h-t.p.y)>2.4)continue;seen.push(i);say(t.t,3.4);save();return}}
/* ---------- the bridge ---------- */
const BR={a:66,b:92,n:12,s:[],on:0};{const p=spk1(3,BR.a-2),q=spk1(3,BR.b+2);BR.ya=ground(p.x,p.z,rw(p.x,p.z,[]));BR.yb=ground(q.x,q.z,rw(q.x,q.z,[]))}
SH.plank=()=>{const L=[[0,-.12,0,2.14,.2,2.14]];for(let i=0;i<13;i++)L.push([(R0(i)-.5)*1.6,-.1+(R0(i+20)-.5)*.10,(R0(i+40)-.5)*1.6,.4+R0(i+5)*.7,.16+R0(i+6)*.10,.4+R0(i+7)*.7,3]);for(let i=0;i<5;i++)L.push([(R0(i+60)-.5)*1.5,-.4-R0(i+70)*.5,(R0(i+80)-.5)*1.5,.2+R0(i)*.3,.4+R0(i+9)*.7,.2+R0(i+2)*.3,3]);return L};
{const f=PLACES.w.build;PLACES.w.build=function(){f.call(this);BR.s=[];const L0=BR.b-BR.a;for(let i=0;i<BR.n;i++)for(const o of[-1.12,1.12]){const t=(i+.5)/BR.n,p=spk1(3,BR.a+L0*t,o);BR.s.push(put('plank',p.x,mix(BR.ya,BR.yb,t)+.02+(i%3-1)*.05,p.z,{yaw:0}))}}}
function bridgeEnter(){for(const a of BR.s){a.y0=a.p.y;a.st=0;a.tm=0;a.u.uShow.value=1;a.sol={c:[a.p.x,a.p.y-.15,a.p.z],h:[1.14,.15,1.14],r:-1e9,dyn:1,plank:a};LF.dyn.push(a.sol)}solids(true)}
function stepBridge(dt){const near=Math.hypot(DIR[3].x*79-G.p.x,DIR[3].z*79-G.p.z)<70;if(!near&&!BR.on)return;BR.on=near;for(const a of BR.s){a.m.visible=near;if(!near){if(a.st){a.st=0;a.sol.gone=0;a.p.y=a.y0;a.m.rotation.set(0,0,0);a.m.position.copy(a.p);if(!LF.dyn.includes(a.sol)){LF.dyn.push(a.sol);solids(true)}}continue}
  if(a.st===0){if(G.ground===a.sol){a.st=1;a.tm=0;from3(a.p,()=>{burst(1400,.12,.3,300,0,4);burst(200,.25,.3,90)});if(!SV.met.br){SV.met.br=1;say('It will not hold. Keep moving.',2)}}}
  else{a.tm+=dt;if(a.st===1){a.m.position.set(a.p.x+Math.sin(a.tm*70)*.03,a.p.y-a.tm*.12,a.p.z+Math.cos(a.tm*63)*.03);if(a.tm>.62){a.st=2;a.tm=0;a.v=0;LF.dyn=LF.dyn.filter(s=>s!==a.sol);solids(true);if(G.ground===a.sol)G.ground=null;sparks(a.p,12,3,CW,.8,1);from3(a.p,()=>burst(300,.4,.35,90))}}
    else if(a.st===2){a.v+=dt*17;a.m.position.y-=a.v*dt;a.m.rotation.x+=dt*(1+(a.p.x%1));a.m.rotation.z+=dt*1.3;if(a.tm>5){a.st=3;a.tm=0}}
    else{const k=ss(0,1.1,a.tm);a.m.rotation.set((1-k)*1.5,0,(1-k)*1.5);a.m.position.set(a.p.x,a.y0-14*(1-k),a.p.z);if(a.tm>1.1&&Math.hypot(a.p.x-G.p.x,a.p.z-G.p.z)>2.2){a.st=0;a.m.rotation.set(0,0,0);LF.dyn.push(a.sol);solids(true)}}}}}
