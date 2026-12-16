from bs4 import BeautifulSoup as Soup
import urllib.request as u,json
L={}
for link in ['https://www.lagaceta.com.ar/nota/901381/actualidad/14-joyas-alrededor-plaza-independencia.html','https://www.lagaceta.com.ar/nota/936497/actualidad/baluartes-memoria-arquitectonica-alrededor-plaza.html']:
 s=Soup(u.urlopen(link).read(),'html.parser')
 for im in s.select('img'):
  src=im.get('data-src') or im.get('src') or ''
  if '/2021/07/' in src or '/2022/03/' in src:L['A'+str(len(L))]=src
print(len(L))
json.dump(L,open('listaA.json','w'))
