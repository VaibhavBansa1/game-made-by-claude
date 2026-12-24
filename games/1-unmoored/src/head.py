h=open('/tmp/game/v1/head.txt').read()
i=h.index('<style>');j=h.index('</head>')
css='''<style>
:root{color-scheme:dark;--f:"Chakra Petch",system-ui,sans-serif}
*{box-sizing:border-box}
html,body{margin:0;height:100%;overflow:hidden;background:#04060a;color:#e4f6fb;font:400 16px/1.5 var(--f);overscroll-behavior:none}
body{-webkit-user-select:none;user-select:none;-webkit-touch-callout:none;-webkit-tap-highlight-color:transparent}
#stage{position:fixed;inset:0;overflow:hidden;background:#04060a;--ink:#e4f6fb;--dim:#a9cbd5;--sh:#04050b}
#stage.paper{--ink:#14181c;--dim:#3a444b;--sh:#e9e7e0}
canvas{position:absolute;inset:0;width:100%;height:100%;display:block;touch-action:none}
#hud{position:absolute;inset:0;pointer-events:none;padding:calc(14px + env(safe-area-inset-top)) calc(16px + env(safe-area-inset-right)) 0 calc(16px + env(safe-area-inset-left));opacity:0;visibility:hidden;transition:opacity .6s;color:var(--ink)}
.play #hud{opacity:1;visibility:visible}
.top{display:flex;justify-content:space-between;align-items:flex-start;gap:10px;transition:opacity .5s}
.scene .top,.scene #tip,.scene .pad,.scene #jump,.scene #shake{opacity:0}
#chap{font-weight:600;font-size:19px;line-height:1.2}
#hold{font-size:14px;color:var(--dim);font-variant-numeric:tabular-nums}
#bar{width:132px;max-width:100%;height:4px;background:color-mix(in srgb,var(--dim) 30%,transparent);margin-top:5px}
#bar i{display:block;height:100%;background:#ff3326;transform-origin:left}
#pips{display:flex;gap:4px;margin-top:9px}
#pips i{width:9px;height:9px;transform:rotate(45deg);border:1px solid var(--dim);opacity:.55}
#pips i.on{background:var(--ink);border-color:var(--ink);opacity:1}
#right{display:flex;gap:8px;flex:none}
#hud button{pointer-events:auto;height:44px;min-width:44px;background:#0a141cb8;border:1px solid #2c5764;color:#d5f3fa;border-radius:4px;padding:0 10px;font:400 14px/1 var(--f);cursor:pointer;touch-action:none;white-space:nowrap}
#stage:not(.touch) #mode{display:none}
#hud svg{width:22px;height:22px;display:block;fill:none;stroke:currentColor;stroke-width:2}
#fps{font-size:13px;color:var(--dim);text-align:right;margin-top:4px}
#line{position:absolute;left:20px;right:20px;top:19%;text-align:center;font-weight:600;font-size:clamp(24px,3.6vmin,36px);line-height:1.3;opacity:0;transition:opacity .5s;text-shadow:0 0 14px var(--sh),0 0 4px var(--sh);text-wrap:balance}
#line.on{opacity:1}
.paper #line{font-weight:600;text-shadow:0 0 10px var(--sh),0 0 10px var(--sh),0 0 5px var(--sh),0 0 3px var(--sh)}
#tip{position:absolute;left:50%;bottom:calc(3.4vh + env(safe-area-inset-bottom));transform:translate(-50%,10px);width:max-content;max-width:min(440px,calc(100vw - 32px));display:flex;align-items:center;gap:14px;padding:11px 16px;background:#070d13e0;border:1px solid #2c5764;border-radius:4px;color:#e4f6fb;font-size:18px;font-weight:600;line-height:1.3;opacity:0;transition:opacity .3s,transform .3s}
#tip.on{opacity:1;transform:translate(-50%,0)}
#tip .k{display:flex;gap:5px;flex:none;align-items:center}
.touch #tip{bottom:auto;top:19%}
kbd{display:inline-grid;place-items:center;min-width:32px;height:32px;padding:0 8px;border:1px solid #7fa9b5;border-bottom-width:3px;border-radius:4px;font:600 14px/1 var(--f);color:#e4f6fb;background:#0d1920;white-space:nowrap}
kbd.on{background:#ff3326;border-color:#ff3326;color:#120302}
kbd.no{border-color:#7a3a35;color:#ff8a80;text-decoration:line-through}
.way{position:absolute;left:0;top:0;width:34px;height:34px;margin:-17px;display:none;place-items:center;border:1.5px solid var(--ink);transform:rotate(45deg);background:#0a141c66}
.way b{transform:rotate(-45deg);font-size:18px;line-height:1;color:#fff}.scene .way{display:none!important}
.pad{position:absolute;pointer-events:auto;touch-action:none;border:1px solid #7fdcf066;border-radius:50%;background:#0a141c4d;display:none;transition:opacity .4s}
.pad i{position:absolute;left:50%;top:50%;width:38%;height:38%;margin:-19%;border-radius:50%;background:#bfeefa55;border:1px solid #bfeefa99}
.pad span{position:absolute;left:0;right:0;bottom:100%;margin-bottom:4px;text-align:center;font-size:13px;color:var(--dim)}
.pad.want,#hud #jump.want{border-color:#ff5a4d;box-shadow:0 0 0 3px #ff33264d}
#walk{left:calc(18px + env(safe-area-inset-left));bottom:calc(30px + env(safe-area-inset-bottom));width:128px;height:128px}#walk i{background:#ff332688;border-color:#ff8a80}
#tilt{right:calc(18px + env(safe-area-inset-right));bottom:calc(136px + env(safe-area-inset-bottom));width:92px;height:92px}
#hud #jump{position:absolute;right:calc(18px + env(safe-area-inset-right));bottom:calc(30px + env(safe-area-inset-bottom));width:92px;height:76px;border-radius:38px;font-size:16px;display:none}
#hud #shake{position:absolute;left:50%;transform:translateX(-50%);bottom:calc(30px + env(safe-area-inset-bottom));display:none}
.touch:not(.m-motion) #walk{display:block;opacity:.45;pointer-events:none}#walk.held{opacity:.9!important}.touch:not(.m-motion) #jump{display:block!important}
.touch.m-btn.needtilt #tilt{display:block;border-color:#ff5a4d;box-shadow:0 0 0 3px #ff33264d}.talk #tip{opacity:0!important}
#menu{position:absolute;inset:0;display:flex;flex-direction:column;justify-content:flex-end;padding:24px 24px calc(26px + env(safe-area-inset-bottom));background:linear-gradient(0deg,#04050bfa 0%,#04050be6 46%,#04050b00 78%);transition:opacity .6s}
#menu.off{opacity:0;pointer-events:none;visibility:hidden;transition:opacity .6s,visibility 0s .6s}
h1{font-weight:600;font-size:clamp(40px,8vmin,68px);line-height:1.05;margin:0 0 10px}
#menu p{margin:0 0 14px;max-width:46ch;color:#c6dfe6}
#keys{display:grid;grid-template-columns:auto 1fr;gap:7px 14px;align-items:center;margin:0 0 18px;font-size:15px;line-height:1.3;color:#c6dfe6}
#keys dt{display:flex;gap:4px}#keys dd{margin:0}
#keys kbd{height:27px;min-width:27px;font-size:12px;padding:0 6px}
.row{display:flex;flex-wrap:wrap;gap:10px 12px;align-items:center}
.row button{font:600 18px/1 var(--f);min-height:52px;padding:0 26px;background:#ff3326;color:#120302;border:0;border-radius:3px;cursor:pointer}
.row .b2{background:none;border:1px solid #2c5764;color:#d5f3fa;font-size:16px;padding:0 16px;min-height:46px}
.row button:disabled{background:#3b2320;color:#c9a19c}
[hidden]{display:none!important}
label{display:flex;align-items:center;gap:9px;min-height:44px;color:#c6dfe6;cursor:pointer}
input{width:20px;height:20px;accent-color:#ff3326}
:focus-visible{outline:2px solid #fff;outline-offset:3px}
@media (min-aspect-ratio:1/1){
#menu{justify-content:center;padding:24px 24px 24px clamp(28px,6vw,110px);background:linear-gradient(90deg,#04050bf2 0%,#04050bcc 34%,#04050b00 66%)}
#menu>*{max-width:min(440px,46vw)}
#chap{font-size:22px}

}
@media (max-height:460px){#menu{justify-content:flex-start;overflow-y:auto}h1{font-size:32px;margin-bottom:4px}#menu p{margin-bottom:8px;font-size:15px}#keys{margin-bottom:10px;gap:4px 12px;font-size:14px}#hud #line{top:43%;left:170px;right:170px;font-size:17px}#stage #hud #tip{bottom:auto;top:66px;max-width:calc(100vw - 360px);font-size:14px;padding:7px 12px}#stage #walk{bottom:18px}#stage #tilt{bottom:104px;width:80px;height:80px}#hud #jump{bottom:16px;height:64px}#hud #shake{bottom:8px;left:calc(18px + env(safe-area-inset-left) + 200px)}label{min-height:32px}.row button{min-height:44px}}
</style>
'''
h=h[:i]+css+h[j:]
def rep(a,b):
    global h
    assert a in h,a; h=h.replace(a,b,1)
