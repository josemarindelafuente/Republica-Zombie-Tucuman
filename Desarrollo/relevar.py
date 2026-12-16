from pathlib import Path
import csv,json,re,io
from zipfile import ZipFile
src=ZipFile('Desarrollo/antes-streetview.zip')
def original(f):return src.read(f).decode('utf-8-sig').replace('\r\n','\n')
def save(f,s):Path(f).write_text(s,encoding='utf-8')
def part(f):return Path('Desarrollo/'+f).read_text(encoding='utf-8-sig')
# Puntos de observación en Google Maps. Un panorama puede abarcar varios frentes.
refs="""3665 n0LdyKI7oVqr27gGQOK-yA 12 16 8297202 2042661
3567,4467 xS-lkv76G8SDRGdMw_XK8A 12 31 8297943 2039758
3726 aJBcHkLksS6VeTu3-XERbg 16 26 8298366 2037694
3314 5BB-nY8DxXrC17fiSR2Q5w 17 28 8298798 2035657
3877 3qlxWBut6w-bajDKItY2DA 15 14 8299178 2033756
3318,3319 80vL4QfngXFC-XZkdYtg7A 12 8 8299357 2032701
PH2 l22D_EiNrGoHo9aXjVM6Tw 344 34 8299607 2030606
403363 8NneZRlbtsPQIVxnaLsQDA 136 17 8299664 2029609
3847 Pn9axzpOedSYBIT8qDlS9g 103 18 8303303 2031053
3187 d6uJyTHsK0uYfUcxNFOZaA 103 9 8305081 2031556
3901 onWj7MuUotr1hqgHWrqnTw 103 29 8305919 2031812
5293,3326 4BmeUhmYSB-41oq-JcjzKQ 103 14 8307699 2032347
4632 O-ULgQBMHEXBBonDgZ-t4Q 102 7 8309516 2032907
405956 wlFgazNN7tNt7iuC0wPSAg 107 11 8310461 203347
S11594,11192,10115 qZ-nztXnQHYGTsmXs-_2Gw 193 9 8310509 2037118
10461,10460,10716 QsD10KucEujcCXOcfF4_zw 193 9 8309951 2040098
10717,10714 QDkKJolZ-HsvS57GlYaF_w 193 16 8309395 2043056
10260 NQc4RYTcom7gqi-UFLXkGQ 192 27 8308876 2045034
105290 RfjRQzgPO97LBv51OR05zw 282 7 8307753 204571
PH313,4626 DOKlQljw1qsgkTy5IDex-Q 256 11 8304117 204498
5584 CIHM0ogKEICAgIDq84T2nwE 282 20 8301099 2044647
A11594 ohrxXYR4uQe_hAhu_5VRUw 253 12 8315582 2033413
10467 Xuy5KPNKFmi65mAQSPqg2Q 282 16 8319446 2034296
11603,PH3139 m0ClTZuqQw0Sip38KJsUlQ 280 21 8320376 2034494
9646 3DBAzpZyCBmNaF-VNBl3qQ 282 15 8323276 2035122
PH7565,PH3328 eQFl_gM4pI1PCtsWvvajTA 281 14 8324557 2035426
PH1B cWhCt8ayCCMRV7i-h7aIQw 102 15 8313734 2032947
9494 bXqLlXs7pgXHbOBAyPulOw 102 15 8314659 2033159
11705 ohrxXYR4uQe_hAhu_5VRUw 110 8 8315582 2033413
10056,PH835 B7UIy3Wnwh9QbMMhsmHzyA 100 25 8317497 2033831
9178 Xuy5KPNKFmi65mAQSPqg2Q 104 15 8319446 2034296
PH877 ym2J5AjxDgRdMoCtgZ3FWQ 97 20 8321349 2034679
PH4324 6ZQ9dQU5eMTRJY6rQdRgIg 75 18 8322315 2034915
PH477,9705 eQFl_gM4pI1PCtsWvvajTA 104 25 8324557 2035426
PH5698 pPpcxc5ZD4_TdbmkVZaaCA 55 22 8325452 2035619
10258 rlXs3UoBK7W7wxlZxsTKpg 289 6 832805 2036394
9591,9590 -n3_1AsFzYtuh9xTm1aJPQ 280 7 832993 2036794
11581 CIHM0ogKEICAgID4gKilOA 298 11 8332152 2037053
9443 3tfnrTzzxI8FtiNy0sWpww 102 10 8327096 2036185
10223,PH330 StOn8UvvQtPr1eKRR7XBgQ 105 8 8328961 2036614
10319,10852 -n3_1AsFzYtuh9xTm1aJPQ 108 4 832993 2036794
10167 CIHM0ogKEICAgID4gKilOA 102 8 8332152 2037053"""
urls={}
for line in refs.splitlines():
 keys,pano,head,pitch,lat,lon=line.split()
 for key in keys.split(','):
  # Encuadres por frente corregidos según posición de la cámara y orientación de la cuadra.
  ang={'3567':320,'4467':25,'3726':9,'3314':352,'3877':341,'3318':346,'3319':23,'403363':148,
       '3847':117,'3187':99,'3901':121,'3326':135,'4632':100,'405956':99,'S11594':141,'11192':195,
       '10115':232,'10461':186,'10460':213,'10716':233,'10717':175,'10714':218,'10260':203,'105290':297,
       'PH313':235,'4626':261,'5584':292,'11603':268,'PH3139':218,'9646':313,'PH7565':328,'PH3328':270,
       'PH1B':116,'9494':126,'11705':123,'10056':49,'PH835':146,'9178':131,'PH877':70,'PH4324':96,
       'PH477':54,'9705':98,'10258':321,'9591':344,'9590':289,'11581':312,'9443':131,'10223':78,
       'PH330':136,'10852':152}.get(key,head)
  elevation={'3567':20,'3318':15,'3319':12,'S11594':24,'PH313':28,'10260':26,'PH5698':26,'10852':6,'PH330':11}.get(key,pitch)
  urls[key]=f'https://www.google.com/maps/@?api=1&map_action=pano&pano={pano}&viewpoint=-26.{lat},-65.{lon}&heading={ang}&pitch={elevation}&fov=90'
