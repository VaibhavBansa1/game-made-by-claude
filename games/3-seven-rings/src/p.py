import re
def ed(f,L):
    s=open(f).read()
    for a,b in L:
        assert a in s,(f,a[:90]); s=s.replace(a,b)
    open(f,'w').write(s)
# bend: the corridor curls away from you, the ground under your feet stays honest
s=open('a_core.js').read()
s=s.replace("uGate:{value:1}};","uGate:{value:1},uBend:{value:new THREE.Vector2()},uOdo:{value:0}};")
s=s.replace("uniform vec4 uPul[${NP}];","uniform vec4 uPul[${NP}];uniform vec2 uBend;uniform float uOdo;\nvec3 bd(vec3 p){float d=p.z-uHero.z,k=min(d*d,6400.)*(1.-uFlat);p.x+=uBend.x*k*sign(d);p.y+=uBend.y*k;return p;}")
s=s.replace("vec4 e=viewMatrix*vec4(w,1.)","vec4 e=viewMatrix*vec4(bd(w),1.)")
s=s.replace("viewMatrix*vec4(p,1.)","viewMatrix*vec4(bd(p),1.)").replace("projectionMatrix*viewMatrix*w;","projectionMatrix*viewMatrix*vec4(bd(w.xyz),1.);")
s=s.replace("bool env=kd>.5&&kd<1.5;\n  vS=","bool env=kd>.5&&kd<1.5;if(env)c.z=uHero.z+mod(c.z-uOdo+130.,260.)-130.;\n  vS=")
s=s.replace("bool env=kd>.5&&kd<1.5;\n  float f=env?0.","bool env=kd>.5&&kd<1.5;if(env)p.z=uHero.z+mod(p.z-uOdo+130.,260.)-130.;\n  float f=env?0.")
s=s.replace("projectionMatrix*modelViewMatrix*vec4(position,1.);${FRONT}","projectionMatrix*viewMatrix*vec4(bd((modelMatrix*vec4(position,1.)).xyz),1.);${FRONT}")
assert s.count('bd(')>=7,s.count('bd('); open('a_core.js','w').write(s)
ed('base_fig.js',[("vec4 m=viewMatrix*w;","{float d=w.z-uHero.z,k=min(d*d,6400.)*(1.-uFlat);w.x+=uBend.x*k*sign(d);w.y+=uBend.y*k;}vec4 m=viewMatrix*w;"),("attribute float aLift;uniform float uFlat,uT,uI,uBreak,uRun;","attribute float aLift;uniform float uFlat,uT,uI,uBreak,uRun;uniform vec3 uHero;uniform vec2 uBend;"),("uPx:U.uPx});","uPx:U.uPx,uHero:U.uHero,uBend:U.uBend});")])
ed('d_game.js',[("place:'home'","place:'r1'"),("unmoored-2","unmoored-3"),
 ("G.hp-=1;FX.hurt();G.fade=1","FX.hurt();G.fade=1"),("const SPD=6.9","const SPD=8.4"),
 ("L=PLACES[id];L.id=id;","L=PLACES[id];L.id=id;roomReset();if(id==='r2')SV.pics=[];"),
 ("id==='home'?14+SV.pics.length*5:44","46"),
 ("else{const ac=G.atkT<.22?18:G.ground?58:26","else{const ac=G.atkT<.22?18:G.ground?58:30")])
ed('e_foes.js',[])
g=open('g_main.js').read()
i=g.index("// what to do now, always on screen");j=g.index("function advance(dt,noThrottle)");g=g[:i]+g[j:]
def r(a,b):
    global g; assert a in g,a[:90]; g=g.replace(a,b)
