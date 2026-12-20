'use strict';
const T=THREE,$=id=>document.getElementById(id),PI=Math.PI,V=T.Vector3,scene=new T.Scene(),cam=new T.PerspectiveCamera(70,1,.035,500),renderer=new T.WebGLRenderer({antialias:true});
document.body.prepend(renderer.domElement);scene.add(cam);
function resize(){renderer.setPixelRatio(Math.min(devicePixelRatio,1.4));renderer.setSize(innerWidth,innerHeight);cam.aspect=innerWidth/innerHeight;cam.updateProjectionMatrix()}
onresize=resize;resize();
let seed=1991;function rand(){seed=seed*16807%2147483647;return seed/2147483647}
scene.fog=new T.FogExp2(0xca8661,.0074);
const ambiente=new T.HemisphereLight(0xffebda,0x907778,1.45);scene.add(ambiente);
let light=new T.DirectionalLight(0xffbc78,2.2);light.position.set(-45,34,-25);scene.add(light);
renderer.shadowMap.enabled=true;renderer.shadowMap.type=T.PCFSoftShadowMap;
renderer.shadowMap.autoUpdate=false;renderer.shadowMap.needsUpdate=true;
light.position.multiplyScalar(4);light.castShadow=true;
Object.assign(light.shadow.camera,{left:-108,right:108,top:100,bottom:-100,near:1,far:450});
light.shadow.camera.updateProjectionMatrix();light.shadow.mapSize.set(2048,2048);
light.shadow.bias=-.00035;light.shadow.normalBias=.045;
const root=new T.Group();scene.add(root);
function group(parent,x=0,y=0,z=0,a=0){let o=new T.Group();parent.add(o);o.position.set(x,y,z);o.rotation.y=a;return o}
let cube=new T.BoxGeometry(),ball=new T.DodecahedronGeometry(.5),round=new T.CylinderGeometry(.5,.5,1,12),cone=new T.CylinderGeometry(.25,.5,1,8),mat=new T.MeshLambertMaterial({flatShading:true}),bright=new T.MeshBasicMaterial(),cache={};
function b(p,x,y,z,w,h,d,c,g=cube,a=0,m=mat){
 let o=new T.Mesh(g,m);o.position.set(x,y,z);o.scale.set(w,h,d);o.rotation.z=a;o.userData.c=c;p.add(o);return o}
