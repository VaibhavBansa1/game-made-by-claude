/* ---------- chapter one, greybox ----------
   Written by hand. No loops here: a line of rooms, with a checkpoint before each problem.
   A block room is a box with a gap across it. The door on the far side is in the middle
   of a blank wall, so the only way over is a block lying right beneath it, whatever
   "beneath" means just now. Blocks run in tracks: they slide sideways, never along. */
const CP=[],PZ=[],SCN={ph:0,t:0};let DY=[];
const slab=(x0,x1,y0,y1,z0,z1,o={})=>solid((x0+x1)/2,(y0+y1)/2,(z0+z1)/2,x1-x0,y1-y0,Math.abs(z1-z0),{root:0,...o});
// a wall across z with a hole in it
function hole(x0,x1,y0,y1,z,t,a0,a1,b0,b1){const Z=[z,z-t],g={g:1};if(a0>x0)slab(x0,a0,y0,y1,...Z,g);if(a1<x1)slab(a1,x1,y0,y1,...Z,g);if(b0>y0)slab(a0,a1,y0,b0,...Z,g);if(b1<y1)slab(a0,a1,b1,y1,...Z,g)}
// a ceiling with pieces missing. Light comes in, nobody gets out
function roof(x0,x1,y,z0,z1,H){const t=.8;x0-=t;x1+=t;solid((x0+x1)/2,y+t+.2,(z0+z1)/2,x1-x0,.4,z0-z1,{hid:1});for(const h of H)HOLES.push([...h,y]),solid((h[0]+h[1])/2,y+t/2,(h[2]+h[3])/2,h[1]-h[0],t,h[2]-h[3],{hid:1});
  let z=z0;for(const[a,b,c,d]of[...H].sort((p,q)=>q[2]-p[2])){if(z>c)slab(x0,x1,y,y+t,z,c);if(a>x0)slab(x0,a,y,y+t,c,d);if(b<x1)slab(b,x1,y,y+t,c,d);z=d}if(z>z1)slab(x0,x1,y,y+t,z,z1)}
// four sides of a box, open at both ends
function tube(x0,x1,y0,y1,z0,z1,skip=''){const t=.8;ROOMS.push([x0,x1,y0,y1,z1,z0]);if(!skip.includes('d'))slab(x0-t,x1+t,y0-2,y0,z0,z1);if(!skip.includes('u'))slab(x0-t,x1+t,y1,y1+t,z0,z1);if(!skip.includes('l'))slab(x0-t,x0,y0,y1,z0,z1);if(!skip.includes('r'))slab(x1,x1+t,y0,y1,z0,z1)}
// the worn white line: every edge you can climb has one, and nothing else does
const mark=(x,y,z,w,h,d,m)=>{ST.push([x,y,z,w,h,d,m,1,0]);if(!STONE)prism(0,x,y,z,w,h,d,[m,0,0,0])};
const edge=(x0,x1,y,z)=>mark((x0+x1)/2,y-.05,z+.01,x1-x0,.12,.10,3);
const glow=(x,y,z,w,h)=>{for(const s of[-1,1])mark(x+s*(w/2+.1),y+h/2,z,.2,h+.4,.3,4);mark(x,y+h+.1,z,w+.4,.2,.3,4);mark(x,y-.02,z,w,.06,.3,4)};
const cp=(x,y,z,name)=>{CP.push({p:V(x,y,z),name});put('lit',x-1.9,y,z-.6,{cp:CP.length-1})};
const GD=[[0,-1],[1,0],[0,1],[-1,0]],GI=u=>u.y>.5?0:u.x<-.5?1:u.y<-.5?2:u.x>.5?3:-1,CELL=3,NC=4;
const slideTo=(p,g,st)=>{let[x,y]=p;for(;;){const a=x+GD[g][0],b=y+GD[g][1];if(a<0||b<0||a>=NC||b>=NC||st.some(c=>c[0]===a&&c[1]===b))return[x,y];x=a;y=b}};
// everything that follows from a position, for the hint and for the tests
function answer(P){const good=(b,g)=>b.every(p=>p[0]-GD[g][0]===P.door[0]&&p[1]-GD[g][1]===P.door[1]),k=(b,g)=>g+'|'+b.join('|');const s={b:P.b.map(b=>b.at),g:P.g,w:[]},Q=[s],S=new Set([k(s.b,s.g)]);for(const q of Q){if(good(q.b,q.g))return q.w;for(let g=0;g<4;g++)if(g!==q.g){const b=q.b.map((p,i)=>slideTo(p,g,P.stops[i])),h=k(b,g);if(!S.has(h)){S.add(h);Q.push({b,g,w:[...q.w,g]})}}}return null}
function blockRoom(x,y,z,o){const S=CELL*NC,x0=x-S/2,x1=x+S/2,y1=y+S,near=11,len=o.half?[12,21]:[21],gap=len.reduce((a,b)=>a+b),zg=z-near,zf=zg-gap,cx=i=>x0+CELL*(i+.5),cy=j=>y+CELL*(j+.5);
  tube(x0,x1,y,y1,z,zg);ROOMS.push([x0,x1,y,y1,zf,zg]);const P={...o,z0:z,z1:zf,x0,x1,y,y1,cx,cy,zg,g:0,turns:0,b:[]};
  const dx=cx(o.door[0]),dy=y+CELL*o.door[1];
  hole(x0-6,x1+6,y-6,y1+6,zf,1,dx-1.5,dx+1.5,dy,dy+3);tube(dx-1.5,dx+1.5,dy,dy+3,zf-1,zf-6);glow(dx,dy,zf+.05,3,3);slab(dx-1.5,dx+1.5,dy,dy+3,zf-.2,zf-.7,{gate:o.id});
  let a=zg;len.forEach((l,i)=>{const b0=i?a:a+2.6,b1=a-l+(i===len.length-1?.02:.06);const at=slideTo(o.blocks[i],0,o.stops[i]);
    const s=solid(cx(at[0]),cy(at[1]),(b0+b1)/2,CELL-.06,CELL-.06,b0-b1,{hid:1,dyn:1});s.c=[...s.c];
    P.b.push({s,at,from:o.blocks[i],i,v:0,z:(b0+b1)/2,l:b0-b1});for(const c of o.stops[i])P.bars=[...(P.bars||[]),[cx(c[0]),cy(c[1]),(a-.5+a-l+.5)/2,l-1,i]];a-=l});
  PZ.push(P);return{x:dx,y:dy,z:zf-6}}
