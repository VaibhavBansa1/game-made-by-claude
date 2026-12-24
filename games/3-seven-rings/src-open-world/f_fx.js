const MUS=()=>L?L.song:0;
SONG.push();
let busy=0;
function music(){
  if(!AC||AC.state!=='running'||muted||!L)return;const now=AC.currentTime;if(A.next<now-.5)A.next=now+.05;
  while(A.next<now+.28){const S=SONG[G.boss?6:MUS()],t=A.next,i=A.step++,q=i%16,ch=S.ch[Math.floor(i/16)%4],fl=!!G.fold,fr=G.free>0;
    if(q===0){const LN=S.b*8;for(const[j,d]of ch.entries())for(const e of[-7,7])voice(fl?'square':S.w,hz(deg(S,d,j===0?0:1)),t,LN*.35,LN*.95,fl?.016:{sine:.10,triangle:.075,sawtooth:.028,square:.018}[S.w],A.mus,{det:e+(Math.random()-.5)*10,wet:.5});
      voice('sine',hz(deg(S,ch[0],-1)),t,.3,LN*.9,.20,A.mus,{wet:.1})}
    if(!fr&&Math.random()<[.75,.12,.4,.22,.55,.15,.42,.25][i%8]*(.25+busy*.8)*(L.w?.35+.13*(SV.w?.got?.length||0)+(SV.w?.st>1?.2:0):1))PLUCK[fl?'bit':S.pl](hz(deg(S,ch[[0,1,2,1][i%4]]+(Math.random()<.3?S.sc.length:0),1)),t,.09+.08*busy);
    const e=i%8;if(!fr&&L.w&&!(busy>.35||G.boss)&&(SV.w?.got?.length||0)>=3&&e===0)hit('kick',t,.28);if(!fr&&L.w&&(G.panic||0)>.5&&e%2)hit('tick',t,.5*G.panic);if(!fr&&(busy>.35||G.boss)){if(e===0||e===3&&busy>.6||e===6)hit('kick',t,.55+busy*.4);if(e===4)hit(L.dark?'clank':'snare',t,.6);if(e%2)hit(L.paper?'tick':'hat',t,.35+busy*.3)}
    A.next+=S.b/2*(fr?1.8:L.w?1-.16*(G.panic||0):1)}
}
const now=()=>AC?AC.currentTime:0,vo=(...a)=>{if(AC)voice(...a)};
let noteI=0,noteT=0;
const FX={
  beat(v){vo('sine',58,now(),.004,.16,.5*v+.1,A.out,{to:38});vo('sine',50,now()+.17,.004,.2,.35*v+.07,A.out,{to:34})},gasp(){burst(500,.7,.3,2400,0,1);burst(180,.5,.4,60)},grind(){burst(220,.7,.4,120,0,1);burst(900,.6,.10,400)},
  // an old telephone, two rooms away
  ring(){if(!AC)return;for(let r=0;r<2;r++)for(let i=0;i<14;i++){const t=now()+r*.62+i*.032;voice('sine',i%2?1245:1480,t,.002,.10,.045,A.out,{wet:.8,fm:2.76,fa:.5,fd:.05})}},
  step(){if(stepSound(clamp(G.v.length()/8)))return;if(L.paper)burst(2600,.05,.07,1500,0,2);else if(L.grow)burst(500+Math.random()*200,.09,.10,260);else burst(1500+Math.random()*700,.05,.10,0,0,6,.4)},
  jump(){noise(500,.2,.09,1900)},land(f){burst(170,.22,.45*f,70);vo('sine',95,now(),.002,.18,.35*f,A.out,{to:45,wet:.2})},
  swing(c){burst([1500,1900,900][c]||1500,.16,.26,[5200,6200,3800][c]||5000,0,1.4,.2)},
  hit(){burst(2300,.09,.5,500,0,1.5);vo('square',170,now(),.001,.10,.16,A.out,{to:60,wet:.25});vo('sine',90,now(),.001,.16,.5,A.out,{to:40})},
  clink(){for(const f of[1830,2790,4100])vo('sine',f,now(),.001,.35,.07,A.out,{wet:.6});burst(5000,.05,.2)},
  kill(){burst(700,.5,.4,90);for(let i=0;i<9;i++)burst(1500+Math.random()*4000,.12,.10,0,now()+Math.random()*.4,12,.7)},
  hurt(){burst(260,.35,.7,70);vo('sawtooth',220,now(),.002,.35,.22,A.out,{to:55,wet:.4})},
  die(){vo('sawtooth',160,now(),.01,1.8,.2,A.out,{to:28,wet:.8});burst(400,1.6,.4,60)},
  dash(){burst(900,.22,.26,3600,0,.8,.3)},no(){vo('square',130,now(),.002,.09,.08,A.out,{});vo('square',98,now()+.09,.002,.12,.08,A.out,{})},
  fold(){for(let i=0;i<7;i++)vo('triangle',220*Math.pow(1.19,i),now()+i*.018,.002,.22,.10,A.out,{wet:.5});burst(6000,.28,.22,700,0,2)},
  unfold(){for(let i=0;i<7;i++)vo('triangle',220*Math.pow(1.19,6-i),now()+i*.022,.002,.3,.09,A.out,{wet:.6});burst(600,.4,.22,5000,0,1)},
  grav(){vo('sine',150,now(),.01,.7,.55,A.out,{to:36,tt:.5,wet:.5});burst(200,.7,.35,1800,0,.6,.5)},
  free(){for(const f of[1,1.5,2.01,3])vo('sine',90*f,now(),.25,2.8,.10,A.out,{to:200*f,tt:2.6,wet:.9});burst(220,1.5,.3,3000)},
  regain(){vo('sine',260,now(),.004,.45,.4,A.out,{to:34,tt:.35,wet:.4});burst(3000,.3,.3,120)},
  slow(){vo('sine',900,now(),.01,1.0,.12,A.out,{to:200,wet:1})},
  shoot(){vo('triangle',700,now(),.002,.22,.10,A.out,{to:260,wet:.5})},jar(){for(let i=0;i<7;i++)burst(2500+Math.random()*4500,.10,.16,0,now()+Math.random()*.1,9,.5)},
  crash(){burst(120,.9,.8,45);burst(900,.35,.3,200);vo('sine',70,now(),.003,.8,.8,A.out,{to:28,wet:.5})},burst(){FX.crash()},
  open(){for(const[i,d]of[0,2,4,7].entries())PLUCK.bell&&AC&&PLUCK.bell(hz(deg(SONG[MUS()],d,1)),now()+i*.07,.2)},lock(){burst(1200,.09,.35,0,0,8);burst(150,.4,.5,60)},
  light(){if(!AC)return;const n=G.t-noteT>1.6?noteI=0:++noteI;noteT=G.t;const S=SONG[MUS()],m=[0,1,2,4,5,7,8,9,11,12][n%10];PLUCK.bell(hz(deg(S,m%S.sc.length+Math.floor(m/7)*S.sc.length,2)),now(),.15)},
  chord(v=.045,o=1){if(!AC)return;const S=SONG[MUS()];[0,2,4,7,9].forEach((d,i)=>voice('triangle',hz(deg(S,d,o)),now()+i*.06,.02,2.8,v*.7,A.out,{fm:2,fa:.4,fd:.6,wet:.9}))},
  find(){if(!AC)return;const S=SONG[MUS()];[0,2,4,6,4,2,7,4].forEach((d,i)=>PLUCK.piano(hz(deg(S,d,2)),now()+.1+i*.28,.14));FX.chord(.04,0)},
  boss(){for(const f of[1,1.01,1.5,1.06])vo('sawtooth',55*f,now(),.05,2.6,.10,A.out,{to:41*f,tt:2.4,wet:.8});burst(90,2,.5,40)},bossDown(){FX.crash();FX.chord(.07,0);setTimeout(()=>FX.find(),900)}};
