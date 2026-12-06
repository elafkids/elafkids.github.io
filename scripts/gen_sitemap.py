#!/usr/bin/env python3
# Rebuilds sitemap.xml from data.js VIDEOS + main pages. Run from repo root.
import re,sys,datetime
today=sys.argv[1] if len(sys.argv)>1 else datetime.date.today().isoformat()
d=open('data.js',encoding='utf8').read()
d=d[:d.index('const SERIES')] if 'const SERIES' in d else d
ids=[]
for m in re.finditer(r'\n    id: "([^"]+)"',d):
    if m.group(1) not in ids: ids.append(m.group(1))
pages=[('',1.0,'daily'),('shorts.html',0.8,'daily'),('ytshorts.html',0.7,'daily'),('ytseries.html',0.7,'weekly'),('quran.html',0.7,'weekly'),('tour.html',0.7,'weekly'),('quiz.html',0.6,'monthly'),('learn.html',0.6,'monthly'),('memory.html',0.5,'monthly'),('bedtime.html',0.6,'weekly'),('games.html',0.6,'weekly'),('puzzle.html',0.5,'monthly'),('colors.html',0.5,'monthly'),('coloring.html',0.5,'monthly'),('drawing.html',0.5,'monthly'),('run.html',0.5,'monthly'),('live.html',0.5,'weekly'),('android.html',0.4,'monthly'),('privacy.html',0.2,'yearly')]
o=['<?xml version="1.0" encoding="UTF-8"?>','<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">']
for p,pr,cf in pages:
    o.append(f'  <url><loc>https://elafkids.com/{p}</loc><lastmod>{today}</lastmod><changefreq>{cf}</changefreq><priority>{pr}</priority></url>')
for i in ids:
    o.append(f'  <url><loc>https://elafkids.com/watch.html?v={i}</loc><lastmod>{today}</lastmod><changefreq>weekly</changefreq><priority>0.7</priority></url>')
o.append('</urlset>')
open('sitemap.xml','w',encoding='utf8').write('\n'.join(o)+'\n')
print(len(pages),'pages',len(ids),'videos')
