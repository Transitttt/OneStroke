// Reuse H.264 pictures. Insert actual silent samples; avoid offsets and MP4 edit lists.
// Node sync.mjs old.mp4 new.mp4 [number_of_frames_from_start]
import {spawnSync} from 'node:child_process'
import {fileURLToPath} from 'node:url'
import {resolve} from 'node:path'
import assert from 'node:assert/strict'
const rate=44100,fps=60,delay=1024,lead=rate*5
export function soundtrack(frames=13015){
 const samples=frames*(rate/fps)
 if(!Number.isInteger(samples)||samples<lead||frames>13015)throw Error('Need 300..13015 frames')
 // ffmpeg native AAC-LC inserts 1024 priming samples. They belong to the leader.
 // Balance the leading pad and encoded PTS so packet 0 is at exactly zero.
 const filters=['aresample=44100','adelay='+(lead-delay)+'S:all=1',
  'apad=whole_len='+(samples-delay),'atrim=end_sample='+(samples-delay),
  'asetpts=N/SR/TB+'+delay]
 return ['-i','song.mp3','-map','0:v:0','-map','1:a:0','-af',filters.join(','),
  '-c:a','aac','-profile:a','aac_low','-b:a','320k','-ar','44100','-ac','2','-use_editlist','0']
}
if(process.argv[1]&&resolve(process.argv[1])===fileURLToPath(import.meta.url)){
 const [src,dst,frames='13015']=process.argv.slice(2)
 if(!src||!dst||resolve(src)===resolve(dst))throw Error('Usage: node sync.mjs input.mp4 output.mp4 [frames]')
 const n=Number(frames)
 const args=['-v','error','-n',...n===13015?[]:['-t',String(n/fps)],'-i',src,...soundtrack(n),
  '-c:v','copy','-video_track_timescale','60000','-movie_timescale','8820000','-movflags','+faststart',dst]
 assert.equal(spawnSync('ffmpeg',args,{stdio:'inherit'}).status,0)
}
