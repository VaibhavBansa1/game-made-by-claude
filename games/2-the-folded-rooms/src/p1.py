import re
def ed(f,L):
    s=open(f).read()
    for a,b in L: assert a in s,(f,a[:90]); s=s.replace(a,b)
    open(f,'w').write(s)
ed('d_game.js',[
("else if(!G.ground&&G.dash<=0&&!G.gfall&&!G.slam&&G.air>.2&&(G.buf>0||IN.jump&&G.held&&G.air>.26)){letGo()}",
 "else{G.chg=IN.jump&&G.held&&!G.gfall&&!G.slam&&G.fo>=1.2?(G.chg||0)+dt:0;if(G.chg>.55){G.chg=0;letGo()}}"),
("G.jumps=1;G.held=IN.jump;FX.jump()","G.jumps=1;G.held=1;G.chg=0;FX.jump()"),
("  G.v.copy(h).addScaledVector(G.up,vu);\n","  else if(!G.free&&G.buf>0&&G.jumps<2&&!G.gfall&&!G.slam){vu=JV*.92;G.jumps=2;G.buf=0;G.held=1;G.chg=0;FX.jump();learn('jump2');sparks(feet(),14,4,CR,.4,0)}\n  G.v.copy(h).addScaledVector(G.up,vu);\n"),
("  if(G.fold)moveFlat(dt,u,su);else moveBody(G,dt,true);",
"""  if(G.fold)moveFlat(dt,u,su);else{moveBody(G,dt,true);
    // walk into something low, or just miss a ledge, and you climb it
    if(G.wallS&&wl>.3&&G.dash<=0&&!G.free){const T=G.wallS.c[u]*su+G.wallS.h[u]-(ga(G.p,u)*su-G.h),cu=G.v.dot(G.up);if(T>0&&T<(G.ground?1.15:1.35)&&!G.wallS.gate){const nv=Math.sqrt(2*GR*(T+.22));if(cu<nv){G.v.addScaledVector(G.up,nv-cu);G.ground=null;G.air=Math.max(G.air,.14);G.jumps=Math.max(G.jumps,1)}}}}"""),
("else{G.air+=dt;if(!IN.jump)G.held=0;","else{G.air+=dt;"),
("  const was=G.ground,vy=vu;","  if(!IN.jump&&G.buf<=.1)G.held=0;const was=G.ground,vy=vu;"),
("b.ground=null;b.wall=false;unstick","b.ground=null;b.wall=false;b.wallS=null;unstick"),
("}else b.wall=true}}","}else{b.wall=true;b.wallS=s}}}"),
("seat(ga(p,r),f0,f1-.02,f0+.06)","seat(ga(p,r),f0,f1-.02,f0+.45)"),
("const w=card(fwd(),upA(G.up));G.fold=w;","let w=card(fwd(),upA(G.up));{const W=L.way[G.way]?.[4];if(W?.fold&&!SV.tips['w:'+L.id+G.way]&&!G.boss&&Math.abs(W.fold[upA(G.up)])<.5){const v=V(...W.fold);w=v.dot(fwd())<0?v.negate():v;SV.tips['w:'+L.id+G.way]=1}}G.fold=w;"),
("function foldOut(){if(!G.fold)return;","function foldOut(){if(!G.fold)return;SV.tips.unf=(SV.tips.unf||0)+1;"),
("if(G.free){G.free=0;for(const e of ENT)if(e.st==='float')e.st='fall'}turn(card(G.face,upA(G.up)))","if(G.free){G.free=0;for(const e of ENT)if(e.st==='float')e.st='fall'}\n  // the first time, it turns the way you need to go\n  const W=L.way[G.way]?.[4];if(W?.grav&&!SV.tips['w:'+L.id+G.way]&&G.up.dot(V(...W.grav))>-.5&&Math.abs(G.up.dot(V(...W.grav)))<.5&&cast(G.p,V(...W.grav),G.w,90)){SV.tips['w:'+L.id+G.way]=1;turn(V(...W.grav));return}\n  turn(card(G.face,upA(G.up)))"),
("G.fo=maxFo();G.fade=1;G.dead=0;G.boss=null;","G.fo=maxFo();G.fade=1;G.dead=0;G.boss=null;G.goal='';"),
("    if(a.t==='foe'){if(!cleared","    if(a.t==='bits'){const k='b'+a.p.toArray();if(!gone[k])for(let i=0;i<a.n;i++)LOOT.push({p:a.p.clone().addScaledVector(V(...a.d),i).addScaledVector(a.up,.9),v:V(),up:a.up.clone(),t:1,k:0,st:1,key:k});continue}\n    if(a.t==='foe'){if(!cleared"),
("if(lamp)for(let i=0;i<L.way.length;i++)if(V(...L.way[i]).distanceTo","if(lamp)for(let i=0;i<L.way.length;i++)if(at(L.way[i]).distanceTo"),
("let LAMP=[],","const at=w=>V(w[0],w[1],w[2]);let LAMP=[],"),
])
s=open('g_main.js').read()
def r(a,b):
    global s; assert a in s,a[:90]; s=s.replace(a,b)
