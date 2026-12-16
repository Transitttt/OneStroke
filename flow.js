'use strict';
// Frame numbers include the leader. The interval [153 s,168 s) remains on the original plates.
// F, approach frames, release frames, geometry, anchor, feather, local blend.
// Geometry follows the action that is already visible at each join.
const joins=[
 [474,  9, 6,'down',    960,540,.44,.80],
 [746,  5, 5,'press',   960,540,.52,.00],
 [1132,12, 6,'bloom',  1117,791,.43,.72],
 [1160, 9,11,'across',  960,540,.44,.76],
 [1649, 8,11,'openY',  1080,508,.55,.74],
 [1870, 7, 9,'left',   1450,536,.62,.61],
 [2741,10, 9,'down',    960,540,.48,.62],
 [2909, 4, 6,'openY',   960,531,.36,.88],
 [2966, 9,11,'openY',   960,533,.43,.76],
 [3159, 9,10,'across',  960,540,.57,.72],
 [3381,10, 8,'closeX',  960,540,.55,.56],
 [3852, 9, 9,'bloom',   960,489,.47,.74],
 [4054,10,10,'left',   1080,465,.57,.64],
 [4295, 7, 8,'across', 1090,500,.44,.63],
 [4504, 9,10,'down',   1225,548,.46,.72],
 [4742, 9,11,'openY',   960,472,.53,.71],
 [4954, 6, 8,'left',   1274,530,.53,.67],
 [5180, 8,10,'across',  530,516,.53,.65],
 [5404,11,10,'bloom',  1701,405,.51,.74],
 [5614,10,10,'openX',   960,540,.46,.68],
 [5936, 8, 8,'shutter', 960,540,.49,.80],
 [6027, 8, 9,'up',      960,540,.59,.66],
 [6260, 9,10,'iris',    960,466,.48,.69],
 [6508, 9,11,'bloom',   960,466,.49,.74],
 [6953, 6, 8,'iris',    960,482,.47,.78],
 [7399, 8, 9,'bloom',   960,482,.44,.76],
 [7603,11,10,'openY',   960,531,.53,.66],
 [7841, 9,10,'shutter', 960,540,.55,.75],
 [8172,10, 8,'up',     1490,432,.53,.62],
 [8295, 5, 7,'press',   960,540,.55,.00],
 [8517,10,10,'iris',    960,504,.55,.77],
 [8544, 3, 3,'press',   960,536,.55,.00],
 [8572, 3, 3,'press',   960,536,.55,.00],
 [8600, 3, 3,'press',   960,536,.55,.00],
 [8627, 3, 3,'press',   960,536,.55,.00],
 [8655, 3, 3,'press',   960,536,.55,.00],
 [8683, 3, 3,'press',   960,536,.55,.00],
 [8710, 3, 3,'press',   960,536,.55,.00],
 [8738, 6, 8,'iris',    960,536,.47,.74],
 [8960,11,10,'openX',   960,536,.52,.78],
 // Preserve the three hits. Shorter overlaps open from the same edges as the next plate.
 [10206, 3, 4,'press',   960,474,.50,.00],
 [10260, 5, 6,'openX',   960,474,.54,.67],
 [10434, 6, 5,'openY',   960,512,.49,.79],
 [10488, 4, 5,'closeX',  960,512,.43,.59],
 [10662, 5, 4,'openX',   960,430,.43,.73],
 [10718, 5, 6,'iris',    960,439,.49,.70],
 [10934, 4, 6,'press',   960,510,.50,.00],
 [11095, 3, 5,'press',  1397,521,.50,.00],
 [11150, 7, 9,'up',      960,540,.51,.66],
 [11371, 4, 5,'press',   960,540,.54,.00],
 [11608, 4, 5,'press',   960,540,.54,.00]
];

