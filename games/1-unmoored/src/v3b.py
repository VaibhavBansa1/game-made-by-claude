s=open('/tmp/game/game_b.txt').read()
def r(a,b,n=1):
    global s
    assert a in s,a[:80]; s=s.replace(a,b,n)
i=s.index("/* ---------- words and lessons");j=s.index("const CAP=");
s=s[:i]+"""/* ---------- words and lessons ----------
   A key and a few plain words. The cue stays until you have passed that kind of
   obstacle twice, and always comes back at the spot where you fell. */
const KEY={W:{pc:'W',tilt:'Stick ↑',btn:'Stick ↑',motion:'Step'},J:{pc:'Space',tilt:'Tap',btn:'Tap',motion:'Tap'},U:{pc:'↑',tilt:'Tip phone ↑',btn:'Tilt ↑',motion:'Tip phone ↑'},L:{pc:'←',tilt:'Tip phone ←',btn:'Tilt ←',motion:'Tip phone ←'},R:{pc:'→',tilt:'Tip phone →',btn:'Tilt →',motion:'Tip phone →'},A:{pc:'↑ ← →',tilt:'Tip phone',btn:'Tilt',motion:'Tip phone'}};
const TIPS={walk:['W','Walk to the light'],gap:['J','Jump'],mono:['U','Push the pillar over'],slabL:['L','Slide the bridge in'],slabR:['R','Slide the bridge in'],raft:['A','Step on. Tilt to steer'],hub:['','Look around, or go on'],
  hole:['W','Solid. Do not jump'],glide:[TOUCH?'WJ':'WUJ','Slide, then jump'],float:['W','Step off. You float'],block:['J','Jump up, or push to climb'],drum:['W','Keep going. It bounces you'],piston:['J','Jump when it is level'],move:['J','Jump when it lines up'],swim:['JJ','Tap again to swim']};
if(!TOUCH)TIPS.swim[1]='Press again to swim';
const WHY={gap:'Missed the edge',mono:'Fell off the side',slab:'Bridge not in yet',hole:'No jumping there',glide:'Too slow. Slide first',float:'Drifted off',block:'Fell off the side',drum:'Missed the pad',piston:'Too early',move:'Too early',swim:'Swim sooner',walk:'Fell off the side',raft:'Fell off the raft',hub:'Missed the edge',col:'The ground caught up',tilt:'Slid off'};
"""+s[j:]
r("const glyph=a=>a.map(","const keysOf=t=>[...t].flatMap(c=>KEY[c][device].split(device==='pc'?' ':'|'));\nconst glyph=a=>a.map(")
r("const n=show" if "const n=show" in s else "n=show?nameOf(o)+device:''","n=show?nameOf(o)+device:''")
i=s.index("  if(n!==tipKey){");j=s.index("  if(show&&device==='pc')")
s=s[:i]+"""  if(n!==tipKey){tipKey=n;const el=$('tip');el.classList.toggle('on',!!show);if(show){const t=TIPS[nameOf(o)];el.innerHTML=(t[0]?`<span class="k">${glyph(keysOf(t[0]))}</span>`:'')+`<span>${t[1]}</span>`}
    $('stage').classList.toggle('needtilt',!!o&&/mono|slab|raft/.test(o.k))}
"""+s[j:]
i=s.index("function sheet(){");j=s.index("/* ---------- game ----------")
s=s[:i]+"""function sheet(){const r=device==='pc'?[[['W','A','S','D'],'Walk'],[['Space'],'Jump'],[['↑','←','→'],'Tilt the world']]
  :device==='motion'?[[['Step'],'Walk with the phone'],[['Tap'],'Jump'],[['Tip phone'],'Tilt the world']]
  :[[['Left thumb'],'Walk'],[['Tap'],'Jump'],[[device==='btn'?'Tilt pad':'Tip phone'],'Tilt the world']];
  $('keys').innerHTML=r.map(([k,t])=>`<dt>${glyph(k)}</dt><dd>${t}</dd>`).join('')}

"""+s[j:]
r("say(WHY[why||(off&&o?.k!=='mono'?'block':o?o.k:'gap')],4.6)","say(WHY[why||(off&&o?.k!=='mono'?'block':o?o.k:'gap')],1.9);SK.v=Math.max(0,SK.v-(TOUCH?.09:.06))")
r("say('You shook it loose.',1.6)","0"); r("say('You come apart. Something carries the pieces elsewhere.',3.4)","0")
r("function fallThrough(){","function fallThrough(to){"); r("k=o[Math.floor(Math.random()*o.length)],d=G.s-OFF","k=to??o[Math.floor(Math.random()*o.length)],d=G.s-OFF")
r("const FORMSAY=['You put the coat back on.','Something cracks, and holds its shape anyway.','All that is left is the thread that held you.'];\n","")
r("FX.change();say(FORMSAY[sg.form],4.6)","FX.change()")
r("if(!first||sg.k){say(ST[sg.k].say,4.6);FX.chord()}","say(ST[sg.k].n,2.4);if(!first||sg.k)FX.chord()")
r("if((seen.t=(seen.t||0)+1)<4)say('Too heavy. Stand still to brace, or walk with the slope.',3)","")
r("say('Panic. Breathe. Keep walking.',2.2);","")
r("say('You have fallen here enough. This time you are carried.',4);","")
r("G.skyT=11;FX.memory()","G.skyT=11;SK.v=Math.min(1,SK.v+.04);FX.memory()")
r(",7)}}\nfunction step",",4.5)}}\nfunction step")
r("+(G.mem===MEM.length?' That was the last one. You are still here.':'')","")
# spawn: rafts go home
r("nearP=near();nearS=s;cs.x=G.x","for(const D of DYN)if(D.t==='raft')home(D);G.offroad=false;nearP=near();nearS=s;cs.x=G.x")
r("function die(why)","function home(D){D.ox=D.os=D.vx=D.vs=0;D.done=false;D.p.x=D.x;D.p.s0=D.s;D.p.s1=D.s+D.H}\nfunction die(why)")
# touch assists
r("const work=DYN.find(D=>!D.done&&D.s>G.s-1&&D.s-G.s<15)","const rf=G.ground?.raft,far=TOUCH&&device!=='btn'&&!rf;\n  const work=rf||DYN.find(D=>!D.done&&(D.t==='raft'?Math.abs(D.p.s0-G.s)<9:D.s>G.s-1&&D.s-G.s<15))")
r("  // three ways to meet a lean","  if(TOUCH&&G.ground?.slick&&iy>.5){tf=1;tr=0}\n  // three ways to meet a lean")
r("const lim=glide","if(far&&!work&&!glide&&!G.fly){tf=Math.abs(tf)<.8?0:tf;tr=Math.abs(tr)<.8?0:tr}   // a phone is never held quite still\n  const lim=glide")
r("G.grind=0;for(const D of DYN){","""G.grind=0;for(const D of DYN){
    if(D.t==='raft'){const on=rf===D;if(!on&&!G.ground)continue;if(on){D.vs+=(tf*7.5-D.vs)*dt*1.5;D.vx+=(tr*6-D.vx)*dt*1.9}else{D.vs*=Math.exp(-dt*3);D.vx*=Math.exp(-dt*3);if(G.s<D.s+.2&&D.os>1){D.vs=-6}}
      const os0=D.os,ox0=D.ox,mx=D.end-D.s-D.H;D.os=clamp(D.os+D.vs*dt,0,mx);D.ox=clamp(D.ox+D.vx*dt,-7,7);if(D.os>mx-4){const w=D.next.x-D.x;D.ox+=clamp(w-D.ox,-3*dt,3*dt)}
      if(D.os>=mx&&D.vs>0){if(D.vs>.6){FX.lock();G.quake=.4;pulse(G.x,G.s,1)}D.vs=0}if(D.os<=0&&D.vs<0)D.vs=0;
      D.p.x=D.x+D.ox;D.p.s0=D.s+D.os;D.p.s1=D.p.s0+D.H;if(on){G.x+=D.ox-ox0;G.s+=D.os-os0;G.walk+=(D.os-os0)*.5;G.grind=Math.min(.5,Math.hypot(D.vs,D.vx)/12)}continue}""")
