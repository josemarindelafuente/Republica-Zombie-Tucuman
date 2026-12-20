// Modelos de los sánguches y del equipo de energía que se ve en primera persona.
function modeloMilanesa(padre){
 const modelo=group(padre);
 const pan=new T.SphereGeometry(1,28,14);
 const vertices=pan.getAttribute('position'),colores=[];
 for(let i=0;i<vertices.count;i++){
  const y=vertices.getY(i);
  const tostado=T.MathUtils.smoothstep(y,-.45,.85);
  const color=new T.Color(0xf4d7a0).lerp(new T.Color(0xc57430),tostado);
  color.multiplyScalar(.96+.04*Math.cos(vertices.getX(i)*34+vertices.getZ(i)*17));
  colores.push(color.r,color.g,color.b)
 }
 pan.setAttribute('color',new T.Float32BufferAttribute(colores,3));
 const miga=new T.MeshLambertMaterial({vertexColors:true,flatShading:true});
 b(modelo,0,-.13,0,.57,.115,.31,0xffffff,pan,0,miga);
 for(let i=0;i<22;i++){
  const t=i*2*PI/22;
  const hoja=part(modelo,.49*Math.cos(t),-.061,.267*Math.sin(t),.22,.045,.14,
   [0x59852b,0x3d641f,0x79a63d][i%3],ball,.14*Math.sin(t*3));
  hoja.rotation.y=t+.4
 }
 for(let i=-1;i<=1;i++){
  part(modelo,i*.31,-.027,.17,.28,.046,.27,0xdc3c26,round);
  part(modelo,i*.29,-.028,-.13,.32,.051,.28,0xb7281b,round)
 }
 part(modelo,.011,.024,0,1.1,.12,.59,0x9e5423,ball);
 for(let i=0;i<28;i++){
  const t=i*2*PI/28;
  part(modelo,.50*Math.cos(t),.018+.016*Math.sin(i*1.93),.282*Math.sin(t),
   .097,.051,.072,i%3===0?0xd19244:0xaa662e,ball,.45*Math.sin(t))
 }
 part(modelo,-.015,.088,0,1.07,.062,.568,0xf9ca57,ball);
 for(const lado of [-1,1]){
  part(modelo,.12,.093,lado*.252,.6,.038,.09,0xffd569,cube,lado*.026);
  part(modelo,-.104,.12,lado*.223,.88,.033,.136,0xd78265,ball)
 }
 b(modelo,0,.204,0,.575,.145,.302,0xffffff,pan,0,miga).rotation.z=-.035;
 for(const x of [-.26,.025,.28]){
  const corte=part(modelo,x,.331,-.026,.022,.008,.16,0xb76e35,ball);
  corte.rotation.y=-.41
 }
 modelo.scale.setScalar(.945);
 return modelo
}

