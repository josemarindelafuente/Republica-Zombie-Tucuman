from medir import *
import urllib.request as u, concurrent.futures
def get(t):
 k,x,z,w,d=t
 corners=[back(x+dx*w,z+dz*d) for dx in (-.5,.5) for dz in (-.5,.5)]
 xx,yy=zip(*corners)
 bbox=','.join(map(str,(min(xx),min(yy),max(xx),max(yy))))
 url='https://mapas.catastrotucuman.gov.ar/geoserver/dgct/wfs?service=WFS&version=1.0.0&request=GetFeature&typeName=dgct:edificios&propertyName=GEOMETRY,PLANTA&srsName=EPSG:4326&bbox='+bbox+',EPSG:4326&outputFormat=application/json'
 try:
  data=json.load(u.urlopen(url,timeout=20))
  print(k,len(data['features']))
  json.dump(data['features'],open('constr'+k+'.json','w'))
 except Exception as e:print(k,str(e)[:60])
L=[(k+str(i),*xy) for k in 'NSWEAB' for i,xy in enumerate([((j-1)*45,86*(-1 if k=='N' else 1),44,10) if k in 'NS' else ((-84 if k=='W' else 84),(j-1)*45,10,44) if k in 'WE' else ((67 if k=='A' else 87),109+j*45,10,44) for j in range(3 if k in 'NSWE' else 5)])]
with concurrent.futures.ThreadPoolExecutor(3) as ex:list(ex.map(get,L))
