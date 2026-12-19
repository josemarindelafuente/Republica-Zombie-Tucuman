'use strict';

// Esquinas sur. Huellas y retiros de los padrones PH8470 y 11356 de Catastro.
// Las alturas en metros, los materiales y los detalles comerciales son estimados.
function construirCruceSanLorenzo(){
 const cal=0xf4e4c9,grafito=0x282e31,vidrio=0x364750;
 function volumen(vertices,alto,color){
  const planta=new T.Shape(vertices.map(([x,z])=>new T.Vector2(x,-z)));
  const geo=new T.ExtrudeGeometry(planta,{depth:alto,bevelEnabled:false});
  geo.rotateX(-PI/2);
  b(root,0,0,0,1,1,1,color,geo)
 }
 // Recorrer las fachadas en el sentido del frente deja +Z local hacia la calle.
 function cara(x,z,u,v){
  const f=group(root,(x+u)/2,0,(z+v)/2,Math.atan2(z-v,u-x));
  f.ancho=Math.hypot(u-x,v-z);
  return f
 }
 function banda(f,y,h,profundidad,color){
  b(f,0,y,profundidad/2-.02,f.ancho,h,profundidad,color)
 }
 function panaderia(f,n,entrada=false){
  const nogal=0x663a27,paso=f.ancho/n;
  banda(f,.25,.5,.17,grafito);
  banda(f,1.86,3.18,.09,0x352523);
  for(let i=0;i<n;i++){
   const x=(i-(n-1)/2)*paso;
   b(f,x,1.76,.11,paso-.13,2.99,.1,0x203236);
   b(f,x,2.97,.18,paso-.21,.1,.07,0xffcd7d,cube,0,bright);
   b(f,x,2.55,.19,paso,.08,.07,nogal);
   if(entrada&&i===1){
    b(f,x,1.35,.23,.08,2.56,.13,0xb78e60);
    for(const lado of [-1,1])b(f,x+lado*.19,1.28,.32,.05,.71,.056,cal)
   }else if(!entrada&&i%2===0){
    b(f,x,.86,.21,1.49,.11,.36,0x965331);
    b(f,x,.45,.17,.11,.81,.13,grafito);
    for(const lado of [-1,1]){
     b(f,x+lado*.82,.55,.19,.36,.89,.18,nogal);
     b(f,x+lado*.37,1.03,.21,.18,.21,.18,cal,round)
    }
    b(f,x,1.94,.18,.052,1.22,.05,0x966543)
   }else{
    b(f,x,.42,.19,paso-.16,.76,.22,nogal);
    for(const y of [.88,1.38]){
     b(f,x,y,.25,paso-.16,.082,.42,0xbc8752);
     for(let j=-2;j<=2;j++){
      b(f,x+j*paso*.166,y+.14,.27,paso*.139,.2,.25,j%2?0xcc8438:0xedb065,ball)
     }
    }
    b(f,x,2.49,.31,.026,.88,.026,grafito);
    b(f,x,2.08,.31,.48,.28,.48,0xdf9d58,cone);
    b(f,x,1.96,.31,.21,.14,.21,0xffe7af,ball,0,bright)
   }
   for(const lado of [-1,1])b(f,x+lado*(paso/2-.05),1.67,.2,.11,3.34,.22,grafito)
  }
  banda(f,3.57,.94,.39,0x442923);
  banda(f,4.11,.15,.72,0xc18648);
  banda(f,4.26,.2,.82,cal);
  if(entrada){
   sign(f,0,3.59,.4,5.64,.84,'EL CALAFATE','#40271f','#ffe2a0')
  }else{
   sign(f,0,3.59,.4,Math.min(8,f.ancho-.2),.79,'PANADERÍA  ·  CAFETERÍA','#40271f','#ffe2a0')
  }
 }
 volumen([[60.63,381.29],[70.5,381.62],[74.41,386.2],[74.57,404.23],[60.55,404.23]],4.34,stone);
 panaderia(cara(70.5,381.62,60.63,381.29),4);
 panaderia(cara(74.41,386.2,70.5,381.62),3,true);
 panaderia(cara(74.57,404.23,74.41,386.2),7);
 // El volumen superior vuela sobre la entrada ochavada.
 b(root,67.65,15.45,392.9,14.1,22.3,22.6,0xbf805b);
 b(root,62.66,27.86,387.59,4.03,2.55,12.48,stone);
 b(root,72.1,27.65,390.31,4.08,2.1,6.94,cal);
 function balcones(f,modulos){
  const ancho=f.ancho/modulos;
  for(let nivel=0;nivel<7;nivel++){
   const piso=4.33+nivel*3.16;
   banda(f,piso,.22,1.18,cal);
   banda(f,piso+.26,.32,1.13,0xb8a087);
   for(const h of [.55,1.11])b(f,0,piso+h,1.06,f.ancho,.065,.07,grafito);
   for(let j=0;j<modulos;j++){
    const x=(j-(modulos-1)/2)*ancho;
    b(f,x,piso+1.41,.04,ancho-.76,2.56,.14,cal);
    b(f,x,piso+1.4,.14,ancho-.98,2.38,.12,(j+nivel)%5===0?0x887562:vidrio);
    b(f,x,piso+1.4,.24,.081,2.45,.075,cal);
    const persiana=.21+((j*9+nivel*5)%7)*.19;
    b(f,x,piso+2.62-persiana/2,.25,ancho-.94,persiana,.1,0xbdafa1);
    for(let i=-4;i<=4;i++)b(f,x+i*ancho/9,piso+.8,1.06,.036,.65,.045,grafito);
    if((j+2*nivel)%4===0){
     b(f,x-.52,piso+.58,.79,1,.4,.35,red);
     b(f,x-.52,piso+.86,.79,1.15,.51,.48,0x4a6534,ball)
    }
   }
  }
  for(let i=0;i<=modulos;i++)b(f,i*ancho-f.ancho/2,15.4,.52,.21,22.2,1.08,stone);
  banda(f,26.62,.39,1.33,cal)
 }
 balcones(cara(74.7,381.6,60.6,381.6),4);
 balcones(cara(74.7,404.2,74.7,381.6),6);
 b(root,75.17,15.45,381.13,1.13,22.33,1.13,cal);

 // Casa de la esquina sureste, con zócalo de piedra, postigos y rejería.
 const salvia=0x375948,ocre=0xd4a26a;
 volumen([[84.41,386.48],[88.63,382.44],[98.61,382.94],[98.36,400.97],[84.48,401]],5.37,ocre);
 b(root,95.4,6.77,387.55,6.15,3.1,8.86,0xdeb885);
 function casa(f,n,entrada=false){
  const paso=f.ancho/n;
  banda(f,.35,.7,.18,0x8d715c);
  for(const y of [3.99,4.29,5.14,5.41])banda(f,y,.14,y===5.41?.42:.25,cal);
  for(let i=0;i<=n;i++){
   const x=paso*i-f.ancho/2;
   b(f,x,2.19,.13,.35,4.14,.31,cal);
   for(const y of [.45,3.67,3.9])b(f,x,y,.2,.51,.19,.39,stone)
  }
  for(let i=0;i<n;i++){
   const x=(i-(n-1)/2)*paso;
   const vano=entrada?2.47:1.48;
   b(f,x,2.33,.12,vano+.38,2.81,.19,cal);
   b(f,x,2.27,.23,vano,2.63,.09,0x182b2a);
   b(f,x,3.75,.25,vano+.6,.17,.42,cream);
   b(f,x,4.7,.11,.66,.66,.13,cal,cube,PI/4);
   b(f,x,4.7,.22,.4,.4,.11,red,cube,PI/4);
   if(entrada){
    for(const s of [-1,1]){
     b(f,x+s*.62,1.53,.3,1.2,3.06,.15,salvia);
     b(f,x+s*.62,1.87,.39,.98,1.8,.06,vidrio);
     b(f,x+s*.12,1.26,.46,.058,.49,.06,0xf3cf79);
     b(f,x+s*2.03,.43,.46,.8,.87,.8,red,cone,PI);
     for(let j=-2;j<=2;j++)b(f,x+s*2.03+j*.12,1.18,.46,.28,1.16,.35,j%2?0x547339:0x738349,ball,-j*.23)
    }
   }else{
    b(f,x,.89,.33,2.02,.15,.52,cal);
    for(const s of [-1,1]){
     b(f,x+s*.91,2.24,.31,.35,2.55,.14,salvia);
     for(let j=0;j<10;j++)b(f,x+s*.91,1.13+j*.24,.4,.34,.04,.068,0x223d32)
    }
    for(let j=-3;j<=3;j++)b(f,x+j*.19,2.22,.47,.038,2.56,.051,iron);
    for(const y of [1.3,2.72,3.26])b(f,x,y,.47,1.5,.062,.055,iron)
   }
  }
  if(entrada){
   sign(f,0,4.63,.34,5.38,.87,'YUYITOS PAL MATE','#214733','#ffe1ac');
   b(f,0,3.78,.73,5.71,.11,1.64,salvia).rotation.x=.22;
   b(f,0,3.5,1.51,5.71,.24,.085,salvia)
  }
 }
 casa(cara(98.61,382.94,88.63,382.44),3);
 casa(cara(88.63,382.44,84.41,386.48),1,true);
 casa(cara(84.41,386.48,84.48,401),4);
 for(const x of [93.85,96.8]){
  b(root,x,6.82,383.08,1.89,2.3,.19,cal);
  b(root,x,6.8,382.95,1.57,2.11,.13,salvia)
 }
 construirCierresSur()
}

