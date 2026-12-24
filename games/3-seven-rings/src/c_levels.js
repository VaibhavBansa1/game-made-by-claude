/* ---------- the rooms ----------
   One room is one ring of the phone. A room is a corridor along -z whose end is
   its own beginning: the same stretch is built three times and the hero is kept
   in the middle one, so the seam can never be seen.
   seg(z) writes one stretch. Things that share a key are one thing in every copy. */
let ACT=[];
const put=(t,x,y,z,o={})=>{const a={t,p:V(x,y,z),up:o.up?V(...o.up):V(0,1,0),...o};a.up=o.up?V(...o.up):V(0,1,0);ACT.push(a);return a};
const WAVES={},RELIC={};
const lit=(k,x,y,z,o)=>put('lit',x,y,z,{key:k,...o}),old=(x,y,z)=>put('lit',x,y,z,{on:1}),plate=(k,x,y,z)=>put('plate',x,y,z,{key:k});
function rows(f){const s=seed;for(const k of[0,-1,1]){seed=s;L.mid=k===0;f(k*L.len)}}
// far things keep pace with you, or the seam would show
function faraway(r,n,tall){const m=[1,0,0,0];for(let i=0;i<n;i++){const sd=R()<.5?-1:1,x=sd*(r+R()*R()*r*1.2),z=RR(-130,130),y=RR(-34,34),w=RR(5,14),hx=R()<.4;
    for(let j=0;j<(LOW?3:6);j++){const k=RR(.35,1),W=w*k;prism(hx?1:0,x+RR(-w,w)*.6,y+RR(-w,w)*.8,z+RR(-w,w)*.6,hx?W*.6:W,RR(6,tall)*k,hx?W*.6:W*RR(.7,1.3),m,hx?0:R()<.8?0:RR(-.5,.5))}
    for(let j=0;j<90*DENS;j++)PT(x+RR(-w,w),y+RR(-tall,tall)*.6,z+RR(-w,w),m,R()*.9)}}
