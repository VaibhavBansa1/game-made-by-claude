/* ---------- renderer, bloom, light shafts ---------- */
const ren=new THREE.WebGLRenderer({canvas:$('c'),antialias:false,powerPreference:'high-performance',stencil:false,depth:false});
ren.autoClear=false;ren.setClearColor(0x000000,1);
const HF=ren.extensions.has('EXT_color_buffer_float')||ren.extensions.has('EXT_color_buffer_half_float')?THREE.HalfFloatType:THREE.UnsignedByteType;
const rt=(w,h,o={})=>new THREE.WebGLRenderTarget(w,h,{type:HF,depthBuffer:false,generateMipmaps:false,...o});
const MIPS=5,rs=rt(4,4,{depthBuffer:true,samples:LOW?0:4}),dn=[...Array(MIPS)].map(()=>rt(4,4)),up=[...Array(MIPS-1)].map(()=>rt(4,4));
const fsS=new THREE.Scene(),fsC=new THREE.Camera(),tri=new THREE.BufferGeometry();tri.setAttribute('position',new THREE.Float32BufferAttribute([-1,-1,0,3,-1,0,-1,3,0],3));
const fsq=new THREE.Mesh(tri);fsq.frustumCulled=false;fsS.add(fsq);
const pass=(fs,u,d={})=>new THREE.ShaderMaterial({uniforms:u,defines:d,depthTest:false,depthWrite:false,vertexShader:`varying vec2 v;void main(){v=position.xy*.5+.5;gl_Position=vec4(position.xy,0.,1.);}`,fragmentShader:`varying vec2 v;`+fs});
const mD=pass(`uniform sampler2D t;uniform vec2 px;uniform float first;void main(){vec3 c=texture2D(t,v).rgb*4.;c+=texture2D(t,v+px).rgb+texture2D(t,v-px).rgb+texture2D(t,v+vec2(px.x,-px.y)).rgb+texture2D(t,v+vec2(-px.x,px.y)).rgb;c/=8.;
 if(first>.5){c=min(c,vec3(8.));float l=max(c.r,max(c.g,c.b));c*=smoothstep(.12,.9,l);}gl_FragColor=vec4(c,1.);}`,{t:{value:null},px:{value:new THREE.Vector2()},first:{value:0}});
const mU=pass(`uniform sampler2D t,b;uniform vec2 px;void main(){vec3 c=vec3(0.);c+=texture2D(t,v+vec2(-2.*px.x,0.)).rgb+texture2D(t,v+vec2(2.*px.x,0.)).rgb+texture2D(t,v+vec2(0.,2.*px.y)).rgb+texture2D(t,v+vec2(0.,-2.*px.y)).rgb;
 c+=2.*(texture2D(t,v+px).rgb+texture2D(t,v-px).rgb+texture2D(t,v+vec2(px.x,-px.y)).rgb+texture2D(t,v+vec2(-px.x,px.y)).rgb);gl_FragColor=vec4(c/12.+texture2D(b,v).rgb*.75,1.);}`,{t:{value:null},b:{value:null},px:{value:new THREE.Vector2()}});
