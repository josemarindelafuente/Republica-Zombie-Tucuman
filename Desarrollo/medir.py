import math,sys,json
sys.path.insert(0,'libs')
from shapely.geometry import Polygon,box
par=json.load(open('parcelas.json'))['features']
def vec(pt):
 x,y=pt[:2];return ((x+65.203801)*99405,(-y-26.830512)*110805)
def pad(f):return f['properties']['PADRON']
def pts(f):return f['geometry']['coordinates'][0]
pl=Polygon([vec(p) for p in pts(next(f for f in par if pad(f)=='5887'))])
x0,z0=pl.centroid.coords[0]
a=math.radians(12.5)
c,s=math.cos(a),math.sin(a)
def to(p):
 x,z=vec(p);x-=x0;z-=z0;return (round(x*c+z*s,2),round(z*c-x*s,2))
def back(x,z):
 return (-65.203801+(x*c-z*s+x0)/99405,-26.830512-(z*c+x*s+z0)/110805)
if __name__=='__main__':
 print(x0,z0,back(0,0))
 for f in par:
  P=Polygon([to(p) for p in pts(f)])
  if P.intersects(box(-85,-85,85,86)) or P.intersects(box(60,79,90,312)):
   print(pad(f),*[round(a,1) for a in P.bounds], [list(p) for p in P.exterior.coords if abs(p[0])<85 and abs(p[1])<85 or 60<p[0]<88 and 80<p[1]<312][:7])