r("  if(L.way.length&&G.way<L.way.length&&V(...L.way[G.way]).distanceTo(G.p)<8)G.way++;\n  for(let i=L.way.length-1;i>G.way;i--)if(V(...L.way[i]).distanceTo(G.p)<6){G.way=i+1;break}}",
"""  for(let k=0;k<3&&G.way<L.way.length;k++){const w=L.way[G.way],o=w[4]||{};if((o.gate?cleared[o.gate]:at(w).distanceTo(G.p)<(o.r||7))&&(!o.abil||SV.abil[o.abil])&&!G.fold)G.way++;else break}
  if(!G.fold)for(let i=L.way.length-1;i>G.way;i--)if(!L.way[i][4]?.gate&&at(L.way[i]).distanceTo(G.p)<5&&!(L.way[G.way][4]?.gate&&i<G.way+2)){G.way=i+1;break}}
// what to do now, always on screen, and where
const ORDER=[['black','Walk through the lit door'],['green','The green door is open'],['white','The white door is open']];
function goal(){if(G.boss)return{t:G.boss.k==='crease'?'Fold when it becomes one picture, then strike':G.boss.k==='weight'?'Drop it from high up, then strike':'Survive yourself'};
  if(L.id==='home'){const n=ORDER.find(o=>!SV.boss[o[0]]);if(!n)return{t:SV.pics.length<9?'Find what is still missing':''};return{t:n[1],p:ENT.find(e=>e.t==='door'&&e.to===n[0])?.p}}
  if(SV.boss[L.id]){return{t:'Go home through the door',p:ENT.find(e=>e.t==='door')?.p}}
  const w=L.way[G.way];if(!w)return{t:''};return{t:w[3],p:w[4]?.gate?null:at(w),o:w[4]}}""")
r("function tips(){let T=null;","function tips(){let T=null;const gl=goal();if(gl.t!==G.goal){G.goal=gl.t;$('goal').textContent=gl.t;$('goal').classList.remove('new');void $('goal').offsetWidth;$('goal').classList.add('new')}")
r("  if(L.id==='home'&&!SV.met.walk&&!T)T=['walk',TOUCH?'':'WASD','Left thumb','Walk to the door'];",
"""  if(G.free)T=['back','Space','Jump','Press again to bring gravity back'];
  else if(G.fold&&(SV.tips.unf||0)<4)T=['unf','E','Fold','Walk to the mark, then fold back'];
  else if(L.id==='home'&&!T){if(!SV.met.walk)T=['walk','WASD','Left thumb','Walk'];else if(!SV.tips.look&&!SV.boss.black)T=['look','Mouse drag','Right thumb','Look around']}""")