r("if(D.done||D.s<G.s-2||D.s-G.s>15)continue;","if(D.done||D.s<G.s-2||D.s-G.s>15)continue;")
r("n=nearP.find(p=>!p.block&&p.s1>G.s+(G.ground?3.5:.5)&&p.s0<G.s+10);if(n)","n=nearP.find(p=>!p.block&&!p.side&&p.s1>G.s+(G.ground?3.5:.5)&&p.s0<G.s+10);if(n&&!G.offroad)")
r("return real(p)" if "return real(p)" in s else "const go=iy>-.2,n=go?P.find(p=>!p.block&&","const go=iy>-.2,n=go?P.find(p=>!p.block&&!p.side&&")
r("if(!p.block&&!p.dyn&&G.y<py(p)-.4","if(real(p)&&G.y<py(p)-.4")
# landing bookkeeping
r("G.str=0;G.aim=null;G.jumped=0;","G.str=0;G.aim=null;G.jumped=0;G.lastP=on;G.offroad=!!on.side;")
r("G.coy=.13;","G.coy=TOUCH?.2:.13;")
i=s.index("    if(!lost&&G.vy<0&&iy>.1&&!G.aim)");j=s.index("\n",i)
s=s[:i]+"""    if(!lost&&G.vy<0&&l>.2&&!G.aim)for(const p of nearP){if(p.block||p.dyn||p.drum||p===G.lastP||p.s0<=G.col)continue;const y=py(p),hw=p.w/2,ins=Math.min(G.s-p.s0,p.s1-G.s,hw-Math.abs(G.x-px(p))),r=TOUCH?1.1:.65;if(ins>-r&&ins<1.1&&G.y<y-.3&&G.y>y-(TOUCH?2:1.4)){G.ledge=p;FX.step();G.panic+=.03;break}}}"""+s[j:]
r("G.s+=(p.s0-.05-G.s)*Math.min(1,dt*14);G.x=clamp(G.x,px(p)-p.w/2+.2,px(p)+p.w/2-.2);","{const k=Math.min(1,dt*12);G.s+=(clamp(G.s,p.s0-.05,p.s1+.05)-G.s)*k;G.x+=(clamp(G.x,px(p)-p.w/2-.05,px(p)+p.w/2+.05)-G.x)*k}")
r("G.s=p.s0+.2;G.vs=3;","G.s=clamp(G.s,p.s0+.25,p.s1-.25);G.x=clamp(G.x,px(p)-p.w/2+.25,px(p)+p.w/2-.25);G.lastP=p;G.offroad=!!p.side;G.vs=iy>.1?3:0;")
r("on.s0>G.cp.s0){G.cp=on;","on.s0>G.cp.s0){SK.v=Math.min(1,SK.v+(TOUCH?.012:.02));G.cp=on;")
# chase eases with skill and stops where you explore
r("if(ch>0&&!work){G.col+=(1.9+2.9*ch)*dt;","if(ch>0&&!work&&!G.offroad&&!(G.ground&&G.ground.hub)){G.col+=(1.9+2.9*ch)*mix(.62,1.12,SK.v)*dt;")
r("  pick();\n  // panic","  pick();explore();\n  // panic")
r("function pick(){","""// things to find and doors to take
function explore(){for(const o of SPOT){const d=Math.hypot(o.x-G.x,o.s-G.s);if(d>7||Math.abs(G.y-o.y)>3||o.used)continue;
  if(o.t==='find'&&d<2.6){o.used=1;const isNew=!FOUND.includes(o.i);if(isNew){FOUND.push(o.i);store('found',JSON.stringify(FOUND))}pulse(o.x,o.s,1.5);FX.chord();G.hold=100;G.panic*=.4;say(FIND[o.i][1],4);
    for(let i=0;i<8;i++){const a=i*.785;FR.push({x:o.x+Math.cos(a)*1.7,y:o.y+1.2,s:o.s+Math.sin(a)*1.7,t:0})}}
  else if(o.t==='door'){if(d<5&&!o.told){o.told=1;say('A door to '+ST[o.k].n,3)}if(d<1.1&&!G.sh){o.used=1;FX.release();fallThrough(o.k);return}}}}
function pick(){""")
r("dx*dx+dy*dy*.7+ds*ds<2.4","dx*dx+dy*dy*.7+ds*ds<(TOUCH?3.6:2.4)")
open('/tmp/game/game_b.txt','w').write(s)
c=open('/tmp/game/game_c.txt').read()
def q(a,b):
    global c
    assert a in c,a[:70]; c=c.replace(a,b,1)
