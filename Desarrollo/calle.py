from playwright.sync_api import sync_playwright
from pathlib import Path
with sync_playwright() as pw:
 b=pw.chromium.launch(channel="chrome",headless=True,args=['--enable-unsafe-swiftshader'])
 p=b.new_page(viewport={'width':980,'height':560});p.goto(Path('Republica-Zombie.html').resolve().as_uri())
 p.evaluate("""()=>{mode='quiet';$('menu').hidden=true;clear()}""")
 for i,(x,z,yaw,pitch) in enumerate([(76,177,0.09,.19),(84,291,1.57,.23),(76,72,3.14,.1),(-45,-17,1.76,.19),(3,-53,.68,.22)]):
  p.evaluate("""([x,z,yaw,pitch])=>{cam.position.set(x,1.71,z);cam.rotation.set(pitch,yaw,0,'YXZ');sky.position.copy(cam.position);renderer.render(scene,cam)}""",[x,z,yaw,pitch])
  p.screenshot(path='Desarrollo/calle'+str(i)+'.jpg',quality=92)
 b.close()