r("SV.met.walk=1}}","SV.met.walk=(SV.met.walk||0)+dt;}}");r("!SV.met.walk)","!(SV.met.walk>1.2))")
r("if(DR.m>7){","if(DR.m>7){if(DR.m>120)learn('look');")
# loot that waits
r("else if(G.free)l.v.multiplyScalar(1-dt);","else if(l.st);else if(G.free)l.v.multiplyScalar(1-dt);")
r("l.gone=1;if(l.k)","l.gone=1;if(l.key)gone[l.key]=1;if(l.k)");r("if(l.t>40)l.gone=1;","if(l.t>40&&!l.st)l.gone=1;")
r("const mg=has('magnet')?13:3.6;","const mg0=has('magnet')?13:3.6;");r("const d=flatV(G.p,l.p),ds=d.length();","const d=flatV(G.p,l.p),ds=d.length(),mg=l.st?Math.min(mg0,G.fold?1.6:2.6):mg0;")
r("if(n<90&&!l.gone){","if(n<LMAX&&!l.gone&&(!l.st||ds<60)){")
# marker & thread
i=s.index("  const w=$('way');let ws=false;");j=s.index("  if(G.fo!==G.foS)")
s=s[:i]+"""  const w=$('way'),go=G.on?goal():{};let ws=false;if(go.p&&!G.scene&&!G.dead){t2.copy(go.p);const d=flatD(t2.clone(),G.p);t2.copy(go.p).addScaledVector(G.up,1.6);t3.copy(t2).applyMatrix4(cam.matrixWorldInverse);const bh=t3.z>0;t2.project(cam);let x=t2.x,y=t2.y;if(bh){x=-x;y=-y}const m=Math.max(Math.abs(x)/.88,Math.abs(y)/.66),off=bh||m>1;if(off){x/=m||1;y/=m||1}ws=d>4;w.style.transform=`translate(${(x*.5+.5)*W}px,${(-y*.5+.5)*H}px)`;w.firstElementChild.style.transform=`rotate(${off?Math.atan2(-y*H,x*W)*57.3+45:135}deg)`;const n=Math.round(d)+' m';if(w.lastElementChild.textContent!==n)w.lastElementChild.textContent=n}w.classList.toggle('on',ws);
  thr.visible=!!(go.p&&!G.scene&&G.on&&!G.free);if(thr.visible){thr.u.uA.value.copy(G.p).addScaledVector(G.up,-G.h+.12);thr.u.uB.value.copy(go.p).addScaledVector(G.up,.15);if(G.fold)thr.u.uB.value.addScaledVector(G.fold,-t1.copy(thr.u.uB.value).sub(G.p).dot(G.fold))}
  chM.visible=G.chg>.16||G.free>0;if(chM.visible){chM.position.copy(G.p);chM.quaternion.copy(cam.quaternion);chM.rotateX(Math.PI/2);chM.scale.setScalar(1.5);chM.u.uA.value=-(G.free?clamp(G.fo/maxFo(),.01,1):clamp((G.chg-.16)/.39,.01,1))}
"""+s[j:]
r("const aimM=(()=>","""// a red thread runs from your feet to the next place
const thr=(()=>{const n=LOW?420:900,p=[],r=[];for(let i=0;i<n;i++){p.push(0,0,0);r.push(R(),R(),R(),R())}const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(p,3));g.setAttribute('aRnd',new THREE.Float32BufferAttribute(r,4));
 const m=new THREE.Points(g,new THREE.ShaderMaterial({uniforms:{...U,uA:{value:V()},uB:{value:V()}},...ADD,vertexShader:UN+`attribute vec4 aRnd;uniform vec3 uA,uB;varying float vA;void main(){float L=length(uB-uA),l=min(L,34.),t=fract(aRnd.x+uT*.05);float d=t*l;vec3 p=mix(uA,uB,d/max(L,.01));vec3 s=normalize(cross(uB-uA,uUp)+1e-4);float e=sin(3.14*min(1.,d/max(L,.01)));p+=s*(sin(d*.55+uT*.7)*.35*e+(aRnd.y-.5)*.07)+uUp*(sin(d*.8-uT)*.10*e+(aRnd.z-.5)*.05+.1*e);vec4 c=viewMatrix*vec4(p,1.);gl_Position=projectionMatrix*c;gl_PointSize=clamp(.075*(.5+aRnd.w)*uPS/gl_Position.w,1.3*uPx,7.*uPx);vA=smoothstep(.6,2.2,d)*(1.-smoothstep(l*.75,l,d)*step(33.9,l))*(.55+.45*sin(d*1.2-uT*5.));${FRONT}}`,fragmentShader:`varying float vA;void main(){gl_FragColor=vec4(vec3(1.,.10,.06)*vA*smoothstep(.5,.05,length(gl_PointCoord-.5)),1.);}`}));m.frustumCulled=false;m.renderOrder=7;m.visible=false;m.u=m.material.uniforms;scene.add(m);return m})();
const ringM=()=>{const m=new THREE.Mesh(rings[0].geometry,rings[0].material.clone());m.material.uniforms={...U,uA:{value:.1},uK:{value:V(1,.62,.14)}};m.u=m.material.uniforms;m.frustumCulled=false;m.renderOrder=8;m.visible=false;scene.add(m);return m},chM=ringM();
const aimM=(()=>""")
r("['Space','Tap to jump. Hold, and gravity goes away']","['Space','Jump. Press again in the air to jump higher'],['Hold Space','Gravity goes away. Press again to bring it back']")
r("['Jump','Tap to jump. Hold, and gravity goes away']","['Jump','Tap to jump. Tap again in the air to go higher'],['Hold Jump','Gravity goes away. Tap to bring it back']")
r("const b=G.free?.50:G.dead?1:0;","const b=G.free?.50:G.dead?1:G.chg>.16?.1*(G.chg-.16)/.39:0;")
open('g_main.js','w').write(s)
s=open('d_game.js').read()
r("n.z),1.5)),1.);}`}),90);","n.z),1.5)),1.);}`}),LMAX);");r("const lootM=","const LMAX=200,lootM=")
open('d_game.js','w').write(s)
s=open('head4.html').read()
r('<div id="shn"><span id="sh">0</span></div></div>','<div id="shn"><span id="sh">0</span></div><div id="goal" role="status"></div></div>')
r('<div id="way"></div>','<div id="way"><i></i><span></span></div>')
i=s.index("#way{");j=s.index("#boss{position");s=s[:i]+"""#way{position:absolute;left:0;top:0;opacity:0;transition:opacity .3s}#way.on{opacity:1}#way i{position:absolute;width:20px;height:20px;margin:-10px;border:solid #ff3326;border-width:4px 4px 0 0;filter:drop-shadow(0 0 3px var(--sh))}#way span{position:absolute;top:14px;left:-40px;width:80px;text-align:center;font-weight:600;font-size:14px;text-shadow:0 0 5px var(--sh),0 0 3px var(--sh)}
#goal{margin-top:9px;font-weight:600;font-size:17px;line-height:1.25;max-width:min(300px,46vw);text-shadow:0 0 8px var(--sh),0 0 3px var(--sh);text-wrap:balance}#goal.new{animation:gn 1.6s}@keyframes gn{0%{color:#ff3326;transform:translateX(-8px);opacity:0}25%{opacity:1;transform:none}60%{color:#ff3326}}
"""+s[j:]
open('head4.html','w').write(s)
s=open('c_levels.js').read()
r("const jars=","const bits=(x,y,z,n,dx=0,dy=0,dz=0,up)=>put('bits',x,y,z,{n,d:[dx,dy,dz],...(up?{up}:{})});\nconst jars=")
def way(old_start,new):
    global s; i=s.index(old_start); j=s.index("]],",i)+3 if "]],\n" in s[i:i+400] else s.index("]]",i)+3; s=s[:i]+new+s[j:]
