import glob,sys
from PIL import Image
R=[sorted(glob.glob(f'/tmp/g5/film/{n}_*.jpg'))[:12] for n in sys.argv[1:]]
S=Image.new('RGB',(12*165,len(R)*165))
for j,r in enumerate(R):
    for i,f in enumerate(r):S.paste(Image.open(f).resize((165,165)),(i*165,j*165))
S.save('/tmp/g5/S.jpg',quality=90)
