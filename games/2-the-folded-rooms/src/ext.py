# takes the parts of the first game that carry over: the figure, the picture pipeline, the synthesiser
g=open('/tmp/game/g.mjs').read()
def cut(a,b): i=g.index(a); return g[i:g.index(b,i)]
def rep(s,a,b,n=1):
    assert a in s,a[:80]; return s.replace(a,b) if n==0 else s.replace(a,b,n)
FR="gl_Position.z=uFlat>.5?gl_Position.z*.05-.95*gl_Position.w:gl_Position.z;"
f=cut("/* ---------- the red figure","// how far each point has come loose")
f=rep(f,"const hero=new THREE.Group();scene.add(hero);\nconst hU={uT:U.uT,uI:U.uI,uBreak:U.uBreak};","const hU={uT:U.uT,uI:U.uI,uBreak:{value:0},uFlat:U.uFlat,uInk:{value:0},uHurt:{value:0}};")
i=f.index("/* One person");j=f.index("Object.assign(hU");f=f[:i]+f[j:]
f=rep(f,"const skin=(d={})=>new THREE.ShaderMaterial({uniforms:hU,","const skin=(d={},hU)=>new THREE.ShaderMaterial({uniforms:hU,")
f=rep(f,"attribute float aLift;uniform float uT,","attribute float aLift;uniform float uFlat,uT,")
f=rep(f,"gl_Position=projectionMatrix*m;}`","gl_Position=projectionMatrix*m;"+FR+"}`")
f=rep(f,"SKN+`void main(){float nv","SKN+`uniform float uInk,uHurt;void main(){float nv")
f=rep(f," gl_FragColor=vec4(c,1.);}`});"," c+=uHurt*vec3(.9,.5,.4)*(.3+rim);c=mix(c,vec3(max(c.r*2.2,.0)),uInk);gl_FragColor=vec4(c,1.);}`});")
i=f.index("const hM=skin()");j=f.index("// a faint trace");f=f[:i]+f[j:]
f=rep(f,"vertexShader:`void main(){gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`","uniforms:{uFlat:U.uFlat},vertexShader:`uniform float uFlat;void main(){gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);"+FR+"}`")
b=cut("// how far each point has come loose","// hands, for when")
b=rep(b,"const loose=","const loose=")
i=b.index("const part=");pre=b[:i];b=b[i:]
b=b.replace(',hero,0,.93,0)',',hero,0,.93,0)')
b=rep(b,"gl_Position=projectionMatrix*modelViewMatrix*vec4(q,1.);}`","gl_Position=projectionMatrix*modelViewMatrix*vec4(q,1.);"+FR+"}`");b=rep(b,"uniform float uT,uSt,uRun,uBreak;varying float vB","uniform float uFlat,uT,uSt,uRun,uBreak;varying float vB")
b=rep(b,"gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);}`","gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);"+FR+"}`");b=rep(b,"uniform float uT,uSt,uRun,uLen","uniform float uFlat,uT,uSt,uRun,uLen")
rig=pre+"""// one body. The hero wears it in red; at the end, someone else wears it in ink
function makeRig(ink){const hero=new THREE.Group();scene.add(hero);const u={...hU,uSt:{value:0},uRun:{value:0},uBreak:{value:0},uInk:{value:ink?1:0},uHurt:{value:0}};
const hM=skin({},u),mCoat=skin({COAT:1},u),mHood=skin({HOOD:1},u),mSkirt=skin({SKIRT:1},u);{const hU=u;
"""+b.replace("if(!g.attributes.aLift)loose(g);","if(!g.attributes.aLift)loose(g);")+"""
if(ink){hero.traverse(o=>{if(o.isLineSegments||o===plates)o.visible=false;if(o.material===hX)o.visible=false})}
return{hero,u,hips,torso,head,aL,aR,lL,lR}}}
"""
hz=cut("// volumetric haze","/* ---------- renderer")
hz=rep(hz,"uWalk:U.uWalk,","uWalk:{value:0},")
rn=cut("/* ---------- renderer","/* ---------- input")
rn=rep(rn,"uDots,uWet;uniform vec3","uDots,uWet,uFlat,uDark,uFlash;uniform vec3")
rn=rep(rn,"uDots:{value:0},","uDots:{value:0},uFlat:U.uFlat,uDark:{value:0},uFlash:{value:0},")
rn=rep(rn,"bg+=uC1*uFp","bg*=1.-uDark;bg+=uC1*uFlat*uDark*.0;bg+=uC1*uFp")
rn=rep(rn,"uBreak:U.uBreak","uBreak:{value:0}")
rn=rep(rn,"float vg=dot","c+=uFlash*mix(uC2,vec3(1.),.5)*(uPaper>.5?-1.:1.)*.5;float vg=dot")
au=cut("/* ---------- sound","/* ---------- words and lessons")
au=au[:au.index("/* Motion sensor.")] if "/* Motion sensor." in au else au
i=au.index("function music(){");j=au.index("$('snd').onclick");au=au[:i]+au[j:]
i=au.index("let noteI=0") if "let noteI=0" in au else -1
au=rep(au,"/* ---------- sound ----------","/* ---------- sound ----------")
i=au.index("const SONG=[");
open('base_fig.js','w').write(f+rig+hz);open('base_ren.js','w').write(rn);open('base_aud.js','w').write(au)