header,records=original('frentes.js').split('frentes=')
data=json.loads(records.strip().rstrip(';'))
def key(f):return (f['s'] if f['id']=='11594' else '')+f['id']
changes="""3665 9.3 La Empanada y puestos de postres
3314 19.7 Antiguo Hotel Plaza · USPT
3318 10.5 Megakiosco · YO y Pago Fácil
3319 8.4 Alianza Hiper Regalos
PH2 26 La Continental · Casapan
403363 16 Hacienda · Ex Banco de la Provincia
3847 3.3 Predio enrejado · Bus Turístico
3187 8.5 Ministerio de Obras
3901 36 Ramada Plaza
3326 9.3 Café de Laprida
4632 6.6 Locales de Laprida · By Papas
405956 6.6 Farmacias Del Pueblo
11192 5.2 Acceso lateral y puesto de diarios
10115 9.4 Galería · Movistar y Grido
10461 8 Frente de revestimiento rosa
10460 8 Armando
10716 7.7 Leno
10717 16.5 Casa Nougués Romero
10714 16 Casa Nougués
10260 35 Ente Tucumán Turismo
105290 7 La Pizzada · Galileo y kiosco
4626 6.2 Museo Casa Padilla
A11594 11 Catedral · Lateral de Congreso
10467 7 Museo de Arte Sacro
PH3139 13 Galería y paneles históricos
9646 5.6 Paseo comercial de Congreso
PH7565 6.5 Local de toldo rojo
PH3328 13 Trattoria · Esquina de Crisóstomo Álvarez
PH1B 14 Congreso y 24 de Septiembre · Tuculandia
9494 6.6 Casa de los cuatro arcos
11705 6.2 Check Point y kiosco
10056 6.4 Naranja
PH835 15 Edificio de persianas corridas
PH877 16 Viviendas · Paseo de Compras
PH4324 14.8 Colonial Congreso
PH477 26 Edificio de balcones y bar
9705 27 Hotel de Congreso
PH5698 27 Hotel · Local de regionales
10258 4 Jardines de Congreso · Acceso
9591 4 Jardines de Congreso · Mástiles
9590 4 Jardines junto a la Casa Histórica
9443 8 Paco García · Esquina
10223 8 Paco García · Salón
PH330 7 Local con reja
10319 9.5 Edificio en obra
10852 5 Mural frente al museo
10167 5.3 Regionales Congreso"""
for line in changes.splitlines():
 k,h,n=line.split(' ',2)
 f=next(f for f in data if key(f)==k)
 f.update(h=float(h) if '.' in h else int(h),n=n)
