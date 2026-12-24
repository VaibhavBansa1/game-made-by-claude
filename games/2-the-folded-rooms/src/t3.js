const {chromium}=require('/opt/node-tools/node_modules/playwright');const fs=require('fs');
module.exports=async(vp,touch)=>{const b=await chromium.launch({executablePath:fs.existsSync('/opt/pw-browsers/chromium/chrome-linux/chrome')?'/opt/pw-browsers/chromium/chrome-linux/chrome':'/usr/bin/google-chrome',args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']});
const c=await b.newContext({viewport:vp,hasTouch:!!touch,isMobile:!!touch});const p=await c.newPage();
p.on('console',m=>{if(['error','warning'].includes(m.type()))console.log('LOG',m.text().slice(0,1500))});p.on('pageerror',e=>console.log('ERR',e.message,e.stack?.slice(0,400)));
await p.route('**/*',r=>{const u=r.request().url();if(u.includes('/build/'))return r.fulfill({contentType:'text/javascript',body:fs.readFileSync('/tmp/game/lib/'+u.split('/').pop())});if(u.startsWith('http://g/'))return r.fulfill({contentType:'text/html',body:fs.readFileSync(process.env.PG||'/mnt/project-files/mind-world/versions/v3-endless.html')});return r.abort()});
await p.goto('http://g/');await p.waitForFunction('window.game',null,{timeout:20000});await p.evaluate('game.stop()');return{b,p}};
