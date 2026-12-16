from pathlib import Path
def edit(file,changes):
 p=Path(file);s=p.read_text(encoding='utf-8-sig')
 for a,b in changes:
  assert a in s,a
  s=s.replace(a,b)
 p.write_text(s,encoding='utf8')
edit('index.html',[('</style>','''#visita #pines{position:absolute;inset:0;pointer-events:none}
#pines a,#mapaCerca a{display:flex;align-items:center;justify-content:center;color:#fff3de;background:#11191cba;border:1px solid #ffebd366;text-decoration:none;pointer-events:auto}
#pines a{position:absolute;transform:translate(-50%,-50%);width:24px;height:24px;border-radius:50%;opacity:.76}
#pines a:is(:hover,:focus-visible){opacity:1;background:#9d3514;z-index:2}
#pines a:is(:hover,:focus-visible)::after{content:attr(data-nombre);position:absolute;bottom:28px;white-space:nowrap;background:#141a1ef5;color:white;font-size:12px;padding:5px 9px;border-radius:3px}
#mapaCerca{position:absolute;top:60%;left:50%;transform:translateX(-50%)}
#mapaCerca a{gap:5px;border-radius:12px;padding:3px 9px;font:12px "Segoe UI",sans-serif}
#mapaCerca svg{width:11px;height:13px}
</style>'''),('<div id="blood">','<div id="mapaCerca" hidden></div><div id="blood">'),('<div id="cotas">','<div id="pines"></div><div id="cotas">'),('<br>Esc &nbsp;', '<br>G &nbsp; · &nbsp; Abrir local en Google Maps<br>Esc &nbsp;'),('<script src="visita.js">','<script src="mapas.js"></script><script src="visita.js">')])
edit('pack.py',[("'sonido.js','LICENSE","'sonido.js','mapas.js','LICENSE"),('files[1:8]','files[1:9]'),('files[8]','files[9]')])
edit('visita.js',[(" renderer.render(scene,cam);\n $('cotas')"," renderer.render(scene,cam);mapas.visor(f);\n $('cotas')")])
edit('juego.js',[('audioJuego.pausa();','mapas.cerrar();audioJuego.pausa();'),("cam.rotation.set(pitch,yaw,0,'YXZ');cd","cam.rotation.set(pitch,yaw,0,'YXZ');mapas.mirar();cd")])
edit('LEEME.txt',[('ALCANCE Y MEDIDAS','''LOCALES EN GOOGLE MAPS
En Ver fachadas, elegí un inmueble y pulsá el pequeño marcador del local. En la partida mirá el frente de cerca y presioná G cuando aparezca su nombre. Se pausa la partida y se abre Google Maps en otra pestaña o ventana. Solo se necesita Internet para abrir el destino.
Los enlaces buscan el comercio por nombre y dirección cuando hay referencias suficientes. En los otros casos indican la ubicación aproximada del frente según el parcelario. Los carteles pueden ser históricos y la ficha actual puede diferir. Las referencias se editan en mapas.js.

ALCANCE Y MEDIDAS''')])