q("else U.uDyn.value[D.slot].set(D.a,0,0,0);","else if(D.t==='raft')U.uDyn.value[D.slot].set(D.ox,D.os,0,0);else U.uDyn.value[D.slot].set(D.a,0,0,0);")
q("cam.up.set(0,1,0);cam.lookAt(look)","cam.up.set(0,1,0);cam.lookAt(look)")
q("${n} of ${MEM.length} memories found.`","${n} of ${MEM.length} memories, ${FOUND.length} of ${FIND.length} things found${FOUND.length?': '+FOUND.map(i=>FIND[i][0].toLowerCase()).join(', '):''}.`")
q("if(TOUCH&&!seen.m){seen.m=1;wantMotion(true)}","if(TOUCH&&!seen.m){seen.m=1;let m='tilt';try{m=localStorage.getItem('unmoored-mode')||m}catch{}wantMotion(m)}")
q("$('lesson').onclick=","$('apart').onclick=()=>{play();shatter()};\n$('lesson').onclick=")
q("$('again').hidden=false;","$('again').hidden=$('apart').hidden=false;")
q("if(G.on)lessons();","if(G.on)lessons();$('stage').classList.toggle('talk',sayT>0);")
open('/tmp/game/game_c.txt','w').write(c)
h=open('/tmp/game/head.py').read()
def w(a,b):
    global h
    assert a in h,a[:70]; h=h.replace(a,b,1)