way("way:[[0,0,-14],[0,.9,-30]","""way:[[0,0,-14,'Jump to the next floor'],[0,.9,-30,'Climb the step'],[0,.9,-43,'Break everything to open the way',{gate:'a2'}],[0,.9,-56,'The way is open'],[0,.9,-67,'Take the light',{abil:'fold',r:4}],
    [14,.9,-102,'Fold, and the far floor is beside you',{fold:[0,0,-1],r:9}],[10,7.9,-130,'Fold, and climb the steps',{fold:[1,0,0]}],[23,7.9,-168,'Fold, and walk to the next floor',{fold:[0,0,-1],r:6}],[23,7.9,-198,'Fold, and walk past the wall',{fold:[1,0,0]}],[23,7.9,-210,'Go on'],[23,7.9,-236,'Someone is waiting']],""")
way("way:[[0,0,-3],[0,22,-29]","""way:[[0,0,-1,'Take the light',{abil:'grav',r:4}],[0,18,-29,'Turn the far wall into your floor',{grav:[0,0,-1],r:6}],[4,44,-26,'Now walk up, and turn to the ceiling',{grav:[0,1,0],r:9}],[33,14,-26,'Jump, turn gravity in the air, and drop'],[36,14,-26,'Break everything to open the way',{gate:'g1'}],
    [52,14,-26,'The way is open'],[66,14,-26,'Break the three seeds on the walls',{gate:'seeds'}],[80,34,-26,'Leave through the hole by the ceiling'],[89,8,-26,'Jump, turn gravity in the air, and drop'],[104,8,-26,'Go on'],[120,8,-26,'Something heavy is waiting']],""")