const frameAt=(z,w,h=5.4)=>{for(const s of[-1,1])Wl(s*(w/2+.3),z,.7,1.1,-.6,h,{min:.8});solid(0,h+.35,z,w+1.6,.7,1.1,{root:0,min:.8})};
const PLACES={
r1:{name:'First ring',next:'r2',fig:0,len:64,c1:[.13,.40,.62],c2:[.72,.92,1],song:0,st:'box',root:1,start:[0,0,-3],yaw:0,need:['a','b','c'],bend:1,
  laps:['You have been here before.','Running does not get you out.','Something here has gone out.','It is all still the same.'],
  todo(n){return RM.lap<1&&!n?'Run down the hallway':n===2&&!RM.lit.c?'One lamp is still out. You ran past it':`Light the lamps that are out, ${n} of 3`},
  build(){rows(z=>{F(0,z-10,9,20);F(0,z-32,9,18);F(0,z-54.25,9,19.5);
      Wl(-4.9,z-7,.8,12,-1,4.6,{min:.9});Wl(4.9,z-25.5,.8,5,-1,3.4,{min:.9});Wl(-4.9,z-37,.8,7,-1,4.6,{min:.9});Wl(4.9,z-55,.8,14,-1,4.8,{min:.9});
      frameAt(z-20,9);frameAt(z-41.2,9);
      old(3.6,0,z-4);old(-3.7,0,z-25);old(3.7,0,z-38);old(-3.7,0,z-47);old(-3.7,0,z-58);
      lit('a',3.5,0,z-16);Wl(-2.7,z-33,3.2,3.2,0,3.0,{min:.8});lit('b',-2.7,3.0,z-33);
      Wl(2.6,z-50.4,3.8,.9,0,4.2,{min:.8});lit('c',2.6,0,z-51.9);
      put('arch',0,0,z-61)});faraway(34,LOW?20:36,34)},
  tips:[['jump',[0,0,-15],7,'Space','Jump','Jump the gap'],['jump2',[-2,0,-28],6,'Space','Jump','Jump onto the block. Press again in the air to go higher']]},
r2:{name:'Second ring',next:'r3',fig:1,len:72,c1:[.17,.185,.21],c2:[.90,.95,1],song:4,st:'box',root:1,dark:1,start:[0,0,-3],yaw:0,need:['a','b','pic'],bend:.8,gives:'fold',
  laps:['The same dark again.','Far away is only far away from here.','Look at it from the side.','Everything lines up from somewhere.'],
  todo(n){return n===0&&!SV.tips.fold?'Fold the world flat':`Bring back what is lost, ${n} of 3`},
  hint(){if(!RM.lit.a)return'Fold facing down the corridor. The floors on the right touch';if(!RM.lit.pic)return'Lines hang in the air. Fold, and stand where they become a thing';if(!RM.lit.b)return'Fold facing sideways. The steps on the left touch'},
  build(){rows(z=>{F(0,z-15,8,30);F(0,z-52.5,8,39);frameAt(z-31.6,8);
      old(-3.3,0,z-5);old(3.3,0,z-28);old(-3.3,0,z-45);
      F(7.4,z-50,5,5,1.3);F(13.2,z-14,5,5,2.6);F(19.6,z-38,6.6,6,3.9);lit('a',20.4,3.9,z-38);
      F(-13,z-55,6,7,1.4);F(-23,z-62,6,6,2.9);F(-34,z-69,7,7,4.4);lit('b',-34,4.4,z-69.6);
      if(L.mid&&!RM.lit.pic)put('pic',-1.6,0,z-22,{i:9,ax:[0,0,1]});
      put('arch',0,0,z-68)});faraway(48,LOW?16:28,40)},
  tips:[['fold1',[0,0,-8],12,'E','Fold','Fold the world. What lines up, touches','fold']]},
r3:{name:'Third ring',next:'end',fig:2,len:64,c1:[.05,.46,.26],c2:[.66,1,.78],song:2,st:'mix',root:1,grow:1,start:[0,0,-3],yaw:0,need:['a','b','c'],bend:.9,echo:1,
  laps:['Someone is here. They do what you did.','They only ever do what you did.','Leave them something useful to do.','They will wait where you waited.'],
  todo(n){if(!RM.lap)return'Run down the hallway';if(!RM.lit.a)return'Someone has to stand on the plate. Get behind that door';if(!RM.lit.b)return'Two plates open the left door. Hold both at once';if(!RM.lit.c)return'The high lamp needs both of you';return''},
  hint(){if(!RM.lit.a)return'Wait on the first plate, finish the lap, then go to the door';if(!RM.lit.b)return'Wait on the far left plate for a lap, then stand on the right one';if(!RM.lit.c)return'Climb to the lamp and wait. Next lap, climb up to yourself'},
  build(){rows(z=>{F(0,z-14,10,28);F(0,z-47.5,10,33);
      old(-4.2,0,z-5);old(4.2,0,z-26);old(4.2,0,z-60);frameAt(z-29.6,10);
      plate('p1',-3.2,0,z-12);plate('p2',3.2,0,z-22);plate('p3',-3.2,0,z-54);
      F(9,z-45,8,8,0);Wl(9,z-49.2,8.4,.7,0,4.4);Wl(9,z-40.8,8.4,.7,0,4.4);Wl(13.2,z-45,.7,9,0,4.4);solid(9,4.8,z-45,9.4,.8,9.4,{root:0});
      solid(5.2,2.2,z-45,.5,4.4,7.6,{gate:'v1'});lit('a',10.5,0,z-45);
      F(-9,z-38,8,8,0);Wl(-9,z-42.2,8.4,.7,0,4.4);Wl(-9,z-33.8,8.4,.7,0,4.4);Wl(-13.2,z-38,.7,9,0,4.4);solid(-9,4.8,z-38,9.4,.8,9.4,{root:0});
      solid(-5.2,2.2,z-38,.5,4.4,7.6,{gate:'v2'});lit('b',-10.5,0,z-38);
      Wl(2.6,z-34.5,3.6,3.6,0,3.0,{min:.8});lit('c',2.6,3.0,z-34.5,{both:1});
      put('arch',0,0,z-61)});faraway(36,LOW?18:34,34)},
  tips:[]}};
for(const k in PLACES)Object.assign(PLACES[k],{way:[],end:null});
