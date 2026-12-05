#!/usr/bin/env python3
# Rebuilds ytshorts-data.js from the newest public Shorts of a fixed list of kids channels.
# Only video IDs/titles are stored; playback is the official YouTube embed. Skips non-embeddable videos.
import re,json,urllib.request,urllib.parse,sys
CH=[('CoComelon','Cocomelon','en'),('BlueyOfficialChannel','Bluey','en'),('Blippi','Blippi','en'),('Pinkfong','Pinkfong','en'),('PeppaPigOfficial','Peppa Pig','en'),('SuperSimpleSongs','Super Simple Songs','en'),
('toyorbabytv','طيور بيبي','ar'),('LearnWithZakaria','تعلم مع زكريا','ar'),('BabyBusAR','بيبي باص بالعربي','ar'),('Pinkfong_AR','بينك فونج بالعربي','ar'),('CoComelonArabic','كوكوميلون بالعربي','ar'),('AdamWaMishmish','آدم ومشمش','ar'),
('ahlansimsim','أهلا سمسم','ar','q'),('msrachel','Ms Rachel','en','q'),('SesameStreet','Sesame Street','en','q'),('graciescorner',"Gracie's Corner",'en','q')]
BAD=re.compile(r'http|دولار|رابط|حجز|تسجيل|Halloween|هالوين|هالووين|halloween|ticket|scary|horror',re.I)
PER=6
def get(u):
    return urllib.request.urlopen(urllib.request.Request(u,headers={'User-Agent':'Mozilla/5.0','Accept-Language':'en'}),timeout=25).read().decode('utf8','ignore')
old={}
try:
    for o in json.loads(open('ytshorts-data.js',encoding='utf8').read()[len('window.YTS='):].rstrip(';')): old.setdefault(o['c'],[]).append(o)
except Exception: pass
groups=[]
for ent in CH:
    h,name,l=ent[0],ent[1],ent[2];q=len(ent)>3
    items=[]
    try:
        html=get(f'https://www.youtube.com/@{h}/shorts?ucbcb=1')
        ids=[]
        for m in re.findall(r'"reelWatchEndpoint":\{"videoId":"([^"]{11})"',html):
            if m not in ids: ids.append(m)
        for i in ids[:20]:
            try:
                d=json.loads(get('https://www.youtube.com/oembed?format=json&url='+urllib.parse.quote('https://www.youtube.com/shorts/'+i)))
            except Exception: continue
            if BAD.search(d['title']): continue
            t=re.sub(r'\s*(#\S+\s*)+$','',d['title']).strip()[:90]
            items.append(dict({'id':i,'c':name,'t':t,'l':l},**({'q':1} if q else {})))
            if len(items)>=PER: break
    except Exception as e:
        print('fetch failed',h,e,file=sys.stderr)
    if not items: items=old.get(name,[])
    groups.append(items)
# interleave en/ar channels
en=[g for g,e in zip(groups,CH) if e[2]=='en'];ar=[g for g,e in zip(groups,CH) if e[2]=='ar']
gs=[]
for i in range(max(len(en),len(ar))):
    if i<len(en):gs.append(en[i])
    if i<len(ar):gs.append(ar[i])
mix=[g[k] for k in range(PER) for g in gs if k<len(g)]
if len(mix)<20: sys.exit('too few shorts, keeping old data')
new='window.YTS='+json.dumps(mix,ensure_ascii=False)+';'
if new!=open('ytshorts-data.js',encoding='utf8').read():
    open('ytshorts-data.js','w',encoding='utf8').write(new);print('updated',len(mix))
else: print('no change')
