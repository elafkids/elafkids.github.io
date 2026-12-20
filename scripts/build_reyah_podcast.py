#!/usr/bin/env python3
"""Build unlisted, follow-by-URL language feeds from the production story catalog."""
import argparse
import datetime as dt
import email.utils
import json
import re
import shutil
import subprocess
from pathlib import Path
from xml.etree import ElementTree as ET

BASE = 'https://elafkids.com'
SITE = BASE + '/reya-qalbak.html'
FEED_BASE = BASE + '/reya-qalbak/podcast'
ITUNES = 'http://www.itunes.com/dtds/podcast-1.0.dtd'
ATOM = 'http://www.w3.org/2005/Atom'
ET.register_namespace('itunes', ITUNES)
ET.register_namespace('atom', ATOM)
COVER = FEED_BASE + '/cover.jpg'


def element(parent, tag, text=None, **attrs):
    child = ET.SubElement(parent, tag, attrs)
    child.text = str(text) if text is not None else None
    return child


def itunes(parent, tag, text=None, **attrs):
    return element(parent, f'{{{ITUNES}}}{tag}', text, **attrs)


def read_catalog(path):
    # The oldest two entries predate the JSON catalog style; normalize their keys and quoted strings only.
    raw = re.search(r'^  const EPISODES = (\[.*?\n  \]);$', path.read_text(), re.M | re.S).group(1)
    raw = re.sub(r"'([^'\n]*)'|([{,]\s*)([A-Za-z]\w*)(?=\s*:)", lambda m: json.dumps(m[1],ensure_ascii=False) if m[1] is not None else m[2]+json.dumps(m[3]), raw[:raw.index('    {"id":"bilal"')])+raw[raw.index('    {"id":"bilal"'):]
    entries = json.loads(raw)
    ids = [item['id'] for item in entries]
    assert len(ids) == len(set(ids)) and ids
    return entries


def write_tv_catalog(source, entries):
    """Export the same bilingual library with direct canonical audio paths for TV."""
    data = []
    for ep in entries:
        item = {'id': ep['id'], 'art': ep['art'], 'section': ep.get('section', 'stories')}
        for lang in ('ar', 'en'):
            d = ep[lang]
            filename = Path(d['file']).with_suffix('.m4a').name
            assert filename == f"{ep['id']}-{lang}.m4a"
            canonical = source/'podcast'/'episodes'/filename
            assert canonical.is_file(), canonical
            item[lang] = {k: d[k] for k in ('title', 'kind', 'summary', 'seconds')}
            item[lang]['file'] = 'podcast/episodes/' + filename
        data.append(item)
    payload = json.dumps(data, ensure_ascii=False, separators=(',', ':')).replace(chr(0x2028), r'\u2028').replace(chr(0x2029), r'\u2029')
    Path('tv-reyah-data.js').write_text('// Generated from the shared Reyah Qalbak story catalog.\nwindow.EKTV_REYAH=' + payload + ';\n')


def published_dates(out):
    lines = subprocess.check_output(['git','log','--diff-filter=A','--format=DATE:%cI','--name-only','--','reya-qalbak'], text=True).splitlines()
    dates = {}
    recent = None
    for line in lines:
        if line.startswith('DATE:'):
            recent = dt.datetime.fromisoformat(line[5:])
        elif line.startswith('reya-qalbak/') and line.endswith('.mp4'):
            dates.setdefault(Path(line).name, recent)
    # Keep dates already published in either feed, even when a site audio path changes.
    for feed in [out/'ar.xml',out/'en.xml']:
        if feed.is_file():
            for item in ET.parse(feed).findall('./channel/item'):
                uri=item.find('enclosure').get('url')
                dates[Path(uri).with_suffix('.mp4').name]=email.utils.parsedate_to_datetime(item.findtext('pubDate'))
    return dates