function construirCierresSur(){
 ground(61.2,380,21.6,3.4,.033,'#a18d77',true);
 ground(93.8,380.82,16.8,3.8,.033,'#a18d77',true);
 for(const x of [75,84.2])ground(x,395,3.2,23,.036,'#ad9880',true);
 for(const lado of [-1,1]){
  const ochava=group(root,79.5+lado*6.3,.039,383.5,lado*PI/4);
  b(ochava,0,0,0,6.9,.009,2.81,0xb39a80);
  for(let j=-4;j<=4;j++)b(ochava,j*.74,.007,0,.017,.004,2.79,0x826b5b)
 }
 for(let i=0;i<8;i++)b(root,79.4,.049,370.8+i*1.51,4.8,.014,.63,cream);
 for(let i=0;i<6;i++)b(root,76.9+i*1.08,.051,387,.52,.02,3.2,cream);
 for(const x of [73.4,85.5])for(let i=0;i<4;i++){
  const u=x+(x<79?-1:1)*i*.89,z=383-i*.85;
  b(root,u,.39,z,.19,.78,.19,iron,round);
  b(root,u,.65,z,.2,.13,.2,0xf2b440,round);
  block(u,z,.22,.22,.78)
 }
 // El cruce queda libre. Los tres cierres están en los límites de circulación.
 function cierre(x,z,angulo,largo){
  const valla=group(root,x,0,z,angulo);
  const piezas=Math.ceil(largo/2.6),ancho=largo/piezas;
  for(let i=0;i<piezas;i++){
   const u=(i+.5)*ancho-largo/2;
   b(valla,u,.27,0,ancho-.04,.54,1.17,0x706966);
   b(valla,u,.94,0,ancho-.06,.94,.66,0x45413b);
   for(const s of [-1,1])b(valla,u+s*ancho*.24,.94,0,.44,.98,.69,0xe5a636,cube,-.48);
   b(valla,u,2.04,0,.12,1.38,.12,iron);
   b(valla,u,2.78,0,.26,.28,.26,0xff5828,round,0,bright)
  }
  for(const y of [1.65,2.48])b(valla,0,y,0,largo,.12,.15,iron);
  sign(valla,0,2.09,.13,4.42,.79,'CALLE CERRADA','#942417')
 }
 cierre(51.15,375.9,PI/2,15.1);
 cierre(97.85,376.42,-PI/2,13.24);
 cierre(79.53,398.86,PI,10.2)
}

