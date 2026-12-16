exec(open('map.py',encoding='utf8').read().split('for n in root.findall(\'way\')')[0])
def axis(x,z):
 return round(.977*x+.214*z+5,1),round(.977*z-.214*x+3,1)
for n in root.findall('way')+root.findall('node'):
 d={a.get('k'):a.get('v') for a in n.findall('tag')}
 a=[axis(*p[b.get('ref')]) for b in n.findall('nd')] if n.tag=='way' else [axis(*p[n.get('id')])]
 x,z=a[0]
 if not any(abs(x)<110 and abs(z)<110 or 45<x<110 and 75<z<320 for x,z in a):continue
 if n.tag=='node' and ('name' in d or 'addr:housenumber' in d):print(x,z,d.get('name',''),d.get('addr:street',''),d.get('addr:housenumber',''))
 elif 'building' in d or d.get('name','').startswith(('Congreso','Cris','Laprida','24 de S','25 de M','San Mart')): print(d.get('building',''),d.get('name',''),a[:14])