assert set(map(key,data))==set(urls)
csvdata=list(csv.reader(io.StringIO(original('Frentes.csv')),delimiter=';'))
csvdata[0].append('Vista cercana en Google Street View')
for f,row in zip(data,csvdata[1:]):
 assert row[1]==f['id']
 row[2]=f['n'];row[8]=str(f['h']).replace('.',',')
 if f['id'] not in ['PH3139','PH330','10319','10852','10461','PH5698','PH7565','11192','PH477','9646','9494','PH313']:row[9]='Modelo de referencia'
 f['sv']=urls[key(f)]
 row.append(f['sv'])
with open('Frentes.csv','w',encoding='utf-8-sig',newline='') as file:csv.writer(file,delimiter=';').writerows(csvdata)
save('frentes.js',header+'frentes=[\n'+',\n'.join(json.dumps(f,ensure_ascii=False) for f in data)+'\n];\n')

s=original('arquitectura.js')
def cortar(i,j,t=''):
 global s
 a=s.index(i);b=s.index(j,a);s=s[:a]+t+s[b:]
def cambiar(i,j):
 global s
 assert i in s,i
 s=s.replace(i,j)
cortar(' function local(', ' function biblioteca()', ''.join(part(f+'.js') for f in ['materiales','locales','sur','detalles']))
cambiar(' switch(k){',' if(particulares(k))return true;\n switch(k){')
cortar(" case 'continental':"," case 'banco':")
cortar(" case 'sol':"," case 'rouges':")
cambiar(" case 'serafina':\n",'')
cortar(" case 'casa':"," default:throw Error(k)",part("paseo.js")+"""
 case 'patio':
  pared(h,0xd1d2ce);cornisa(h);tienda(0,w,'La Empanada','#bb281c','#ffcf52',3);
  serie(2,w,x=>vano(x,4.89,1.76,3.22,.84));break;
 case 'local':pared(h,0xd3aa85);tienda(0,w,'','#9b3024','#fff',3,'',0xa42a21);break;
""")
cambiar("[89.32,223.06],6","[89.32,223.06],27")
cambiar("[85.46,241.31],7","[85.46,241.31],8")
cambiar("[111,58],6","[111,58],6.6")
cambiar("pared(h,0xa35237);","pared(h,0xa35237);ladrillo(0,4,.024,w,h-4,0xb65739);")
cambiar("for(let y of [6.55,7.72,12.05])","""rayos(x,13.52,.39,.78,C);
   for(let y of [5.07,10.96]){
    reja(x,y,.44,1.88,.73,F,3);
    for(let s of [-1,1])for(let i of [-1,1])obj(x+i*.46,y+.36,.47,.044,1.06,.041,F,cube,s*.95)
   }
   vidrio(x,7.67,.275,1.57,4.95);
   for(let y of [6.55,7.72,12.05])""")
cambiar("letrero('TEATRO   MERCEDES   SOSA',4.37,w*.89,.94,'#ece2cf',0,1.948,'#812c22');","""cartel(0,4.54,1.972,w,.69,'TEATRO    MERCEDES    SOSA','#ede8df','#a73127');
  cartel(0,4.01,1.985,w,.38,'•    TUCUMÁN     /     TEATRO MERCEDES SOSA    •    TUCUMÁN     /     TEATRO MERCEDES SOSA    •','#16161a','#ff5633');
  for(let s of [-1,1]){
   obj(s*8.43,1.99,.47,1.61,2.49,.37,H);
   cartel(s*8.43,1.99,.69,1.39,2.23,'M S',s>0?'#9e4036':'#293943','#f2d1a7','TEATRO')
  }""")
cambiar("pared(h,0xd6c6ae)","pared(h,0xe4d9c5)")
cambiar("portal(0,.15,6.6,5.48,0,.4,D);","""vidrio(0,2.78,.54,9.79,5.32);
  reja(0,.12,.61,9.71,5.19,0xb0925e,36);balaustres(0,5.44,.67,9.71);
  serie(10,9.51,x=>{flor(x,4.78,.67,.16,0xc7a975);obj(x,2.4,.65,.081,4.53,.1,0xb49969)});
  for(let x of [-3.05,0,3.05])obj(x,2.68,.67,.16,5.33,.22,M);
  for(let j=-1;j<=1;j++)persiana(j*4.25,13.98,.42,2.3,1.41,0xb69e7d);""")