// Plazoleta de Artesanos, OSM 109353552. Recodo adaptado al catastro
// y a la medianera sur del museo. Distribución interior interpretativa.
const feriaSur={fondo:4,oeste:34,frente:71.25,norte:307.8,recodo:325.3,sur:348.3,eje:331.75};
function construirFeriaSur(){
 const {fondo,oeste,frente,norte,recodo,sur,eje}=feriaSur;
 const madera=0x77432b,arena=0xe4c89e,cal=0xf1dfbd,forja=0x24312e;
 const centro=(frente+oeste)/2;
 ground((frente+fondo)/2,(norte+recodo)/2,frente-fondo,recodo-norte,.026,'#c7ad92',true);
 ground(centro,(recodo+sur)/2,frente-oeste,sur-recodo,.026,'#c7ad92',true);
 function muro(x,z,ancho,alto,angulo=0){
  const panel=group(root,x,0,z,angulo);
  b(panel,0,alto/2,0,ancho,alto,.36,cal);
  b(panel,0,.37,0,ancho,.74,.46,0xa67659);
  b(panel,0,alto,0,ancho,.18,.6,red);
  block(x,z,angulo ? .46 : ancho,angulo ? ancho : .46)
 }
 muro((fondo+73.6)/2,norte,73.6-fondo,4.45);
 muro(fondo,(norte+recodo)/2,recodo-norte,3.7,PI/2);
 muro((fondo+oeste)/2,recodo,oeste-fondo,3.25);
 muro(oeste,(recodo+sur)/2,sur-recodo,4.2,PI/2);
 block(centro,sur,frente-oeste,.46);
 for(const [z,inicio] of [[316,fondo],[eje,oeste],[341.3,oeste]]){
  for(const s of [-1,1])b(root,(frente+inicio)/2,.04,z+s*1.92,frente-inicio,.015,.17,0x8f5640)
 }
 // Cerco bajo y dos portones de hierro con las hojas abiertas.
 function cerco(inicio,fin){
  const largo=fin-inicio;
  const tramo=group(root,frente,0,(inicio+fin)/2,PI/2);
  block(frente,(inicio+fin)/2,.56,largo);
  b(tramo,0,.3,0,largo,.6,.38,cal);
  b(tramo,0,.62,0,largo,.11,.48,red);
  for(const y of [.77,1.81])b(tramo,0,y,0,largo,.06,.08,forja);
  for(let x=.12;x<largo;x+=.19){
   b(tramo,x-largo/2,1.31,0,.033,1.35,.04,forja);
   b(tramo,x-largo/2,2.02,0,.075,.18,.075,forja,cone)
  }
  const n=Math.ceil(largo/3.8);
  for(let i=1;i<n;i++){
   const x=i*largo/n-largo/2;
   b(tramo,x,1.13,0,.39,2.26,.47,cal);
   b(tramo,x,2.25,0,.54,.17,.62,red)
  }
 }
 cerco(norte,313);cerco(319,eje-2.75);cerco(eje+2.75,sur);
 for(const z of [316,eje]){
  const puerta=group(root,frente,0,z,PI/2);
  const mitad=z===316?3:2.75;
  for(const s of [-1,1]){
   const x=s*mitad;
   b(puerta,x,1.62,0,.66,3.24,.69,cal);
   for(const y of [.29,2.94,3.23])b(puerta,x,y,0,.83,.19,.84,y===2.94?arena:red);
   b(puerta,x,3.47,0,.38,.39,.38,0xffe7af,ball,0,bright);
   b(puerta,x,3.71,0,.47,.16,.47,forja,cone);
   for(let j=0;j<13;j++)b(puerta,x,1.14,-.38-j*.17,.05,2.24,.045,forja);
   for(const y of [.18,1,2.15])b(puerta,x,y,-1.43,.09,.09,2.31,forja);
   block(frente-1.1,z+x,3,.72)
  }
  b(puerta,0,3.29,0,mitad*2,.18,.23,forja);
  if(z===eje){
   b(puerta,0,3.34,.43,5.48,1.06,.23,madera);
   sign(puerta,0,3.34,.56,5.28,.94,'FERIA PLAZA SUR','#224a41','#ffe4a6');
   sign(puerta,0,2.62,.14,3.58,.43,'ARTESANÍAS   ·   161','#753f2d')
  }else sign(puerta,0,3.26,.51,5.59,.74,'PASEO DE LOS ARTESANOS','#224a41')
 }
 // La sombra dinámica de la plaza principal no alcanza esta cuadra.
 const sombra=texture(512,512,(c,w,h)=>{
  const gradiente=c.createRadialGradient(w/2,h/2,0,w/2,h/2,w/2);
  gradiente.addColorStop(0,'#271a18aa');gradiente.addColorStop(.62,'#271a185f');
  gradiente.addColorStop(1,'#271a1800');
  c.fillStyle=gradiente;c.fillRect(0,0,w,h);
  c.globalCompositeOperation='destination-out';
  for(let j=0;j<470;j++){
   c.beginPath();
   c.ellipse(256+211*Math.sin(j*1.47),256+210*Math.cos(j*.81),3+j%9,3+j%5,j,0,2*PI);
   c.fillStyle='#0004';c.fill()
  }
 });
 const copa=new T.PlaneGeometry();
 const penumbra=new T.MeshBasicMaterial({map:sombra,transparent:true,depthWrite:false});
 function cantero(x,z,ancho,profundidad){
  b(root,x,.19,z,ancho,.33,profundidad,0xad7150);
  b(root,x,.38,z,ancho+.1,.09,profundidad+.1,cream);
  b(root,x,.45,z,ancho-.42,.12,profundidad-.42,0x606935);
  block(x,z,ancho,profundidad);
  tree(x,z,false);
  b(root,x+1,.056,z+1.5,13,11,1,0xffffff,copa,0,penumbra).rotation.x=-PI/2;
  for(let j=0;j<14;j++){
   const a=j*PI/7;
   const u=x+(ancho/2-.75)*Math.cos(a),v=z+(profundidad/2-.68)*Math.sin(a);
   b(root,u,.65,v,1,.67,.83,j%2?0x475c32:0x798044,ball);
   b(root,u,.96,v,.39,.22,.34,j%3?0xc44940:0xe69936,ball)
  }
 }
 function banco(x,z,giro){
  const asiento=group(root,x,0,z,giro);
  for(const s of [-1,1])b(asiento,s*.93,.34,0,.19,.66,.58,forja);
  for(let j=0;j<4;j++){
   b(asiento,0,.54,j*.16-.25,2.56,.1,.14,madera);
   b(asiento,0,.68+j*.14,-.31,2.56,.12,.09,madera)
  }
  block(x,z,2.56,.74)
 }
 for(const x of [12,22,32,43,54,64]){
  cantero(x,310.8,6.4,3.6);
  banco(x,313.2,0);
  if(x<40)cantero(x,322.25,6.4,3.3)
 }
 for(const x of [40,51,62]){
  cantero(x,345.6,6.1,3.1);
  banco(x,343.38,PI);
  cantero(x,322.4,3.25,3.2)
 }
 for(const x of [15,29,47,58,67])lamp(x,319);
 for(const x of [45,52,67])lamp(x,339.8);
 for(let i=0;i<4;i++){
  const z=310.3+i*3.95;
  const nicho=group(root,fondo+.25,0,z,PI/2);
  arch(nicho,0,.45,0,2.55,2.94,0xba8362);
  b(nicho,0,.61,.62,1.3,1.22,1.21,stone);
  b(nicho,0,1.26,.62,1.48,.14,1.38,cream);
  b(nicho,0,1.95,.62,.91,1.27,.91,red,ball);
  b(nicho,0,2.51,.62,.51,.33,.51,red,cone);
  block(fondo+.81,z,1.55,1.51)
 }
 // Remate del eje de la feria: tres nichos con cerámicas y guardas de ladrillo.
 const remate=group(root,oeste+.28,0,eje,PI/2);
 for(const x of [-2.3,0,2.3]){
  arch(remate,x,.59,0,1.89,3.04,0x81553d);
  b(remate,x,.8,.27,1.79,.38,.6,arena);
  b(remate,x,1.54,.33,.88,1.17,.65,x===0?0xc08241:0x2f6c68,ball);
  b(remate,x,1.98,.33,.54,.49,.41,red,cone);
  b(remate,x,2.22,.33,.59,.1,.48,arena,round)
 }
 block(oeste+.5,eje,1.14,6.62);

 // Carpas independientes y pasos transversales entre las hileras.
 const techo=new T.CylinderGeometry(.095,.7071,1,4).rotateY(PI/4);
 const centrosPuestos=[39.5,43.5,47.5,51.5,57.5,61.5,65.5,58];
 for(const x of [39.5,47.5,57.5,65.5]){
  for(const lado of [-1,1]){
   b(root,x,3.12,eje+lado*1.925,.025,.025,3.89,forja).rotation.x=-lado*.155
  }
  for(let j=-4;j<=4;j++){
   const y=2.82+Math.abs(j)*.089;
   b(root,x,y-.065,eje+j*.57,.053,.13,.053,forja);
   b(root,x,y-.17,eje+j*.57,.155,.2,.155,0xffdf9e,ball,0,bright)
  }
 }
 const rubros=['TEJIDOS','LIBROS','ALFARERÍA','PONCHOS','PLANTAS','DULCES REGIONALES','MATES'];
 const colores=[0x267b7a,0xb04432,0xd6a044,0x6b546e,0x4d7044];
 const carteles=rubros.map(rubro=>new T.MeshBasicMaterial({map:texture(512,96,c=>{
  c.fillStyle='#573726';c.fillRect(0,0,512,96);
  c.fillStyle='#f7e6b9';c.font='bold 52px Georgia';c.textAlign='center';
  c.fillText(rubro,256,66,482)
 })}));
 const tablero=new T.PlaneGeometry();
 for(const lado of [-1,1]){
  for(const [i,px] of centrosPuestos.entries()){
   const pz=i===7?eje+lado*9.1:eje+lado*3.85;
   const puesto=group(root,px,0,pz,lado>0?PI:0);
   const estilo=(i+(lado>0?2:0))%rubros.length,color=colores[estilo%5];
   block(px,pz,3.82,3.05);
   b(puesto,0,1.26,-1.28,3.82,2.5,.1,madera);
   b(puesto,0,.51,1.03,3.68,.94,.76,color);
   b(puesto,0,1.01,1.03,3.82,.09,.87,madera);
   const lona=[0xe0d4b9,0xbba983,0x59736d,0xe2cfac][(i+lado+1)%4];
   b(puesto,0,3.14,0,3.94,.84,3.59,lona,techo);
   b(puesto,0,2.62,0,3.95,.24,3.59,lona);
   for(const s of [-1,1]){
    for(const t of [-1,1])b(puesto,s*1.84,1.38,t*1.46,.067,2.76,.067,forja,round);
    b(puesto,s*1.48,2.24,1.22,.09,.71,.09,forja,round);
    b(puesto,s*1.48,2.02,1.22,.36,.24,.36,arena,cone);
    b(puesto,s*1.48,1.88,1.22,.2,.25,.2,0xffdc88,ball,0,bright)
   }
   b(puesto,0,2.49,1.81,2.71,.43,1,0xffffff,tablero,0,carteles[estilo]);
   for(const altura of [.86,1.56,2.26])b(puesto,0,altura,-.94,3.82,.09,.54,arena);
   if(estilo===0||estilo===3){
    // Tapices con guardas tejidas en el frente del mostrador.
    for(const ladoPaño of [-1,1]){
     const paño=group(puesto,ladoPaño*.93,0,1.43);
     b(paño,0,.54,0,1.62,.86,.035,arena);
     for(const y of [.21,.87])b(paño,0,y,.03,1.62,.07,.03,color);
     for(let n=-1;n<=1;n++){
      b(paño,n*.5,.54,.04,.33,.33,.02,color,cube,PI/4);
      b(paño,n*.5,.54,.06,.17,.17,.02,arena,cube,PI/4)
     }
    }
   }
   for(let j=-2;j<=2;j++){
    const x=j*.68,tono=colores[(estilo+j+3)%5];
    b(puesto,x,1.9,-1.1,.59,.58,.08,tono);
    b(puesto,x,1.21,-1.1,.54,.53,.08,cream);
    if(estilo===0||estilo===3){
     // Paños plegados con guardas.
     for(let k=0;k<4;k++)b(puesto,x,1.1+k*.1,1.03,.63,.1,.66,k%2?tono:arena);
     b(puesto,x,1.46,1.03,.13,.02,.67,red)
    }else if(estilo===1){
     for(let k=-1;k<=1;k++)b(puesto,x+k*.16,1.3,1,.14,.55+.1*k,.36,k?tono:cream)
    }else if(estilo===5){
     for(let k=0;k<2;k++){
      b(puesto,x,1.22,1+k*.32,.29,.32,.29,k?0xb1702c:0x743725,round);
      b(puesto,x,1.24,1+k*.32,.3,.11,.3,arena,round);
      b(puesto,x,1.41,1+k*.32,.3,.06,.3,0xd69e59,round)
     }
    }else if(estilo===6){
     b(puesto,x,1.24,1,.36,.4,.36,0x724626,ball);
     b(puesto,x,1.42,1,.28,.08,.28,0xb4ae90,round);
     b(puesto,x+.06,1.61,1,.035,.47,.035,0xc5c3a6,round,-.33)
    }else{
     b(puesto,x,1.23,1,.45,.38,.45,red,cone,PI);
     b(puesto,x,1.44,1,.48,.08,.48,stone,round);
     if(estilo===4)b(puesto,x,1.62,1,.54,.5,.49,0x538143,ball)
    }
   }
  }
 }
}

