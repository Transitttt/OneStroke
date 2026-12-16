'use strict';
// Convert the hand-authored curves into pen samples with tapered pressure.
// A fresh stroke starts at each M. Arc length, lift time and curvature determine tempo.
const drawnSets=new Map();
function measured(set){
 if(drawnSets.has(set))return drawnSets.get(set);
 const lines=[];let duration=0;
 for(const group of set)for(let s of group.split(/(?=M)/)){
  s=s.trim();if(!s)continue;
  const p=document.createElementNS('http://www.w3.org/2000/svg','path');
  p.setAttribute('d',s);
  const len=p.getTotalLength(),n=max(8,ceil(len/3)),points=[],d=12+pow(len,.715);
  let seed=lines.length*5+76;
  for(let i=0;i<=n;i++){
   let k=i/n,{x,y}=p.getPointAtLength(k*len);
   let m=sin(PI*k),r=rand(seed+i)*.28;
   let weight=(.15+.81*pow(m,.56))*(.84+.18*sin(k*8.53+seed)+r);
   let amp=set===inking?.24:set===looseLines?.84:set===gestureLines?1.18:.255;
   let wobble=(sin(i*.174+seed)*.53+cos(i*.097+seed)+r)*amp;
   points.push([x+wobble,y+wobble*.59,weight])
  }
  const width=(set===inking?1.78:set===looseLines?1.31:set===gestureLines?.94:1.10)*(1+rand(seed)*.36);
  let stroke={points,width,start:duration,d};
  stroke.path=ribbon(stroke,1);lines.push(stroke);duration+=d+4.5
 }
 let item={lines,duration};drawnSets.set(set,item);return item
}
function ribbon(stroke,q){
 let tip=new Path2D(),pts=stroke.points,n=min(pts.length-1,max(1,round((pts.length-1)*q)));
 for(let dir of [1,-1])for(let j=0;j<=n;j++){
  let i=dir===1?j:n-j,a=pts[max(i-1,0)],b=pts[min(i+1,pts.length-1)];
  let [x,y,w]=pts[i],dx=b[0]-a[0],dy=b[1]-a[1],k=dir*w*stroke.width/max(.01,Math.hypot(dx,dy));
  tip.lineTo(x+dy*k,y-dx*k)
 }
 tip.closePath();return tip
}
function pencil(set,progress,ink,opacity,cursor=true){
 if(progress<=0||opacity<=0)return;
 let {lines,duration}=measured(set),u=duration*progress;
 alpha(opacity,()=>{
  G.fillStyle=ink;
  for(let st of lines){
   if(u<=st.start)break;
   let q=sat((u-st.start)/st.d);
   if(q>=1){G.fill(st.path);continue}
   q=.72*q+.28*cubic(q);G.fill(ribbon(st,q));
   if(!cursor)break;
   let [x,y]=st.points[round(q*(st.points.length-1))];
   at(x,y,-.08,()=>{
    curve('M0 0 L9 -20 L29 -44 Q32 -49 36 -46 L40 -43 Q44 -39 40 -35 L20 -11 Z',1,'#1a2f64ce',true);
    curve('M0 0 L9 -20 L20 -11 Z',1,'#ede0c6',true);
    curve('M0 0 L4 -8 L8 -5 Z',1,N,true)
   });break
  }
 })
}
// Ordered pigment routes in native cel space. Radius in pixels, followed by a
// centre line from root to tip or along a fabric fold. Times are independent
// of the ink pass. Each route feeds the following one through soft wet edges.
const flowReach=[
 [120,504,310,590,402,591,491,521,541,463,476],
 [95,373,177,343,94,240,17,112,-12],[71,488,113,442,20,384,-15],
 [107,377,152,500,100,603,137,681,218],
 [80,637,144,679,64,628,43,572,82],
 [108,612,160,519,222,449,312,425,407,486,480],
 [73,637,166,624,270,569,344,532,354],
 [103,666,204,705,336,660,431,590,460],
 [56,534,370,571,390,562,418],
 [93,406,188,433,248,391,282,354,260,390,211],
 [68,246,320,380,351,392,410,385,512],
 [100,245,150,108,120,-9,16],
 [125,337,240,142,270,-18,207],
 [127,329,312,236,399,128,443,-18,453],
 [114,460,421,399,534,411,608,567,681],
 [119,338,520,295,631,335,701,464,753],
 [114,194,387,78,472,-15,605],
 [127,179,426,151,636,208,806],
 [105,409,687,426,750,331,769,158,867],
 [69,835,616,915,571,991,531,1117,474],
 [45,967,535,1035,555,1093,607],[43,987,552,1029,605,1040,652],
 [73,974,581,879,624,817,689],
 [123,784,626,714,722,620,855,498,962],
 [123,785,680,787,792,716,967],
 [135,844,701,920,814,1075,963],
 [137,591,776,419,838,316,953],
 [134,51,692,63,787,243,923],[103,386,827,201,887,-18,947],
 [98,545,801,478,936,456,972]
];
function flowFor(key,w,h){
 if(key==='reach')return flowReach;
 let vec;
 if(key.startsWith('faces'))vec=[
  [160,444,151,480,294,450,388,373,426],[94,391,276,479,303,482,335],
  [109,413,128,341,175,273,345,354,416],[98,421,119,530,206,499,341],
  [91,416,98,527,106,593,236,561,393],[72,402,131,481,69,406,46,378,55],
  [114,317,188,155,22,43,21],[78,369,105,322,28,260,12],
  [86,172,253,289,264,329,187,272,156,246,256,271,436],
  [89,207,178,83,80,0,123],[140,196,279,11,227],[128,196,354,21,499],
  [102,190,437,274,496,469,613],[128,254,466,123,554,30,641]
 ];
 else if(key==='life0')vec=[
  [84,637,13,557,111,427,164],[71,501,113,394,57,273,93,183,226],
  [150,500,146,341,213,192,312,150,390],[111,530,174,442,292,256,376,144,340],
  [134,579,170,463,356,300,435,136,379],[86,614,190,579,317,417,430,197,500]
 ];
 else if(key==='life1')vec=[
  [70,364,63,437,12,598,44],[93,348,266,246,188,260,87,400,54,534,115],
  [92,408,236,444,151,582,163,605,266,515,320],
  [102,407,277,521,394,442,461,291,415],[110,321,293,281,200,160,180,145,338,247,452],
  [80,222,400,313,462,449,450,583,395,608,267]
 ];
 else if(key.startsWith('life'))vec=[
  [105,422,100,545,111,615,203,577,252,482,203],
  [109,617,133,541,258,461,300,365,245],[77,382,223,457,342,622,363],
  [114,416,128,316,60,235,152,230,312],[120,285,80,130,165,109,298,218,395],
  [84,530,309,357,406,193,347,151,259],[94,125,360,275,447,458,429,601,346,596,214]
 ];
 else if(key==='flight1')vec=[
  [88,421,101,515,114,682,18],[101,389,62,258,72,90,160,48,278],
  [118,398,192,194,152,204,246,81,388],[101,546,81,652,162,691,281],
  [104,428,166,354,273,172,346,99,414],[117,457,211,342,357,214,444,85,440],
  [96,487,251,548,350,648,484]
 ];
 else vec=[
  [108,400,196,325,70,272,0],[106,395,185,473,78,482,12],
  [91,372,89,357,206,278,352,182,430],[100,398,120,437,246,497,393],
  [100,396,300,306,358,228,462],[107,375,284,486,334,562,486],
  [156,240,160,85,262,13,439],[141,534,172,685,238,740,440],
  [124,325,391,425,508]
 ];
 let sx=w/(key.startsWith('faces')?621:762),sy=h/(key.startsWith('faces')?621:506);
 return vec.map(a=>a.map((v,i)=>i%2?v*sx:v*sy))
}