PLACES.c1={name:'Chapter one',grey:1,next:'end',fig:0,c1:[.20,.26,.32],c2:[.86,.92,.96],song:0,st:'box',start:[0,0,3.2],yaw:0,way:[],end:null,bend:0,
  build(){CP.length=PZ.length=0;
    // home
    CP.push({p:V(0,0,3.2),name:'Home'});tube(-6,6,0,4.6,6,-5,'u');roof(-6,6,4.6,6,-5,[[1.5,2.9,.2,-1.1],[-5.2,-3.2,-1.9,-3.4]]);slab(-6.8,6.8,-1,5.4,6.8,6);hole(-6,6,0,4.6,-5,.8,-1.3,1.3,0,3.2);slab(-1.3,1.3,0,3.2,-5.1,-5.7,{gate:'home'});glow(0,0,-4.95,2.6,3.2);
    slab(-4.4,-2.2,.85,1.0,-.8,-2.2,{m:6,one:1});for(const a of[-4.3,-2.3])for(const c of[-.95,-2.05])slab(a-.06,a+.06,0,.85,c+.06,c-.06,{m:6,one:1});  // the table
    slab(-3.45,-3.05,1.0,1.10,-1.3,-1.65,{m:2,one:1});                                                                                        // the phone
    slab(-2.6,-2.44,1.0,1.16,-1.0,-1.16,{m:7,one:1,hid:0});                                                                                         // a cold cup
    slab(-1.5,-.95,.42,.5,.2,-.35,{m:6,one:1});slab(-1.0,-.93,.5,1.1,.2,-.35,{m:6,one:1});for(const a of[-1.46,-1.0])for(const c of[.16,-.3])slab(a-.03,a+.03,0,.42,c+.03,c-.03,{m:6,one:1}); // a chair pulled out
    slab(2.7,3.7,0,.08,1.4,.2,{m:5,one:1});slab(3.5,4.3,0,.06,.9,.5,{m:5,one:1});                                                                         // a coat on the floor
    slab(4.2,5.8,0,.5,-1.2,-4.2,{m:7,one:1});slab(4.4,5.6,.5,.7,-3.4,-4,{m:7,one:1});                                                                     // one bed, two sides slept in
    // the first room: one move at a time, and nowhere to fall
    CP.push({p:V(0,0,-7.4),name:'The first room'});tube(-4,4,0,14,-5.8,-20,'du');roof(-4,4,14,-5.8,-20,[[-3.5,-1.4,-9,-11.6]]);slab(-4.8,4.8,-3,0,-5.8,-20);slab(-4,1.2,0,4.5,-9.6,-10.4);slab(-1.2,4,0,4.5,-14,-14.8);
    tube(-4,4,-1.2,14,-20,-24,'u');roof(-4,4,14,-20,-24,[[-3.3,-.8,-20,-23.4]]);edge(-4,4,0,-24);slab(-4.8,4.8,-3,0,-24,-32);tube(-4,4,0,14,-24,-32,'du');roof(-4,4,14,-24,-32,[]);
    slab(-4.8,4.8,-3,2.6,-32,-41);tube(-4,4,2.6,14,-32,-41,'du');roof(-4,4,14,-32,-41,[[-3.6,-1.3,-36,-40]]);edge(-4,4,2.6,-32);
    slab(-4.8,4.8,-3,7,-41,-66);tube(-4,4,7,14,-41,-66,'dur');slab(4,4.8,7,14,-41,-66,{m:1});roof(-4,4,14,-41,-66,[[-2.9,.2,-50,-54.4],[-2.3,-.7,-64.4,-66]]);edge(-4,4,7,-41);
    put('plate',0,7,-46,{key:'dash'});hole(-4,4,7,14,-59,.8,-1.6,1.6,7,10.4);slab(-1.6,1.6,7,10.4,-59.1,-59.7,{gate:'dash'});glow(0,7,-58.95,3.2,3.4);
    put('grav',0,7,-63.2);
    // up: the wall becomes the floor
    CP.push({p:V(0,7,-67.4),name:'The wall'});slab(-6.8,6.8,5,7,-66,-84);tube(-6,6,7,21,-66,-84,'du');roof(-6,6,21,-66,-84,[[-5.6,-2.8,-71.5,-75.5]]);hole(-6,6,7,21,-66+.8,.8,-1.7,1.7,7,10.6);slab(-6,6,7,15,-75,-84);edge(-6,6,15,-75);
    hole(-6,6,7,21,-84,.8,-1.5,1.5,15,18.4);glow(0,15,-83.95,3,3.4);
    // teach
    tube(-1.5,1.5,15,18.4,-84.8,-88);let q=[0,15,-88];
    const lead=(x,y,z)=>hole(x-6,x+6,y,y+12,z,.8,x-1.5,x+1.5,y,y+3.4);
    lead(...q);cp(q[0],y0(q),q[2]-2.6,'Turn');q=blockRoom(q[0],q[1],q[2]-.8,{id:'teach',door:[2,1],blocks:[[0,1]],stops:[[[0,0]]]});
    // a quiet place: nothing to solve
    q=quiet(q,1);
    lead(...q);cp(q[0],q[1],q[2]-2.6,'In order');q=blockRoom(q[0],q[1],q[2]-.8,{id:'test',door:[1,2],blocks:[[0,3]],stops:[[[3,3]]]});
    q=quiet(q,2);
    lead(...q);cp(q[0],q[1],q[2]-2.6,'Two halves');q=blockRoom(q[0],q[1],q[2]-.8,{id:'twist',half:1,door:[1,2],blocks:[[0,2],[2,3]],stops:[[[2,0]],[[0,0],[2,1]]]});
    // the way out
    const[x,y,z]=[q.x,q.y,q.z];CP.push({p:V(x,y,z-2),name:'The way out'});tube(x-6,x+6,y,y+9,z-.8,z-20,'u');roof(x-6,x+6,y+9,z-.8,z-20,[[x-4,x-1,z-10,z-14]]);hole(x-6,x+6,y,y+9,z,.8,x-1.5,x+1.5,y,y+3);slab(x-6,x+6,y,y+9,z-20,z-21);glow(x,y,z-19.8,3.4,4.4);put('exit',x,y,z-19);L.last=[x,y,z];
    // the tower: seen from everywhere, reached at the end of the game
    for(const[w,h,o]of[[12,82,0],[7,102,2],[22,30,-3]]){const X=74+o,Z=-318;slab(X-w/2,X+w/2,-60,h-40,Z+w/2,Z-w/2);for(const a of[-1,1])for(const b of[-1,1])prism(0,X+a*w/2,h/2-50,Z+b*w/2,.5,h+20,.5,[3,0,0,0]);for(const b of[-1,1]){prism(0,X,h-40,Z+b*w/2,w,.5,.5,[3,0,0,0]);prism(0,X+b*w/2,h-40,Z,.5,.5,w,[3,0,0,0])}}
  },tips:[]};
