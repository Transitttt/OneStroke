"""Check actual encoded frames, generate review sheets and test the decoded timeline."""
from pathlib import Path
import json,sys,subprocess,hashlib
base=Path(__file__).parent
filename=Path(sys.argv[1]).resolve()
target=Path(sys.argv[2]).resolve()
target.mkdir(exist_ok=True,parents=True)
def run(*args):
 return subprocess.check_output([str(z) for z in args],cwd=base).decode('utf8')
from check_sync import check
s,pcm=check(filename,Path(sys.argv[3]).resolve() if len(sys.argv)>3 else None)
print(s,pcm,flush=True)
shots=json.loads((base/'data/timeline.json').read_text('utf8'))['shots']
index=[round(r['frame_in']*.35+r['frame_out_excl']*.65) for r in shots];index[-1]=12850
expr='+'.join('eq(n\\,%d)'%i for i in index)
vf='select='+expr+',scale=384:216:flags=lanczos,tile=4x6:nb_frames=24:padding=5:margin=5:color=0x353837'
run('ffmpeg','-y','-v','error','-i',filename,'-an','-vf',vf,'-fps_mode','vfr','-q:v','2',target/'board%02d.jpg')
report=run(sys.executable,'tools/check_flash.py',filename)
print(report,flush=True)
(target/'results.txt').write_text(json.dumps(s,indent=2)+'\n'+pcm+'\n'+report,encoding='utf8')
(target/'index.txt').write_text('\n'.join(f"{i+1:02d}  {index[i]:05d}    {index[i]/60:>7.3f}    {r['shot']}" for i,r in enumerate(shots)),encoding='utf8')