import re
h=re.sub(r'content="A playable 3D browser game[^"]*"','content="A playable 3D browser game built with three.js for phone and computer. You guide a dim red figure through a mind falling apart: tilt the world to topple pillars into bridges, glide, float where gravity breaks, swim, bounce, and gather lights that become memories. Surreal third-person platformer with a built-in tutorial and generative music."',h)
rep('<div id="tip"' if False else '<canvas id="c"','<canvas id="c"')
rep('<div id="bar"><i></i></div></div>','<div id="bar"><i></i></div><div id="pips"></div></div>')
rep('<div id="line" role="status"></div>','<div id="line" role="status"></div>\n  <div id="tip" role="status"></div>\n  <div class="way"><b></b></div><div class="way"><b></b></div>')
i=h.index('  <p id="txt">');j=h.index('</div>\n</div>\n<script')
h=h[:i]+'''  <p id="txt">Walk to the light. Collect what glows. Leave the path and look around.</p>
  <dl id="keys"></dl>
  <div class="row"><button id="go" disabled>Loading</button><button id="again" class="b2" hidden>Start over</button><button id="apart" class="b2" hidden>Shake it apart</button><button id="lesson" class="b2" hidden>Replay the lesson</button><label><input type="checkbox" id="calm"> Less motion</label></div>
'''+h[j:]
h=h.replace('  <button id="shake">Hold to shake</button>\n','')
open('/tmp/game/head.txt','w').write(h)
