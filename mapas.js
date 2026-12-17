// Desplazamientos en metros desde el centro de cada frente, vistos desde la vereda.
// Cuando no hay dirección comercial contrastada, se marca el frente proyectado.
const mapas=(()=>{
 const locales=[
 ['3665',-3.82,'Kiosco Milka'],['3665',0,'La Empanada','San Martín 493'],['3665',3.82,'Postres'],
 ['3567',0,'Teatro Mercedes Sosa','San Martín 479'],['4467',0,'Caja Popular de Ahorros','San Martín 469'],
 ['3726',0,'Jockey Club','San Martín'],['3726',5.49,'Jockey Gym','San Martín 451'],
 ['3318',-1.88,'Mc Kyo'],['3318',1.88,'Pago Fácil'],['3318',0,'Western Union',null,4.83],['3318',0,'YO Heladerías',null,7.61],
 ['3319',0,'Alianza Hiper Regalos'],['PH2',0,'Casapan'],
 ['3901',0,'Ramada Plaza','Laprida 35',4.78],['3326',0,'Café de Laprida'],
 ['4632',-3.26,'Kiosco Milka'],['4632',3.83,'By Papas','Laprida 15'],
 ['405956',0,'Farmacia del Pueblo','Laprida 3'],
 ['11192',3.95,'Diarios y revistas',null,2.48],
 ['10115',-5.39,'Movistar'],['10115',0,'Local de toldo rojo'],['10115',5.39,'Grido','24 de Septiembre 444'],
 ['10461',0,'Local de frente rosa'],['10460',0,'Armando',null,5.37],['10716',0,'Leno','24 de Septiembre 468',5.52],
 ['105290',-7.05,'La Pizzada','25 de Mayo 22'],['105290',1.21,'Óptica Galileo','25 de Mayo 22'],['105290',8.24,'Kiosco'],
 ['PH3139',0,'Galería comercial'],['9646',-2.81,'Paseo comercial'],['9646',3.32,'Local de toldo rojo'],
 ['PH7565',0,'Local de toldo rojo'],['PH3328',0,'Trattoria'],
 ['PH1B',-1.71,'Tuculandia'],['9494',0,'Local de los cuatro arcos'],
 ['11705',-2.02,'Check Point'],['11705',3.57,'Kiosco Milka'],['10056',0,'Naranja X','Congreso 32'],
 ['PH877',0,'Paseo de Compras'],['PH4324',0,'Colonial Congreso'],['PH4324',6.77,'Gimnasio',null,4.39],
 ['PH477',0,'Bar'],['9705',0,'Hotel'],['PH5698',0,'Regionales'],
 ['10258',0,'Artesanías'],['9591',0,'Artesanías'],['9590',0,'Artesanías'],
 ['9443',0,'Paco García','Congreso 102',6.98],['10223',0,'Paco García','Congreso 102',6.98],
 ['PH330',0,'Local con reja'],['10167',0,'Regionales Congreso']
 ].map(([id,offset,nombre,direccion,y=3.67])=>{
  const f=frentes.find(e=>e.id===id),[x,z]=f.a;
  const sentido='SWAC'.includes(f.s)?-1:1;
  const dx=(f.b[0]-x)*sentido/f.w,dz=(f.b[1]-z)*sentido/f.w;
  const centro=new V((x+f.b[0])/2+offset*dx,f.k==='feria'?1.15:y,(z+f.b[1])/2+offset*dz);
  const t=12.5*Math.PI/180,c=Math.cos(t),s=Math.sin(t);
  const lat=-26.8304363-(centro.x*s+centro.z*c)/110810;
  const lon=-65.2038438+(centro.x*c-centro.z*s)/99410;
  const query=direccion?[nombre,direccion,'San Miguel de Tucumán','Argentina'].join(', '):lat.toFixed(6)+','+lon.toFixed(6);
  const url='https://www.google.com/maps/search/?api=1&query='+encodeURIComponent(query);
  const titulo=nombre+' · '+(direccion||'Ubicación aproximada')+' · Google Maps ↗';
  return {f,centro,dx,dz,nombre,url,titulo}
 });
 // Las ochavas de San Lorenzo tienen sus propios enlaces de lugar.
 for(const [nombre,id,x,z,u,v] of [
  ['El Calafate','Bz97EiPBmnM3vUjV8',74.41,386.2,70.5,381.62],
  ['Yuyitos pal Mate','WvvCN7BifrWqrQm58',88.63,382.44,84.41,386.48]
 ]){
  const w=Math.hypot(u-x,v-z);
  locales.push({nombre,f:{w},centro:new V((x+u)/2,2.8,(z+v)/2),dx:(u-x)/w,dz:(v-z)/w,
   url:'https://maps.app.goo.gl/'+id,titulo:nombre+' · Google Maps ↗'})
 }
 const icono='<svg width="14" height="16" viewBox="0 0 20 24" fill="none" stroke="currentColor" stroke-width="1.9" aria-hidden="true"><path d="M10 22S2 13 2 9a8 8 0 1 1 16 0c0 4-8 13-8 13Z"/><circle cx="10" cy="9" r="2.8"/></svg>';
 function enlace(l){
  let a=document.createElement('a');a.href=l.url;a.target='_blank';a.rel='noopener noreferrer';
  a.setAttribute('aria-label',l.titulo);a.title=l.titulo;a.innerHTML=icono;return a
 }
 function visor(f){
  const capa=$('pines');capa.replaceChildren();
  // En la vista de cuadra, las cotas siguen siendo el acceso a cada fachada.
  if(!f.a)return;
  const usados=[];
  for(const l of locales.filter(l=>l.f===f)){
   let punto=l.centro.clone().project(cam);
   let x=(punto.x+1)*innerWidth/2,y=(1-punto.y)*innerHeight/2+24;
   x=Math.min(innerWidth-22,Math.max(22,x));y=Math.max(92,Math.min(innerHeight-184,y));
   while(usados.some(([u,v])=>Math.abs(x-u)<26&&Math.abs(y-v)<26))y-=28;
   usados.push([x,y]);
   const a=enlace(l);a.style.left=x+'px';a.style.top=y+'px';a.dataset.nombre=l.nombre+' ↗';
   capa.append(a)
  }
 }
 let actual=null;
 const aviso=$('mapaCerca');
 function mirar(){
  const p=cam.position,dir=cam.getWorldDirection(new V());
  let elegido=null,mejor=Infinity;
  for(const l of locales){
   let x=p.x-l.centro.x,z=p.z-l.centro.z;
   if(x*x+z*z>26*26)continue;
   const frente=z*l.dx-x*l.dz,angulo=dir.x*l.dz-dir.z*l.dx;
   if(frente<=0||angulo<.37)continue;
   const d=frente/angulo;
   if(d>26)continue;
   const lateral=(x+d*dir.x)*l.dx+(z+d*dir.z)*l.dz;
   let y=p.y+dir.y*d;
   if(Math.abs(lateral)>Math.min(l.f.w/2,4.6)||y<0||y>Math.max(5.8,l.centro.y+1.6))continue;
   let valor=lateral*lateral+(y-l.centro.y)**2*.46+d*.08;
   if(valor<mejor){mejor=valor;elegido=l}
  }
  if(elegido===actual)return;
  actual=elegido;aviso.hidden=!actual;aviso.replaceChildren();
  if(actual){
   let a=enlace(actual);a.append(actual.nombre+' · G ↗');aviso.append(a)
  }
 }
 function cerrar(){actual=null;aviso.hidden=true;aviso.replaceChildren()}
 addEventListener('keydown',e=>{
  if(e.code==='KeyG'&&!e.repeat&&!e.ctrlKey&&!e.metaKey&&!e.altKey&&mode==='run'&&actual){
   e.preventDefault();aviso.firstChild.click()
  }
 });
 aviso.addEventListener('click',e=>{if(e.target.closest('a')&&mode==='run')menu('pause')});
 return {visor,mirar,cerrar}
})();
