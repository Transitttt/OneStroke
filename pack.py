"""Build a standalone demo, or a private player from local audio and text."""
import argparse
import base64
import csv
import json
import os
import re
import subprocess
from pathlib import Path

os.chdir(Path(__file__).resolve().parent)
parser = argparse.ArgumentParser(description=__doc__)
parser.add_argument('--demo', action='store_true', help='Use generated silence and line numbers')
args = parser.parse_args()

def text(path):
    return Path(path).read_text(encoding='utf-8-sig')

def rows(key):
    with Path(f'data/{key}.csv').open(encoding='utf-8-sig', newline='') as f:
        return list(csv.DictReader(f))

def uri(data, mime):
    return 'data:' + mime + ';base64,' + base64.b64encode(data).decode('ascii')

timing = rows('timing')
if [int(r['line']) for r in timing] != list(range(1, 130)):
    raise SystemExit('Need 129 time cues in ascending order')
if args.demo:
    audio = subprocess.check_output([
        'ffmpeg','-nostdin','-v','error','-f','lavfi','-i','anullsrc=r=44100:cl=stereo',
        '-t','211.906667','-c:a','libmp3lame','-b:a','32k','-f','mp3','-'])
    labels = [f'{i:03d}' for i in range(1,130)]
else:
    if not Path('song.mp3').is_file():
        raise SystemExit('Missing local song.mp3. For a silent preview, run python pack.py --demo')
    if Path('lyrics.txt').is_file():
        labels = text('lyrics.txt').splitlines()
    elif Path('data/lyrics.csv').is_file():
        labels = [r['text'] for r in rows('lyrics')]
    else:
        raise SystemExit('Supply a local lyrics.txt with 129 lines, or use --demo')
    if len(labels) != 129 or not all(s.strip() for s in labels):
        raise SystemExit('Expected 129 non-empty lines in timing.csv order')
    audio = Path('song.mp3').read_bytes()

names = 'eye faces flight frame full hand life male wings'.split()
pictures = {s:uri(Path(f'art/{s}.png').read_bytes(),'image/png') for s in names}
score = dict(pics=names,
             lines=[[float(r['display_s']), value, float(r['until_s'])] for r,value in zip(timing, labels)],
             acc=[[float(r['time_s']),float(r['strength'])] for r in rows('accents')])
score_js = 'const score=' + json.dumps(score,ensure_ascii=False) + ';'
story = text('story.js')
chapters = json.loads(re.search(r'const chapters\s*=\s*(\[[\s\S]*?\])\s*;', story).group(1))
if len(chapters) != 82:
    raise SystemExit('Expected 82 chapters and the leader')

def embed(match):
    name = match[1]
    script = score_js if name == 'score.js' else text(name)
    if name == 'story.js':
        short = json.dumps([[a,b] for a,b,_ in chapters],ensure_ascii=False)
        script = script[:script.index('const chapters=')] + 'const chapters=' + short + ';' + script[script.index('function direct()'):]
    if name == 'press.js':
        expected = "img.src='art/'+name+'.png'"
        if expected not in script:
            raise ValueError('Image loader changed')
        script = 'const plates=' + json.dumps(pictures) + ';\n' + script.replace(expected,'img.src=plates[name]')
    script = re.sub(r'</script',lambda m:'<\\/'+m[0][2:],script,flags=re.I)
    return '<script>' + script + '</script>'

page = re.sub(r'<script src="([a-z]+\.js)"></script>',embed,text('index.html'))
page = page.replace('src="song.mp3"','src="' + uri(audio,'audio/mpeg') + '"')
Path('build').mkdir(exist_ok=True)
if args.demo:
    page = page.replace('<b>One Stroke Each</b>', '<b>One Stroke Each · Silent study</b>')
    target = Path('build/demo.html')
else:
    target = Path('OneStroke_Player.html')
    Path('score.js').write_text(score_js,encoding='utf8')
    shots = rows('shots')
    for shot in shots:
        for key in ['frame_in','frame_out_excl']:
            shot[key] = int(shot[key])
    Path('data/timeline.json').write_text(json.dumps(dict(shots=shots),ensure_ascii=False),encoding='utf8')
target.write_text(page,encoding='utf8',newline='\n')
print(f'{target}  |  83 shots  |  {len(timing)} cues  |  {len(page)} characters')
