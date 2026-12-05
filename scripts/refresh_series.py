#!/usr/bin/env python3
# Rebuilds ytseries-data.js from fixed official kids playlists. Only IDs/titles stored; playback = official YouTube embed.
import re,json,sys,urllib.request,urllib.parse,os
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from ytpl import playlist
S=[
('PLc4t1-K0nthvSwGl8aWHcXHbbRqgapkOF','أهلاً سمسم: الموسم 13','أهلاً سمسم','ar'),
('PLX3FZR-QCdSo','شارع سمسم','أهلاً سمسم','ar'),
('PLc4t1-K0nthspx1EKoaXGejzjIlMoyJJq','جوجو ومعزوزة','أهلاً سمسم','ar'),
('PLc4t1-K0nthsEayxCa6x5JNg0aWJWZpZ4','يوميات العائلة','أهلاً سمسم','ar'),
('PLOCQb94gSAkg','جحا','أهلاً سمسم','ar'),
('PLEaGEZnOHpUOmSLZhD_aWPoZdSEENRwet','مغامرات سوبر زكريا','تعلم مع زكريا','ar'),
('PLEaGEZnOHpUP1WlSrZq3ED71cfi9HFTRL','عالم ليلى','تعلم مع زكريا','ar'),
('PLcKahvoRGlQZv5MvoPDyVeAZT_YImnYgc','كيكي وميوميو','بيبي باص بالعربي','ar'),
('PLcKahvoRGlQaR2MbGec3CKD0tnhCam7xx','نقيب لابرادور','بيبي باص بالعربي','ar'),
('PLD_4-57QluMc','Bluey: Full Episodes','Bluey','en'),
('PLbtUQWldWkKjEgTR4tBkKKx9Es_4FSniC','Bluey Minisodes','Bluey','en'),
('PLALLuuu2EXMU','Peppa Pig Tales','Peppa Pig','en'),
('PL8TioFHubWFuoF9tJblGS5qPoesBhEhCP','Sesame Street: Favorite Episodes','Sesame Street','en'),
('PL8TioFHubWFtKx5jBjPqqCF2LYqparrVG',"Elmo's Playdate",'Sesame Street','en'),
]
BAD=re.compile(r'http|Halloween|هالوين|scary|spooky|horror|ticket|pregnan|movie|trailer|collaps',re.I)
def ok(i):
    try: urllib.request.urlopen(urllib.request.Request('https://www.youtube.com/oembed?format=json&url='+urllib.parse.quote('https://www.youtube.com/watch?v='+i),headers={'User-Agent':'Mozilla/5.0'}),timeout=20).read();return True
    except Exception: return False
old={}
try:
    for o in json.loads(open('ytseries-data.js',encoding='utf8').read()[len('window.YTSER='):].rstrip(';')): old[o['p']]=o
except Exception: pass
out=[]
for pid,title,ch,l in S:
    eps=[]
    try:
        for i,t in playlist(pid,30):
            if BAD.search(t) or not ok(i): continue
            eps.append({'id':i,'t':re.sub(r'\s+',' ',t)[:90]})
            if len(eps)>=12: break
    except Exception as e: print('fail',pid,e,file=sys.stderr)
    if len(eps)<3 and pid in old: out.append(old[pid]);continue
    if len(eps)<3: print('skip',title,len(eps),file=sys.stderr);continue
    out.append({'p':pid,'t':title,'c':ch,'l':l,'eps':eps})
if len(out)<6: sys.exit('too few series, keeping old data')
new='window.YTSER='+json.dumps(out,ensure_ascii=False)+';'
if not os.path.exists('ytseries-data.js') or new!=open('ytseries-data.js',encoding='utf8').read():
    open('ytseries-data.js','w',encoding='utf8').write(new);print('updated',len(out),[ (o['t'],len(o['eps'])) for o in out])
else: print('no change')