let flowType=1;
let extraSheet=null;
function flowAt(f){
 if(f>=9180&&f<10080)return null;
 return joins.find(j=>f>j[0]-j[1] && f<j[0]+j[2])||null
}
// Blend in untextured design space. The paper grain and the pencil type mask
// are applied only once, after both drawings have been registered.
function featherSheet(c,j,u,pre){
 const [, , ,mode,x,y,half,local]=j;
 const q=cubic(u),smooth=mix(u,q,.44);
 c.globalCompositeOperation='destination-in';
 c.setTransform(W/1920,0,0,W/1920,0,0);
 const cover=v=>pre?v:1-v;
 if(mode==='press'){
   c.fillStyle='rgba(0,0,0,'+cover(q)+')';
   c.fillRect(0,0,1920,1080);return
 }
 function ramp(g,reverse=false,round=false){
   const t0=reverse?1-smooth:smooth;
   const p=(round?mix(t0,sqrt(t0),.49):t0)*(1+2*half)-half;
   const points=[0,1];
   for(let k=0;k<=16;k++){
     let v=p+half*(k/8-1);
     if(v>0&&v<1)points.push(v)
   }
   points.sort((a,b)=>a-b);
   for(const v of points){
      const a=cubic(sat((p+half-v)/(2*half)));
      const amount=cover(mix(q,reverse?1-a:a,local));
      g.addColorStop(v,'rgba(0,0,0,'+sat(amount)+')')
   }
   return g
 }
 if(mode==='bloom'||mode==='iris'){
    let r=Math.hypot(max(x,1920-x),max(y,1080-y));
    c.fillStyle=ramp(c.createRadialGradient(x,y,0,x,y,r),mode==='iris',true);
    c.fillRect(0,0,1920,1080);return
 }
 if(mode==='openY'||mode==='openX'||mode==='closeX'){
    let hor=mode!=='openY';
    for(let side of [-1,1]){
      let dist=hor?(side<0?x:1920-x):(side<0?y:1080-y);
      let g=hor?c.createLinearGradient(x,0,x+side*dist,0):c.createLinearGradient(0,y,0,y+side*dist);
      c.fillStyle=ramp(g,mode==='closeX');
      c.save();c.beginPath();
      if(hor)c.rect(side<0?0:x,0,dist,1080);
      else c.rect(0,side<0?0:y,1920,dist);
      c.clip();c.fillRect(0,0,1920,1080);c.restore()
    }
    return
 }
 if(mode==='shutter'){
   for(let k=0;k<2;k++){
     let g=c.createLinearGradient(k?1920:0,0,k?0:1920,0);
     c.save();c.beginPath();c.rect(0,k*540,1920,540);c.clip();
     c.fillStyle=ramp(g);c.fillRect(0,0,1920,1080);c.restore()
   }
   return
 }
 const dir={left:[-1,.14],across:[1,-.22],up:[-.153,-1],down:[.127,1]}[mode];
 let [dx,dy]=dir,l=Math.hypot(dx,dy);
 dx/=l;dy/=l;
 const rr=960*abs(dx)+540*abs(dy);
 c.fillStyle=ramp(c.createLinearGradient(960-dx*rr,540-dy*rr,960+dx*rr,540+dy*rr));
 c.fillRect(0,0,1920,1080)
}
function paintJoin(s){
 const f=Math.round((s+LEAD)*6000000)/100000, join=flowAt(f);
 if(!join)return false;
 const [cut,lead,tail]=join;
 const u=sat((f-cut+lead)/(lead+tail)),pre=f<cut-1e-6;
 if(!extraSheet)extraSheet=create(W,H);
 const c=extraSheet.getContext('2d');
 // Evaluate the other face at the nearest boundary with its titles withheld.
 // This makes seeking reversible and keeps two lyric lines from overlapping.
 flowType=0;
 paintSheet((cut+(pre?0:-1))/60-LEAD);
 c.save();c.globalCompositeOperation='copy';c.drawImage(flat,0,0);
 featherSheet(c,join,u,pre);c.restore();
 flowType=pre?cubic(sat((cut-f)/min(5,lead))):cubic(sat((f-cut+1)/min(4,tail)));
 if(cut===1160)flowType=0;
 paintSheet(s);
 flowType=1;
 G.drawImage(extraSheet,0,0,1920,1080);
 if(cut===1160){
   // The same word moves to the right-hand margin as the sheet changes colour.
   const a=cubic(u), x=mix(960,1398,a), h=mix(206,134,a);
   const edge=mix(-803,2723,mix(u,a,.44));
   const ink=G.createLinearGradient(edge-42,648,edge+42,648);
   ink.addColorStop(0,B);ink.addColorStop(1,P);
   lettering(data[10][1],x,mix(630,648,a)-29*sin(PI*a),mix(1628,838,a),h,1,ink)
 }
 return true
}
