// a player that reads the obstacle list. Shared by the sims (runs in the page)
window.mkbot=(g,o={})=>{const G=g.G;let hold=0;return()=>{
 const b={x:0,y:1,tf:0,tr:0};G.bot=b;if(G.scene||G.sh||G.dead)return;
 const rf=G.ground&&G.ground.raft;if(rf){const e=rf.end-rf.p.s1;if(e<.3)return;b.y=0;b.tf=1;const q=g.FR.filter(q=>!q.t&&q.s>G.s+.5).sort((a,b)=>a.s-b.s)[0];b.tr=q&&e>5?Math.max(-1,Math.min(1,(q.x-G.x)*.5)):0;return}
 const rn=g.DYN.find(D=>D.t==='raft'&&D.os===0&&G.s<D.s&&D.s-G.s<2);if(rn)return;
 const D=g.DYN.find(D=>D.t!=='raft'&&!D.done&&D.s>G.s-1&&D.s-G.s<9);
 if(D&&D.s-G.s<6){b.y=0;if(D.t==='mono')b.tf=1;else b.tr=-D.dir;return}
 const sl=g.P.find(p=>p.slick&&G.s>p.s0-1&&G.s<p.s1+9);if(sl)b.tf=1;
 const f=g.FRAC.find(f=>G.s>f.s0-.5&&G.s<f.s1+.5);
 if(G.fly){const q=g.FR.filter(q=>!q.t&&q.s>G.s+1).sort((a,b)=>a.s-b.s)[0];if(q&&q.s<G.fly.f.b)b.x=Math.max(-1,Math.min(1,(q.x-G.x)*.8));return}
 if(f){if(f.gift&&o.jumpAt!=null&&G.s>f.a-o.jumpAt)g.inp.jump=.05;return}
 const gd=G.ground;
 if(gd&&!gd.block){const e=gd.s1-G.s,n=g.P.find(p=>!p.block&&!p.side&&p.s0>gd.s1-.1&&p!==gd);
  if(n&&n.s0-gd.s1<.4)return;
  if(e<.6){let ok=true;if(n&&n.amp<0){const t=G.t+.5;ok=g.py(n,t)-G.y<.9}if(n&&n.amp>0){ok=Math.abs(g.px(n,G.t+.7)-G.x)<n.w/2+1.2}
   if(ok)g.inp.jump=.05;else b.y=0;}}
 else if(!gd&&g.ST[g.STG.filter(q=>q.s<=G.s).pop().k].wet){const n=g.P.find(p=>!p.block&&!p.side&&p.s1>G.s+1);if(n&&G.s<n.s0&&G.vy<-2.5)g.inp.jump=.05}
}};
