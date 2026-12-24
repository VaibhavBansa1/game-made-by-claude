def ed(f,L):
    s=open(f).read()
    for a,b in L:
        assert a in s,(f,a[:100]); s=s.replace(a,b)
    open(f,'w').write(s)
ed('a_core.js',[("uOdo:{value:0}};","uOdo:{value:0},uGrey:{value:0}};"),
("  gl_FragColor=vec4(c,1.);\n}`;\nconst mI","""  // greybox: plain grey, a metre grid, one tone for each direction so you always know which wall is which
  if(uGrey>.5){vec2 g=abs(fract(wp+.5)-.5)/(fwidth(wp)+1e-4);float gl=(1.-smoothstep(.3,1.4,min(g.x,g.y)))*clamp(1.4-max(fwidth(wp).x,fwidth(wp).y)*5.,0.,1.);
    float t=vN.y>.5?.30:vN.y<-.5?.105:vN.x>.5?.20:vN.x<-.5?.155:.135;c=vec3(.95,1.,1.06)*t*(1.+.35*top)*(1.-.10*gl);c+=vec3(.16)*ed;
    c=mix(c,vec3(.050,.062,.078),1.-exp(-vD*(vD>140.?.0042:.011)));
    if(vF>3.5)c=vec3(1.5,1.32,.92);else if(vF>2.5)c=vec3(.95);else if(vF>1.5){float s=step(.5,fract((wp.x+wp.y)*.8-uT*.4));if(gr<.35)discard;c=vec3(.55,.36,.10)*(.35+.65*s);}
    c+=RED*rd*.12;}
  gl_FragColor=vec4(c,1.);
}`;
const mI"""),
("const fragI=NOISE+UN+`uniform vec3 uTone;","const fragI=NOISE+UN+`uniform vec3 uTone;uniform float uGrey;"),
])
ed('b_world.js',[("if(o.hid)return s;\n","if(o.hid)return s;\n  if(L.grey){prism(0,x,y,z,w,h,d,[0,0,0,Math.max(w,h,d)*.5]);return s}\n")])
ed('d_game.js',[("place:'r1'","place:'c1'"),("unmoored-3","unmoored-4"),
("L=PLACES[id];L.id=id;roomReset();","L=PLACES[id];L.id=id;roomReset();if(id==='r1'||id==='c1'&&!(SV.cp>4))SV.abil={};if(L.grey)SV.abil.fold=0;"),
("U.uForm.value=46;","U.uForm.value=L.grey?900:46;U.uGrey.value=L.grey?1:0;") if "U.uForm.value=46;" in open('d_game.js').read() else ("U.uForm.value=id","U.uForm.value=id"),
("G.boss=null;G.goal='';","G.boss=null;G.goal='';dress();if(L.grey)backTo(SV.cp||0,true);"),
("function turn(dir,force){if(G.tcd>0&&!force||G.dead)return false;const c=cast(G.p,dir,G.w,90);","function turn(dir,force){if(G.tcd>0&&!force||G.dead)return false;const c=cast(G.p,dir,G.w,L.grey?22:90);"),
("  turn(card(G.face,upA(G.up)))}else turn(G.up.clone())}","  {const w=turnWay(G.face);if(w==='no'){FX.no();say('Face a side wall',1.2);return}turn(w||card(G.face,upA(G.up)))}}else turn(G.up.clone())}"),
("function jump(){G.buf=.16}","function jump(){G.buf=.15}"),("G.air<.13)){if(G.buf>0)","G.air<.10)){if(G.buf>0)"),
("G.ground?58:30","G.ground?58:TOUCH?42:28"),
# holding jump never breaks gravity
("if(G.chg>.72){G.chg=0;letGo()}","G.chg=0"),
("G.held=1;G.chg=0;FX.jump();learn('jump');G.gfall=0","G.held=1;G.jv=1;G.chg=0;FX.jump();sparks(feet(),8,2.5,CW,.35,1);learn('jump');G.gfall=0"),
("  G.v.copy(h).addScaledVector(G.up,vu);\n  if(!IN.jump","  // let go early for a small jump\n  if(G.jv&&G.air>.04+(G.air>=1?1:0)&&!IN.jump){if(vu>0)vu*=.52;G.jv=0}else if(vu<=0)G.jv=0;\n  G.v.copy(h).addScaledVector(G.up,vu);\n  if(!IN.jump"),
("if(ok){G.hist=0;","if(ok&&!s.dyn){G.hist=0;"),
("hp:0,focus:0,slot:0},","hp:0,focus:0,slot:0},cp:0,"),
])
ed('h_loop.js',[("function stepRoom(a,dt){\n","function stepRoom(a,dt){\n  if(L.grey&&stepGreyThing(a))return true;if(a.cp!=null){a.u.uGhost.value=(SV.cp||0)>=a.cp?0:.7;return true}\n"),
("function stepLoop(dt){\n  if(!L.len)return;","function stepLoop(dt){\n  if(L.grey)return stepGrey(dt);if(!L.len)return;"),
("function goal(){if(!L.need)","function goal(){if(L.grey)return greyGoal();if(!L.need)"),
("function theEnd(){SV.done=1;SV.place='r1';save();G.on=false;enter('r1');openMenu('end')}","function theEnd(){const g=L.grey;SV.done=1;SV.place='c1';SV.cp=0;save();G.on=false;enter('c1');openMenu(g?'gend':'end')}"),
("  arch:()=>{","  grav:()=>SH.altar(),keep:()=>[[0,0,0,.5,.7,.04,1],[0,0,.03,.62,.82,.03]],far:()=>[[0,-50,0,.01,.01,.01]],exit:()=>[[0,-50,0,.01,.01,.01]],\n  arch:()=>{")])
g=open('g_main.js').read()
def r(a,b):
    global g; assert a in g,a[:100]; g=g.replace(a,b)
