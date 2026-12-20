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
 equipar(armas[1]);apuntando=true;
 cam.position.set(0,100,0);cam.rotation.set(0,0,0);
 const blanco=mobs[0]||m;
 if(!mobs.includes(blanco))mobs.push(blanco);
 blanco.p.position.set(0,100,-100);
 const placa=new T.Mesh(new T.PlaneGeometry(2,2));
 blanco.p.rotation.set(0,0,0);blanco.p.scale.set(1,1,1);blanco.p.updateMatrixWorld(true);
 for(const distancia of [49.9,50,50.1]){
  placa.removeFromParent();placa.position.set(0,100,-distancia);placa.rotation.set(0,0,0);placa.scale.set(1,1,1);blanco.p.attach(placa);
  blanco.life=3;shoot();
  if(blanco.life!==(distancia<=50?2:3))throw Error("sniper a "+distancia+" m");
 }
 placa.removeFromParent();
 const marcas=()=>restosTiro.children.filter(o=>o.geometry===geometriaMarca);
 const resultados=[];
 for(const [nombre,x,y,z,sentido] of [
  ["Caja Popular", -25,18,-70,-1], ["Catedral",52,19,72,1]
 ]){
  const dir=new V(0,0,sentido);
  ray.set(new V(x,y,z),dir);
  const frente=paredCercana(25);
  if(!frente||Math.abs(frente.n.z)<.8)throw Error("No se encontro el frente de "+nombre);
  blanco.p.updateMatrixWorld(true);
  const cabeza=blanco.head.localToWorld(new V(0,.12,0));
  blanco.p.position.add(frente.p.clone().addScaledVector(dir,1.5).sub(cabeza));
  blanco.p.updateMatrixWorld(true);
  for(const distancia of [10,49.9,50,50.1]){
   cam.position.copy(frente.p).addScaledVector(dir,-distancia);
   cam.lookAt(frente.p);cam.updateMatrixWorld();ray.setFromCamera({x:0,y:0},cam);
   if(distancia===10&&!ray.intersectObject(blanco.p,true).some(h=>!h.object.isSprite&&h.distance>10&&h.distance<50))
    throw Error("El zombi no esta en la linea de tiro");
   const antes=marcas().length,vidaAntes=blanco.life;
   shoot();
   const ahora=marcas(),esperada=distancia<=50;
   if(ahora.length!==antes+Number(esperada)||blanco.life!==vidaAntes)
    throw Error(nombre+" a "+distancia+" m: marcas "+(ahora.length-antes)+", vida "+blanco.life);
   if(esperada){
    const ultima=ahora[ahora.length-1];
    if(ultima.position.distanceTo(frente.p.clone().addScaledVector(frente.n,.006))>.001||
       ultima.getWorldDirection(new V()).dot(frente.n)<.999)throw Error("Marca fuera de la fachada de "+nombre+" "+distancia+" "+ultima.position.toArray()+" vs "+frente.p.toArray());
   }
   resultados.push([nombre,distancia,ahora.length-antes,vidaAntes-blanco.life]);
  }
 }

 return [resultados,salida,superficies.length,vida,m.life,criticoHUD,restosTiro.children.filter(o=>o.geometry===geometriaMarca).length]
}"""))






