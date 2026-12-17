'use strict';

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
