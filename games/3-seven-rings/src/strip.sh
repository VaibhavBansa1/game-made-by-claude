cd /tmp/g5; node run.js 1200x750 w "$1" ${2:-72} ${3:-4} 2>&1 | grep -v "GPU stall\|LOG F"; python3 -c "
from PIL import Image
import glob
W=Image.new('RGB',(1800,1410))
for i in range(12):
    im=Image.open(f'/tmp/g5/w_{i}.jpg');W.paste(im.crop((225,0,975,750)).resize((450,450)),((i%4)*450,(i//4)*470))
W.save('/tmp/g5/sh.jpg')"
