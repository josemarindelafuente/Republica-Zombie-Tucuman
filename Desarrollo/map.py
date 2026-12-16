import xml.etree.ElementTree as E
root=E.parse('referencia.osm')
p={n.get('id'):(round((float(n.get('lon'))+65.203801)*99400,1),round((-float(n.get('lat'))-26.830512)*111000,1)) for n in root.findall('node')}
for n in root.findall('way'):
 d={a.get('k'):a.get('v') for a in n.findall('tag')}
 a=[p[b.get('ref')] for b in n.findall('nd')]
 if d.get('name') and any(abs(x)<145 for x,z in a):print(n.get('id'),d['name'],a[0],a[len(a)//2])
def rot(pt):
 x,z=pt;return round(.977*x+.214*z+17),round(.977*z-.214*x+3)
import json
paths=[]
for n in root.findall('way')+root.findall('node'):
 d={a.get('k'):a.get('v') for a in n.findall('tag')}
 a=[rot(p[b.get('ref')]) for b in n.findall('nd')] if n.tag=='way' else [rot(p[n.get('id')])]
 if d.get('name','').startswith(('Plaza Independencia','Casa Hist','Casa de Gob','Congreso de')):print(d['name'],a[:20])
 if abs(a[0][0])<76 and abs(a[0][1])<85:
  if d.get('highway') in ('footway','path','pedestrian'):paths.append(a)
  elif d.get('name') or 'water' in d:print(d.get('name'),a[0])
print(len(paths),paths[:5])
json.dump(paths,open('paths.json','w'))
