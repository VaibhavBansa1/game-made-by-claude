/* ---------- sound ----------
   Everything is synthesised: no files. A region chooses a root, a scale, chords
   and an instrument; the speed of the walk, the height of the panic and the
   lights gathered decide how much of it is heard. */
let AC,A={},muted=false;
const SONG=[ // root note, scale, chords as scale steps, seconds per beat, pad wave, pluck, drums, filter
  {r:50,sc:[0,2,4,7,9],ch:[[0,2,4],[3,5,7],[1,3,5],[4,6,8]],b:.52,w:'triangle',pl:'bell',dr:'',lp:5200},
  {r:45,sc:[0,2,3,5,7,8,10],ch:[[0,2,4],[5,7,9],[3,5,7],[4,6,8]],b:.48,w:'sawtooth',pl:'glass',dr:'soft',lp:4200},
  {r:41,sc:[0,2,4,6,7,9,11],ch:[[0,4,8],[1,4,6],[3,6,8],[0,2,6]],b:.62,w:'sine',pl:'drop',dr:'',lp:1100},
  {r:47,sc:[0,1,3,5,7,8,10],ch:[[0,2,4],[1,3,5],[0,3,5],[1,4,6]],b:.36,w:'square',pl:'bit',dr:'tick',lp:3600},
  {r:44,sc:[0,2,3,5,7,8,11],ch:[[0,2,4],[5,7,9],[3,5,7],[4,6,8]],b:.30,w:'sawtooth',pl:'saw',dr:'heart',lp:3000},
  {r:53,sc:[0,2,4,7,9],ch:[[0,2,3],[2,4,6],[1,3,5],[0,3,5]],b:.66,w:'sine',pl:'piano',dr:'',lp:7000},
  {r:38,sc:[0,1,3,5,6,8,10],ch:[[0,2,4],[0,3,5],[1,3,6],[0,2,4]],b:.40,w:'sawtooth',pl:'bass',dr:'war',lp:2400}];
const hz=m=>440*Math.pow(2,(m-69)/12),deg=(S,d,o=0)=>S.r+12*(o+Math.floor(d/S.sc.length))+S.sc[((d%S.sc.length)+S.sc.length)%S.sc.length];
function audio(){ if(AC){AC.resume();return}
  try{AC=new (window.AudioContext||webkitAudioContext)();const c=AC.createDynamicsCompressor();c.threshold.value=-16;c.ratio.value=5;A.out=AC.createGain();A.out.gain.value=.8;A.out.connect(c);c.connect(AC.destination);
   const n=AC.sampleRate*3.4|0,ir=AC.createBuffer(2,n,AC.sampleRate);for(let k=0;k<2;k++){const d=ir.getChannelData(k);for(let i=0;i<n;i++)d[i]=(Math.random()*2-1)*Math.pow(1-i/n,2.6)}
   A.rev=AC.createConvolver();A.rev.buffer=ir;const rg=A.revG=AC.createGain();rg.gain.value=.55;A.rev.connect(rg);rg.connect(A.out);
   const dl=A.dly=AC.createDelay(1.5),fb=AC.createGain();dl.delayTime.value=.39;fb.gain.value=.36;dl.connect(fb);fb.connect(dl);const dg=AC.createGain();dg.gain.value=.5;dl.connect(dg);dg.connect(A.out);dl.connect(A.rev);
   A.mus=AC.createGain();A.mus.gain.value=.95;A.lp=AC.createBiquadFilter();A.lp.type='lowpass';A.lp.frequency.value=4000;A.lp.Q.value=.6;A.mus.connect(A.lp);A.lp.connect(A.out);const ms=AC.createGain();ms.gain.value=.6;A.lp.connect(ms);ms.connect(A.rev);
   A.nb=AC.createBuffer(1,AC.sampleRate*2,AC.sampleRate);const d=A.nb.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1;
   const w=AC.createBufferSource();w.buffer=A.nb;w.loop=true;A.wf=AC.createBiquadFilter();A.wf.type='bandpass';A.wf.frequency.value=300;A.wf.Q.value=.7;A.wg=AC.createGain();A.wg.gain.value=0;w.connect(A.wf);A.wf.connect(A.wg);A.wg.connect(A.out);w.start();
   const h=AC.createBufferSource();h.buffer=A.nb;h.loop=true;h.playbackRate.value=.3;const hf=AC.createBiquadFilter();hf.type='bandpass';hf.frequency.value=95;hf.Q.value=5;A.rg=AC.createGain();A.rg.gain.value=0;h.connect(hf);hf.connect(A.rg);A.rg.connect(A.out);h.start();   // stone grinding on stone
   A.next=AC.currentTime+.1;A.step=0;A.live=[];setInterval(music,80);}catch{AC=null}}
