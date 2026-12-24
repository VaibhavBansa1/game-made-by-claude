def ed(f,L):
    s=open('/tmp/game/'+f).read()
    for a,b in L:
        assert a in s,(f,a[:70]); s=s.replace(a,b,1)
    open('/tmp/game/'+f,'w').write(s)
ed('geo.txt',[("L=(a,b)=>ln([x+a[0],y+a[1],s+a[2]],[x+b[0],y+b[1],s+b[2]],m,.99,.4)","z=o.t==='door'?1:o.i>10?1.25:o.i===8||o.i===4||o.i===9?1.3:1.9,L=(a,b)=>ln([x+a[0]*z,y+a[1]*z,s+a[2]*z],[x+b[0]*z,y+b[1]*z,s+b[2]*z],m,.99,.4)"),("y+3.4,s],[x+RR(-.1,.1),y+26,s]","y+6,s],[x+RR(-.1,.1),y+30,s]")])
ed('level.txt',[("h=put(17,12.5,{hub:1})","h=put(17,TOUCH?9.5:12.5,{hub:1})"),("const n=1+Math.floor(R()*2);","const n=TOUCH?1:1+Math.floor(R()*2);")])
ed('head.py',[(".pad{position:absolute;",".way{position:absolute;left:0;top:0;width:34px;height:34px;margin:-17px;display:none;place-items:center;border:1.5px solid var(--ink);transform:rotate(45deg);background:#0a141c66}\n.way b{transform:rotate(-45deg);font-size:18px;line-height:1;color:#fff}.scene .way{display:none!important}\n.pad{position:absolute;"),
("w(","w(") if False else ("rep('<div id=\"bar\">","rep('<div id=\"tip\"' if False else '<canvas id=\"c\"','<canvas id=\"c\"')\nrep('<div id=\"bar\">")])
ed('head.py',[("<div id=\"tip\" role=\"status\"></div>')","<div id=\"tip\" role=\"status\"></div>\\n  <div class=\"way\"><b></b></div><div class=\"way\"><b></b></div>')")])
ed('game_c.txt',[("(1+G.gl*.10+(G.fly?.22:0)*1)","(1+G.gl*.10+(G.fly?.22:0)+(G.offroad||G.ground?.hub?mix(.28,.12,wide):0))"),
("  // the tear of light stays","""  // small markers on the edge of the screen point at what is waiting beside the path
  {const sp=G.on&&(G.offroad||G.ground?.hub||G.wayOn)?SPOT.filter(o=>!o.used&&Math.abs(o.s-G.s)<16&&Math.hypot(o.x-G.x,o.s-G.s)>4).slice(0,2):[];if(G.ground)G.wayOn=G.offroad||!!G.ground.hub;document.querySelectorAll('.way').forEach((el,i)=>{const o=sp[i];if(!o){el.style.display='none';return}
    tmp.set(o.x-G.x,o.y-G.y+2.2,-(o.s-G.s)).applyMatrix4(cam.matrixWorldInverse);const bz=-tmp.z,e4=cam.projectionMatrix.elements;let X=tmp.x*e4[0]/Math.max(1,bz),Y=tmp.y*e4[5]/Math.max(1,bz);const inn=Math.abs(X)<.86;X=clamp(X,-1+58/W,1-58/W);Y=clamp(Y,-.35,.6);
    el.style.display=inn?'none':'grid';el.style.left=(X*.5+.5)*W+'px';el.style.top=(.5-Y*.5)*H+'px';el.firstChild.textContent=X<0?'‹':'›'})}
  // the tear of light stays""")])
