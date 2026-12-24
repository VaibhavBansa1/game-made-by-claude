cd /tmp/g5 && cat a_core.js base_fig.js base_ren.js b_world.js c_levels.js base_aud.js f_fx.js d_game.js stone.js anim.js h_loop.js c1.js e_foes.js g_main.js > g.mjs && python3 -c "
h=open('head4.html').read();i=h.rindex('<script type=\"module\">');d='<script>'+open('stone_data.js').read()+'</script>\n'
import os
open('index.html','w').write(h[:i]+('' if os.environ.get('PLAIN') else d)+h[i:]+open('g.mjs').read()+'\n</script></body></html>\n')" && node --check g.mjs && wc -c index.html
