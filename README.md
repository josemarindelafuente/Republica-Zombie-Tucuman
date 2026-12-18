# República Zombie - Con lechuga, tomate y mucho picante

**Versión 1.0 · Supervivencia en primera persona · Un jugador · PC**

Siete salidas bloqueadas, tres oleadas de infectados y una sola vía de escape. Sobreviví en la Plaza Independencia de San Miguel de Tucumán y seguí por la peatonal Congreso hasta el mástil del tercer patio de la Casa Histórica.

![Portada de República Zombie con la Catedral de Tucumán al fondo](docs/portada.jpg)

## Cómo jugar

1. Descargá el proyecto y extraelo si viene en un ZIP.
2. Abrí `index.html` en Chrome o Edge con WebGL habilitado. Mantené los archivos JavaScript en la misma carpeta.
3. Elegí **Jugar**. La flecha señala al infectado más cercano. Cuando termines la tercera oleada, te guía hacia la Casa Histórica.

Si recibiste `Republica-Zombie.html`, podés abrir ese archivo directamente. Ambas versiones funcionan sin conexión. Solo los enlaces externos necesitan Internet.

La versión actual requiere teclado y mouse. La edición móvil está prevista para más adelante.

La energía de cada zombi aparece sobre su cabeza después del primer impacto que sobrevive. Los zombis comunes se desarman al caer y dicen una frase al azar. La voz sintética en español viene incluida y funciona sin conexión.

En la primera oleada aparecen 10 zombis comunes y un payaso rojo. El payaso aparece en un punto aleatorio de la plaza principal. Lleva bonete y ropa roja, es más alto, avanza más despacio y tiene 7 puntos de energía. Al caer se desarma en silencio.

En la segunda oleada aparecen 22 zombis en la Plaza Independencia. Los dos payasos azules corren más rápido que los 20 comunes y tienen 7 puntos de energía cada uno. En la tercera oleada aparecen 30 comunes y tres payasos negros de ojos rojos, más rápidos que los azules.

Buscá los tres sánguches de milanesa que aparecen en distintos puntos de la plaza al comenzar cada partida. Pasá por encima para equipar el Rifle de campo, el Prisma de Ají o el Volcán de Picante. Cada sánguche trae una mejora distinta con carga completa. Durante la partida podés volver a las armas conseguidas con 1 (Pulso), 2 (Rifle de campo), 3 (Prisma de Ají) y 4 (Volcán de Picante). La rueda del mouse recorre solo las armas conseguidas, en el orden de sus teclas. Cada una conserva su carga.

## Controles

| Acción | Tecla o botón |
| --- | --- |
| Moverte | W, A, S, D |
| Mirar y apuntar | Mouse |
| Disparar el pulso de energía | Clic izquierdo |
| Correr | Mayús (Shift) |
| Saltar | Barra espaciadora |
| Recargar energía | R |
| Pausar y liberar el cursor | Esc |
| Silenciar o reactivar el audio | M |
| Abrir el comercio señalado en Google Maps y pausar | G |

En el menú y durante la pausa podés ajustar por separado el volumen general y el ambiente. Con auriculares vas a distinguir mejor de qué lado vienen los gruñidos y dónde están los incendios.

## Recorrer la plaza sin jugar

Elegí **Ver fachadas** en la portada. Usá las flechas o la lista para cambiar de cuadra. Hacé clic en una medida para acercarte al inmueble y activá **A pie** para ver la planta baja desde la vereda.

El botón **Google Street View** abre el panorama de referencia. Los pequeños marcadores de los comercios abren Google Maps en otra pestaña. Cuando no se pudo confirmar la sucursal, el enlace señala la ubicación aproximada del frente.

## Cómo se recreó el centro tucumano

El escenario reúne **58 frentes de 57 padrones**. Hay 30 alrededor de la plaza y 28 sobre Congreso. La Catedral ocupa un solo padrón y aparece en dos calles.

Los extremos de cada frente se proyectaron a partir de datos de [Catastro de Tucumán](https://aplicaciones.catastrotucuman.gov.ar/publicmap.html). En la escena, una unidad equivale a un metro. Se consultaron 37 panoramas de Street View para interpretar colores, aberturas, balcones y carteles. Los edificios se generan con código y las fotografías de Google quedan fuera del juego.

Los anchos parcelarios son orientativos. Las alturas son estimaciones y los locales pueden corresponder a distintas épocas. La [planilla de frentes](Frentes.csv) reúne medidas, padrones y enlaces de referencia.

## Desarrollo

El juego usa JavaScript, Three.js y WebGL para la escena 3D. La API Web Audio genera el sonido en el navegador. Las dependencias de ejecución vienen incluidas en el proyecto.

| Archivo | Qué controla |
| --- | --- |
| [index.html](index.html) | Portada, menús e indicadores de la partida |
| [juego.js](juego.js) | Movimiento, colisiones, infectados, oleadas y efectos visuales |
| [plano.js](plano.js) | Senderos de la plaza |
| [frentes.js](frentes.js) | Coordenadas, alturas y referencias de cada frente |
| [arquitectura.js](arquitectura.js) | Geometría, materiales, ventanas y cartelería |
| [visita.js](visita.js) | Visor de fachadas, cámaras y medidas |
| [mapas.js](mapas.js) | Marcadores y destinos de Google Maps |
| [equipamiento.js](equipamiento.js) | Modelos de los sánguches y las mejoras |
| [sonido.js](sonido.js) | Audio ambiental, efectos y mezcla |

Para cambiar una fachada, buscá su padrón en `frentes.js`, ajustá el modelo en `arquitectura.js` y revisá el resultado en **Ver fachadas**. Si modificás las medidas, actualizá también `Frentes.csv`. El juego lee los datos de JavaScript.

### Generar el HTML autónomo y el ZIP

Desde la raíz del proyecto, con Python 3 instalado, ejecutá lo siguiente.

```sh
python pack.py
```

El comando genera `Republica-Zombie.html` y `Republica-Zombie.zip`. Ambos están excluidos de Git. Volvé a ejecutar el comando después de editar los archivos fuente.

### Prueba automatizada

La prueba requiere Google Chrome instalado y Playwright para Python. Ejecutala después de generar los paquetes.

```sh
python -m pip install playwright
python auditar.py
```

La prueba compara el ZIP con los archivos fuente, recorre el visor, comprueba las barricadas y simula una partida completa hasta llegar a la Casa Histórica.

## Autor y atribuciones

Juego realizado por [José Marin de la Fuente](https://www.marindelafuente.com.ar/).

- Senderos adaptados de [© OpenStreetMap contributors](https://www.openstreetmap.org/copyright), bajo [ODbL 1.0](https://opendatacommons.org/licenses/odbl/1-0/).
- Three.js r160 bajo [licencia MIT](LICENSE-three.txt).
- Más detalles sobre las fuentes cartográficas y arquitectónicas en [LEEME.txt](LEEME.txt).
