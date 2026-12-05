import json,urllib.request
KEY='AIzaSyAO_FJ2SlqU8Q4STEHLGCilw_Y9_11qcW8'
def post(ep,body):
    ctx={'client':{'clientName':'WEB','clientVersion':'2.20261203.03.00','hl':'en'}}
    body=dict(body,context=ctx)
    r=urllib.request.Request(f'https://www.youtube.com/youtubei/v1/{ep}?key={KEY}',json.dumps(body).encode(),{'Content-Type':'application/json','User-Agent':'Mozilla/5.0'})
    return json.loads(urllib.request.urlopen(r,timeout=25).read())
def playlist(pid,n=14):
    d=post('browse',{'browseId':'VL'+pid});out=[]
    def w(o):
        if isinstance(o,dict):
            if 'playlistVideoRenderer' in o:
                p=o['playlistVideoRenderer'];out.append((p['videoId'],p['title']['runs'][0]['text']))
            elif 'lockupViewModel' in o and o['lockupViewModel'].get('contentType')=='LOCKUP_CONTENT_TYPE_VIDEO':
                l=o['lockupViewModel'];out.append((l['contentId'],l['metadata']['lockupMetadataViewModel']['title']['content']))
            for v in o.values(): w(v)
        elif isinstance(o,list):
            for v in o: w(v)
    w(d);return out[:n]
if __name__=='__main__':
    import sys
    for p in sys.argv[1:]:
        o=playlist(p);print(p,len(o),o[:2])