// Los Congresales, Congreso 180. La línea de fachada se retira unos cinco metros.
function construirTribunal(){
 const tribunal=group(root,90.05,0,346.75,-PI/2);
 const piedra=0xd8c6ab,vidrio=0x244453,bronce=0x80623e;
 ground(87,346.75,6.2,15.1,.018,'#9d9588',true);
 b(tribunal,0,14,-9.1,14.96,28,18.2,piedra);
 for(let piso=0;piso<7;piso++){
  const y=5.93+piso*3.29;
  b(tribunal,0,y,.08,14.33,2.77,.24,vidrio);
  for(let i=-5;i<=5;i++){
   const x=i*1.27;
   b(tribunal,x,y,.22,1.21,2.52,.06,(i+piso)%4===0?0x60757d:0x344f5d);
   b(tribunal,x,y-.52,.29,1.24,.08,.12,iron);
   b(tribunal,x+.63,y,.32,.09,2.78,.35,bronce)
  }
  b(tribunal,0,y+1.55,.37,15,.43,1.08,piedra);
  b(tribunal,0,y+1.27,.59,14.98,.09,.58,0x776552)
 }
 for(const x of [-7.23,-3.18,3.18,7.23])b(tribunal,x,16,.58,.4,23.9,.96,cream);
 b(tribunal,0,28,.35,15.12,.57,1.82,cream);
 b(tribunal,0,28.88,-6,8.6,2.12,5.2,stone);
 b(tribunal,0,2.14,.18,14.9,4.28,.38,0x524a42);
 for(let i=-3;i<=3;i++){
  b(tribunal,i*1.87,1.97,.42,1.78,3.57,.14,vidrio);
  b(tribunal,i*1.87,1.97,.51,.08,3.57,.12,bronce)
 }
 for(const lado of [-1,1]){
  b(tribunal,4.26*lado,2,2.8,.55,4,.65,piedra);
  b(tribunal,lado*.16,1.48,.67,.07,.86,.16,cream);
  b(tribunal,6.08*lado,.47,3.27,2.17,.9,3.6,stone);
  for(let j=0;j<4;j++)b(tribunal,6.08*lado,1.05,2+j*.82,1.92,1.13,1.31,0x405833,ball)
 }
 for(let i=0;i<4;i++)b(tribunal,0,.07+i*.13,1.96-i*.2,7.65,.14,3.22-i*.4,piedra);
 b(tribunal,0,3.96,2.04,11,.41,4.1,0x393939);
 sign(tribunal,0,4.14,4.13,10.85,.95,'TRIBUNAL DE CUENTAS','#33383a','#ffe6ac');
 sign(tribunal,0,3.35,.61,5.3,.47,'PROVINCIA DE TUCUMÁN','#383737');
 b(tribunal,-3.05,5.73,3.14,.072,5.9,.072,iron,round);
 for(let j=-1;j<=1;j++)b(tribunal,-2.04,7.82+j*.42,3.16,2.04,.42,.07,j?0x7cc7ec:cream);
 b(tribunal,-2.04,7.82,3.22,.3,.3,.08,0xe5b441,ball)
}

