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
  obj(x,y,z-.084,a,l,.15,bg);
  let u=Math.min(1024,Math.round(a*163)),v=Math.min(320,Math.round(u*l/a));
  return pintar(x,y,z,a,l,[txt,sub,bg,fg,tipo,u,v].join('|'),(c,u,v)=>{
   c.fillStyle=bg;c.fillRect(0,0,u,v);c.fillStyle='#0002';c.fillRect(0,v*.93,u,v*.07);
   c.fillStyle=fg;c.textAlign='center';c.textBaseline='middle';
   c.font=tipo.replace('1em',v*(sub?.59:.73)+'px');c.fillText(txt,u/2,v*(sub?.38:.53),u*.93);
   if(sub){c.font='bold '+v*.19+'px Arial';c.fillText(sub,u*.5,v*.78,u*.89)}
  },0xffffff,true,u,v)
 }
 function vidrio(x,y,z,a,l,modo=0,tono=0xffffff){
  return pintar(x,y,z,a,l,'cristal'+modo,(c,u,v)=>{
   const rect=(x,y,a,h,col)=>{c.fillStyle=col;c.fillRect(x,y,a,h)};
   let grad=c.createLinearGradient(0,0,0,v);grad.addColorStop(0,'#192126');grad.addColorStop(.4,'#475b5f');grad.addColorStop(1,'#202125');rect(0,0,u,v,grad);
   if(modo===1){
    for(let i=0;i<49;i++)rect(i*8,0,8,v,'hsl(36 16% '+(56+17*Math.cos(i*1.76))+'%)');
    rect(174,0,34,v,'#25272c')
   }else if(modo>=2){
    rect(0,12,u,343,'#231b1c');rect(0,57,u,92,'#392a25');
    for(let j=0;j<3;j++)rect(34+123*j,54,76,4,'#f7e2ad');
    if(modo===2||modo===4){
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
   for(let i of [192,242,399]){c.fillStyle='#daeaf41e';c.beginPath();c.moveTo(i,0);c.lineTo(i+30,0);c.lineTo(i-186,v);c.lineTo(i-216,v);c.fill()}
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

