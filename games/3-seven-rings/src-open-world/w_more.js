/* ---------- the smaller things that make a place ----------
   A first look at every land, a sky that falls, words that lie, someone standing far away, light coming down. */
// the first time he arrives, the place shows itself. He can keep walking
const SHOW=[null,[0,40,-46],[4,22,0],[0,6,0],[0,14,0],[0,46,0]];
function firstLook(i){if($('calm').checked)return;WS.sho={i,t:0};G.inv=Math.max(G.inv,4.4)}
function showView(dt,fl){const s=WS.sho;if(!s||!G.on)return;s.t+=dt;const D=4.2;if(s.t>D||fl>.2||G.free||G.dead||G.boss||WS.look>0||G.up.y<.9){WS.sho=null;return}
  const k=ss(0,1.0,s.t)*ss(0,1.3,D-s.t),o=SHOW[s.i],T=i5T.set(RC[s.i].x+o[0],RH[s.i]+o[1],RC[s.i].z+o[2]).lerp(G.p,W/H<1?.34:.12),b=i5B.copy(G.p).sub(T).setY(0).normalize();
  i5E.copy(G.p).addScaledVector(b,9-s.t*1.6);i5E.y+=7+s.t*2.2;i5E.x+=b.z*(s.t-2)*2.6;i5E.z-=b.x*(s.t-2)*2.6;
  const q=cam.quaternion.clone();cam.position.lerp(i5E,k);cam.up.set(0,1,0);cam.lookAt(T);const q2=cam.quaternion.clone();cam.quaternion.copy(q).slerp(q2,k);cam.fov=mix(cam.fov,W/H<1?78:62,k);cam.near=.2;cam.updateProjectionMatrix();cam.updateMatrixWorld()}
const i5T=V(),i5B=V(),i5E=V();
// pieces of the sky come down around him. A ring shows where, a step aside is enough
SH.shard=()=>{const L=[[0,0,0,1.1,2.4,1.1]];for(let i=0;i<18;i++)L.push([(R0(i)-.5)*1.7,(R0(i+20)-.5)*3.4,(R0(i+40)-.5)*1.7,.4+R0(i+5)*.8,.5+R0(i+6)*1.1,.4+R0(i+7)*.8,3]);return L};
const SKY={n:0,t:0,live:[],cd:24};
function skyFall(n=6){SKY.n=n;SKY.t=.6;FX.boss();if(!SV.met.sky){SV.met.sky=1;WS.q=[];say('The sky is coming loose. Watch the rings.',2.6)}}
function stepSky(dt){const p=G.p,s=SW();
  if(WS.reg===5&&s.st===1&&G.on&&!G.boss&&WS.fall!==1&&!WS.sho&&!SKY.n&&!SKY.live.length&&(SKY.cd-=dt)<0){SKY.cd=26+Math.random()*16;if(G.ground)skyFall(5)}
  if(SKY.n&&(SKY.t-=dt)<0){SKY.t=.55+Math.random()*.5;SKY.n--;const a=Math.random()*6.283,r=SKY.n%2?1.5+Math.random()*2:4+Math.random()*6,q=V(p.x+G.v.x*1.0+Math.cos(a)*r,0,p.z+G.v.z*1.0+Math.sin(a)*r),h=topAt(q.x,q.z,p.y+3);if(h!==null&&G.up.y>.9&&!G.fold){q.y=h;const m=creature(shape('shard',SH.shard));m.u.uShow.value=1;scene.add(m);m.visible=false;SKY.live.push({m,q,t:0,s:.7+Math.random()*.8,r:Math.random()*6});ring(q,V(0,1,0),2.7,1.35,[1.1,.6,.14],{tele:1})}}
  for(const o of SKY.live){o.t+=dt;const k=(o.t-.85)/.5;if(k>0&&k<1){o.m.visible=true;o.m.scale.setScalar(o.s);o.m.position.copy(o.q);o.m.position.y+=1.2+46*(1-k*k);o.m.rotation.set(k*2+o.r,o.r,k)}
    else if(k>=1&&!o.hit){o.hit=1;from3(o.q,()=>FX.crash());crackAt(o.q.x,o.q.y,o.q.z,0);sparks(o.q,40,9,CW,1,1);ring(o.q,V(0,1,0),4,.4,CW);if(Math.hypot(p.x-o.q.x,p.z-o.q.z)<2.3&&Math.abs(p.y-G.h-o.q.y)<2)hurt(1,o.q);for(const e of ENT)if(e.t==='foe'&&!e.dead&&!e.boss&&e.p.distanceTo(o.q)<2.8)hitFoe(e,3,flatV(e.p,o.q).normalize(),true)}
    else if(o.hit){o.m.position.y=o.q.y+.9;o.m.u.uDie.value=clamp((o.t-2)/1.2)}}
  SKY.live=SKY.live.filter(o=>{if(o.t<3.4)return true;scene.remove(o.m);o.m.traverse(m=>m.material?.dispose?.());return false})}
