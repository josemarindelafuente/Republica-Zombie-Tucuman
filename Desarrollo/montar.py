from pathlib import Path
p=Path('index.html')
s=p.read_text(encoding='utf-8-sig')
s=s.replace('</style>','''#visita{position:absolute;inset:0;padding:3vh 4vw;display:flex;flex-direction:column;justify-content:space-between;background:linear-gradient(#0f192699,transparent 18% 77%,#101719c9)}
#visita section{display:flex;align-items:center;gap:12px}#visita button{padding:12px 16px}#visita select{font:600 16px "Segoe UI";border:1px solid #fff7;background:#191e20e6;color:white;padding:9px;width:min(47vw,435px)}
#via{background:#151e21e6;padding:13px 18px;border-left:4px solid #ff602c}#detalle{text-shadow:0 1px 5px #000;font-size:15px}#pos,#volver{margin-left:auto}#pos{text-align:right}#visita small{display:block;color:#eee;padding-top:5px;font-weight:400}
</style>''').replace('<button id="keys">Controles</button>','<button id="keys">Controles</button><button id="tour">Ver fachadas</button>').replace('Mapa © OpenStreetMap contributors','DGC Tucumán · © OpenStreetMap contributors')
s=s.replace('<script src="three.min.js">','''<div id="visita" hidden>
<section><b id="via" class="mono"></b><button id="volver">Volver al menú</button></section>
<div><section><button id="prev" aria-label="Anterior">←</button><select id="elegir" aria-label="Elegir fachada"></select><button id="next" aria-label="Siguiente">→</button><span class="mono" id="pos"></span></section><div id="detalle" style="margin-top:12px"></div><small>Cartografía de Catastro de Tucumán · Alturas y detalles aproximados</small></div></div>
<script src="three.min.js">''').replace('</body>','<script src="visita.js"></script></body>')
p.write_text(s,encoding='utf8')
p=Path('juego.js')
s=p.read_text(encoding='utf8').replace('scene.add(new T.HemisphereLight(0xffebda,0x907778,1.45));','const ambiente=new T.HemisphereLight(0xffebda,0x907778,1.45);scene.add(ambiente);')
s=s.replace("if(mode=='start'||mode=='run'){","if((mode=='start'||mode=='run')&&!window.enVisita){").replace('!window.enVisita','$(\'visita\').hidden')
s=s.replace('const ciudad=construirCiudad();','''const ciudad=construirCiudad();
block(51.7,79.15,36.8,4.9);
block(-77,0,.08,.08);''').replace('block(-77,0,.08,.08);','')
s=s.replace('cam.position.set(0,1.77,13);yaw=PI+.43','cam.position.set(-11,1.77,-14);yaw=.20').replace('x=7;z=28','x=-14.4;z=-30')
p.write_text(s,encoding='utf8')
p=Path('pack.py')
s=p.read_text(encoding='utf-8-sig').replace("'three.min.js','LICENSE-three.txt','LEEME.txt'","'three.min.js','frentes.js','arquitectura.js','visita.js','LICENSE-three.txt','LEEME.txt','Frentes.csv'").replace('files[1:4]','files[1:7]').replace('Path(files[4])','Path(files[7])')
p.write_text(s,encoding='utf8')

