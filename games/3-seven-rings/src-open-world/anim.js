/* ---------- how the figure moves ----------
   Feet are planted in the world and stay there until they lift. The hips hang between them, the legs are
   solved from hip to foot, and the coat is cloth pinned at the waist. Nothing here changes where you are:
   the body that collides is G, this only decides how it looks. */
const AN={cyc:0,sp:0,hy:0,hv:0,air:0,sm:0,lean:V(),pv:V(),pp:V(),pb:0,yaw:0,flip:0,pel:0,idle:0,wasG:true,vu:0,arm:[V(),V()],land:0,
  f:[0,1].map(i=>({i,s:i?1:-1,at:V(),from:V(),to:V(),st:true,t:1,lift:0,toe:0,out:V(),nx:0}))};
const aM=new THREE.Matrix4(),aI=new THREE.Matrix4(),aB=new THREE.Matrix4(),a1=V(),a2=V(),a3=V(),a4=V(),a5=V(),a6=V(),aF=V(),aR=V(),aQ=new THREE.Quaternion();
// two bones reaching for a point given in the parent's space. side 1 = knee (bends back), -1 = elbow
function reach(j,A,B,t,side){const v=a1.copy(t).sub(j.position),d=clamp(v.length(),.2,A+B-.004);v.normalize();
  const x=a2.set(1,0,0).addScaledVector(v,-v.x);if(x.lengthSq()<1e-3)x.set(0,0,-1).addScaledVector(v,v.z);x.normalize();
  const al=Math.acos(clamp((A*A+d*d-B*B)/(2*A*d),-1,1)),be=Math.PI-Math.acos(clamp((A*A+B*B-d*d)/(2*A*B),-1,1));
  v.applyAxisAngle(x,al*side);const y=a3.copy(v).negate(),z=a4.crossVectors(x,y);aB.makeBasis(x,y,z);j.quaternion.setFromRotationMatrix(aB);j.e.rotation.set(-be*side,0,0);j.pit=Math.atan2(-v.z,-v.y);j.be=be}
