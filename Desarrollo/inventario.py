from medir import *
import csv
# Cada par marca los extremos del frente sin incluir la ochava. Se ajusta al vértice de la DGC.
calles={'N':'San Martín','S':'24 de Septiembre','E':'Laprida','W':'25 de Mayo','A':'Congreso 1–99','B':'Congreso 2–100','C':'Congreso 101–151','D':'Congreso 102–150'}
raw="""N
3665 -63.76 -79.25 -53.56 -79.23 9 portada Local de esquina
3567 -53.56 -78.72 -34.06 -78.68 17 teatro Teatro Mercedes Sosa
4467 -34.06 -78.68 -17.07 -78.65 24 caja Caja Popular de Ahorros
3726 -17.07 -78.65 -.05 -78.60 19 jockey Jockey Club
3314 -.05 -78.60 16.67 -78.58 18 plaza Antiguo Hotel Plaza
3877 16.67 -78.58 32.44 -78.55 12 fet Federación Económica
3318 32.44 -78.55 41.30 -78.53 7 local Local comercial
3319 41.30 -78.53 50.52 -78.51 6 helado Heladería
PH2 50.52 -78.51 65.3 -78.48 26 continental La Continental
E
403363 80.21 -61.58 79.83 -33.24 16 banco Ex Banco de la Provincia
3847 79.83 -33.24 79.25 -15.18 14 oficina Oficinas
3187 79.25 -15.18 79.44 -.97 6 local Local comercial
3901 79.44 -.97 79.69 17.23 34 sol Hotel del Sol
5293 79.69 17.23 79.83 26.82 14 rouges Centro Cultural Alberto Rougés
3326 79.83 26.82 79.95 35.53 6 cafe Café
4632 79.95 35.53 80.14 49.71 9 comercio Locales de Laprida
405956 80.14 49.71 80.26 58 6 esquina Esquina de 24 de Septiembre
S
11594 33.37 80.8 70.07 80.68 35 catedral Catedral de Nuestra Señora de la Encarnación
11192 20.33 80.84 33.37 80.8 6 jardin Atrio lateral
10115 4.17 80.9 20.33 80.84 8 patio Galería
10461 -5.45 80.93 4.17 80.9 6 local Local comercial
10460 -14.01 80.96 -5.45 80.93 8 foto Local de fotografía
10716 -21.63 80.98 -14.01 80.96 6 comercio Local comercial
10717 -32.70 81.02 -21.63 80.98 14 serafina Casa Nougués Romero
10714 -50 81.08 -32.70 81.02 16 turismo Casa Nougués · Turismo
10260 -66.33 86.11 -49.99 86.48 35 torre Torre de 9 de Julio
W
105290 -79.14 34.81 -79 59.15 6 pizza Locales de 25 de Mayo
PH313 -79.23 23.88 -79.14 34.81 37 balcon Edificio de balcones
4626 -79.34 12.17 -79.23 23.88 6 padilla Museo Casa Padilla
5584 -80.03 -62.59 -79.34 12.17 25 gobierno Casa de Gobierno
A
11594 70.07 80.68 71.60 147.71 14 lateral Catedral · Lateral de Congreso
10467 71.60 147.71 71.84 159.45 6 sacro Museo de Arte Sacro
11603 71.84 159.45 72.09 173.2 11 sarmiento Sociedad Sarmiento
PH3139 69.20 173.25 69.47 185.33 13 oficinas Galería comercial
9646 69.47 185.33 69.99 197.58 5 paseo Paseo comercial
PH7565 69.62 197.58 69.70 208.32 7 cafe Local comercial
PH3328 70.27 208.31 70.29 219.16 13 balcon Esquina de Crisóstomo Álvarez
B
PH1B 80.73 84.96 81.01 99.24 14 oficinas Esquina de la Catedral
9494 81.01 99.24 81.18 107.65 5 local Local comercial
11705 81.18 107.65 81.40 118.87 5 cafe Local comercial
10056 81.40 118.87 81.64 130.77 6 foto Local comercial
PH835 84.29 130.77 84.73 153.07 17 modernos Edificio comercial
9178 82.08 153.05 82.33 165.27 9 avellaneda Museo Histórico Provincial Nicolás Avellaneda
PH877 82.33 165.27 82.43 176.94 16 modernos Edificio de viviendas
PH4324 82.43 176.94 82.61 198.17 11 patio Galería comercial
PH477 84.65 198.15 84.77 206.95 26 balcon Edificio de balcones
9705 84.67 206.95 84.75 215.23 27 torre Torre de viviendas
PH5698 84.75 215.23 84.78 218.46 6 local Local de esquina
C
10258 71.52 236.68 71.65 253.75 4 feria Paseo de artesanías
9591 71.65 253.75 71.77 267.28 4 feria Paseo de artesanías
9590 71.77 267.28 71.85 277.29 4 feria Paseo de artesanías
11581 73.32 277.26 73.62 307.60 7 casa Casa Histórica de la Independencia
D
9443 85.46 241.31 83.36 251.78 7 comercio Esquina de Crisóstomo Álvarez
10223 83.18 251.76 83.71 263.93 5 local Local comercial
PH330 83.91 263.94 83.98 269.26 10 balcon Viviendas
10319 86.47 269.30 86.61 279.67 5 cafe Local comercial
10852 86.53 279.67 86.66 290.33 5 comercio Frente a la Casa Histórica
10167 86.11 290.34 86.22 305.12 5 patio Frente a la Casa Histórica"""
data=[]
with open('../Frentes.csv','w',encoding='utf-8-sig',newline='') as file:
 out=csv.writer(file,delimiter=';')
 out.writerow(['Calle','Padrón DGC','Referencia en el modelo','Frente proyectado (m)','X1','Z1','X2','Z2','Altura artística aprox. (m)','Referencia visual'])
 for line in raw.splitlines():
  if len(line)==1:
   street=line
   continue
  id,x,z,u,v,h,k,n=line.split(' ',7)
  poly=[to(p) for p in pts(next(f for f in par if pad(f)==id))]
  def snap(x,z):
   xy=(float(x),float(z))
   p=min(poly,key=lambda p:math.dist(xy,p))
   assert math.dist(xy,p)<.2,(id,xy,p)
   return p
  p,q=snap(x,z),snap(u,v)
  l=round(math.dist(p,q),2)
  typ='Modelo de referencia' if k in 'teatro caja jockey plaza fet continental banco sol rouges serafina turismo catedral gobierno padilla lateral sacro avellaneda sarmiento casa'.split() else 'Interpretación'
  data.append(dict(id=id,s=street,a=p,b=q,h=int(h),k=k,n=n,w=l))
  out.writerow([calles[street],id,n,*[str(t).replace('.',',') for t in (l,*p,*q)],h,typ])
open('../frentes.js','w',encoding='utf8').write('// Segmentos en metros. Ver LEEME.txt y Frentes.csv.\nconst calles='+json.dumps(calles,ensure_ascii=False)+', frentes=[\n'+',\n'.join(json.dumps(d,ensure_ascii=False) for d in data)+'\n];\n')
print(len(data),len(set(d['id'] for d in data)))
