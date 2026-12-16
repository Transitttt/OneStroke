"""Check native UHD delivery against the approved edit after decoding both at a common size."""
from pathlib import Path
import json, subprocess as sp, sys
import numpy as np
from check_sync import check

def probe(*args):
    return sp.check_output([str(s) for s in args])
def audio(path):
    return probe('ffmpeg','-v','error','-i',path,'-map','0:a:0','-c','copy','-f','hash','-hash','sha256','-').decode().strip()
def decode(path):
    data=probe('ffmpeg','-nostdin','-v','error','-xerror','-i',path,'-an','-vf',
               'scale=96:54:flags=area,format=gray','-fps_mode','passthrough','-f','rawvideo','-')
    return np.frombuffer(data,dtype='u1').reshape(13015,96*54)
def main(uhd,hd,folder):
    folder.mkdir(exist_ok=True,parents=True)
    info,alignment=check(uhd)
    assert (info[0]['width'],info[0]['height'])==(3840,2160)
    assert audio(hd)==audio(uhd),'AAC differs from the approved file'
    stamps=json.loads(probe('ffprobe','-v','error','-select_streams','v:0','-show_entries','packet=pts,duration:stream=time_base','-of','json',uhd))
    assert stamps['streams'][0]['time_base']=='1/60000'
    assert len(stamps['packets'])==13015
    assert sorted((p['pts'],p['duration']) for p in stamps['packets'])==[(i*1000,1000) for i in range(13015)]
    lines=[json.dumps(info,indent=2),alignment,'All 13,015 video frame timestamps present once. 60 fps.','AAC identical across exports. '+audio(uhd)]
    print('\n'.join(lines),flush=True)
    a,b=decode(hd),decode(uhd)
    diff=np.concatenate([np.abs(x.astype(np.int16)-y).mean(axis=1) for x,y in zip(np.array_split(a,100),np.array_split(b,100))])
    lines.append('Common 96 x 54 gray thumbnails. Mean absolute error per frame on a 0 to 255 scale.')
    for start,end in [(0,13015),(9120,10080)]:
        w=diff[start:end]
        lines.append(f'[{start},{end})  mean {w.mean():.3f}  peak {w.max():.3f}  peak frame {start+w.argmax()}')
    lines.append('Largest differences '+', '.join(f'{i} ({diff[i]:.2f})' for i in np.argsort(-diff)[:10]))
    print('\n'.join(lines[-4:]),flush=True)
    (folder/'comparison.txt').write_text('\n'.join(lines)+'\n',encoding='utf8')
    assert diff.max()<8,'Investigate frames that differ substantially'
if __name__=='__main__':
    main(*(Path(x).resolve() for x in sys.argv[1:]))
