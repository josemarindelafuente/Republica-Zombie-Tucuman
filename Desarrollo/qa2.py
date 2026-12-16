from pathlib import Path
p=Path('auditar.py')
s=p.read_text(encoding='utf-8-sig').replace(" p.evaluate(\"\"\"()=>{for(let j=0;", """ with open('Frentes.csv',encoding='utf-8-sig') as f:rows=list(csv.reader(f,delimiter=';'))[1:]
 info=p.evaluate("frentes")
 assert len(rows)==len(info)==58 and len(set(r[1] for r in rows))==57
 for row,d in zip(rows,info):
  assert row[1]==d['id'] and row[2]==d['n']
  assert [float(v.replace(',','.')) for v in row[3:9]]==[d['w'],*d['a'],*d['b'],d['h']]
 p.locator('.cota span').nth(1).click(timeout=3500)
 assert p.evaluate('fotos[actualVista].id')=='3567'
 p.click('#medir');assert p.locator('.cota').count()==0
 p.click('#medir')
 p.evaluate(\"\"\"()=>{for(let j=0;""")
p.write_text(s,encoding='utf8')