cambiar("obj(6.8*s,4.73,.55,.48,2.76,.5,F)","""bandera(s*2.17,15.64,.66,5.48);
   obj(6.8*s,4.73,.55,.48,2.76,.5,0x634928);
   obj(6.8*s,4.73,.83,.34,2.48,.11,0xe1ba7b);reja(6.8*s,3.47,.94,.41,2.49,F,2)""")
cambiar("pared(15,0xbaa68c)","pared(15,0xe3d1b7)")
cambiar("if(i==1){hueco","""vidrio(x,6.56,.277,4.05,2.79,1);
   rayos(x,8.02,.34,1.63,F);
   if(i==1){hueco""")
cambiar("obj(xx,11.33,zz+.27,.84,.076,.085,F)","obj(xx,11.33,zz+.27,.84,.16,.25,C)")
cambiar("obj(xx+r,10.87,zz+.25,.04,.94,.04,F)","{obj(xx+r,10.87,zz+.25,.104,.91,.104,C,round);obj(xx+r,10.81,zz+.25,.19,.37,.19,C,ball)}")
cambiar("letrero('JOCKEY CLUB',4.48,6.1,.75);","""balcon(0,5.01,w-.29,1.34);obj(0,4.44,.82,w,.78,1.19,0x80664e);
  serie(17,w,x=>obj(x,4.39,1.47,.05,1.03,.072,F));
  cartel(0,4.46,1.52,5.62,.8,'JOCKEY CLUB','#262524','#f3d8a3','','bold 1em Georgia');
  toldo(-5.44,3.48,5.29,D);cartel(5.49,3.55,.59,5.17,.89,'JOCKEY GYM','#201f23');
  for(let s of [-1,1]){aire(s*7.32,10.04,.95);vidrio(s*5.43,1.62,.34,4.45,2.96,3)}
  portal(0,.1,2.77,3.77,.38,.22,0x453226);""")
cambiar("pared(16,0xcab8a2)","pared(16,0xe9cbbd)")
cambiar("for(let y of [1,5.33,10.55]){vano(x*s,y,1.72,3.25,.56);if(y>1)balcon(s*x,y,2.29,.47)}","""vano(x*s,.12,1.97,3.67,.93,0,C,D,2);rayos(x*s,2.86,.35,.85,F);
   for(let y of [5.33,10.55]){vano(x*s,y,1.72,3.25,.56);if(y>10)balcon(s*x,y,2.29,.47)}""")
cambiar("obj(0,18.48,1,6.46,2.9,.31,C,fronton);obj(0,18.92,1.34,4.15,1.61,.2,M,fronton);","""cornisa(19.19,C,1.02,6.33);flor(0,19.48,1.41,.36,C);
  for(let s of [-1,1]){
   balaustres(s*5.39,5.04,.97,5.45);obj(s*5.4,4.81,.53,5.76,.32,1.16,L);
   cartel(5.13*s,4.05,.54,3.22,.56,'USPT','#27364d');pil(s*2.51,15.54,3.35,.36,1.14)
  }""")
cambiar("0xe4bf7b","0xf2d79a")
cortar('  for(let i of [-1,1]){obj(i*3.71','  cornisa(h+2.4',"""  for(let s of [-1,1]){reja(s*5,1,.48,1.43,2.17,F,9);pil(s*2.12,0,4.5,.34,.39,M)}
  serie(3,3.13,x=>{vano(x,7.12,.67,1.87,.19,.32,M,G,0);reja(x,7.19,.83,.68,1.72)},-4.95);
  serie(4,4.8,x=>obj(x,5.55,.52,.13,1.31,.13,F).rotation.x=.84);
  flor(0,4.76,.61,.27,M);
""")
cambiar('vano(s*4.9,s<0?7.12:6.48,s<0?2:1.67,s<0?1.76:3,.16,0,M,G,2)','if(s>0)vano(4.9,6.48,1.67,3,.16,0,M,G,2)')

