#!/usr/bin/env python3
# Builds quiz3d-data.js from scripts/quiz3d_items.json for every item whose image quiz3d/<id>.webp exists.
import json,os
root=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
items=json.load(open(os.path.join(root,'scripts/quiz3d_items.json')))
out=[]
for it in items:
    if not os.path.exists(os.path.join(root,'quiz3d',it['id']+'.webp')): continue
    out.append({"i":"quiz3d/%s.webp"%it['id'],
      "ar":{"q":"ده إيه؟","o":[it['ar']]+it['ar_wrong'],"a":0},
      "en":{"q":"What is this?","o":[it['en']]+it['en_wrong'],"a":0}})
open(os.path.join(root,'quiz3d-data.js'),'w').write('window.QUIZ3D='+json.dumps(out,ensure_ascii=False,separators=(',',':'))+';\n')
print(len(out),'3D questions')
