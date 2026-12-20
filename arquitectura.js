const temploSanFrancisco={
 k:'sanFrancisco',n:'Iglesia de San Francisco',s:'W',
 a:[-81.42,-102.5],b:[-81.42,-82],w:20.5,h:29,
 sv:'https://www.google.com/maps/@?api=1&map_action=pano&viewpoint=-26.82956,-65.20433&heading=282&pitch=14'
};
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
 // 25 de Mayo 22. El salón queda detrás de la línea municipal.
 function pizzada(x,a){
  const ambos=[-1,1], hierro=0x232123, madera=0x87472c, vino=0x921e20;
  const pieza=(t,y,z,an,al,pr,c,g)=>obj(x+t,y,z,an,al,pr,c,g);
  pared(h,0x543528,10,-3,a,x);
  pieza(0,5.05,-1.5,a,3.9,3,0x963f26);
  ladrillo(x,4.12,.012,a,2.85,0xc46c45);
  for(let y of [4.37,6.76,6.95])pieza(0,y,.055,a,.105,.27,0x643b2d);
  serie(38,a,t=>pieza(t,6.62,.076,.155,.2,.18,0x98482e));
  pieza(0,.02,-1.46,a,.1,3.28,0x88654b);
  for(let s of ambos){
   pieza(s*(a/2-.23),1.61,-1.32,.46,3.22,3.36,hierro);
   pieza(s*(a/2-.23),1.54,.39,.33,3.08,.09,madera);
  }
  // Barra, estantes y botellas en una sola textura de fondo.
  pintar(x,1.57,-2.97,a,3.12,'barraPizzada',(c,u,v)=>{
   c.fillStyle='#321e18';c.fillRect(0,0,u,v);
   for(let j=0;j<3;j++){
    const y=123+64*j;
    for(let i=0;i<55;i++){
     const t=i*19+3,alto=24+(i*17+j*5)%17;
     c.fillStyle=['#98622b','#4e512b','#8e3920','#554332','#ceb27e'][(i*i+j+i*j)%5];
     c.fillRect(t,y-alto,12,alto);c.fillRect(t+4,y-alto-10,4,11);
     c.fillStyle='#edcf98';c.fillRect(t,y-18,12,11)
    }
    c.fillStyle='#b47a4b';c.fillRect(0,y,u,6)
   }
   for(let t of [220,804]){
    c.fillStyle='#ac6941';c.fillRect(t-100,47,200,184);
    c.fillStyle='#231d19';c.fillRect(t-94,53,188,172);
    c.fillStyle='#ffe1ad';c.font='italic bold 31px Georgia';c.textAlign='center';
    c.fillText('La Pizzada',t,94);c.font='18px Georgia';
    ['Pizzas','Empanadas','Minutas','Cafetería'].forEach((l,i)=>c.fillText(l,t,125+i*25))
   }
  },0xffffff,true,1024,320);
  pieza(0,.57,-2.41,a-.95,1.1,.74,0x502a1c);
  pieza(0,1.15,-2.41,a-.9,.11,.91,madera);
  serie(48,a-1,t=>pieza(t,.57,-2,.13,1,.06,madera));
  serie(5,8.7,t=>{
   pieza(t,2.71,-1.21,.026,.86,.026,hierro);
   pieza(t,2.19,-1.21,.44,.23,.44,0xb16032,round);
   b(p,x+t,2.07,-1.21,.31,.14,.31,0xffdf91,ball,0,luzPizza);
  });
  // Paños fijos y puerta doble con tiradores de bronce.
  for(let s of ambos){
   for(let t of [.98,2.8,4.62])pieza(s*t,1.55,.02,.105,3.1,.18,hierro);
   pieza(s*.045,1.27,.02,.075,2.54,.14,hierro);
   pieza(s*.17,1.21,.18,.038,.62,.048,0xd0a052,round);
   for(let y of [.94,1.48])pieza(s*.17,y,.11,.04,.04,.17,M);
   pieza(s*2.8,.21,.04,3.6,.4,.18,hierro);
   for(let t of [1.88,3.71]){
    pieza(s*t,.75,-.95,1.23,.083,.78,madera);
    pieza(s*t,.39,-.95,.12,.72,.12,hierro);
   }
  }
  pieza(0,2.62,.05,a,.075,.18,hierro);
  pieza(0,1.55,-.085,a-.95,3,.012,0xffffff,cube).material=cristalPizza;
  // Marquesina con listones, filetes y letras sombreadas.
  pieza(0,3.76,.24,a,1.22,.56,hierro);
  pintar(x,3.77,.535,a-.09,1.15,'marcaPizzada',(c,u,v)=>{
   for(let i=0;i<u;i+=11){
    c.fillStyle=i%2?'#302829':'#382e2c';c.fillRect(i,0,11,v);
    c.fillStyle='#191616';c.fillRect(i,0,2,v)
   }
   c.textAlign='center';c.textBaseline='middle';
   c.font='italic bold 104px Georgia';c.shadowBlur=9;c.shadowOffsetY=6;c.shadowColor='#000';
   c.fillStyle='#fff1ce';c.fillText('La Pizzada',u/2,54,524);
   c.shadowBlur=c.shadowOffsetY=0;c.font='bold 19px Arial';
   for(let s of [-1,1]){
    let t=u/2+s*371;
    c.fillText(s<0?'P I Z Z E R Í A':'C A F É',t,59);
    c.fillStyle='#cc4936';for(let y of [35,81])c.fillRect(t-71,y,142,3);
    c.fillStyle='#fff1ce'
   }
  },0xffffff,true,1024,116);
  pieza(0,4.38,.32,a,.09,.77,hierro);
  pieza(0,3.14,.94,a,.092,2.04,hierro).rotation.x=.16;
  pieza(0,2.9,1.94,a,.22,.1,hierro);
  pieza(0,2.82,1.95,a,.043,.115,vino);
  for(let t of [-4.64,-1,1,4.64])pieza(t,2.66,.97,.045,.055,2,hierro).rotation.x=-.31;
  for(let t of [-3.82,-1.91,1.91,3.82]){
   pieza(t,.75,1.16,.78,.065,.78,madera,round);
   pieza(t,.39,1.16,.078,.72,.078,hierro,round);
   pieza(t,.05,1.16,.46,.066,.46,hierro,round);
   pieza(t,.86,1.16,.13,.15,.075,0xe3d8b9);
   for(let s of ambos){
    const q=t+s*.59;
    pieza(q,.46,1.16,.42,.065,.43,madera);
    for(let r of ambos){
     pieza(q-s*.16,.23,1.16+r*.17,.033,.46,.033,hierro);
     pieza(q+s*.18,.46,1.16+r*.17,.033,.92,.033,hierro);
    }
    for(let y of [.7,.84])pieza(q+s*.18,y,1.16,.05,.105,.38,madera)
   }
  }
 }
 const luzPizza=new T.MeshBasicMaterial();
 const cristalPizza=new T.MeshBasicMaterial({color:0x7296a2,transparent:true,opacity:.14,depthWrite:false});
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
   pared(h,0xcbaf8a,13,0,w-10.23,5.115);
   pizzada(-7.05,10.23);
   tienda(1.21,6.29,'GALILEO','#262427','#ffcb2c',5,'Ó P T I C A');
   tienda(8.24,7.77,'KIOSCO','#683584','#ffcf34',2);
   cartel(8.24,5.06,.36,7.72,1.61,'Energizer','#ba3029','#fff7ed','','italic bold 1em Arial');
   break;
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
 case 'caja':{
  // San Martín 469. El pórtico se retranquea respecto del plano de piedra.
  const piedra=0xe0dcd3,clara=0xf3efe6,junta=0xc9c4bb,metal=0x292c30,bronce=0xb19965;
  const dintel=9.32,corona=22.28,ancho=12.36;
  pared(corona,piedra,12,-2.46);
  obj(0,(dintel+corona)/2,-1.24,w,corona-dintel,2.48,piedra);
  for(const lado of [-1,1]){
   const x=lado*(w+ancho)/4;
   pared(dintel,piedra,2.48,0,(w-ancho)/2,x);
   obj(x,.39,.04,(w-ancho)/2,.78,.18,0x837e76);
   obj(lado*6.21,4.63,-1.21,.23,9.26,2.45,junta);
   for(let j=0;j<12;j++)obj(x,.81+j*.73,.013,(w-ancho)/2,.014,.021,junta)
  }
  // Inscripciones en relieve con trazos de ancho uniforme.
  const signos={
   A:'0,0 .5,1 1,0|.22,.41 .78,.41',E:'1,1 0,1 0,0 1,0|0,.52 .83,.52',
   H:'0,1 0,0|1,1 1,0|0,.5 1,.5',L:'0,1 0,0 1,0',J:'1,1 1,.29 .94,.13 .78,.02 .48,0 .22,.03 .05,.17 0,.29',
   U:'0,1 0,.31 .05,.17 .2,.05 .5,0 .8,.05 .95,.17 1,.31 1,1',
   P:'0,0 0,1 .68,1 .91,.94 1,.78 .96,.61 .78,.5 0,.5',
   D:'0,0 0,1 .53,1 .8,.92 .95,.75 1,.5 .95,.25 .8,.08 .53,0 0,0',
   S:'1,.86 .84,.97 .53,1 .22,.97 .04,.85 .04,.69 .18,.58 .82,.43 .97,.31 .94,.14 .75,.03 .49,0 .2,.04 0,.17'
  };
  signos.R=signos.P+'|.53,.5 1,0';
  function inscripcion(texto,y,z,l,alto,color){
   const paso=l/texto.length,an=paso*.76,trazo=alto*.112;
   for(let j=0;j<texto.length;j++){
    const letra=texto[j],x=paso*(j-(texto.length-1)/2);
    if(letra===' ')continue;
    if(letra==='O'||letra==='C'){
     const inicio=letra==='C'?.69:0;
     const g=new T.TorusGeometry(.5,trazo/(alto+an),6,32,2*PI-2*inicio);
     g.rotateZ(inicio);
     obj(x,y,z,an,alto,.96*alto,color,g);
     continue
    }
    for(const linea of signos[letra].split('|')){
     const puntos=linea.split(' ').map(q=>q.split(',').map(Number));
     for(let k=1;k<puntos.length;k++){
      const [a,b]=puntos[k-1],[c,d]=puntos[k];
      const dx=(c-a)*an,dy=(d-b)*alto;
      obj(x+(a+c-1)*an/2,y+(b+d-1)*alto/2,z,Math.hypot(dx,dy)+trazo*.47,trazo,trazo*1.52,color,cube,Math.atan2(dy,dx))
     }
    }
   }
  }
  // Tres paños de vidrio con marcos oscuros, bandas de seguridad y puertas.
  obj(0,.054,-1.04,ancho,.114,3.09,0x7f7770);
  for(const s of [-1,1]){
   obj(3.72*s,4.61,-1.35,.74,9.22,2.19,piedra);
   obj(3.72*s,2.84,-.199,.51,5.5,.12,clara);
   for(let i=0;i<6;i++)obj(3.72*s,.96+i*.914,-.133,.51,.019,.023,junta)
  }
  for(const i of [-1,0,1]){
   const a=i?2.05:6.65,x=i*5.12,n=i?1:5;
   if(i)vidrio(x,2.96,-2.23,a,5.72,0,0xd3e1ed);
   else pintar(0,2.96,-2.23,a,5.72,'reflejoCaja',(c,u,v)=>{
    const cielo=c.createLinearGradient(0,0,0,v);
    for(const [y,col] of [[0,'#29343f'],[.26,'#7394af'],[.53,'#415365'],[.58,'#283942'],[1,'#131b23']])cielo.addColorStop(y,col);
    c.fillStyle=cielo;c.fillRect(0,0,u,v);
    // Reflejo fijo del follaje, recortado al dintel de las puertas.
    c.save();c.beginPath();c.rect(0,0,u,v*.567);c.clip();
    for(const [x,y,r] of [[.16,.38,.19],[.39,.51,.14],[.83,.46,.12],[.97,.33,.09]]){
     c.fillStyle='#263c41aa';c.fillRect(x*u,y*v,11,v);
     for(let k=0;k<210;k++){
      const t=k*2.4,d=Math.sqrt(k/210)*r;
      c.fillStyle=['#243c4480','#26403f99','#1f313594','#33494c85'][k%4];
      c.beginPath();c.arc((x+d*Math.cos(t))*u,(y+d*Math.sin(t))*v,4+7*(1+Math.cos(k*3.3)),0,2*PI);c.fill()
     }
    }
    c.restore()
   },0xffffff,false,768,640);
   for(let j=0;j<=n;j++)obj(x-a/2+j*a/n,2.96,-2.155,.078,5.74,.135,metal);
   for(let j=0;j<6;j++)obj(x,2.57+j*.63,-2.14,a,.067,.134,metal);
   obj(x,7.82,-2.26,a,2.96,.17,0x1b1d21);
   reja(x,6.41,-2.13,a,2.76,0x3a3936,Math.round(a*6));
   if(!i){
    for(const y of [2.86,3.75])obj(0,y,-2.04,a,.113,.042,0xe2c651);
    for(let j=-2;j<=2;j++){
     obj(j*1.33,.24,-2.04,1.24,.19,.08,metal);
     medalla(j*1.33,1.64,-2.03,.51,.23,0xc1b06e);
     medalla(j*1.33,1.64,-1.966,.44,.177,0x817647);
     medalla(j*1.33,1.64,-1.901,.31,.119,0xd2b867);
     obj(j*1.33+.49,1.21,-1.97,.054,.66,.088,L)
    }
   }
  }
  obj(0,6.07,-1.12,ancho,.87,1.93,piedra);
  inscripcion('CAJA POPULAR DE AHORROS',6.07,-.128,9.64,.39,0x917137);
  // Casetones del cielorraso y luminarias del acceso.
  serie(6,12,x=>{
   obj(x,9.28,-1.21,1.74,.13,1.96,L);
   obj(x,9.19,-1.21,1.49,.09,1.71,0x554e48);
   obj(x,9.11,-1.21,.39,.08,.39,0xffedbc)
  });
  for(const s of [-1,1]){
   obj(s*5.11,5.59,-1.16,.41,.08,.42,F);
   obj(s*5.11,5.54,-1.16,.31,.04,.31,0xffe9bc)
  }
  // Franjas verticales de piedra con carpinterías metálicas rehundidas.
  for(let i=-1;i<=1;i++){
   const x=i*5.32,a=i?2.53:3.48;
   obj(x,14.31,.021,a+.32,9.67,.081,0xa19a8d);
   obj(x,14.34,.064,a+.16,9.51,.061,junta);
   for(const [y,l,cierre] of [[9.63,4.29,[1.13,.48,1.65][i+1]],[15.61,3.43,[1.17,1.39,1.97][i+1]]]){
    obj(x,y+l/2,.123,a,l,.087,0x202734);
    for(const s of [-1,1]){
     obj(x+s*a*.286,y+l/2,.191,.113,l,.092,0x897969);
     obj(x+s*a*.5,y+l/2,.191,.084,l,.107,0x695f55)
    }
    for(let j=1;j<=2;j++)obj(x,y+l*j/3,.19,a,.066,.077,0x61574e);
    obj(x,y+l-cierre*.5,.268,a,cierre,.134,i<0?0x998d7c:0x977a56);
    for(let j=.07;j<cierre;j+=.093)obj(x,y+l-j,.343,a,.018,.033,0x685a48);
    obj(x,y+l+.025,.23,a+.17,.067,.39,0x786b5b)
   }
   obj(x,14.775,.158,a+.09,1.61,.147,piedra);
   obj(x,9.55,.174,a+.21,.14,.32,clara);
   for(const s of [-1,1])obj(x+s*(a*.5+.21),14.28,.177,.17,9.65,.331,piedra)
  }
  // Cornisa lisa y pisos retirados en gradas.
  for(const [y,a,z] of [[22.26,w,.01],[23.07,w-1.15,-.92],[23.94,w-2.48,-1.93]]){
   obj(0,y-.424,z-3,a,.876,6,piedra);
   faja(y,clara,.088,.102,z,a)
  }
  for(let j=-3;j<=3;j++){
   for(let k=-2;k<=2;k++)obj(j*2.15+k*.164,23.58,-1.89,.079,.67,.144,junta)
  }
  for(const [nombre,y,a] of [['CAJA POPULAR',21.25,9.38],['DE AHORROS',20.19,8.06]]){
   inscripcion(nombre,y-.059,.048,a,.634,0x736b61);
   inscripcion(nombre,y,.127,a,.634,0xb3a799)
  }
  const aro=new T.TorusGeometry(.47,.036,8,44);
  for(const s of [-1,1]){
   const x=s*6.79;
   medalla(x,20.69,.087,2.04,2.04,junta);
   obj(x,20.69,.192,2.06,2.06,2.06,clara,aro);
   for(let j=0;j<16;j++){
    const t=j*PI/8;
    obj(x+.71*Math.sin(t),20.69+.71*Math.cos(t),.193,.18,.286,.133,clara,ball,.61-t)
   }
   obj(x,20.79,.21,.89,.88,.145,piedra);
   for(let j=-2;j<=2;j++)obj(x+j*.148,20.72,.296,.036,.66,.047,L);
   obj(x,20.36,.212,.89,.31,.14,piedra,fronton,PI);
   obj(x,21.23,.24,1.06,.09,.146,clara);
   obj(s*4.14,18.83,.784,.055,.057,1.51,iron);
   const soporte=p;
   p=group(soporte,s*4.14,18.85,1.479,s*.48);
   for(let j=0;j<10;j++){
    const v=.098*Math.sin(j*.86),u=.12*Math.sin(j*.61);
    for(let k=-1;k<=1;k++)obj(k*.21+u,-.184-j*.369,v,.222,.39,.051,k?0x72b5da:clara,cube,.17*Math.cos(j*.61))
   }
   p=soporte
  }
  for(let i=-2;i<=2;i++){
   obj(i*3.7,22.62,.04,.051,.773,.062,iron);
   obj(i*3.7,23,.047,.48,.219,.22,F)
  }
  obj(0,23.81,-.21,.069,3.16,.069,iron,round);
  for(let i=0;i<12;i++)for(let j=0;j<3;j++){
   obj(.103+i*.2,25.21-j*.39-.052*i,-.21+.18*Math.sin(i*.53),.225,.41,.052,j===1?clara:0x6bb1d2,cube,-.244).rotation.y=-.42*Math.cos(i*.53)
  }
  break}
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
 case 'bancoCh':{
  const esquina=k==='bancoCh',piedra=0xd7cec0,claro=0xf1e9d9,junta=0xada398;
  const granito=0x645e5a,laton=0xc6a461,vidrio=0x34424a,cortina=0xb7b3a9;
  // Las tres caras comparten niveles y remate horizontal.
  pared(h,piedra,22);
  const arcoBanco=new T.Shape();
  arcoBanco.absarc(0,0,1.09,0,PI,false);
  arcoBanco.absarc(0,0,1,PI,0,true);
  arcoBanco.closePath();
  const moldura=new T.ExtrudeGeometry(arcoBanco,{depth:1,curveSegments:24,bevelEnabled:false});
  function arcoDoble(x,y,z,r){
   obj(x,y,z,r,r,.19,claro,moldura);
   obj(x,y,z-.03,r+.17,r+.17,.12,L,moldura);
   obj(x,y+r+.15,z+.13,.29,.49,.33,claro);
   for(const s of [-1,1])obj(x+s*(r+.11),y,z,.47,.12,.49,claro)
  }
  function remate(y,z,a,x=0){
   const n=Math.ceil(a/.57);
   serie(n,a,u=>obj(u,y-.32,z+.21,.21,.28,.43,L),x);
   faja(y-.51,junta,.08,.19,z,a,x);
   faja(y-.15,claro,.16,.41,z,a,x);
   faja(y,piedra,.15,.56,z,a+.09,x);
   faja(y+.12,claro,.09,.59,z,a+.12,x)
  }
  function celosia(x,y,z,a,l,c){
   obj(x,y+l/2,z,a,l,.084,c);
   for(let u=.072;u<l;u+=.107)obj(x,y+u,z+.05,a,.016,.023,0x726e68)
  }
  function aberturaAlta(x,a,y,z,cierre){
   obj(x,y+1.17,z,a+.27,2.59,.2,junta);
   obj(x,y+1.17,z+.11,a,2.35,.12,vidrio);
   obj(x,y+1.12,z+.2,.065,2.25,.08,L);
   celosia(x,y+2.35-cierre,z+.26,a,cierre,cortina);
   for(const s of [-1,1])obj(x+s*(a/2+.09),y+1.17,z+.21,.16,2.46,.26,claro);
   obj(x,y+2.47,z+.22,a+.58,.13,.35,claro);
   obj(x,y-.08,z+.27,a+.54,.19,.64,claro);
   for(const s of [-1,1])obj(x+s*a*.41,y-.31,z+.24,.24,.36,.44,L)
  }
  remate(h,esquina?.24:0,w);
  faja(h-1.33,claro,.12,.21);
  if(!esquina){
   faja(.87,granito,1.76,.145);
   faja(1.8,L,.14,.23);
   faja(5.71,claro,.18,.21);
   faja(5.88,junta,.065,.17);
   // Vanos rectos en planta baja, arcos en el piso noble y persianas arriba.
   const n=Math.round((w-2.6)/3.67),paso=(w-2.6)/n;
   for(let y=2.16;y<10.38;y+=.4)faja(y,junta,.024,.035);
   serie(n,w-2.6,(x,i)=>{
    const a=paso*.716,r=a*.5;
    obj(x,3.42,.08,a+.14,3.17,.16,granito);
    celosia(x,1.88,.2,a,3.04,0x98928a);
    obj(x,5.04,.19,a+.29,.19,.35,L);
    hueco(x,5.98,a,3.69,vidrio,r,.15);
    hueco(x,8.14,a-.06,r-.03,0x827e77,r-.03,.22);
    for(let j=1;j<=10;j++){
     const t=j/11;
     obj(x,8.14+t*(r-.04),.31,(a-.06)*Math.sqrt(1-t*t),.027,.04,0x504f49)
    }
    arcoDoble(x,8.14,.27,r);
    for(let j=-1;j<=1;j++)obj(x+j*a*.25,7.02,.27,.051,2.09,.06,iron);
    obj(x,8.1,.28,a,.085,.12,iron);
    obj(x,5.98,.22,a+.26,.19,.45,claro);
    aberturaAlta(x,a-.22,10.84,.09,[1.76,1.44,2.03,1.64][i%4]);
    if(i<n-1){
     const u=x+paso/2;
     obj(u,6.51,.26,.17,.64,.31,iron);
     obj(u,6.81,.46,.31,.28,.28,0xd8ba82,round);
     obj(u,7.02,.46,.49,.22,.49,iron,cone)
    }
   });
   for(const s of [-1,1])for(let j=0;j<32;j++)
    obj(s*(w/2-.69),2.03+j*.397,.14,1.38,.369,.36,piedra);
   break
  }
  // Ochava sobre Laprida y San Martín. Acceso de bronce y vidrio.
  for(let y=.48;y<14.5;y+=.51)faja(y,0xbcb3a9,.018,.027);
  // Vereda de la ochava y cordón de piedra.
  obj(0,-.05,1.44,w+.06,.132,3.07,0xaa9680);
  obj(0,-.04,3.01,w,.113,.128,0xe0b05a);
  for(let i=-6;i<=6;i++)obj(i*.57,.019,1.54,.014,.006,2.84,0x776e62);
  for(let j=1;j<6;j++)obj(0,.019,j*.52,w,.006,.014,0x776e62);
  for(const s of [-1,1]){
   const x=s*3.28;
   obj(x,7.24,.12,1.12,14.48,.38,piedra);
   obj(x,.88,.28,1.25,1.76,.54,granito);
   obj(x,1.81,.3,1.27,.12,.61,L);
   for(const j of [-1,1])obj(x+j*.29,12.89,.36,.077,2.68,.12,junta);
   obj(x,14.21,.38,.7,.09,.11,L);
   obj(x,13.96,.38,.41,.35,.16,claro);
   for(let j=-1;j<=1;j++)flor(x+j*.31,15.04,.31,.121,L)
  }
  obj(0,2.43,.1,4.32,4.87,.18,0x877566);
  obj(0,2.29,.22,3.79,4.59,.14,0x14242c);
  obj(0,2.32,.315,1.98,4.24,.08,0x223044);
  for(const s of [-1,1]){
   for(let j=0;j<3;j++){
    const y=.75+1.044*j;
    obj(s*.448,y,.37,.809,.97,.042,0x162231);
    obj(s*.448,y,.402,.69,.86,.036,0x2a3a4c)
   }
   obj(s*.127,1.61,.457,.052,.64,.085,laton);
   obj(s*2.005,4.31,.66,.103,.099,.54,0x63584a);
   obj(s*2.005,4.25,.91,.28,.109,.28,F,round)
  }
  obj(0,3.9,.37,1.88,1.01,.04,0xb4835c);
  medalla(0,3.94,.433,.43,.57,0x352c24);
  medalla(0,3.94,.501,.31,.42,0x67513a);
  for(const lado of [-1,1])for(let j=0;j<6;j++){
   const a=j*.41-1.05;
   obj(lado*.255*Math.cos(a),3.93+.322*Math.sin(a),.533,.082,.153,.049,0x4a3621,ball,-lado*(a+.63))
  }
  rayos(0,4.216,.53,.137,0x51402b);
  for(const s of [-1,1]){
   const x=1.389*s;
   obj(x,2.31,.37,.911,4.57,.12,0x315665);
   for(let j=0;j<6;j++){
    const y=.45+j*.711;
    obj(x,y,.46,.71,.654,.08,laton);
    obj(x,y,.51,.62,.574,.05,0x455961);
    obj(x,y,.55,.47,.443,.045,0x80785a);
    flor(x,y,.595,.091,laton)
   }
   obj(s*.917,1.75,.43,.047,3.47,.06,laton);
   const u=s*2.36;
   obj(u,2.77,.73,.54,4.64,.54,claro,round);
   for(const [y,a,l,c] of [[.32,.93,.64,granito],[.7,.84,.148,L],[.83,.7,.122,claro],[4.79,.64,.12,L],[4.94,.77,.181,claro],[5.08,.86,.14,L]])
    obj(u,y,.73,a,l,a,c);
  }
  for(let j=0;j<3;j++)obj(0,.035+j*.07,1.13-j*.29,3.77,.08,.37,granito);
  obj(0,5.63,.62,5.59,1.07,1.14,piedra);
  pintar(0,5.64,1.206,5.36,.57,'letreroHacienda',(c,u,v)=>{
   c.fillStyle='#282829';c.fillRect(0,0,u,v);
   c.strokeStyle='#a38d65';c.lineWidth=4;c.strokeRect(5,5,u-10,v-10);
   c.fillStyle='#e1c792';c.font='bold 84px Georgia';c.textBaseline='middle';c.textAlign='center';
   c.fillText('SECRETARIA DE ESTADO DE HACIENDA',u/2,v*.53,u-57)
  },0xffffff,false,1536,160);
  remate(6.36,.72,5.83);
  // Reloj encastrado en el arco, con dos volutas simétricas.
  hueco(0,6.51,3.98,2.29,0x797570,1.99,.14);
  for(let j=0;j<18;j++)obj(0,6.81+j*.108,.208,3.95*Math.sqrt(1-(j/18)**2),.029,.05,0x54514f);
  arcoDoble(0,6.81,.28,2);
  for(const s of [-1,1]){
   obj(s*.864,7.56,.294,.136,1.51,.23,L);
   const curva=new T.Shape();
   curva.moveTo(s*.35,0);curva.lineTo(s*2.27,0);
   curva.bezierCurveTo(s*1.55,.2,s*1.09,.95,s*.35,.83);curva.closePath();
   obj(0,6.46,.49,1,1,1,claro,new T.ExtrudeGeometry(curva,{depth:.33,bevelEnabled:false}));
   const puntos=[];
   for(let i=0;i<=36;i++){
    const t=i/36*2.3*PI,r=.048+i*.0069;
    puntos.push(new V(s*(1.09+r*Math.cos(t)),6.876+r*Math.sin(t),.848))
   }
   puntos.push(new V(s*1.79,6.82,.848),new V(s*2.24,6.53,.848));
   obj(0,0,0,1,1,1,L,new T.TubeGeometry(new T.CatmullRomCurve3(puntos),42,.055,6));
   flor(s*1.53,6.671,.85,.117,L)
  }
  for(const [z,a,c] of [[.69,1.92,claro],[.812,1.68,L],[.91,1.49,claro],[1,1.27,F]])medalla(0,7.139,z,a,a,c);
  obj(0,8.09,.68,.49,.19,.34,claro);
  const esfera=texture(384,384,(c,u,v)=>{
   c.translate(u/2,v/2);c.fillStyle='#eee9db';c.fillRect(-192,-192,384,384);
   c.fillStyle='#272628';c.font='bold 29px Georgia';c.textAlign='center';c.textBaseline='middle';
   for(let i=0;i<60;i++){
    c.fillRect(-1.6,-184,3.2,i%5?7:15);
    if(i%5===0)c.fillText(['XII','I','II','III','IV','V','VI','VII','VIII','IX','X','XI'][i/5],0,-143);
    c.rotate(PI/30)
   }
  });
  b(p,0,7.139,1.078,1.143,1.143,1,0xffffff,new T.CircleGeometry(.5,48),0,new T.MeshLambertMaterial({map:esfera}));
  obj(-.087,7.277,1.104,.059,.384,.035,D,cube,.565);
  obj(.201,7.097,1.108,.456,.036,.033,D,cube,-.205);
  medalla(0,7.139,1.13,.121,.121,D);
  for(let j=-1;j<=1;j++)aberturaAlta(j*1.56,1.23,10.82,.12,1.72+j*.086);
  faja(10.67,claro,.15,.56,.29,5.06);
  for(const s of [-1,1]){
   obj(s*2.34,10.59,1.059,.075,.075,1.59,F);
   bandera(s*2.34,10.61,1.76,2.63)
  }
  break}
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
  // Frente de 25 de Mayo. Cotas locales desde el plano de las alas.
  p=group(p,.8,0,-13);
  const paris=0xc4b3a0,relieve=0xe5d6bf,sombra=0x846f60,pizarra=0x394256;
  const anillo=new T.TorusGeometry(.46,.042,5,24);
  // Paños curvos de planta rectangular con esquinas redondeadas.
  // Los nervios siguen la misma sección que la cubierta hasta la linterna.
  function cupula(x,y,z,a,d,alto,principal){
   const perfil=[[0,1],[.22,.99],[.44,.96],[.62,.91],[.78,.83],[.9,.72],[.97,.61],[1,.51]];
   const vertices=[],caras=[],n=principal?32:18;
   const borde=[];
   for(let k=0;k<4;k++)for(let j=0;j<n;j++){
    const t=2*j/n-1,r=1/Math.pow(1+t**8,1/8);
    borde.push([[t,1],[1,-t],[-t,-1],[-1,t]][k].map(v=>v*r))
   }
   const N=borde.length;
   perfil.forEach(([h,r],i)=>{
    borde.forEach(([u,v],j)=>{
     vertices.push(u*a*.5*r,h*alto,v*d*.5*r);
     if(!i)return;
     const q=(i-1)*N+j,s=(i-1)*N+(j+1)%N;
     caras.push(q,s,q+N,s,s+N,q+N);
     const [h0,r0]=perfil[i-1];
     const dx=u*a*.5*(r-r0),dy=(h-h0)*alto,dz=v*d*.5*(r-r0);
     const nervio=obj(x+u*a*.25*(r+r0),y+alto*(h+h0)*.5,z+v*d*.25*(r+r0),
      .085,Math.hypot(dx,dy,dz)+.045,.105,0x71798a);
     nervio.quaternion.setFromUnitVectors(new V(0,1,0),new V(dx,dy,dz).normalize())
    })
   });
   const techo=new T.BufferGeometry();
   techo.setAttribute('position',new T.Float32BufferAttribute(vertices,3));
   techo.setIndex(caras);techo.computeVertexNormals();
   obj(x,y,z,1,1,1,pizarra,techo);
   const cima=y+alto;
   for(const [h,l,c] of [[0,.55,F],[.24,.39,H],[.53,.42,pizarra],[.7,.36,M],[.88,.21,H]])
    obj(x,cima+h,z,a*l,.28,d*l,c);
   const escala=principal?1:.68;
   for(const [h,l,r] of [[1.22,.58,1.26],[1.61,.22,1.54],[2.45,1.62,.43],[3.22,.19,.78],[4.2,.23,.54]])
    obj(x,cima+1+(h-1)*escala,z,r*escala,l*escala,r*escala,H,round);
   for(const [h,r] of [[3.72,1.39],[4.95,.85]])obj(x,cima+1+(h-1)*escala,z,r*escala,r*.94*escala,r*escala,H,ball);
   obj(x,cima+1+6.22*escala,z,.23*escala,4.75*escala,.23*escala,H,cone)
  }
  function pilastra(x,y,z,l){
   pil(x,y,l,.61,z,relieve);
   for(let i=-1;i<=1;i++)obj(x+i*.15,y+l-1.62,z+.37,.054,1.13,.1,M);
   flor(x,y+l-.82,z+.46,.31,L);
   medalla(x,y+l-.82,z+.57,.44,.44,relieve);
   obj(x,y+l-.19,z+.31,.83,.23,.65,relieve)
  }
  function friso(x,y,z,a,n){
   faja(y,paris,1.32,.15,z,a,x);
   for(const j of [-1,1])faja(y+j*.57,relieve,.12,.32,z,a,x);
   serie(n,a,t=>{
    obj(t,y,z+.18,a/n-.39,.82,.15,sombra);
    obj(t,y,z+.28,a/n-.56,.66,.11,L);
    medalla(t,y,z+.35,.52,.52,relieve);
    obj(t-a/n*.5,y,z+.29,.24,1.05,.39,relieve)
   },x)
  }
  function emblema(x,y,z){
   for(const [j,c] of [H,C,0x85b3c7,C].entries())
    medalla(x,y,z+j*.08,1.08-j*.2,1.37-j*.24,c);
   for(const s of [-1,1]){
    obj(x+s*.91,y,z,.26,1.25,.35,relieve);
    for(let i=0;i<4;i++)medalla(x+s*(.43+.13*i),y+.65-i*.13,z+.18,.22,.28,L)
   }
   flor(x,y+.89,z+.09,.19,C)
  }
  function ventanaPalacio(x,y,z,alta){
   const l=alta?4.27:3.85;
   vano(x,y,1.51,l,.23,z,relieve,0x556170,0);
   for(let j=-2;j<=2;j++)obj(x+.22*j,y+l*.47,z+.29,.038,l*.84,.06,0x838997);
   obj(x,y+l,z+.32,.49,.65,.34,relieve);
   flor(x,y+l+.1,z+.54,.165,L);
   balcon(x,y,1.97,.57,z);
   for(let i=-1;i<=1;i++)obj(x+i*.56,y+.46,z+.63,.46,.46,.1,F,anillo)
  }
  pared(13.35,paris,37,0,66);
  cornisa(13.35,relieve,0,66);
  for(const s of [-1,1]){
   const eje=s*18.5;
   for(let y of [1.36,7.47,11.99])faja(y,L,.27,.21,0,14,eje);
   serie(4,14,t=>{
    ventanaPalacio(t,1.66,0,false);ventanaPalacio(t,7.54,0,false);
    obj(t,12.52,.19,1.81,.64,.24,M);obj(t,12.52,.34,1.55,.45,.12,L);
    reja(t,13.5,.12,3.5,1.04,F,7);
    for(let j=-1;j<=1;j++)obj(t+j*.96,14.03,.17,.68,.68,.12,M,anillo)
   },eje);
   faja(14.58,L,.18,.21,0,14,eje);
   for(let j=0;j<=4;j++){
    const t=eje+j*3.5-7;
    pilastra(t,7.4,0,5.51);pil(t,1.52,5.59,.45);
    obj(t,14.17,0,.54,1.62,.67,L);
    obj(t,15.09,0,.52,.72,.52,relieve,ball)
   }
  }
  // Pabellones de los extremos y ventanas que flanquean la logia.
  for(const x of [-29.25,-9.48,9.48,29.25]){
   const extremo=Math.abs(x)>20,a=extremo?7.5:4.1,z=extremo?2.28:2.67,y=extremo?13.6:16.05;
   pared(y,paris,12,z,a,x);
   cornisa(y,relieve,z,a,x);
   ventanaPalacio(x,1.59,z,false);
   const alto=extremo?4.56:5.17;
   vano(x,7.94,2.17,alto,.32,z,relieve,0x37404c,1);
   for(const s of [-1,1]){
    pilastra(x+s*1.55,7.64,z,alto+.64);
    pil(x+s*1.55,1.45,5.84,.54,z);
    if(extremo)pilastra(x+s*3.15,1.43,z,11.68)
   }
   faja(7.54,relieve,.37,.63,z,a,x);
   reja(x,7.86,z+.65,2.54,1,F);
   if(extremo){
    pared(15.82,L,8,2.08,6.83,x);
    friso(x,14.49,2.35,7.12,5);
    emblema(x,14.9,2.85);
    cornisa(15.95,L,2.29,7.41,x);
    cupula(x,16,-1.53,7.2,7.8,2.92,false)
   }else friso(x,14.9,z,a,2)
  }
  // Triple ingreso, con logia superior y antepecho de piedra y hierro.
  pared(16.05,paris,12,3,14.9);
  for(let y=1.6;y<14;y+=.49)faja(y,0xab957e,.022,.035,3,14.9);
  for(let x of [-4.22,0,4.22]){
   for(const superior of [false,true]){
    const y=superior?8:1.57,r=superior?1.18:1.49,arranque=superior?12.65:5.34;
    hueco(x,y,r*2,arranque-y+r,D,r,3.14);
    dovelas(x,arranque,3.34,r+.16);
    obj(x,arranque+r+.21,3.52,.4,.57,.39,C);
    for(const s of [-1,1]){
     const t=x+s*(r+.15);
     obj(t,(y+arranque)/2,3.27,.27,arranque-y,.54,relieve,superior?round:cube);
     obj(t,arranque,3.32,.47,.24,.65,L)
    }
    if(superior){
     vano(x,8.26,1.93,3.94,.33,3.17,0x463631,0x394150,1)
    }else{
     // Contramarco en sombra, dos hojas de madera detrás de la cancela.
     hueco(x,y,2.61,4.98,0x47372f,1.27,3.21);
     hueco(x,y,2.32,4.73,0x18171b,1.13,3.27);
     rayos(x,5.15,3.35,1.08,0x675044);
     for(const j of [-1,1]){
      const t=x+j*.57;
      obj(t,3.32,3.32,1.09,3.51,.055,0x52372d);
      for(const h of [2.26,3.57,4.66]){
       obj(t,h,3.36,.85,h===3.57?1.27:.65,.028,0x312728);
       obj(t,h,3.38,.69,h===3.57?1.1:.51,.02,0x42302a)
      }
      obj(x+j*1.38,5.29,3.44,.32,.16,.38,L)
     }
     reja(x,1.62,3.56,2.92,2.98,0x28252a,14);
     for(let j=-2;j<=2;j++){
      const t=x+j*.54;
      obj(t,4.68+.14*Math.cos(j),3.59,.53,.72,.1,M,anillo);
      obj(t,3.53,3.59,.47,.87,.08,H,anillo)
     }
    }
   }
   obj(x,8.12,4.63,4.2,.98,.33,L);
   obj(x,8.14,4.82,2.75,.57,.07,G);
   for(let i=-2;i<=2;i++)obj(x+i*.51,8.15,4.88,.45,.45,.09,M,anillo)
  }
  for(const x of [-7.09,-6.17,-2.11,2.11,6.17,7.09]){
   pilastra(x,8,3.17,6.38);pil(x,1.5,5.81,.54,3.1);
   obj(x,7.12,3.73,.56,.88,1.49,L,cube,.08);
   obj(x,8,4.66,.51,1.16,.55,relieve)
  }
  faja(7.56,relieve,.29,1.02,3.96,14.83);
  faja(8.69,C,.14,.31,4.65,14.84);
  friso(0,14.99,3.16,14.94,7);
  cornisa(16.05,relieve,3.24,15.34);
  obj(0,17.94,-2.17,14.61,4,10,paris);
  for(const s of [-1,1]){
   for(let j=0;j<3;j++){
    const x=s*(2.65+j*1.62);
    obj(x,17.04,2.89,1.37,.81,.14,G);
    obj(x,17.04,3.01,.67,.69,.09,M,anillo);
    pil(x+s*.8,16.23,1.94,.3,2.92)
   }
  }
  friso(0,19,2.98,14.76,15);
  cornisa(19.94,L,2.94,14.83);
  obj(0,17.64,3.3,3.38,2.91,.88,L);
  cornisa(19.05,C,3.8,3.65);
  emblema(0,17.62,3.84);
  cupula(0,20,-2.61,14.48,11.57,4.76,true);
  // Mástil adelantado respecto de la aguja central.
  obj(0,21.05,3.49,.076,4.08,.076,F);
  for(let i=0;i<3;i++)obj(1.08,22.81-i*.43,3.49,2.16,.43,.062,i===1?C:0x6eb4d8);
  function candelabro(x,y,z){
   obj(x,y+1.12,z,.12,2.24,.12,M,round);
   for(const h of [.15,.33,1.89,2.13])obj(x,y+h,z,.31,.15,.31,M,round);
   for(const j of [-1,0,1]){
    obj(x+j*.23,y+2.23,z,.068,.73,.07,M,cube,-j*.73);
    const h=y+2.93-Math.abs(j)*.34;
    obj(x+j*.47,h-.24,z,.32,.12,.32,0x6d5431,round);
    b(p,x+j*.47,h,z,.41,.43,.41,0xfff0c9,ball,0,bright)
   }
  }
  obj(0,.75,4.07,15,1.5,2.39,L);
  for(let j=0;j<10;j++)obj(0,.075*(j+1),11.48-j*.67,13.95,.15*(j+1),.69,relieve);
  for(const s of [-1,1]){
   // Tramos tangentes al arco de la rampa con balaustrada descendente.
   const punto=t=>new V(s*(7+23*t),1.5*(1-t),10.95-6.8*t*t);
   for(let j=0;j<16;j++){
    const a=punto(j/16),b=punto((j+1)/16),m=a.clone().lerp(b,.5);
    const largo=Math.hypot(b.x-a.x,b.z-a.z);
    const padre=p;
    p=group(p,m.x,m.y,m.z,Math.atan2(a.z-b.z,Math.abs(b.x-a.x))*s);
    p.rotation.z=-s*Math.atan(.09375/largo);
    obj(0,-.81,-2.36,largo+.17,1.6,4.94,stone);
    balaustres(0,.05,0,largo+.1,L);
    if(j%4===0){
     obj(-s*largo/2,.62,0,.77,1.29,.73,relieve);
     obj(-s*largo/2,1.32,0,.88,.16,.86,L)
    }
    p=padre;
    if(j===0||j===8)candelabro(a.x,a.y+1.4,a.z)
   }
   reja(33*s,0,1.22,6.35,2.9);
   // Jardines bajos entre el retiro curvo y la vereda.
   obj(21*s,.08,11.69,25,.15,2.44,0x535a32);
   for(const [x,h] of [[14.6,3.14],[25.7,5.6]]){
    const tronco=group(p,x*s,0,11.52);
    b(tronco,0,h/2,0,.41,h,.41,0x654734,round);
    for(let k=0;k<12;k++){
     const hoja=group(tronco,0,h,0,k*2.4);
     const color=[0x596630,0x36491e,0x73803a][k%3];
     const dy=.47+.24*(k%3);
     b(hoja,.59,dy/2,0,1.51,.18,.58,color,ball,Math.atan2(dy,1.18));
     b(hoja,1.69,dy-.3,0,1.42,.15,.49,color,ball,-.51);
     b(hoja,2.37,dy-1,0,1.23,.12,.28,color,ball,-1.07)
    }
   }
   for(let j=0;j<16;j++){
    const x=s*(9+j*1.53);
    obj(x,.48,11.97,2.09,1.39+.42*Math.sin(j*2.3),1.38,j%2?0x53613b:0x404f28,ball)
   }
  }
  break}
 case 'catedral':{
  p=group(p,0,0,-4.31);
  const nave=p,cal=0xfff1d6,arena=0xe6d19f,piedra=0xd3b891,bronce=0x534638;
  const aro=new T.TorusGeometry(.48,.022,6,40);
  const fuste=new T.CylinderGeometry(.435,.5,1,24);
  const tunica=new T.CylinderGeometry(.19,.39,1,12);
  function dorica(x,y,z,l,d){
   obj(x,y+l/2,z,d,l,d,cal,fuste);
   for(const [t,r,a,g] of [[.04,1.27,.08,cube],[.112,1.17,.062,round],[.16,1.09,.036,round],[.896,.96,.032,round],[.94,1.12,.055,round],[.982,1.32,.046,cube]])
    obj(x,y+l*t,z,r*d,a*l,r*d,cal,g);
   if(d>1)for(let j=-5;j<=5;j++){
    const t=j*PI/12;
    const o=obj(x+.471*d*Math.sin(t),y+l*.53,z+.471*d*Math.cos(t),.032,l*.704,.032,0xdbcdb3);
    o.rotation.z=.065*d*Math.sin(t)/l;o.rotation.x=-.065*d*Math.cos(t)/l
   }
  }
  // Tres puertas retiradas, con lunetos, faroles y vitrales circulares.
  pared(13.84,0xa38a64,40);
  // Sombra de la cubierta del atrio, visible también en el visor sin sombras.
  pintar(0,6.09,.02,22.17,11.81,'sombraCatedral',(c,u,v)=>{
   const fondo=c.createLinearGradient(0,0,0,v);
   fondo.addColorStop(0,'#65513b');fondo.addColorStop(.32,'#927851');
   fondo.addColorStop(.89,'#c4ab7b');fondo.addColorStop(1,'#8b7656');
   c.fillStyle=fondo;c.fillRect(0,0,u,v)
  });
  obj(0,.2,2.06,22.42,.42,4.21,L);
  for(let j=0;j<4;j++)obj(0,.05+j*.105,5.18-j*.34,21.93,.11,.39,L);
  function vitral(x){
   medalla(x,9.86,.14,3.26,3.26,0x967b56);
   medalla(x,9.86,.26,2.92,2.92,0x272630);
   for(let j=0;j<12;j++){
    const t=j*PI/6;
    obj(x+.9*Math.sin(t),9.86+.9*Math.cos(t),.36,.46,.89,.12,0x69533c,aro,-t)
   }
   obj(x,9.86,.36,1.16,1.16,.18,M,aro);
   flor(x,9.86,.42,.24,0xae8a50)
  }
  for(const x of [-6.35,0,6.35]){
   vitral(x);
   portal(x,.45,2.99,5.76,1.46,0,0x41271e);
   hueco(x,4.57,2.82,1.53,x?0x384349:0x99753d,1.39,.48);
   if(x)rayos(x,4.66,.59,1.34,M);
   else{
    medalla(0,5.39,.57,.52,.52,0xe4bf72);
    medalla(0,5.39,.65,.26,.33,0x785035);
    obj(0,4.98,.65,.6,.6,.14,0x4c5263,cone);
    faja(4.62,L,.08,.09,.61,2.87)
   }
   for(const lado of [-1,1]){
    reja(x+lado*1.48,.47,.74,.38,3.85,F,4);
    obj(x+lado*1.48,4.46,.74,.11,.29,.12,bronce,cone)
   }
   for(const s of [-1,1]){
    pil(x+s*1.76,.44,6.36,.4,.14,L);
    obj(x+s*.16,2.42,.48,.065,.67,.09,0xb49856);
    obj(x+s*2.15,3.21,.58,.11,.67,.16,F);
    obj(x+s*2.15,3.53,.68,.33,.48,.33,0xffcf83,round);
    obj(x+s*2.15,3.84,.68,.52,.27,.52,F,cone)
   }
   cornisa(6.93,L,.35,4.38,x)
  }
  // Cuatro pares alineados con el friso, dejando libres los tres ejes.
  for(const x of [-9.49,-3.17,3.17,9.49])
   for(const s of [-1,1])dorica(x+.85*s,.42,3.38,11.39,1.15);
  obj(0,12.95,2.08,22.48,2.34,4.31,arena);
  faja(11.87,cal,.23,2.27,2.11,22.45);
  cornisa(14.04,cal,4.18,22.45);
  serie(13,21.92,(x,i)=>{
   if(i%2)flor(x,12.83,4.34,.2,piedra);
   else for(let j=-1;j<=1;j++)obj(x+j*.17,12.82,4.3,.14,1.2,.22,cal)
  });
  // Frontis. Piezas en relieve con poses distintas sobre el fondo triangular.
  obj(0,14,.12,22.51,4.22,4.21,L,fronton);
  obj(0,14.24,4.34,20.75,3.64,.08,0xbda67f,fronton);
  for(const s of [-1,1]){
   for(const [dy,d,c] of [[0,.39,cal],[.32,.12,L],[-.29,.11,piedra]])
    obj(s*5.55,16.25+dy,4.54,12.01,d,.62,c,cube,-s*.356);
  }
  function figura(x,y,z,l,inclinacion,izq,der){
   p=group(nave,x,y,z);
   p.scale.setScalar(l);p.rotation.z=inclinacion;
   obj(0,.29,0,.61,.58,.38,C,tunica);
   obj(-.06,.53,-.01,.34,.64,.14,L,ball,.42);
   obj(.02,.88,-.028,.24,.29,.18,L,ball);
   obj(-.025,.794,.068,.129,.131,.067,cal,ball);
   obj(0,.64,0,.32,.42,.17,cal,ball);
   obj(0,.9,0,.19,.232,.183,cal,ball);
   for(const s of [-1,1]){
    const t=s<0?izq:der;
    const codo=.11+.17*Math.cos(t),altura=.73+.17*Math.sin(t);
    obj(s*(codo+.11)/2,(altura+.73)/2,.04,.119,.237,.13,cal,round,s*(t-PI/2));
    const u=t+(s<0?.54:-.44);
    obj(s*(codo+.1*Math.cos(u)),altura+.1*Math.sin(u),.071,.073,.22,.079,C,round,s*(u-PI/2));
    obj(s*(codo+.2*Math.cos(u)),altura+.2*Math.sin(u),.087,.095,.103,.096,cal,ball);
    obj(s*.081,.295,.071,.043,.49,.082,L,ball,-s*.15)
   }
   p=nave
  }
  for(const s of [-1,1]){
   for(let i=0;i<7;i++)obj(s*(5.5+i*.47),14.55+(6-i)*.058,4.56,.95,.46,.2,C,ball,i*.16*s);
   for(let i=0;i<9;i++){
    const t=(i-4)*.32;
    obj(s*5.34+Math.sin(t)*.69,14.48+Math.cos(t)*.69,4.62,.054,1.37,.09,cal,cube,-t)
   }
  }
  figura(-3.77,14.39,4.64,1.71,-.4,-.85,.28);
  figura(-2.27,14.38,4.63,2.17,.22,.96,-.59);
  figura(-.7,14.39,4.65,2.21,-.18,.55,.63);
  figura(1.39,14.41,4.65,2.86,.16,.67,-.81);
  figura(2.84,14.41,4.63,1.85,.42,.51,-.78);
  obj(1.98,15.43,4.83,.067,2.35,.07,cal,cube,.11);
  for(const [y,a] of [[18.51,1.94],[18.77,1.43],[18.98,1.02]])obj(0,y,4.09,a,.25,1.13,cal);
  figura(0,19.1,4.13,2.32,0,-1.06,-1.06);
  obj(0,21.12,4.06,.62,.87,.45,L,ball);
  // Dos torres escalonadas, con reloj en la oriental y campanas en la occidental.
  const bulbo=new T.LatheGeometry([[2.63,0],[2.84,.38],[2.93,1.03],[2.84,1.52],[2.55,2.03],[2.05,2.37],[1.28,2.74],[.71,3.21],[.41,3.84],[.34,4.31],[0,4.37]].map(v=>new T.Vector2(...v)),8,PI/8);
  const campana=new T.LatheGeometry([[.05,.68],[.33,.59],[.49,.36],[.56,-.23],[.79,-.56],[.81,-.66],[.64,-.63],[.32,.22]].map(v=>new T.Vector2(...v)),24);
  function reloj(){
   medalla(0,25.08,3.25,1.98,1.98,F);
   medalla(0,25.08,3.36,1.79,1.79,0xfff9e5);
   for(let j=0;j<12;j++){
    const t=j*PI/6;
    obj(.72*Math.sin(t),25.08+.72*Math.cos(t),3.45,.069,.22,.052,F,cube,-t)
   }
   obj(.15,25.23,3.51,.083,.56,.07,F,cube,-.79);
   obj(-.28,25.26,3.5,.059,.72,.07,F,cube,1);
   medalla(0,25.08,3.56,.14,.14,F)
  }
  function cuerpoTorre(y,z,campanas,conReloj){
   const base=p;
   p=group(base,0,y,z);
   // El nicho queda detrás de las jambas, incluso visto de costado.
   const ancho=z/2-.52;
   for(const lado of [-1,1])obj(lado*(1.04+ancho/2),2.72,-.46,ancho,5.44,.92,arena);
   obj(0,5.075,-.46,2.08,.73,.92,arena);
   for(let j=-9;j<=9;j++){
    const t=j*PI/19;
    obj(1.17*Math.sin(t),3.58+1.17*Math.cos(t),-.4,.235,.3,1.04,arena,cube,-t)
   }
   if(!campanas)hueco(0,.27,2.12,4.43,D,1.05,.09);
   if(campanas){
    hueco(0,.27,2.12,4.43,D,1.05,-.89);
    obj(0,3.28,-.37,2.1,.22,.29,W);
    obj(0,2.45,-.39,1,1,.69,bronce,campana);
    obj(0,1.81,-.39,.18,.41,.18,M,ball)
   }else{
    for(let j=0;j<16;j++)obj(0,.38+j*.198,.22,2.04,.166,.17,0x704538).rotation.x=.31;
    obj(0,1.9,.37,.09,3.21,.12,W);
    rayos(0,3.54,.3,.95,M)
   }
   obj(0,4.99,.14,.42,.49,.31,cal);
   for(const s of [-1,1])for(const x of [1.68,2.64])dorica(s*x,.11,.26,5.24,.49);
   p=base;
   if(conReloj)reloj()
  }
  for(const s of [-1,1]){
   const torre=group(nave,14.76*s,0,.15);
   p=torre;
   obj(0,6.96,0,7.13,14.04,7.3,arena);
   obj(0,14.12,0,7.6,.31,7.68,cal);
   obj(0,17.36,0,4.61,6.15,4.61,arena);
   obj(0,20.74,0,6.51,1.97,6.51,arena);
   obj(0,24.14,0,4.06,7.72,4.06,arena);
   obj(0,27.45,0,5.96,.81,5.96,arena);
   for(let k=0;k<4;k++){
    p=group(torre,0,0,0,k*PI/2);
    {
     cuerpoTorre(14.32,3.25,s>0,false);
     cuerpoTorre(21.68,2.98,s>0,s<0&&k===0);
     reja(0,14.32,3.97,7.38,.7,F,28);
     for(let j=-9;j<=9;j++){
      const x=j*.32;
      obj(x,21.3-.103*x*x,3.12,.36,.22,.61,cal,cube,Math.atan(-.206*x))
     }
    }
    for(const [y,z,a] of [[13.98,3.62,7.65],[20.35,3.23,7.42],[27.74,2.97,6.99]])cornisa(y,cal,z,a);
    if(k===0||k===1&&s>0||k===3&&s<0){
     for(const j of [-1,1]){
      for(let i=0;i<16;i++)obj(j*2.86,.47+i*.718,3.69,i%2?1.25:1.44,.687,.29,cal);
      obj(j*1.67,5.65,3.72,.18,9.15,.2,L)
     }
     faja(1.04,piedra,.42,.24,3.65,7.18);
     faja(10.26,L,.18,.23,3.65,3.52);
     faja(11.94,cal,.29,.24,3.65,7.22);
     for(const j of [-1,0,1])obj(j*2.17,12.79,3.68,.65,1.29,.21,cal)
    }
   }
   p=torre;
   const tambor=new T.CylinderGeometry(2.73,2.73,1,8,1,false,PI/8);
   obj(0,28.45,0,1,1.36,1,0x944e38,tambor);
   for(let j=0;j<8;j++){
    p=group(torre,0,0,0,j*PI/4);
    obj(0,28.54,2.54,.67,.64,.09,0x362521);
    obj(0,28.9,2.57,.81,.12,.16,0x6a3928)
   }
   p=torre;
   obj(0,29.12,0,1.06,.25,1.06,0x723e2c,tambor);
   obj(0,29.2,0,1,1,1,0xa4593a,bulbo);
   obj(0,33.65,0,.71,.72,.71,L,ball);
   cross(p,0,34.79,0)
  }
  p=nave;
  // Tambor y casquete de azulejos con rombos que convergen en la linterna.
  obj(0,17.14,-31,14,10.3,14,cal,disco);
  for(let i=0;i<10;i++){
   const t=i*PI/5;
   p=group(nave,0,0,-31,t);
   vano(0,15.13,1.69,4.86,.84,6.91,L,G,1);
   for(const j of [-1,1])pil(j*1.41,14.24,6.44,.37,6.78,cal)
  }
  p=nave;
  for(const y of [20.66,21.19,22.08])obj(0,y,-31,14.87,.35,14.87,L,disco);
  const azulejos=texture(1024,256,(c,u,v)=>{
   c.fillStyle='#465c82';c.fillRect(0,0,u,v);
   c.fillStyle='#f6f1de';
   for(let j=0;j<=10;j++)for(let i=-1;i<=24;i++){
    const x=(i+j%2*.5)*u/24,y=j*v/10;
    c.beginPath();c.moveTo(x,y-16);c.lineTo(x+13,y);c.lineTo(x,y+16);c.lineTo(x-13,y);c.fill()
   }
  });
  b(p,0,22.24,-31,7.08,7.12,7.08,0xffffff,new T.SphereGeometry(1,48,20,0,2*PI,0,PI/2),0,new T.MeshLambertMaterial({map:azulejos}));
  obj(0,30.86,-31,3.52,3.61,3.52,cal,disco);
  for(let j=0;j<8;j++){
   p=group(nave,0,0,-31,j*PI/4);
   hueco(0,29.83,.68,1.95,G,.34,1.78)
  }
  p=nave;
  for(const y of [29.42,32.43])obj(0,y,-31,4.08,.28,4.08,L,disco);
  obj(0,32.65,-31,3.7,2.77,3.7,0xc29c5d,ball);
  cross(p,0,34.95,-31);break}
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
 case 'feria':
  // Los tres lotes comparten un paseo continuo y accesos desde Congreso.
  break;
 case 'casa':{
  const cx=.76,cal=0xfffcf6,moldura=0xf6f2e9,anil=0x15408a;
  // Remates de arco rebajado. La cara inferior sigue la curva del dintel.
  function curva(x,y,z,a,flecha,alto,prof,color){
   const forma=new T.Shape();
   forma.moveTo(-a/2,0);forma.quadraticCurveTo(0,2*flecha,a/2,0);
   forma.lineTo(a/2,alto);forma.quadraticCurveTo(0,alto+2*flecha,-a/2,alto);
   forma.closePath();
   obj(x,y,z,1,1,1,color,new T.ExtrudeGeometry(forma,{depth:prof,bevelEnabled:false}))
  }
  // Fuste continuo con nueve espiras entre el basamento y el collarín.
  const salomonica=new T.CylinderGeometry(.192,.195,3.22,20,144);
  const pos=salomonica.attributes.position;
  for(let j=0;j<pos.count;j++){
   const x=pos.getX(j),z=pos.getZ(j);
   const fase=pos.getY(j)/3.22*18*PI+Math.atan2(z,x);
   const r=1+.19*Math.cos(fase)-.042*Math.cos(fase*2);
   pos.setXYZ(j,x*r,pos.getY(j),z*r)
  }
  salomonica.computeVertexNormals();
  for(const s of [-1,1]){
   const a=w/2-cx*s-1.5,x=cx+s*(1.5+a*.5);
   pared(4.87,cal,.54,0,a,x);
   faja(.49,moldura,1,.065,0,a,x);
   obj(cx+s*3.31,3.05,-.7,3.64,6.1,2,cal);
   obj(cx+s*1.47,2.04,-.69,.15,4.08,2.11,anil);
   // Hojas abiertas hacia el zaguán, dejando el eje de paso despejado.
   const padre=p;
   p=group(p,cx+1.405*s,0,.21,s*.128);
   obj(0,2.02,-.7,.13,4.02,1.43,anil);
   for(let j=0;j<5;j++){
    obj(-s*.072,.46+j*.777,-.7,.041,.61,1.19,0x10306b);
    obj(-s*.101,.46+j*.777,-.7,.023,.49,1.06,0x204d99)
   }
   p=padre;
   obj(cx+s*1.39,2,-4.77,.14,4,5.54,0xe5d9c6);
   obj(cx+s*1.33,.25,-4.79,.16,.5,5.5,0xaa9078)
  }
  obj(cx,5.18,-.72,3.02,1.84,2.08,cal);
  curva(cx,3.96,-1.74,3,.19,.36,2.12,moldura);
  curva(cx,3.87,-1.6,2.87,.19,.11,1.91,anil);
  obj(cx,4.22,-3.62,3.13,.2,7.59,0x694124);
  for(let j=0;j<9;j++)obj(cx,4.05,-j*.84,3.14,.14,.15,W);
  obj(0,5.04,-1.65,w,.14,3.45,0x844633).rotation.x=.19;
  serie(Math.round(w/.2),w,(x,i)=>obj(x,5.09,-1.65,.2,3.48,.2,[0x754437,0x934d34,0x844433][i%3],round).rotation.x=1.38);
  for(const [y,d] of [[4.56,.15],[4.69,.24],[4.85,.31]])faja(y,moldura,.1,d);
  for(const [y,d,a] of [[6.11,.46,10.46],[6.24,.53,10.54],[6.96,.63,5.53],[7.1,.72,5.71]])faja(y,moldura,.13,d,0,a,cx);
  obj(cx,6.51,0,5.24,.94,1,cal);
  for(const s of [-1,1]){
   const x=cx+s*3.64;
   vano(x,1.03,1.39,2.19,.16,.37,moldura,anil,1);
   for(let j=0;j<3;j++)for(const lado of [-1,1])
    obj(x+.307*lado,1.43+j*.62,.66,.51,.53,.05,0x102864);
   reja(x,1.04,.79,1.44,2.05,F,9);
   for(let j=0;j<5;j++)obj(x,1.21+j*.427,.8,1.48,.033,.049,F);
   curva(x,3.13,.46,1.77,.193,.104,.44,moldura);
   curva(x,3.24,.46,1.87,.193,.084,.51,cal);
   const centro=cx+s*2.065;
   obj(centro,.53,.53,1.31,1.1,.94,moldura);
   obj(centro,2.76,.67,1,3.41,.33,cal);
   obj(centro,2.72,.94,1,1,1,moldura,salomonica);
   for(const j of [1.6,2.53]){
    const u=cx+s*j;
    obj(u,3.39,.84,.236,4.52,.42,moldura);
    for(const [y,a] of [[1.09,.33],[4.6,.31],[4.75,.35],[5.29,.31],[5.65,.39],[5.82,.46]])
     obj(u,y,.87,a,.105,.54,cal)
   }
   for(const y of [1.12,4.38,4.58,5.28,5.64])obj(centro,y,.91,.44,.133,.47,cal);
   obj(centro,5.04,.86,.27,1.24,.37,moldura);
   obj(centro,5.9,.62,1.36,.17,.97,cal);
   obj(cx+s*6.12,3.66,.49,.044,2.73,.05,F,cube,-s*.34);
   bandera(cx+s*6.58,4.93,.51,2.29)
  }
  // Molduras quebradas, con arco central sobre el escudo.
  for(const [dy,d] of [[0,.11],[.17,.06],[.32,.12]]){
   for(const s of [-1,1])obj(cx+s*1.025,5.66+dy,.79,1.21,d,.39,cal,cube,-s*.41);
   curva(cx,5.89+dy,.53,.96,.29,d,.47,cal)
  }
  medalla(cx,5.08,.65,.79,.92,F);
  medalla(cx,5.08,.76,.52,.69,0x504739);
  medalla(cx,5.08,.84,.44,.61,0x262527);
  for(let j=-5;j<=5;j++){
   const t=j*.167;
   obj(cx+.51*Math.sin(t),5.08+.56*Math.cos(t),.82,.025,j%2?.145:.24,.05,F,cube,-t)
  }
  for(const s of [-1,1])for(let j=0;j<8;j++){
   const t=j*.32-1.21;
   obj(cx+s*.386*Math.cos(t),5.08+.47*Math.sin(t),.82,.12,.201,.073,F,ball,-s*(.78+t))
  }
  obj(cx,5.09,.94,.04,.36,.04,M,round);
  for(const s of [-1,1])obj(cx+s*.09,5.02,.95,.24,.056,.053,M,round,-s*1.1);
  medalla(cx,5.26,.951,.108,.118,0x996246);
  break}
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
 // El eje longitudinal va hacia el oeste. El borde izquierdo del frente
 // continúa sobre San Martín, perpendicular a la calle 25 de Mayo.
 const sf=temploSanFrancisco;
 w=sf.w;
 p=group(zonas.W,sf.a[0],0,(sf.a[1]+sf.b[1])/2,PI/2);
 obj(0,-.025,1.73,w,.14,3.67,0xb3a28c);
 obj(-w/2-1.72,-.025,-27.76,3.44,.14,62.63,0xb3a28c);
 const templo=p,celeste=0x77a7c6,marfil=0xffedce,rosa=0xd48e78,ocre=0xf4ce88;
 pared(10.2,celeste,59);
 pared(15.95,celeste,6.5);
 pared(13.37,0x89adc0,57,-1,8.25);
 const aroSF=new T.TorusGeometry(.48,.022,6,28);
 function molduraSF(y,a,z=0,x=0){
  for(const [dy,l,d,c] of [[-.51,.16,.23,rosa],[-.27,.32,.24,celeste],[-.08,.1,.31,rosa],[.07,.19,.44,rosa],[.19,.08,.51,L]])
   faja(y+dy,c,l,d,z,a,x)
 }
 function arcoSF(x,y,z,r,base,c){
  hueco(x,y,2*r,base-y+r,c,r,z+.07);
  for(const lado of [-1,1]){
   obj(x+lado*(r+.095),(y+base)/2,z+.15,.21,base-y,.32,marfil);
   obj(x+lado*(r+.095),base,z+.21,.36,.17,.42,L)
  }
  for(let j=0;j<19;j++){
   const t=(j-9)*PI/19;
   obj(x+(r+.09)*Math.sin(t),base+(r+.09)*Math.cos(t),z+.17,(r+.11)*.171,.21,.36,marfil,cube,-t)
  }
  obj(x,base+r+.13,z+.31,.29,.4,.29,ocre)
 }
 function columnaSF(x,y,z,l,r){
  obj(x,y+l/2,z,r,l,r,marfil,round);
  for(const [h,a,d] of [[.13,1.5,.26],[.34,1.18,.15],[l-.56,1.2,.14],[l-.28,1.46,.42],[l-.035,1.7,.14]])
   obj(x,y+h,z,r*a,d,r*a,marfil,h===.34||h===l-.56?round:cube);
  for(let j=-1;j<=1;j++)flor(x+j*r*.44,y+l-.28,z+r*.74,r*.16,L)
 }
 function pinaculoSF(x,y,z){
  for(const [h,a,l] of [[.16,.62,.34],[.47,.4,.36],[.72,.53,.18],[1.57,.71,.14],[1.78,.34,.33]])
   obj(x,y+h,z,a,l,a,marfil,round);
  obj(x,y+1.16,z,.63,.85,.63,marfil,ball);
  obj(x,y+2.11,z,.36,.52,.36,ocre,cone)
 }
 for(const x of [-6.48,0,6.48]){
  arcoSF(x,.22,0,1.82,4.96,D);
  rayos(x,4.95,.26,1.75,H);
  reja(x,.21,.32,3.64,4.71,0x353337,19);
  for(let i=-3;i<=3;i++)obj(x+i*.48,4.18,.38,.44,.77,.06,M,aroSF);
  arcoSF(x,8.62,0,1.92,12.39,celeste);
  if(x)balaustres(x,8.44,.58,3.75,marfil);
  else for(const lado of [-1,1])balaustres(lado*1.49,8.44,.58,1.06,marfil)
 }
 for(const y of [8.21,15.87])molduraSF(y,w+.18,.19);
 for(const lado of [-1,1]){
  for(const t of [3.31,9.48]){
   const x=t*lado;
   for(const [y,l] of [[.15,7.4],[9.24,5.97]]){
    obj(x,y-.43,.39,1.51,.95,1.14,celeste);
    for(const j of [-1,1])columnaSF(x+j*.45,y,.71,l,.51)
   }
   for(const y of [8.21,15.87])molduraSF(y,1.92,.85,x)
  }
  balaustres(lado*6.54,16.18,.08,4.86,marfil);
  pinaculoSF(lado*9.45,16.11,.17)
 }
 // Hornacina, figura de hábito y escudo en relieve.
 arcoSF(0,8.54,.16,.76,10.31,0x405467);
 obj(0,8.64,.61,1.33,.22,.96,L);
 obj(0,9.49,.6,.96,1.72,.63,marfil,new T.CylinderGeometry(.22,.5,1,12));
 obj(0,10.44,.61,.49,.59,.5,L,ball);
 obj(0,10.43,.73,.33,.42,.39,marfil,ball);
 obj(0,9.62,.62,.72,.08,.59,L,round);
 for(const j of [-1,0,1])obj(j*.17,9.18,.89,.09,.78,.13,C,cone,j*.08);
 for(const s of [-1,1])obj(s*.27,9.96,.79,.22,.73,.23,C,round,s*.49);
 medalla(0,12.47,.23,1.71,2.17,marfil);
 flor(0,12.54,.38,.37,L);
 // Campanario central. El perfil superior sigue las curvas del remate.
 obj(0,18.93,-2.79,7.74,6.08,5.56,celeste);
 arcoSF(0,16.26,0,1.37,19.35,0x23242a);
 obj(0,19.42,.28,2.8,.19,.32,0x433831);
 const campana=new T.LatheGeometry([[.02,.62],[.33,.57],[.45,.34],[.49,-.18],[.64,-.46],[.76,-.55],[.76,-.65],[.61,-.61],[.38,.07]].map(q=>new T.Vector2(...q)),24);
 obj(0,18.6,.35,1,1,1,0x64543b,campana);
 obj(0,17.98,.39,.19,.37,.19,M,ball);
 obj(0,17.01,.39,.037,1.83,.04,F);
 for(const s of [-1,1]){
  for(const x of [2.65,3.51])columnaSF(s*x,16.5,.48,4.9,.43);
  pinaculoSF(s*3.42,22.16,.17)
 }
 molduraSF(21.95,8.13,.31);
 const perfilSF=new T.Shape();
 perfilSF.moveTo(-3.53,0);
 perfilSF.bezierCurveTo(-2.63,.47,-2.86,1.88,-1.7,1.97);
 perfilSF.bezierCurveTo(-1.96,2.85,-.6,2.14,-.52,3.08);
 perfilSF.lineTo(.52,3.08);
 perfilSF.bezierCurveTo(.6,2.14,1.96,2.85,1.7,1.97);
 perfilSF.bezierCurveTo(2.86,1.88,2.63,.47,3.53,0);
 perfilSF.closePath();
 obj(0,22.03,-.55,1,1,1,celeste,new T.ExtrudeGeometry(perfilSF,{depth:.86,bevelThickness:.06,bevelSize:.07,bevelSegments:2}));
 for(let i=0;i<4;i++)obj(Math.cos(i*PI/2)*.36,23.32+Math.sin(i*PI/2)*.42,.42,.82,.91,.13,marfil,aroSF);
 pinaculoSF(0,25.05,0);cross(p,0,28,0);
 for(let i=0;i<3;i++)obj(0,.05+i*.09,1.68-i*.47,w+.28,.12,.56,L);
 // Lateral sur, nave alta, crucero y tambor de la cúpula.
 p=group(templo,-w/2,0,0,-PI/2);
 // En la esquina se ve también el arco sur del campanario.
 arcoSF(-2.82,16.29,-6.32,1.29,19.36,0x38393f);
 molduraSF(21.95,5.67,-6.23,-2.78);
 for(const x of [-.39,-5.21])pil(x,16.23,5.23,.42,-6.27,marfil);
 molduraSF(10.19,59,0,-29.5);
 molduraSF(15.87,6.5,.1,-3.25);
 arcoSF(-3.25,.2,0,1.56,4.93,D);
 reja(-3.25,.18,.34,3.09,4.83,F);
 arcoSF(-3.25,8.62,0,1.68,12.52,celeste);
 molduraSF(8.21,6.5,.12,-3.25);
 for(const x of [-.44,-6.14,-12,-18,-24,-30,-36,-46,-52,-58.56]){
  pil(x,.14,9.51,.51,0,ocre);
  if(x>=-6.14)pil(x,10.36,4.94,.46,0,marfil)
 }
 for(const x of [-9,-15,-21,-27,-33,-49,-55]){
  vano(x,6.38,1.24,2.52,.62,0,marfil,G,1);
  vano(x,10.73,1.58,2.02,.78,-w/2+4.125,marfil,G,1)
 }
 obj(-41,7.13,-4.68,10,14.26,10,celeste);
 molduraSF(14.26,10,.31,-41);
 arcoSF(-41,.1,.34,1.56,4.63,0x51382b);
 p=group(templo,0,0,-41);
 obj(0,16,0,9.62,6.1,9.62,celeste,disco);
 for(const y of [14.2,18.61,19.01])obj(0,y,0,10.12,.29,10.12,ocre,disco);
 for(let i=0;i<12;i++){
  const tambor=p;
  p=group(tambor,0,0,0,i*PI/6);
  vano(0,14.87,1.08,2.99,.52,4.8,marfil,G,1);
  pil(1.16,14.48,3.85,.32,4.57,ocre);
  p=tambor
 }
 const gajos=new T.SphereGeometry(4.9,4,18,0,PI/16,0,PI/2);
 for(let j=0;j<32;j++)obj(0,19.1,0,1,1.04,1,j%2?0x4774a2:marfil,gajos).rotation.y=j*PI/16;
 obj(0,24.8,0,1.73,2.61,1.73,L,round);
 for(const y of [24.1,26.12])obj(0,y,0,2.27,.27,2.27,marfil,round);
 obj(0,26.38,0,2,1.77,2,ocre,ball);
 cross(p,0,28.06,0);
 // Las capas independientes permiten revisar cada vereda.
 const grupos={};for(let s in zonas)grupos[s]=batch(zonas[s]);
 return grupos
}