cambiar("portal(0,0,4,6,0,0,D);vano(0,7.12,4.4,6.43,2.15);medalla(0,8,.49,1.36,1.36,L);","""obj(0,3,.21,4,6,.34,0x173948);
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
   obj(0,17.29,.82,.063,.52,.07,D);obj(.2,17.03,.82,.58,.064,.09,D,cube,-.43);""")
cambiar("let n=Math.round(w/4.85);serie(n,w,x=>{vano","faja(.38,0x736454,.72,.24);let n=Math.round(w/4.85);serie(n,w,x=>{persiana(x,10.85,.41,3.06,1.05);rayos(x,11.98,.39,1.47,F);vano")
cambiar("let n=k=='rouges'?2:3;", "let n=k=='rouges'?2:3;")
cambiar("if(i==0&&k!='serafina')portal(x,.1,2.12,5.12,1.17,0,F);","if(i===0)portal(x,.1,2.12,5.12,1.17,0,F);")
cambiar("vano(x,6.53,1.92,3.32,.21,0,C,0x514944,2);balcon(x,6.48,2.39,.62);","""vano(x,6.53,1.92,3.32,.21,0,C,0x514944,2);
   persiana(x,6.61,.39,1.85,3.04,k==='rouges'?0x58504c:0x725e4c);
   if(k==='rouges')balcon(x,6.48,i?4.11:2.39,.81);""")
cambiar("if(k=='turismo')letrero('TURISMO',1.21,5.8,.95,'#344448',cx+.75,.71);","""if(k=='turismo'){
   balcon(cx,6.5,an-.26,1.22);balaustres(cx,6.5,1.23,an-.26);
   for(let i of [-1,1])flor(cx+2*i,11.71,.21,.29,C);
   for(let y of [1.21,2.38])obj(-5.71,y,.2,w-an,.086,.12,F)
  }else{
   medalla(-3.95,3.46,.32,.88,1.39,C);medalla(-3.95,3.46,.42,.68,1.16,D);
   for(let i=0;i<3;i++)obj(-2.12,.09+i*.12,1.13-i*.31,2.29,.17,.46,L);
   for(let x of [.13,2.1,3.93]){vano(x,.33,1.11,.79,0,.21,M,D,0);reja(x,.34,.62,1.09,.72)}
  }""")
cambiar("if(j<2)reja(x,.75,.43,2.41,2.94,F,13);","""reja(x,j<2?.75:.16,.43,2.41,j<2?2.77:3.31,0x15402f,13);
   rayos(x,3.51,.45,1.09,0x346752);flor(x,5.26,.33,.22,C);
   balaustres(x,h+.16,.22,3.38);
   for(let i of [-1,1])for(let r=0;r<4;r++)flor(x+i*(.68+r*.18),4.86-.11*r,.32,.099,C);""")
cambiar("for(let j=0;j<15;j++){\n    let t=j/15,f=Math.sqrt(1-t*t);\n    obj(x,al+1+t*5,-1,a*.8*f,5/15+.01,10*f,0x393840)\n   }","""for(let j=0;j<23;j++){
    let t=j/23,f=Math.sqrt(1-t*t);
    obj(x,al+1+t*5,-1,a*.91*f,.24,10.52*f,0x393840,disco)
   }""")
cambiar("obj(x,al+6.12,-1,a*.46,.31,5,F);","""obj(x,al+6,-1,a*.29,.35,3.22,F,round);
   for(let j=-1;j<=1;j++){
    let t=x+j*a*.275;
    rayos(t,6.76-a*.09,3.68,a*.086,C);
    reja(t,1.59,3.67,a*.178,3.08,F,12);
    if(x)balaustres(t,8.53,3.79,2.1);
   }""")
cambiar("balcon(0,8.51,16.44,1.39,3.48,C);","""balcon(0,8.51,16.44,1.39,3.48,C);balaustres(0,8.51,4.92,16.42);
    for(let i=-1;i<=1;i++)flor(i*5.47,7.73,4.76,.25,C);""")
cambiar("medalla(x,al-.72,3.99,1.62,1.62,L);","""medalla(x,al-.72,3.99,1.62,1.62,L);
   if(x){medalla(x,al-.72,4.07,1.51,1.51,0x46392c);obj(x,al-.43,4.2,.068,.58,.05,C);obj(x-.19,al-.79,4.2,.48,.075,.05,C,cube,.4)}
   for(let j of [-1,1])obj(x+j*.65,al+6.3,-1,.41,.84,.41,M,cone);""")
