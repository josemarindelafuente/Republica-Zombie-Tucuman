from playwright.sync_api import sync_playwright
from pathlib import Path
with sync_playwright() as pw:
 b=pw.chromium.launch(channel='chrome',args=['--enable-unsafe-swiftshader'])
 p=b.new_page()
 p.on('pageerror',lambda e:print('ERROR',e))
 p.goto(Path('Republica-Zombie.html').resolve().as_uri())
 p.wait_for_function("typeof start==='function'",timeout=12000)
 print(p.evaluate("""()=>{
 start();mode='run';tool.visible=true;
 let salida=[];
 for(const a of armas){
 equipar(a);apuntando=true;firing=true;cd=0;update(.016);firing=false;
 for(let i=0;i<15;i++)update(.016);
 salida.push([a.id,energy,cam.fov,restosTiro.children.length])
 }
 const m=mobs[0];m.p.position.copy(cam.position);m.p.position.y=0;m.p.position.z-=4;
 yaw=pitch=patada=0;cam.lookAt(m.head.localToWorld(new V(0,.12,0)));let vida=m.life;shoot();
 if(vida-m.life!==3||!criticoHUD)throw Error("critico");
 cam.rotation.set(-1,0,0);shoot();
 if(!restosTiro.children.some(o=>o.geometry===geometriaMarca))throw Error("impacto");
 if(salida.some(([id,e,f],i)=>e!==armas[i].carga-1||Math.abs(f-perfilesTiro[id].zoom)>1))throw Error("arma");
 return [salida,superficies.length,vida,m.life,criticoHUD,restosTiro.children.filter(o=>o.geometry===geometriaMarca).length]
}"""))


