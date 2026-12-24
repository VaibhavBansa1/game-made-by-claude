import re
f='/mnt/project-files/mind-world/index.html'
try: o=open('/tmp/game/old.html').read()
except: o=open(f).read(); open('/tmp/game/old.html','w').write(o)
R=lambda n:open('/tmp/game/'+n+'.txt').read()
def cut(a,b): i=o.index(a); return o[i:o.index(b,i)]
def rep(s,a,b,n=1):
    assert a in s,a[:70]; return s.replace(a,b) if n==0 else s.replace(a,b,n)
sh=cut("/* ---------- shaders","// the eye behind everything")
# --- shaders
sh=rep(sh,"uTot:{value:TOTAL}","uTilt:{value:new THREE.Vector3()},uShard:{value:.1},uAir:{value:0},uPl:{value:new THREE.Vector4()},uDyn:{value:[0,1,2,3,4,5,6,7].map(()=>new THREE.Vector4())}")
sh=rep(sh,"CH[0].c1","ST[0].c1");sh=rep(sh,"CH[0].c2","ST[0].c2")
sh=rep(sh,"uI,uTot,uCol","uI,uCol");sh=rep(sh,"uniform vec4 uH[4]","uniform vec3 uTilt;uniform vec4 uH[4]")
sh=rep(sh,"return r*(1.+uStretch*k);}","r*=1.+uStretch*k;r.zy=rot(-uTilt.x)*r.zy;r.xy=rot(-uTilt.y)*r.xy;return r;}")
sh=rep(sh,"clamp(p.z/uTot,0.,1.)","clamp(uI+(p.z-uP.z)*.0012,0.,1.)")
sh=rep(sh,"exp(-d*d/(env?5200.:6800.))","exp(-d*d/(env?4200.:7000.))")
sh=rep(sh,"vRed=1./(1.+d*d*.22)","vRed=.34/(1.+d*d*.4)")
sh=rep(sh,"(env?4200.:7000.)","(env?6200.:7000.)")
sh=rep(sh,"(env?.055:.036)","(env?.048:.034)")
i=sh.index("const COL=");j=sh.index("const mat=(def")
sh=sh[:i]+R('frag')+sh[j:]
sh=rep(sh,"fr=kd>2.5;","fr=kd>2.5&&kd<3.5,up=kd>3.5;")
sh=rep(sh,"p.x+=aMeta.x*sin(uT*.9+aMeta.y);","if(aMeta.x<0.)p.y-=aMeta.x*sin(uT*1.6+aMeta.y);else p.x+=aMeta.x*sin(uT*.9+aMeta.y);")
sh=rep(sh,"if(fr)p.y+=","if(up)p.y+=fract(uT*(.10+aRnd.y*.12)+aRnd.x)*13.;if(fr)p.y+=")
# hide surfaces near camera / tilt uniforms are shared through WARP
sh=rep(sh,"mS=mat('SRF',fragS,{});","mS=null;")
sh=rep(sh,"\nconst scene=",R('inst')+"\nconst scene=")
sh=rep(sh,"  float ds=p.z-uP.z,b,f;","  if(env)p.y-=uOrtho*13.*smoothstep(2.,6.,p.x-uP.x);\n  float ds=p.z-uP.z,b,f;")
i=sh.index("const views=");j=sh.index("// dust that drifts")
sh=sh[:i]+sh[j:]
i=sh.index("let nPts=0;");j=sh.index("// dust that drifts")
sh=sh[:i]+sh[j:]
sh=rep(sh,"new THREE.PerspectiveCamera(60,1,.1,400);","new THREE.PerspectiveCamera(60,1,.1,400);scene.add(cam);")
# --- hero
he=cut("/* ---------- the red figure","/* ---------- renderer")
i=he.index("const part=");j=he.index("// embers")
he=he[:i]+R('body')+he[j:]
i=he.index("const hM=");j=he.index(R('body')[:30])
he=he[:i]+R('skin')+he[j:]
he=rep(he,"defines:{N:LOW?6:10}","defines:{N:LOW?6:10}");he=rep(he,"acc*.5*uPow","acc*.07*uPow")
he=rep(he,"vec3(2.6,.22,.12)","vec3(.85,.07,.05)")
he=rep(he,"position.y*1.75+life","mix(.22+position.y*.35,position.y*1.75,clamp(uSt,0.,1.))+life")
he=rep(he,"uTr:{value:trail}","uTr:{value:trail},uSt:hU.uSt")
he=rep(he,"uniform vec3 uTr[","uniform float uSt;uniform vec3 uTr[")
he=rep(he,"m.renderOrder=4;scene.add(m)}\n\n// vol","m.renderOrder=7;scene.add(m)}\n\n// vol")
# --- renderer
re_=cut("/* ---------- renderer","/* ---------- input")
re_=rep(re_,"W=innerWidth;H=innerHeight;","const el=$('stage');W=el.clientWidth||2;H=el.clientHeight||2;")
i=re_.index("  const e=Math.min(1,W/H");j=re_.index("}\naddEventListener('resize'")
re_=re_[:i]+re_[j:]
re_=rep(re_,"uniform float uT,uI,uBreak,uFade,asp;uniform vec3 uC1;","uniform float uT,uI,uBreak,uFade,asp,uFp,uCut,uPan,uPaper,uDots,uWet;uniform vec3 uC1,uC2;")
re_=rep(re_,"uFade:{value:1}","uFade:{value:1},uFp:{value:0},uCut:{value:0},uPan:{value:0},uPaper:{value:0},uDots:{value:0},uWet:{value:0}")
re_=rep(re_,"float amt=uI*.35+uBreak;","float amt=uI*.3+uBreak*.8+uPan*.5+uCut*3.;")
re_=rep(re_,"vec3 bg=mix(vec3(.006,.008,.018),uC1*.035,smoothstep(1.,0.,abs(u.y-.55)*1.6));","vec2 bq=(u-vec2(.5,.60))*vec2(max(1.,asp*.8),1.);vec3 bg=vec3(.004,.006,.010)+mix(uC1,uC2,.12)*(.17+.34*exp(-dot(bq,bq)*4.))*(.65+.7*fbm(u*vec2(asp,1.)*3.+uT*.03));bg+=uC1*uFp*.5*exp(-dl*dl*7.);")
re_=rep(re_,"ray*1.5*exp(-dl*1.9)","ray*mix(.45,.2,uFp)*exp(-dl*2.1)")
re_=rep(re_,"vec2 u=v;","vec2 u=v;u+=uWet*vec2(sin(u.y*17.+uT*1.3),cos(u.x*13.*asp+uT*1.1))*.0035;")
re_=rep(re_,"c+=bg+bl*.62","c+=bg*exp(-dot(c,vec3(3.)))+bl*.40")
re_=rep(re_,"float vg=dot","""
  float red=clamp((c.r-max(c.g,c.b)*1.15)*3.2,0.,1.);
  if(uWet>.01){float k=vn(vec2(u.x*asp*7.+uT*.25,u.y*5.-uT*.18)),k2=vn(vec2(u.x*asp*7.-uT*.21,u.y*5.+uT*.2)+9.);c+=uC1*uWet*pow(1.-abs(k-k2),14.)*.16*(.3+u.y);}
  if(uDots>.01){float cs=max(4.,rh/230.);vec2 g=mat2(.866,.5,-.5,.866)*gl_FragCoord.xy/cs,f=fract(g)-.5;float l=dot(c,vec3(.35,.5,.25));float r=sqrt(smoothstep(.10,.85,l))*.78,a=smoothstep(r+.12,r-.12,length(f));vec3 h=c/max(l,.05)*(a*.80*step(.02,r)+.035);c=mix(c,mix(h,c,.10+.35*smoothstep(.4,.8,l)+red*.8),uDots);}
  if(uPaper>.01){float l=dot(c,vec3(.3,.45,.25)),s=smoothstep(.10,.80,l);vec3 pa=vec3(.93,.915,.875)*(1.-.06*vn(gl_FragCoord.xy*.35)-.05*fbm(u*vec2(asp,1.)*5.)),ink=mix(pa,vec3(.10,.12,.15),pow(s,.8));ink=mix(ink,vec3(.78,.07,.05),red);c=mix(c,ink,uPaper);}
  float vg=dot""")