def build(new_date=None):
    source = Path('reya-qalbak')
    out = source / 'podcast'
    out.mkdir(exist_ok=True)
    (out/'episodes').mkdir(exist_ok=True)
    entries = read_catalog(source/'reya.js')
    dates = published_dates(out)
    for lang,locale,title,desc,author in [
        ('ar','ar','ريح قلبك | إيلاف كيدز','حكايات صوتية هادية قبل النوم من حياة الأنبياء والسيرة والصحابة، بالعربي المصري.','إيلاف كيدز'),
        ('en','en','Reyah Qalbak | Elaf Kids','Calm bedtime audio stories for children from the lives of the prophets, the Seerah, and the Companions, in English.','Elaf Kids')]:
        if any(ep.get('section') == 'how' for ep in entries):
            desc = (
                'حكايات صوتية هادية قبل النوم: قصص الأنبياء والسيرة والصحابة، وحكايات «لماذا؟» و«إزاي؟» عن العلم والتأمّل في خلق ربنا، بالعربي المصري.'
                if lang == 'ar' else
                'Calm bedtime audio stories for children in English, including stories from the prophets, the Seerah, and the Companions, and Why? and How? stories exploring everyday questions, science, and Allah’s creation.'
            )
        rss=ET.Element('rss',version='2.0'); ch=element(rss,'channel')
        for tag,value in [('title',title),('link',SITE),('description',desc),('language',locale)]: element(ch,tag,value)
        element(ch,f'{{{ATOM}}}link',href=f'{FEED_BASE}/{lang}.xml',rel='self',type='application/rss+xml')
        image=element(ch,'image')
        for tag,value in [('url',COVER),('title',title),('link',SITE)]: element(image,tag,value)
        itunes(ch,'author',author); itunes(ch,'explicit','false'); itunes(ch,'block','Yes'); itunes(ch,'type','episodic'); itunes(ch,'image',href=COVER)
        cat=ET.SubElement(ch,f'{{{ITUNES}}}category',{'text':'Kids & Family'}); ET.SubElement(cat,f'{{{ITUNES}}}category',{'text':'Stories for Kids'})
        for i,ep in reversed(list(enumerate(entries,1))):
            e=ep[lang]
            filename = Path(e['file']).name
            stem=f"{ep['id']}-{lang}"
            legacy=f'{stem}.mp4'
            canonical=f'{stem}.m4a'
            assert re.fullmatch(r'[a-z0-9-]+',stem)
            podcast=out/'episodes'/canonical
            date=dates.get(legacy,new_date)
            assert e['seconds']>=300 and date is not None and date.utcoffset() is not None, filename
            if e['file']==f'podcast/episodes/{canonical}':
                assert podcast.is_file(), filename
            else:
                assert e['file']==legacy or (legacy=='abu-talha-en.mp4' and e['file']=='v284/abu-talha-en.mp4'), e['file']
                encoded=source/legacy
                assert encoded.is_file(), filename
                if not podcast.is_file() or podcast.read_bytes()!=encoded.read_bytes(): shutil.copyfile(encoded,podcast)
            item=element(ch,'item')
            for tag,value in [('title',e['title']),('description',e['summary']),('link',SITE),('pubDate',email.utils.format_datetime(date))]: element(item,tag,value)
            element(item,'guid',f'{BASE}/reya-qalbak/podcast/{lang}/{ep["id"]}',isPermaLink='false')
            element(item,'enclosure',url=f'{FEED_BASE}/episodes/{podcast.name}',type='audio/mp4',length=str(podcast.stat().st_size))
            itunes(item,'duration',int(e['seconds']+.5)); itunes(item,'explicit','false'); itunes(item,'episode',i)
        ET.indent(rss,space='  ')
        data=ET.tostring(rss,encoding='utf-8',xml_declaration=True)
        reread=ET.fromstring(data)
        assert len(reread.findall('./channel/item'))==len(entries)
        (out/f'{lang}.xml').write_bytes(data+b'\n')
        print(f'{lang}: {len(entries)} items, {out}/{lang}.xml')
    write_tv_catalog(source, entries)


if __name__=='__main__':
    parser=argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--new-publication-date',type=dt.datetime.fromisoformat,help='Timezone-aware ISO timestamp for paired tracks being released from the working tree')
    build(parser.parse_args().new_publication_date)