const mC=pass(NOISE+`uniform sampler2D t,b,g;uniform vec2 L;uniform float rh;uniform float uT,uI,uBreak,uFade,asp,uFp,uCut,uPan,uPaper,uDots,uWet,uFlat,uDark,uFlash;uniform vec3 uC1,uC2;
 void main(){vec2 u=v;u+=uWet*vec2(sin(u.y*17.+uT*1.3),cos(u.x*13.*asp+uT*1.1))*.0035;float amt=uI*.3+uBreak*.8+uPan*.5+uCut*3.;
  float row=floor(u.y*38.),tk=floor(uT*5.);float sl=step(1.-.06*uI-.3*uBreak,h1(vec2(row,tk)));u.x+=sl*(h1(vec2(row,tk+4.))-.5)*.05*amt;
  vec2 d=(u-.5)*(.0012+.006*amt);
  vec3 c=vec3(texture2D(t,u+d).r,texture2D(t,u).g,texture2D(t,u-d).b);
  vec3 bl=texture2D(b,u).rgb;
  vec2 s=(L-u)/float(N)*.85;vec2 q=u+s*h1(gl_FragCoord.xy*.37+fract(uT));float w=1.;vec3 ray=vec3(0.);
  for(int i=0;i<N;i++){vec3 k=texture2D(g,q).rgb;ray+=max(k-vec3(k.g*.8,0.,0.),0.)*vec3(1.,.35,.35)*w;w*=.93;q+=s;}
  ray/=float(N);float dl=length((u-L)*vec2(asp,1.));
  vec2 bq=(u-vec2(.5,.60))*vec2(max(1.,asp*.8),1.);vec3 bg=vec3(.004,.006,.010)+mix(uC1,uC2,.12)*(.17+.34*exp(-dot(bq,bq)*4.))*(.65+.7*fbm(u*vec2(asp,1.)*3.+uT*.03));bg*=1.-uDark;bg+=uC1*uFlat*uDark*.0;bg+=uC1*uFp*.5*exp(-dl*dl*7.);
  c+=bg*exp(-dot(c,vec3(3.)))+bl*.40+ray*mix(.45,.2,uFp)*exp(-dl*2.1);
  c=1.-exp(-c*1.35);
  
  float red=clamp((c.r-max(c.g,c.b)*1.15)*3.2,0.,1.);
  if(uWet>.01){float k=vn(vec2(u.x*asp*7.+uT*.25,u.y*5.-uT*.18)),k2=vn(vec2(u.x*asp*7.-uT*.21,u.y*5.+uT*.2)+9.);c+=uC1*uWet*pow(1.-abs(k-k2),14.)*.16*(.3+u.y);}
  if(uDots>.01){float cs=max(4.,rh/230.);vec2 g=mat2(.866,.5,-.5,.866)*gl_FragCoord.xy/cs,f=fract(g)-.5;float l=dot(c,vec3(.35,.5,.25));float r=sqrt(smoothstep(.10,.85,l))*.78,a=smoothstep(r+.12,r-.12,length(f));vec3 h=c/max(l,.05)*(a*.80*step(.02,r)+.035);c=mix(c,mix(h,c,.10+.35*smoothstep(.4,.8,l)+red*.8),uDots);}
  if(uPaper>.01){float l=dot(c,vec3(.3,.45,.25)),s=smoothstep(.10,.80,l);vec3 pa=vec3(.93,.915,.875)*(1.-.06*vn(gl_FragCoord.xy*.35)-.05*fbm(u*vec2(asp,1.)*5.)),ink=mix(pa,vec3(.10,.12,.15),pow(s,.8));ink=mix(ink,vec3(.78,.07,.05),red);c=mix(c,ink,uPaper);}
  c+=uFlash*mix(uC2,vec3(1.),.5)*(uPaper>.5?-1.:1.)*.5;float vg=dot(v-.5,v-.5);c*=1.-vg*(1.1+uPan*.9)*(1.-uPaper*.6);c+=(h1(gl_FragCoord.xy+fract(uT)*61.)-.5)*.05;
  gl_FragColor=vec4(c*uFade,1.);}`,{t:{value:rs.texture},b:{value:up[0].texture},g:{value:up[1].texture},L:{value:new THREE.Vector2(.5,.5)},uT:U.uT,uI:U.uI,uBreak:{value:0},rh:{value:900},uC2:U.uC2,uFade:{value:1},uFp:{value:0},uCut:{value:0},uPan:{value:0},uPaper:{value:0},uDots:{value:0},uFlat:U.uFlat,uDark:{value:0},uFlash:{value:0},uWet:{value:0},asp:{value:1},uC1:U.uC1},{N:LOW?10:20});
const blit=(m,to)=>{fsq.material=m;ren.setRenderTarget(to);ren.render(fsS,fsC)};
let scale=TOUCH?.72:1,frac=TOUCH?.7:1,W=1,H=1;
function size(){
  const el=$('stage');W=el.clientWidth||2;H=el.clientHeight||2;const d=Math.min(devicePixelRatio||1,LOW?1.5:1.75);
  ren.setPixelRatio(d);ren.setSize(W,H,false);
  const w=Math.max(2,Math.round(W*d*scale)),h=Math.max(2,Math.round(H*d*scale));rs.setSize(w,h);
  for(let i=0;i<MIPS;i++){const a=Math.max(2,w>>i+1),b=Math.max(2,h>>i+1);dn[i].setSize(a,b);if(i<MIPS-1)up[i].setSize(a,b)}
  U.uPx.value=Math.max(1,d*scale*.9);cam.aspect=W/H;mC.uniforms.asp.value=W/H;mC.uniforms.rh.value=ren.domElement.height;
}
addEventListener('resize',size);size();
function draw(){
  U.uPS.value=rs.height*cam.projectionMatrix.elements[5]*.5;
  if(SG.on){mirrors();if(SU.uHv.value)heroShadow()}ren.setRenderTarget(rs);ren.clear();ren.render(scene,cam);
  let src=rs;for(let i=0;i<MIPS;i++){mD.uniforms.t.value=src.texture;mD.uniforms.px.value.set(.5/dn[i].width,.5/dn[i].height);mD.uniforms.first.value=i?0:1;blit(mD,dn[i]);src=dn[i]}
  for(let i=MIPS-2;i>=0;i--){mU.uniforms.t.value=src.texture;mU.uniforms.b.value=dn[i].texture;mU.uniforms.px.value.set(.5/src.width,.5/src.height);blit(mU,up[i]);src=up[i]}
  blit(L&&L.w?mW:SG.on?mF:mC,null);
}