// some of the words on the screen are his excuses. They do not hold for long
const LIES=[[1,'There is nobody behind the wall.','There was always somebody behind the wall.'],[2,'It was always this overgrown.','You stopped looking after it.'],[3,'Nobody is calling.','You can hear it from here.'],[4,'Nothing happened here.','It happened here.'],[5,'It was already broken.','You broke it.'],[0,'You can go whenever you like.','You have not left since.']];
function lies(dt){const s=SW();if(s.st!==1||G.boss||WS.sho||!G.on)return;const L0=LIES.find(l=>l[0]===WS.reg);if(!L0||(s.li||=[]).includes(WS.reg)||WS.reg===0&&s.got.length<2)return;WS.lt=(WS.lr===WS.reg?WS.lt||0:0)+dt;WS.lr=WS.reg;if(WS.lt>18&&lineT<=0&&toastT<=0&&!WS.q.length&&G.panic<.4){s.li.push(WS.reg);WS.lt=0;WS.lie=2.6;talk([L0[1],2.6],[L0[2],3])}}
function lieLook(dt){const l=$('line');if(WS.lie>0){WS.lie-=dt;l.classList.toggle('lie',WS.lie<1.1);if(WS.lie<=0){l.classList.remove('lie');FX.lock();WS.gl=Math.max(WS.gl,.5)}}}
// now and then he sees himself, a long way off, looking back
const FAR={cd:26,t:0,p:V()};
function farOne(dt){if(!ECH||BO&&BO.k==='you'||WS.fin||SW().st<1)return;if(FAR.t>0){FAR.t-=dt;const d=Math.hypot(FAR.p.x-G.p.x,FAR.p.z-G.p.z);if(G.fold||FAR.t<=0||d<17||G.up.y<.9){sparks(t4.copy(FAR.p).setY(FAR.p.y+1).clone(),40,5,CW,1,-.3);FAR.t=0;ECH.hero.visible=false;return}
    ECH.hero.visible=true;ECH.hero.position.copy(FAR.p);orient(ECH.hero,t2.set(G.p.x-FAR.p.x,0,G.p.z-FAR.p.z).normalize().clone(),t4.set(0,1,0));ECH.u.uSt.value=L.fig;ECH.u.uBreak.value=.05;ECH.u.uRun.value=0;pose(ECH,{ph:0,mv:0,air:0,atk:9,combo:0,land:0,free:0},dt);return}
  if((FAR.cd-=dt)<0&&!G.fold&&G.up.y>.9&&!G.boss&&(!ECH.hero.visible||WS.dp.distanceTo(G.p)>8)){FAR.cd=6;const f=fwd(),a=(Math.random()-.5)*.7,c=Math.cos(a),n=Math.sin(a),r=27+Math.random()*4,x=G.p.x+(f.x*c-f.z*n)*r,z=G.p.z+(f.z*c+f.x*n)*r,q=spot(V(x,0,z),.6);if(q&&q.y>G.p.y-3){WS.dsh=17;WS.path.length=0;WS.oi=null;ECH.hero.visible=false;FAR.p.copy(q);FAR.t=16;FAR.cd=48+Math.random()*30}}}
// light that comes down through the pieces
const SHAFT=[];{const g=new THREE.CylinderGeometry(.55,1,1,20,1,true);g.translate(0,.5,0);const mk=(x,y,z,r,h,k,a)=>{const m=new THREE.Mesh(g,new THREE.ShaderMaterial({uniforms:{...WU,uK:{value:V(...k)},uAm:{value:a}},...ADD,side:THREE.DoubleSide,vertexShader:`varying vec2 v;varying vec3 n,e;void main(){v=uv;vec4 p=modelViewMatrix*vec4(position,1.);n=normalize(normalMatrix*normal);e=normalize(-p.xyz);gl_Position=projectionMatrix*p;}`,fragmentShader:NOISE+`uniform float uT,uFlat,uAm;uniform vec3 uK;varying vec2 v;varying vec3 n,e;void main(){float f=pow(abs(dot(normalize(n),normalize(e))),2.2),s=.55+.45*vn(vec2(v.x*26.,uT*.12+v.y*1.5));gl_FragColor=vec4(uK*f*s*smoothstep(0.,.14,v.y)*pow(1.-v.y,.55)*uAm*(1.-uFlat),1.);}`}));m.position.set(x,y,z);m.scale.set(r,h,r);m.rotation.set(RR(-.12,.12),0,RR(-.12,.12));m.renderOrder=5;m.visible=false;scene.add(m);SHAFT.push(m)};
  mk(0,-1,0,15,52,[.55,.62,.72],.20);const C=[null,[.45,.80,1],[.40,.95,.62],[.75,.88,1],null,[.72,.60,1.1]];for(const i of[1,2,3,5])for(const[x,z,r,h]of i===3?[[0,0,4,60]]:[[-15,14,7,64],[24,-12,9,72],[-30,-24,6,60]])mk(RC[i].x+x,RH[i]-2,RC[i].z+z,r,h,C[i],i===3?.10:.20)}
function stepMore(dt){stepTell(dt);stepBridge(dt);stepSky(dt);lies(dt);lieLook(dt);farOne(dt);for(const m of SHAFT)m.visible=G.fpv<1&&Math.hypot(m.position.x-G.p.x,m.position.z-G.p.z)<150;WU.uPull.value+=((G.chg>.24&&!G.free?clamp((G.chg-.24)/.4):0)-WU.uPull.value)*Math.min(1,dt*9)}