function construirPlazaTematica(){
 const cal=0xffedcd,arcilla=0xb96642;
 ground(50,358.45,43,20.1,.014,'#c8ac89',true);
 ground(50,369.28,43,1.55,.017,'#ae957d',true);
 b(root,49,.031,366.75,39,.024,3.08,0x57663c);
 b(root,29,3.5,358.35,.6,7,20.5,cal);
 b(root,50.24,2.6,348.39,42.5,5.2,.44,cal);
 b(root,50.24,5.23,348.39,42.5,.22,.82,arcilla);
 // Escenario escalonado y galería de arcos sobre el muro del fondo.
 for(let i=0;i<5;i++)b(root,33-i*.47,.11+i*.22,358.6,7.4-i*.94,.22,13.8,stone);
 const galeria=group(root,30.5,0,358.5,PI/2);
 for(let i=-2;i<=2;i++)arch(galeria,i*3.52,1,0,2.68,3.84,0x523e31);
 for(let i=-3;i<3;i++)column(galeria,(i+.5)*3.52,.1,.76,5.96,.45);
 b(galeria,0,6.04,.1,19.78,.35,3.47,arcilla);
 for(const [x,fecha] of [[42,'1810'],[51,'1812'],[60,'1816']]){
  b(root,x,2.37,348.67,7.4,3.98,.19,arcilla);
  sign(root,x,3.11,348.8,3.46,1.1,fecha,'#8b402e');
  for(let j=-3;j<=3;j++)b(root,x+j*.84,1.46,348.86,.71,1.1+.57*Math.cos(j*2),.24,stone)
 }
 for(const x of [32,39,48,57,64]){
  b(root,x,.21,366.65,4.9,.4,2.48,stone);
  b(root,x,.45,366.65,4.63,.15,2.24,0x536234);
  tree(x,366.65,false)
 }
 for(const x of [38,52,66])lamp(x,350.2);
 // El cerco gira en la ochava de Congreso y San Lorenzo.
 function reja(x,z,u,v){
  const largo=Math.hypot(u-x,v-z);
  const tramo=group(root,(x+u)/2,0,(z+v)/2,Math.atan2(z-v,u-x));
  b(tramo,0,.2,0,largo,.4,.36,stone);
  for(const y of [.43,2.31,2.58])b(tramo,0,y,0,largo,.075,.1,iron);
  const cantidad=Math.ceil(largo/.246);
  for(let i=0;i<cantidad;i++){
   const t=(i+.5)*largo/cantidad-largo/2;
   b(tramo,t,1.37,0,.041,2.74,.05,iron);
   b(tramo,t,2.78,0,.096,.18,.096,iron,cone)
  }
  const modulos=Math.ceil(largo/4);
  for(let i=0;i<=modulos;i++){
   const t=i*largo/modulos-largo/2;
   b(tramo,t,1.48,0,.4,2.96,.4,cal);
   b(tramo,t,2.99,0,.56,.19,.56,stone);
   b(tramo,t,3.23,0,.32,.42,.32,cal,ball)
  }
 }
 reja(71.5,348.4,71.5,365);
 reja(67.5,368.5,29,368.5);
 block(71.5,356.7,.4,17);
 block(48.25,368.5,38.9,.4);
 block(48,366.85,37.2,3);

 // Los pilares extremos de las dos rejas sirven de bisagras en la ochava.
 const ancho=Math.hypot(4,3.5),angulo=Math.atan2(3.5,4);
 const dintel=group(root,69.5,0,366.75,angulo);
 b(dintel,0,3.05,0,ancho,.22,.37,iron);
 sign(dintel,0,3.27,.23,ancho-.3,.8,'PLAZA TEMÁTICA','#323c35','#ffe9bd');
 // Las hojas se animan por separado de las mallas estáticas del barrio.
 const porton=group(scene,69.5,0,366.75,angulo);
 for(const lado of [-1,1]){
  const bisagra=group(porton,lado*ancho/2,0,0);
  const hoja=group(bisagra,-lado*ancho/4,0,0);
  for(const y of [.43,2.31,2.58])part(hoja,0,y,0,ancho/2,.075,.1,iron);
  for(let j=-5;j<=5;j++){
   const x=j*ancho/22;
   part(hoja,x,1.37,0,.046,2.74,.05,iron);
   part(hoja,x,2.78,0,.096,.18,.096,iron,cone)
  }
  part(hoja,-lado*(ancho/4-.05),1.4,0,.1,2.8,.11,iron);
  if(lado===1)sign(hoja,0,1.42,.12,2.14,.54,'PELIGRO','#922c1c')
 }
 return porton
}