cambiar("0xceb997","0xe2c696")
cambiar("for(let j=0;j<8;j++)obj(x,.88+j*.46,3.24,4,.038,.086,0xaa987b);","""portal(x,.57,3.28,6.29,1.62,3.35,0x543120);rayos(x,5.29,3.83,1.53,W);
   dovelas(x,5.29,3.79,1.86);
   obj(x,8.72,3.31,2.94,2.33,.24,C);obj(x,8.72,3.46,2.69,2.11,.12,0xd6be97);
   reja(x,13.26,3.84,7.2,.94,F,30);
   for(let s of [-1,1])for(let i=0;i<12;i++)obj(x+3.25*s,.56+i*.88,3.52,.79,.83,.24,C);""")
cambiar("pared(11,0xc4b28e","pared(11,0xe2cc9b")
cambiar("portal(-1,.25,3.4,5.4,1.69,-.19);","""portal(-1,.39,3.4,5.4,1.69,-.19);rayos(-1,4.09,.28,1.63,W);dovelas(-1,4.08,.27,1.97);
  for(let i=0;i<3;i++)obj(-1,.06+i*.12,1.04-.37*i,4,.14,.42,L);
  for(let s of [-1,1])for(let i=0;i<7;i++)obj(-1+s*1.97,.6+i*.5,.28,.39,.46,.32,C);
  portal(-24.55,.18,1.68,3.56,.81,-.13);medalla(-24.55,5.43,.1,1.14,1.64,C);medalla(-24.55,5.43,.21,.92,1.43,D);""")
cortar(" case 'sacro':"," case 'sarmiento':")
cambiar("portal(0,.21,w*.233,4.4,.1,0,F);","""portal(0,.21,w*.233,4.4,.1,0,F);reja(0,.25,.54,3.09,4.09,F,15);
  for(let y of [1.16,3.31])serie(5,2.83,x=>flor(x,y,.61,.14,M));
  for(let s of [-1,1]){persiana(s*w*.365,6.46,.36,w*.112,3.16,0x8b8376);flor(2.3*s,9.71,.28,.32,C)}
  persiana(0,6.45,.4,3.69,2.52,0x847e74);""")
cambiar('pared(h,0xdc8877);lineas(0,4.42);','pared(h,0xeba898);lineas(.9,4.42);faja(.43,0xb1685b,.84,.18);')
cambiar('1.89,3.43,0,0,D);else vano(x,.77,1.45,2.79);vano(x,5,1.41,2.85);','1.89,3.43,0,0,0x235346);else{vano(x,.96,1.45,2.63,0,0,C,0x214638);reja(x,.96,.39,1.44,2.57)}vano(x,5,1.41,2.85,0,0,C,0x204838);')
save('arquitectura.js',s)

s=original('index.html')
cambiar('</style>',"""#street{font:700 13px "Segoe UI",sans-serif;color:#fff6ec;text-decoration:none;padding:11px 15px;background:#162329e6;border:1px solid #c8d6dc88;white-space:nowrap}
#street:hover,#pie[aria-pressed=true]{background:#ff602c;color:#151515}
#visita #pie{font-size:12px}
@media(max-width:840px){#visita section{gap:5px;flex-wrap:wrap}#visita #pie,#visita button,#via,#street{font-size:11px;padding:9px;letter-spacing:0}}
</style>""")
cambiar('<button id="volver">','<button id="pie" aria-pressed="false">A pie</button><a id="street" target="_blank" rel="noopener noreferrer" title="Abrir panorama de referencia en Google Maps">Google Street View ↗</a><button id="volver">')
cambiar('Cartografía de Catastro de Tucumán · Alturas y detalles aproximados','Catastro de Tucumán · Alturas estimadas · Las imágenes de Street View son de distintas fechas')
save('index.html',s)
s=original('visita.js')
cambiar(' cam.position.copy(centro).addScaledVector(dir,d);cam.position.y=alto*.34+1.5;',""" $('street').href=f.sv||zona[Math.floor(zona.length/2)].sv;
 $('pie').hidden=!f.a;
 const pie=f.a&&$('pie').getAttribute('aria-pressed')==='true';
 if(pie){
  d=Math.max(7,Math.min(17,(an+2)/cam.aspect));
  centro.y=Math.min(5.7,alto*.45,d*.29);
 }
 cam.position.copy(centro).addScaledVector(dir,d);cam.position.y=pie?1.72:alto*.34+1.5;""")