const y0=q=>q[1];
function quiet(p,n){const{x,y,z}=p;CP.push({p:V(x,y,z-2),name:'Quiet'});const w=5,h=6;hole(x-w,x+w,y,y+h,z,.8,x-1.5,x+1.5,y,y+3);tube(x-w,x+w,y,y+h,z-.8,z-20,'ru');roof(x-w,x+w,y+h,z-.8,z-20,[[x-3.6,x-1.2,z-6,z-9.5]]);slab(x+w,x+w+.8,y,y+1,z-.8,z-20);
  // someone out there, on a floor of their own
  slab(x+40,x+46,y-1.5,y-.5,z-18,z-26);put('far',x+43,y-.5,z-22,{n});
  if(n===2){ // off the path: a shelf under the ceiling, for anyone who turns the room over
    slab(x-w,x-w+2.6,y+3.7,y+4.0,z-12,z-17);put('keep',x-w+1.1,y+5.9,z-14.5)}
  return[x,y,z-20]}
/* ---------- running it ---------- */
const boxM=(k,gh)=>{const m=new THREE.Mesh(boxG,new THREE.ShaderMaterial({uniforms:{...U,uK:{value:V(...k)},uGh:{value:gh},uL:{value:V(1,1,1)},uLit:HL.on,uCt:SU.uCt,uSun:{value:0},uSL:SU.uSL,uAmb:{value:[...Array(6)].map(()=>V(.3,.33,.36))}},side:THREE.DoubleSide,vertexShader:UN+`uniform vec3 uL;varying vec3 n,p;void main(){n=normal;p=position*uL;gl_Position=projectionMatrix*viewMatrix*modelMatrix*vec4(position,1.);${FRONT}}`,
  fragmentShader:`uniform vec3 uK,uL,uSL,uAmb[6];uniform float uGh,uT,uLit,uSun;uniform sampler2D uCt;varying vec3 n,p;void main(){vec3 a=abs(n),h=uL*.5-abs(p);float e=a.x>.5?min(h.y,h.z):a.y>.5?min(h.x,h.z):min(h.x,h.y),w=fwidth(e)*1.5+.05,l=1.-smoothstep(w,w+.03,e);
   if(uGh>.5){float s=step(.80,fract((p.x+p.y+p.z)*.7));if(l<.5&&s<.5)discard;gl_FragColor=vec4(uK*(l>.5?1.:.55),1.);return;}
   if(uLit>.5){vec2 u=a.x>.5?p.zy:a.y>.5?p.xz:p.xy;vec4 t=texture2D(uCt,u*.42+.3),t2=texture2D(uCt,u*1.3);float k=1.-smoothstep(0.,.05,e),fr=1.-smoothstep(.20,.22,e);vec3 T=a.x>.5?vec3(0,0,1):vec3(1,0,0),B=a.y>.5?vec3(0,0,1):vec3(0,1,0),N=normalize(n-(T*(t.x+t2.x*.6-.8)+B*(t.y+t2.y*.6-.8))*(fr>.5?.5:2.));
    vec3 q=N*N,am=q.x*(N.x>0.?uAmb[1]:uAmb[0])+q.y*(N.y>0.?uAmb[3]:uAmb[2])+q.z*(N.z>0.?uAmb[5]:uAmb[4]);vec3 al=mix(vec3(.62,.64,.66)*(.4+1.2*t.z*.6+.48*t2.z),vec3(.15,.16,.19)*(.6+.8*t2.z),fr);
    float gv=smoothstep(.215,.225,e)*(1.-smoothstep(.245,.255,e));gl_FragColor=vec4(al*(am*1.75+vec3(3.9,3.62,3.2)*uSun*max(dot(N,uSL),0.)*.62)*(1.-.35*k)+k*am*.35+gv*uK*1.5,1.);return;}
   gl_FragColor=vec4(uK*(.30+.20*n.y+.10*n.x+.06*n.z)+l*vec3(.75),1.);}`}));m.frustumCulled=false;m.renderOrder=4;m.u=m.material.uniforms;scene.add(m);return m};