function construirMejoras(padre){
 const negro=0x1b1a24,metal=0x555665,laton=0xa87b4b;
 const aro=(p,x,y,z,radio,grosor,color)=>part(p,x,y,z,1,1,1,color,new T.TorusGeometry(radio,grosor,8,20));
 const barra=(p,inicio,fin,ancho,color,brilla=false)=>{
  const a=new V(...inicio),direccion=new V(...fin).sub(a),largo=direccion.length();
  a.addScaledVector(direccion,.5);
  const malla=part(p,a.x,a.y,a.z,ancho,largo,ancho,color,round,0,brilla);
  malla.quaternion.setFromUnitVectors(new V(0,1,0),direccion.divideScalar(largo))
 };
 function empunadura(p,color){
  part(p,0,-.128,.16,.111,.24,.136,color,round,-.16);
  part(p,-.035,-.176,.163,.145,.14,.148,0x51372d,ball);
  for(let i=0;i<4;i++)part(p,.012,-.188+i*.032,.206,.117,.019,.069,negro)
 }

 const rifle=group(padre);
 const nogal=0x854b2c,acero=0x43484c;
 const culata=part(rifle,0,-.071,.194,.13,.154,.34,nogal);
 culata.rotation.x=.19;
 part(rifle,0,-.104,.36,.134,.154,.028,negro).rotation.x=.19;
 part(rifle,0,-.018,-.213,.145,.105,.59,nogal);
 part(rifle,0,.049,-.105,.122,.078,.36,acero);
 barra(rifle,[0,.055,-.27],[0,.055,-.83],.051,acero);
 part(rifle,0,-.109,-.109,.087,.106,.133,negro);
 for(const z of [-.26,-.08])part(rifle,0,.116,z,.05,.07,.048,negro);
 barra(rifle,[0,.16,.02],[0,.16,-.37],.075,negro);
 barra(rifle,[0,.16,-.32],[0,.16,-.42],.108,acero);
 barra(rifle,[0,.16,.018],[0,.16,.025],.068,0x477588);
 for(const z of [-.32,-.46])part(rifle,0,-.01,z,.15,.104,.021,acero);

 const prisma=group(padre);
 empunadura(prisma,negro);
 part(prisma,0,.002,-.16,.28,.174,.55,negro);
 part(prisma,0,.095,-.438,.17,.176,.54,0xe06ffc,new T.OctahedronGeometry(.5),0,true);
 for(const lado of [-1,1]){
  part(prisma,lado*.135,.017,-.234,.058,.12,.66,metal,cube,lado*.08);
  barra(prisma,[lado*.145,.003,-.056],[lado*.086,.125,-.63],.034,0x9c72ff,true);
  part(prisma,lado*.154,.028,-.361,.045,.062,.185,0x4b3281)
 }
 for(const z of [-.11,-.38,-.57])aro(prisma,0,.075,z,.117,.015,metal);
 // Una corona de cristales sobresale del lomo y se ve desde la cámara.
 const faceta=new T.OctahedronGeometry(.5);
 for(const lado of [-1,1]){
  const ala=part(prisma,lado*.098,.124,-.18,.084,.208,.266,0x7353ae,faceta);
  ala.rotation.z=-lado*.38;
  part(prisma,lado*.061,.134,-.025,.03,.045,.076,0xe3baff,faceta,0,true)
 }
 part(prisma,0,.123,-.08,.115,.163,.29,0xb87ce0,faceta);
 part(prisma,0,.128,.047,.071,.086,.071,0xffc9fc,faceta,0,true);

 const volcan=group(padre);
 empunadura(volcan,negro);
 part(volcan,0,.017,-.22,.246,.182,.47,negro);
 const nucleo=part(volcan,0,.048,-.431,.206,.52,.206,0xff6c3d,round,0,true);
 nucleo.rotation.x=PI/2;
 for(const lado of [-1,1]){
  part(volcan,lado*.147,.068,-.3,.072,.102,.54,laton);
  for(const z of [-.06,-.19,-.32])part(volcan,lado*.186,.065,z,.017,.07,.055,0xff8a45,cube,0,true)
 }
 for(const z of [-.30,-.43,-.56,-.666])aro(volcan,0,.048,z,.127,.023,metal);
 // Cámara térmica abombada con aletas y una mirilla orientada al jugador.
 part(volcan,0,.058,-.096,.324,.289,.343,0x96513a,ball);
 for(const z of [-.21,-.136,-.062])aro(volcan,0,.058,z,.145,.017,0x483840);
 aro(volcan,0,.08,.069,.079,.018,laton);
 part(volcan,0,.08,.073,.144,.144,.025,0x752f28,ball);
 part(volcan,0,.081,.088,.098,.094,.013,0xffaf52,ball,0,true);
 for(const x of [-.027,.027])part(volcan,x,.081,.098,.012,.09,.012,negro);
 part(volcan,0,.043,-.713,.145,.145,.045,0xffc05f,round,0,true).rotation.x=PI/2;
 return {rifle,prisma,volcan}
}
