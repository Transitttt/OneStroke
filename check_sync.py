"""Independent decoded audio timing and H.264 integrity test. Run from any directory."""
from pathlib import Path
import hashlib, json, subprocess, sys
import numpy as np

base=Path(__file__).resolve().parent
def read(*args):
    return subprocess.check_output([str(x) for x in args],cwd=base)
def pcm(src,ignore=False):
    data=read('ffmpeg','-v','error',*(['-ignore_editlist','1'] if ignore else []),'-i',src,
              '-map','0:a:0','-ar','44100','-ac','2','-f','s16le','-')
    return np.frombuffer(data,dtype='<i2').reshape(-1,2)
def video_digest(src):
    return read('ffmpeg','-v','error','-i',src,'-map','0:v','-c:v','copy','-f','hash','-hash','SHA256','-').decode().strip()
def check(src,old=None,frames=13015):
    s=json.loads(read('ffprobe','-v','error','-show_entries','stream=codec_name,width,height,avg_frame_rate,start_time,duration,nb_frames,bit_rate,sample_rate,channels,profile','-of','json',src))['streams']
    assert s[0]['codec_name']=='h264' and s[0]['avg_frame_rate']=='60/1' and int(s[0]['nb_frames'])==frames
    assert s[1]['codec_name']=='aac' and s[1]['profile']=='LC' and int(s[1]['channels'])==2
    assert all(float(t['start_time'])==0 and abs(float(t['duration'])-frames/60)<.000002 for t in s)
    assert int(s[1]['sample_rate'])==44100
    with src.open('rb') as f:
        head=f.read(3000000)
    assert b'moov' in head and b'mdat' in head and b'elst' not in head.split(b'mdat')[0]
    rate=44100
    lead=5*rate
    ref=pcm(base/'song.mp3')
    m=pcm(src)
    assert len(ref)==9345084
    assert np.array_equal(m,pcm(src,True)), 'MP4 edits affect playback'
    assert np.count_nonzero(m[:lead])==0,'audible preroll'
    assert len(m)>=735*frames
    video=video_digest(src)
    if old is not None:assert video==video_digest(old),'video track changed'
    log=['No MP4 edit list. Standard and ignore-edit-list decodes agree.',
         f'First {lead} stereo sample pairs are silent (s16 PCM).',
         'Video stream '+video + (' (identical to previous video)' if old else ''),
         'Audio PCM '+hashlib.sha256(m.tobytes()).hexdigest(),
         'Original music time [s] / lag beyond five seconds [samples] / normalized correlation']
    for sec in [0,3,8,12,18,29.68,44.4,59.2,74,86.5,110.9,117.3,131,147.95,153.5,158.9,165,177,189,205.7,209]:
        a=round(rate*sec)
        if a+rate+lead>len(m):continue
        x=ref[a:a+rate].astype(np.float64).mean(axis=1)
        y=m[lead+a:lead+a+rate].astype(np.float64).mean(axis=1)
        c=np.fft.irfft(np.fft.rfft(y,131072)*np.fft.rfft(x,131072).conj())
        peak=int(np.argmax(c))
        lag=peak if peak<65536 else peak-131072
        corr=float(c[0]/(np.linalg.norm(x)*np.linalg.norm(y)))
        log.append(f'{sec:7.3f}     {lag:4d}   {corr:.6f}')
        assert abs(lag)<=1 and corr>.97,log[-1]
    return s,'\n'.join(log)
if __name__=='__main__':
    stream,report=check(Path(sys.argv[1]).resolve(),Path(sys.argv[2]).resolve() if len(sys.argv)>2 and sys.argv[2]!='-' else None,int(sys.argv[3]) if len(sys.argv)>3 else 13015)
    print(json.dumps(stream,indent=2))
    print(report)