way("way:[[0,0,-18],[2,14,-48]","""way:[[0,0,-18,'Jump to the next floor'],[1,14,-48,'Turn the far wall into your floor',{grav:[0,0,-1],r:14}],[12,58,-48,'Fold, and step across to the next wall',{fold:[0,1,0],r:12}],[15,30,-42,'Turn down again',{grav:[0,-1,0]}],[15,30,-43,'Break everything to open the way',{gate:'w2'}],[15,30,-58,'The way is open'],[15,30,-72,'Go on'],
    [15,50.5,-74,'Jump, turn gravity in the air, and reach the ceiling'],[15,50.5,-104,'Fold, and cross the ceilings',{fold:[1,0,0]}],[15,30,-104,'Jump, turn gravity in the air, and drop'],[15,30,-126,'Go on'],[15,30,-150,'Someone is waiting']],""")
# tips: the wording of the jump and the gravity break
i=s.index("    ['free',[0,0,-12]") if "    ['free',[0,0,-12]" in s else s.index("['free',[0,0,-12]")
j=s.index("],",i)+2; s=s[:i]+"['jump2',[0,0,-22],6,'Space','Jump','Jump, then jump again in the air'],['free',[-9,.9,-43],6,'Hold Space','Hold Jump','Gravity goes away. Float up'],"+s[j:]
# rewards
r("    put('altar',0,.9,-68,{gives:'fold'});","""    put('altar',0,.9,-68,{gives:'fold'});
    // too high for any jump: only without gravity
    Wl(-13.5,-43,4,4,-2,5.7,{min:.8});put('chest',-13.5,5.7,-43,{r:'long'});bits(-11,2.2,-43,4,-.4,1.1,0);
    bits(0,1.2,-7,3,0,0,-1.3);bits(5,2.6,3,3,-.8,0,.8);bits(-5.4,4,-21,3,0,0,.9);bits(0,.9,-31,3,0,0,-1.2);bits(8,.9,-99,8,1.2,0,0);bits(-8,2.65,-111.7,2,0,0,1.5);bits(34,4.4,-117,2,0,0,1.5);bits(-14,6.15,-122.3,2,0,0,1.5);bits(4,12,-141,4,0,.6,0);bits(52,7.9,-192,7,0,0,2);bits(10,14,-134,6,1,0,0);bits(23,7.9,-219.5,3,0,.5,-.6);""")
r("    put('altar',0,0,-1,{gives:'grav'});","    put('altar',0,0,-1,{gives:'grav'});bits(0,6,-29,6,0,2.4,0,[0,0,1]);bits(2,44,-26,8,3,0,0,[0,-1,0]);bits(34,20,-26,6,0,1.6,0);bits(66,20,-26,8,0,1.4,0);bits(80,34,-26,4,2,0,0,[0,-1,0]);bits(89,14,-26,6,0,2,0);bits(38.5,2,4,4,0,0,1.5,[-1,0,0]);")
r("    put('boss',15,30,-162,{k:'you',name:'You'});","    put('boss',15,30,-162,{k:'you',name:'You'});bits(0,1.2,-9.5,3,0,0,-1.2);bits(5,5,2,3,0,.6,0);bits(0,6,-48,6,0,2.4,0,[0,0,1]);bits(14,54,-48,5,0,2.6,0,[0,0,1]);bits(15,42,-72,7,0,1.2,0);bits(-12,50.5,-84,4,0,0,-1.6,[0,-1,0]);bits(42,50.5,-92,4,0,0,-1.6,[0,-1,0]);bits(15,30,-116,10,0,0,-2.2);")
r("put('table',5.5,0,5.5);","put('table',5.5,0,5.5);bits(-9,3.4,11.8,6,1.2,0,0);bits(15,2,9,3,0,.3,1.2);bits(16,-1,-9.5,3,1,0,0);bits(0,7,0,5,0,.9,0);")
r("SHOP" ,"SHOP") if "SHOP" in s else None
open('c_levels.js','w').write(s)
s=open('g_main.js').read();r("SHOP={long:55,","SHOP={");open('g_main.js','w').write(s)
s=open('botlib.js').read();s=s.replace("B.grav([0,","B.grav([0,");open('botlib.js','w').write(s)