cambiar("+' m   ·   Padrón '+f.id", "+' m   ·   Altura de referencia ≈ '+String(f.h).replace('.',',')+' m   ·   Padrón '+f.id")
cambiar("if($('medir').getAttribute", "if(!pie&&$('medir').getAttribute")
cambiar(" $('pie').hidden=!f.a;", " $('pie').hidden=!f.a;")
cambiar(" if(pie){", " $('medir').hidden=!!pie;\n if(pie){")
s+="\n$('pie').onclick=()=>{$('pie').setAttribute('aria-pressed',$('pie').getAttribute('aria-pressed')!=='true');vista(actualVista)};\n"
save('visita.js',s)
s=original('juego.js')
cambiar('i<55;i++)for(let s of [-1,1])b(root,76','i<34;i++)for(let s of [-1,1])b(root,76')
cambiar('block(51.7,79.15,36.8,4.9);',"""block(51.7,79.15,36.8,4.9);
// Mobiliario por delante de los frentes. Se conserva el paso central en Congreso.
for(let [x,z,w,d] of [[71.84,202,1.96,7.12],[71.96,214,1.98,7.4],[85.55,298,1.22,14.5],[77.98,26.32,1.33,1.56],[77.98,31.58,1.33,1.56],[22.89,79.69,3.7,1.35],[7.06,79.47,4.61,1.2]])block(x,z,w,d);""")
save('juego.js',s)
s=original('LEEME.txt')
cambiar('El botón Medidas muestra u oculta las cotas.', 'El botón Medidas muestra u oculta las cotas. Dentro de un frente, A pie acerca la cámara a las vidrieras y oculta las cotas. Google Street View abre el panorama cercano en otra pestaña. Solo ese enlace requiere conexión.')
cambiar('FUENTES DE REFERENCIA',"""COMPARACIÓN CON STREET VIEW
Se revisaron panoramas de Google Maps mediante sus vistas previas a lo largo de las cuatro calles y en ambas veredas de las dos cuadras de Congreso. Los enlaces por frente están en el visor y en Frentes.csv. Algunos encuadres abarcan varios padrones. La fecha varía, especialmente en las peatonales. Google puede reemplazar una vista o cambiar el encuadre.
Los colores del juego cambian con la luz del atardecer. El visor ofrece luz diurna. Los carteles, las persianas, los interiores y las partes ocultas por árboles o vehículos son reconstrucciones artísticas. No se incorporaron imágenes de Google. Se conserva el límite jugable en la vereda incluso donde hay jardines y puertas abiertas.

FUENTES DE REFERENCIA""")
save('LEEME.txt',s)

s=Path('arquitectura.js').read_text(encoding='utf8')
cambiar('obj(x,y,z-.084,a,l,.15,bg);','if(txt!=="Museo de Arte Sacro")obj(x,y,z-.084,a,l,.15,bg);')
cambiar('function vidrio(x,y,z,a,l,modo=0,tono=0xffffff){',"""function vidrio(x,y,z,a,l,modo=0,tono=0xffffff){
  // Dos variantes de reflejos por tipo de paño.
  let variante=Math.abs(Math.round(x*2+y*3))%2;""")
cambiar("'cristal'+modo","'cristal'+modo+'-'+variante")
cambiar('for(let i of [192,242,399])','for(let i of (variante?[115,167,375]:[192,242,399]))')
cambiar("c.fillStyle='#daeaf41e'","c.fillStyle='#daeaf414'")
cambiar('if(modo===2||modo===4){',"""if(modo===5||modo===6||modo===7||modo===8){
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
    }else if(modo===2||modo===4){""")
cambiar("'#ffcb2c',0,'Ó P T I C A'","'#ffcb2c',5,'Ó P T I C A'")
cambiar("'#abdc58',2,'TECNOLOGÍA'","'#abdc58',6,'TECNOLOGÍA'")
cambiar("'#fff6e8',2,'F A R M A C I A S'","'#fff6e8',8,'F A R M A C I A S'")
cambiar("1.57,.84,4)","1.57,.84,7)")
cambiar("a-.5,1.18,4)","a-.5,1.18,7)")
cambiar("'#165544',4","'#165544',7")
cambiar("tienda(-2.18,4.43", "tienda(-1.88,3.77")
cambiar("tienda(2.19,4.36","tienda(1.88,3.77")
cambiar("serie(10,w,x=>vidrio(x,2.08,-.79,w/10-.09,4));","""serie(10,w,(x,j)=>{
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
   }""")
