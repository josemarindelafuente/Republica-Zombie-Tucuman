// Fachadas orientadas según los vértices de cada frente. Un metro = una unidad.
function construirCiudad(){
 const C=0xf5e5ca,L=0xd6c1a6,M=0x917960,F=0x292a2b,G=0x29373b,W=0x5e3525,D=0x202126,R=0xa45438,H=0x424753;
 const yeso=new T.MeshLambertMaterial({flatShading:true});
 // Suciedad a escala del inmueble, independiente del tamaño de cada pieza.
 yeso.onBeforeCompile=shader=>{
 shader.vertexShader='varying vec3 mund;\n'+shader.vertexShader.replace('#include <project_vertex>','#include <project_vertex>\n mund=(modelMatrix*instanceMatrix*vec4(transformed,1.)).xyz;');
 shader.fragmentShader='varying vec3 mund;uniform sampler2D grano;\n'+shader.fragmentShader.replace('#include <color_fragment>',`#include <color_fragment>
 vec2 st=vec2(mund.x+mund.z,mund.y);
 vec3 manchas=texture2D(grano,st*vec2(.14,.06)).rgb;
 diffuseColor.rgb*=.73+.31*manchas.r+.14*manchas.g;
 diffuseColor.rgb*=mix(.57,1.,smoothstep(0.,1.8,mund.y+manchas.b*.56));`);
 shader.uniforms.grano={value:ruido}
 };
 const ruido=texture(512,512,(c,w,h)=>{
 c.fillStyle='#bbb';c.fillRect(0,0,w,h);
 for(let i=0;i<1900;i++){c.fillStyle=rand()>.5?'#24190e16':'#ffffff21';c.fillRect(rand()*w,rand()*h,rand()*9,rand()*73)}
 for(let i=0;i<45000;i++){c.fillStyle=rand()>.4?'#09040234':'#fff8d846';c.fillRect(rand()*w,rand()*h,rand()*3,rand()*2)}
 });ruido.wrapS=ruido.wrapT=T.RepeatWrapping;ruido.colorSpace=T.NoColorSpace;
 const arco=new T.Shape();arco.moveTo(-.5,0);arco.absarc(0,0,.5,PI,0,true);arco.lineTo(-.5,0);
 const medio=new T.ExtrudeGeometry(arco,{depth:1,bevelEnabled:false,curveSegments:9});
 const tri=new T.Shape();tri.moveTo(-.5,0);tri.lineTo(0,1);tri.lineTo(.5,0);tri.lineTo(-.5,0);
 const fronton=new T.ExtrudeGeometry(tri,{depth:1,bevelEnabled:false});
 const disco=new T.CylinderGeometry(.5,.5,1,32);
 let p,w,h,actual;
 const obj=(x,y,z,an,al,pr,c,g=cube,rot=0)=>b(p,x,y,z,an,al,pr,c,g,rot,yeso);
 const pared=(alto=h,color=L,prof=13,atras=0,ancho=w,x=0)=>obj(x,alto/2-.06,atras-prof/2,ancho,alto+.12,prof,color);
 const faja=(y,c=C,al=.18,d=.32,z=0,l=w,x=0)=>obj(x,y,z,l,al,d*2,c);
 const serie=(n,l,fn,x=0)=>{for(let j=0;j<n;j++)fn(x+l*((j+.5)/n-.5),j)};
 function medalla(x,y,z,a,l,c){obj(x,y,z,a,.13,l,c,disco).rotation.x=PI/2}
 function hueco(x,y,a,l,c=G,curva=0,z=.15){
  obj(x,y+(l-curva)/2,z,a,l-curva,.09,c);
  if(curva)obj(x,y+l-curva,z-.045,a,curva*2,.092,c,medio)
 }
 function vano(x,y,a,l,curva=0,z=0,marco=C,cristal=G,mallas=1){
  hueco(x,y-.09,a+.32,l+.28,marco,curva?curva+.14:0,z+.095);
  hueco(x,y,a,l,F,curva,z+.16);
  hueco(x,y+.09,a-.15,l-.19,cristal,curva?curva-.06:0,z+.22);
  obj(x,y-.09,z+.2,a+.54,.14,.45,marco);
  if(mallas){
   for(let j=1;j<=mallas;j++)obj(x-a/2+a*j/(mallas+1),y+l*.48,z+.305,.055,l*.94,.06,marco);
   obj(x,y+l*.68,z+.31,a,.076,.08,marco)
  }
 }
 function reja(x,y,z,l,al,c=F,n=Math.max(4,Math.floor(l*4))){
  for(let v of [.07,al*.82,al])obj(x,y+v,z,l,.06,.07,c);
  serie(n,l,t=>obj(t,y+al/2,z,.045,al,.05,c),x)
 }
 function balcon(x,y,l,d=.88,z=0,c=F){
  obj(x,y-.12,z+d/2,l,.2,d+.08,L);reja(x,y,z+d,l,.94,c);
  for(let s of [-1,1]){obj(x+s*(l/2-.05),y+.48,z+d*.5,.07,.94,d,c);obj(x+s*l*.34,y-.32,z+.32,.21,.53,.31,M,cube)}
 }
 function cornisa(y,col=C,z=0,l=w,x=0){
  faja(y-.39,M,.12,.23,z,l,x);faja(y-.19,col,.29,.31,z,l,x);faja(y+.05,col,.17,.53,z,l+.11,x);
  serie(Math.floor(l*1.58),l,t=>obj(t,y-.47,z+.19,.17,.2,.26,col),x)
 }
 function pil(x,y,l,a=.52,z=0,c=C){
  obj(x,y+l/2,z+.15,a,l,.37,c);
  for(let j of [.22,l-.28])obj(x,y+j,z+.2,a*1.43,.38,.51,c);
  obj(x,y+l-.57,z+.28,a*1.24,.1,.49,M)
 }
 function lineas(y,alto,an=w,z=.02,c=M){for(let j=y+.46;j<alto;j+=.49)obj(0,j,z,an,.022,.065,c)}
 function tejado(y,a=w,alto=3.6,z=0,x=0){
  for(let j=0;j<9;j++){let k=j/9,cor=k*k*1.31;obj(x,y+alto*(j+.5)/9,z-4-cor,a-cor*1.4,alto/9+.02,8,H)}
  faja(y+alto,M,.24,.26,z-1.1,a-1.45,x);
 }
 function letrero(nombre,y,l,al,fondo='#302c27',x=0,z=.67,tinta='#fff2d2'){
  sign(p,x,y,z,l,al,nombre,fondo,tinta)
 }
 function portal(x,y,a,l,curva=0,z=0,c=W){
  vano(x,y,a,l,curva,z,L,c,0);
  for(let s of [-1,1])for(let r=0;r<3;r++){
   let yy=y+.24+(l-curva-.35)*(r+.5)/3;
   obj(x+s*a*.222,yy,z+.31,a*.38,(l-curva-.55)/3,.11,F);
   obj(x+s*a*.222,yy,z+.39,a*.33,(l-curva-.77)/3,.07,c)
  }
 }
 // Capas dibujadas localmente. Las texturas se comparten entre los edificios.
 const plane=new T.PlaneGeometry(),acabados={};
 function pintar(x,y,z,a,l,id,fn,color=0xffffff,lum=false,u=384,v=384){
  if(!acabados[id]){
   let map=texture(u,v,fn);map.anisotropy=4;
   acabados[id]=lum?new T.MeshBasicMaterial({map}):new T.MeshLambertMaterial({map})
  }
  return b(p,x,y,z,a,l,1,color,plane,0,acabados[id])
 }
 function cartel(x,y,z,a,l,txt,bg,fg='#fff8e7',sub='',tipo='bold 1em Arial'){
  if(txt!=="Museo de Arte Sacro")obj(x,y,z-.084,a,l,.15,bg);
  let u=Math.min(1024,Math.round(a*163)),v=Math.min(320,Math.round(u*l/a));
  return pintar(x,y,z,a,l,[txt,sub,bg,fg,tipo,u,v].join('|'),(c,u,v)=>{
   c.fillStyle=bg;c.fillRect(0,0,u,v);c.fillStyle='#0002';c.fillRect(0,v*.93,u,v*.07);
   c.fillStyle=fg;c.textAlign='center';c.textBaseline='middle';
   c.font=tipo.replace('1em',v*(sub?.59:.73)+'px');c.fillText(txt,u/2,v*(sub?.38:.53),u*.93);
   if(sub){c.font='bold '+v*.19+'px Arial';c.fillText(sub,u*.5,v*.78,u*.89)}
  },0xffffff,true,u,v)
 }
 function vidrio(x,y,z,a,l,modo=0,tono=0xffffff){
  // Dos variantes de reflejos por tipo de paño.
  let variante=Math.abs(Math.round(x*2+y*3))%2;
  return pintar(x,y,z,a,l,'cristal'+modo+'-'+variante,(c,u,v)=>{
   const rect=(x,y,a,h,col)=>{c.fillStyle=col;c.fillRect(x,y,a,h)};
   let grad=c.createLinearGradient(0,0,0,v);grad.addColorStop(0,'#192126');grad.addColorStop(.4,'#475b5f');grad.addColorStop(1,'#202125');rect(0,0,u,v,grad);
   if(modo===1){
    for(let i=0;i<49;i++)rect(i*8,0,8,v,'hsl(36 16% '+(56+17*Math.cos(i*1.76))+'%)');
    rect(174,0,34,v,'#25272c')
   }else if(modo>=2){
    rect(0,12,u,343,'#231b1c');rect(0,57,u,92,'#392a25');
    for(let j=0;j<3;j++)rect(34+123*j,54,76,4,'#f7e2ad');
    if(modo===5||modo===6||modo===7||modo===8){
     // Óptica, tecnología, artesanías y farmacia.
     rect(0,73,u,250,modo===5?'#988169':modo===6?'#324140':modo===7?'#594032':'#778180');
     for(let j=0;j<4;j++){
      let t=129+j*59;
      for(let i=0;i<5;i++){
       let x=39+i*76;
       if(modo===5){
        rect(x-24,t-24,48,4,'#312729');
        for(let s of [-1,1]){
         c.fillStyle=['#302a27','#393738','#2a1c14'][(i+j+variante)%3];
         c.beginPath();c.ellipse(x+14*s,t-19,13,10,0,0,2*PI);c.fill();
         rect(x+14*s-7,t-25,6,3,'#f5f0cf')
        }
       }else if(modo===6){
        rect(x-18,t-49,36,48,'#18161c');rect(x-15,t-46,30,38,['#648587','#90443b','#876d42'][(i+2*j)%3]);rect(x-5,t-6,10,2,'#bbb');
       }else if(modo===7){
        c.fillStyle=['#c68855','#a05733','#c05d46','#e5b078'][(i+j)%4];
        c.beginPath();c.ellipse(x,t-19,17+(i+j)%7,18,0,0,PI*2);c.fill();
        rect(x-13,t-43,26,15,c.fillStyle);rect(x-17,t-44,34,5,'#e9b67c');rect(x-16,t-23,32,7,'#573526')
       }else{
        for(let a=-1;a<2;a++){rect(x+a*23-10,t-43,19,42,'#ebe8cc');rect(x+a*23-10,t-36,19,10,['#1b98a1','#6daf84','#bf6543'][(j+i)%3])}
       }
      }
      rect(0,t,u,6,'#b69f7b');rect(0,t+6,u,6,'#1f1718')
     }
    }else if(modo===2||modo===4){
     const colores=modo==2?['#c65b32','#f8d95c','#478ca7','#b6c0c4','#e9ccb1','#ae4746']:['#92664d','#e2c093','#a35d37','#cc944b','#8b4932'];
     for(let j=0;j<5;j++){
      let t=141+42*j;
      for(let i=0;i<23;i++){let n=(i*71+j*13+i*j*7)%29;rect(4+16*i,t-n-10,14,n+10,colores[n%colores.length]);rect(6+i*16,t-9,9,5,'#ede7d4aa')}
      rect(0,t,u,5,'#a48a6f');rect(0,t+5,u,7,'#0a0909')
     }
    }else{
     for(let i=0;i<3;i++){rect(20+i*120,78,99,67,i==1?'#af532f':'#a8906b');rect(27+i*120,85,85,52,'#38221f');rect(41+i*120,104,55,8,'#baa580')}
     rect(0,235,u,94,'#624237');rect(0,230,u,8,'#dbb98b');
     for(let j=0;j<30;j++)rect(j*13,241,3,83,'#37211e')
    }
    rect(0,0,u,v,'#2648544d')
   }
   for(let i=0;i<65;i++){c.fillStyle='#15232224';c.beginPath();c.arc(70+145*Math.cos(i*14.8),182+58*Math.sin(i*6.4),20+i%23,0,PI*2);c.fill()}
   for(let i of (variante?[115,167,375]:[192,242,399])){c.fillStyle='#daeaf414';c.beginPath();c.moveTo(i,0);c.lineTo(i+30,0);c.lineTo(i-186,v);c.lineTo(i-216,v);c.fill()}
   for(let i=0;i<5;i++)rect(0,i*10,u,10,'rgba(0,0,0,'+(.34-i*.065)+')')
  },tono)
 }
 function ladrillo(x,y,z,a,l,color){
  let nx=Math.max(1,Math.round(a/3.3)),ny=Math.max(1,Math.round(l/3.3));
  serie(nx,a,t=>{for(let j=0;j<ny;j++)pintar(t,y+(j+.5)*l/ny,z,a/nx,l/ny,'ladrillo',(c,u,v)=>{
   c.fillStyle='#f3e2d2';c.fillRect(0,0,u,v);
   for(let j=0;j<26;j++)for(let i=-1;i<9;i++){
    let q=186+(j*23+i*3+i*j)%64;c.fillStyle='rgb('+q+','+q+','+q+')';c.fillRect(i*48+j%2*24,j*v/26,47,13.5)
   }
  },color)},x)
 }
 function persiana(x,y,z,a,l,c=0xada392){
  obj(x,y+l/2,z,a,l,.09,c);
  for(let j=.07;j<l;j+=.115)obj(x,y+j,z+.06,a,.023,.04,F);
  obj(x,y,z+.04,a,.065,.14,c)
 }
 function aire(x,y,z=.48){
  obj(x,y,z,.81,.56,.4,0xd5cfbe);medalla(x-.12,y,z+.23,.42,.42,0x575754);
  medalla(x-.12,y,z+.31,.15,.15,L);
  for(let j=-2;j<=2;j++)obj(x-.12,y+j*.069,z+.32,.41,.017,.03,L);
  obj(x+.26,y+.08,z+.21,.17,.05,.05,0x456899)
 }
 function toldo(x,y,a,c,d=1.21,z=0){
  obj(x,y+.16,z+d*.5,a,.12,d+.08,c).rotation.x=.3;
  obj(x,y-.1,z+d,a,.24,.1,c);obj(x,y-.22,z+d,a,.036,.11,M);
  for(let i of [-1,1])obj(x+i*a*.46,y-.17,z+d/2,.053,.07,d,F).rotation.x=-.37
 }
 function tienda(x,a,txt,fondo,tinta,modo=2,sub='',tela=null,altura=3.12){
  let n=Math.max(2,Math.round(a/1.4)),u=a/n;
  obj(x,altura/2,.09,a,altura,.21,F);
  serie(n,a,(t,j)=>{
   vidrio(t,altura*.5,.216,u-.082,altura-.19,j===Math.floor(n/2)?0:modo);
   obj(t-u/2+.025,altura*.5,.26,.058,altura,.12,0x7e7971);
   if(j===Math.floor(n/2))obj(t-u*.37,1.21,.34,.046,.61,.11,L);
   else obj(t,.18,.26,u-.06,.28,.15,fondo);
  },x);
  obj(x,altura*.79,.26,a,.072,.1,M);
  obj(x,altura+.55,.25,a,1.1,.51,fondo);
  if(txt)cartel(x,altura+.55,.54,a-.05,1.08,txt,fondo,tinta,sub);
  if(tela)toldo(x,altura-.14,a,tela)
 }
 function terraza(x,z,c){
  obj(x,.75,z,.97,.09,.97,c,round);obj(x,.39,z,.093,.73,.093,F);
  for(let s of [-1,1]){
   obj(x+s*.69,.42,z,.44,.08,.45,c);obj(x+s*.89,.67,z,.08,.53,.45,c);
   for(let t of [-1,1])obj(x+s*.69,.22,z+.18*t,.31,.43,.045,F)
  }
 }
 function balaustres(x,y,z,a,c=C){
  obj(x,y,z,a,.18,.32,c);obj(x,y+.88,z,a,.16,.3,c);
  serie(Math.round(a/.31),a,t=>{obj(t,y+.42,z,.135,.86,.135,c,round);obj(t,y+.36,z,.227,.39,.227,c,ball)},x)
 }
 function rayos(x,y,z,r,c){
  for(let j=-3;j<=3;j++){
   let t=j*PI/8;obj(x+Math.sin(t)*r*.5,y+Math.cos(t)*r*.5,z,.042,r,.045,c,cube,-t)
  }
 }
 function bandera(x,y,z,l=3.8){
  obj(x,y,z,.94,.058,.073,F);
  for(let i=-1;i<2;i++){
   obj(x+i*.268,y-l*.5,z+.02,.275,l,.057,i?0x66b7df:C);
   obj(x+i*.268-.07,y-l*.5,z+.056,.052,l,.051,i?0x5198be:0xd3c9b5)
  }
 }
 function flor(x,y,z,r,c){
  for(let i=0;i<8;i++){let t=PI*i/4;obj(x+r*Math.cos(t),y+r*Math.sin(t),z,r*1.57,r*.74,.13,c,ball,t)}
  medalla(x,y,z+.06,r*1.27,r*1.27,M)
 }
 function dovelas(x,y,z,r){
  for(let j=-6;j<=6;j++){let t=PI*j/13;obj(x+Math.sin(t)*r,y+Math.cos(t)*r,z,r*.23,j?.34:.52,.3,C,cube,-t)}
 }
 function ventana(x,y,a,l,i=0,z=0){
  obj(x,y+l/2,z+.04,a+.18,l+.19,.16,F);
  vidrio(x,y+l/2,z+.134,a,l,i%5===1?1:0,i%3?0xd2d6cc:0xffffff);
  obj(x,y+l/2,z+.16,.059,l,.078,L);
  if(i%4===0)persiana(x,y+l*.56,z+.19,a,l*.44);
  obj(x,y-.06,z+.13,a+.22,.12,.36,C)
 }

 function particulares(k){
  const id=actual.id,ambos=[-1,1],crema=0xf1e8da;
  if(k==='continental'||k==='contCh'){
   pared(h,crema);
   for(let j=0;j<7;j++){
    let y=4.29+j*3.06;
    if(k==='contCh'){ventana(0,y+.54,w*.74,1.92,j);faja(y,C,.16,.25);continue}
    for(let s of ambos){
     let x=s*w*.337;
     obj(x,y+1.51,.06,w*.316,3.02,.15,0xa34d34);
     ventana(x,y+.4,w*.233,2.3,j+(s+1),.18);
     obj(x,y,.64,w*.328,.24,1.54,M);
     obj(x,y+.47,1.31,w*.327,.91,.24,crema);
     obj(x,y+.98,1.31,w*.33,.12,.31,C);
     obj(s*w*.175,y+1.52,.6,.27,3.06,1.34,C);
     ventana(s*w*.071,y+.72,w*.096,1.48,3+j+s);
     if((j+s+1)%3===0)aire(s*w*.24,y+1.39,.72)
    }
   }
   tienda(0,w,'Casapan','#723525','#ffe3b0',3,'',0x734132);faja(h,crema,.27,.63);return true
  }
  if(k==='esquina'||id==='esquina'&&actual.s==='E'&&k==='comercio'){
   pared(h,crema);faja(h,C,.27,.37);
   serie(Math.ceil(w/10),w,x=>{
    const a=w/Math.ceil(w/10);
    tienda(x,a,'DEL PUEBLO','#f6701f','#fff6e8',8,'F A R M A C I A S');
    persiana(x-a*.33,.05,.32,a*.31,3,0xd9d4bd);
    obj(x,3.01,.88,a,.13,1.85,F);
    for(let s of ambos)obj(x+s*a*.4,3.56,1.1,.04,.04,1.9,F).rotation.x=.59
   });return true
  }
  if(id==='PH1B'||k==='oficinas'&&id==='esquina'){
   pared(h,0xa35945);ladrillo(0,4,.024,w,h-4,0xc27053);
   let n=Math.max(1,Math.round(w/3.58));
   for(let i=0;i<3;i++)serie(n,w,(x,j)=>{
    let y=4.3+i*3.1;
    if(j===1||j===n-1&&n>2){ventana(x,y+.28,2.55,2.5,i+j);balcon(x,y+.19,3.08,.68);if(!i)toldo(x,y+2.68,3.01,0x285447,.84)}
    else ventana(x,y+.94,1.38,1.43,(j+i)*2)
   });
   cornisa(h);tienda(-w*.12,w*.76,'Tuculandia','#f5ba34','#833423',2,'',0x205348);portal(w*.38,.12,Math.min(w*.17,2.05),3.8,0,0,W);return true
  }
  if(['9705','PH5698'].includes(id)||id==='esquina'&&actual.s==='B'){
   pared(h,0xe8cf98);
   const canto=id==='9705';
   for(let j=0;j<7;j++){
    let y=4.3+j*3.19,x=canto?1:0,a=w-(canto?2.2:.19);
    if(canto)ventana(-w*.38,y+.94,1.11,1.46,j);
    persiana(x,y,.16,a,1.05,0x765340);
    serie(Math.ceil(a/1.6),a,t=>ventana(t,y+1.13,a/Math.ceil(a/1.6)-.14,1.89,j+2,.09),x)
   }
   tienda(0,w,canto?'HOTEL':'REGIONALES','#3a2f26','#e4c79e',canto?0:4);return true
  }
  if(['9443','10223'].includes(id)||id==='esquina'&&actual.s==='D'){
   pared(h,0xbcbfc0);faja(h,C,.15,.22);
   serie(Math.round(w/1.16),w,x=>{obj(x,6,.07,.026,4,.08,H);vidrio(x,5.45,.13,w/Math.round(w/1.16)-.044,1.54)});
   tienda(0,w,'','#d9d8d2','#165544',7,'',0xd9c796);
   cartel(0,6.98,.19,w*.91,1.35,'Paco García','#c9c9c7','#236446','','italic bold 1em Georgia');return true
  }
  switch(id){
  case '3665':
   pared(h,0xd1d2ce);cornisa(h);faja(4.41,crema,.27,.47);
   serie(3,w,x=>{vano(x,4.8,2.47,3.27,1.18,0,C,G,0);vidrio(x,5.91,.28,2.27,1.96,1);rayos(x,6.89,.34,1.1,F);balcon(x,4.75,2.68,.36)});
   tienda(-3.82,2.55,'Milka','#764496','#fff3fb',2);tienda(0,5.09,'La Empanada','#b4251b','#ffcf49',3,'',0xa72e20);
   tienda(3.82,2.55,'Postres','#29272a','#f3bf25',3);break;
  case '3318':
   pared(h,0xc7c3b9);
   serie(3,w,x=>{obj(x,7.84,.05,w/3-.21,4.81,.15,0xe6e2d9);obj(x,7.84,.136,w/3-.5,4.46,.05,0xd2cdc1)});
   obj(0,7.64,.28,7.35,3.92,.21,0xb62d25,cube,.096);
   cartel(0,7.61,.41,6.85,2.83,'YO','#c53328','#fff7ed','H E L A D E R Í A S').rotation.z=.096;
   tienda(-1.88,3.77,'Mc Kyo','#526677','#f7ece6',2);
   tienda(1.88,3.77,'Pago Fácil','#ffdc37','#6d3d6f',2);
   cartel(0,4.83,.57,8.64,1.16,'WU    Western Union','#201f21','#ffd334');
   for(let s of ambos)serie(5,.66,(x,i)=>obj(x,2.17,.57,.13,4.28,.14,[0xfca936,0x92b84e,0xe95043,0x56b1c9,0x96579a][i]),s*4.06);break;
  case '3319':
   pared(h,0xdbc8ac);cornisa(h);lineas(5.5,7.75);
   tienda(0,w,'HIPER REGALOS','#385c86','#ffdf50',2);
   cartel(0,5.35,.47,w-.12,1.77,'Alianza','#214478','#ffeb7c','','italic bold 1em Georgia');
   for(let i of ambos)persiana(w*.416*i,0,.34,w*.155,3.14);break;
  case '3847':
   pared(6,0xa79980,7,-18);obj(0,0,-9,w,.13,18,0x6b6860);
   for(let s of ambos)obj(s*(w/2-.18),4.3,-9,.34,8.62,18,0xc4b69f);
   obj(0,.24,0,w,.48,.33,H);reja(0,.38,.04,w,2.65,0x595f62,89);
   serie(89,w,x=>obj(x,3.12,.04,.097,.26,.097,0x53565b,cone));
   serie(7,w,x=>obj(x,1.68,.051,.14,3.28,.14,F));
   for(let x of [-5.4,-2.31])obj(x,1.51,.49,.12,3.01,.12,0x2877a5);
   obj(-3.86,3,.85,3.52,.14,1.79,0x23699b);
   cartel(-3.86,2.79,1.78,3.58,.56,'BUS TURÍSTICO','#2467a3');cartel(-4.83,1.67,.62,.87,1.7,'i','#0075a8');break;
  case '3187':
   pared(h,0xdac7a8);cornisa(h-.91);balaustres(0,h-.89,.11,w);
   obj(0,h-.91,.3,5.4,1.47,.34,L,fronton);obj(0,h-.72,.65,4.39,.98,.15,C,fronton);
   portal(0,0,2.84,4.06,0,.08,D);faja(5.61);faja(.48,M,.92,.19);
   for(let s of ambos){
    pil(s*1.94,.1,5.46,.49);bandera(2.16*s,6.66,.81,3.37);
    for(let [x,a] of [[3.72,2.58],[5.97,1.21]]){vano(s*x,1,a,3.43,0,0,C,D,2);persiana(x*s,2.47,.4,a,2,F)}
   }
   cartel(0,4.67,.59,4.07,.98,'Ministerio de Obras','#164b73','#fff','Infraestructura y Transporte Público');break;
  case '3901':
   pared(h,0xa54e38,14,-1.86);ladrillo(0,5.54,-1.84,w,h-5.54,0xc25f43);
   serie(5,w-.68,(x,j)=>{
    obj(x,20.58,-1.73,2.42,30.18,.31,D);
    for(let i=0;i<10;i++){
     let y=5.55+i*3;vidrio(x,y+1.64,-1.545,2.27,2.53,(i+j)%7?0:1);
     obj(x+.34,y+1.64,-1.48,.061,2.61,.098,M);
     obj(x,y+.24,-1.52,2.42,.42,.15,H);
     if((j*3+i)%4)aire(x-.61,y+.36,-1.23)
    }
   });
   pared(4.36,G,6,-.83);serie(10,w,(x,j)=>{
    vidrio(x,2.08,-.79,w/10-.09,4,Math.abs(x)<2?0:3);
    obj(x-w/20,2.11,-.74,.065,4.16,.14,0xa59781)
   });
   obj(0,3.14,-.14,5.43,.16,1.75,F);
   obj(0,2.82,-.7,w,.072,.12,M);
   for(let s of ambos){
    obj(s*.18,1.44,-.65,.04,.82,.2,C);
    obj(s*2.58,1.51,.22,.18,3.01,.18,M);
    obj(s*3.37,.39,.34,.64,.78,.67,F);
    obj(s*3.37,.99,.34,.91,.66,.88,0x526029,ball)
   }
   obj(0,4.33,.04,w,.32,2.51,L);reja(0,4.47,1.18,w,.98,0x85989a,15);
   for(let s of ambos)serie(23,4.3,(x,j)=>obj(x,4.74-.36*Math.cos(j*5),1.26,.53,.93+.43*Math.cos(j*4),.41,0x45542e,ball),s*6.94);
   cartel(0,4.78,1.32,8.67,1.63,'RAMADA PLAZA','#ad1f30','#fff5ed','','bold 1em Georgia');break;

  case '3326':
   pared(h,0xe2cfac);cornisa(h);serie(8,w-.65,(x,j)=>ventana(x,4.61,.77,3.29,j+1));faja(4.32,0x305a43,.23,.46);
   tienda(0,w,'C A F É','#345444','#efdfb7',3,'',0x34543d);for(let s of ambos)terraza(s*2.6,1.21,W);break;
  case '4632':
   pared(h,0xd3c7b7);tienda(-w*.23,w*.54,'Milka','#65418b','#fff8ee',2);
   obj(-w*.23,5.28,.21,w*.54,2.49,.49,0x65418b);
   serie(15,w*.52,(x,i)=>obj(x,5.26,.46,.2,2.4,.1,0x4e336e,cube,.11*Math.cos(i)),-w*.23);
   tienda(w*.27,w*.46,'BY PAPAS','#211e20','#f6c454',3);persiana(w*.369,.05,.37,3.22,3.06);
   obj(w*.27,5.28,.21,w*.46,2.49,.49,D);serie(9,2.05,(x,i)=>obj(x,5.18,.51,.17,1.05+.75*Math.cos(i*.76),.12,0xffb935,cube,(4-i)*.105),w*.27);break;
  case '11192':
   pared(5,0xcbbba3,8,-8);obj(0,0,-4,w,.12,8,0x777369);pared(h,crema,6,0,4.8,4.12);
   reja(-4.19,.04,.01,4.27,3.77,F,23);for(let x of [-6.24,-2.01,1.7])pil(x,0,4.16,.48);
   faja(4.21,C,.46,.28,0,8.39,-2.31);
   obj(3.95,1.34,.63,3.66,2.7,1.58,0x37524b);vidrio(3.95,1.19,1.44,3.46,2.07,2);
   cartel(3.95,2.48,1.48,3.81,.45,'DIARIOS  •  REVISTAS','#294940');break;
  case '10115':
   pared(h,0xcea980);cornisa(h);faja(4.52,C,.3,.43);
   serie(3,w,(x,i)=>{
    hueco(x,4.48,4.57,4.01,L,2.18);hueco(x,4.47,4.14,3.74,0xb99a77,1.98,.245);
    pil(x-2.49,0,8.52,.4);serie(3,2.53,t=>obj(t,6.38,.33,.25,.84,.14,D),x);
    tienda(x,w/3-.21,['movistar','','grido'][i],['#e5eee6','#b73626','#302e34'][i],i?'#ffecce':'#409651',i===2?3:2,'',i===1?0xb12d1d:null);
   });
   for(let s of ambos)terraza(5.23+s*1.21,1.33,0xc0b7ab);break;
  case '10461':
   pared(h,0xe3b9af);lineas(4,h,w,.045,0xaa817b);tienda(0,w,'','#c99b91',null,0);faja(h,C,.21,.25);break;
  case '10460':
   pared(h,D);serie(60,w,x=>obj(x,5.49,.09,.061,5.04,.16,0x484548));
   tienda(0,w,'','#232328','#fff',3,'',0x222227);
   cartel(0,5.37,.39,w*.86,1.91,'ARMANDO','#153373','#ffcc28','SÁNDWICHES DE MILANESA');break;
  case '10716':
   pared(h,0xd4d2cf);cornisa(h);hueco(0,3.23,6.46,3.99,crema,2.52);hueco(0,3.21,6,3.7,0xbabbb9,2.32,.26);
   tienda(0,w,'','#a04b36','#fff',3);
   medalla(0,5.51,.44,2.53,2.53,C);medalla(0,5.51,.54,2.31,2.31,0xa62d1e);cartel(0,5.52,.63,2,.79,'LENO','#a33123');break;
  case '10717':
   pared(h,0xe6d6ba);lineas(.2,5.17);cornisa(h-.86);balaustres(0,h-.78,.17,w);
   for(let s of ambos)pil(s*(w/2-.29),.14,h-1.09,.52);
   serie(3,w-1.24,(x,j)=>{
    if(!j)portal(x,.05,2.07,4.53,1);else{vano(x,1,1.88,3.55,.92);reja(x,1,.47,1.88,2.76)}
    vano(x,5.63,2.02,3.89,1.01,0,C,D,0);rayos(x,8.48,.31,.98,L);flor(x,9.93,.21,.18,C)
   });
   serie(4,w-1.73,x=>{vano(x,10.84,1.43,3.55,.15);persiana(x,10.88,.37,1.42,3.31,0x554b41)});
   for(let y of [5.58,10.76]){cornisa(y-.13);balcon(0,y,w-.75,1.05)}break;
  case '10260':
   pared(h,0xedeae2,16,-.81);
   for(let i=0;i<7;i++){
    let y=11.42+i*3.31;
    obj(0,y+1.7,-.69,w-.9,2.07,.31,F);
    serie(5,w-1,(x,j)=>ventana(x,y+.78,(w-1)/5-.18,1.84,3+j+i,-.49));
    faja(y,C,.89,.51,-.56)
   }
   for(let j=0;j<3;j++){
    serie(8,w*.74,(x,i)=>ventana(x,3.7*j+.1,w*.092-.11,3.41,2,.01),w*.125);
    faja(3.7*j+3.63,crema,.34,.66)
   }
   pared(11.19,0xdfded7,4,.51,w*.258,-w*.371);
   cartel(-w*.372,5.93,.64,3.01,5.85,'i','#e5e2de','#59954d','','italic bold 1em Georgia');
   cartel(1.94,3.89,.91,12.45,1.32,'Ente Tucumán Turismo','#eeebe2','#168788');break;
  case '105290':
   pared(h,0xcbaf8a);ladrillo(-7.05,4.12,.02,10.23,2.86,0xae5635);
   tienda(-7.05,10.23,'LA PIZZADA','#302423','#f6e5b8',3,'',0x2a292a);
   tienda(1.21,6.29,'GALILEO','#262427','#ffcb2c',5,'Ó P T I C A');
   tienda(8.24,7.77,'KIOSCO','#683584','#ffcf34',2);
   cartel(8.24,5.06,.36,7.72,1.61,'Energizer','#ba3029','#fff7ed','','italic bold 1em Arial');
   for(let s of ambos)terraza(-7.15+s*2.6,1.26,W);break;
  case 'PH313':
  case 'PH477':
   pared(h,id==='PH313'?0xece6d8:0xb4b2ab);
   for(let j=0,n=id==='PH313'?11:7;j<n;j++){
    let y=4.31+j*(h-4.31)/n;
    obj(w*.114,y+1.49,.07,w*.17,3.13,.25,0xb09c80);
    ventana(w*-.228,y+.23,w*.445,2.31,j+2);ventana(w*.339,y+.81,w*.17,1.32,j);
    obj(-w*.225,y,.65,w*.54,.21,1.38,M);
    obj(-w*.225,y+.52,1.28,w*.54,1.05,.21,C);
    for(let s of ambos)obj(w*(-.225+s*.258),y+.52,.72,.18,.98,1.26,L);
    if(j%3!==2)aire(w*.109,y+1.32);
   }
   if(id==='PH313')tienda(0,w,'','#85827f','#eee',0);else tienda(0,w,'BAR','#942e26','#eee',3,'',0x9e352c);
   break;

  case '10467':
   pared(h,0x889e85);faja(.39,0x61795f,.79,.2);cornisa(h-.33);faja(5.6,C,.074,.17);
   serie(4,w,x=>{obj(x,5.93,.11,2.51,.42,.17,C);obj(x,5.93,.22,2.38,.31,.065,0x839a83)});
   for(let x of [-3.48,2.71,4.8]){
    vano(x,1.01,1.39,3.22,0,0,crema,W,0);reja(x,1.03,.48,1.4,3.19,F,9);
    obj(x,4.48,.27,2.01,.14,.42,0x305a44)
   }
   portal(-.49,.03,2.03,4.26,1.01);rayos(-.49,3.28,.49,.94,F);reja(-.49,.07,.54,2.07,3.2,F,10);
   for(let x of [-1.94,.96]){
    for(let i=0;i<10;i++)obj(x,.37+.54*i,.21,.47,.52,.36,crema);
    obj(x,2.95,.41,.39,1.8,.08,0x902a61);
    cartel(x,2.95,.47,1.69,.32,'Museo de Arte Sacro','#91295d').rotation.z=PI/2
   }break;
  case 'PH3139':
   pared(h,0xbaad9c);
   for(let j=0;j<2;j++)serie(4,w,(x,i)=>ventana(x,5.73+j*3.66,2.24,2.31,i+j));
   serie(5,w,(x,j)=>{
    obj(x,2.27,.11,w/5-.13,4.44,.22,j%2?H:0x524538);obj(x,2.8,.25,2.01,1.87,.1,0xc6af92);
    for(let i=0;i<7;i++)obj(x-.8+.27*i,2.29,.316,.28,.59+.41*Math.sin(i*j),.04,0x554941);
    for(let i=0;i<7;i++)obj(x,1.47-i*.11,.24,1.85-(i%3)*.15,.038,.08,C)
   });faja(4.61,C,.44,.53);break;
  case '9646':
   pared(h,0xcdc2af);cornisa(h);
   tienda(-2.81,6.64,'','#234671','#fff',2);tienda(3.32,5.57,'','#9f3130','#fff',2,'',0xb33228);
   reja(-2.8,.02,.41,6.41,3.05);break;
  case 'PH7565':
  case 'PH3328':
   pared(h,0xd2a275);
   if(id==='PH3328'){
    for(let i=0;i<2;i++){let y=4.41+i*4.11;serie(6,w,(x,j)=>ventana(x,y+.28,w/6-.17,3.33,j+i));faja(y,C,.42,.47)}
   }else faja(5.44,0xd47333,.53,.36);
   tienda(0,w,id==='PH3328'?'TRATTORIA':'','#9b3024','#fff2d5',3,'',0xa42a21);
   for(let s of ambos)terraza(s*2.27,1.39,0xa52c1f);break;
  case '9494':
   pared(h,0x909260);cornisa(h);
   serie(4,w-.31,x=>{vano(x,.19,1.45,4.04,.72,0,crema,G,0);vidrio(x,1.91,.28,1.29,3.16,4);rayos(x,3.52,.35,.63,C);flor(x,5.31,.19,.23,C);pil(x-.98,0,4.79,.24)});
   faja(4.87,C,.16,.25);break;
  case '11705':
   pared(h,0xc57452);cornisa(h);faja(4.57);tienda(-2.02,7.18,'CHECK POINT','#19251e','#abdc58',6,'TECNOLOGÍA');
   tienda(3.57,4.01,'Milka','#754393','#fff5ff',2);persiana(3.58,.03,.36,3.91,2.98,0x714782);break;
  case '10056':
   pared(h,0xcfcac4);tienda(0,w,'Naranja','#ef5f21','#fff',0);obj(-w*.36,3.21,.39,w*.28,6.42,.62,0xf5621f);cartel(-w*.36,4.59,.78,2.41,2.18,'N','#f56518');break;
  case 'PH835':
   pared(h,0xa5b9a3);tienda(0,w,'','#4c4a42','#fff',0);
   for(let i=0;i<3;i++){
    let y=4.49+i*3.46;
    serie(9,w,(x,j)=>{
     ventana(x,y+.39,w/9-.15,2.52,3);
     let l=.52+((j*11+i*7)%5)*.38;
     persiana(x,y+2.96-l,.35,w/9-.14,l,0x795947);
     if((i+j)%3===0)for(let s of ambos)aire(x+.44*s,y+.03,.57)
    });
    faja(y+3.22,0xa2b198,.31,.45)
   }break;
  case 'PH877':
   pared(h,crema);tienda(0,w,'PASEO DE COMPRAS','#201e21','#f6f2e9',2);
   for(let i=0;i<4;i++){
    let y=4.37+2.9*i;
    serie(3,w,(x,j)=>ventana(x,y+.16,3.25,2.43,i+j));
    faja(y,C,.24,.69,.51);obj(0,y+.59,1.15,w,.94,.19,crema);
    if(i===1)serie(5,5.68,x=>{vidrio(x,y+1.92,1.15,1.11,1.76);obj(x-.55,y+1.92,1.19,.08,1.8,.08,F)},-2.93)
   }break;
  case 'PH4324':
   pared(h,0x9d393d);cornisa(h);lineas(.17,4.52,w,.04,0x77363b);
   faja(4.8,C,.25,.51);faja(9.57,0xdcb5a3,.24,.32);
   serie(7,w-.66,(x,j)=>{
    if(j===3){
     portal(x,.12,2.5,4.22,1.19,0,W);dovelas(x,3.17,.46,1.39);
     cartel(0,3.08,.64,2.45,.8,'COLONIAL','#ebdfca','#652423','C O N G R E S O')
    }else{vano(x,.19,2.31,3.49);vidrio(x,1.91,.29,2.12,3.21,4)}
    for(let y of [5.08,9.92]){
     vano(x,y,1.58,3.09,.18,0,crema,G,1);
     persiana(x,y+.13,.41,1.51,2.73,0xe8dacb);
     flor(x,y+3.73,.34,.199,C);obj(x,y+3.39,.28,2.21,.17,.46,C);
     if(j!==3){balcon(x,y,2.36,1.01);balaustres(x,y,1.09,2.35)}
    }
   });
   for(let s of ambos)for(let x of [1.51,7.37,10.33])pil(s*x,4.83,h-5.1,.4,.12,0xcf8d77);
   cartel(6.77,4.39,1.28,2.79,1.09,'GYM','#f9f6ec','#b13231');break;
  case 'PH330':
   pared(h,0xadaca2);tienda(0,w,'','#51514f','#eee',2);reja(0,.15,.47,w-.24,2.88);faja(h);break;
  case '10319':
   pared(h,0x82796e,8,-2);for(let i=0;i<3;i++){
    obj(0,i*3.08+.18,-1,w,.23,2.17,0xb8b0a6);
    serie(4,w,x=>obj(x,i*3.08+1.59,-.12,.28,3.12,.42,0xa79885));
    ladrillo(1.3,i*3.08+.32,-.54,w*.67,1.55,0xc17753)
   }
   serie(78,w,(x,i)=>obj(x,1.27,i%2?.081:.02,.14,2.54,.117,i%2?crema:0xbeb9af));break;
  case '10852':
   pared(h,0xdac6a3);faja(h,M);faja(.41,M,.82,.19);
   cartel(0,4.13,.22,w-.76,.91,'9 de Julio de 1816','#ddc8a5','#785034','','italic 1em Georgia');
   pintar(0,2.21,.15,w-.63,2.63,'pergamino',(c,u,v)=>{
    c.fillStyle='#ddc8a5';c.fillRect(0,0,u,v);c.strokeStyle='#86633e';c.lineWidth=1.54;
    for(let j=0;j<13;j++){
     c.beginPath();let y=23+j*26;c.moveTo(20,y);
     for(let i=1;i<123;i++){
      let x=18+8*i,l=Math.cos(i*j+2)*4;
      if((i+j)%8===0)c.moveTo(x,y);
      else c.bezierCurveTo(x+2,y-14+l,x-8,y+6+l,x,y+l)
     }
     c.stroke()
    }
   },0xffffff,false,1024,360);break;
  case '10167':
   pared(h,crema);cornisa(h);tienda(0,w,'Regionales Congreso','#704932','#ffedbd',4,'',0xe4ca98);
   serie(5,w,x=>{obj(x,1.52,.38,.17,3.03,.46,W);obj(x,.54,.63,1.64,1.09,.67,0x644436);vidrio(x,.61,.98,1.57,.84,7)});break;
  default:return false
  }
  return true
 }

 function biblioteca(){
  pared(h,0xb7a184);lineas(.1,h);cornisa(h);
  for(let s of [-1,1]){
   pil(s*w*.23,0,h+.43,.79);
   for(let j of [1.1,6.4])vano(s*w*.365,j,w*.119,3.35,0,0,C,0x8e7e63,3);
   balcon(s*w*.365,6.3,w*.18,.42);medalla(s*w*.23,h-.46,.43,1,1,C)
  }
  portal(0,.21,w*.233,4.4,.1,0,F);reja(0,.25,.54,3.09,4.09,F,15);
  for(let y of [1.16,3.31])serie(5,2.83,x=>flor(x,y,.61,.14,M));
  for(let s of [-1,1]){persiana(s*w*.365,6.46,.36,w*.112,3.16,0x8b8376);flor(2.3*s,9.71,.28,.32,C)}
  persiana(0,6.45,.4,3.69,2.52,0x847e74);vano(0,6.33,w*.28,3.75,1,0,C,0x897863,4);balcon(0,6.18,w*.47);
 }
 function edificioPrincipal(k){
 if(particulares(k))return true;
 switch(k){
 case 'teatro':
  pared(h,0xa35237);ladrillo(0,4,.024,w,h-4,0xb65739);faja(4.24,C,.41,.55);
  obj(0,1.98,.09,w,4.1,.28,D);
  serie(7,w-.95,x=>{
   vano(x,.1,2.22,3.71,0,.15,F,D,1);
   vano(x,5.1,1.79,5.29,0,0,C,0x41383a,1);vano(x,10.91,1.79,3.53,.92,0,C,G,1);
   rayos(x,13.52,.39,.78,C);
   for(let y of [5.07,10.96]){
    reja(x,y,.44,1.88,.73,F,3);
    for(let s of [-1,1])for(let i of [-1,1])obj(x+i*.46,y+.36,.47,.044,1.06,.041,F,cube,s*.95)
   }
   vidrio(x,7.67,.275,1.57,4.95);
   for(let y of [6.55,7.72,12.05])obj(x,y,.33,1.88,.045,.055,C)
  });
  for(let s of [-1,1])pil(s*(w/2-.26),0,h,.43);
  obj(0,4.36,.83,w,.95,2.2,C);cartel(0,4.54,1.972,w,.69,'TEATRO    MERCEDES    SOSA','#ede8df','#a73127');
  cartel(0,4.01,1.985,w,.38,'•    TUCUMÁN     /     TEATRO MERCEDES SOSA    •    TUCUMÁN     /     TEATRO MERCEDES SOSA    •','#16161a','#ff5633');
  for(let s of [-1,1]){
   obj(s*8.43,1.99,.47,1.61,2.49,.37,H);
   cartel(s*8.43,1.99,.69,1.39,2.23,'M S',s>0?'#9e4036':'#293943','#f2d1a7','TEATRO')
  }
  letrero('P L A Z A',15.85,6.7,1.05,'#85402f',0,.19);
  faja(14.95,C,.24,.22);
  for(let i=0;i<8;i++)obj((i-3.5)*2.65,9.96,.19,.19,9.92,.24,C);
  for(let i of [-2,-1,0,1,2]){obj(i*3.64,2,.39,2.88,3.81,.13,G);for(let j of [-1,0,1])obj(i*3.64+j*1.36,2,.48,.066,3.81,.07,M)}
  break;
 case 'caja':
  pared(h,0xe4d9c5);cornisa(h);lineas(1,h,w,.01,0xb4a48d);
  for(let j=0;j<3;j++){
   let x=(j-1)*4.25;vano(x,9.69,2.31,5.7,0,0,C,0x414044,2);vano(x,16.38,2.41,2.7,0,0,C,0x655a49,1)
  }
  obj(0,3.57,.19,10,7.2,.45,F);vidrio(0,2.78,.54,9.79,5.32);
  reja(0,.12,.61,9.71,5.19,0xb0925e,36);balaustres(0,5.44,.67,9.71);
  serie(10,9.51,x=>{flor(x,4.78,.67,.16,0xc7a975);obj(x,2.4,.65,.081,4.53,.1,0xb49969)});
  for(let x of [-3.05,0,3.05])obj(x,2.68,.67,.16,5.33,.22,M);
  for(let j=-1;j<=1;j++)persiana(j*4.25,13.98,.42,2.3,1.41,0xb69e7d);
  for(let s of [-1,1]){
   pil(s*5.43,0,8,1.27,.42);medalla(6.45*s,21.52,.3,2,2,M);medalla(6.45*s,21.52,.46,1.65,1.65,C);
   bandera(s*2.17,15.64,.66,5.48);
   obj(6.8*s,4.73,.55,.48,2.76,.5,0x634928);
   obj(6.8*s,4.73,.83,.34,2.48,.11,0xe1ba7b);reja(6.8*s,3.47,.94,.41,2.49,F,2)
  }
  faja(7.74,C,.79,.96,.19,12.48);
  letrero('CAJA POPULAR',21.88,9.4,1.21,'#cebfa5',0,.22,'#564431');letrero('DE AHORROS',20.74,8.32,1,'#cebfa5',0,.22,'#564431');break;
 case 'jockey':
  pared(15,0xe3d1b7);tejado(15,w,4);cornisa(15);faja(4.8,C,.42,.42);
  serie(3,w-.68,(x,i)=>{
   vano(x,.1,4.43,4.16,0,0,F,D,2);
   vano(x,5.05,4.28,4.55,1.51,0,C,G,3);
   vidrio(x,6.56,.277,4.05,2.79,1);
   rayos(x,8.02,.34,1.63,F);
   if(i==1){hueco(0,10,5.63,7.93,C,2.75,.29);hueco(0,10.1,5.12,7.41,M,2.49,.37)}
   vano(x,10.56,4.23,i==1?6.66:3.94,i==1?2.15:.15,.42,C,G,3);
   for(let j=0;j<7;j++){
    let a=(j-3)*.29,xx=x+Math.sin(a)*2.57,zz=.32+Math.cos(a)*1.31;
    obj(xx,10.38,zz-.37,.82,.27,1.35,L);obj(xx,11.33,zz+.27,.84,.16,.25,C).rotation.y=a*.55;
    for(let r of [-.23,0,.23]){obj(xx+r,10.87,zz+.25,.104,.91,.104,C,round);obj(xx+r,10.81,zz+.25,.19,.37,.19,C,ball)}
   }
  });
  for(let x of [-8,-2.74,2.74,8]){pil(x,4.6,10.1,.61,.16);medalla(x,9.5,.6,1,1.47,M);medalla(x,9.5,.72,.79,1.22,C)}
  for(let x of [-7.83,-2.74,2.74,7.83])for(let j=0;j<12;j++){
   let a=PI*j/6;medalla(x+Math.sin(a)*.55,9.53+.82*Math.cos(a),.73,.17,.18,L)
  }
  for(let x of [-3,3]){column(p,x,10.64,1.16,4.35,.4);column(p,x+Math.sign(x)*.45,10.64,1.16,4.35,.4)}
  balcon(0,5.01,w-.29,1.34);obj(0,4.44,.82,w,.78,1.19,0x80664e);
  serie(17,w,x=>obj(x,4.39,1.47,.05,1.03,.072,F));
  cartel(0,4.46,1.52,5.62,.8,'JOCKEY CLUB','#262524','#f3d8a3','','bold 1em Georgia');
  toldo(-5.44,3.48,5.29,D);cartel(5.49,3.55,.59,5.17,.89,'JOCKEY GYM','#201f23');
  for(let s of [-1,1]){aire(s*7.32,10.04,.95);vidrio(s*5.43,1.62,.34,4.45,2.96,3)}
  portal(0,.1,2.77,3.77,.38,.22,0x453226);break;
 case 'plaza':
  pared(16,0xe9cbbd);cornisa(16);lineas(0,16);
  for(let s of [-1,1])for(let x of [3.53,6.78]){
   vano(x*s,.12,1.97,3.67,.93,0,C,D,2);rayos(x*s,2.86,.35,.85,F);
   for(let y of [5.33,10.55]){vano(x*s,y,1.72,3.25,.56);if(y>10)balcon(s*x,y,2.29,.47)}
   pil(s*(x+1.27),4.53,11.21,.41)
  }
  obj(0,9.6,.25,5.47,19.2,1.1,L);
  portal(0,.1,3.8,4.36,1.59,.9);
  vano(0,5,4.34,9.9,1.69,.93,C,G,2);
  for(let x of [-2.38,-.8,.8,2.38])column(p,x,4.9,1.48,10,.33);
  for(let x of [-2.3,-.83,.83,2.3]){
   for(let y of [5.1,9.8,14.23])obj(x,y,1.71,.49,.29,.41,C);
   for(let y of [15,16,17])medalla(x,y,1.34,.42,.58,C)
  }
  balcon(0,10.03,5.46,1,1.31,C);
  for(let s of [-1,1])for(let y of [4.44,9.71,15.2]){obj(5.5*s,y,.32,5.49,.39,.64,L);serie(8,5,t=>obj(t,y-.32,.35,.19,.34,.36,C),5.5*s)}
  faja(10,C,.22,.6,1,5.1);cornisa(15.44,C,1,6.13);medalla(0,17.1,1.1,2,2,C);medalla(0,17.1,1.24,1.18,1.18,D);
  cornisa(19.19,C,1.02,6.33);flor(0,19.48,1.41,.36,C);
  for(let s of [-1,1]){
   balaustres(s*5.39,5.04,.97,5.45);obj(s*5.4,4.81,.53,5.76,.32,1.16,L);
   cartel(5.13*s,4.05,.54,3.22,.56,'USPT','#27364d');pil(s*2.51,15.54,3.35,.36,1.14)
  }break;
 case 'fet':
  pared(h,0xf2d79a);faja(.42,0xb39569,.84,.2);cornisa(h,M);
  obj(0,h+.78,-1.8,4.39,3.28,3.8,0xf2d79a);
  for(let y of [h,h+2.4])serie(y==h?23:7,y==h?w:4.37,x=>{obj(x,y+.36,.09,.12,.69,.16,W);medalla(x,y+.72,.11,.22,.25,M)});
  for(let s of [-1,1]){reja(s*5,1,.48,1.43,2.17,F,9);pil(s*2.12,0,4.5,.34,.39,M)}
  serie(3,3.13,x=>{vano(x,7.12,.67,1.87,.19,.32,M,G,0);reja(x,7.19,.83,.68,1.72)},-4.95);
  serie(4,4.8,x=>obj(x,5.55,.52,.13,1.31,.13,F).rotation.x=.84);
  flor(0,4.76,.61,.27,M);
  cornisa(h+2.4,M,.1,4.6);
  portal(0,0,2.94,4.1,.53,0,W);
  obj(0,4.25,.25,3.97,1.4,.22,M,fronton);
  for(let s of [-1,1]){
   pil(1.82*s,0,4.15,.43,.12,M);vano(s*5,1,1.37,2.38,.38,0,M,D,3);
   if(s>0)vano(4.9,6.48,1.67,3,.16,0,M,G,2)
  }
  vano(0,6.08,2.41,3.75,0,0,M,G,2);balcon(0,6,5,1.12);vano(0,10.51,1.26,1.65,.51,.2,M,D);break;
 case 'banco':
 case 'bancoCh':
  pared(h,0xcebcaa,22);lineas(0,h);cornisa(h);faja(6.6,M,.32,.48);
  if(k=='bancoCh'){
   for(let s of [-1,1])column(p,3.3*s,.5,.42,15,.92);
   obj(0,3,.21,4,6,.34,0x173948);
   for(let s of [-1,1]){
    bandera(s*2.46,12.4,.9,4.7);
    for(let j=0;j<5;j++)for(let i=0;i<2;i++){
     let x=s*(.49+i*.94),y=.62+j*1.17;
     obj(x,y,.4,.83,1.06,.11,0xaf9157);obj(x,y,.48,.7,.91,.1,0x2b4853);
     flor(x,y,.57,.134,0xbe9f63)
    }
   }
   cartel(0,6.61,.61,5.42,.85,'SECRETARÍA DE ESTADO','#282829','#debf72','H A C I E N D A');
   vano(0,7.57,4.37,4.31,1.95);rayos(0,9.94,.41,1.87,L);
   serie(3,5.49,x=>vano(x,12.69,1.19,1.43));
   medalla(0,17.11,.62,1.77,1.77,F);medalla(0,17.11,.71,1.46,1.46,C);
   obj(0,17.29,.82,.063,.52,.07,D);obj(.2,17.03,.82,.58,.064,.09,D,cube,-.43);
   obj(0,16,.02,w+.35,2.66,.35,L,fronton);obj(0,16.35,.4,w-1.43,1.68,.15,M,fronton)
  }else{
   faja(.38,0x736454,.72,.24);let n=Math.round(w/4.85);serie(n,w,x=>{persiana(x,10.85,.41,3.06,1.05);rayos(x,11.98,.39,1.47,F);vano(x,.8,2.46,4.59);reja(x,.91,.41,2.42,4.27);vano(x,7.42,3.12,6.11,1.54);pil(x-w/n/2,0,h,.62)})
  }
  break;
 case 'rouges':
 case 'turismo':{
  let alto=h-2.59,an=k=='turismo'?11.55:w,cx=(w-an)/2;
  if(k=='turismo'){
   pared(h-1,0xae9c87,9,-7);reja(-5.77,.05,.13,w-an,3.5,F,26);
   obj(cx-an/2+.07,alto/2,-1.92,4.6,alto,4.6,L,disco);
   for(let y of [1.33,7.81])vano(cx-an/2-.55,y,1.27,3.13,1,.44);
   balcon(cx-an/2,7.51,3.9,.71,.36)
  }
  pared(alto,0xd5c1aa,12,0,an,cx);
  faja(.7,M,1.4,.13,0,an,cx);cornisa(alto,C,0,an,cx);
  for(let y=1.45;y<alto;y+=.46)faja(y,0xa69584,.02,.042,0,an,cx);
  tejado(alto,an,3.13,0,cx);
  let n=k=='rouges'?2:3;
  serie(n,an-1.22,(x,i)=>{
   if(i===0)portal(x,.1,2.12,5.12,1.17,0,F);
   else {vano(x,1.82,1.83,3.39,.3,0,C,G,2);balcon(x,1.79,2.27,.31);vano(x,.21,1.37,.89,0,0,M,D,2)}
   vano(x,6.53,1.92,3.32,.21,0,C,0x514944,2);
   persiana(x,6.61,.39,1.85,3.04,k==='rouges'?0x58504c:0x725e4c);
   if(k==='rouges')balcon(x,6.48,i?4.11:2.39,.81);
   if(i%2==0){medalla(x,alto+1.26,.12,1.47,1.47,C);medalla(x,alto+1.26,.25,1,1,G)}
  },cx);
  for(let s of [-1,1])pil(cx+(an/2-.32)*s,1.44,alto-1.53,.51);
  if(k=='rouges'){obj(2,12,-.32,3.77,4.46,1.05,L);vano(2,11.91,1.82,2.05,0,.29);cornisa(14.41,C,.32,4.28,2)}
  if(k=='turismo'){
   balcon(cx,6.5,an-.26,1.22);balaustres(cx,6.5,1.23,an-.26);
   for(let i of [-1,1])flor(cx+2*i,11.71,.21,.29,C);
   for(let y of [1.21,2.38])obj(-5.71,y,.2,w-an,.086,.12,F)
  }else{
   medalla(-3.95,3.46,.32,.88,1.39,C);medalla(-3.95,3.46,.42,.68,1.16,D);
   for(let i=0;i<3;i++)obj(-2.12,.09+i*.12,1.13-i*.31,2.29,.17,.46,L);
   for(let x of [.13,2.1,3.93]){vano(x,.33,1.11,.79,0,.21,M,D,0);reja(x,.34,.62,1.09,.72)}
  }
  break}
 case 'padilla':
  pared(h,0xbb4e3c);cornisa(h);faja(.41,L,.8,.14);reja(0,h+.1,.01,w,1.02,C);faja(h+1.12,C,.2,.22);
  serie(3,w-.4,(x,j)=>{
   vano(x,j==2?.08:.64,2.37,j==2?4.55:3.99,1.13,0,C,0x224639,2);
   reja(x,j<2?.75:.16,.43,2.41,j<2?2.77:3.31,0x15402f,13);
   rayos(x,3.51,.45,1.09,0x346752);flor(x,5.26,.33,.22,C);
   balaustres(x,h+.16,.22,3.38);
   for(let i of [-1,1])for(let r=0;r<4;r++)flor(x+i*(.68+r*.18),4.86-.11*r,.32,.099,C);
   for(let s of [-1,1])pil(x+s*1.58,.5,4.84,.29);
   for(let i=-3;i<=3;i++)medalla(x+i*.34,5.19+.09*Math.cos(i),.16,.38,.18,C);
   obj(x,h+.64,.05,.55,1.13,.28,R)
  });break;
 case 'gobierno':{
  let ancho=66,centro=.8;
  // Retiro del palacio; en la vereda quedan las dos rampas, el zócalo y la escalinata.
  p=group(p,centro,0,-13);
  pared(14,0xb59b7d,37,0,ancho);cornisa(14,L,0,ancho);
  for(let s of [-1,1]){
   serie(4,13,x=>{for(let y of [1.9,8.3]){vano(x,y,1.7,3.99,.67);pil(x-1.45,y-.53,5.51,.4);balcon(x,y,2.25,.49)}},s*17.17);
   reja(17*s,14.15,.05,14,1,C)
  }
  for(let x of [-28,0,28]){
   let a=x?10:20,al=x?16:19;
   obj(x,al/2,-3.5,a,al,13,0xc7ab8a);cornisa(al,C,3,a,x);
   for(let y of [1.22,7.4,8.27,15.46])faja(y,C,.39,.45,3,a,x);
   for(let i of [-1,0,1])for(let y of [1.55,8.6])vano(x+i*a*.275,y,a*.182,5.21,a*.09,3.09,L,D,2);
   for(let k of [-.453,-.38,-.14,.14,.38,.453])column(p,x+k*a,1.62,3.56,al-2.21,x?.48:.81);
   for(let k=-4;k<=4;k++){obj(x+k*a/9,al+.6,3,.38,1.35,.44,L);medalla(x+k*a/9,al+1.32,3,.52,.5,C)}
   for(let j=0;j<23;j++){
    let t=j/23,f=Math.sqrt(1-t*t);
    obj(x,al+1+t*5,-1,a*.91*f,.24,10.52*f,0x393840,disco)
   }
   obj(x,al+.39,-1,a*.92,.81,10.5,M);
   obj(x,al+6,-1,a*.29,.35,3.22,F,round);
   for(let j=-1;j<=1;j++){
    let t=x+j*a*.275;
    rayos(t,6.76-a*.09,3.68,a*.086,C);
    reja(t,1.59,3.67,a*.178,3.08,F,12);
    if(x)balaustres(t,8.53,3.79,2.1);
   }
   for(let j of [-.29,-.145,0,.145,.29]){
    let u=x+j*a;
    obj(u,al+1.16,3.96,.97,1.45,.67,L);
    medalla(u,al+1.92,4.28,1.15,.89,C);medalla(u,al+1.47,4.36,.62,.89,H);
    for(let r=0;r<7;r++){
     let t=r*.16;obj(u,al+1.65+t*4.29,4.03-3.3*t*t,.13,.98,.15,0x857469).rotation.x=-t*.86
    }
   }
   if(!x){
    for(let i of [-1,1]){
     for(let j=0;j<7;j++)medalla(i*(1.15+j*.42),al-.55-.64*Math.sin(j*.55),3.93,.46,.41,C);
     obj(i*2.51,al-.36,3.74,.82,1.74,.69,L,ball,.3*i);
     medalla(i*2.62,al+.55,3.86,.47,.54,C);
     for(let j=0;j<3;j++)obj(i*5.5,15.82+j*.51,3.47,1.48,.33,.38,C)
    }
   }obj(x,al+8,-1,.24,5,.24,F);
   medalla(x,al-.72,3.84,2.04,2.04,M);medalla(x,al-.72,3.99,1.62,1.62,L);
   if(x){medalla(x,al-.72,4.07,1.51,1.51,0x46392c);obj(x,al-.43,4.2,.068,.58,.05,C);obj(x-.19,al-.79,4.2,.48,.075,.05,C,cube,.4)}
   for(let j of [-1,1])obj(x+j*.65,al+6.3,-1,.41,.84,.41,M,cone);
   if(!x){
    balcon(0,8.51,16.44,1.39,3.48,C);balaustres(0,8.51,4.92,16.42);
    for(let i=-1;i<=1;i++)flor(i*5.47,7.73,4.76,.25,C);
    for(let i=0;i<3;i++)obj(2,28.8-i*.63,-1,4,.63,.1,i==1?C:0x6eb4d8)
   }
  }
  for(let j=0;j<9;j++)obj(0,.09+j*.17,10-j*.71,17,.21,.92,L);
  for(let s of [-1,1]){
   reja(34*s,0,1.22,6.35,2.9);
   for(let k=0;k<6;k++)obj(s*(32.2+k*.76),1.41,1.17,.78,2.65,1.81,0x515c34,ball)
  }
  for(let s of [-1,1])for(let j=0;j<17;j++){
   let t=j/16;obj(s*(9+t*1.39*16),1.22*(1-t*.81),8-5.5*t*t,1.48,.38,5.5,stone);obj(s*(9+t*1.39*16),.96,11-5.5*t*t,1.48,2.2-t,.59,L)
  }
  break}
 case 'catedral':{
  p=group(p,0,0,-4.31);
  pared(13.8,0xc6b790,34);lineas(0,13.8);
  for(let i of [-1,0,1]){
   portal(i*5.95,.54,3.46,6.25,.65,0,0x553d2c);medalla(i*5.95,9.79,.2,2.49,2.49,C);medalla(i*5.95,9.79,.32,2.03,2.03,G)
  }
  for(let x of [-9,-7.6,-1,1,7.6,9])column(p,x,.47,3.35,11.84,1.06);
  faja(12.76,C,1.21,2.32,2,22);cornisa(13.94,C,3.95,22.66);
  obj(0,14,.2,22,4.9,4,L,fronton);obj(0,14.3,4.28,19.5,4,.19,0xb9a688,fronton);
  for(let i=-6;i<=6;i++){let y=2.45-Math.abs(i)*.31;obj(i*1.26,14.25+y*.48,4.55,.87,y,.39,C,ball,i*.16);medalla(i*1.26,14.25+y,4.57,.46,.53,C)}
  for(let s of [-1,1]){
   obj(5.46*s,16.42,4.37,12.33,.5,.61,C,cube,-s*.417);
   let x=s*14.49;
   obj(x,13.94,-.83,7.38,28,7.75,0xe2c696);
   for(let q of [-1,1]){
    pil(x+q*3.18,0,11.7,.61,3.14);
    for(let j=0;j<15;j++)obj(x+q*3.18,.44+j*.72,3.46,.73,.07,.16,L)
   }
   hueco(x,.38,4.34,9.91,L,2.13,3.09);hueco(x,.42,3.96,9.65,0xc7b290,1.97,3.18);
   portal(x,.57,3.28,6.29,1.62,3.35,0x543120);rayos(x,5.29,3.83,1.53,W);
   dovelas(x,5.29,3.79,1.86);
   obj(x,8.72,3.31,2.94,2.33,.24,C);obj(x,8.72,3.46,2.69,2.11,.12,0xd6be97);
   reja(x,13.26,3.84,7.2,.94,F,30);
   for(let s of [-1,1])for(let i=0;i<12;i++)obj(x+3.25*s,.56+i*.88,3.52,.79,.83,.24,C);
   for(let y of [.56,11.6,12.2,13.02,19.9,20.51,27.1,27.76])faja(y,C,.32,4.2,-.83,7.97,x);
   for(let y of [13.47,21.15]){
    vano(x,y,2.18,5.37,1.1,3.11,C,0x603d32,0);
    for(let i=0;i<13;i++)obj(x,y+.18+i*.31,3.46,2,.075,.15,0x89604c);
    for(let k of [-3,-2,2,3])column(p,x+k,y,3.36,5.65,.51)
   }
   if(s<0){medalla(x,24.77,3.68,2.1,2.1,F);for(let i=0;i<12;i++)medalla(x+Math.sin(i*PI/6)*.84,24.77+Math.cos(i*PI/6)*.84,3.78,.11,.17,C);obj(x,25.07,3.8,.105,.83,.1,C);obj(x+.16,24.66,3.8,.62,.11,.11,C,cube,-.73)}
   obj(x,28.37,-.87,6.44,1.32,6.44,0x803d29,disco);
   for(let j=0;j<12;j++){let r=j/12,a=6.23*(1-.91*r*r);obj(x,28.98+r*3,-.87,a,.27,a,0xa54a2a,disco)}
   obj(x,32.14,-.87,1.64,.62,1.64,L,round);obj(x,32.81,-.87,.83,.85,.83,W,cone);cross(p,x,34,-.87)
  }
  for(let j=0;j<4;j++)obj(0,j*.12,4.23-j*.38,21,.13,.55,L);
  cross(p,0,19.63,4.34);
  obj(0,16,-31,14,11,14,C,disco);
  for(let i=0;i<8;i++){
   let t=i*PI/4;
   let q=group(p,6.8*Math.sin(t),0,-31+6.8*Math.cos(t),t);
   arch(q,0,14.85,.23,1.7,4.92,G);
   for(let j of [-1,1])column(q,1.67*j,14.38,-.06,5.94,.42)
  }
  obj(0,20.63,-31,14.62,.28,14.62,L,disco);
  obj(0,21.14,-31,14.91,.28,14.91,C,disco);
  for(let i=0;i<14;i++){
   let t=i/14,f=Math.sqrt(1-t*t);obj(0,21.45+t*7,-31,14*f,.55,14*f,0x526a83,disco);
   for(let j=i%2;j<40;j+=2){
    let a=j*PI/20;obj(Math.sin(a)*f*6.95,21.45+t*7,-31,.92*f,.56,.95*f,C,ball)
   }
  }
  dome(p,0,28,-31,1.63,L);break}
 case 'lateral':
  pared(11,0xe2cc9b,12,-.39,w-7.6,-3.8);faja(.69,M,1.36,.18,-.38,w-7.6,-3.8);cornisa(8,C,-.33,w-7.6,-3.8);cornisa(11,C,-.32,w-7.6,-3.8);
  for(let x of [-27,-22,-16,-9,5,12,19,25]){
   vano(x,2.21,1.5,2.98,.07,-.39,L,F,3);reja(x,2.21,.04,1.53,3);
   medalla(x,9.42,-.15,1.61,1.61,C);medalla(x,9.42,0,1.22,1.22,D)
  }
  portal(-1,.39,3.4,5.4,1.69,-.19);rayos(-1,4.09,.28,1.63,W);dovelas(-1,4.08,.27,1.97);
  for(let i=0;i<3;i++)obj(-1,.06+i*.12,1.04-.37*i,4,.14,.42,L);
  for(let s of [-1,1])for(let i=0;i<7;i++)obj(-1+s*1.97,.6+i*.5,.28,.39,.46,.32,C);
  portal(-24.55,.18,1.68,3.56,.81,-.13);medalla(-24.55,5.43,.1,1.14,1.64,C);medalla(-24.55,5.43,.21,.92,1.43,D);
  for(let x of [-31,-19,-13,-5,3,16,25])pil(x,1.4,6.55,.57,-.32);
  for(let i of [-26,-15,-6,5,14,21]){
   obj(i,4.05,-.02,.095,.24,.93,F);obj(i,4.51,.44,.41,.67,.41,0xc2ad78,round);
   obj(i,4.97,.44,.56,.37,.56,F,cone)
  }
  for(let y of [13.31,20.99]){vano(28.39,y,2.04,5.36,1.04,-.03,C,W,0);for(let x of [25.7,26.53,30.35,31.28])column(p,x,y,.08,5.7,.49)}
  break;
 case 'sarmiento':biblioteca();break;
 case 'avellaneda':
  pared(h,0xeba898);lineas(.9,4.42);faja(.43,0xb1685b,.84,.18);cornisa(h);faja(4.52);
  serie(3,w-1,(x,j)=>{if(j==2)portal(x,0,1.89,3.43,0,0,0x235346);else{vano(x,.96,1.45,2.63,0,0,C,0x214638);reja(x,.96,.39,1.44,2.57)}vano(x,5,1.41,2.85,0,0,C,0x204838);balcon(x,4.95,1.87,.43)});
  letrero('MUSEO HISTÓRICO',2.32,1.97,.47,'#3b3130',1.72,.48);break;
 case 'feria':{
  // Retiro de los puestos detrás de los jardines de la cuadra del museo.
  let fondo=actual.id==='9590'?17:14;
  obj(0,-.04,-10,w+.02,.15,20,0xc5ad88);
  pared(3.3,0x9f7152,4,-fondo-2);
  serie(3,w,x=>{
   let a=w/3;
   obj(x,1.11,-fondo,a-.2,2.13,3.55,W);vidrio(x,1.58,-fondo+1.82,a-.5,1.18,7);
   for(let s of [-1,1]){
    obj(x+s*(a/2-.21),1.58,-fondo+1.87,.11,3.2,.11,W);
    obj(x,3.37,-fondo+s*1.15,a,.14,2.58,R).rotation.x=s*.25
   }
  });
  for(let s of [-1,1]){
   let x=s*w*.263;
   obj(x,.09,-5.8,w*.39,.21,9.93,0x697341);
   for(let z of [-.91,-10.78])obj(x,.18,z,w*.4,.27,.19,L);
   for(let j of [-1,1])obj(x+j*w*.19,.17,-5.8,.15,.23,9.89,L);
   obj(x,1.88,-6,.28,3.47,.29,W,cone);
   for(let j=0;j<12;j++){
    let t=j*2.4,u=x+1.46*Math.sin(t),z=-6+1.2*Math.cos(t);
    obj(u,3.7+Math.cos(j)*.69+.52*Math.sin(w*s),z,2.31,2.63,2.67,[0x646f38,0x465831,0x586634][j%3],ball,t);
    obj(u,3.27+Math.cos(j*w)*.57,z+1.19,.17,.18,.15,0xe8872e,ball)
   }
   obj(x,.71,-1.89,.98,.85,.98,0xb46a42,cone,PI);obj(x,1.16,-1.89,1.1,.15,1.1,R,round);
   obj(x,1.39,-1.89,1.34,.68,1.33,0x505e34,ball);
   for(let j=0;j<12;j++)obj(x+1.24*Math.cos(j*3.99),.4,-3.25+j*.11,.64,.43,.58,j%4?0x667330:0xb24535,ball)
  }
  reja(0,.07,-.06,w,.51,F);serie(6,w,t=>obj(t,.37,-.07,.081,.67,.08,F));
  let x=w*.39;
  obj(x,2.27,-.84,.12,4.54,.12,F,round);obj(x,4.26,-.84,1.63,.09,.1,F);obj(x,.44,-.84,.29,.87,.29,F,cone);
  for(let s of [-1,1]){obj(x+.76*s,4.63,-.84,.46,.68,.46,0xf2d19c,round);obj(x+.76*s,5,-.84,.66,.33,.68,F,cone)}
  if(actual.id==='9591')for(let j=-1;j<=1;j++){
   obj(j*2.2,4.4,-10,.093,8.8,.093,M,round);
   for(let i=-1;i<=1;i++)obj(j*2.2+.92,7.96+i*.34,-10,1.82,.34,.08,i?0x7abde4:C)
  }
  break}
 case 'casa':{
  let cx=.76;
  for(let s of [-1,1]){
   let a=w/2-cx*s-1.55,x=cx+s*(1.55+a*.5);
   pared(4.48,0xfffbf3,7.53,0,a,x);faja(.36,0xd6cabc,.74,.13,0,a,x);
   obj(cx+s*3.37,3.05,-.69,3.65,6.1,2,0xfff9ec);
   obj(cx+s*1.49,2.08,-.73,.19,4.16,2.07,0x174673);
   obj(cx+s*1.36,2.04,-1.04,.14,4.05,2.81,0x224880);
   for(let j=0;j<4;j++)obj(cx+s*1.27,.59+j*.91,-.97,.09,.74,2.35,0x143453)
  }
  obj(cx,5.21,-.72,3.13,1.78,2.08,0xfff9ec);faja(4.53,C,.25,.27);
  obj(cx,4.21,-2.78,3.13,.21,6.5,0x654428);
  for(let i=0;i<7;i++)obj(cx,4.02,-i*.94,3.14,.14,.15,W);
  obj(cx,.02,-6,3.21,.09,12.54,0xaa805c);obj(cx,2.41,-11,6,4.84,.43,C);
  for(let s of [-1,1]){
   obj(cx+s*1.39,1.25,-4.85,.14,2.5,5.3,0xbca88c);
   obj(cx+s*1.39,3.22,-4.85,.14,1.51,5.3,0xe2ceb0);
   obj(cx+s*1.33,.38,-4.85,.16,.76,5.3,0x877564)
  }
  obj(cx,3.79,-8.85,6,.22,3.68,0x904a32);
  obj(cx,1.54,-10.7,1.44,3.09,.37,0x24487a);
  for(let j=-1;j<=1;j++)obj(cx+.46*j,1.52,-10.46,.057,2.92,.06,0x152444);
  for(let s of [-1,1]){
   obj(cx+1.08*s,1.86,-8,.18,3.72,.18,C);
   obj(cx+1.04*s,.31,-6.79,.68,.62,.68,R,round);
   for(let i=0;i<12;i++)obj(cx+1.04*s+.34*Math.cos(i*2.4),1.02+.29*Math.sin(i),-6.86+.33*Math.sin(i*2.4),.63,.91,.52,[0x495727,0x63743b,0x7b8d4e][i%3],ball,i*.57)
  }
  obj(0,4.78,-1.52,w,.16,3.69,0x844633).rotation.x=.23;
  for(let i=0;i<145;i++)obj(-w/2+i*.21,4.83,-1.53,.21,3.68,.21,[0x754437,0x934d34,0x844433][i%3],round).rotation.x=1.34;
  faja(6.14,C,.22,.61,0,10.63,cx);
  obj(cx,6.51,0,5.91,.94,1,0xfff9ec);faja(7,C,.22,.71,0,6.17,cx);
  for(let s of [-1,1]){
   let x=cx+s*4;
   vano(x,1.05,1.52,2.27,.25,.37,C,0x183868,0);reja(x,1.06,.79,1.51,2.19,F,9);
   for(let i=0;i<12;i++)obj(x,1.13+i*.18,.77,1.59,.034,.06,F);
   for(let j of [1.89,2.43]){
    column(p,cx+j*s,.14,.67,5.54,.41);
    for(let i=0;i<43;i++){
     let a=i*.82;obj(cx+j*s+.147*Math.cos(a),.43+i*.117,.67+.147*Math.sin(a),.27,.26,.27,C,ball)
    }
   }
   for(let i of [0,.28])obj(cx+s*.89,5.81+i,.74,2.1,.19,.31,C,cube,-s*.52);
   obj(cx+s*6.32,3.51,.83,.047,3.17,.06,F,cube,-s*.39);
   bandera(cx+s*6.94,4.96,.83,2.48);
   for(let i=0;i<6;i++)flor(cx+s*(.61+.2*i),5.22+.22*Math.sin(i*.96),.64,.11,C)
  }
  medalla(cx,5.26,.75,.73,.82,D);medalla(cx,5.27,.85,.34,.45,M);break}


 case 'patio':
  pared(h,0xd1d2ce);cornisa(h);tienda(0,w,'La Empanada','#bb281c','#ffcf52',3);
  serie(2,w,x=>vano(x,4.89,1.76,3.22,.84));break;
 case 'local':pared(h,0xd3aa85);tienda(0,w,'','#9b3024','#fff',3,'',0xa42a21);break;
 default:throw Error(k)
 }
 }
 const zonas={};
 function frente(d,aux=false){
  actual=d;let {a:[x,z],b:[u,v],k,s}=d;h=d.h;w=Math.hypot(u-x,v-z);
  if(!zonas[s])zonas[s]=new T.Group();
  p=group(zonas[s],(u+x)/2,0,(z+v)/2,Math.atan2(z-v,u-x));
  if('SWAC'.includes(s)&&!aux)p.rotation.y+=PI;
  edificioPrincipal(k)
 }
 for(let d of frentes)frente(d);
 // Ochavas y caras que continúan más allá del cierre o doblan en cada esquina.
 for(let [s,a,q,al,k] of [
 ['N',[65.30,-78.48],[70.89,-84.63],26,'contCh'],['N',[70.89,-84.63],[70.21,-112.1],26,'continental'],
 ['N',[-68.11,-83.46],[-63.76,-79.25],9,'patio'],
 ['E',[85.39,-67.38],[80.21,-61.58],16,'bancoCh'],['E',[128,-68.33],[85.39,-67.38],16,'banco'],
 ['E',[80.26,58],[111,58],6.6,'comercio'],
 ['B',[84.98,80.75],[80.73,84.96],14,'oficinas'],['B',[103.6,80.69],[84.98,80.75],14,'oficinas'],
 ['B',[84.78,218.46],[89.32,223.06],27,'local'],['A',[66.39,222.19],[69.17,219.13],6,'local'],
 ['D',[89.65,237.54],[85.46,241.31],8,'local']])frente({a,b:q,h:al,k,s,id:'esquina'},true);
 // San Francisco, al otro lado de San Martín.
 p=group(zonas.W,-90.6,0,-82);w=18.2;h=22;
 pared(16,0xd7a34e,50);pared(23,0xd2a456,7,0,8.17);
 for(let i of [-1,0,1]){
  portal(i*5.73,0,3.14,7.2,1.5,.1,D);vano(i*5.73,9.68,2.7,4.66,1.3,0,C,i?0xb88342:G);
  for(let k of [-1,1])column(p,i*5.73+k*2.33,0,.6,15.8,.61)
 }
 for(let y of [8.43,16])cornisa(y,C,.39);
 vano(0,17.5,2.33,4.5,1.13);cornisa(22.73,C,.16,8.5);
 for(let s of [-1,1]){column(p,s*3.28,16.19,.51,6.1,.73);cross(p,s*3.3,24,.56)}
 obj(0,23,.1,8.4,2.93,.39,C,fronton);cross(p,0,26.66,.19);dome(p,0,17,-24,5.3,L);
 p=group(zonas.W,-81.42,0,-107,PI/2);w=49;h=15.99;pared(h,0xcb934c,5);cornisa(h);serie(7,w,x=>{pil(x-3.3,.1,h,.69);vano(x,2,4.89,11,2.45,0,C,0xc7904a,0)});
 // Las capas independientes permiten revisar cada vereda.
 const grupos={};for(let s in zonas)grupos[s]=batch(zonas[s]);
 return grupos
}

