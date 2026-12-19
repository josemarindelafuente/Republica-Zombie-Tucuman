from PIL import Image,ImageDraw,ImageFont
from pathlib import Path
import imageio_ffmpeg,subprocess
F=imageio_ffmpeg.get_ffmpeg_exe()
D=Path('Desarrollo')
out='socials/Republica-Zombie-Reel.mp4'
args=[F,'-loglevel','error','-y','-f','rawvideo','-pix_fmt','rgb24','-s','1080x1920','-r','24','-i','-','-f','s16le','-ar','48000','-ac','2','-i','Desarrollo/rz.pcm','-c:v','libx264','-preset','veryfast','-crf','16','-pix_fmt','yuv420p','-af','afade=t=out:st=14.5:d=0.5','-c:a','aac','-b:a','224k','-movflags','+faststart','-t','15',out]
proc=subprocess.Popen(args,stdin=subprocess.PIPE)
font=lambda s:ImageFont.truetype('C:/Windows/Fonts/impact.ttf',s)
Y='#ffcd38'
W='#fff5df'
for n in range(360):
 im=Image.open(D/f'hd{n:03}.jpg').convert('RGB')
 g=ImageDraw.Draw(im,'RGBA')
 i,k=divmod(n,60)
 for y in range(1100,1920):g.line((0,y,1080,y),fill=(9,6,8,int(215*min(1,(y-1100)/380))))
 def title(s,y,size,c):
  f=font(size)
  while f.getlength(s)>860:
   size-=2;f=font(size)
  g.text((68,y),s,font=f,fill=c,anchor='ls',stroke_width=2,stroke_fill='#160e0c')
 if n>=324:
  title('REPÚBLICA',1270,142,W);title('ZOMBIE',1445,202,Y)
  g.rectangle((72,1480,505,1550),fill=Y);g.text((90,1482),'JUGÁ GRATIS EN PC'.replace('GRATIS ','AHORA '),font=font(51),fill='#100b08')
 else:
  title(['TUCUMÁN','TEATRO','CASA DE','MUSEO','PEATONAL','CASA'][i],1340,117,W)
  title(['BAJO ATAQUE','MERCEDES SOSA','GOBIERNO','CASA PADILLA','CONGRESO','HISTÓRICA'][i],1470,139,Y)
  title('REPÚBLICA ZOMBIE',1540,45,W)
  for j in range(6):g.rectangle((70+65*j,1580,123+65*j,1588),fill=Y if j<=i else '#736b65')
 if n>351:im=Image.blend(im,Image.new('RGB',im.size), (n-351)/8)
 proc.stdin.write(im.tobytes())
proc.stdin.close()
assert proc.wait()==0