w(".touch:not(.motion) .pad{display:block}.touch:not(.motion) #jump,.touch:not(.motion) #shake{display:block!important}",
""".touch:not(.m-motion) #walk{display:block;opacity:.45;pointer-events:none}#walk.held{opacity:.9!important}.touch:not(.m-motion) #jump{display:block!important}
.touch.m-btn.needtilt #tilt{display:block;border-color:#ff5a4d;box-shadow:0 0 0 3px #ff33264d}.talk #tip{opacity:0!important}""")
h=h.replace(".touch:not(.motion) #tip{bottom:auto;top:calc(29% + 10px)}",".touch #tip{bottom:auto;top:19%}").replace(".touch:not(.motion) #tip{top:auto;bottom:calc(84px + env(safe-area-inset-bottom));max-width:calc(100vw - 420px)}","")
w("color:#e4f6fb;font-size:16px;line-height:1.35;opacity:0","color:#e4f6fb;font-size:18px;font-weight:600;line-height:1.3;opacity:0")
w("#line{position:absolute;left:20px;right:20px;top:19%;text-align:center;font-size:clamp(19px,2.6vmin,27px)","#line{position:absolute;left:20px;right:20px;top:19%;text-align:center;font-weight:600;font-size:clamp(24px,3.6vmin,36px)")
w('''<button id="lesson"''','''<button id="apart" class="b2" hidden>Shake it apart</button><button id="lesson"''')
w("A mind is coming apart, and you are the one still walking through it. Follow the light. Gather what glows: twenty of them make a memory, and memories hold you together.","Walk to the light. Collect what glows. Leave the path and look around.")
w("open('/tmp/game/head.txt'","h=h.replace('  <button id=\"shake\">Hold to shake</button>\\n','')\nopen('/tmp/game/head.txt'")
open('/tmp/game/head.py','w').write(h)
