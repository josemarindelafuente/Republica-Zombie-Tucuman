from pathlib import Path
from playwright.sync_api import sync_playwright
with sync_playwright() as pw:
 b=pw.chromium.launch(channel='chrome')
 p=b.new_page(viewport={'width':1080,'height':1350})
 for i in range(6):
  p.goto(Path(f'Desarrollo/zona{i}.jpg').resolve().as_uri())
  p.evaluate("""i=>{
 const c=document.createElement('canvas');c.width=1080;c.height=1350;
 const g=c.getContext('2d');g.drawImage(document.images[0],0,0,1080,1350);document.body.replaceChildren(c);c.style='position:fixed;inset:0';
 let v=g.createLinearGradient(0,805,0,1350);v.addColorStop(0,'#09070900');v.addColorStop(.65,'#090709ec');v.addColorStop(1,'#090709');g.fillStyle=v;g.fillRect(0,805,1080,545);
 const y='#ffcd38', w='#fff5df';
 function label(s,x,h,size,color,font='Impact'){g.font=size+'px '+font;g.fillStyle=color;g.fillText(s,x,h,960)}
 g.fillStyle=y;g.fillRect(55,56,212,56);label('ZONA  0'+(i+1),71,96,33,'#111');
 label(['TEATRO','EX BANCO','CASA DE','MUSEO','PEATONAL','CASA'][i],52,1052,149,w);
 label(['MERCEDES SOSA','PROVINCIAL','GOBIERNO','CASA PADILLA','CONGRESO','HISTÓRICA'][i],52,1197,168,y);
 g.fillStyle=w;g.fillRect(58,1230,964,3);
 label('REPÚBLICA ZOMBIE',58,1300,49,w);
 label(i===5?'JUGÁ EN PC':'DESLIZÁ  >>',820,1297,39,y)
 }""",i)
  p.screenshot(path=f'socials/0{i+4}-zona.jpg',quality=96)


