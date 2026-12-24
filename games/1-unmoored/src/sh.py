from PIL import Image
import glob,sys
t=sys.argv[1];c=int(sys.argv[2]);w=int(sys.argv[3])
f=sorted(glob.glob(f'/tmp/game/{t}_?.jpg'));I=[Image.open(x) for x in f];h=int(w*I[0].height/I[0].width)
W=Image.new('RGB',(w*c,h*((len(I)+c-1)//c)))
for i,m in enumerate(I):W.paste(m.resize((w,h)),((i%c)*w,(i//c)*h))
W.save(f'/tmp/game/{t}.jpg',quality=88)
