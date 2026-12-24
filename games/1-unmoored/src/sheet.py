from PIL import Image
import glob,sys
n=int(sys.argv[1]);W=Image.new('RGB',(480*4,960*((n+3)//4)))
for i in range(n):W.paste(Image.open(f'/tmp/game/n_{i}.jpg').resize((480,960)),((i%4)*480,(i//4)*960))
W.save('/tmp/game/sheet.jpg',quality=88)