r("function step(dt){G.t+=dt;stepHero(dt);if(G.dead)return;stepThings(dt);","function step(dt){G.t+=dt;stepHero(dt);if(G.dead)return;stepLoop(dt);stepThings(dt);")
r("if(a.t==='foe'){stepFoe(a,dt);continue}","if(a.t==='foe'){stepFoe(a,dt);continue}if(stepRoom(a,dt))continue;")
r("const to=G.go.to;G.go=null;enter(to,0);G.fade=1","const to=G.go.to;G.go=null;if(to==='end')theEnd();else enter(to,0);G.fade=1")
r("u.uSt.value=L.id==='home'?(SV.done?0:.0):{black:0,green:1,white:2}[L.id];","u.uSt.value+=(L.fig-u.uSt.value)*Math.min(1,dt*.6);")
r("if(!PLACES[SV.place])SV.place='home'","if(!PLACES[SV.place])SV.place='r1'")
r("toast(FIND[a.i],n%3===0?'It is home now. You feel stronger.':'It is home now.');if(n%3===0)G.hp=maxHp();","toast(FIND[a.i],'You dropped it when you ran.');")
r("else if(L.id==='home'&&!T){if(!(SV.met.walk>1.2))","else if(L.id==='r1'&&!T){if(!(SV.met.walk>1.2))")
r("else if(!SV.tips.look&&!SV.boss.black)T=","else if(!SV.tips.look)T=");r("L.id==='home'&&!(SV.met.walk>1.2)","L.id==='r1'&&!(SV.met.walk>1.2)")
r("'Walk to the mark, then fold back'","'Walk along it, then fold back'")
r("enter('home');$('menu').dataset.k='start'","enter('r1');$('menu').dataset.k='start'")
r("$('leave').onclick=()=>{closeMenu();if(G.fold)foldOut();G.go={to:'home',t:0}}","$('leave').onclick=()=>{closeMenu();if(G.fold)foldOut();G.go={to:L.id,t:0}}")
r("$('leave').hidden=st||tb||L.id==='home'","$('leave').hidden=st||k==='end'")
r("$('h').textContent=st?'Unmoored':tb?'The table':'Paused'","$('h').textContent=k==='end'?'The phone rings a fourth time':st?'Seven Rings':'Paused'")
r("st?(SV.done?'Everything is where you left it.':'Someone is falling apart. You can walk around inside.')","k==='end'?'You got out of three rooms. Four more are still to come.':st?'The phone rang at home, and you ran.'")
r("$('go').textContent=st?","$('go').textContent=k==='end'?'Start again':st?")
i=g.index("  if(SV.relics.length){hd(`Relics");j=g.index("$('go').onclick=closeMenu");g=g[:i]+"}\n"+g[j:]
i=g.index("const keyRows=()=>");j=g.index("function sheet()");g=g[:i]+"""const keyRows=()=>TOUCH?[['Left thumb','Run'],['Right thumb','Look around'],['Jump','Tap to jump. Tap again in the air to go higher'],['Dash','A burst of speed'],...(SV.abil.fold?[['Fold','Flatten the world']]:[])]
  :[['WASD','Run'],['Mouse drag','Look around'],['Space','Jump. Press again in the air to jump higher'],['Shift','A burst of speed'],...(SV.abil.fold?[['E','Flatten the world']]:[])];
"""+g[j:]
# bend in js
r("U.uT.value=G.t%3000;","{const n=clamp(RM.lap/4),s=(L.bend||0)*calm;U.uBend.value.set(Math.sin(G.t*.11)*.0016*s*(.35+n),(.0009+.0022*n)*s);U.uOdo.value=0-RM.base}U.uT.value=G.t%3000;")
r("t2.copy(go.p).addScaledVector(G.up,1.6);","t2.copy(go.p).addScaledVector(G.up,1.6);{const d=t2.z-G.p.z,k=Math.min(d*d,6400)*(1-ef);t2.x+=U.uBend.value.x*k*Math.sign(d);t2.y+=U.uBend.value.y*k}")
r("window.game={","window.game={RM,EP,lightUp,")
open('g_main.js','w').write(g)
ed('f_fx.js',[("const FX={","const FX={\n  // an old telephone, two rooms away\n  ring(){if(!AC)return;for(let r=0;r<2;r++)for(let i=0;i<14;i++){const t=now()+r*.62+i*.032;voice('sine',i%2?1245:1480,t,.002,.10,.045,A.out,{wet:.8,fm:2.76,fa:.5,fd:.05})}},")])
s=open('head4.html').read()
s=s.replace("Unmoored: The Folded Rooms","Unmoored: Seven Rings").replace('<h1 id="h">Unmoored</h1>','<h1 id="h">Seven Rings</h1>').replace("Return home","Restart this room")
s=re.sub(r'(<meta name="claude:search" content=")[^"]*','\\1A 3D browser runner with a story and an ending, built with three.js. Every room is a corridor whose end is its own beginning. Notice what is wrong, put it right, and the way out opens. Fold the world flat, or work together with your own last lap.',s)
s=s.replace("</style>","#hp,#shn,#b-strike,#b-grav,#use,#tl{display:none!important}#b-jump{--r:20px!important;--b:44px!important;width:92px!important;height:92px!important;font-size:16px!important}#b-dash{--r:124px!important;--b:40px!important}#b-fold{--r:104px!important;--b:124px!important}\n</style>")
open('head4.html','w').write(s)
