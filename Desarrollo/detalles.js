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
   pared(h,0xc57452);cornisa(h);faja(4.57);tienda(-2.02,7.18,'CHECK POINT','#19251e','#abdc58',2,'TECNOLOGÍA');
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
   for(let j=0;j<13;j++)serie(27,w*.88,(x,i)=>obj(x,3.39-j*.19,.14,.27,.029,.038,M,cube,Math.cos(i*j)*.22));break;
  case '10167':
   pared(h,crema);cornisa(h);tienda(0,w,'Regionales Congreso','#704932','#ffedbd',4,'',0xe4ca98);
   serie(5,w,x=>{obj(x,1.52,.38,.17,3.03,.46,W);obj(x,.54,.63,1.64,1.09,.67,0x644436);vidrio(x,.61,.98,1.57,.84,4)});break;
  default:return false
  }
  return true
 }

