from PIL import Image
import sys
W=Image.new('RGB',(1600,1000))
for i in range(4):W.paste(Image.open(f'/tmp/g5/{sys.argv[1]}_{i}.jpg').resize((800,500)),((i%2)*800,(i//2)*500))
W.save('/tmp/g5/sh.jpg',quality=92)
