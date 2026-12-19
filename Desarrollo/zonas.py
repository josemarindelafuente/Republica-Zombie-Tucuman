from pathlib import Path
from playwright.sync_api import sync_playwright
import base64
with sync_playwright() as pw:
 b=pw.chromium.launch(channel="chrome",headless=True,args=['--enable-unsafe-swiftshader'])
 p=b.new_page(viewport={'width':1080,'height':1350})
 p.goto(Path('index.html').resolve().as_uri())
 p.wait_for_selector("#play")
 for i in [5]:
  data=p.evaluate("""i=>{
 mode='photo';clear();tool.visible=true;equipar(armas[[1,0,3,2,1,0][i]]);
 const [x,z,a]=[[-43,-56,.03],[56,-40,-1.3],[-57,-25,PI/2],[-62,15,1.78],[77,130,PI],[83,292,PI/2]][i];
 cam.position.set(x,1.62,z);cam.rotation.set([.23,.18,.38,.11,.08,.15][i],a,0,'YXZ');
 tool.position.set(.265,-.29,-.57);
 let j=0;
 for(let [s,d] of [[[-.68,.86,-.94,.64,-.89,-.97][i], [3.2,3.5,4,2.85,3.5,4][i]],[0,6],[-1.7,5],[2,6],[-.8,9],[1.5,11]].slice(0,[4,3,6,2,6,1][i])){
 let m=zombie(x+s*Math.cos(a)-d*Math.sin(a),z-s*Math.sin(a)-d*Math.cos(a),(i+j)%5,zombieComun);
 m.p.rotation.y=a-Math.atan2(s,d);animateMob(m,1.1+i+j++,1)}
 sky.position.copy(cam.position);fireFX(i+1);scene.updateMatrixWorld(true);
 destinoPulso.copy(cam.position).addScaledVector(cam.getWorldDirection(new V()),5.7);tiempoPulso=i===5?0:armaActual.duracion;efectos(0);
 renderer.render(scene,cam);return renderer.domElement.toDataURL('image/jpeg',.97).split(',')[1]}""",i)
  Path(f'Desarrollo/zona{i}.jpg').write_bytes(base64.b64decode(data))




