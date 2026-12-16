from PIL import Image,ImageDraw
from pathlib import Path
ps=sorted(Path('Desarrollo').glob('vista_*.jpg'))
out=Image.new('RGB',(1440,5*215))
for i,p in enumerate(ps):
 im=Image.open(p);im.thumbnail((360,214));out.paste(im,(i%4*360,i//4*215))
out.save('Desarrollo/check.jpg',quality=91)
