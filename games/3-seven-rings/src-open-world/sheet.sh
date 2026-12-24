# sheet.sh out cols files...   contact sheet
o=$1;c=$2;shift 2;python3 - "$o" "$c" "$@" <<'P'
import sys
from PIL import Image
o,c,*f=sys.argv[1:];c=int(c);I=[Image.open(x).convert('RGB') for x in f];w=1600//c;I=[i.resize((w,i.height*w//i.width)) for i in I];h=max(i.height for i in I);r=(len(I)+c-1)//c;S=Image.new('RGB',(w*c,h*r))
for k,i in enumerate(I):S.paste(i,(k%c*w,k//c*h))
S.save(o,quality=88)
P