// the floor under a foot, if there is one within a step of where you stand
function under(p,base){const u=upA(G.up),su=ga(G.up,u);let b=null;for(const s of SOL){if(!live(s))continue;let ok=true;for(let i=0;i<3;i++)if(i!==u&&Math.abs(ga(p,i)-s.c[i])>s.h[i]+.03)ok=false;if(!ok)continue;const T=s.c[u]*su+s.h[u]-base;if(T<.5&&T>-.42&&(b===null||T>b))b=T}return b}
const spring=(o,k,x,to,w,z,dt)=>{o[k]+=(-(o[x]-to)*w*w-2*z*w*o[k])*dt;o[x]+=o[k]*dt};
function animate(dt){
  const r=HR,N=AN,u=upA(G.up),su=ga(G.up,u),vu=G.v.dot(G.up);if(dt<=0)return;
  // a moment without floor is still walking: only a jump or a real drop takes the feet away
  const g=!!G.ground||N.wasG&&G.jumps===0&&G.air<.11&&!G.free&&!G.gfall&&!G.mant&&vu<=.5;
  const vh=a5.copy(G.v).addScaledVector(G.up,-vu).clone(),h=vh.length();N.sp+=(h-N.sp)*Math.min(1,dt*12);const sp=N.sp,run=ss(2.2,6,sp),go=ss(.25,1.4,sp);
  aF.copy(G.face).addScaledVector(G.up,-G.face.dot(G.up)).normalize();aR.crossVectors(aF,G.up).normalize();
  // moved further than anyone can in a frame: start again from here
  const far=N.pp.distanceToSquared(G.p)>2.2;N.pp.copy(G.p);
  // stepping up or down a low edge is a step, not a jump cut
  const b=ga(G.p,u)*su-G.h;if(g&&N.wasG&&!far&&N.pu===u*su){const d=b-N.pb;if(Math.abs(d)>.035)N.sm-=d}N.pb=b;N.pu=u*su;N.sm=clamp(N.sm*Math.exp(-dt*13),-.5,.5);if(!g)N.sm*=Math.exp(-dt*20);
  // landing: the hips keep falling and the legs catch them
  if(g&&!N.wasG){const f=clamp(-N.vu/22);N.hv-=.3+f*5.4;N.land=Math.max(N.land,f*ss(.12,.5,f));N.cyc=0;for(const f of N.f)f.st=true,f.t=1,f.need=1}
  if(!g&&N.wasG&&vu>3){N.st=.16}N.st=Math.max(0,(N.st||0)-dt);
  if(G.jumps===2&&N.j2!==2){N.flip=.001}N.j2=G.jumps;if(N.flip){N.flip+=dt/.46;if(N.flip>=1||g)N.flip=0}
  N.wasG=g;N.vu=vu;N.land*=Math.exp(-dt*5);
  for(let i=0;i<2;i++)spring(N,'hv','hy',0,17,.62,dt/2);N.hy=clamp(N.hy,-.40,.07);
  // lean with the push: forward when speeding up, back when braking, into the turn
  a6.copy(vh).sub(N.pv).divideScalar(Math.max(dt,.004)).clampLength(0,40);N.pv.copy(vh);N.lean.lerp(a6,Math.min(1,dt*7));
  const lf=clamp(N.lean.dot(aF)*.011,-.32,.30),ls=clamp(N.lean.dot(aR)*.014,-.30,.30);
  const wi=wish(),ty=wi.lengthSq()>.04?clamp(Math.atan2(wi.dot(aR),wi.dot(aF)),-1,1):0;N.yaw+=(ty-N.yaw)*Math.min(1,dt*9);
  const fl=G.free||G.gfall?1:0;N.air+=((g?0:1)-N.air)*Math.min(1,dt*(g?26:15));N.fl=(N.fl||0)+(fl-(N.fl||0))*Math.min(1,dt*6);const air=N.air;
  // the root
  const M=G.mant,mk=M?M.k:0;const sy=(1-.10*N.land*Math.min(1,-N.hy*6))*(1+.07*ss(0,.16,N.st));hero.scale.set(1/Math.sqrt(sy),sy,1/Math.sqrt(sy));
  if(N.sm)hero.position.addScaledVector(G.up,N.sm);
  if(N.flip){const q=N.flip,e=q*q*(3-2*q);a1.set(0,.95,0).applyQuaternion(hero.quaternion);hero.position.add(a1);hero.rotateX(-e*Math.PI*2);a1.set(0,-.95,0).applyQuaternion(hero.quaternion);hero.position.add(a1)}
  const tuck=N.flip?Math.sin(N.flip*Math.PI):0;
  hero.updateMatrixWorld(true);aI.copy(hero.matrixWorld).invert();
  // strides
  const LEN=.75+.387*sp,rate=sp/LEN,duty=mix(.62,.25,ss(1.6,5.2,sp)),stT=duty/Math.max(rate,.2);
  if(g)N.cyc=(N.cyc+rate*dt*(sp>.25?1:0))%1;
  const c2=Math.cos(N.cyc*6.2832),s2=Math.sin(N.cyc*6.2832);let pel=0;
  const rest=(f,o)=>o.copy(G.p).addScaledVector(G.up,-G.h).addScaledVector(aR,f.s*(mix(.125,.105,run))).addScaledVector(aF,(f.i?-.05:.06)*(1-go));
  const drop=o=>{const y=under(o,b);sa(o,u,(b+(y===null?0:y))*su);return y};
  for(const f of N.f){const p=(N.cyc+f.i*.5)%1;
    if(far||f.need&&g){rest(f,f.at);if(sp>1)f.at.addScaledVector(aF,(f.i?-.12:.22));drop(f.at);f.from.copy(f.at);f.to.copy(f.at);f.st=true;f.t=1;f.need=0;if(far)f.out.set(f.s*.1,.05,0)}
    f.lift=0;f.toe=0;
    if(g){
      if(sp>.45){f.t=1;if(p<duty){const q=p/duty;if(!f.st){f.st=true;f.at.copy(f.to);drop(f.at);f.hit=1}f.cur=a6.copy(f.at);f.lift=ss(.42,1,q)*mix(.07,.15,run);f.toe=-ss(.42,1,q)*mix(.55,.95,run)+(1-ss(0,.22,q))*mix(.28,.06,run)}
        else{const q=(p-duty)/(1-duty);if(f.st){f.st=false;f.from.copy(f.at)}const tl=(1-p)/Math.max(rate,.2);
          rest(f,f.to).addScaledVector(vh,tl+stT*.40);drop(f.to);const e=q*q*(3-2*q);f.cur=a6.copy(f.from).lerp(f.to,e);
          f.lift=mix(.07,.15,run)*(1-ss(0,.35,q))+Math.sin(Math.PI*Math.pow(q,.78))*mix(.12,.52,run);f.toe=-mix(.5,1.1,run)*(1-ss(.1,.75,q))+ss(.7,1,q)*mix(.3,.08,run)}}
      else{ // standing: shuffle a foot only when it has been left behind
        const o=N.f[1-f.i];rest(f,a4);const y=drop(a4),d=a4.distanceTo(f.at);if(!f.st){f.st=true;f.at.copy(f.to);drop(f.at)}
        if(f.t>=1&&o.t>=1&&d>.16&&y!==null){f.t=0;f.from.copy(f.at)}if(f.t<1){f.t=Math.min(1,f.t+dt/.24);const e=f.t*f.t*(3-2*f.t);f.at.lerpVectors(f.from,a4,e);f.lift=Math.sin(Math.PI*f.t)*.09;f.toe=-Math.sin(Math.PI*f.t)*.3;if(f.t>=1)f.hit=.4}f.cur=a6.copy(f.at)}
      // left behind by a dash or a shove
      a1.copy(f.cur).sub(G.p);a1.addScaledVector(G.up,-a1.dot(G.up));const d=a1.length();if(d>.85&&f.st){f.need=1}
      a2.copy(f.cur).applyMatrix4(aI);pel=Math.min(pel,(a2.y-f.lift*.0)*(f.st?1:.5));a2.y+=.055+f.lift;f.g=f.g||V();f.g.copy(a2);
      if(f.hit){if(sp>.6||f.hit<1){FX.step();if(run>.4)sparks(f.at,LOW?2:4,1.1,CW,.35,.6);if(L.dark&&(G.stp=(G.stp||0)+1)%5===0)pulseAt(G.p)}f.hit=0}
    }
    // in the air: one knee leads on the way up, both feet look for the floor on the way down
    const up=ss(-2,5,vu)*(1-N.fl),dn=ss(1,-8,vu)*(1-N.fl),w=Math.sin(G.t*2.6+f.i*2.4)*.05,lead=f.i===(G.jumps===2?1:0)?1:0;
    a2.set(f.s*(.10+.10*N.fl),.20+up*(lead?.30:-.04)+dn*(lead?-.02:.08)+w*(.4+N.fl)+tuck*.34,(lead?-.30:.30)*up+(lead?-.20:.12)*dn+(lead?.20:.42)*N.fl+w-tuck*.12);
    if(M)a2.set(f.s*.10,mix(.18,.42,ss(.35,.75,mk))*(lead?1.25:.7),lead?mix(-.12,-.34,ss(.3,.7,mk)):.12);
    if(!g){f.toe=-.7*(1-dn*.7);f.g=f.g||V()}
    const wA=M?1:air;f.out.lerp(a1.copy(f.g).lerp(a2,wA),g&&!M&&air<.25?1:Math.min(1,dt*22));f.toe*=1}
  if(!g){N.f[0].need=N.f[1].need=1}
  N.pel+=((g?clamp(pel,-.34,0):0)-N.pel)*Math.min(1,dt*12);
  // hips, spine, head
  const idle=Math.sin(G.t*1.6),bob=g?(run*.030+.018*go*(1-run))*Math.cos(N.cyc*12.566+mix(3.6,2.2,run)):0,cr=N.land*.5;
  r.hips.position.set(g?-s2*.022*go*(1-run*.5):0,.915-.012*go+bob+N.hy+N.pel+idle*.004*(1-go)-tuck*.05,-.02*run);
  r.hips.rotation.set(-(.03*go+.12*run)-lf*.55-cr*.35-(G.dash>0?.35:0)+air*(vu>0?-.10:.08)*(1-N.fl)-(M?.25*Math.sin(mk*Math.PI):0),c2*.13*go*(g?1:0),-ls*.75+s2*.05*go*(1-run*.4),'YXZ');
  r.torso.rotation.set(-.02+idle*.012-.06*run-lf*.5+N.hy*1.1-cr*.6-tuck*.8,-c2*(.12+.16*run)*go*(g?1:0)-N.yaw*.12,-ls*.35-s2*.03*go);
  r.head.rotation.set(.05+.10*run+lf*.6+cr*.5+idle*.015+tuck*.3-(M?.4*(1-mk):0),c2*.05*go-N.yaw*.45+Math.sin(G.t*.43)*Math.sin(G.t*.27)*.22*(1-go),ls*.6);
  // arms
  const st=G.atkT<.42;for(const[j,s]of[[r.aL,-1],[r.aR,1]]){const q=s*c2,o=N.arm[s>0?1:0];
    let x=q*mix(.42,1.0,run)*go+.06,y=s*q*.16*run,z=s*(.13+.07*run+idle*.012),e=.24+go*.12+run*(1.08+q*.28);
    if(air>.02){const up=ss(-1,5,vu),f=mix(-.35+s*.1,.75,up),w=Math.sin(G.t*5+s)*.10;x=mix(x,mix(f,.35,N.fl),air);z=mix(z,s*(mix(1.05,.55,up)+N.fl*.45+w),air);e=mix(e,.55+.3*N.fl+tuck,air);x+=tuck*.9;z*=1-tuck*.6}
    if(N.land>.05){x+=N.land*.7;z+=s*N.land*.9;e+=N.land*.4}
    const k=1-Math.exp(-dt*(air>.5?13:20));o.x+=(x-o.x)*k;o.z+=(z-o.z)*k;o.y+=(e-o.y)*k;j.rotation.set(o.x,y,o.z);j.e.rotation.set(o.y,0,0)}
  if(st){const a=1-ss(.14,.42,G.atkT),sw=ss(0,.12,G.atkT),side=G.combo===1?-1:1,A=side>0?r.aR:r.aL;A.rotation.set(mix(1.5,1.35,sw),0,side*mix(1.5,-.75,sw)*a);A.e.rotation.x=.1;r.torso.rotation.y+=a*side*mix(-.8,.8,sw)}
  hero.updateMatrixWorld(true);
  // legs reach the feet
  aM.copy(r.hips.matrixWorld).invert().multiply(hero.matrixWorld);
  for(const f of N.f){const j=f.i?r.lR:r.lL;a5.copy(f.out).applyMatrix4(aM);reach(j,.42,.42,a5,1);j.f.rotation.x=1.40-j.pit+j.be-r.hips.rotation.x+f.toe}
  // hands on the ledge while you climb
  if(M){aM.copy(r.torso.matrixWorld).invert();const w=ss(0,.12,mk)*(1-ss(.80,1,mk));for(const[j,s]of[[r.aL,-1],[r.aR,1]]){a5.copy(M.e).addScaledVector(aR,s*.21).addScaledVector(G.up,.03).applyMatrix4(aM);aQ.copy(j.quaternion);const e0=j.e.rotation.x;reach(j,.29,.30,a5,-1);j.quaternion.slerp(aQ,1-w);j.e.rotation.x=mix(e0,j.e.rotation.x,w)}}
  hero.updateMatrixWorld(true);cloth(dt,far)}