// Casa Histórica. Planta interpretativa según el esquema de AyC 367, pág. 34.
// El eje del zaguán atraviesa los tres patios hasta el mástil.
const casaHistorica={norte:277.65,sur:307.35,frente:73.5,fondo:-19,eje:291.67,mastil:-12,limiteJura:289.65,puertaJura:288};
function construirCasaHistorica(){
 const {norte,sur,frente,fondo,eje,mastil}=casaHistorica;
 const cal=0xfffaf0,madera=0x593422,azul=0x17549a,teja=0xa24f32,bronce=0x886442;
 const centro=(norte+sur)/2;
 const muros=[];
 ground((frente+fondo)/2,centro,frente-fondo,sur-norte,.045,'#b77c56',true);
 function sombraInterior(x,z,w,d,opacidad){
  const material=new T.MeshBasicMaterial({transparent:true,opacity:opacidad,depthWrite:false});
  b(root,x,.084,z,w,.006,d,0x291613,cube,0,material)
 }
 // Cada tramo comparte geometría, colisión y trazo del minimapa.
 function muro(x,z,ancho,largo){
  block(x,z,ancho,largo);
  muros.push('M'+(x-ancho/2)+' '+(z-largo/2)+'h'+ancho+'v'+largo+'h-'+ancho+'Z');
  b(root,x,2.2,z,ancho,4.4,largo,cal);
  b(root,x,.33,z,ancho+.04,.66,largo+.04,0xe3d9c9);
  b(root,x,4.38,z,ancho+.18,.15,largo+.18,teja)
 }
 // Pasos abovedados en el eje del zaguán. La luz libre conserva los 2,60 m.
 const dintel=new T.Shape();
 dintel.moveTo(-1.3,0);dintel.absarc(0,0,1.3,PI,0,true);
 dintel.lineTo(1.3,1.78);dintel.lineTo(-1.3,1.78);dintel.closePath();
 const arcoPaso=new T.ExtrudeGeometry(dintel,{depth:.415,bevelEnabled:false});
 function farol(p,x,y,z){
  b(p,x,y+.21,z,.04,.52,.04,iron);
  b(p,x,y-.16,z,.22,.34,.22,0xffda88,round,0,bright);
  for(const a of [-1,1])for(const c of [-1,1])b(p,x+.105*a,y-.16,z+.105*c,.021,.36,.021,iron);
  b(p,x,y+.09,z,.41,.19,.41,iron,cone);
  b(p,x,y-.37,z,.32,.08,.32,iron,round)
 }
 function ventanaColonial(p,x){
  b(p,x,2.08,.236,1.34,1.99,.064,0x253137);
  for(const lado of [-1,1]){
   b(p,x+lado*.32,2.08,.28,.58,1.88,.05,azul);
   for(const y of [1.62,2.55])b(p,x+lado*.32,y,.32,.47,.77,.055,0x193b62)
  }
  for(let i=-4;i<=4;i++)b(p,x+i*.15,2.06,.42,.028,2,.04,iron);
  for(const y of [1.27,2.13,2.92])b(p,x,y,.42,1.44,.043,.06,iron);
  b(p,x,1.02,.34,1.68,.126,.59,cal);
  b(p,x,.85,.32,.86,.32,.31,cal,cone).rotation.z=PI;
  for(let i=-5;i<=5;i++)b(p,x+i*.15,3.22-i*i*.005,.34,.17,.12,.49,cal,cube,-.067*i)
 }
 function alero(p,largo){
  for(const y of [4.08,4.22])b(p,0,y,.24,largo,.089,.18,cal);
  b(p,0,4.68,-.87,largo,.19,3.06,teja).rotation.x=.233;
  b(p,0,4.34,.08,largo,.21,.49,cal);
  const n=Math.ceil(largo/.225);
  for(let j=0;j<n;j++){
   const u=((j+.5)/n-.5)*largo;
   b(p,u,4.76,-.87,.225,3.08,.198,[0x98593d,0x894636,0x95533f,0xad6446][j%4],round).rotation.x=1.338
  }
 }
 function banco(p,x,z){
  b(p,x,.53,z,2.22,.105,.48,madera);
  for(const y of [.86,1.14])b(p,x,y,z-.19,2.21,.17,.073,madera);
  for(const s of [-1,1]){
   b(p,x+.91*s,.62,z-.19,.091,1.23,.091,madera);
   b(p,x+.91*s,.29,z+.18,.091,.58,.091,madera)
  }
 }
 function pared(fijo,inicio,fin,puertas=[],giro=false){
  function tramo(a,c){
   if(c<=a)return;
   if(giro)muro((a+c)/2,fijo,c-a,.4);
   else muro(fijo,(a+c)/2,.4,c-a)
  }
  let borde=inicio;
  for(const u of puertas){
   tramo(borde,u-1.3);
   const marco=giro?group(root,u,0,fijo):group(root,fijo,0,u,PI/2);
   if(!giro&&u===eje){
    b(marco,0,2.62,-.2075,1,1,1,cal,arcoPaso);
    borde=u+1.3;
    continue
   }
   b(marco,0,3.81,0,2.6,1.18,.4,cal);
   b(marco,0,3.19,0,2.87,.2,.53,madera);
   for(const s of [-1,1]){
    b(marco,s*1.26,1.58,0,.12,3.16,.49,azul);
    b(marco,s*1.84,1.57,.27,1.08,3.08,.12,azul);
    for(const y of [.6,1.55,2.51])b(marco,s*1.84,y,.344,.83,.76,.04,0x193e67)
   }
   borde=u+1.3
  }
  tramo(borde,fin)
 }
 function cubierta(x,z,ancho,largo){
  sombraInterior(x,z,ancho,largo,.24);
  b(root,x,4.27,z,ancho,.22,largo,madera);
  b(root,x,4.46,z,ancho+.16,.18,largo+.16,teja);
  for(let u=.6;u<ancho;u+=1.24)b(root,x-ancho/2+u,4.1,z,.15,.2,largo,0x482918)
 }
 function galeria(x,z,largo,giro=false){
  sombraInterior(x,z,giro?2.84:largo,giro?largo:2.84,.17);
  const ala=group(root,x,0,z,giro?PI/2:0);
  b(ala,0,3.75,0,largo,.19,2.84,madera);
  b(ala,0,3.9,0,largo,.14,2.96,teja);
  for(let u=.16;u<largo;u+=.69)b(ala,u-largo/2,3.59,0,.113,.14,2.96,madera);
  for(const lado of [-1,1])farol(ala,lado*largo*.214,3.19,0);
  const n=Math.ceil(largo/3.8);
  for(let i=0;i<=n;i++){
   const u=largo*(i/n-.5);
   if(giro&&Math.abs(z-u-eje)<1.4)continue;

   b(ala,u,1.85,0,.2,3.7,.2,madera);
   b(ala,u,.28,0,.36,.56,.36,stone);
   b(ala,u,3.48,0,.8,.24,.31,madera);
   for(const s of [-1,1])b(ala,u+s*.32,3.29,0,.14,.92,.17,madera,cube,-s*.77);
   block(giro?x:x+u,giro?z-u:z,.32,.32)
  }
  for(let i=.14;i<largo;i+=.26)b(ala,i-largo/2,3.99,0,.23,3,.16,i%1<.5?teja:0xb6603e,round).rotation.x=PI/2
 }
 for(const z of [norte,sur])pared(z,fondo,frente,[],true);
 pared(fondo,norte,sur);
 for(const s of [-1,1]){
  const borde=eje+s*1.32;
  block(73.36,(borde+(s<0?norte:sur))/2,1.05,Math.abs(borde-(s<0?norte:sur)));
  block(69.65,borde,7.5,.22);
  b(root,69.68,2.21,borde,7.42,4.42,.16,cal)
 }
 cubierta(69.5,centro,7,29.7);
 // Salas del frente y pabellón de fondo con vitrinas y paneles de época.
 for(const [x,z,tema] of [[69.7,279,'EL VIRREINATO'],[69.7,306,'TUCUMÁN EN 1816'],[12.5,279,'EL CONGRESO'],[12.5,306,'LA INDEPENDENCIA']]){
  const sala=group(root,x,0,z,z>centro?PI:0);
  sign(sala,0,3,0,3.52,.55,tema,'#543323');
  for(let i=-1;i<=1;i++){
   b(sala,i*1.22,1.74,0,1.12,1.54,.12,madera);
   b(sala,i*1.22,1.74,.07,.98,1.41,.04,cream);
   for(let j=0;j<10;j++)b(sala,i*1.22,2.22-j*.11,.1,.63+.11*Math.sin(j+i),.025,.01,bronce)
  }
  b(sala,0,.56,1.24,3.72,1.12,1.13,madera);
  b(sala,0,1.15,1.24,3.81,.08,1.22,bronce);
  for(const s of [-1,1])b(sala,s*.62,1.2,1.24,1.1,.03,.84,cream).rotation.y=s*.09;
  block(x,z+(z>centro?-1.24:1.24),3.81,1.22)
 }
 pared(66,norte,sur,[285,eje,300]);
 // Pabellones del primer y segundo patio, con salas comunicadas.
 for(const [a,c] of [[45,66],[15,38]]){
  const medio=(a+c)/2;
  for(const s of [-1,1]){
   const z=centro+s*9.6;
   pared(z,a,c,[(a+medio)/2,(medio+c)/2],true);
   pared(medio,Math.min(z,z+s*5.25),Math.max(z,z+s*5.25));
   cubierta(medio,z+s*2.63,c-a,5.26);
   const fachada=group(root,medio,0,z,s<0?0:PI);
   alero(fachada,c-a);
   farol(fachada,0,3.21,.53);
   for(const j of [-1,1])ventanaColonial(fachada,j*2.18);
   if(a===15)galeria(medio,z-s*1.42,c-a);
   for(const x of [(a+medio)/2,(medio+c)/2]){
    const sala=group(root,x,0,z+s*4.83,s>0?PI:0);
    b(sala,2.44,1.78,0,1.8,2.07,.13,madera);
    b(sala,2.44,1.78,.08,1.55,1.84,.08,azul);
    for(let i=0;i<7;i++)b(sala,1.8+i*.21,1.78,.15,.038,1.85,.06,iron);
    b(sala,0,1.83,0,2.65,1.9,.12,bronce);
    b(sala,0,1.83,.08,2.47,1.72,.06,cream);
    for(let i=0;i<8;i++)b(sala,0,2.35-i*.15,.125,1.55+.4*Math.sin(i),.032,.01,madera);
    b(sala,0,.56,1.1,2.62,1.04,.8,madera);
    b(sala,0,1.11,1.1,2.72,.08,.88,bronce);
    b(sala,0,1.16,1.1,1.28,.03,.62,cream);
    block(x,z+s*3.73,2.72,.88)
   }
  }
  for(const x of [a,c]){
   const fin=group(root,x,0,centro,x===a?PI/2:-PI/2);
   alero(fin,19.2);
   farol(fin,x===a?-2.89:3.5,3.14,.54)
  }
  if(a===15){
   galeria(a+1.44,centro,16.3,true);
   banco(root,22.5,283.49);
   banco(group(root,22.5,0,301.47,PI),0,0)
  }
 }
 // Al entrar desde Congreso se mira al oeste. La derecha corresponde al norte.
 const {puertaJura,limiteJura}=casaHistorica;
 for(const x of [38,45])pared(x,norte,sur,[puertaJura,eje,297,303]);
 for(const z of [limiteJura,293.7,300])pared(z,38,45,[41.5],true);
 cubierta(41.5,centro,7,29.7);
 function placa(x,z,texto,ancho=3.7){
  // Placas junto a cada paso, sin cubrir las bóvedas.
  const cartel=sign(root,x+.28,1.81,z-1.75,ancho*.182,.17,texto,'#392b20','#ffe2a4');
  cartel.rotation.y=PI/2;cartel.scale.z=.022
 }
 farol(root,69.36,3.54,eje);
 placa(45.24,puertaJura,'SALÓN DE LA JURA',3.55);
 placa(45.24,eje,'PATIO DEL ALJIBE',3.3);
 placa(38.24,eje,'PATIO DEL ALJIBE');
 placa(66.24,eje,'PRIMER PATIO');
 for(const x of [10,15])pared(x,norte,sur,[284,eje,300]);
 for(const z of [289.65,293.7])pared(z,10,15,[],true);
 cubierta(12.5,centro,5,29.7);
 placa(15.24,eje,'PATIO DE HOMENAJES',4.5);
 // Mesa de sesiones, sillones altos y candil de brazos.
 function silla(x,z,angulo){
  const asiento=group(root,x,0,z,angulo);
  b(asiento,0,.53,0,.58,.12,.54,madera);
  b(asiento,0,1,-.24,.57,.92,.1,madera);
  b(asiento,0,1.1,-.18,.43,.58,.04,0x893b29);
  for(const s of [-1,1])for(const t of [-1,1])b(asiento,s*.22,.26,t*.2,.07,.52,.07,madera);
  block(x,z,.56,.56)
 }
 const mesaZ=norte+3.9;
 b(root,41.5,.91,mesaZ,3.65,.18,1.36,madera);
 b(root,41.5,1.02,mesaZ,1.7,.04,1.1,0x37533b);
 b(root,41.5,1.06,mesaZ,.68,.03,.51,cream);
 for(const s of [-1,1]){
  for(const t of [-1,1])b(root,41.5+s*1.58,.45,mesaZ+t*.5,.17,.9,.17,madera,round);
  for(let i=0;i<5;i++)silla(41.5+s*2.65,mesaZ+1.45+i*.83,-s*PI/2)
 }
 block(41.5,mesaZ,3.65,1.36);
 for(const x of [39.4,43.6]){
  const bandera=group(root,x,0,norte+1.1);
  b(bandera,0,1.68,0,.07,3.36,.07,bronce,round);
  b(bandera,0,3.4,0,.14,.23,.14,bronce,ball);
  for(let i=-1;i<=1;i++)b(bandera,i*.18,2.03,.07,.21,2.32,.1,i?0x78bce2:cal,cube,i*.06);
  b(bandera,0,.14,0,.6,.28,.6,madera,round);
  block(x,norte+1.1,.6,.6)
 }
 for(const x of [40.36,41.5,42.64])silla(x,mesaZ-1.45,0);
 b(root,41.5,3.63,285,.06,1.2,.06,bronce,round);
 for(let i=0;i<8;i++){
  const brazo=group(root,41.5,3.05,285,i*PI/4);
  b(brazo,.34,0,0,.74,.055,.055,bronce);
  b(brazo,.7,.16,0,.07,.29,.07,cream,round);
  b(brazo,.7,.34,0,.095,.17,.095,0xffcb64,ball,0,bright)
 }
 const pasto=texture(512,512,(ctx,w,h)=>{
  ctx.fillStyle='#60913d';
  ctx.fillRect(0,0,w,h);
  for(let i=0;i<29000;i++){
   ctx.fillStyle=i%2?'#b8d96166':'#23482177';
   ctx.fillRect(Math.random()*w,Math.random()*h,1+Math.random()*2,2+Math.random()*5)
  }
 });
 pasto.wrapS=pasto.wrapT=T.RepeatWrapping;
 pasto.repeat.set(2,1);
 const materialPasto=new T.MeshLambertMaterial({map:pasto});
 function cesped(x,z,ancho,largo){
  b(root,x,.054,z,ancho+.22,.078,largo+.22,0xb68a62);
  b(root,x,.08,z,ancho,.032,largo,0xffffff,cube,0,materialPasto)
 }
 // Las sendas de ladrillo quedan entre bordes de canto rodado.
 const suelo=texture(512,512,(ctx,w,h)=>{
  ctx.fillStyle='#8f634c';ctx.fillRect(0,0,w,h);
  for(let j=0;j<16;j++)for(let i=-1;i<9;i++){
   ctx.fillStyle=['#b67550','#ad704f','#bc7f58','#b27a57'][(i*17+j*19+i*j+32)%4];
   ctx.fillRect(64*i+32*(j%2),32*j,62,30)
  }
 });
 suelo.wrapS=suelo.wrapT=T.RepeatWrapping;suelo.repeat.set(21,7);suelo.anisotropy=4;
 b(root,40,.05,centro,66,.012,29.2,0xffffff,cube,0,new T.MeshLambertMaterial({map:suelo}));
 const sombraJardin=new T.MeshBasicMaterial({transparent:true,opacity:.27,depthWrite:false});
 function sombraVerde(x,z,r){
  b(root,x+.11*r,.112,z+.09*r,r*1.68,.005,r*1.34,0x1f2615,round,0,sombraJardin)
 }
 function arbusto(x,z,r){
  sombraVerde(x,z,r);
  b(root,x,.17,z,r*.85,.25,r*.85,0x483626,round);
  for(let i=0;i<9;i++){
   const t=i*2.4;
   b(root,x+Math.cos(t)*.33*r,.57*r+(i%3)*.11,z+Math.sin(t)*.33*r,.73*r,.87*r,.73*r,[0x36552a,0x547536,0x49672b][i%3],ball)
  }
  block(x,z,r,r)
 }
 function rosal(x,z){
  sombraVerde(x,z,.48);
  for(let i=0;i<5;i++){
   const t=i*2.4;
   b(root,x+.16*Math.cos(t),.41,z+.16*Math.sin(t),.05,.76,.055,0x415928,round,Math.sin(t)*.38);
   b(root,x+.23*Math.cos(t),.36+i*.06,z+.21*Math.sin(t),.38,.47,.29,0x4d6d30,ball);
   b(root,x+.26*Math.cos(t),.7+i*.053,z+.21*Math.sin(t),.15,.12,.15,i%2?0xb8263b:0xff7264,ball)
  }
 }
 for(const s of [-1,1]){
  const limite=s<0?284.18:300.79,orilla=eje+s*1.67;
  cesped(55.5,(limite+orilla)/2,18.26,Math.abs(limite-orilla));
  for(const x of [21,32])cesped(x,s<0?287.55:297.18,7.72,s<0?4.88:6.17);
  for(const x of [49,55.6,62])arbusto(x,s<0?285.9:298.8,1.07);
  for(const x of [51.4,58.5])rosal(x,eje+s*2.29);
  for(const [a,n] of [[46,19],[16,21]]){
   for(let i=0;i<n*5;i++)for(let j=0;j<2;j++){
    b(root,a+i*.2,.082,eje+s*(1.4+j*.16+.023*Math.sin(i)),.199,.081,.164,[0x967560,0x715c50,0xb9a185][(i+j)%3],ball,i*.17)
   }
  }
 }
 cesped(-4,285.8,14,6.7);
 cesped(-4,299.2,14,9.4);
 function naranjo(x,z){
  b(root,x+.55,.103,z+.32,4.7,.008,3.9,0x422a18,round,0,new T.MeshBasicMaterial({transparent:true,opacity:.26,depthWrite:false}));
  for(const s of [-1,1])b(root,x+.37*s,2.15,z,.19,2.1,.2,madera,round,-s*.39);
  b(root,x,1.68,z,.31,3.3,.32,madera,cone);
  for(let i=0;i<32;i++){
   const t=i*2.4,r=1.55+.36*Math.sin(i*1.5);
   b(root,x+r*Math.cos(t),2.95+i%5*.39,z+r*Math.sin(t),1.02,.9,1.04,[0x486636,0x355628,0x617937][i%3],ball)
  }
  for(let i=0;i<15;i++){
   const u=Math.cos(i*2.4),v=Math.sin(i*2.4);
   b(root,x+u,3.25+i%3*.53,z+v,2.1,1.93,2.2,[0x426237,0x6a8039,0x526e30][i%3],ball);
   b(root,x+u*1.69,2.72+i%3*.41,z+v*1.69,.21,.21,.21,0xf29d26,ball)
  }
  block(x,z,.65,.65)
 }
 naranjo(51.45,296.77);
 for(const [x,z] of [[20,287.1],[31.6,297.7],[32.2,286.7]])naranjo(x,z);
 for(const [x,z] of [[18.7,297.2],[23,299],[30.7,294.85],[21,289]])rosal(x,z);
 // Aljibe encalado con pilares de mampostería, travesaño y polea.
 const pozo=group(root,26.5,0,294.8,PI/2);
 sombraVerde(26.5,294.8,2.42);
 const cilindro=new T.CylinderGeometry(.5,.5,1,32);
 b(pozo,0,.09,0,3.34,.082,3.34,0xb27754,cilindro);
 b(pozo,0,.62,0,2.21,1.04,2.21,cal,cilindro);
 b(pozo,0,1.14,0,2.26,.107,2.26,cal,cilindro);
 b(pozo,0,1.21,0,1.51,.046,1.51,0x4e4033,cilindro);
 b(pozo,0,1.24,0,1.31,.035,1.31,0x191918,cilindro);
 for(const s of [-1,1]){
  b(pozo,s*.891,1.91,0,.38,2.03,.4,cal);
  b(pozo,s*.891,2.91,0,.5,.114,.52,cal);
  b(pozo,s*.891,3.18,0,.67,.49,.67,cal,new T.CylinderGeometry(.05,.5,1,4)).rotation.y=PI/4
 }
 b(pozo,0,2.56,0,1.69,.159,.16,madera);
 b(pozo,0,2.51,0,.044,.38,.05,iron);
 b(pozo,0,2.32,0,.29,.109,.29,iron,round).rotation.x=PI/2;
 b(pozo,0,2.32,.065,.13,.047,.13,bronce,round).rotation.x=PI/2;
 b(pozo,.133,1.8,0,.022,1.12,.022,madera);
 block(26.5,294.8,2.2,2.2);
 // Patio final, galería de placas al norte y muro de relieves al oeste.
 ground(-4.5,centro,28.5,29,.064,'#bba990',true);
 galeria(-4.5,280.4,27);
 for(let i=0;i<11;i++)for(let j=0;j<3;j++){
  const x=-16.5+i*2.37,y=1+j*.88;
  b(root,x,y,277.91,1.83,.71,.1,(i+j)%3?bronce:stone);
  for(let k=0;k<3;k++)b(root,x,y+.13-k*.13,277.97,1.06-.12*k,.033,.025,0x4a3928)
 }
 for(const s of [-1,1]){
  naranjo(-5,centro+s*8);
  const relieve=group(root,-18.62,0,centro+s*5.7,PI/2);
  const patina=0x71604d,luzBronce=0x988268;
  b(relieve,0,2.37,-.12,9.12,4.78,.45,cal);
  b(relieve,0,2.4,.14,8.28,3.33,.12,0x423931);
  for(const y of [.63,4.21,4.39])b(relieve,0,y,.22,8.78,.13,.41,cal);
  for(const lado of [-1,1])b(relieve,lado*4.19,2.4,.21,.14,3.59,.3,cal);
  // En uno, la recova del Cabildo. En el otro, la sala del Congreso.
  if(s<0){
   for(let j=-5;j<=5;j++){
    b(relieve,j*.693,2.84,.24,.11,1.78,.09,patina);
    for(let k=-4;k<=4;k++){
     const t=k*PI/9;
     b(relieve,j*.693+.347+.302*Math.sin(t),3.24+.31*Math.cos(t),.267,.119,.085,.089,patina,cube,-t)
    }
   }
   b(relieve,0,3.76,.248,7.89,.14,.118,patina)
  }else{
   for(const x of [-3.3,-1.68,1.68,3.3]){
    b(relieve,x,2.76,.243,1.29,1.99,.08,patina);
    b(relieve,x,2.76,.291,1.09,1.78,.054,0x493d32);
    for(let k=-1;k<=1;k++)b(relieve,x+.32*k,2.76,.337,.042,1.75,.052,patina)
   }
   b(relieve,0,3.66,.31,.078,.73,.05,luzBronce);
   b(relieve,0,3.76,.31,.42,.07,.05,luzBronce)
  }
  for(let i=-7;i<=7;i++){
   const persona=group(relieve,i*.509,.82,.34+.054*Math.sin(i));
   const h=1.52+.19*Math.cos(i*5)+.24*(i===0);
   persona.scale.set(1,h,1);
   for(const j of [-1,1]){
    b(persona,j*.111,.204,0,.139,.41,.122,patina,round,j*.12);
    b(persona,j*.229,.622,.073,.103,.37,.107,luzBronce,round,j*(.54+Math.sin(i+j)*.93))
   }
   b(persona,0,.51,.01,.44,.51,.189,patina);
   b(persona,0,.73,.081,.39,.327,.17,luzBronce,ball);
   b(persona,0,.964,.047,.269,.213,.23,luzBronce,ball);
   b(persona,0,1.036,.022,.31,.12,.22,patina,ball)
  }
  if(s>0)b(relieve,0,1.44,.65,3.83,.49,.213,patina);
  else b(relieve,-1.8,2.75,.61,.065,2.47,.08,luzBronce,cube,.24)

 }
 for(const s of [-1,1]){
  for(const x of [-15,3])rosal(x,centro+s*10.72);
  for(const x of [-9,1])arbusto(x,centro+s*8.47,1.28)
 }
 b(root,mastil,.25,eje,2,.5,2,stone);
 block(mastil,eje,2,2);
 b(root,mastil,5.7,eje,.13,11,.13,cream,round);
 for(let i=0;i<16;i++)for(let j=0;j<3;j++){
  b(root,mastil+.23*Math.sin(i*.55),10.68-j*.62-.018*i,eje+.13+i*.25,.07,.63,.28,j===1?0xfff9e9:0x70b9e5).rotation.y=.47*Math.cos(i*.55)
 }
 b(root,mastil+.23*Math.sin(4.4),9.92,eje+2.13,.16,.44,.44,0xefb83e,ball);
 $('murosCasa').setAttribute('d',muros.join(' '))
}