function dress(){stoneOn(!!L.grey);hX.visible=!L.grey;if(ECH)ECH.hero.visible=false;for(const m of DY){scene.remove(m);m.material.dispose()}DY=[];if(!L.grey)return;
  for(const P of PZ){for(const b of P.b){const m=b.m=boxM(b.i?[.55,.85,1.0]:[.35,.62,1.0],0),d=CELL-.06;m.scale.set(d,d,b.l);m.u.uL.value.set(d,d,b.l);DY.push(m);b.s.c=[P.cx(b.at[0]),P.cy(b.at[1]),b.z];m.position.set(...b.s.c)}
    for(const[x,y,z,l,i]of P.bars){const m=boxM(i?[.28,.62,.78]:[.18,.40,.85],1);m.scale.set(2.8,2.8,l);m.u.uL.value.set(2.8,2.8,l);m.position.set(x,y,z);DY.push(m)}}
  Object.assign(SCN,{ph:0,t:0,dash:0,tries:0});G.pz=null}
const pzAt=z=>PZ.find(P=>z<P.z0+.5&&z>P.z1);
function resetPz(P){P.g=0;const o=SOL.find(s=>s.gate===P.id);if(o&&P.done)shutGate(o);P.turns=0;P.done=0;for(const b of P.b){b.at=slideTo(b.from,0,P.stops[b.i]);b.v=0;b.s.c=[P.cx(b.at[0]),P.cy(b.at[1]),b.z]}}
const bridged=P=>P.b.every(b=>b.at[0]-GD[P.g][0]===P.door[0]&&b.at[1]-GD[P.g][1]===P.door[1]);
// in a block room gravity turns only across the tracks
function turnWay(f){const P=G.pz;if(L.grey&&!P){if(G.p.z<-66&&G.p.z>-84.6&&G.up.x&&(G.p.y>15.6))return V(0,-1,0);return null}if(!P)return null;const u=upA(G.up),a=u===0?1:0,c=ga(f,a);if(Math.abs(c)<.3)return'no';const v=V();sa(v,a,Math.sign(c));return v}
function backTo(i,quietly){const c=CP[i];SV.cp=i;save();if(i>0)SCN.ph=3;if(G.fold)foldOut();for(const P of PZ)if(P.z1<c.p.z)resetPz(P);place(c.p,V(0,1,0),0);G.pz=null;C.cd=2.5;G.fade=1;G.inv=0;hud();if(!quietly)say(c.name,1.8)}
let ringT=0;
function stepGrey(dt){
  // never stay stuck: held inside something for half a second, you are back at the checkpoint
  if(hitAny(G.p,[.12,.12,.12])){SCN.in=(SCN.in||0)+dt;if(SCN.in>.5){SCN.in=0;backTo(SV.cp||0);return}}else SCN.in=0;
  const z=G.p.z,P=pzAt(z);
  // checkpoints: just by walking past
  for(let i=CP.length-1;i>(SV.cp||0);i--)if(z<CP[i].p.z&&z>CP[i].p.z-9){SV.cp=i;save();FX.chord(.03,1);break}
  // blocks answer to the same gravity you do
  if(P!==G.pz){if(P&&!P.done&&GI(G.up)===0&&P.g!==0){}G.pz=P}
  if(P){const g=GI(G.up);if(g>=0&&g!==P.g){P.g=g;P.turns++;for(const b of P.b)b.at=slideTo(b.at,g,P.stops[b.i])}
    const o=SOL.find(s=>s.gate===P.id);if(!P.done&&bridged(P)&&P.b.every(b=>!b.v)){P.done=1;openGate(o);FX.open();FX.chord(.06,0);say('It holds. The door is open',1.8)}else if(P.done&&!bridged(P)&&z>P.z1){P.done=0;shutGate(o);FX.lock()}}
  for(const Q of PZ)for(const b of Q.b){const c=b.s.c,t=[Q.cx(b.at[0]),Q.cy(b.at[1])];let mv=false;for(const a of[0,1]){const d=t[a]-c[a];if(Math.abs(d)>.001){mv=true;b.v+=26*dt;const s=Math.min(Math.abs(d),b.v*dt);c[a]+=Math.sign(d)*s;if(Math.abs(t[a]-c[a])<.002){c[a]=t[a];if(b.v>3){FX.crash&&FX.land(1);G.shake=Math.max(G.shake,.35)}b.v=0}break}}if(!mv)b.v=0;b.m.position.set(c[0],c[1],b.z)}
  // past the door, gravity settles
  if(!P&&G.up.y<.9&&z<-88)if(PZ.some(Q=>z<Q.z1-1.6&&z>Q.z1-6.5)&&!G.gfall)turn(V(0,-1,0),true);
  // home: the reason
  SCN.t+=dt;if(SCN.ph<3){ringT-=dt;if(ringT<=0&&SCN.ph<2){ringT=3.6;FX.ring()}}
  if(SCN.ph===0&&(SV.cp||0)>0){SCN.ph=3}
  if(SCN.ph===0&&SCN.t>1.2){SCN.ph=1;say('Nobody is home.',2.6)}
  if(SCN.ph===1&&(G.p.distanceTo(t1.set(-3.2,.9,-1.5))<3.1||SCN.t>40)){SCN.ph=2;SCN.t=0;SCN.fig=1;FX.lock();G.shake=.5;say('Someone else picks it up.',2.2)}
  if(SCN.ph===2){if(SCN.t>2.6&&!SCN.a){SCN.a=1;say('“Hello?” It is your voice.',2.8)}if(SCN.t>5.4){SCN.ph=3;for(const s of SOL)if(s.gate==='home')openGate(s);FX.open();G.shake=.6;say('Run.',1.6)}}
  if(SCN.ph===3)for(const s of SOL)if(s.gate==='home'&&s.on)openGate(s);
  // the figure: at the phone, then far away, never near
  let F=null;if(SCN.fig&&z>-9)F=[-3.3,0,-2.75,0,1];else{const f=ENT.find(a=>a.t==='far'&&Math.abs(a.p.z-z)<26);if(f){F=[f.p.x,f.p.y,f.p.z,-1,0];if(z<f.p.z+14&&!SCN['n'+f.n]){SCN['n'+f.n]=1;say(f.n===1?'There is nobody out there.':'Still nobody.',2.4)}}}
  // two bodies never share one place
  if(F&&F[4]){t1.set(G.p.x-F[0],0,G.p.z-F[2]);const d=t1.length();if(d<1.15){if(d<.01)t1.set(0,0,-1);else t1.divideScalar(d);const x=G.p.x,y=G.p.z;G.p.x=F[0]+t1.x*1.15;G.p.z=F[2]+t1.z*1.15;if(hitAny(G.p,ext(G.up,G.w,G.h))){G.p.x=x;G.p.z=y;F=null}}}
  if(F){if(!ECH)ECH=makeRig(true);ECH.hero.visible=true;ECH.hero.position.set(F[0],F[1],F[2]);orient(ECH.hero,t2.set(F[3],0,F[4]),t4.set(0,1,0));ECH.u.uSt.value=0;ECH.u.uBreak.value=.05;ECH.u.uRun.value=0;pose(ECH,{ph:0,mv:0,air:0,atk:9,combo:0,land:0,free:0},dt)}else if(ECH)ECH.hero.visible=false;
  // the door that will not wait
  const D=ENT.find(a=>a.key==='dash');if(D&&z<-41&&z>-66){const on=G.p.distanceTo(t1.copy(D.p).addScaledVector(G.up,.9))<1.5;RM.held.dash=on?1:0;const o=SOL.find(s=>s.gate==='dash');
    if(z<-59.4)SCN.dash=99;if(on){if(!o.on===false){openGate(o);FX.open()}SCN.dash=Math.max(SCN.dash,(TOUCH?1.75:1.4)+SCN.tries*.15);SCN.dc=1}else if(SCN.dash>0&&SCN.dash<50){SCN.dash-=dt;if(SCN.dash<=0&&z>-58.2){shutGate(o);FX.lock();G.shake=.4;SCN.tries++}}}}