// one voice: wave, pitch, start, attack, hold+release, level, where it goes
function voice(w,f,t,a,r,v,to,o={}){to=placed(to);const s=AC.createOscillator(),g=AC.createGain();s.type=w;s.frequency.setValueAtTime(f,t);if(o.to)s.frequency.exponentialRampToValueAtTime(o.to,t+(o.tt||r));if(o.det)s.detune.value=o.det;g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(v,t+a);g.gain.exponentialRampToValueAtTime(.0001,t+a+r);s.connect(g);
  if(o.fm){const m=AC.createOscillator(),mg=AC.createGain();m.frequency.value=f*o.fm;mg.gain.setValueAtTime(f*(o.fa||2),t);mg.gain.exponentialRampToValueAtTime(1,t+(o.fd||.4));m.connect(mg);mg.connect(s.frequency);m.start(t);m.stop(t+a+r+.05)}
  g.connect(to);if(o.wet!==0){const q=AC.createGain();q.gain.value=(o.wet??.4)*(to===A.atN?A.atG:1);g.connect(q);q.connect(o.echo?A.dly:A.rev)}s.start(t);s.stop(t+a+r+.05);return s}
const PLUCK={bell:(f,t,v)=>voice('sine',f,t,.004,1.7,v,A.mus,{fm:3.5,fa:1.2,fd:.5,echo:1}),glass:(f,t,v)=>voice('sine',f*2,t,.003,1.1,v*.7,A.mus,{fm:5.2,fa:.9,fd:.25,echo:1}),drop:(f,t,v)=>voice('sine',f*1.4,t,.005,.8,v*1.4,A.mus,{to:f,tt:.09,echo:1,wet:.7}),bit:(f,t,v)=>voice('square',f,t,.002,.13,v*.35,A.mus,{echo:1}),saw:(f,t,v)=>voice('sawtooth',f,t,.004,.2,v*.5,A.mus,{echo:1}),piano:(f,t,v)=>voice('triangle',f,t,.003,2.1,v*1.3,A.mus,{fm:2,fa:.5,fd:.12,echo:1}),bass:(f,t,v)=>voice('sawtooth',f/2,t,.006,.32,v*.9,A.mus,{wet:.15})};
function hit(k,t,v=1){if(k==='kick')voice('sine',130,t,.002,.32,.75*v,A.out,{to:38,tt:.12,wet:.12});else burst({hat:7500,tick:3200,snare:1500,clank:2100}[k]||4000,{hat:.03,tick:.02,snare:.2,clank:.28}[k]||.05,.16*v,0,t,{clank:14,tick:6}[k]||1)}
function burst(fr,t,v,to,at,Q=1,wet=.25){if(!AC)return;at=at||AC.currentTime;const s=AC.createBufferSource();s.buffer=A.nb;s.loop=true;const f=AC.createBiquadFilter();f.type='bandpass';f.Q.value=Q;f.frequency.setValueAtTime(fr,at);if(to)f.frequency.exponentialRampToValueAtTime(to,at+t);const g=AC.createGain();g.gain.setValueAtTime(v,at);g.gain.exponentialRampToValueAtTime(.0008,at+t);s.connect(f);f.connect(g);const O=placed(A.out);g.connect(O);const q=AC.createGain();q.gain.value=O===A.out?wet:wet*A.atG;g.connect(q);q.connect(A.rev);s.start(at,Math.random());s.stop(at+t+.02)}
const noise=(fr,t,v,to)=>burst(fr,t,v,to),tone=(a,b,t,v)=>{if(AC)voice('sine',a,AC.currentTime,.004,t,Math.max(.001,v),A.out,{to:b,wet:.2})};
$('snd').onclick=()=>{muted=!muted;$('wave').style.display=muted?'none':'';if(A.out)A.out.gain.value=muted?0:.8;$('snd').blur()};

