(async()=>{const{b,p}=await require('./t.js')({width:390,height:780},true);const fs=require('fs');
await p.evaluate(()=>{const g=game;g.G.on=true;document.querySelector('#menu').className='off';document.querySelector('#stage').classList.add('play');Math.random=(()=>{let s=7;return()=>(s=(s*16807)%2147483647)/2147483647})()});
const want=process.argv.slice(2);
const S={void:{s:14},iso:{s:92},iso2:{s:75},p1:{s:150},p2:{s:240},p3:{s:460},p4:{s:550},iso3:{s:110},iso4:{s:185},frac:{s:128},tilt:{s:20,tf:.35,tr:.5,n:34},panic:{s:420,fp:1},shake:{s:240,sh:.85},side:{s:270},far:{s:640},block:{s:350},grav:{s:0,br:1}};
let i=0;for(const kk of want){const[k,fm]=kk.split(':');const c={...S[k],fm:fm==null?null:+fm};
const u=await p.evaluate(c=>{const g=game,G=g.G;g.begin();G.on=true;G.panic=0;G.fpOn=false;G.fp=0;
 // jump ahead through the generator
 for(let s=0;s<c.s;s+=20)g.stream(s,true);g.stream(c.s,true);
 let q=[...g.P].reverse().find(p=>p.s0<=c.s&&!p.block&&p.kind===0);let s=Math.min(Math.max(c.s,q.s0+1),q.s1-7);
 if(c.br){const f=g.FRAC[0]||(g.stream(140,true),g.FRAC[0]);s=f.s0-1}
 g.spawn(s);G.form=c.fm;if(c.fm!=null)g.hU.uSt.value=c.fm;G.bot={x:0,y:.8};for(let i=0;i<40;i++)g.advance(1/60);
 G.bot={x:0,y:c.tf?0:.5,tf:c.tf||0,tr:c.tr||0};if(c.fp){G.panic=.9;G.fpOn=true;G.fpT=0}if(c.sh){G.forced='die';g.shatter()}if(c.br)g.inp.jump=.1;
 for(let i=0;i<(c.br?75:c.sh?50:c.n||40);i++)g.advance(1/60);g.draw();return document.querySelector('#c').toDataURL('image/jpeg',.88)},c);
fs.writeFileSync(`/tmp/game/n_${i++}.jpg`,Buffer.from(u.split(',')[1],'base64'))}
await b.close()})()