re_=rep(re_,"uniform float uT,uI","uniform float rh;uniform float uT,uI")
re_=rep(re_,"uFade:{value:1}","rh:{value:900},uC2:U.uC2,uFade:{value:1}")
re_=rep(re_,"c*=1.-vg*.95;","c*=1.-vg*(1.1+uPan*.9)*(1.-uPaper*.6);")
re_=rep(re_,"*.028;","*.05;")
re_=rep(re_,"let scale=1,frac=1","let scale=TOUCH?.72:1,frac=TOUCH?.7:1")
re_=rep(re_,"mC.uniforms.asp.value=W/H;","mC.uniforms.asp.value=W/H;mC.uniforms.rh.value=ren.domElement.height;")
snd=R('audio')
gm=R('game').replace('//SOUND//',snd.strip())
lp=cut("/* ---------- loop","window.game=")
i=lp.index("spawn(0);\nconst start");j=lp.index("window.claude?.hot?.snapshot")
lp=lp[:i]+"""begin();
const start=d=>{if(d&&d.k!=null){OFF=-(d.m||0);openVoid(0,d.k);stream(0,true);spawn(0)}$('go').disabled=false;$('go').textContent='Start walking';requestAnimationFrame(t=>{last=t;loop(t)})};
"""+lp[j:]
lp=rep(lp,"++n>=50","++n>=(LOW?24:50)")
lp=rep(lp,"if(scale>.6){scale=Math.max(.6,scale*.86)","if(scale>.42){scale=Math.max(.42,scale*.86)")
lp=rep(lp,"(()=>({s:G.won?0:G.cs}))","(()=>({k:stageAt(G.s).k,m:Math.floor(G.s-OFF)}))")
lp=rep(lp,"if(G.on||G.won)","pollPad();if(G.on)");lp=rep(lp,"}else G.t+=dt;\n","}else G.t+=dt;\n  stream(G.s);\n")
lp+="window.game={hU,FX,audio,AU:()=>[AC,A],cam,G,P,FRAC,DYN,OBS,FR,ST,LEARNED,CLEAN,px,py,keys,HINGES,ZONES,STG,MO,inp,gen,SPOT,FOUND,SK,stick,PM:()=>device,spawn,step,advance,projection,stream,shatter,begin,draw,ren,setMode,onMotion,off:()=>OFF,setOff(v){OFF=v},openVoid,info:()=>({scale,frac,nPts,live:live.size}),stop(){manual=true}};\n</script>\n</body>\n</html>\n"
head=R('head')
pre=cut("const $=i=>document","/* ---------- the level")
i=pre.index("$('how').textContent");j=pre.index("$('calm').checked")
pre=pre[:i]+pre[j:]
pre=pre.replace("if(TOUCH)document.body.classList.add('touch');","if(TOUCH)$('stage').classList.add('touch');")
open(f,'w').write(head+pre+R('level')+'\n'+R('geo')+'\n'+sh+R('shards')+'\n'+he+re_+gm+'\n'+lp)
s=open(f).read();a=s.index('<script type="module">')+22
open('/tmp/game/g.mjs','w').write(s[a:s.index('</script>',a)])
