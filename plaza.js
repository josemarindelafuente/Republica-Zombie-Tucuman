// Plaza Independencia. El plano de senderos se comparte con el minimapa.
function construirPlaza(){
 const dosPI=2*PI,fuenteZ=30.6,retretaZ=-34;
 const plaza=group(root);
 cartelTucuman(plaza);
 let semilla=7653;
 function azar(){semilla=semilla*16807%2147483647;return semilla/2147483647}
 const circulo=new T.CylinderGeometry(.5,.5,1,64);
 const esfera=new T.SphereGeometry(.5,18,12);
 const suave=new T.MeshLambertMaterial();
 const caminos=[];
 for(const tramo of plano){
  const puntos=tramo.map(([x,z])=>new V(x-12,0,z));
  for(let i=1;i<puntos.length;i++){
   const a=puntos[i-1],d=puntos[i];
   if(Math.max(Math.abs(a.x),Math.abs(a.z),Math.abs(d.x),Math.abs(d.z))>59)continue;
   const recto=Math.abs(a.x-d.x)<2||Math.abs(a.z-d.z)<2;
   const largo=a.distanceTo(d);
   const ancho=largo>13&&recto?5.9:4.25;
   caminos.push({a,d,ancho})
  }
 }
 // El sendero sur llega oblicuo al perímetro. Unirlo a la vereda
 // para que no quede una cuña de pasto entre las dos trazas.
 const unionSur={x:-51,z:47,ancho:52,fondo:5};
 // Una sola superficie evita solapamientos de mallas en los cruces.
 function trazar(c,margen){
  c.lineCap=c.lineJoin='round';
  for(const {a,d,ancho} of caminos){
   c.lineWidth=ancho+margen*2;
   c.beginPath();c.moveTo(a.x,a.z);c.lineTo(d.x,d.z);c.stroke()
  }
  for(const [z,r] of [[fuenteZ,11.6],[retretaZ,11.8]]){
   c.beginPath();c.arc(0,z,r+margen,0,dosPI);c.fill()
  }
  c.fillRect(-10-margen,-8.2-margen,20+margen*2,17.9+margen*2);
  c.lineWidth=17+margen*2;c.strokeRect(-59,-59,118,118)
  c.fillRect(unionSur.x,unionSur.z,unionSur.ancho,unionSur.fondo)
 }
 let detalleVereda;
 const piso=texture(2048,2048,(c,N)=>{
  const unidad=N/119;
  c.fillStyle='#628544';c.fillRect(0,0,N,N);
  for(let i=0;i<210000;i++){
   c.fillStyle=['#203d2844','#a1b64c55','#d7dc852c'][i%3];
   c.fillRect(azar()*N,azar()*N,1+azar()*6,1+azar()*4)
  }
  c.translate(N/2,N/2);c.scale(unidad,unidad);
  c.fillStyle=c.strokeStyle='#564a39';trazar(c,.51);
  c.fillStyle=c.strokeStyle='#d3c5ae';trazar(c,.32);
  c.fillStyle=c.strokeStyle='#746b60';trazar(c,.09);
  const baldosa=document.createElement('canvas');baldosa.width=baldosa.height=1024;
  const ctx=baldosa.getContext('2d');
  ctx.scale(4,4);
  ctx.fillStyle='#827e77';ctx.fillRect(0,0,256,256);
  for(let j=0;j<32;j++)for(let i=-1;i<17;i++){
   ctx.fillStyle=['#bcb9b1','#b4b0a8','#afa99f','#c1bcb2','#c8c2b6'][Math.floor(azar()*5)];
   ctx.fillRect(16*i+j%2*8,8*j,15.35,7.42)
  }
  for(let i=0;i<8500;i++){
   ctx.fillStyle=i%2?'#211c191c':'#ffffff31';ctx.fillRect(azar()*256,azar()*256,1,1)
  }
  detalleVereda=new T.CanvasTexture(baldosa);
  detalleVereda.colorSpace=T.SRGBColorSpace;
  detalleVereda.wrapS=detalleVereda.wrapT=T.RepeatWrapping;
  detalleVereda.flipY=false;
  detalleVereda.anisotropy=8;
  // Filtrar las juntas antes de reducirlas a la resolución del plano.
  const miniatura=document.createElement('canvas');
  miniatura.width=miniatura.height=256;
  const reduccion=miniatura.getContext('2d');
  reduccion.imageSmoothingQuality='high';
  reduccion.drawImage(baldosa,0,0,256,256);
  const mosaico=c.createPattern(miniatura,'repeat');
  mosaico.setTransform(new DOMMatrix().scale(1/21));
  c.fillStyle=c.strokeStyle=mosaico;trazar(c,0);
  function disco(z,r,color){
   c.fillStyle=color;c.beginPath();c.arc(0,z,r,0,dosPI);c.fill()
  }
  for(const [r,color] of [[8.9,'#ded3c0'],[7.63,'#824633'],[7.4,'#b86952'],[6.97,'#9c5042'],[5.9,'#b26249'],[3.9,'#904735'],[3.7,'#b9634a']])disco(retretaZ,r,color);
  for(let i=0;i<48;i++){
   const a=i*PI/24;c.beginPath();c.moveTo(0,retretaZ);c.lineTo(7.4*Math.sin(a),retretaZ+7.4*Math.cos(a));c.lineWidth=.04;c.strokeStyle='#723f35';c.stroke()
  }
  disco(retretaZ,1.1,'#e0bc86');
  disco(fuenteZ,7.47,'#69645b');disco(fuenteZ,7.27,'#d2c5ac');
  c.strokeStyle='#78756d';c.lineWidth=.17;c.strokeRect(-5,-5,10,10)
 });
 piso.anisotropy=8;
 const materialPiso=new T.MeshLambertMaterial({map:piso});
 // Repetir el mismo mosaico a escala real sin ampliar el mapa de 119 m.
 // La transición queda dentro del pavimento y conserva los bordes de los canteros.
 materialPiso.onBeforeCompile=shader=>{
  shader.uniforms.vereda={value:detalleVereda};
  shader.fragmentShader='uniform sampler2D vereda;\n'+shader.fragmentShader.replace('#include <map_fragment>',`#include <map_fragment>
   vec2 metros=vec2(vMapUv.x-.5,.5-vMapUv.y)*119.;
   float borde=smoothstep(50.5,51.5,max(abs(metros.x),abs(metros.y)));
   diffuseColor.rgb=mix(diffuseColor.rgb,texture2D(vereda,metros*(84./1024.)).rgb,borde);`);
 };
 const superficie=new T.Mesh(new T.PlaneGeometry(119,119),materialPiso);
 superficie.rotation.x=-PI/2;superficie.receiveShadow=true;scene.add(superficie);
 function margenVerde(x,z){
  let margen=Math.min(50.5-Math.abs(x),50.5-Math.abs(z),Math.hypot(x,z-fuenteZ)-11.6,Math.hypot(x,z-retretaZ)-11.8,Math.max(Math.abs(x)-10,Math.abs(z-.75)-9));
  margen=Math.min(margen,Math.max(unionSur.x-x,x-unionSur.x-unionSur.ancho,unionSur.z-z,z-unionSur.z-unionSur.fondo));
  for(const {a,d,ancho} of caminos){
   const u=d.x-a.x,v=d.z-a.z,t=T.MathUtils.clamp(((x-a.x)*u+(z-a.z)*v)/(u*u+v*v),0,1);
   margen=Math.min(margen,Math.hypot(x-a.x-u*t,z-a.z-v*t)-ancho/2)
  }
  return margen
 }
 function segmento(p,a,d,r,c,g=round){
  const m=b(p,(a.x+d.x)/2,(a.y+d.y)/2,(a.z+d.z)/2,r,a.distanceTo(d),r,c,g);
  m.quaternion.setFromUnitVectors(new V(0,1,0),d.clone().sub(a).normalize());return m
 }
 function elipse(p,x,y,z,w,h,d,color,angulo=0){
  return b(p,x,y,z,w,h,d,color,esfera,angulo,suave)
 }
 // La Libertad, de Lola Mora. Frente hacia la Casa de Gobierno.
 const marmol=0xf2ece0,pliegue=0xd7cfc4,granito=0xc2b8aa,metal=0x393a36;
 const monumento=group(plaza,0,0,0,-PI/2);
 for(const [base,alto,ancho,c] of [[0,.16,5.2,granito],[.16,.19,4.72,granito],[.35,.23,4.04,granito],[.58,.93,3.45,granito],[1.51,.21,3.56,marmol],[1.72,1.38,2.99,granito],[3.1,.18,3.23,marmol],[3.28,.21,3.58,granito],[3.49,.19,3.17,marmol],[3.68,.95,2.57,granito],[4.63,.19,2.73,marmol],[4.82,.19,2.39,granito],[5,3.69,2.08,0xd5ccbf],[8.69,.16,2.29,granito],[8.85,.2,2.47,marmol]])
  b(monumento,0,base+alto/2,0,ancho,alto,ancho,c);
 block(0,0,5.18,5.18);
 const cadena=new T.TorusGeometry(.5,.108,6,14);
 for(let i=0;i<4;i++){
  const cara=group(monumento,0,0,0,i*PI/2);
  b(cara,0,2.39,1.54,1.14,.54,.084,0x635043);
  for(const s of [-1,1]){
   elipse(cara,s*.57,2.39,1.55,.26,.33,.09,0x635043);
   b(cara,s*.866,6.83,1.05,.048,3.38,.034,granito)
  }
  for(let k=0;k<3;k++)b(cara,0,2.52-k*.129,1.59,.79-.12*k,.022,.024,0xb09766);
  for(let j=0;j<2;j++){
   const x=j*3.64-3.64;
   b(cara,x,.47,3.64,.153,.94,.153,metal,round);
   elipse(cara,x,.95,3.64,.23,.23,.23,metal);
   const poste=cara.localToWorld(new V(x,0,3.64));
   block(poste.x,poste.z,.16,.16);
   for(let n=0;n<18;n++){
    const t=n/18;
    segmento(cara,new V(x+t*3.64,.91-1.6*t*(1-t),3.64),new V(x+(t+1/18)*3.64,.91-1.6*(t+1/18)*(1-t-1/18),3.64),.043,metal)
   }
  }
 }
 const figura=group(monumento,0,9.26,0);
 elipse(figura,0,-.082,0,2.47,.55,2.09,marmol);
 // Secciones de la tÃºnica. La rodilla derecha adelanta el paÃ±o y la cola cae hacia atrÃ¡s.
 function tela(secciones,n,funcion){
  const puntos=[],indices=[];
  secciones.forEach(([y,x,z,rx,rz],i)=>{
   for(let j=0;j<n;j++){
    const t=dosPI*j/n,r=funcion(t,y);
    puntos.push(x+rx*r*Math.sin(t),y,z+rz*r*Math.cos(t));
    if(!i)continue;
    const a=(i-1)*n+j,b=(i-1)*n+(j+1)%n;
    indices.push(a,b,a+n,b,b+n,a+n)
   }
  });
  const geo=new T.BufferGeometry();
  geo.setAttribute('position',new T.Float32BufferAttribute(puntos,3));geo.setIndex(indices);geo.computeVertexNormals();
  b(figura,0,0,0,1,1,1,marmol,geo,0,suave)
 }
 tela([[0,0,-.23,.96,.81],[.22,0,-.21,.87,.79],[.68,-.04,-.09,.74,.68],[1.17,-.12,.04,.72,.61],[1.53,-.1,.067,.71,.62],[1.95,-.033,.012,.743,.59],[2.32,0,0,.723,.51],[2.55,0,0,.604,.424],[2.76,.015,0,.564,.407],[3.08,.014,.047,.635,.502],[3.39,0,.051,.695,.513],[3.63,0,0,.666,.388],[3.71,0,.01,.253,.251]],72,(t,y)=>1+.055*Math.sin(11*t+y*3)+.027*Math.cos(17*t-y*4));
 for(let j=0;j<4;j++)elipse(figura,0,2.28+.105*j,0,1.52-j*.044,.249,1.064-j*.025,j%2?marmol:pliegue,-.19+j*.052);
 // Pliegues diagonales en la cadera y paño recogido sobre la rodilla.
 function pliegueTela(p,coords,r,color){
  const forma=new T.CatmullRomCurve3(coords.map(q=>new V(...q)));
  b(p,0,0,0,1,1,1,color,new T.TubeGeometry(forma,16,r,7),0,suave)
 }
 for(let j=0;j<5;j++){
  const t=.126*j;
  pliegueTela(figura,[[-.59,2.48-t,.1],[-.35,2.27-t,.48],[.24,2.08-t,.548],[.54,1.82-t,.15]],.042,j%2?pliegue:marmol)
 }
 for(let j=0;j<5;j++){
  const a=.117*j;
  pliegueTela(figura,[[-.63+a,1.61,.43+a*.52],[-.62+a,1.11,.475+a*.34],[-.55+a,.64,.37+a*.23],[-.76+a,.13,.19+a*.46]],.049,marmol)
 }
 for(let j=0;j<3;j++){
  const t=j*.1;
  pliegueTela(figura,[[-.5,3.64,.24],[-.24,3.47-t,.44],[0,3.38-t,.558],[.26,3.48-t,.461],[.45,3.64,.25]],.034,marmol)
 }
 elipse(figura,-.36,.155,.46,.353,.244,.67,marmol);
 elipse(figura,0,3.82,0,.442,.69,.44,marmol);
 elipse(figura,0,3.94,.037,.395,.55,.43,marmol);
 const cabeza=group(figura,0,4.252,.052,-.23);
 cabeza.rotation.x=.086;
 elipse(cabeza,0,.049,-.089,.754,.931,.746,pliegue);
 elipse(cabeza,0,.022,.093,.634,.861,.628,marmol);
 for(const s of [-1,1]){
  elipse(cabeza,.126*s,.026,.392,.111,.037,.043,0xada393);
  elipse(cabeza,.137*s,.078,.387,.213,.055,.068,marmol,-s*.158);
  for(let i=0;i<9;i++)elipse(cabeza,s*(.316+.055*Math.cos(i)),.31-.082*i,-.032+.138*Math.sin(i*2.3),.216,.315,.237,i%3?marmol:pliegue,.47*s)
 }
 elipse(cabeza,0,-.037,.418,.076,.159,.097,marmol);
 elipse(cabeza,0,-.155,.387,.145,.027,.032,0xb6a99c);
 for(let i=-3;i<=3;i++)elipse(cabeza,i*.083,.353-.01*i*i,.226,.175,.171,.21,marmol,-.46);
 for(const s of [-1,1]){
  for(let k=0;k<4;k++){
   pliegueTela(cabeza,[[s*.08,.409,.253],[s*.273,.336-k*.04,.245],[s*.379,.131-k*.072,.167],[s*.366,-.119-k*.043,.027]],.046,k%2?marmol:pliegue)
  }
  const hombro=new V(s*.595,3.474,0),codo=new V(s*.931,2.901,-.19),mano=new V(s*1.19,2.408-s*.105,-.29);
  elipse(figura,hombro.x,3.43,.01,.44,.55,.51,marmol,s*.43);
  segmento(figura,hombro,codo,.347,marmol,new T.CylinderGeometry(.404,.536,1,16)).material=suave;
  elipse(figura,codo.x,codo.y,codo.z,.301,.34,.314,marmol);
  segmento(figura,codo,mano,.294,marmol,new T.CylinderGeometry(.325,.51,1,16)).material=suave;
  elipse(figura,mano.x,mano.y,mano.z,.24,.307,.256,marmol,s*.48);
  for(let j=0;j<(s>0?3:2);j++)b(figura,mano.x+.035*s*j,mano.y-.196-.144*j,mano.z,.127,.205,.157,pliegue,cadena,.16*s, suave).rotation.y=j%2*1.19
 }
 // Fuente de fundiciÃ³n del lado de 24 de Septiembre.
 const fuente=group(plaza,0,0,fuenteZ);
 const hierro=0x354541,borde=0x887957;
 function perfil(p,puntos,c){
  const g=new T.LatheGeometry(puntos.map(q=>new T.Vector2(...q)),56);
  b(p,0,0,0,1,1,1,c,g,0,suave)
 }
 perfil(fuente,[[6.97,0],[6.97,.41],[7.06,.46],[7.06,.59],[6.59,.59],[6.48,.53],[6.48,.03]],0xd7ccae);
 for(let i=-6;i<=6;i++)block(0,fuenteZ+i*1.07,2*Math.sqrt(7.04**2-(i*1.07)**2),1.12);
 perfil(fuente,[[1.06,.21],[1.04,.74],[.82,.87],[.69,1.54],[.6,1.91],[.51,2.27],[.32,2.53],[.3,3.3],[.41,3.7],[.19,4.04],[.18,4.91],[.32,5.15],[.12,5.39],[0,5.64]],hierro);
 for(const [y,r] of [[2.83,1.57],[4.41,.96]]){
  perfil(fuente,[[.24,y-.57],[r*.42,y-.51],[r*.85,y-.26],[r,y-.08],[r,y],[r-.08,y+.05],[r-.19,y-.08],[.18,y-.12]],hierro);
  b(fuente,0,y,0,r*2,.054,r*2,borde,circulo);
  for(let i=0;i<24;i++){
   const ang=dosPI*i/24;
   elipse(fuente,.76*r*Math.sin(ang),y-.295,.76*r*Math.cos(ang),.152,.16,.16,borde)
  }
 }
 for(let i=0;i<8;i++){
  const p=group(fuente,0,0,0,i*PI/4);
  b(p,0,1.42,.691,.168,1.48,.153,hierro,round).rotation.x=-.22;
  elipse(p,0,1.91,.671,.268,.439,.34,borde);
  b(p,0,2.094,.642,.311,.33,.115,hierro,cadena)
 }
 // El agua se anima en GPU sin reconstruir la geometrÃ­a ni afectar los disparos.
 const agua=group(scene,0,0,fuenteZ),reloj={value:0};
 const espejo=new T.Mesh(new T.CircleGeometry(6.49,80),new T.ShaderMaterial({
  uniforms:{tiempo:reloj},vertexShader:`varying vec3 pos;
   void main(){pos=(modelMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*viewMatrix*vec4(pos,1.);}`,
  fragmentShader:`varying vec3 pos;uniform float tiempo;
   void main(){
    vec2 v=pos.xz-vec2(0.,30.6);float r=length(v);
    float a=sin(r*16.-tiempo*4.+sin(6.*v.x+tiempo))+sin(v.y*23.+sin(v.x*7.)+tiempo*2.);
    float fres=pow(1.-abs(normalize(cameraPosition-pos).y),3.);
    vec3 color=mix(vec3(.027,.195,.216),vec3(.29,.46,.51),fres);
    color+=.044*a+vec3(.67,.65,.49)*pow(max(.0,a*.5),12.);
    color+=.14*smoothstep(1.6,2.,a)*exp(-abs(r-2.5));
    gl_FragColor=vec4(color,1.);
    #include <colorspace_fragment>
   }`
 }));
 espejo.rotation.x=-PI/2;espejo.position.y=.421;agua.add(espejo);
 // Anillo de alimentación y boquillas que asoman sobre la lámina.
 b(fuente,0,.424,0,1,1,1,0x687b72,new T.TorusGeometry(6.16,.036,6,96)).rotation.x=PI/2;
 const gotas=[],caras=[],fase=[];
 function chorro(r0,h0,r1,h1,h,angulo,grosor){
  const base=gotas.length/3;
  for(let i=0;i<=26;i++){
   const t=i/26,radio=r0+(r1-r0)*t,y=h0+(h1-h0)*t+4*h*t*(1-t);
   for(let j=0;j<5;j++){
    const a=j*dosPI/5;
    gotas.push(radio*Math.sin(angulo)+grosor*Math.cos(a),y+grosor*Math.sin(a)*.46,radio*Math.cos(angulo)+grosor*Math.sin(a));
    fase.push(t,angulo);
    if(i){
     const k=base+(i-1)*5+j,l=base+(i-1)*5+(j+1)%5;
     caras.push(k,l,k+5,k+5,l,l+5)
    }
   }
  }
 }
 for(let i=0;i<32;i++){
  const t=i*PI/16;
  b(fuente,6.16*Math.sin(t),.46,6.16*Math.cos(t),.085,.12,.085,borde,round);
  chorro(6.16,.51,2.14,.424,i%2?1.64:2.24,t,.03);
  chorro(1.54,2.85,1.83,.424,.51,t,.027);
  if(i%2)chorro(.94,4.45,1.16,2.81,.26,t,.023)
 }
 const espuma=[];
 for(const r of [1.83,2.14])for(let j=0;j<32;j++){
  const t=j*PI/16;
  for(let k=0;k<9;k++)espuma.push(r*Math.sin(t)+.16*Math.sin(j+7*k),k/9+j*.079,r*Math.cos(t)+.16*Math.cos(5*j+k))
 }
 const nube=new T.BufferGeometry();
 nube.setAttribute('position',new T.Float32BufferAttribute(espuma,3));
 agua.add(new T.Points(nube,new T.ShaderMaterial({
  transparent:true,depthWrite:false,uniforms:{tiempo:reloj},
  vertexShader:`uniform float tiempo;
   void main(){
    float f=fract(position.y+tiempo*1.84);
    vec4 p=modelViewMatrix*vec4(position.x,.425+f*(1.-f)*.64,position.z,1.);
    gl_Position=projectionMatrix*p;gl_PointSize=clamp(26./-p.z,1.,3.);
   }`,
  fragmentShader:`void main(){gl_FragColor=vec4(.83,.95,1.,.65);}`
 })));
 const chorros=new T.BufferGeometry();
 chorros.setAttribute('position',new T.Float32BufferAttribute(gotas,3));chorros.setAttribute('fase',new T.Float32BufferAttribute(fase,2));chorros.setIndex(caras);
 agua.add(new T.Mesh(chorros,new T.ShaderMaterial({
  transparent:true,depthWrite:false,side:T.DoubleSide,uniforms:{tiempo:reloj},
  vertexShader:`attribute vec2 fase;varying vec2 faseAgua;
   void main(){faseAgua=fase;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
  fragmentShader:`varying vec2 faseAgua;uniform float tiempo;
   void main(){float brillo=sin(faseAgua.x*81.-tiempo*14.+faseAgua.y*9.);
   gl_FragColor=vec4(.81,.945,1.,.38+.19*brillo);}`
 })));
 // Palmeras reales, grevilleas, ficus y Ã¡rboles en flor.
 const arboles=[];
 const sombra=texture(128,128,c=>{
  const g=c.createRadialGradient(64,64,1,64,64,64);
  g.addColorStop(0,'rgba(255,255,255,.57)');g.addColorStop(.43,'rgba(255,255,255,.28)');g.addColorStop(1,'rgba(255,255,255,0)');
  c.fillStyle=g;c.fillRect(0,0,128,128)
 });
 const umbra=new T.MeshBasicMaterial({map:sombra,transparent:true,depthWrite:false});
 const sueloSombra=new T.PlaneGeometry();
 function sombraCopa(x,z,ancho){
  b(plaza,x,.013,z,ancho,ancho,1,0x171c1a,sueloSombra,0,umbra).rotation.x=-PI/2
 }
 sombraCopa(0,0,12);sombraCopa(0,fuenteZ,17);
 const hojas=new T.BufferGeometry(),puntas=[],triangulos=[];
 for(let i=0;i<=18;i++){
  const u=i/18,y=2.25*u-4.14*u*u,ancho=(i%2?.72:.37)*Math.sin(PI*u)**.6;
  for(let s=-1;s<=1;s++)puntas.push(u*4.71+Math.abs(s)*.15,y-.36*Math.abs(s)*ancho,s*ancho);
  if(i)for(let j=0;j<2;j++){
   const k=i*3+j;triangulos.push(k-3,k,k-2,k-2,k,k+1)
  }
 }
 hojas.setAttribute('position',new T.Float32BufferAttribute(puntas,3));hojas.setIndex(triangulos);hojas.computeVertexNormals();
 const hojaMat=new T.MeshLambertMaterial({side:T.DoubleSide});
 const copa=new T.IcosahedronGeometry(.5,0);
 function plantar(x,z,tipo){
  const palmera=tipo==='palmera',naranja=tipo==='naranjo',ficus=tipo==='ficus';
  const h=(palmera?10:naranja?3.47:ficus?7.71:6.41)+azar()*(naranja?1.17:4.35);
  const p=group(plaza,x,0,z),r=ficus?1.33:naranja?.31:palmera?.48:.7;
  sombraCopa(x,z,naranja?7:palmera?4:14);
  arboles.push([x,z]);block(x,z,r,r);
  b(p,0,h*.5,0,r,h,r,palmera?0x93836a:0x564333,round);
  if(palmera){
   for(let j=0;j<16;j++){
    const q=group(p,0,h,0,j*2.4),a=.1+j%4*.21;
    b(q,0,0,0,.8+azar()*.31,1,1,[0x46703d,0x628047,0x395e30][j%3],hojas,a,hojaMat)
   }
   b(p,0,h-.71,0,.73,1.9,.73,0x695938,round);
   for(let j=0;j<12;j++)b(p,0,.51+j*(h-1)/12,0,.52,.053,.52,0x675942,round);
   return
  }
  const escala=naranja?.43:ficus?1.47:tipo==='grevillea'?.72:1;
  const colores=tipo==='lapacho'?[0xe486a2,0xce647e,0xf4a7b9]:tipo==='tarco'?[0x8767ae,0x9c8ac3,0xae94c6]:[0x426738,0x668342,0x365331];
  for(let j=0;j<9;j++){
   const a=j*2.4,ancho=(2.61+azar()*2.21)*escala;
   const x1=Math.cos(a)*ancho,z1=Math.sin(a)*ancho,y=h+(j%3)*1.45*escala;
   segmento(p,new V(0,h*.53,0),new V(x1,y,z1),.34*escala,0x4c3d32);
   const alto=tipo==='grevillea'?6.91:4.15*escala;
   b(p,x1,y,z1,5.73*escala,alto,5.65*escala,colores[j%3],copa,j*.65);
   for(let k=0;k<4;k++){
    const t=k*1.57+j;
    b(p,x1+Math.sin(t)*2*escala,y+.57*Math.cos(j*k),z1+Math.cos(t)*2*escala,2.65*escala,alto*.66,2.61*escala,colores[(k+j)%3],copa,t)
   }
   if(naranja)b(p,x1*1.42,y-.52,z1*1.42,.168,.168,.168,0xff8724,copa)
  }
 }
 function plantarCerca(x,z,tipo){
  for(let j=0;j<130;j++){
   const u=x+Math.sin(j*2.4)*j*.056,v=z+Math.cos(j*2.4)*j*.056;
   if(margenVerde(u,v)<1.18||Math.hypot(u+16,v+44)<4||arboles.some(([a,d])=>Math.hypot(u-a,v-d)<5.8))continue;
   plantar(u,v,tipo);break
  }
 }
 plantarCerca(-12,31,'ficus');
 for(const s of [-1,1])for(const t of [-1,1]){
  for(const [x,z,tipo] of [[14,6,'palmera'],[6,15,'palmera'],[22,11,'grevillea'],[34,17,'verde'],[18,37,'palmera'],[41,7,'palmera'],[41,27,'verde'],[25,43,t>0?'lapacho':'verde'],[41,44,t>0?'tarco':'verde']])
   plantarCerca(x*s,z*t,tipo)
 }
 for(const s of [-1,1])for(const i of [-44,-33,-22,-10,10,22,33,44]){
  plantar(i,56.8*s,'naranjo');plantar(56.8*s,i,'naranjo')
 }
 // Manchones de color agrupados en el borde interior de cada cantero.
 for(let i=0;i<2300;i++){
  const x=azar()*99-49.5,z=azar()*99-49.5,m=margenVerde(x,z);
  if(m<.97||m>2.64)continue;
  b(plaza,x,.23,z,1.46,.69,1.38,i%2?0x486128:0x698337,copa);
  for(let j=0;j<7;j++){
   const u=x+azar()*1.92-.96,v=z+azar()*1.92-.96;
   b(plaza,u,.205,v,.85,.46,.85,0x56722d,copa);
   b(plaza,u,.437,v,.248,.186,.23,[0xf99141,0xf4c65c,0xe56867,0xffede0][i%4],copa)
  }
 }
 function banco(x,z,a,l){
  const p=group(plaza,x,0,z,a),madera=0x935c3d;
  for(let j=0;j<4;j++){
   b(p,0,.54,-.21+j*.14,l,.09,.129,madera);
   b(p,0,.69+j*.134,-.32-j*.021,l,.116,.082,madera)
  }
  for(const s of [-1,1]){
   b(p,l*.36*s,.27,0,.109,.54,.55,metal);
   b(p,l*.36*s,.794,-.427,.092,.614,.089,metal,cube,.166);
   block(x+s*l*.237*Math.cos(a),z-s*l*.237*Math.sin(a),.66+.46*l*Math.abs(Math.cos(a)),.66+.46*l*Math.abs(Math.sin(a)))
  }
 }
 for(const s of [-1,1]){
  for(const i of [-38,-27,-15,15,27,38]){
   banco(i,s*53.3,s>0?PI:0,2.71);banco(53.3*s,i,-s*PI/2,2.71)
  }
  for(const z of [fuenteZ,retretaZ])for(const a of [.36,.62,.88]){
   const t=s*(z===fuenteZ?PI-a:a);
   banco(10.91*Math.sin(t),z+10.91*Math.cos(t),t+PI,2.49)
  }
 }
 return {caminos,agua,reloj,margenVerde}
}

// Cartel de la esquina de San Martín, orientado hacia Casapan.
// Contornos de las dos inscripciones, sin dependencia de fuentes al jugar.
function cartelTucuman(plaza){
 const x=54.34,z=-55,angulo=25*PI/180;
 const p=group(plaza,x,0,z,PI-angulo);
 b(p,0,.082,0,6.24,.164,.58,0x1c1d23);
 // Seguir la diagonal sin bloquear las esquinas libres de la vereda.
 const paso=6.24/16,c=Math.cos(angulo),s=Math.sin(angulo);
 for(let i=0;i<16;i++){
  const u=(i-7.5)*paso;
  block(x+u*c,z+u*s,paso*c+.58*s,paso*s+.58*c,1.12)
 }
 function volumen(formas,cx,y,ancho,alto,prof,color,frente){
  const geo=new T.ExtrudeGeometry(formas,{depth:1,bevelEnabled:false,curveSegments:8});
  geo.computeBoundingBox();
  const tam=geo.boundingBox.getSize(new V());
  geo.translate(-geo.boundingBox.min.x,-geo.boundingBox.min.y,0);
  geo.scale(ancho/tam.x,alto/tam.y,prof);
  b(p,cx-ancho/2,y,frente-prof,1,1,1,color,geo)
 }
 const corazon=new T.Shape();
 corazon.moveTo(0,0);
 corazon.bezierCurveTo(-.14,.14,-.54,.45,-.54,.72);
 corazon.bezierCurveTo(-.54,1.04,-.17,1.1,0,.86);
 corazon.bezierCurveTo(.17,1.1,.54,1.04,.54,.72);
 corazon.bezierCurveTo(.54,.45,.14,.14,0,0);
 const rojo=new T.ExtrudeGeometry(corazon,{depth:.21,bevelThickness:.024,bevelSize:.025,bevelSegments:3,curveSegments:20});
 b(p,-2.36,.212,-.105,1,1,1,0xf20532,rojo);
 function letras(contornos){
  const trazo=new T.ShapePath();
  for(const [op,a,b,c,d] of contornos){
   if(op==='M')trazo.moveTo(a,b);
   if(op==='L')trazo.lineTo(a,b);
   if(op==='Q')trazo.quadraticCurveTo(a,b,c,d)
  }
  return trazo.toShapes(false)
 }
 // Tucumán
 const ciudad=letras([["M",479,0],["L",479,1218],["L",44,1218],["L",44,1466],["L",1209,1466],["L",1209,1218],["L",775,1218],["L",775,0],
  ["M",2097,0],["L",2097,159],["Q",2039,74,1944,25],["Q",1850,-24,1745,-24],["Q",1638,-24,1553,23],["Q",1468,70,1430,155],["Q",1392,240,1392,390],["L",1392,1062],["L",1673,1062],["L",1673,574],["Q",1673,350,1688,300],["Q",1704,249,1745,220],["Q",1786,190,1849,190],["Q",1921,190,1978,230],["Q",2035,269,2056,328],["Q",2077,386,2077,614],["L",2077,1062],["L",2358,1062],["L",2358,0],
  ["M",3575,748],["L",3298,698],["Q",3284,781,3234,823],["Q",3185,865,3106,865],["Q",3001,865,2938,792],["Q",2876,720,2876,550],["Q",2876,361,2940,283],["Q",3003,205,3110,205],["Q",3190,205,3241,250],["Q",3292,296,3313,407],["L",3589,360],["Q",3546,170,3424,73],["Q",3302,-24,3097,-24],["Q",2864,-24,2726,123],["Q",2587,270,2587,530],["Q",2587,793,2726,940],["Q",2865,1086,3102,1086],["Q",3296,1086,3410,1002],["Q",3525,919,3575,748],
  ["M",4487,0],["L",4487,159],["Q",4429,74,4334,25],["Q",4240,-24,4135,-24],["Q",4028,-24,3943,23],["Q",3858,70,3820,155],["Q",3782,240,3782,390],["L",3782,1062],["L",4063,1062],["L",4063,574],["Q",4063,350,4078,300],["Q",4094,249,4135,220],["Q",4176,190,4239,190],["Q",4311,190,4368,230],["Q",4425,269,4446,328],["Q",4467,386,4467,614],["L",4467,1062],["L",4748,1062],["L",4748,0],
  ["M",5018,1062],["L",5277,1062],["L",5277,917],["Q",5416,1086,5608,1086],["Q",5710,1086,5785,1044],["Q",5860,1002,5908,917],["Q",5978,1002,6059,1044],["Q",6140,1086,6232,1086],["Q",6349,1086,6430,1038],["Q",6511,991,6551,899],["Q",6580,831,6580,679],["L",6580,0],["L",6299,0],["L",6299,607],["Q",6299,765,6270,811],["Q",6231,871,6150,871],["Q",6091,871,6039,835],["Q",5987,799,5964,730],["Q",5941,660,5941,510],["L",5941,0],["L",5660,0],["L",5660,582],["Q",5660,737,5645,782],["Q",5630,827,5598,849],["Q",5567,871,5513,871],["Q",5448,871,5396,836],["Q",5344,801,5322,735],["Q",5299,669,5299,516],["L",5299,0],["L",5018,0],
  ["M",7070,738],["L",6815,784],["Q",6858,938,6963,1012],["Q",7068,1086,7275,1086],["Q",7463,1086,7555,1042],["Q",7647,997,7684,928],["Q",7722,860,7722,677],["L",7719,349],["Q",7719,209,7732,142],["Q",7746,76,7783,0],["L",7505,0],["Q",7494,28,7478,83],["Q",7471,108,7468,116],["Q",7396,46,7314,11],["Q",7232,-24,7139,-24],["Q",6975,-24,6880,65],["Q",6786,154,6786,290],["Q",6786,380,6829,450],["Q",6872,521,6950,558],["Q",7027,596,7173,624],["Q",7370,661,7446,693],["L",7446,721],["Q",7446,802,7406,836],["Q",7366,871,7255,871],["Q",7180,871,7138,842],["Q",7096,812,7070,738],
  ["M",7446,510],["Q",7392,492,7275,467],["Q",7158,442,7122,418],["Q",7067,379,7067,319],["Q",7067,260,7111,217],["Q",7155,174,7223,174],["Q",7299,174,7368,224],["Q",7419,262,7435,317],["Q",7446,353,7446,454],
  ["M",7142,1192],["L",7280,1491],["L",7595,1491],["L",7320,1192],
  ["M",8965,0],["L",8684,0],["L",8684,542],["Q",8684,714,8666,764],["Q",8648,815,8608,843],["Q",8567,871,8510,871],["Q",8437,871,8379,831],["Q",8321,791,8300,725],["Q",8278,659,8278,481],["L",8278,0],["L",7997,0],["L",7997,1062],["L",8258,1062],["L",8258,906],["Q",8397,1086,8608,1086],["Q",8701,1086,8778,1052],["Q",8855,1019,8894,967],["Q",8934,915,8950,849],["Q",8965,783,8965,660]]);
 volumen(ciudad,.61,.161,4.66,.859,.22,0x0959be,.11);
 // San Miguel de
 const nombre=letras([["M",74,477],["L",362,505],["Q",388,360,468,292],["Q",547,224,682,224],["Q",825,224,898,284],["Q",970,345,970,426],["Q",970,478,940,514],["Q",909,551,833,578],["Q",781,596,596,642],["Q",358,701,262,787],["Q",127,908,127,1082],["Q",127,1194,190,1292],["Q",254,1389,374,1440],["Q",493,1491,662,1491],["Q",938,1491,1078,1370],["Q",1217,1249,1224,1047],["L",928,1034],["Q",909,1147,846,1196],["Q",784,1246,659,1246],["Q",530,1246,457,1193],["Q",410,1159,410,1102],["Q",410,1050,454,1013],["Q",510,966,726,915],["Q",942,864,1046,810],["Q",1149,755,1208,660],["Q",1266,566,1266,427],["Q",1266,301,1196,191],["Q",1126,81,998,28],["Q",870,-26,679,-26],["Q",401,-26,252,102],["Q",103,231,74,477],
  ["M",1723,738],["L",1468,784],["Q",1511,938,1616,1012],["Q",1721,1086,1928,1086],["Q",2116,1086,2208,1042],["Q",2300,997,2338,928],["Q",2375,860,2375,677],["L",2372,349],["Q",2372,209,2386,142],["Q",2399,76,2436,0],["L",2158,0],["Q",2147,28,2131,83],["Q",2124,108,2121,116],["Q",2049,46,1967,11],["Q",1885,-24,1792,-24],["Q",1628,-24,1534,65],["Q",1439,154,1439,290],["Q",1439,380,1482,450],["Q",1525,521,1602,558],["Q",1680,596,1826,624],["Q",2023,661,2099,693],["L",2099,721],["Q",2099,802,2059,836],["Q",2019,871,1908,871],["Q",1833,871,1791,842],["Q",1749,812,1723,738],
  ["M",2099,510],["Q",2045,492,1928,467],["Q",1811,442,1775,418],["Q",1720,379,1720,319],["Q",1720,260,1764,217],["Q",1808,174,1876,174],["Q",1952,174,2021,224],["Q",2072,262,2088,317],["Q",2099,353,2099,454],
  ["M",3618,0],["L",3337,0],["L",3337,542],["Q",3337,714,3319,764],["Q",3301,815,3260,843],["Q",3220,871,3163,871],["Q",3090,871,3032,831],["Q",2974,791,2952,725],["Q",2931,659,2931,481],["L",2931,0],["L",2650,0],["L",2650,1062],["L",2911,1062],["L",2911,906],["Q",3050,1086,3261,1086],["Q",3354,1086,3431,1052],["Q",3508,1019,3548,967],["Q",3587,915,3602,849],["Q",3618,783,3618,660],
  ["M",4470,0],["L",4470,1466],["L",4913,1466],["L",5179,466],["L",5442,1466],["L",5886,1466],["L",5886,0],["L",5611,0],["L",5611,1154],["L",5320,0],["L",5035,0],["L",4745,1154],["L",4745,0],
  ["M",6178,1206],["L",6178,1466],["L",6459,1466],["L",6459,1206],
  ["M",6178,0],["L",6178,1062],["L",6459,1062],["L",6459,0],
  ["M",6721,-70],["L",7042,-109],["Q",7050,-165,7079,-186],["Q",7119,-216,7205,-216],["Q",7315,-216,7370,-183],["Q",7407,-161,7426,-112],["Q",7439,-77,7439,17],["L",7439,172],["Q",7313,0,7121,0],["Q",6907,0,6782,181],["Q",6684,324,6684,537],["Q",6684,804,6812,945],["Q",6941,1086,7132,1086],["Q",7329,1086,7457,913],["L",7457,1062],["L",7720,1062],["L",7720,109],["Q",7720,-79,7689,-172],["Q",7658,-265,7602,-318],["Q",7546,-371,7452,-401],["Q",7359,-431,7216,-431],["Q",6946,-431,6833,-338],["Q",6720,-246,6720,-104],["Q",6720,-90,6721,-70],
  ["M",6972,553],["Q",6972,384,7038,306],["Q",7103,227,7199,227],["Q",7302,227,7373,308],["Q",7444,388,7444,546],["Q",7444,711,7376,791],["Q",7308,871,7204,871],["Q",7103,871,7038,792],["Q",6972,714,6972,553],
  ["M",8697,0],["L",8697,159],["Q",8639,74,8544,25],["Q",8450,-24,8345,-24],["Q",8238,-24,8153,23],["Q",8068,70,8030,155],["Q",7992,240,7992,390],["L",7992,1062],["L",8273,1062],["L",8273,574],["Q",8273,350,8288,300],["Q",8304,249,8345,220],["Q",8386,190,8449,190],["Q",8521,190,8578,230],["Q",8635,269,8656,328],["Q",8677,386,8677,614],["L",8677,1062],["L",8958,1062],["L",8958,0],
  ["M",9864,338],["L",10144,291],["Q",10090,137,9974,56],["Q",9857,-24,9682,-24],["Q",9405,-24,9272,157],["Q",9167,302,9167,523],["Q",9167,787,9305,936],["Q",9443,1086,9654,1086],["Q",9891,1086,10028,930],["Q",10165,773,10159,450],["L",9455,450],["Q",9458,325,9523,256],["Q",9588,186,9685,186],["Q",9751,186,9796,222],["Q",9841,258,9864,338],
  ["M",9880,622],["Q",9877,744,9817,808],["Q",9757,871,9671,871],["Q",9579,871,9519,804],["Q",9459,737,9460,622],
  ["M",10388,0],["L",10388,1466],["L",10669,1466],["L",10669,0],
  ["M",12500,0],["L",12239,0],["L",12239,156],["Q",12174,65,12086,20],["Q",11997,-24,11907,-24],["Q",11724,-24,11594,124],["Q",11463,271,11463,535],["Q",11463,805,11590,946],["Q",11717,1086,11911,1086],["Q",12089,1086,12219,938],["L",12219,1466],["L",12500,1466],
  ["M",11750,554],["Q",11750,384,11797,308],["Q",11865,198,11987,198],["Q",12084,198,12152,280],["Q",12220,363,12220,527],["Q",12220,710,12154,790],["Q",12088,871,11985,871],["Q",11885,871,11818,792],["Q",11750,712,11750,554],
  ["M",13392,338],["L",13672,291],["Q",13618,137,13502,56],["Q",13385,-24,13210,-24],["Q",12933,-24,12800,157],["Q",12695,302,12695,523],["Q",12695,787,12833,936],["Q",12971,1086,13182,1086],["Q",13419,1086,13556,930],["Q",13693,773,13687,450],["L",12983,450],["Q",12986,325,13051,256],["Q",13116,186,13213,186],["Q",13279,186,13324,222],["Q",13369,258,13392,338],
  ["M",13408,622],["Q",13405,744,13345,808],["Q",13285,871,13199,871],["Q",13107,871,13047,804],["Q",12987,737,12988,622]]);
 volumen(nombre,.065,.823,2.18,.304,.103,0x4dc9ff,.148);
 for(const u of [-.81,.42,1.05])b(p,u,.814,.064,.027,.129,.028,0x174773)
}
