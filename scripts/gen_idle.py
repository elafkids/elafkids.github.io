# Extract a good-looking frame (40-60% into each video) as idle/<id>.jpg and write idleframes.js
import json, os, re, subprocess, sys, tempfile
from PIL import Image, ImageFilter, ImageStat
src = open('data.js', encoding='utf8').read()
pairs = re.findall(r'id:\s*"([^"]+)"[\s\S]*?src:\s*"([^"]+)"', src)
done = {}
for vid, path in pairs:
    if not os.path.exists(path): continue
    out = 'idle/%s.jpg' % vid
    if os.path.exists(out): done[vid] = 1; continue
    try:
        dur = float(subprocess.check_output(['ffprobe','-v','error','-show_entries','format=duration','-of','csv=p=0',path]).decode().strip())
    except Exception: continue
    best = None
    for p in (0.40, 0.44, 0.48, 0.52, 0.56, 0.60):
        tmp = tempfile.mktemp(suffix='.jpg')
        subprocess.call(['ffmpeg','-v','error','-y','-ss','%.2f' % (dur*p),'-i',path,'-frames:v','1','-q:v','3',tmp])
        if not os.path.exists(tmp): continue
        im = Image.open(tmp).convert('RGB'); sm = im.resize((160, int(160*im.height/im.width)))
        edge = ImageStat.Stat(sm.convert('L').filter(ImageFilter.FIND_EDGES)).mean[0]
        br = ImageStat.Stat(sm.convert('L')).mean[0]
        sat = ImageStat.Stat(sm.convert('HSV')).mean[1]
        sc = edge * (1.0 if 55 < br < 205 else 0.4) * (0.6 + sat/255.0)
        if best is None or sc > best[0]:
            if best: os.remove(best[1])
            best = (sc, tmp)
        else: os.remove(tmp)
    if best:
        Image.open(best[1]).convert('RGB').save(out, quality=82, optimize=True); os.remove(best[1]); done[vid] = 1
open('idleframes.js','w').write('window.EK_IDLE=' + json.dumps(done, separators=(',',':')) + ';\n')
print(len(done), 'frames')