r("function tips(){let T=null;","function tips(){let T=null;const gt=L.grey?greyTip():null;")
r("  const n=T?T[0]:'';if(n!==tipNow)","  if(L.grey&&!G.fold)T=gt&&gt.length?gt:null;const n=T?T[0]+T[3]:'';if(n!==tipNow)")
r("L.id==='r1'&&!(SV.met.walk>1.2)){","(L.id==='r1'||L.grey)&&!(SV.met.walk>1.2)){")
r("if(s.gate||s.hid)continue;let a=0","if(s.gate||s.hid&&!s.dyn)continue;let a=0")
r("m=Math.max(4.4,m)","m=Math.max(1.3,m)")
r("const sh=G.shake*G.shake*.45*calm;","const sh=$('shk').checked?G.shake*G.shake*.45*calm:0;")
r("cam.fov=fov;","{const s=G.on&&!G.fold?clamp((mv-7)/10):0;C.fk=(C.fk||0)+(s-(C.fk||0))*Math.min(1,dt*5);fov+=C.fk*9*calm*(1-ef)}cam.fov=fov;")
r("hero.position.copy(G.p).addScaledVector(G.up,-G.h-(G.scene","hero.scale.set(1+.13*G.land,1-.24*G.land,1+.13*G.land);hero.position.copy(G.p).addScaledVector(G.up,-G.h-(G.scene")
r("if(!PLACES[SV.place])SV.place='r1'","if(!PLACES[SV.place])SV.place='c1'")
r("enter('r1');$('menu').dataset.k='start'","enter('c1');$('menu').dataset.k='start'")
r("$('leave').onclick=()=>{closeMenu();if(G.fold)foldOut();","$('old').onclick=()=>{closeMenu();G.go={to:'r1',t:0}};$('leave').onclick=()=>{closeMenu();if(G.fold)foldOut();if(L.grey){backTo(SV.cp||0);return}")
r("$('leave').hidden=st||k==='end'","$('leave').hidden=st||k==='end'||k==='gend';$('leave').textContent=L.grey?'Back to the checkpoint':'Restart this room';$('old').hidden=L.id!=='c1';")
r("$('h').textContent=k==='end'?","$('h').textContent=k==='gend'?'Chapter one, solved':k==='end'?")
r("$('txt').textContent=k==='end'?","$('txt').textContent=k==='gend'?'This was the greybox. The art comes after you say how it plays.':k==='end'?") if "$('txt').textContent=k==='end'?" in g else r(";$('txt').textContent=",";$('txt').textContent=k==='gend'?'This was the greybox. The art comes after you say how it plays.':")
r("k==='end'?'Start again'","k==='end'||k==='gend'?'Play again'")
r("$('keys').hidden=tb||k==='end'","$('keys').hidden=tb||k==='end'||k==='gend'")
r("'Jump. Press again in the air to jump higher'","'Jump. Hold for higher, press again in the air for higher still'")
r("'Tap to jump. Tap again in the air to go higher'","'Hold for a higher jump. Tap again in the air to go higher still'")
r("...(SV.abil.fold?[['Fold','Flatten the world']]:[])]","...(SV.abil.fold?[['Fold','Flatten the world']]:[]),...(SV.abil.grav?[['Gravity','The wall you face becomes the floor']]:[])]")
r("...(SV.abil.fold?[['E','Flatten the world']]:[])]","...(SV.abil.fold?[['E','Flatten the world']]:[]),...(SV.abil.grav?[['Q','The wall you face becomes the floor']]:[])]")
r("j=G.bot.j}","j=G.bot.j??1}")
r("window.game={RM,","window.game={RM,CP,PZ,SCN,answer,backTo,bridged,")
open('g_main.js','w').write(g)
s=open('head4.html').read()
s=s.replace('#b-grav,','').replace("#b-fold{--r:104px!important;--b:124px!important}","#b-fold,#b-grav{--r:104px!important;--b:124px!important}")
i=s.index('<label><input type="checkbox" id="calm">');s=s[:i]+'<button id="old" class="b2" hidden>Play the three earlier rooms</button><label><input type="checkbox" id="shk" checked> Screen shake</label>'+s[i:]
open('head4.html','w').write(s)
