"""Audit the actual Git index, even if a prohibited file was added with -f."""
import csv
import io
import os
from pathlib import Path
import re
import subprocess

os.chdir(Path(__file__).resolve().parents[1])
def git(*args):
    return subprocess.check_output(['git',*args])

files=git('ls-files','--cached','-z').decode('utf8').rstrip('\0').split('\0')
must={'LICENSE','CREDITS.md','UPSTREAM_CREDITS.md','README.md','data/timing.csv',
      'index.html','package.json','package-lock.json','pack.py','flow.js','record.mjs'}
must.update('art/'+s+'.png' for s in 'eye faces flight frame full hand life male wings'.split())
if not must.issubset(files):
    raise SystemExit('Missing from index: '+str(sorted(must-set(files))))
forbidden={'score.js','lyrics.csv','lyrics.txt','timeline.json','onestroke_player.html'}
allowed={'.js','.mjs','.cjs','.py','.md','.html','.json','.csv'}
blocked=re.compile(rb'(?i)(?:data:audio/[^,]{1,80},[a-z0-9+/]{180}|[a-z]:[\\/]users[\\/]|-----BEGIN (?:[A-Z]+ )?PRIVATE KEY-----|github_pat_[a-z0-9_]{30,}|gh[pousr]_[a-z0-9]{30,}|sk-[a-z0-9_-]{32,})')
size=0
for name in files:
    path=Path(name)
    if path.name.lower() in forbidden or (path.suffix.lower() not in allowed and name not in must and name not in {'.gitignore','.gitattributes','requirements.txt','docs/cover.jpg'}):
        raise SystemExit('Review unexpected staged file: '+name)
    if path.parts[0] in {'build','node_modules','qa','private','checks'}:
        raise SystemExit('Local output directory staged: '+name)
    data=git('show',':'+name)
    size+=len(data)
    if len(data)>10*1024**2 or blocked.search(data):
        raise SystemExit('Inspect size, private path or credentials in '+name)
    if name=='data/timing.csv':
        entries=list(csv.DictReader(io.StringIO(data.decode('utf-8-sig'))))
        if len(entries)!=129 or set(entries[0])!={'line','mode','display_s','until_s','movie_frame'}:
            raise SystemExit('Unexpected cue table format')
print(f'Index OK: {len(files)} files, {size:,} bytes. 129 timings and 9 artwork sheets.')
