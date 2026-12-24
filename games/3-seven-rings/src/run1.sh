node shot.js 960x540 c1a 'g.SV=g.NEW();g.enter("c1");adv(90)' 'at(0,1,2.5);adv(120)' 'g.backTo(1);adv(30)' 'at(0,3.6,-33);adv(60)' 'g.SV.abil={dash:1,double:1,...g.SV.abil,grav:1};g.backTo(2);adv(60)' 'g.backTo(3);adv(90)' 'const P=g.PZ[0];at(0,16,-93);adv(60)' 'g.backTo(4);adv(90)' 'g.backTo(5);adv(60)' 'g.backTo(7);adv(60)' 'g.backTo(8);adv(60)'
python3 - <<'P'
from PIL import Image
im=[Image.open(f'/tmp/g5/c1a_{i}.jpg').resize((640,360)) for i in range(11) if __import__('os').path.exists(f'/tmp/g5/c1a_{i}.jpg')]
S=Image.new('RGB',(1920,360*((len(im)+2)//3)))
for i,m in enumerate(im):S.paste(m,(i%3*640,i//3*360))
S.save('/tmp/g5/S.jpg')
P