function batch(p){
 let layer=new T.Group();scene.add(layer);p.updateMatrixWorld(true);let sets={};
 p.traverse(o=>{if(o.isMesh)(sets[o.geometry.id+'-'+o.material.id]??=[]).push(o)});
 for(let arr of Object.values(sets)){let obj=new T.InstancedMesh(arr[0].geometry,arr[0].material,arr.length);
 arr.forEach((o,i)=>{obj.setMatrixAt(i,o.matrixWorld);obj.setColorAt(i,new T.Color(o.userData.c))});obj.receiveShadow=true;obj.castShadow=arr[0].material.isMeshLambertMaterial===true;layer.add(obj)}scene.remove(p);p.clear();return layer
}
function texture(w,h,draw){let c=document.createElement('canvas');c.width=w;c.height=h;draw(c.getContext('2d'),w,h);let t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;return t}
function sign(p,x,y,z,w,h,label,bg='#163437',color='#fff1ce'){
 let t=texture(1024,192,(c,W,H)=>{c.fillStyle=bg;c.fillRect(0,0,W,H);c.lineWidth=6;c.strokeStyle=c.fillStyle=color;c.strokeRect(10,10,W-20,H-20);c.font='bold 109px Arial';c.textAlign='center';c.fillText(label,512,135,955)});
 let o=b(p,x,y,z,w,h,1,0xffffff,new T.PlaneGeometry(),0,new T.MeshBasicMaterial({map:t}));return o
}
// Cielo de ceniza
const direccionSol=new V();
let sky=new T.Mesh(new T.SphereGeometry(430,48,32),new T.ShaderMaterial({side:T.BackSide,depthWrite:false,uniforms:{direccionSol:{value:direccionSol}},vertexShader:`varying vec3 v;void main(){v=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
fragmentShader:`varying vec3 v;
uniform vec3 direccionSol;
float hash(vec2 p){return fract(sin(dot(p,vec2(13.45,78.233)))*43758.54);}
float noise(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+1.),f.x),f.y);}
void main(){vec3 d=normalize(v);vec2 p=d.xz/(max(d.y,0.)+.08)*2.;float n=0.,a=.6;for(int i=0;i<6;i++){n+=noise(p)*a;p=p*2.11+1.2;a*=.52;}
float s=length(d-direccionSol);
vec3 c=mix(vec3(1.,.55,.28),vec3(.12,.19,.24),smoothstep(.04,.85,d.y));
c=mix(c,vec3(.17,.15,.16),smoothstep(.43,.97,n)*smoothstep(.0,.25,d.y)*.88);
c+=vec3(1.,.48,.15)*.12/(s+.07)+vec3(1.,.95,.65)*(1.-smoothstep(.052,.055,s));
gl_FragColor=vec4(c,1.);}`}));scene.add(sky);
// El disco solar y el halo siguen la dirección opuesta a los rayos de la luz.
sky.onBeforeRender=()=>direccionSol.subVectors(light.position,light.target.position).normalize();
let dark=0x22252a,iron=0x32302b,cream=0xecd7b4,stone=0xad9278,red=0x99432b,blue=0x235485;
let blocks=[];
const obstaculosBajos=[];
function block(x,z,w,d,altura=Infinity){
 const caja=[x-w/2,z-d/2,x+w/2,z+d/2,altura];
 blocks.push(caja);
 if(Number.isFinite(altura))obstaculosBajos.push(caja)
}
const suelosDisparo=[];
function ground(x,z,w,d,y,col,tile){
 let t=texture(512,512,(c,W,H)=>{c.fillStyle=col;c.fillRect(0,0,W,H);for(let i=0;i<28000;i++){c.fillStyle=rand()<.5?'#00000019':'#ffeedd12';c.fillRect(rand()*512,rand()*512,rand()*6,rand()*5)}
 if(tile){c.strokeStyle='#27171766';for(let i=0;i<512;i+=64)for(let j=0;j<512;j+=128)c.strokeRect(j+(i%128?0:-64),i,128,64)}
 for(let i=0;i<7;i++){c.beginPath();let x=rand()*512,y=rand()*512;c.moveTo(x,y);for(let j=0;j<16;j++)c.lineTo(x+=rand()*12-4,y+=rand()*16-6);c.strokeStyle='#140e0e60';c.stroke()}});
 t.wrapS=t.wrapT=T.RepeatWrapping;t.repeat.set(w/8,d/8);t.anisotropy=4;
 let o=new T.Mesh(new T.PlaneGeometry(w,d),new T.MeshLambertMaterial({map:t}));o.receiveShadow=true;o.rotation.x=-PI/2;o.position.set(x,y,z);scene.add(o);o.updateMatrixWorld();suelosDisparo.push(o)
}
ground(0,95,520,580,-.07,'#514d49');ground(77,149,21,144,0,'#b89880',true);ground(79,273,19,74,0,'#b89880',true);
function column(p,x,y,z,h,w=.8){
 b(p,x,y+h/2,z,w,h,w,cream,round);
 for(let j of [0,.3,h-.35,h])b(p,x,y+j,z,w*1.42,.24,w*1.42,cream)
}
function arch(p,x,y,z,w,h,c=dark){
 b(p,x,y+(h-w/2)/2,z,w,h-w/2,.25,c);
 b(p,x,y+h-w/2,z,w,.26,w,c,round).rotation.x=PI/2
}
function cross(p,x,y,z){b(p,x,y,z,.12,2,.12,iron);b(p,x,y+.36,z,1.1,.12,.12,iron)}
function dome(p,x,y,z,r,c){
 for(let [dy,w,h] of [[0,2,.6],[.46,2.2,.28],[.9,1.9,.8],[1.32,1.38,.5],[1.62,.7,.24],[1.9,.24,.5]])b(p,x,y+dy*r,z,w*r,h*r,w*r,c,round);
 cross(p,x,y+2.45*r,z)
}
const ciudad=construirCiudad();
block(51.7,79.15,36.8,4.9);
// Mobiliario por delante de los frentes. Se conserva el paso central en Congreso.
for(let [x,z,w,d] of [[71.84,202,1.96,7.12],[71.96,214,1.98,7.4],[85.55,298,1.22,14.5],[77.98,26.32,1.33,1.56],[77.98,31.58,1.33,1.56],[22.89,79.69,3.7,1.35],[7.06,79.47,4.61,1.2]])block(x,z,w,d);

// Veredas, sendas y pavimento peatonal. Las líneas municipales no son paralelas perfectas.
for(let [x,z,w,d] of [[0,-76,132,7],[0,77.2,134,7],[-76,-3,7,124],[76,-4,7,124],[-60,82,19,8]]){
 ground(x,z,w,d,.011,'#978c7b',true)
}
for(let i of [-1,1])for(let j of [-1,1])for(let k=0;k<9;k++){
 b(root,i*55,.013,j*(61.6+k*1.25),3.9,.012,.59,0xcac2a7);
 b(root,i*(61.6+k*1.25),j<0?.018:.017,j*53,.57,.012,3.8,0xcac2a7)
}
for(let i=0;i<34;i++)for(let s of [-1,1])b(root,76+s*3.15,.013,85+i*4,1.13,.012,1.13,0x664e43).rotation.y=.785;
for(let [x,z,lab,a] of [[-49,-75,'SAN MARTÍN',0],[75,-29,'LAPRIDA',-PI/2],[-76,36,'25 DE MAYO',PI/2],[26,76,'24 DE SEPTIEMBRE',PI],[74,218,'CRISÓSTOMO ÁLVAREZ',PI]]){
 let q=group(root,x,0,z,a);b(q,0,1.54,0,.11,3.12,.11,iron,round);sign(q,0,3.09,.1,3.15,.59,lab,'#16404a')
}
const plazaIndependencia=construirPlaza();
function shadow(x,z,w,d){b(root,x,.024,z,w,.013,d,0x423931,round)}
function lamp(x,z){block(x,z,.25,.25);
 b(root,x,2.4,z,.15,4.8,.15,iron,round);b(root,x,.5,z,.45,1,.45,iron,cone);
 b(root,x,4.7,z,.85,.13,.85,dark);b(root,x,5.2,z,.55,1,.55,0xffce78,round,0,bright);b(root,x,5.8,z,1,.44,1,iron,cone)
}
function tree(x,z,palm){
 let h=5+rand()*6;shadow(x,z,4,3);block(x,z,.8,.8);
 b(root,x,h/2,z,.83,h,.84,0x42342b,cone);
 for(let i=0;i<12;i++){
 let q=group(root,x,h,z,i*2.4),c=[0x4c5032,0x353f2a,0x626037,0x393827][i%4];
 if(palm){b(q,1.44,.24,0,3.4,.32,.87,c,ball,.15+rand()*.35);b(q,3.28,-.28,0,2.85,.32,.72,c,ball,-.85)}
 else{b(q,1,-1,0,.21,4,.2,0x392f26,round,-.7);b(q,rand()*3.6,rand()*3,0,4+rand()*4,3+rand()*4,4.8,c,ball,rand())}
 }}
for(let s of [-1,1])for(let t of [-1,1]){
 for(let i of [10,28,45,58]){lamp(i*s,58*t);if(i<58)lamp(58*s,i*t)}
}
for(let i of [96,132,167,201,248,271,302])lamp(i>240?83:79.34,i);
for(let i of [104,144,199,244,273]){let x=i>220?74:73.67;b(root,x,.43,i,.98,.86,.98,0x924932,round);b(root,x,1.08,i,1.63,1.12,1.47,0x374329,ball);block(x,i,1,1)}

function barricade(x,z,angle){
 let p=group(root,x,0,z,angle);
 for(let j=-3;j<=3;j++){
 b(p,j*3,.87,0,2.93,1.85,1.45,0x71675c);
 for(let s of [-1,1])b(p,j*3+s*.7,1,0,.52,1.55,1.5,0xb67328,cube,-.45);
 b(p,j*3,2.9,0,.19,3,.19,iron,cube,rand()*.24)}
 for(let i=0;i<8;i++)b(p,0,2.1+i*.27,0,20,.074,.08,iron,cube,rand()*.05);
 for(let s of [-1,1])sign(p,0,2.77,s*.3,5.2,1.17,'ZONA CERRADA','#982916').rotation.y=s>0?0:PI
}
for(let s of [-1,1]){for(let t of [-1,1])barricade(81*s,69*t,PI/2);barricade(71*s,-80,0)}
barricade(-71,81,0);barricade(61,229,PI/2);barricade(93,230,PI/2);
function barricadaBaja(x,z,transversal){
 const largo=3.6,fondo=.64,altura=.76;
 const pieza=group(root,x,0,z,transversal?PI/2:0);
 b(pieza,0,.12,0,largo,.24,fondo,0x71675c);
 b(pieza,0,.49,0,largo-.12,.54,fondo-.22,0x9b9080);
 for(const lado of [-1,1])for(const u of [-1.15,-.4,.4,1.15]){
  b(pieza,u,.47,lado*.215,.22,.42,.015,0xdb9d34,cube,-.38)
 }
 block(x,z,transversal?fondo:largo,transversal?largo:fondo,altura)
}
barricadaBaja(-16,-53,false);
barricadaBaja(57,64,true);
barricadaBaja(78.7,377,false);
sign(root,75.5,4.1,81,7.7,1.18,'CONGRESO   ↑', '#164743').rotation.y=PI;
for(let x of [71.5,79.5])b(root,x,2,81,.14,4.3,.14,iron)
let flames=[];
// Unidades de emergencias estacionadas. El frente apunta al eje X negativo.
const balizas=[];
const haloBaliza=texture(96,96,c=>{
 const g=c.createRadialGradient(48,48,0,48,48,48);
 g.addColorStop(0,'white');g.addColorStop(.24,'rgba(255,255,255,.36)');
 g.addColorStop(1,'rgba(255,255,255,0)');
 c.fillStyle=g;c.fillRect(0,0,96,96)
});
function instalarBalizas(x,z,a){
 // Fuera de root para que el agrupado estático no congele las luces.
 const techo=group(scene,x,0,z,a);
 const luz=new T.PointLight(0xffffff,0,14,2);
 techo.add(luz);
 const focos=[-1,1].map(lado=>{
  const color=new T.Color(lado<0?0xff1424:0x146bff);
  const lente=new T.Mesh(cube,new T.MeshBasicMaterial({color}));
  lente.position.set(-1.18,2.99,lado*.45);
  lente.scale.set(.32,.17,.85);
  const halo=new T.Sprite(new T.SpriteMaterial({map:haloBaliza,color,blending:T.AdditiveBlending,depthWrite:false}));
  halo.position.set(-1.18,3.1,lado*.74);
  halo.scale.setScalar(2.3);
  techo.add(lente,halo);
  return {lado,color,lente,halo}
 });
 balizas.push({luz,focos})
}
function actualizarBalizas(t){
 balizas.forEach(({luz,focos},i)=>{
  const fase=(t+i*.37)%1.4;
  const activo=fase<.7?0:1;
  const pulso=Math.pow(Math.sin(PI*(fase%.7)/.7),2);
  const foco=focos[activo];
  luz.position.set(-1.18,3.22,foco.lado*1.14);
  luz.color.copy(foco.color);
  luz.intensity=125*pulso;
  for(const f of focos){
   const brillo=f===foco?pulso:0;
   f.lente.material.color.copy(f.color).multiplyScalar(.26+brillo*1.6).addScalar(.32*brillo);
   f.halo.material.opacity=brillo*.9
  }
 })
}
function ambulancias(){
 const blanco=0xf4f5f3,goma=0x181b20,vidrio=0x22384a,franja=0xf34c0b,metal=0xb4bdc2;
 const plano=new T.PlaneGeometry();
 const rotulo=new T.MeshLambertMaterial({map:texture(1024,384,c=>{
  c.fillStyle='#f4f5f3';c.fillRect(0,0,1024,384);
  c.fillStyle='#15202b';c.textAlign='center';
  c.font='bold 54px Arial';c.fillText('ECO 8',250,57);
  c.font='bold 62px Arial';c.fillText('AMBULANCIA',272,367);
  c.save();c.translate(260,187);c.fillStyle='#194caa';
  for(let i=0;i<3;i++){c.fillRect(-34,-111,68,222);c.rotate(PI/3)}
  c.restore();c.fillStyle='white';c.fillRect(256,110,8,154);
  c.beginPath();
  for(let y=0;y<124;y++)c.lineTo(260+19*Math.sin(y*.11),119+y);
  c.strokeStyle='white';c.lineWidth=7;c.stroke();
  c.strokeStyle=c.fillStyle='#bf1423';c.lineWidth=14;c.beginPath();
  c.ellipse(745,194,190,125,0,0,PI*2);c.stroke();
  c.font='900 164px Arial';c.fillText('107',745,251)
 })});
 const siprosa=new T.MeshLambertMaterial({map:texture(512,96,c=>{
  c.fillStyle='#f4f5f3';c.fillRect(0,0,512,96);
  c.fillStyle='#182233';c.font='bold 74px Arial';c.textAlign='center';c.fillText('SIPROSA',256,76)
 })});
 function perfil(puntos,ancho){
  const forma=new T.Shape(puntos.map(([x,y])=>new T.Vector2(x,y)));
  return new T.ExtrudeGeometry(forma,{depth:ancho,bevelEnabled:false}).translate(0,0,-ancho/2)
 }
 const carroceria=perfil([[-3,.47],[3,.47],[3,2.66],[2.87,2.8],[-1.35,2.8],[-1.59,2.66],[-2.34,1.58],[-2.94,1.37],[-3,1.18]],2);
 const ventana=perfil([[-2.19,1.59],[-1.49,2.58],[-.74,2.58],[-.74,1.59]],2.018);
 for(const [x,z,a] of [[80.5,346.75,-1.22],[-55,73,.43]]){
  const p=group(root,x,0,z,a);
  // Dividir la colisión para seguir el ángulo sin bloquear las esquinas libres.
  const u=Math.cos(a),v=Math.sin(a);
  for(let j=-2.5;j<=2.5;j++)block(x+j*u,z-j*v,Math.abs(u)+2*Math.abs(v),Math.abs(v)+2*Math.abs(u));
  b(p,0,.035,0,6.6,.018,2.5,0x302d2b,round);
  b(p,0,0,0,1,1,1,blanco,carroceria);
  b(p,0,0,0,1,1,1,vidrio,ventana);
  b(p,-1.972,2.105,0,.055,1.22,1.87,vidrio,cube,-.607);
  b(p,-1.18,2.86,0,.34,.12,1.79,goma);
  instalarBalizas(x,z,a);
  b(p,0,.65,0,6.16,.32,2.06,goma);
  b(p,-3.025,1.04,0,.09,.49,1.12,goma);
  for(let j=0;j<3;j++)b(p,-3.08,.91+j*.12,0,.025,.028,1.03,metal);
  b(p,3.015,1.36,0,.04,.2,2,franja);
  b(p,3.03,1.71,0,.025,1.92,.026,goma);
  for(const lado of [-1,1]){
   b(p,.02,1.36,lado*1.008,5.77,.19,.02,franja);
   b(p,1.17,2.1,lado*1.017,3.32,1.245,1,blanco,plano,0,rotulo).rotation.y=lado>0?0:PI;
   b(p,-1.18,1.03,lado*1.017,.92,.173,1,blanco,plano,0,siprosa).rotation.y=lado>0?0:PI;
   b(p,-.62,1.73,lado*1.012,.025,1.84,.02,metal);
   b(p,-.87,1.5,lado*1.04,.23,.05,.06,goma);
   b(p,-2.02,1.7,lado*1.13,.08,.07,.29,goma);
   b(p,-2.02,1.87,lado*1.23,.16,.35,.17,goma);
   b(p,-3.02,1.1,lado*.78,.1,.285,.39,0xe1eced);
   b(p,3.04,1.16,lado*.9,.09,.65,.15,0xbc2024);
   b(p,3.035,2.03,lado*.46,.05,.78,.78,vidrio);
   for(const eje of [-2.02,2.02]){
    for(const [r,d,w,c] of [[.98,1.04,.035,goma],[.9,1,.29,goma],[.57,1.15,.03,metal],[.29,1.17,.035,iron]])
     b(p,eje,.455,lado*d,r,w,r,c,round).rotation.x=PI/2
   }
  }
 }
}
ambulancias();
function car(x,z,a,fire){
 let p=group(root,x,0,z,a);block(x,z,Math.abs(Math.cos(a))*2.5+2.5,Math.abs(Math.sin(a))*2.5+2.5);
 shadow(x,z,4,3);b(p,0,.84,0,4.8,.85,2.17,0x513329);b(p,.15,1.46,0,2.83,.81,1.94,dark);b(p,.15,1.94,0,2.78,.17,2,iron);
 for(let s of [-1,1])for(let t of [-1,1]){
 b(p,s*1.54,.5,t*1.06,1,.29,1,0x191919,round).rotation.x=PI/2;b(p,s*2.4,.95,t*.72,.1,.28,.5,red)}
 if(fire)flames.push([x,z])
}
for(let a of [[-69,-46,1.3,1],[69,-28,1.8,1],[7,67,.3,1],[-40,72,-.6],[55,71,0],[32,-71,.2,1],[86,228,1.3,1],[66,229,1.3]])car(...a);

function bicicletaAchilata(x,z){
 const bici=group(root,x,-.07,z);
 const cuadro=0x292d29,acero=0xa8aaa0,marfil=0xd6cfb2,rojoCaja=0x9b302d;
 const ejeVertical=new V(0,1,0);
 function tubo(inicio,fin,diametro,color){
  const a=new V(...inicio),delta=new V(...fin).sub(a),largo=delta.length();
  a.addScaledVector(delta,.5);
  const malla=b(bici,a.x,a.y,a.z,diametro,largo,diametro,color,round);
  malla.quaternion.setFromUnitVectors(ejeVertical,delta.divideScalar(largo))
 }
 function rueda(cx,radio){
  const aro=b(bici,cx,radio,0,1,1,1,0x22211e,new T.TorusGeometry(radio-.033,.033,8,32));
  aro.scale.z=1.2;
  b(bici,cx,radio,0,1,1,1,acero,new T.TorusGeometry(radio-.071,.011,6,32));
  b(bici,cx,radio,0,.104,.153,.104,acero,round).rotation.x=PI/2;
  for(let i=0;i<20;i++){
   const angulo=i*2*PI/20;
   const borde=[cx+(radio-.071)*Math.cos(angulo),radio+(radio-.071)*Math.sin(angulo),0];
   tubo([cx,radio,i%2===0?.05:-.05],borde,.009,acero)
  }
  b(bici,cx,radio,0,1,1,1,0x585b52,new T.TorusGeometry(radio+.026,.024,8,24,PI)).scale.z=2.1
 }
 rueda(-.91,.41);rueda(.86,.35);
 const ejeTrasero=[-.91,.41,0],pedalier=[-.32,.34,0],asiento=[-.55,.92,0];
 const direccionArriba=[.42,1.02,0],direccionAbajo=[.55,.67,0];
 for(const [a,d,ancho] of [
  [ejeTrasero,asiento,.035],[ejeTrasero,pedalier,.035],[asiento,pedalier,.059],
  [asiento,direccionArriba,.049],[pedalier,direccionAbajo,.058],[direccionAbajo,direccionArriba,.047],
  [asiento,[-.59,1.05,0],.032],[direccionArriba,[.355,1.31,0],.03]
 ])tubo(a,d,ancho,cuadro);
 for(const lado of [-1,1]){
  tubo([.55,.7,.043*lado],[.86,.35,.051*lado],.029,cuadro);
  tubo([.355,1.31,0],[.235,1.385,.23*lado],.025,acero);
  tubo([.235,1.385,.23*lado],[.134,1.379,.3*lado],.036,cuadro);
  tubo([-.87,.868,.13*lado],[-.91,.41,.065*lado],.019,acero);
  tubo([-.32,.34,.065*lado],[-.24,.34+.118*lado,.14*lado],.022,acero);
  b(bici,-.24,.34+.118*lado,.19*lado,.105,.027,.13,cuadro);
 }
 tubo([-.49,.35,.045],[-.66,.024,.23],.02,acero);
 b(bici,-.58,1.056,0,.268,.072,.157,0x241f20,ball);
 b(bici,-.32,.34,.05,.219,.025,.219,acero,round).rotation.x=PI/2;
 tubo([-.91,.382,.052],[-.32,.25,.064],.015,cuadro);
 tubo([-.91,.447,.052],[-.32,.436,.064],.015,cuadro);

 // Parrilla trasera y fardo cubierto, como en la bicicleta de referencia.
 b(bici,-.98,.877,0,.48,.052,.31,marfil);
 b(bici,-1.01,1.022,0,.46,.29,.33,0xac3130,ball);
 b(bici,-1.12,.948,0,.23,.17,.36,0xc04039,ball);
 b(bici,-.97,1.013,0,.032,.268,.35,0x684232);
 b(bici,-1.225,.868,0,.019,.049,.13,rojoCaja);

 // Caja térmica delantera con tapa, bisagras y carteles pintados en chapa.
 const centroCaja=.84,alturaCaja=.995,anchoCaja=.89,fondoCaja=.65,altoCaja=.51;
 for(const lado of [-1,1]){
  tubo([.86,.35,.056*lado],[.95,.763,.27*lado],.032,acero);
  tubo([.48,.76,.25*lado],[1.22,.76,.25*lado],.038,cuadro)
 }
 b(bici,centroCaja,alturaCaja,0,anchoCaja,altoCaja,fondoCaja,marfil);
 b(bici,centroCaja,.751,0,.911,.035,.667,rojoCaja);
 b(bici,centroCaja,1.262,0,.93,.063,.69,0xb5b3a1);
 b(bici,centroCaja-.03,1.301,-.07,.185,.023,.042,cuadro);
 for(const lado of [-1,1]){
  b(bici,centroCaja-.2,1.228,lado*.337,.071,.057,.019,acero);
  b(bici,centroCaja+.23,1.228,lado*.337,.071,.057,.019,acero)
 }
 const pintura=texture(512,320,c=>{
  c.fillStyle='#ded8c2';c.fillRect(0,0,512,320);
  c.strokeStyle='#a5a18e';c.lineWidth=4;c.strokeRect(10,10,492,300);
  c.textAlign='center';c.textBaseline='middle';c.fillStyle='#a82625';
  c.font='bold 108px "Arial Narrow", Arial, sans-serif';
  c.fillText('HELADOS',256,93,450);
  c.fillText('ACHILATA',256,226,450);
  c.fillStyle='#ad5143';c.fillRect(28,153,456,5);
  c.fillStyle='#777369';
  for(const px of [18,494])for(const py of [18,302]){
   c.beginPath();c.arc(px,py,3,0,2*PI);c.fill()
  }
 });
 const cartel=new T.MeshBasicMaterial({map:pintura,color:0xffefdf});
 const frente=new T.PlaneGeometry();
 for(const lado of [-1,1]){
  b(bici,centroCaja,alturaCaja-.002,lado*.327,.84,.43,1,0xffffff,frente,0,cartel).rotation.y=lado===1?0:PI;
 }
 b(bici,1.287,alturaCaja-.002,0,.594,.43,1,0xffffff,frente,0,cartel).rotation.y=PI/2;
 block(x,z,2.62,.71)
}
bicicletaAchilata(-31.4,-61.5);

for(let i=0;i<2200;i++){
 let x=rand()*154-77,z=rand()*154-77;
 const ancho=rand()*.47,largo=rand()*.32,giro=rand()*6;
 if(Math.max(Math.abs(x),Math.abs(z))<59){
  if(i%4===0)b(root,x,.016,z,.16,.013,.077,i%3?0x87552c:0x9a7527,ball).rotation.y=giro
 }else b(root,x,.046,z,ancho,.02,largo,[0x563c2b,0xc3a887,0x2a2726][i%3]).rotation.y=giro
}
// Volúmenes de fondo fuera del perímetro
for(let [x,z,a,width,alto] of [[-104,83,PI,45,30],[105,-80,0,50,18],[102,221,0,29,18],[51,221,0,34,14],[51,237,PI,35,10],[104,238,PI,33,9]]){
 let f=group(root,x,0,z,a);
 b(f,0,alto/2,-6,width,alto,12,stone);
 for(let j=0;j<alto-2;j+=3.51){b(f,0,j+.1,.2,width,.29,.48,cream);for(let i=1;i<width/3.3;i++)b(f,-width/2+i*3.3,j+1.83,0,1.73,2.15,.23,dark)}
}
// Paseo Congresal. Dos accesos entre los canteros y una galería de puestos.
const canteros=[[237,242],[248,262],[268,277]];
ground(64,257,17,41,.022,'#ba9570',true);
b(root,56,2,257,1,4,41,cream);
for(const z of [237,277])b(root,64,1.7,z,16,3.4,.35,stone);
for(const [inicio,fin] of canteros){
 const z=(inicio+fin)/2;
 block(68,z,6,fin-inicio);
 b(root,68,.18,z,6,.36,fin-inicio,cream);
 b(root,68,.39,z,5.6,.12,fin-inicio-.4,0x606337);
 tree(68,z,false);
 for(let i=inicio+1;i<fin;i+=1.3){
  for(const x of [65.7,70.3]){
   b(root,x,.65,i,1,.7,1.3,0x53623a,ball);
   b(root,x,.96,i,.46,.28,.5,0xcf5c45,ball)
  }
 }
}
for(const z of [245,265]){
 const acceso=group(root,71.7,0,z,PI/2);
 for(const lado of [-1,1]){
  b(acceso,lado*2.65,1.75,0,.28,3.5,.28,iron);
  block(71.7,z+lado*2.65,.32,.32)
 }
 sign(acceso,0,3.21,.16,5.7,.84,'PASEO DE LOS ARTESANOS','#265454');
 b(acceso,0,3.68,0,6,.14,.65,red);
 lamp(64.6,z+2.4)
}
for(let i=0;i<9;i++){
 const puesto=group(root,58,0,239.4+i*4.4,PI/2);
 const tela=[0x256662,0xb65937,0xca913c][i%3];
 b(puesto,0,.52,1.01,4.18,1,.86,0x784129);
 b(puesto,0,1.04,1.01,4.27,.1,1,stone);
 for(const lado of [-1,1]){
  b(puesto,2.06*lado,1.65,1.51,.14,3.3,.14,iron);
  b(puesto,0,3.48,.5+lado*1.1,4.4,.17,2.32,red).rotation.x=lado*.29
 }
 b(puesto,0,2.92,2.64,4.32,.38,.09,tela);
 for(let j=-2;j<=2;j++){
  const x=j*.71;
  b(puesto,x,1.96,-1.39,.68,1.95,.1,j%2?tela:cream);
  for(const y of [1.37,1.53,2.44])b(puesto,x,y,-1.31,.68,.09,.06,j%2?cream:red);
  b(puesto,x,1.29,1,.44,.45,.44,j%2?red:stone,ball);
  b(puesto,x,1.51,1,.21,.18,.21,red,round)
 }
}
// Último tramo peatonal y cruce de San Lorenzo.
ground(78,340,14,60,.01,'#bc997b',true);
ground(80,378,95,16,.01,'#575454');
ground(80,415,100,60,0,'#514d49');
for(let z=310;z<370;z+=2){
 for(const x of [74,82])b(root,x,.025,z,.58,.02,.58,0x835541).rotation.y=PI/4
}
function frenteSur(x,z,angulo,ancho,alto,color){
 const f=group(root,x,0,z,angulo);
 b(f,0,alto/2,-6,ancho,alto,12,color);
 for(const y of [.35,4.1,alto-.4,alto])b(f,0,y,.09,ancho,.24,.49,cream);
 const n=Math.round(ancho/3.3),paso=ancho/n;
 for(let i=0;i<n;i++){
  const u=(i+.5)*paso-ancho/2;
  b(f,u,1.72,.09,paso*.78,3.4,.15,0x233539);
  b(f,u,1.69,.21,.11,3.38,.13,iron);
  b(f,u,3.48,.72,paso*.96,.13,1.59,color===stone?0x285953:red).rotation.x=.27;
  for(let y=5.78;y<alto-1;y+=3.25){
   b(f,u,y,.1,1.84,2.46,.26,cream);
   b(f,u,y,.25,1.51,2.19,.11,dark);
   b(f,u,y-.97,.56,2.02,.14,1.12,stone);
   for(let j=-4;j<=4;j++)b(f,u+j*.22,y-.49,1,.045,.98,.05,iron);
   b(f,u,y,1,2,.07,.08,iron)
  }
 }
}
frenteSur(84.6,315,-PI/2,19.8,11,stone);
frenteSur(84.6,332,-PI/2,14.2,8,0xe4bb8b);
frenteSur(84.6,362.1,-PI/2,15.8,6,cream);
frenteSur(100.6,370,0,32,8,stone);
frenteSur(48.6,384,PI,24,7.6,stone);
frenteSur(109.6,383,PI,22,12,cream);
frenteSur(79.5,421,PI,30,8,stone);
construirCruceSanLorenzo();
construirCasaHistorica();
construirFeriaSur();
construirTribunal();
const portonTematica=construirPlazaTematica();
let aperturaTematica=0;
for(const z of [314,333,353,369])lamp(82.9,z);
const posteEsquina=group(root,80.4,0,369.6);
b(posteEsquina,0,1.7,0,.12,3.4,.12,iron);
block(80.4,369.6,.2,.2);
sign(posteEsquina,0,3.18,-.1,3.48,.58,'SAN LORENZO').rotation.y=PI;
sign(posteEsquina,-.1,2.54,0,3.48,.58,'CONGRESO').rotation.y=-PI/2;
const entorno=batch(root);

// La normal de cada arco apunta a la salida libre hacia la calle.
const portales=group(scene);
portales.visible=false;
const extremosPortal=[
 {x:-74.5,z:54,nx:1,nz:0,nombre:'La Pizzada'},
 {x:62.4,z:265,nx:1,nz:0,nombre:'Paseo de los Artesanos'},
 {x:57.91,z:-74.5,nx:0,nz:1,nombre:'Casapan'}
];
const tiempoPortal={value:0};
function crearArco(){
 const arco=new T.Group();
 const campo=new T.ShaderMaterial({
  uniforms:{tiempo:tiempoPortal},side:T.DoubleSide,transparent:true,depthWrite:false,
  vertexShader:`
   varying vec2 punto;
   void main(){
    punto=position.xy;
    gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
   }`,
  fragmentShader:`
   uniform float tiempo;
   varying vec2 punto;
   void main(){
    float r=length(punto);
    if(r>2.25)discard;
    float a=atan(punto.y,punto.x);
    float distancia=abs(r-1.54);
    float borde=exp(-distancia*8.);
    float onda=sin(a*3.+r*9.-tiempo*2.8)+.35*sin(a*7.-tiempo*2.+r*12.);
    float hilo=pow(.5+.5*cos(r*24.+onda*3.-tiempo*4.),6.);
    float interior=1.-smoothstep(1.47,1.54,r);
    vec3 color=mix(vec3(.13,.06,.49),vec3(.04,.72,.95),.5+.32*onda);
    color+=vec3(.24,.55,.8)*hilo+vec3(.5,1.,1.)*borde;
    float alpha=interior*(.52+.27*hilo)+borde;
    // Los destellos atraviesan el borde y se apagan a distinta altura.
    for(int i=0;i<16;i++){
     float k=float(i);
     float fase=fract(tiempo*.61+k*.618);
     float ang=k*2.4+tiempo*.43;
     vec2 centro=vec2(cos(ang),sin(ang))*(1.34+fase*.66);
     vec2 d=abs(punto-centro);
     float luz=sin(fase*3.14159)*exp(-min(d.x,d.y)*96.-max(d.x,d.y)*12.);
     color+=vec3(2.,2.,1.6)*luz;
     alpha+=luz*3.;
    }
    gl_FragColor=vec4(color,clamp(alpha,0.,1.));
   }`
 });
 const disco=new T.Mesh(new T.PlaneGeometry(4.5,4.5),campo);
 disco.position.y=1.81;
 arco.add(disco);
 const aro=group(arco,0,1.81,0);
 const segmento=new T.TorusGeometry(1.72,.105,8,18,PI/3-.1);
 const guia=new T.TorusGeometry(1.85,.024,6,18,PI/3-.29);
 for(let i=0;i<6;i++){
  part(aro,0,0,0,1,1,1,0x314354,segmento,i*PI/3+.05);
  part(aro,0,0,0,1,1,1,0x65ffff,guia,i*PI/3+.145,true)
 }
 part(arco,0,.1,0,3,.17,1.6,0x263540,round);
 part(arco,0,.19,0,2.72,.025,1.41,0x53eaff,round,0,true);
 part(arco,0,.22,0,2.51,.05,1.22,0x132736,round);
 return arco
}
const modeloPortal=crearArco();
for(const {x,z,nx,nz} of extremosPortal){
 const arco=modeloPortal.clone();
 arco.position.set(x,0,z);arco.rotation.y=Math.atan2(nx,nz);
 portales.add(arco);
 const marca=document.createElementNS('http://www.w3.org/2000/svg','circle');
 marca.setAttribute('cx',x);marca.setAttribute('cy',z);
 marca.setAttribute('r',5);marca.setAttribute('fill','#12334c');
 marca.setAttribute('stroke','#65ffff');marca.setAttribute('stroke-width',2.5);
 $('jugadorMapa').before(marca)
}
// La salida no forma parte de la red de teletransporte.
const salidaFinal=modeloPortal.clone();
salidaFinal.position.set(casaHistorica.mastil+5,0,casaHistorica.eje);
salidaFinal.rotation.y=PI/2;
scene.add(salidaFinal);
let tiempoAvisoSalida=0;
function activarSalida(activa){
 tiempoAvisoSalida=activa?6:0;
 $('cartelSalida').hidden=!activa;
 if(activa){
  $('cartelOleada').hidden=true;
  audioJuego.aperturaPortal()
 }
 salidaFinal.userData.abierta=activa;
 salidaFinal.traverse(o=>{
  if(o.material?.isShaderMaterial||o.material?.isMeshBasicMaterial)o.visible=activa
 })
}
activarSalida(false);
const avisoPortal=$('avisoPortal');
let portalDeLlegada=null;
function destinoPortal(indice,sentido){
 return extremosPortal[(indice+sentido+extremosPortal.length)%extremosPortal.length]
}
function enUmbral(frente,lateral){
 return Math.abs(frente)<=.48&&Math.abs(lateral)<=1.22
}
function salirDelPortal(posicion,destino,lateral=0){
 posicion.x=destino.x+1.6*destino.nx+lateral*destino.nz;
 posicion.z=destino.z+1.6*destino.nz-lateral*destino.nx
}
function salirZombi(zombi,destino){
 // Elegir el hueco más despejado del arco sin caer encima del jugador.
 const punto=new V();
 let mejorEspacio=-1,mejorLateral=0;
 for(const lateral of [0,-1.1,1.1]){
  salirDelPortal(punto,destino,lateral);
  if(!free(punto.x,punto.z))continue;
  const distancia=Math.hypot(punto.x-cam.position.x,punto.z-cam.position.z);
  if(distancia<.8)continue;
  let espacio=Math.min(1,distancia);
  for(const otro of mobs){
   if(otro===zombi)continue;
   const u=otro.p.position;
   espacio=Math.min(espacio,Math.hypot(punto.x-u.x,punto.z-u.z))
  }
  if(espacio>mejorEspacio){
   mejorEspacio=espacio;
   mejorLateral=lateral
  }
 }
 if(mejorEspacio>=0)salirDelPortal(zombi.p.position,destino,mejorLateral)
}
function actualizarPortales(p,dx,dz){
 for(const [i,origen] of extremosPortal.entries()){
  const x=p.x-origen.x,z=p.z-origen.z;
  if(x*x+z*z>36)continue;
  const frente=x*origen.nx+z*origen.nz;
  const lateral=x*origen.nz-z*origen.nx;
  // Entrar por detrás recorre el circuito en sentido inverso.
  const sentido=frente>=0?1:-1;
  const destino=destinoPortal(i,sentido);
  if(!enUmbral(frente,lateral)){
   // Al salir, esperar a que el jugador se vuelva o retroceda hacia el aro.
   if(origen===portalDeLlegada&&frente>=1.59&&x*Math.sin(yaw)+z*Math.cos(yaw)<=0)return;
   portalDeLlegada=null;
   const texto='Portal → '+destino.nombre;
   if(avisoPortal.textContent!==texto)avisoPortal.textContent=texto;
   return
  }
  avisoPortal.textContent='';
  portalDeLlegada=destino;
  // La llegada queda fuera del umbral, incluso con el personaje quieto.
  salirDelPortal(p,destino);
  // La dirección de marcha apunta hacia afuera aun si se cruza de espaldas.
  yaw=(dx||dz?Math.atan2(dz,dx):-PI/2)-Math.atan2(destino.nz,destino.nx);
  pitch=0;
  limpiarEfectos();
  audioJuego.teletransporte();
  $('destelloPortal').textContent=destino.nombre;
  $('destelloPortal').animate([{opacity:1},{opacity:.8,offset:.3},{opacity:0}],1100);
  return
 }
 portalDeLlegada=null;
 if(avisoPortal.textContent)avisoPortal.textContent=''
}
let embers=new T.InstancedMesh(ball,bright,flames.length*52);embers.frustumCulled=false;scene.add(embers);
let dummy=new T.Object3D();
function fireFX(time){
 actualizarBalizas(time);
 flames.forEach(([x,z],j)=>{for(let i=0;i<52;i++){
 let t=(time*(i<26?.71:.093)+i*.618)%1,a=i<26?1-t:1+t*5;
 dummy.position.set(x+Math.cos(i*37)*a+t*(i<26?0:6),1+t*(i<26?3.7:23),z+Math.sin(i*17)*a*.6);dummy.scale.set(a,a*1.8,a);dummy.rotation.z=i+time;dummy.updateMatrix();
 embers.setMatrixAt(j*52+i,dummy.matrix);embers.setColorAt(j*52+i,new T.Color(i<26?t<.4?0xffce47:0xfe5212:i%2?0x453931:0x392f2d))
 }});embers.instanceMatrix.needsUpdate=embers.instanceColor.needsUpdate=true
}
let ash=new T.BufferGeometry();ash.setAttribute('position',new T.Float32BufferAttribute(Array.from({length:2700},()=>rand()*70-35),3));let dust=new T.Points(ash,new T.PointsMaterial({color:0xffbc82,size:.041}));scene.add(dust);
// Personajes
function part(p,x,y,z,w,h,d,c,g=cube,a=0,lit=false){
 let o=b(p,x,y,z,w,h,d,c,g,a);o.material=cache[c]??=lit?new T.MeshBasicMaterial({color:c}):new T.MeshLambertMaterial({color:c,flatShading:true});return o
}
let mobs=[];
const encerrados=[];
const habitantesCasa=[];
const zombieComun={energia:3,escala:1.12,velocidad:1,hablaAlMorir:true};
const zombiePayaso={energia:7,escala:1.27,velocidad:.72,hablaAlMorir:false};
const payasoAzul={...zombiePayaso,velocidad:1.6};
function crearBarrasZombie(energia){
 return Array.from({length:energia},(_,indice)=>{
  const valor=indice+1,segmento=180/energia;
  const color=valor/energia>=.8?'#a8cf65':valor/energia>=.5?'#ffaa51':'#ec6049';
  const mapa=texture(192,52,c=>{
   c.fillStyle='#141418';c.fillRect(0,0,192,52);
   c.strokeStyle='#eee2cc';c.lineWidth=3;c.strokeRect(1.5,1.5,189,49);
   c.fillStyle='#fff5dd';c.font='bold 22px sans-serif';c.textAlign='center';
   c.fillText(valor+' / '+energia,96,24);
   for(let i=0;i<energia;i++){
    c.fillStyle=i<valor?color:'#494341';
    c.fillRect(8+i*segmento,31,segmento-4,13)
   }
  });
  return new T.SpriteMaterial({map:mapa,depthWrite:false,fog:false,transparent:true})
 })
}
const barrasZombie=crearBarrasZombie(zombieComun.energia);
const barrasPayaso=crearBarrasZombie(zombiePayaso.energia);
const restosZombie=group(scene),muertesZombie=[];
const frasesZombie=Object.keys(vocesZombie);
let ultimaFraseZombie=null;
function elegirFraseZombie(){
 const opciones=frasesZombie.filter(frase=>frase!==ultimaFraseZombie);
 ultimaFraseZombie=opciones[Math.floor(Math.random()*opciones.length)]??frasesZombie[0];
 return ultimaFraseZombie
}
const subtituloZombie=$('fraseZombie');
let tiempoFrase=0;
function animarMuerte(m,direccion){
 const materiales=new Map(),piezas=[];
 const partes=[m.head,...m.limbs.flatMap(([brazo,pierna])=>[brazo,pierna]),m.body];
 for(const parte of partes){
  // Cada grupo conserva su pose al separarse del modelo animado.
  restosZombie.attach(parte);
  parte.traverse(objeto=>{
   if(!objeto.isMesh)return;
   const original=objeto.material;
   if(!materiales.has(original))materiales.set(original,original.clone());
   objeto.material=materiales.get(original)
  });
  const caja=new T.Box3().setFromObject(parte);
  const pivote=group(restosZombie,...caja.getCenter(new V()).toArray());
  pivote.attach(parte);
  const impulso=pivote.position.clone().sub(m.p.position).setY(0).normalize();
  impulso.multiplyScalar(1.3+Math.random()*2).addScaledVector(direccion,1.65);
  impulso.y=1.25+Math.random()*2.4;
  piezas.push({pivote,impulso,giro:new V(4+Math.random()*5,Math.random()*9-4.5,Math.random()*10-5),
   piso:Math.max(.12,caja.getSize(new V()).y*.32),rebotes:0,quieta:false})
 }
 muertesZombie.push({piezas,materiales,tiempo:0});
 scene.remove(m.p);
 if(!m.tipo.hablaAlMorir)return;
 const frase=elegirFraseZombie();
 subtituloZombie.textContent=frase;subtituloZombie.hidden=false;tiempoFrase=2;
 const distancia=Math.hypot(m.p.position.x-cam.position.x,m.p.position.z-cam.position.z);
 audioJuego.frase(frase,distancia)
}
function retirarRestos(muerte){
 for(const pieza of muerte.piezas)restosZombie.remove(pieza.pivote);
 for(const material of muerte.materiales.values())material.dispose()
}
function actualizarMuertes(dt){
 if(tiempoFrase>0&&(tiempoFrase-=dt)<=0)subtituloZombie.hidden=true;
 for(let i=muertesZombie.length-1;i>=0;i--){
  const muerte=muertesZombie[i];
  muerte.tiempo+=dt;
  if(muerte.tiempo>=2.6){
   retirarRestos(muerte);muertesZombie.splice(i,1);continue
  }
  for(const pieza of muerte.piezas){
   if(pieza.quieta)continue;
   const {pivote,impulso,giro,piso}=pieza;
   move(pivote.position,impulso.x*dt,impulso.z*dt);
   impulso.y-=11*dt;pivote.position.y+=impulso.y*dt;
   pivote.rotation.x+=giro.x*dt;pivote.rotation.y+=giro.y*dt;pivote.rotation.z+=giro.z*dt;
   if(pivote.position.y>piso||impulso.y>0)continue;
   pivote.position.y=piso;
   if(++pieza.rebotes<3){
    impulso.y=-impulso.y*.27;impulso.x*=.39;impulso.z*=.39;giro.multiplyScalar(.53)
   }else{
    pieza.quieta=true;
    pivote.position.y+=.026-new T.Box3().setFromObject(pivote).min.y
   }
  }
  if(muerte.tiempo>1.5){
   for(const material of muerte.materiales.values()){
    if(!material.transparent){
     material.transparent=true;material.depthWrite=false;material.needsUpdate=true
    }
    material.opacity=(2.6-muerte.tiempo)/1.1
   }
  }
 }
}
const bonetePayaso=new T.ConeGeometry(.5,1,10);
// Se inclina la punta y se conserva horizontal el borde que apoya en la cabeza.
const verticesBonete=bonetePayaso.getAttribute('position');
for(let i=0;i<verticesBonete.count;i++){
 verticesBonete.setX(i,verticesBonete.getX(i)-.29*(verticesBonete.getY(i)+.5))
}
bonetePayaso.computeVertexNormals();
const payasoNegro={...payasoAzul,velocidad:1.95};
function vestirPayaso(body,head,limbs,azul,negro){
 const tela=negro?0x121119:azul?0x1554dd:0xb92429,oscuro=negro?0x24212b:azul?0x0d1a53:0x67191e;
 const ribete=negro?0x837986:azul?0x81c6ff:0xc89754,franja=negro?0x433746:azul?0x3582ff:0xd2443d;
 const blanco=azul?0xc3d3e2:0xd7cfc0;
 const bonete=group(head,0,.29,-.02);
 part(bonete,0,.33,0,.39,.66,.40,tela,bonetePayaso);
 part(bonete,0,.012,0,.405,.044,.415,ribete,round);
 part(head,0,.047,.24,.085,.071,.072,oscuro,ball);
 for(const lado of [-1,1]){
  part(head,lado*.132,.044,.181,.089,.095,.051,azul?0x56638f:0xd1b8b4,ball);
  part(head,lado*.09,.18,.203,.124,.051,.034,azul?0x090c1c:0x4a282d,cube,lado*.24);
  part(body,lado*.216,.69,.034,.36,.135,.479,oscuro,ball,lado*.31);
  part(body,lado*.185,.27,.178,.026,.43,.024,franja,cube,lado*.22)
 }
 part(body,0,.054,0,.62,.085,.4,oscuro);
 for(const y of [.29,.44,.57])part(body,0,y,.191,.07,.073,.04,ribete,ball);
 for(const [brazo,pierna] of limbs){
  part(brazo,0,-.445,.014,.215,.126,.248,ribete,round);
  part(brazo,0,-.49,.014,.214,.024,.246,oscuro,round);
  part(brazo,0,-.78,.058,.185,.212,.191,blanco);
  part(pierna,0,-.36,.141,.029,.639,.021,franja,cube,-.09);
  part(pierna,0,-.785,.113,.291,.193,.49,oscuro,ball)
 }
 if(negro){
  for(const lado of [-1,1]){
   const punta=part(head,lado*.19,.45,-.05,.21,.52,.22,0x17131b,bonetePayaso,-lado*.63);
   part(punta,0,.5,0,.28,.13,.29,0xa39aa0,ball);
   part(head,lado*.14,.012,.206,.028,.14,.028,0x28171f,cube,lado*.28)
  }
 }
 if(!azul&&!negro)return;
 // Maquillaje de arlequín, sonrisa curva y gorguera plisada.
 part(bonete,-.113,.66,0,.12,.13,.12,blanco,ball);
 for(const lado of [-1,1]){
  part(head,lado*.21,.19,-.035,.2,.24,.29,tela,ball);
  part(head,lado*.092,.072,.205,.031,.114,.017,0x10122b,cube,lado*.18);
  part(head,lado*.112,-.031,.222,.132,.061,.03,0x380d25,cube,lado*.53)
 }
 for(let i=-3;i<=3;i++){
  const y=-.055+i*i*.0037;
  part(head,i*.036,y,.243,.034,.062,.024,0xffedcc,bonetePayaso,PI)
 }
 for(let i=0;i<12;i++){
  const a=2*PI*i/12;
  part(body,.244*Math.cos(a),.731,.118+.207*Math.sin(a),.163,.113,.166,i%2?ribete:blanco,ball)
 }
}
const dama1810={...zombieComun,vestido:true,colores:[0x8c334d,0x2b7276,0x684584]};
const caballero1810={...zombieComun,vestido:false,colores:[0x182943,0x43332c,0x243c35]};
function vestirEpoca(body,head,limbs,tipo,n,color){
 const encaje=0xffedcd,oro=0xd9a64c,pelo=0x302222;
 const acento=[0xba763a,0x92373b,0x927744][n];
 if(tipo.vestido){
  // La falda nace bajo el busto y se ensancha hasta los tobillos.
  part(body,0,-.17,0,1.21,1.24,1.07,color,cone);
  part(body,0,.43,0,.69,.105,.54,oro,round);
  part(body,0,.64,.16,.49,.19,.19,encaje,ball);
  part(body,0,.61,.263,.09,.12,.04,oro,ball);
  for(let i=0;i<18;i++){
   const a=i*PI/9;
   const pliegue=group(body,0,0,0,a);
   part(pliegue,0,-.19,.417,.09,1.13,.09,color,round).rotation.x=-.22;
   part(pliegue,0,-.73,.53,.23,.13,.13,encaje,ball);
   part(pliegue,0,-.59,.5,.21,.035,.09,oro)
  }
  part(head,0,.28,-.21,.43,.43,.38,pelo,ball);
  for(let i=-3;i<=3;i++){
   part(head,i*.046,.423,-.113,.033,.24-.012*i*i,.045,oro,cube,-i*.11);
   part(head,i*.056,.53-.006*i*i,-.113,.05,.05,.05,encaje,ball)
  }
  for(const [brazo,,s] of limbs){
   part(brazo,0,-.087,0,.39,.41,.39,color,ball);
   part(brazo,0,-.26,0,.29,.09,.31,encaje,round);
   part(head,s*.18,.19,.025,.113,.29,.18,pelo,ball);
   part(head,s*.19,.024,.071,.055,.105,.054,oro,ball)
  }
 }else{
  part(head,0,.354,0,.71,.06,.64,0x201d21,round);
  part(head,0,.53,0,.486,.36,.47,0x252329,round);
  part(head,0,.411,0,.5,.076,.485,acento,round);
  part(body,0,.36,.212,.34,.63,.064,acento);
  part(body,0,.683,.223,.33,.17,.105,encaje);
  for(const [brazo,,s] of limbs){
   part(body,s*.225,.399,.242,.14,.68,.078,color,cube,-s*.18);
   part(body,s*.17,.56,.29,.096,.31,.046,color,cube,-s*.47);
   part(body,s*.135,-.182,-.19,.26,.68,.092,color,cube,s*.12);
   part(body,s*.084,.682,.306,.175,.126,.083,0x301e24,ball);
   part(brazo,0,-.53,.04,.187,.34,.217,color);
   part(brazo,0,-.707,.047,.197,.082,.226,encaje);
   for(let j=0;j<3;j++)part(body,s*.059,.17+j*.127,.255,.047,.047,.035,oro,ball)
  }
 }
}
function zombie(x,z,n,tipo=zombieComun,grupo=mobs){
 const negro=tipo===payasoNegro,azul=tipo===payasoAzul,esPayaso=negro||azul||tipo===zombiePayaso;
 const p=group(scene,x,0,z),body=group(p,0,.86,0),head=group(body,0,.88,.12),limbs=[];
 const skin=negro?0xd6ccbf:azul?0xc3d3e2:esPayaso?0xd7cfc0:0x888a70;
 const shirt=tipo.colores?.[n]??(negro?0x17151b:azul?0x1545c3:esPayaso?0x991e28:[0x4d564e,0x633b31,0x49404a,0x6a5943][n%4]);
 const pantalon=negro?0x25212a:azul?0x112d81:esPayaso?0x861b24:0x292833;
 part(body,0,.37,0,.59,.76,.36,shirt,cube,.07);part(body,.09,.5,.186,.19,.38,.02,0x511e17,cube,-.34);
 for(let j=0;j<5;j++)part(body,-.22+j*.112,.04,.022,.108,.12+rand()*.17,.34,shirt,cube,rand()*.28);
 part(body,-.125,.49,.185,.123,.12,.02,0x35282a,cube,.32);
 part(body,0,.76,0,.22,.27,.24,skin);
 part(head,0,.13,0,.39,.48,.42,skin,ball);part(head,0,.06,.04,.304,.32,.29,skin);
 if(!azul&&!negro)for(let j=0;j<4;j++)part(head,-.073+j*.042,-.041,.223,.031,.038,.012,0xc6b892);
 part(head,0,.049,.202,.052,.094,.065,skin,ball);
 part(head,0,-.063,.2,.21,.11,.035,0x300e0c,cube,-.12);
 part(head,0,.28,-.03,.4,.16,.36,0x342927,ball);
 for(let s of [-1,1]){
 part(head,.087*s,.126,.173,.132,.104,.06,azul?0x080b19:0x342523,cube,s*.17);
 part(head,.084*s,.12,.21,.067,.043,.016,negro?0xff183c:azul?0x60faff:0xff7228,cube,azul?s*.26:0,true);
 let arm=group(body,.35*s,.62,0),leg=group(p,s*.154,.89,0);limbs.push([arm,leg,s]);arm.rotation.z=s*.16;
 part(arm,0,-.19,0,.192,.42,.235,shirt);part(arm,0,-.535,.05,.145,.41,.16,skin,cube,.08*s);for(let j=0;j<4;j++)part(arm,-.065+j*.042,-.92,.08,.032,.14+rand()*.045,.049,skin,cube,j*.09-.16);
 part(arm,0,-.78,.057,.18,.21,.175,0x65342a);
 part(leg,0,-.42,0,.25,.86,.27,pantalon);part(leg,0,-.79,.06,.27,.2,.42,0x231e1d)
 }
 if(esPayaso)vestirPayaso(body,head,limbs,azul,negro);
 if(tipo.colores)vestirEpoca(body,head,limbs,tipo,n,shirt);
 part(p,0,.067,0,1,.016,.72,0x38312c,round);
 const barras=esPayaso?barrasPayaso:barrasZombie;
 const barra=new T.Sprite(barras[tipo.energia-1]);
 barra.position.set(0,esPayaso?1.22:tipo.colores?.98:.64,0);barra.scale.set(.88,.24,1);
 barra.raycast=()=>{};barra.visible=false;head.add(barra);
 p.scale.setScalar(tipo.escala);
 const flanco=(n%2===0?1:-1)*(.26+Math.random()*.46);
 const personaje={p,head,body,limbs,barra,barras,tipo,life:tipo.energia,n,cd:0,
  flanco,desvio:flanco,rumbo:flanco,proximoGiro:clock+Math.random()*1.5};
 grupo.push(personaje);
 return personaje
}
function poblarCasa(){
 const patios=[[56,288,53,296],[29,296,24,288],[2,287,-3,295]];
 for(const [n,[x,z,u,v]] of patios.entries()){
  zombie(x,z,n,dama1810,habitantesCasa);
  zombie(u,v,n,caballero1810,habitantesCasa)
 }
 for(const m of habitantesCasa)m.p.rotation.y=PI/2
}
function poblarTematica(){
 for(let n=0;n<20;n++){
  const x=42+(n%5)*6.5,z=352+Math.floor(n/5)*3.6;
  const m=zombie(x,z,n,zombieComun,encerrados);
  m.deTematica=true;
  m.p.visible=false
 }
}
function ajustarPorton(apertura){
 aperturaTematica=apertura;
 const giro=2.19*T.MathUtils.smoothstep(apertura,0,1);
 portonTematica.children[0].rotation.y=giro;
 portonTematica.children[1].rotation.y=-giro
}
function actualizarPorton(p,dt){
 if(aperturaTematica===1)return;
 const centro=portonTematica.position;
 if(aperturaTematica===0&&Math.hypot(p.x-centro.x,p.z-centro.z)>6)return;
 ajustarPorton(Math.min(1,aperturaTematica+dt/1.1));
 if(aperturaTematica<1)return;
 actualizarPasoTematica();
 for(const m of encerrados){
  m.p.visible=true;
  mobs.push(m)
 }
 encerrados.length=0
}
function actualizarEncerrados(p,dt){
 // El patio libre queda entre el escenario, los canteros y las rejas.
 const cerca=p.z>290;
 const haciaCongreso=T.MathUtils.smoothstep(p.x,52,72);
 const haciaSanLorenzo=T.MathUtils.smoothstep(p.z,353,370);
 for(const m of encerrados){
  m.p.visible=cerca;
  if(!cerca)continue;
  const u=m.p.position,fase=clock*.69+m.n*2.41;
  const columna=m.n%5,fila=Math.floor(m.n/5);
  const destinoX=T.MathUtils.lerp(42+columna*6.5,62+columna*1.9,haciaCongreso)+.73*Math.sin(fase);
  const destinoZ=T.MathUtils.lerp(352+fila*3.6,359+fila*1.65,haciaSanLorenzo)+.64*Math.cos(fase);
  const dx=destinoX-u.x,dz=destinoZ-u.z;
  const distancia=Math.hypot(dx,dz);
  const paso=Math.min(1,dt*1.8/Math.max(.01,distancia));
  u.x+=dx*paso;u.z+=dz*paso;
  m.p.rotation.y=distancia>1?Math.atan2(dx,dz):Math.atan2(p.x-u.x,p.z-u.z);
  animateMob(m,clock*4+m.n,Math.min(1,distancia))
 }
}
let tool=group(cam,.29,-.29,-.57);
const modeloPulso=group(tool),modelosMejora=construirMejoras(tool);
for(let [w,h,d,y,z,c] of [[.26,.22,.69,0,0,0x22262a],[.22,.15,.45,.065,-.26,0x535253],[.14,.05,.54,.14,-.1,0x1e2226],[.19,.24,.09,0,.33,0x414849],[.12,.047,.01,.036,.38,0x4deadd],[.16,.16,.24,0,-.43,0x171c20]])part(modeloPulso,0,y,z,w,h,d,c,cube,0,c===0x4deadd);
for(let s of [-1,1])for(let i=0;i<5;i++)part(modeloPulso,.131*s,.04,.18-i*.078,.012,.066,.039,0xff752b,cube,0,true);
part(modeloPulso,-.141,-.114,-.13,.19,.2,.31,0x322820,ball);part(modeloPulso,-.241,-.21,.12,.21,.21,.6,0x433e34).rotation.y=-.35;
const armas=[
 {id:'pulso',nombre:'Pulso',modelo:modeloPulso,carga:24,intervalo:.145,color:0x8eeeff,boca:[0,.03,-.65],ancho:.035,duracion:.075,radioVisual:0},
 {id:'rifle',nombre:'Sniper',modelo:modelosMejora.rifle,carga:12,intervalo:.29,color:0xffdc76,boca:[0,.055,-.83],ancho:.018,duracion:.065,radioVisual:0},
 {id:'prisma',nombre:'Prisma de Ají',modelo:modelosMejora.prisma,carga:18,intervalo:.145,color:0xd87dff,boca:[0,.10,-.65],ancho:.052,duracion:.15,radioVisual:0},
 {id:'volcan',nombre:'Volcán de Picante',modelo:modelosMejora.volcan,carga:8,intervalo:.42,color:0xff813f,boca:[0,.05,-.75],ancho:.13,duracion:.24,radioVisual:2.7}
];
let armaActual=armas[0];
for(const arma of armas.slice(1))arma.modelo.visible=false;
let flash=part(tool,0,.03,-.65,.27,.27,.48,0x75eaff,ball,0,true);tool.visible=false;
// El destello cambia de color sin compartir el material con otras mallas.
flash.material=flash.material.clone();


let mode='start',yaw=0,pitch=0,keys={},health,energy,wave,kills,delay,cd,reload,hit,ouch,firing=false,tiroPendiente=false,clock=0,step=0;
const alturaSalto=1.15,duracionSalto=.68;
const gravedadSalto=8*alturaSalto/duracionSalto**2,impulsoSalto=4*alturaSalto/duracionSalto;
let alturaPies=0,velocidadVertical=0,apoyado=true;
// Trazo breve del pulso y partículas de contacto reutilizables.
const haloTex=texture(128,128,c=>{
 const g=c.createRadialGradient(64,64,0,64,64,64);
 g.addColorStop(0,'white');g.addColorStop(.16,'#ffffffbf');g.addColorStop(.51,'#ffffff3a');g.addColorStop(1,'#ffffff00');
 c.fillStyle=g;c.fillRect(0,0,128,128)
});
let brillo=new T.Sprite(new T.SpriteMaterial({map:haloTex,transparent:true,depthWrite:false,blending:T.AdditiveBlending}));
flash.add(brillo);brillo.scale.set(6,6,1);brillo.material.depthTest=false;brillo.renderOrder=2;
const trazo=new T.Mesh(cube,new T.MeshBasicMaterial({color:0x8eeeff,transparent:true,depthWrite:false,blending:T.AdditiveBlending}));
scene.add(trazo);trazo.visible=false;
const chispas=Array.from({length:96},()=>{
 let o=new T.Mesh(ball,new T.MeshBasicMaterial({color:0x98faff}));
 scene.add(o);o.visible=false;return {o,v:new V(),vida:0}
});
const ramales=Array.from({length:2},()=>{
 const tramo=new T.Mesh(cube,trazo.material.clone());
 scene.add(tramo);tramo.visible=false;return tramo
});
const onda=group(scene);
const anillosImpacto=[0,.95].map(angulo=>{
 const anillo=new T.Mesh(new T.TorusGeometry(.5,.021,8,36),trazo.material.clone());
 anillo.rotation.x=angulo;onda.add(anillo);return anillo
});
const luzImpacto=new T.PointLight(0xffffff,0,7);
onda.add(luzImpacto);onda.visible=false;
let siguiente=0,tiempoPulso=0,tiempoOnda=0;
const destinoPulso=new V();
function pulso(dist,acierto,critico){
 const mejorada=armaActual!==armas[0];
 ray.ray.at(acierto?dist:alcanceDisparo,destinoPulso);
 tiempoPulso=armaActual.duracion;
 if(!acierto)return;
 if(mejorada){
  onda.position.copy(destinoPulso);
  onda.lookAt(cam.position);
  tiempoOnda=.46;
  luzImpacto.color.setHex(armaActual.color);
  for(const anillo of anillosImpacto)anillo.material.color.copy(luzImpacto.color)
 }
 for(let j=0;j<(mejorada?28:11);j++){
  const a=chispas[siguiente++%chispas.length],t=j*2.4,rapidez=mejorada?4.1:2;
  a.o.position.copy(destinoPulso);a.vida=(mejorada?.25:.12)+Math.random()*.18;
  a.o.material.color.set(mejorada&&j%4===0?0xfff5df:critico&&!mejorada?0xffaf57:armaActual.color);
  a.v.set(Math.cos(t)*rapidez,Math.random()*rapidez*1.7-1,Math.sin(t)*rapidez).addScaledVector(ray.ray.direction,-1.4)
 }
}
function ajustarTrazo(malla,desde,hasta,ancho,opacidad){
 malla.position.lerpVectors(desde,hasta,.5);
 malla.lookAt(hasta);malla.scale.set(ancho,ancho,desde.distanceTo(hasta));
 malla.material.opacity=opacidad;malla.visible=true
}
function limpiarEfectos(){
 tiempoPulso=tiempoOnda=0;
 trazo.visible=flash.visible=onda.visible=false;
 for(const tramo of ramales)tramo.visible=false;
 for(const chispa of chispas){chispa.vida=0;chispa.o.visible=false}
}
function efectos(dt){
 for(const tramo of ramales)tramo.visible=false;
 trazo.visible=flash.visible=tiempoPulso>0;
 if(tiempoPulso>0){
  const inicio=flash.getWorldPosition(new V()),fin=destinoPulso;
  const progreso=tiempoPulso/armaActual.duracion;
  trazo.material.color.setHex(armaActual.color);
  ajustarTrazo(trazo,inicio,fin,armaActual.ancho,.72*progreso);
  const lateral=new V(1,0,0).applyQuaternion(cam.quaternion);
  if(armaActual.id==='prisma'){
   for(const [i,color] of [0x9deeff,0xff96f0].entries()){
    const tramo=ramales[i];tramo.material.color.setHex(color);
    ajustarTrazo(tramo,inicio.clone().addScaledVector(lateral,i===0?-.11:.11),fin,.025,.83*progreso)
   }
  }
  if(armaActual.id==='volcan'){
   ramales[0].material.color.setHex(0xfff0a7);
   ajustarTrazo(ramales[0],inicio,fin,.041,progreso)
  }
  const destello=armaActual===armas[0]?1:1.4;
  flash.scale.set(.105,.105,.24).multiplyScalar((.34+progreso*.64)*destello);
  flash.material.color.setHex(armaActual.color);
  brillo.material.color.setHex(armaActual.color)
 }
 tiempoPulso=Math.max(0,tiempoPulso-dt);
 onda.visible=tiempoOnda>0;
 if(onda.visible){
  const opacidad=tiempoOnda/.46;
  const alcance=armaActual.radioVisual||1.35;
  onda.scale.setScalar(.23+(1-opacidad)*alcance*2);
  luzImpacto.intensity=13*opacidad;
  for(const anillo of anillosImpacto)anillo.material.opacity=opacidad*.85;
  tiempoOnda=Math.max(0,tiempoOnda-dt)
 }
 for(let a of chispas){
  a.o.visible=a.vida>0;if(!a.o.visible)continue;
  a.o.scale.setScalar(a.vida*.26);a.o.position.addScaledVector(a.v,dt);a.v.y-=8*dt;a.vida-=dt
 }
}
// Límites interpolados por frente. El lateral de la Catedral también delimita Congreso.
const finCongreso=398;
function limite(calle,v,signo){
 // Las ochavas dejan paso entre ambas veredas hasta la barricada sur.
 if(signo>0&&v>=380.8)return Math.min(75.1,71+(v-380.8)*.87);
 if(signo<0&&v>=381.8)return Math.max(83.8,88.2-(v-381.8)*1.04);
 if(v>=369.1&&signo>0)return 52;
 if(v>=370)return 97;
 if(signo>0){
  if(v>=365)return 72-(v-365)*4/3.5;
  if(v>=feriaSur.norte&&v<=feriaSur.sur)return v<feriaSur.recodo?feriaSur.fondo:feriaSur.oeste;
  if(v>=278&&v<308)return 74.5;
  if(v>=308)return 72;
  if(v>=238&&v<=276)return 59.65
 }else{
  if(v>=343&&v<=350.5)return 86.36;
  if(v>=305)return 83.6
 }
 const f=frentes.find(f=>f.s===calle&&v>=f.a[1]-.04&&v<=f.b[1]+.04);
 return f?f.a[0]+(f.b[0]-f.a[0])*(v-f.a[1])/(f.b[1]-f.a[1])+signo*.7:signo>0?71.8:80.1
}
// El plano usa X hacia el este y Z hacia el sur, igual que la escena.
const senderos=[];
for(const {a,d} of plazaIndependencia.caminos)senderos.push('M'+a.x+' '+a.z+'L'+d.x+' '+d.z);
$('senderosMapa').setAttribute('d',senderos.join(' '));
$('fachadasMapa').setAttribute('d',frentes.filter(f=>f.k!=='feria').map(f=>'M'+f.a.join(' ')+'L'+f.b.join(' ')).join(' '));
for(const [inicio,fin] of canteros){
 const jardin=document.createElementNS('http://www.w3.org/2000/svg','rect');
 jardin.setAttribute('x',65);jardin.setAttribute('y',inicio);
 jardin.setAttribute('width',6);jardin.setAttribute('height',fin-inicio);
 jardin.setAttribute('fill','#455d50');
 $('calleCongreso').after(jardin)
}
const bordesCongreso=[[],[]];
for(let z=78;z<=finCongreso;z++){
 bordesCongreso[0].push(limite(z<236?'A':'C',z,1)+' '+z);
 bordesCongreso[1].push(limite(z<236?'B':'D',z,-1)+' '+z)
}
$('calleCongreso').setAttribute('d','M'+bordesCongreso[0].concat(bordesCongreso[1].reverse()).join('L')+'Z');
function actualizarMinimapa(p){
 // La plaza queda entera en el encuadre inicial. El mapa acompaña la salida por Congreso.
 const centroX=Math.max(0,p.x-66),centroZ=Math.max(0,p.z-58);
 $('planoHud').setAttribute('viewBox',[centroX-95,centroZ-95,190,190].join(' '));
 $('jugadorMapa').setAttribute('transform','translate('+p.x+' '+p.z+') rotate('+(-yaw*180/PI)+')')
}
function solapaCaja(x,z,r,a){return x>a[0]-r&&x<a[2]+r&&z>a[1]-r&&z<a[3]+r}
function free(x,z,r=.41,altura=0){
 let dentro=x>-78.25+r&&x<78.45-r&&z>-77.49+r&&z<79.72-r;
 if(!dentro){
  if(z<78||z>finCongreso-r)return false;
  if(z>221+r&&z<236-r){if(x<62+r||x>92-r)return false}
  else{
   let oeste=z<236?limite('A',z,1):limite('C',z,1),este=z<236?limite('B',z,-1):limite('D',z,-1);
   const patio=aperturaTematica===1&&z>350.55+r&&z<369.1&&x>38+r;
   const casa=z>casaHistorica.norte+r&&z<casaHistorica.sur-r&&x>casaHistorica.fondo+r;
   if((x<oeste+r&&!patio&&!casa)||x>este-r)return false
  }
 }
 for(let a of blocks)if(altura<a[4]&&solapaCaja(x,z,r,a))return false;return true
}
function move(p,x,z,altura=0){if(free(p.x+x,p.z,.41,altura))p.x+=x;if(free(p.x,p.z+z,.41,altura))p.z+=z}
const idx=(x,z)=>Math.round(x)+99+200*(Math.round(z)+82),nav=new Int32Array(200*(finCongreso+85)),pass=nav.slice(),queue=nav.slice(),dirs=[1,-1,200,-200];
for(let z=-80;z<=finCongreso;z++)for(let x=-80;x<=97;x++)pass[idx(x,z)]=+free(x,z,.53);
// El recorrido se calcula desde el jugador hacia los zombis. Cada salida
// conecta con las dos entradas que desembocan en ella, en sentido inverso.
const entradasPorSalida=new Map();
const portalPorEntrada=new Map();
const pasoCerrado=new Int32Array(nav.length);
for(const [i,origen] of extremosPortal.entries()){
 const {x,z,nx,nz}=origen;
 const frente=idx(x+nx*.5,z+nz*.5),dorso=idx(x-nx*.5,z-nz*.5);
 // Para cambiar de cara a pie hay que rodear el arco.
 for(let lado=-1;lado<=1;lado++){
  const delta=lado*(nz-200*nx);
  pasoCerrado[frente+delta]=dorso+delta;
  pasoCerrado[dorso+delta]=frente+delta
 }
 for(const sentido of [1,-1]){
  const entrada=sentido===1?frente:dorso;
  const destino=destinoPortal(i,sentido);
  const punto=new V();
  salirDelPortal(punto,destino);
  const salida=idx(punto.x,punto.z);
  if(!entradasPorSalida.has(salida))entradasPorSalida.set(salida,[]);
  entradasPorSalida.get(salida).push(entrada);
  portalPorEntrada.set(entrada,{origen,destino,salida})
 }
}
let last=-1;
function actualizarPasoTematica(){
 // Sólo cambia el patio. La reja y los canteros siguen siendo obstáculos.
 for(let z=350;z<=369;z++){
  for(let x=38;x<=73;x++)pass[idx(x,z)]=+free(x,z,.53)
 }
 last=-1
}
function flow(p){
 let start=idx(p.x,p.z);if(!pass[start])start=dirs.map(d=>start+d).find(k=>pass[k])??start;if(last===start)return;last=start;nav.fill(-1);nav[start]=0;queue[0]=start;
 for(let i=0,n=1;i<n;i++){
  const k=queue[i];
  for(const d of dirs){
   const vecino=k+d;
   if(vecino===pasoCerrado[k]||!pass[vecino]||nav[vecino]>=0)continue;
   queue[n++]=vecino;nav[vecino]=nav[k]+1
  }
  const entradas=entradasPorSalida.get(k);
  if(!entradas)continue;
  for(const entrada of entradas){
   if(nav[entrada]>=0)continue;
   queue[n++]=entrada;nav[entrada]=nav[k]+1
  }
 }
}
const premiosMilanesa=group(scene);
const milanesas=[];
const plantillaMilanesa=modeloMilanesa(new T.Group());
const aroMilanesa=new T.TorusGeometry(.55,.025,7,36);
const materialAroMilanesa=new T.MeshBasicMaterial({color:0xffc668,transparent:true,opacity:.85});
const cartelMejora=$('mejora');
let tiempoMejora=0;
const inventario=new Map();
function equipar(arma){
 if(inventario.has(armaActual)){
  inventario.set(armaActual,{energia:energy,recarga:reload})
 }
 const estado=inventario.get(arma)??{energia:arma.carga,recarga:0};
 inventario.set(arma,estado);
 armaActual.modelo.visible=false;
 armaActual=arma;
 arma.modelo.visible=true;
 flash.position.set(...arma.boca);
 energy=estado.energia;reload=estado.recarga;
 armas.forEach((item,i)=>{
  const casilla=$('arsenal').children[i];
  const estado=item===armaActual?'equipada':inventario.has(item)?'disponible':'bloqueada';
  casilla.dataset.estado=estado;
  casilla.setAttribute('aria-label',(i+1)+'. '+item.nombre+', '+estado)
 });
 limpiarEfectos()
}
const rotuloMilanesa=new T.SpriteMaterial({
 map:texture(256,80,c=>{
  c.fillStyle='#192821';c.strokeStyle='#ffd778';c.lineWidth=5;
  c.beginPath();c.roundRect(4,4,248,57,14);c.fill();c.stroke();
  c.beginPath();c.moveTo(118,62);c.lineTo(138,62);c.lineTo(128,76);c.closePath();
  c.fillStyle='#ffd778';c.fill();
  c.fillStyle='#fff4ce';c.font='bold 36px sans-serif';c.textAlign='center';
  c.fillText('MILANESA',128,45)
 }),transparent:true,depthWrite:false
});
function distribuirMilanesas(origen){
 flow(origen);
 // Una por sector para que el azar no concentre las tres en la misma esquina.
 for(const [indice,[inicio,fin]] of [[-52,-24],[-21,17],[20,52]].entries()){
  const lugares=[];
  for(let z=inicio;z<=fin;z+=2){
   for(let x=-52;x<=52;x+=2){
    if(Math.hypot(x-origen.x,z-origen.z)<9||nav[idx(x,z)]<0||!free(x,z,2.2))continue;
    if(milanesas.some(({base})=>Math.hypot(x-base.position.x,z-base.position.z)<16))continue;
    if(plazaIndependencia.margenVerde(x,z)<=-.8)lugares.push([x,z])
   }
  }
  const [x,z]=lugares[Math.floor(Math.random()*lugares.length)];
  const base=group(premiosMilanesa,x,0,z);
  const modelo=plantillaMilanesa.clone();
  modelo.scale.setScalar(1.18);modelo.position.y=1.28;base.add(modelo);
  const rotulo=new T.Sprite(rotuloMilanesa);
  rotulo.position.y=2.22;rotulo.scale.set(2.16,.675,1);base.add(rotulo);
  const aro=new T.Mesh(aroMilanesa,materialAroMilanesa);
  aro.rotation.x=-PI/2;aro.position.y=.06;base.add(aro);
  milanesas.push({base,modelo,aro,arma:armas[indice+1],fase:Math.random()*2*PI})
 }
}
function actualizarMilanesas(posicion,dt){
 if(tiempoMejora>0&&(tiempoMejora-=dt)<=0)cartelMejora.hidden=true;
 for(let i=milanesas.length-1;i>=0;i--){
  const {base,modelo,aro,arma,fase}=milanesas[i];
  modelo.position.y=1.28+Math.sin(clock*2.9+fase)*.10;
  modelo.rotation.y=clock*.8+fase;
  aro.scale.setScalar(1.12+.11*Math.sin(clock*4+fase));
  if(Math.hypot(posicion.x-base.position.x,posicion.z-base.position.z)>1.34)continue;
  premiosMilanesa.remove(base);milanesas.splice(i,1);
  equipar(arma);cd=.20;
  cartelMejora.textContent='Milanesa encontrada · '+arma.nombre;
  cartelMejora.hidden=false;tiempoMejora=2.8;
  audioJuego.mejora()
 }
 $('milanesas').textContent='MILANESAS '+(3-milanesas.length)+' / 3'
}
function clear(){
 for(const m of habitantesCasa)scene.remove(m.p);
 habitantesCasa.length=0;
 for(const m of mobs)scene.remove(m.p);
 for(const m of encerrados)scene.remove(m.p);
 encerrados.length=0;
 mobs=[];
 for(const muerte of muertesZombie)retirarRestos(muerte);
 muertesZombie.length=0;ultimaFraseZombie=null;tiempoFrase=0;subtituloZombie.hidden=true
}
function ubicarPayaso(origen){
 // Los puntos quedan dentro de la plaza, a distancia del jugador y en su red de paso.
 flow(origen);
 const disponibles=[];
 for(let z=Math.ceil(origen.z-30);z<=Math.floor(origen.z+30);z+=2){
  for(let x=Math.ceil(origen.x-30);x<=Math.floor(origen.x+30);x+=2){
   if(Math.abs(x)>74||Math.abs(z)>74||nav[idx(x,z)]<0||!free(x,z,1))continue;
   const distancia=Math.hypot(x-origen.x,z-origen.z);
   if(distancia<15||distancia>30)continue;
   if(mobs.some(m=>Math.hypot(x-m.p.position.x,z-m.p.position.z)<2.5))continue;
   disponibles.push([x,z])
  }
 }
 return disponibles[Math.floor(Math.random()*disponibles.length)]
}
function oleadaEnPlaza(p,comunes,payasos,tipo){
 // Usar el recorrido desde el inicio de la plaza incluso si el jugador está lejos.
 flow({x:-16,z:-44});
 const lugares=[];
 // Una posición por sector de cinco metros, con margen para los obstáculos.
 for(let z=-55;z<=55;z+=5){
  for(let x=-55;x<=55;x+=5){
   const u=x+Math.random()*2-1,v=z+Math.random()*2-1;
   const distancia=Math.hypot(u-p.x,v-p.z);
   if(distancia<15||nav[idx(u,v)]<0||!free(u,v,1))continue;
   if(mobs.some(m=>Math.hypot(u-m.p.position.x,v-m.p.position.z)<2.5))continue;
   lugares.push({x:u,z:v,orden:distancia+Math.random()*24})
  }
 }
 lugares.sort((a,b)=>a.orden-b.orden);
 // Los siete ritmos de marcha originales se repiten al ampliar la oleada.
 for(let i=0;i<comunes+payasos;i++){
  const {x,z}=lugares[i];
  const especial=i>=comunes;
  zombie(x,z,especial?5+i%2:i%7,especial?tipo:zombieComun)
 }
}
const oleadas=[
 {comunes:10,payasos:1,tipo:zombiePayaso,color:'rojo'},
 {comunes:20,payasos:2,tipo:payasoAzul,color:'azules'},
 {comunes:30,payasos:3,tipo:payasoNegro,color:'negros'}
];
let tiempoCartelOleada=0;
function spawn(){
 wave++;
 const {comunes,payasos,tipo,color}=oleadas[wave-1];
 if(wave===1)primeraOleada(cam.position,comunes,tipo);
 else oleadaEnPlaza(cam.position,comunes,payasos,tipo);
 $('numeroOleada').textContent='Oleada '+wave;
 $('cantidadComunes').textContent=comunes;
 $('cantidadPayasos').textContent=payasos;
 $('tipoPayasos').textContent=(payasos===1?'payaso':'payasos')+' '+color;
 $('cartelOleada').dataset.oleada=wave;
 $('cartelOleada').hidden=false;
 tiempoCartelOleada=4;
 audioJuego.oleada(wave)
}
function primeraOleada(p,comunes,tipo){
 const punto=ubicarPayaso(p);
 zombie(...punto,0,tipo);
 for(let i=0;i<comunes;i++){
 let x,z;for(let k=0;k<500;k++){let a=rand()*6.28,r=14+rand()*16;x=p.x+Math.sin(a)*r;z=p.z+Math.cos(a)*r;if(free(x,z,1))break;if(k==499){x=76;z=p.z-15}}
 if(i===0){x=-18.3;z=-61}zombie(x,z,i%4)
 }
}
let tiempoJugado=0,inicioTramo=0;
function formatoTiempo(ms){
 const segundos=Math.floor(ms/1000);
 return [Math.floor(segundos/3600),Math.floor(segundos/60)%60,segundos%60]
  .map(n=>String(n).padStart(2,'0')).join(':')
}
function start(){
 tiempoJugado=0; lenta=0;restosTiro.clear();
 activarSalida(false);
 alturaPies=velocidadVertical=step=0;apoyado=true;
 portalDeLlegada=null;
 avisoPortal.textContent='';
 ajustarPorton(0);actualizarPasoTematica();
 clear();cam.position.set(-16,1.77,-44);yaw=.125;pitch=0;wave=kills=cd=reload=hit=ouch=delay=0;
 inventario.clear();equipar(armas[0]);health=100;
 premiosMilanesa.clear();milanesas.length=0;tiempoMejora=0;cartelMejora.hidden=true;
 distribuirMilanesas(cam.position);spawn();poblarTematica();poblarCasa()
}
function menu(state){
 if(mode==='run')tiempoJugado+=performance.now()-inicioTramo;
 const victoria=state==='won';
 $('menu').classList.toggle('victoria',victoria);
 $('resultado').hidden=!victoria;
 if(victoria){
  $('bajasFinales').textContent=kills;
  $('tiempoFinal').textContent=formatoTiempo(tiempoJugado)
 }
 portales.visible=false;
 mapas.cerrar();audioJuego.pausa();limpiarEfectos();
 if(victoria)audioJuego.victoria();
 mode=state;soltarTiro();enfoque=patada=0;campoVisual(70);keys={};$('menu').hidden=false;$('hud').hidden=true;tool.visible=false;
 $('title').innerHTML=state=='pause'?'EN<br><em>PAUSA</em>':victoria?'¡FELICITACIONES!':'CAÍSTE<br><em>EN LA PLAZA</em>';
 $('desc').textContent=state=='pause'?'La partida está en pausa.':victoria?'Superaste las tres oleadas y escapaste por el portal de la Casa Histórica.':'Los infectados te alcanzaron. '+kills+' bajas · Oleada '+wave;
 $('play').textContent=state=='pause'?'CONTINUAR →':'VOLVER A JUGAR →';if(document.pointerLockElement)document.exitPointerLock()
}
$('keys').onclick=()=>$('help').hidden=false;$('closeHelp').onclick=()=>$('help').hidden=true;
$('play').onclick=()=>{
 $('help').hidden=true;audioJuego.play();if(mode!='pause')start();
 inicioTramo=performance.now();
 mode='run';$('hud').hidden=false;$('menu').hidden=true;tool.visible=true;
 portales.visible=true;
 renderer.domElement.requestPointerLock?.()?.catch(()=>{})
};
document.onpointerlockchange=()=>{if(!document.pointerLockElement&&mode=='run')menu('pause')};
const perfilesTiro={
 pulso:{golpe:.085,retorno:16,zoom:52},
 rifle:{golpe:.155,retorno:12,zoom:19},
 prisma:{golpe:.06,retorno:19,zoom:49},
 volcan:{golpe:.21,retorno:9,zoom:56}
};
let apuntando=false,enfoque=0,patada=0,lado=1,criticoHUD=false,lenta=0;
const vibracion=$('sacudida');
vibracion.oninput=()=>$('valorSacudida').textContent=vibracion.value+'%';
function campoVisual(fov){
 if(cam.fov!==fov){cam.fov=fov;cam.updateProjectionMatrix()}
}
function soltarTiro(){$("hud").classList.remove("conMira");apuntando=firing=tiroPendiente=false}
addEventListener('blur',soltarTiro);
renderer.domElement.oncontextmenu=e=>e.preventDefault();
onmousemove=e=>{if(mode=='run'){const sensibilidad=.0021*cam.fov/70;yaw-=e.movementX*sensibilidad;pitch=T.MathUtils.clamp(pitch-e.movementY*sensibilidad,-1.35,1.35)}};
onkeydown=e=>{
 keys[e.code]=true;
 if(mode!=='run')return;
 if(e.code==='Space'){
  e.preventDefault();
  if(!e.repeat&&apoyado){velocidadVertical=impulsoSalto;apoyado=false}
  return
 }
 const tecla=/^(?:Digit|Numpad)([1-4])$/.exec(e.code);
 if(tecla){
  const arma=armas[Number(tecla[1])-1];
  if(arma!==armaActual&&inventario.has(arma))equipar(arma)
 }
 if(e.code==='KeyR'&&energy<armaActual.carga&&!reload)charge();
 if(e.code==='Escape')menu('pause')
};
onkeyup=e=>keys[e.code]=false;
window.addEventListener('wheel',e=>{
 if(mode!=='run'||e.ctrlKey||!e.deltaY)return;
 e.preventDefault();
 if(inventario.size<2)return;
 const disponibles=armas.filter(arma=>inventario.has(arma));
 const indice=disponibles.indexOf(armaActual);
 const siguiente=(indice+Math.sign(e.deltaY)+disponibles.length)%disponibles.length;
 equipar(disponibles[siguiente])
},{passive:false});
renderer.domElement.onmousedown=e=>{if(mode!=='run')return;
 if(e.button===0){
  audioJuego.reanudar();
  firing=true;
  if(cd<=0&&!reload)tiroPendiente=true
 }
 if(e.button===2)apuntando=true
};
onmouseup=e=>{
 if(e.button===0)firing=false;
 if(e.button===2)apuntando=false
};
onblur=()=>{if(mode=='run')menu('pause')};
function charge(){reload=1.15;audioJuego.recarga()}
const alcanceDisparo=50; // Metros desde la cámara hasta el punto de impacto.
const ray=new T.Raycaster();
ray.far=alcanceDisparo;
function daniarZombie(zombi,danio,critico){
 zombi.life-=danio;
 zombi.body.rotation.x=-.35;
 audioJuego.impacto(critico,zombi.life<=0);
 if(zombi.life>0){
  zombi.barra.material=zombi.barras[zombi.life-1];
  zombi.barra.visible=true;
  return
 }
 zombi.barra.removeFromParent();
 animarMuerte(zombi,ray.ray.direction);
 kills++;
 for(const grupo of [encerrados,habitantesCasa]){
  const indice=grupo.indexOf(zombi);
  if(indice>=0){
   grupo.splice(indice,1);
   return
  }
 }
 mobs.splice(mobs.indexOf(zombi),1);
 if(!zombi.deTematica&&wave<oleadas.length&&!mobs.some(m=>!m.deTematica)){
  delay=3;health=Math.min(100,health+22)
 }
}
// Filtrar por volumen antes de probar las caras de cada instancia del escenario.
const superficies=[];
function paredCercana(limite){
 if(!superficies.length){
  for(const capa of [entorno,...Object.values(ciudad)]){
   capa.updateMatrixWorld(true);
   for(const lote of capa.children){
    if(lote.material.transparent&&!lote.material.depthWrite)continue;
    const g=lote.geometry;
    if(!g.boundingBox)g.computeBoundingBox();
    for(let i=0;i<lote.count;i++){
     const matriz=new T.Matrix4();
     lote.getMatrixAt(i,matriz);matriz.premultiply(lote.matrixWorld);
     superficies.push({lote,matriz,caja:g.boundingBox.clone().applyMatrix4(matriz)})
    }
   }
  }
 }
 const suelo=ray.intersectObjects(suelosDisparo,false)[0];
 let impacto=null;
 if(suelo&&suelo.distance<=limite){
  limite=suelo.distance;impacto={p:suelo.point,n:new V(0,1,0)}
 }
 const prueba=new T.Mesh(),punto=new V();
 for(const {lote,matriz,caja} of superficies){
  if(caja.distanceToPoint(ray.ray.origin)>limite||!ray.ray.intersectBox(caja,punto))continue;
  prueba.geometry=lote.geometry;prueba.material=lote.material;prueba.matrixWorld.copy(matriz);
  const h=ray.intersectObject(prueba,false)[0];
  if(h&&h.distance<=limite){
   limite=h.distance;
   impacto={p:h.point,n:h.face.normal.clone().applyNormalMatrix(new T.Matrix3().getNormalMatrix(matriz))}
  }
 }
 return impacto
}
const restosTiro=group(scene),geometriaMarca=new T.CircleGeometry(.065,10),
 materialMarca=new T.MeshBasicMaterial({color:0x251916,polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-2}),
 laton=new T.CylinderGeometry(.011,.011,.045,8),metal=new T.MeshBasicMaterial({color:0xffbb54});
const vapor=texture(64,64,c=>{
 const grad=c.createRadialGradient(32,32,0,32,32,32);
 grad.addColorStop(0,'#fff');grad.addColorStop(1,'rgba(255,255,255,0)');
 c.fillStyle=grad;c.fillRect(0,0,64,64)
});
function expulsar(){
 const casquillo=new T.Mesh(laton,metal);
 casquillo.position.copy(tool.localToWorld(new V(.12,.1,0)));
 casquillo.userData={vida:.68,v:new V(1.2,1.45,-.45).applyQuaternion(cam.quaternion)};
 const humo=new T.Sprite(new T.SpriteMaterial({map:vapor,transparent:true,opacity:.38,depthWrite:false}));
 flash.getWorldPosition(humo.position);humo.scale.setScalar(.12);
 humo.userData={vida:.48};
 restosTiro.add(casquillo,humo)
}
function animarTiro(dt){
 for(let i=restosTiro.children.length-1;i>=0;i--){
  const o=restosTiro.children[i],d=o.userData;
  if((d.vida-=dt)<=0){
   if(o.isSprite)o.material.dispose();
   o.removeFromParent()
  }else if(d.v){
   d.v.y-=9*dt;o.position.addScaledVector(d.v,dt);o.rotation.z+=18*dt;o.rotation.x+=9*dt
  }else if(o.isSprite){
   o.position.y+=dt*.42;o.scale.addScalar(dt*.75);o.material.opacity=d.vida*.7
  }
 }
 const perfil=perfilesTiro[armaActual.id];
 enfoque+=((apuntando&&!reload?1:0)-enfoque)*(1-Math.exp(-17*dt));
 const conMira=armaActual.id==="rifle"&&apuntando&&enfoque>.5&&!reload;
 $("hud").classList.toggle("conMira",conMira);
 tool.visible=!conMira;
 campoVisual(70+(perfil.zoom-70)*enfoque);
 const carga=Math.sin(PI*reload/1.15),k=patada*(1-.42*enfoque);
 tool.position.set((.29+.015*Math.cos(step*.5))*(1-enfoque),-.29+.014*Math.sin(step)*(1-enfoque)+.035*enfoque-.15*carga,-.57+.48*k-.09*enfoque);
 tool.rotation.set(k-.58*carga,lado*k*.09,.46*carga+lado*k*.18);
 patada*=Math.exp(-perfil.retorno*dt)
}
function shoot(){
 cd=armaActual.intervalo;energy--;audioJuego.disparo(armaActual.id);if(!energy)charge();
 cam.updateMatrixWorld();ray.setFromCamera({x:0,y:0},cam);
 let nearest=Infinity,target=null,critical=false;
 for(const grupo of [mobs,encerrados,habitantesCasa]){
  if(grupo===habitantesCasa&&cam.position.x>casaHistorica.frente+alcanceDisparo)continue;

  for(const m of grupo){
   m.p.updateMatrixWorld();
   const h=ray.intersectObject(m.p,true).find(h=>!h.object.isSprite);
   if(h&&h.distance<nearest){nearest=h.distance;target=m;critical=h.object.parent===m.head}
  }
 }
 const pared=paredCercana(Math.min(nearest,alcanceDisparo));
 if(pared){
  target=null;critical=false;nearest=pared.p.distanceTo(cam.position);
  const marca=new T.Mesh(geometriaMarca,materialMarca);
  marca.position.copy(pared.p).addScaledVector(pared.n,.006);
  marca.lookAt(marca.position.clone().add(pared.n));
  marca.userData.vida=12;restosTiro.add(marca)
 }
 patada=perfilesTiro[armaActual.id].golpe;lado=Math.random()*2-1;
 expulsar();
 pulso(nearest,!!target||!!pared,critical);
 if(!target)return;
 criticoHUD=critical;hit=critical?.24:.15;
 const deOleada=mobs.includes(target)&&!target.deTematica;
 daniarZombie(target,critical?3:1,critical);
 if(deOleada&&target.life<=0&&!mobs.some(m=>!m.deTematica))lenta=.42;
}
function animateMob(m,t,speed){
 m.body.position.y=.88+Math.sin(t*2)*.043;m.body.rotation.z=.09*Math.sin(t);m.head.rotation.z=.24*Math.cos(t*.5);
 m.body.rotation.x+=(.17-m.body.rotation.x)*.12;
 for(let [a,l,s] of m.limbs){l.rotation.x=s*Math.sin(t)*.5*speed;a.rotation.x=-1.06+s*.38*Math.sin(t)+s*.21}
}
function caminoDespejado(u,dx,dz,distancia,k){
 // Respetar los atajos del mapa incluso si el jugador se ve en línea recta.
 const pasos=Math.abs(Math.round(u.x+dx)-Math.round(u.x))+Math.abs(Math.round(u.z+dz)-Math.round(u.z));
 if(nav[k]<pasos)return false;
 const muestras=Math.ceil(distancia*2);
 for(let i=1;i<=muestras;i++){
  const celda=idx(u.x+dx*i/muestras,u.z+dz*i/muestras);
  if(!pass[celda]||pasoCerrado[celda])return false
 }
 return true
}
function perseguir(m,p,distancia,dt,grupo=mobs){
 const u=m.p.position,k=idx(u.x,u.z);
 const enlace=portalPorEntrada.get(k);
 const usarPortal=enlace&&nav[enlace.salida]>=0&&nav[k]===nav[enlace.salida]+1;
 let x=p.x-u.x,z=p.z-u.z;
 if(clock>=m.proximoGiro){
  m.rumbo=m.flanco+Math.random()*1.3-.65;
  m.proximoGiro=clock+.7+Math.random()*1.9
 }
 m.desvio+=(m.rumbo-m.desvio)*(1-Math.exp(-3*dt));
 if(usarPortal){
  x=enlace.origen.x-u.x;z=enlace.origen.z-u.z
 }else if(distancia>2.3&&caminoDespejado(u,x,z,distancia,k)){
  // Abrirse hacia el flanco libre y cerrar la distancia al entrar en ataque.
  const lateralX=-z/distancia,lateralZ=x/distancia;
  let desvio=m.desvio;
  for(const otro of grupo){
   if(otro===m)continue;
   const a=u.x-otro.p.position.x,b=u.z-otro.p.position.z;
   const separacion=Math.hypot(a,b);
   if(separacion>=2.6)continue;
   const lado=a*lateralX+b*lateralZ;
   desvio+=Math.sign(lado||m.flanco)*(1-separacion/2.6)*.85
  }
  desvio=T.MathUtils.clamp(desvio,-1,1)*T.MathUtils.smoothstep(distancia,2.3,6);
  const dx=x/distancia+lateralX*desvio,dz=z/distancia+lateralZ*desvio;
  const adelante=idx(u.x+dx,u.z+dz);
  if(pass[adelante]&&!pasoCerrado[adelante]){x=dx;z=dz}
 }else if(distancia>2.3){
  // Cerca de obstáculos cada uno desempata las rutas según su rumbo actual.
  let mejor=k;
  for(const paso of dirs){
   const vecino=k+paso;
   if(vecino===pasoCerrado[k]||nav[vecino]<0)continue;
   if(nav[mejor]<0||nav[vecino]<nav[mejor]||
      (mejor!==k&&nav[vecino]===nav[mejor]&&m.desvio>0))mejor=vecino
  }
  if(mejor!==k){x=mejor%200-99-u.x;z=Math.floor(mejor/200)-82-u.z}
 }
 const avance=dt*(1.32+.43*wave+.11*m.n)*m.tipo.velocidad/Math.max(.01,Math.hypot(x,z));
 move(u,x*avance,z*avance);
 if(usarPortal){
  const {origen,destino}=enlace;
  const a=u.x-origen.x,b=u.z-origen.z;
  if(enUmbral(a*origen.nx+b*origen.nz,a*origen.nz-b*origen.nx))salirZombi(m,destino)
 }
 for(const otro of grupo){
  if(m===otro)continue;
  const a=u.x-otro.p.position.x,b=u.z-otro.p.position.z;
  if(a*a+b*b<.77)move(u,a*dt*4,b*dt*4)
 }
}
function update(dt){
 if(tiempoAvisoSalida>0&&(tiempoAvisoSalida-=dt)<=0)$('cartelSalida').hidden=true;
 if(tiempoCartelOleada>0){
  tiempoCartelOleada-=dt;
  if(tiempoCartelOleada<=0)$('cartelOleada').hidden=true
 }
 actualizarMuertes(dt);
 let p=cam.position,dx=(keys.KeyD?1:0)-(keys.KeyA?1:0),dz=(keys.KeyS?1:0)-(keys.KeyW?1:0),speed=(keys.ShiftLeft||keys.ShiftRight?9:5.4)*dt/Math.max(1,Math.hypot(dx,dz));
 const px=p.x,pz=p.z;
 const siguienteAltura=alturaPies+velocidadVertical*dt-gravedadSalto*dt*dt/2;
 move(p,(Math.cos(yaw)*dx+Math.sin(yaw)*dz)*speed,(Math.cos(yaw)*dz-Math.sin(yaw)*dx)*speed,Math.max(alturaPies,siguienteAltura));
 audioJuego.entorno(dt,apoyado?Math.hypot(px-p.x,pz-p.z):0);
 tiempoPortal.value=clock;
 actualizarPortales(p,dx,dz);
 actualizarPorton(p,dt);
 actualizarEncerrados(p,dt);
 actualizarMilanesas(p,dt);
 let suelo=0;
 for(const caja of obstaculosBajos)if(solapaCaja(p.x,p.z,.41,caja))suelo=Math.max(suelo,caja[4]);
 apoyado=siguienteAltura<=suelo;
 alturaPies=Math.max(suelo,siguienteAltura);
 velocidadVertical=apoyado?0:velocidadVertical-gravedadSalto*dt;
 if(apoyado&&(dx||dz))step+=speed*2;
 p.y=1.77+alturaPies+.036*Math.sin(step);
 const sacudida=patada*vibracion.value*.0018*(1-.55*enfoque);
 cam.rotation.set(pitch+sacudida,yaw+lado*sacudida*.32,lado*sacudida*.55,'YXZ');actualizarMinimapa(p);mapas.mirar();cd-=dt;hit-=dt;ouch=Math.max(0,ouch-dt);
 if(reload>0){reload=Math.max(0,reload-dt);if(!reload){energy=armaActual.carga;audioJuego.listo()}}
 if((firing||tiroPendiente)&&cd<=0&&!reload)shoot();
 tiroPendiente=false;
 animarTiro(dt);efectos(dt);
 if(delay>0){delay-=dt;if(delay<=0)spawn()}
 flow(p);let near=Infinity,goal;
 const casa=casaHistorica;
 const enCasa=p.x<casa.frente&&p.z>casa.norte&&p.z<casa.sur;
 for(const grupo of [mobs,habitantesCasa])for(const m of grupo){
 const u=m.p.position;
 let d=Math.hypot(p.x-u.x,p.z-u.z);
 if(grupo===habitantesCasa){
  m.p.visible=p.z>249&&p.z<335;
  if(!enCasa||(!m.alerta&&d>16)){
   if(m.p.visible)animateMob(m,clock*1.55+m.n,0);
   continue
  }
  m.alerta=true
 }
 if(d>1.45){
  perseguir(m,p,d,dt,grupo);
  d=Math.hypot(p.x-u.x,p.z-u.z)
 }else if(m.cd<=0){health-=10;ouch=.5;m.cd=1;audioJuego.herida()}
 if(d<near){near=d;goal=u}
 m.cd-=dt;m.p.rotation.y=Math.atan2(p.x-u.x,p.z-u.z);animateMob(m,clock*6*m.tipo.velocidad+m.n,d>1.45?1:0)
 }
 if(health<=0)return menu('lost');
 const done=wave===oleadas.length&&!mobs.some(m=>!m.deTematica);
 if(done){
  if(!salidaFinal.userData.abierta)activarSalida(true);
  goal=new V(76,0,casa.eje);
  if(p.z<78&&(p.z<70||p.x<72))goal.z=75;
  else if(enCasa||Math.abs(p.z-casa.eje)<.8)goal.x=salidaFinal.position.x;
  if(enCasa&&enUmbral(p.x-salidaFinal.position.x,p.z-casa.eje)&&!enUmbral(px-salidaFinal.position.x,pz-casa.eje))return menu('won')
 }
 $('arrow').hidden=!goal;if(goal)$('arrow').style.transform='translate(-50%,-50%) rotate('+(Math.atan2(goal.x-p.x,p.z-goal.z)+yaw)+'rad)';
 $('hp').textContent=health;$('bar').style.width=health+'%';$('blood').style.opacity=ouch*1.8;$('aim').textContent=hit>0?'×':'+';$('aim').style.color=hit>0?(criticoHUD?'#ffd34d':'coral'):'white';
 const enFeria=p.x<feriaSur.frente&&p.z>=feriaSur.norte&&p.z<=feriaSur.sur;
 let zona=enFeria?'FERIA PLAZA SUR':p.z>80?'CONGRESO':'PLAZA INDEPENDENCIA';
 if(enCasa){
  zona='CASA HISTÓRICA';
  if(p.x>66)zona+=' · ACCESO';
  else if(p.x>45)zona+=' · PRIMER PATIO';
  else if(p.x>38&&p.z<casa.limiteJura)zona+=' · SALÓN DE LA JURA';
  else if(p.x<=38&&p.x>15)zona+=' · PATIO DEL ALJIBE';
  else if(p.x<10)zona+=' · PATIO DE HOMENAJES'
 }
 $('top').innerHTML='<i>◆</i> '+zona+'<br><br>OLEADA 0'+wave+' / 03';
 $('mission').textContent=done?(enCasa?'Cruzá el portal del tercer patio':'Portal abierto · Casa Histórica'):mobs.length+' infectados  ·  '+kills+' bajas';
 const destino=enCasa?'Portal de salida':'Casa Histórica';
 const distancia=Math.hypot((enCasa?salidaFinal.position.x:casa.frente)-p.x,casa.eje-p.z);
 $('msg').textContent=reload?'Recargando…':delay>0?'Oleada superada  ·  +22 de salud':done?(p.z<70?'Buscá la salida por Congreso':destino+'  ·  '+Math.round(distancia)+' m'):'';
 $('ammo').innerHTML='<small>'+armaActual.nombre.toLocaleUpperCase('es-AR')+' &nbsp;</small> <strong>'+energy+'</strong> / '+armaActual.carga
}
cam.position.set(52,1.55,34);cam.rotation.set(.18,PI+.31,0,'YXZ');
for(let [x,z,n] of [[50.95,38.75,1],[54,51,0],[45,55,2],[58,59,3],[41,61,4]])zombie(x,z,n).p.rotation.y=PI;
let prev=performance.now();
function frame(now){
 let dt=Math.min(.05,(now-prev)/1000);prev=now;
 if((mode=='start'||mode=='run')&&$('visita').hidden){
 if(mode==='run'&&lenta>0){lenta-=dt;dt*=.35}
 clock+=dt;if(mode=='run')update(dt);else for(let m of mobs)animateMob(m,clock*1.55+m.n,0);
 sky.position.copy(cam.position);dust.position.copy(cam.position);dust.position.y-=clock%18;dust.rotation.y=clock*.033;fireFX(clock);plazaIndependencia.reloj.value=clock;
 renderer.render(scene,cam)
 }else if(!$('visita').hidden&&plazaIndependencia.agua.visible){
  plazaIndependencia.reloj.value+=dt;renderer.render(scene,cam)
 }
 requestAnimationFrame(frame)
}
frame(prev);
const plazaRenderizada=true;
