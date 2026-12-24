/* ---------- where a sound is, and what room it is in ----------
   Every place has its own echo and its own air. Sounds made by things come from where those things are. */
const ROOMS_A=[ // seconds, how fast it dies, brightness, level, wind pitch, wind level
 [1.5,3.2,.55,.42,260,.05],[4.2,2.2,.35,.60,150,.07],[2.4,2.8,.22,.50,420,.06],[6.0,1.7,.18,.75,70,.05],[.55,4.5,.9,.22,900,.018],[3.4,2.0,.6,.60,210,.12]];
let IRS=null;
function makeIR([s,p,b]){const r=AC.sampleRate,n=r*s|0,B=AC.createBuffer(2,n,r);for(let k=0;k<2;k++){const d=B.getChannelData(k);let y=0;for(let i=0;i<n;i++){const u=i/n,a=b*(1-u*.7);y+=((Math.random()*2-1)-y)*a;d[i]=y*Math.pow(1-u,p)/Math.sqrt(a)}
  for(let e=0;e<6;e++){const i=(.011+.023*e*s*(1+k*.13))*r|0;if(i<n)d[i]+=(.7-.1*e)*(e%2?-1:1)}}return B}
function roomTone(dt){if(!AC||!A.rev||!L)return;const i=L.w?WS.reg:0,T=ROOMS_A[i],t=AC.currentTime;if(!A.rg2){A.rg2=1;IRS=[]}
  if(A.room!==i&&!A.sw){A.sw=.001;A.to=i}if(A.sw){A.sw+=dt;const g=A.revG.gain;if(A.sw<.3&&A.room!=null)g.setTargetAtTime(.0001,t,.07);else{if(!IRS[A.to])IRS[A.to]=makeIR(ROOMS_A[A.to]);A.rev.buffer=IRS[A.to];A.room=A.to;g.setTargetAtTime(ROOMS_A[A.to][3],t+.03,.2);A.sw=0}}
  if(L.w){A.wf.frequency.setTargetAtTime(T[4]*(1+.25*Math.sin(G.t*.23)+.02*G.v.length()),t,.5);A.wg.gain.setTargetAtTime(G.on?T[5]*(1+.5*Math.sin(G.t*.31))+(G.free?.05:0)+.010*clamp(G.v.length()/8):.01,t,.4);
    // the music closes in when he is hurt or afraid, and thins out while nothing weighs anything
    const f=G.free?700:clamp(1-(G.hp<=1?.7:0)-(G.panic||0)*.6,.12,1)*[5000,4600,3600,2200,7000,4200][i];A.lp.frequency.setTargetAtTime(f,t,.3)}}
// a voice or a burst sent to A.out while A.at is set comes from that point
function placed(to){if(to!==A.out||!A.at||!AC)return to;if(A.atN)return A.atN;const p=A.at,d=t1.copy(p).sub(cam.position),l=d.length(),r=camR.set(1,0,0).applyQuaternion(cam.quaternion).dot(d)/(l||1),b=camR.set(0,0,-1).applyQuaternion(cam.quaternion).dot(d)/(l||1);
  const g=AC.createGain(),f=AC.createBiquadFilter(),s=AC.createStereoPanner?AC.createStereoPanner():AC.createGain();g.gain.value=clamp(1.5/(1+Math.pow(l/9,1.5)),0,1.15);A.atG=clamp(g.gain.value*1.8,0,1);f.type='lowpass';f.frequency.value=clamp(16000/(1+l*.05)*(b<0?.35+.65*(1+b):1),500,18000);if(s.pan)s.pan.value=clamp(r*.9,-.9,.9);g.connect(f);f.connect(s);s.connect(A.out);return A.atN=g}
const camR=V();
const from3=(p,f)=>{A.at=p;A.atN=null;try{return f()}finally{A.at=null;A.atN=null}};
// what is under his feet
function stepSound(run){const i=L.w?WS.reg:-1,v=1.7+1.2*run,r=Math.random();
  if(i===0){burst(1100+r*400,.05,.13*v,500,0,2,.5);burst(190,.07,.16*v,90)}
  else if(i===1){burst(2100+r*500,.035,.10*v,0,0,5,.7);burst(150,.08,.17*v,80,0,1,.4)}
  else if(i===2){vo('sine',520+r*160,now(),.001,.10,.045*v,A.out,{to:300,wet:.7});burst(380+r*160,.09,.13*v,180,0,1.5,.5)}
  else if(i===3){burst(110+r*30,.12,.20*v,60,0,1,.9);if(r<.4)vo('sine',1650,now()+.05,.001,.25,.010,A.out,{wet:1})}
  else if(i===4){burst(3600+r*900,.045,.075*v,1800,0,1.2,.1);burst(900,.05,.05*v,0,0,1,.1)}
  else if(i===5){for(let k=0;k<4;k++)burst(1400+Math.random()*3200,.03,.07*v,0,now()+k*.013+Math.random()*.01,7,.4);burst(240,.08,.14*v,110)}
  else return false;return true}