cambiar('obj(x,3.7+Math.cos(j)*.69,z','obj(x,3.7+Math.cos(j)*.69,z') if False else None
cambiar('obj(u,3.7+Math.cos(j)*.69,z,2.31,2.63,2.67,','obj(u,3.7+Math.cos(j)*.69+.52*Math.sin(w*s),z,2.31,2.63,2.67,')
cambiar('obj(u,3.26,z+1.17,.17,.18,.15,0xe8872e,ball)','obj(u,3.27+Math.cos(j*w)*.57,z+1.19,.17,.18,.15,0xe8872e,ball)')
cambiar('obj(cx,2.41,-11,5,4.84,.43,C);','''obj(cx,2.41,-11,6,4.84,.43,C);
  for(let s of [-1,1]){
   obj(cx+s*1.39,1.25,-4.85,.14,2.5,5.3,0xbca88c);
   obj(cx+s*1.39,3.22,-4.85,.14,1.51,5.3,0xe2ceb0);
   obj(cx+s*1.33,.38,-4.85,.16,.76,5.3,0x877564)
  }
  obj(cx,3.79,-8.85,6,.22,3.68,0x904a32);
  obj(cx,1.54,-10.7,1.44,3.09,.37,0x24487a);
  for(let j=-1;j<=1;j++)obj(cx+.46*j,1.52,-10.46,.057,2.92,.06,0x152444);''')
cambiar("for(let j=-1;j<=1;j++){obj(cx+j,1.62,-8,.17,3.2,.17,C);obj(cx+j,.93,-7,1.1,1.55,1,0x48532e,ball)}","""for(let s of [-1,1]){
   obj(cx+1.08*s,1.86,-8,.18,3.72,.18,C);
   obj(cx+1.04*s,.31,-6.79,.68,.62,.68,R,round);
   for(let i=0;i<12;i++)obj(cx+1.04*s+.34*Math.cos(i*2.4),1.02+.29*Math.sin(i),-6.86+.33*Math.sin(i*2.4),.63,.91,.52,[0x495727,0x63743b,0x7b8d4e][i%3],ball,i*.57)
  }""")
cambiar('for(let i=0;i<145;i++)obj(-w/2+i*.21,4.71,-1.53,.21,3.56,.21,0x754437,round).rotation.x=1.31;',"""obj(0,4.78,-1.52,w,.16,3.69,0x844633).rotation.x=.23;
  for(let i=0;i<145;i++)obj(-w/2+i*.21,4.83,-1.53,.21,3.68,.21,[0x754437,0x934d34,0x844433][i%3],round).rotation.x=1.34;""")
cambiar('obj(cx+s*6.32,3.51,.71,.047,3.17,.06,F,cube,-s*.39);','obj(cx+s*6.32,3.51,.83,.047,3.17,.06,F,cube,-s*.39);')
cambiar('for(let j=0;j<13;j++)serie(27,w*.88,(x,i)=>obj(x,3.39-j*.19,.14,.27,.029,.038,M,cube,Math.cos(i*j)*.22));',"""pintar(0,2.21,.15,w-.63,2.63,'pergamino',(c,u,v)=>{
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
   },0xffffff,false,1024,360);""")
save('arquitectura.js',s)
s=Path('visita.js').read_text(encoding='utf8')
cambiar("d=Math.max(7,Math.min(17,(an+2)/cam.aspect));","d=Math.max(8.25,Math.min(17,(an+3)/cam.aspect));")
cambiar("centro.y=Math.min(5.7,alto*.45,d*.29);","centro.y=Math.min(5.7,alto*.5,d*.32);")
cambiar(" $('medir').hidden=!!pie;", """ $('medir').disabled=!!pie;""")
save('visita.js',s)
s=Path('index.html').read_text(encoding='utf8')
cambiar('#street:hover,#pie', '#visita #medir:disabled{background:#142025aa;color:#ddd9;cursor:default}#street:hover,#pie')
save('index.html',s)

