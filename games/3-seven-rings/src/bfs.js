// find layouts for the gravity-block rooms. 4x4 cross-section, gravity 0 down,1 right,2 up,3 left
const D=[[0,-1],[1,0],[0,1],[-1,0]],N=4;
const slide=(p,g,st,oth)=>{let[x,y]=p;for(;;){const a=x+D[g][0],b=y+D[g][1];if(a<0||b<0||a>=N||b>=N||st.has(a+','+b))return[x,y];x=a;y=b}};
function solve(L){const S=L.stops.map(s=>new Set(s.map(c=>c.join())));const key=s=>s.g+'|'+s.b.map(c=>c.join()).join('|');
 const next=(s,g)=>({g,b:s.b.map((p,i)=>slide(p,g,S[i]))});const good=s=>s.b.every(p=>p[0]-D[s.g][0]===L.door[0]&&p[1]-D[s.g][1]===L.door[1]);
 const st={g:0,b:L.blocks.map((p,i)=>slide(p,0,S[i]))};const dist=new Map([[key(st),0]]),cnt=new Map([[key(st),1]]),nodes=[st],from=new Map();let goal=null;const E=[];
 for(let i=0;i<nodes.length;i++){const s=nodes[i],k=key(s);for(let g=0;g<4;g++)if(g!==s.g){const t=next(s,g),q=key(t);E.push([k,q]);if(!dist.has(q)){dist.set(q,dist.get(k)+1);cnt.set(q,cnt.get(k));from.set(q,[k,g]);nodes.push(t)}else if(dist.get(q)===dist.get(k)+1)cnt.set(q,cnt.get(q)+cnt.get(k))}}
 const G=nodes.filter(good);if(!G.length)return null;const d=Math.min(...G.map(s=>dist.get(key(s)))),B=G.filter(s=>dist.get(key(s))===d);const ways=B.reduce((a,s)=>a+cnt.get(key(s)),0);
 const back=new Set(G.map(key));for(let ch=1;ch;){ch=0;for(const[a,b]of E)if(back.has(b)&&!back.has(a)){back.add(a);ch=1}}
 const path=[];let k=key(B[0]);while(from.has(k)){const[q,g]=from.get(k);path.unshift(g);k=q}
 return{d,ways,dead:nodes.length-back.size,states:nodes.length,path,startGood:good(st),goals:G.length,endg:B[0].g}}
module.exports={solve};
if(require.main===module){const ri=n=>Math.floor(Math.random()*n),cell=()=>[ri(N),ri(N)];const best={};
 for(let t=0;t<900000;t++){const nb=t%2+1,L={blocks:[],stops:[],door:[1+ri(2),1+ri(2)]};const used=new Set();for(let i=0;i<nb;i++){const s=[],n=1+ri(nb===1?4:3);for(let j=0;j<n;j++){const c=cell();if(!s.some(q=>q.join()===c.join()))s.push(c)}L.stops.push(s);let b;do b=cell();while(s.some(q=>q.join()===b.join()));L.blocks.push(b)}
  if(L.stops.flat().some(c=>c.join()===L.door.join()))continue;const r=solve(L);if(!r||r.ways!==1||r.dead)continue;const k=nb+':'+r.d;const sc=L.stops.flat().length*2+r.goals*3-r.path.filter((g,i)=>i&&(g+2)%4===r.path[i-1]).length*0+r.path.filter((g,i)=>(g+2)%4===(i?r.path[i-1]:0)).length*4;if(!best[k]||sc<best[k].sc)best[k]={sc,...L,...r}}
 for(const k of Object.keys(best).sort())console.log(k,JSON.stringify(best[k]))}
