for i in ${2:-1 2 3 4 5 6 7};do (python3 s$i.py $1 2>&1|tail -4)& while [ $(jobs -r|wc -l) -ge ${3:-4} ];do sleep .3;done;done;wait
python3 -c "
from PIL import Image
import glob
f=sorted(glob.glob('out/*.png'))
for n,g in(('a',f[:4]),('b',f[4:])):
  s=Image.new('RGB',(500*len(g),889))
  for i,x in enumerate(g):s.paste(Image.open(x).resize((500,889),3),(500*i,0))
  s.save(f'sheet_{n}.png')"
