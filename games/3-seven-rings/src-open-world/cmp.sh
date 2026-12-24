cd /tmp/g6; HI=${HI:-1} bash run6.sh 675x1200 e 'g.SW().st=1;g.enter("w");go(1,-9,46,-.12,30);g.C.pit=.13;adv(3)' 'go(2,-44,16,-1.35,30);g.C.pit=.13;adv(3)' 'g.SW().got=[1,2,3,4];adv(200);go(5,30,24,1.1,30);g.C.pit=.12;adv(3)' 'g.SW().got=[1,2,3];go(2,-30,40,-.75,120);g.C.pit=.13;adv(3)'; python3 -c "
from PIL import Image
W=Image.new('RGB',(1600,1431))
f=['/mnt/project-files/concept-art/round3/1-stage-coat.png','/mnt/project-files/concept-art/round2/E-hex-columns.png','/mnt/project-files/concept-art/round3/3-stage-threads.png','/mnt/project-files/concept-art/round3/2-stage-plates.png']
for i in range(4):
  W.paste(Image.open(f[i]).convert('RGB').resize((400,711)),(i*400,0));W.paste(Image.open(f'e_{i}.jpg').resize((400,711)),(i*400,720))
W.save('cmp.jpg',quality=90)"
