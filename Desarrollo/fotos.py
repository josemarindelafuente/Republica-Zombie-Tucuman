import urllib.request as u, re, concurrent.futures
from PIL import Image
from io import BytesIO
op=u.build_opener();op.addheaders=[('User-Agent','AstraPlazaReference/1.0 (educational architectural study)')];u.install_opener(op)
def get(s):
 try:
  url='https://es.wikipedia.org/wiki/'+u.quote(s)
  src=u.urlopen(url,timeout=12).read().decode()
  for img in re.findall('<img[^>]*?src="([^"]+)',src):
   if re.search(r'\.jpe?g',img,re.I):
    im=Image.open(BytesIO(u.urlopen('https:'+img if img.startswith('//') else img,timeout=10).read()))
    im.thumbnail((500,400));im.save(s+'.png');break
 except Exception as e:print(e)
list(concurrent.futures.ThreadPoolExecutor().map(get,['Catedral_de_Nuestra_Señora_de_la_Encarnación_(San_Miguel_de_Tucumán)','Casa_de_Gobierno_de_Tucumán','Plaza_Independencia_(Tucumán)','Casa_de_Tucumán']))

