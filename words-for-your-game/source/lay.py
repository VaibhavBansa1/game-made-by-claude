import base64
open('/tmp/gl/site/layers.js','w').write('// Layers of one path-traced room (made by source/bake.c and source/pack.py). room.js mixes them.\nwindow.LAYERS=[\n'+',\n'.join('"data:image/jpeg;base64,'+base64.b64encode(open(f'/tmp/gl/tex/{i}.jpg','rb').read()).decode()+'"' for i in range(9))+'\n];\n')
