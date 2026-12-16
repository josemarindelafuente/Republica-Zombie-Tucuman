from medir import *
import glob,collections
con={f['properties']['ENTITYID']:f for fname in glob.glob('constr*.json') for f in json.load(open(fname))}
def geom(f):return Polygon([to(p) for p in pts(f)]).buffer(0)
G=[(g,geom(g)) for g in con.values()]
for f in sorted(par,key=lambda f:geom(f).bounds[1]):
 P=geom(f)
 if P.intersects(box(-85,-85,85,88)) or P.intersects(box(60,79,90,312)):
  L=[]
  for g,pg in G:

   if pg.intersection(P).area>pg.area*.48 and pg.area>5:
    L.append((str(g['properties']['PLANTA']).strip(),','.join(str(round(i,1)) for i in pg.bounds)))
  print(pad(f), ' '.join([k+':'+v for v,k in collections.Counter(v for k,v in L).items() for k in [','.join(k for k,w in L if w==v)]])[:300])
  if pad(f) in ('PH2','10260','9443','11594','PH5698','PH4324','PH3328','11192','PH330'): print(list(P.simplify(.5).exterior.coords)[:16])