function stepGreyThing(a){
  if(a.t==='grav'){if(!SV.abil.grav&&(a.p.distanceTo(feet())<1.8||G.p.z<a.p.z-1)){SV.abil.grav=1;save();FX.find();FX.chord(.07,0);toast('You can turn gravity','Face a wall. It becomes the floor.');hud()}a.m.visible=!SV.abil.grav;return true}
  if(a.t==='keep'){if(!SV.kept&&a.p.distanceTo(G.p)<1.7){SV.kept=1;save();FX.find();toast('A photograph','Two people. One of them has your coat.')}a.m.visible=!SV.kept;return true}
  if(a.t==='exit'){if(!G.go&&a.p.distanceTo(feet())<2){G.go={to:'end',t:0};FX.chord(.07,0)}return true}
  return a.t==='far'}
// what to do, where, and which key does it: one thing at a time
const TEACH=[[-12,'WASD','Left thumb','Run','walk'],[-18,'Mouse drag','Right thumb','Look around. Find the way through','look'],[-24.6,'Space','Jump','Jump','jump'],[-32.4,'Space','Jump','Jump at the white edge. Your hands do the rest'],[-41.4,'Space, Space','Jump, jump','Jump again in the air to go higher'],[-59.8,'Shift','Dash','The plate opens the door for a moment. Dash'],[-64.4,'','','Take the light']];
function greyGoal(){const z=G.p.z,P=G.pz;
  if(SCN.ph<2)return{t:'The phone is ringing',p:V(-3.2,.9,-1)};if(SCN.ph===2)return{t:''};if(z>-5.6)return{t:'Run',p:V(0,0,-6)};
  if(z>-64.4||!SV.abil.grav)return{t:'Find the way through',p:V(0,z>-24?0:z>-32.2?2.6:z>-41.2?7:7,z>-10?-12:z>-14?-16:z>-20?-22:z>-24?-26:z>-32.2?-34:z>-41.2?-43:z>-58&&!SCN.dash?-46:z>-59.5?-61:-63.2)};
  if(z>-84.6){if(G.p.y<15.4&&G.up.y>.5)return{t:'Turn a side wall into the floor',p:V(6*Math.sign(G.face.x||1),9,-70)};if(G.up.y<.5)return G.p.y<16.4?{t:'Walk up the wall, past the edge',p:V(G.p.x,17.5,z>-75?-74:z)}:{t:z>-75.6?'Walk over the ledge':'Turn back down',p:V(G.p.x*.9,17.5,-79)};return{t:'Go through',p:V(0,15,-86)}}
  if(P){const dr=V(P.cx(P.door[0]),P.y+CELL*(P.door[1]+.5),P.z1);if(bridged(P))return{t:'The bridge holds. Cross it',p:dr};
    const n={teach:1,test:3,twist:4}[P.id],late=P.turns>=n*3+2;if(late){const w=answer(P)?.[0];if(w!=null){const g=GD[w];return{t:'Turn this wall into the floor',p:V((P.x0+P.x1)/2+g[0]*5.6,(P.y+P.y1)/2+g[1]*5.6,P.zg+4)}}}
    return{t:P.id==='teach'?'The door is too high. Turn gravity, and the block slides too':P.id==='test'?'Bring the block under the door. The bars stop it':'Now the bridge is in two halves. Bring both to the door',p:dr}}
  const nx=PZ.find(Q=>Q.z0<z);return nx?{t:'Go on',p:V((nx.x0+nx.x1)/2,nx.y,nx.z0-1)}:{t:'The way out',p:V(...L.last).add(t1.set(0,0,-19))}}
function greyTip(){if(G.p.z>-5.6)return SCN.ph<2&&!(SV.met.walk>1.2)?['walk','WASD','Left thumb','Run']:null;const z=G.p.z;if(z>-64.4&&!SV.abil.grav){for(const[q,k,b,t,id]of TEACH)if(z>q)return id==='walk'&&SV.met.walk>1.2?null:k?['g'+q,k,b,t]:null}
  if(SV.abil.grav&&z<-64&&z>-84.6)return['gg','Q','Gravity',G.up.y>.5&&G.p.y<15?'Face a side wall and turn':G.up.y<.5&&G.p.y>16.4&&z<-75.6?'Turn back down':'Walk on the wall'].slice(0,G.up.y<.5&&G.p.y<=16.4?0:4);
  const P=G.pz;if(P&&P.id==='teach'&&P.turns<1)return['g1','Q','Gravity','Face a side wall and turn'];if(P&&P.id==='test'&&!SV.tips.flip)return['g2','Space, then Q','Jump, then Gravity','In the air, the ceiling becomes the floor'];return null}