/* ---------- the coat ---------- */
const CL=(()=>{const X=19,Y=7,n=X*Y,rest=[],p=new Float32Array(n*3),o=new Float32Array(n*3);for(let j=0;j<Y;j++)for(let i=0;i<X;i++){const v=j/(Y-1),a=-Math.PI/2+.38+(Math.PI*2-.76)*i/(X-1),q=mix(.158,.255,Math.pow(v,.85));rest.push(V(Math.cos(a)*q,-v*.62,Math.sin(a)*q*.8))}
  const con=[];const D=(a,b,k)=>con.push([a,b,rest[a].distanceTo(rest[b]),k]);for(let j=0;j<Y;j++)for(let i=0;i<X;i++){const k=j*X+i;if(j)D(k-X,k,1);const cut=j>1&&i===10,cu2=j>1&&(i===10||i===11);if(i&&j&&!cut)D(k-1,k,.75);if(i&&j&&!cut)D(k-X-1,k,.25),D(k-X,k-1,.25);if(j>1)D(k-2*X,k,.12);if(i>1&&j&&!cu2)D(k-2,k,.12)}
  return{X,Y,n,rest,p,o,con,acc:0,on:false}})();
function cloth(dt,far){const S=HR.skirt;if(!S)return;const m=S.matrixWorld,{X,Y,n,rest,p,o,con}=CL;
  if(far||!CL.on){for(let k=0;k<n;k++){a1.copy(rest[k]).applyMatrix4(m);p[k*3]=o[k*3]=a1.x;p[k*3+1]=o[k*3+1]=a1.y;p[k*3+2]=o[k*3+2]=a1.z}CL.on=true;CL.acc=0}
  // the legs push it: hip to knee, knee to ankle
  const cap=[];for(const j of[HR.lL,HR.lR]){a1.setFromMatrixPosition(j.matrixWorld);a2.setFromMatrixPosition(j.e.matrixWorld);a3.setFromMatrixPosition(j.f.matrixWorld);cap.push([a1.clone(),a2.clone(),.105],[a2.clone(),a3.clone(),.075])}
  CL.acc=Math.min(CL.acc+dt,.034);const H=1/60,gr=G.free?-.6:G.gfall?6:15,wind=[Math.sin(G.t*1.3)*.5,Math.sin(G.t*2.1)*.2,Math.cos(G.t*1.1)*.5],hc=a4.setFromMatrixPosition(HR.hips.matrixWorld).clone();
  while(CL.acc>=H*.98){CL.acc-=H;const kd=Math.exp(-H*(G.free?1.6:3.0));
    for(let k=X;k<n;k++){const q=k*3,f=Math.sin(G.t*7+k*1.7)*.9*Math.min(1,AN.sp/8);for(let a=0;a<3;a++){const v=(p[q+a]-o[q+a])*kd;o[q+a]=p[q+a];p[q+a]+=v+(-ga(G.up,a)*gr+wind[a]+ga(aR,a)*f*3)*H*H}}
    for(let i=0;i<X;i++){a1.copy(rest[i]).applyMatrix4(m);p[i*3]=a1.x;p[i*3+1]=a1.y;p[i*3+2]=a1.z}
    for(let it=0;it<(LOW?3:5);it++){for(const[a,b,l,k]of con){const A=a*3,B=b*3;let x=p[B]-p[A],y=p[B+1]-p[A+1],z=p[B+2]-p[A+2];const d=Math.sqrt(x*x+y*y+z*z)||1e-5,e=(d-l)/d*k,wa=a<X?0:.5,wb=b<X?0:a<X?1:.5;x*=e;y*=e;z*=e;p[A]+=x*wa;p[A+1]+=y*wa;p[A+2]+=z*wa;p[B]-=x*wb;p[B+1]-=y*wb;p[B+2]-=z*wb}
      for(let k=X;k<n;k++){const q=k*3;for(const[A,B,R0]of cap){const bx=B.x-A.x,by=B.y-A.y,bz=B.z-A.z,px=p[q]-A.x,py=p[q+1]-A.y,pz=p[q+2]-A.z,t=clamp((px*bx+py*by+pz*bz)/(bx*bx+by*by+bz*bz+1e-6)),x=px-bx*t,y=py-by*t,z=pz-bz*t,d=Math.sqrt(x*x+y*y+z*z);if(d<R0){// always out and away from the middle, never through
            let ox=p[q]-hc.x,oy=p[q+1]-hc.y,oz=p[q+2]-hc.z;const s=d>.02?1:0,l=d||1,w=(R0-d);if(s){p[q]+=x/l*w;p[q+1]+=y/l*w;p[q+2]+=z/l*w}else{const u=ox*G.up.x+oy*G.up.y+oz*G.up.z;ox-=u*G.up.x;oy-=u*G.up.y;oz-=u*G.up.z;const m=Math.hypot(ox,oy,oz)||1;p[q]+=ox/m*w;p[q+1]+=oy/m*w;p[q+2]+=oz/m*w}}}
        // no higher than the shoulders, no lower than the floor
        if(G.ground){const u=upA(G.up),su=ga(G.up,u),y=p[q+u]*su-AN.pb;if(y<.04)p[q+u]=(AN.pb+.04)*su}}}}
  // onto the finer mesh
  aI.copy(m).invert();const e=aI.elements,g=S.m.geometry,P=g.attributes.position.array,U2=g.attributes.uv.array,loc=CL.loc||=new Float32Array(n*3);for(let k=0;k<n;k++){const x=p[k*3],y=p[k*3+1],z=p[k*3+2];loc[k*3]=e[0]*x+e[4]*y+e[8]*z+e[12];loc[k*3+1]=e[1]*x+e[5]*y+e[9]*z+e[13];loc[k*3+2]=e[2]*x+e[6]*y+e[10]*z+e[14]}
  const cr=(a,b,c,d,t)=>b+.5*t*(c-a+t*(2*a-5*b+4*c-d+t*(3*(b-c)+d-a)));
  for(let v=0,c=P.length/3;v<c;v++){const x=U2[v*2]*(X-1),y=U2[v*2+1]*(Y-1),i=Math.min(X-2,x|0),j=Math.min(Y-2,y|0),tx=x-i,ty=y-j,i0=Math.max(0,i-1),i3=Math.min(X-1,i+2),j0=Math.max(0,j-1),j3=Math.min(Y-1,j+2);
    for(let a=0;a<3;a++){const R=J=>cr(loc[(J*X+i0)*3+a],loc[(J*X+i)*3+a],loc[(J*X+i+1)*3+a],loc[(J*X+i3)*3+a],tx);P[v*3+a]=cr(R(j0),R(j),R(j+1),R(j3),ty)}}
  g.attributes.position.needsUpdate=true;g.computeVertexNormals()}
