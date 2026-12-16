'use strict';
// The equation and the erasure revisit exactly the same pencil paths.
function renderDrawing(x,p){traceStudy('reach',x,0,1920,1080,p)}
function finishDrawing(x,p){
 // Let the local value of the lash survive the paint. Lift the last pinpoints
 // in the eyes and the clasp only after the adjacent blue has settled.
 at(x,0,0,()=>{
  G.scale(1920/1672,1080/941);
  alpha(soft((p-.72)/.128),()=>{
    let g=G.createRadialGradient(536,438,4,536,438,43);
    g.addColorStop(0,'#ef886c25');g.addColorStop(1,'#ed737000');
    dot(536,438,43,g);
    curve('M519 357 Q548 373 582 386 L596 404 Q577 389 556 382 Q538 375 519 357Z',1,'#0b1b75d9',true);
    curve('M579 394 Q576 413 566 417 Q573 416 577 409',1.4,'#1d288be8');
    curve('M556 385 Q552 400 566 412 Q575 408 573 391 Z',1,'#5866bc9c',true);
    dot(563,396,4.5,N);
    curve('M560 514 Q566 511 575 516',1.48,N)
  });
  alpha(soft((p-.886)/.087),()=>{
    curve('M326 150 Q351 121 380 112 M434 142 Q471 110 507 106 M614 183 Q591 191 565 221',2.9,'#fffef4dc');
    curve('M208 604 Q214 585 229 567 M745 753 Q724 799 701 829 M826 746 Q853 779 864 812',3.2,'#fffbf3ee')
  });
  alpha(soft((p-.935)/.051),()=>{
    dot(560,391,3.5,'#fffef5');dot(568,405,1.8,P);
    dot(399,333,3.9,'#fffff9');dot(406,717,3.6,'#fffbf0');
    curve('M348 222 Q348 213 365 211 M371 254 Q368 236 379 222 M412 266 Q421 257 428 258',3.2,'#fffff5')
  })
 })
}
function writeOn(str,x,y,size,maxW,p,col=B,ff=F,sty='bold italic'){
 font(size,ff,sty);
 const w=min(G.measureText(str).width,maxW),a=[...str];let len=0;
 let factor=w/G.measureText(str).width;
 for(let i=0;i<a.length;i++){
  let raw=G.measureText(a[i]).width*factor;
  let k=sat(p*(a.length+2)-i);
  clip(x-w/2+len-size*.1,y-size*1.04,raw+size*.35,size*k*1.45,()=>{
     txt(a[i],x-w/2+len,y+size*(1-k)*.1,size,col,ff,'left',raw,sty)
  });len+=raw;
 }
}
function birth(){
 if(t<14.32){
   sheet(N);lettering(data[10][1],960,630,1628,206,pop(13.865,.33),P);bow(960,526,778,PI,PI+PI*E(13.87,14.51),10,P)
   return
 }
 slots();
 if(t<15.088159)lettering(data[10][1],1398,648,838,134,1,B);
 traceStudy('reach',-162,0,1920,1080,step(14.32,20.37));
 let a=E(15.088,18.55);
 bow(1430,550,309,PI,PI+PI*a,30);
 if(a>0&&a<1){dot(1430+309*cos(PI+PI*a),550+309*sin(PI+PI*a),7+4*attack)}
 if(t>=15.088){
 let q=step(15.088,16.24);
 writeOn('One Stroke Each',1429,709,91,623,q,N,F,'bold italic');
 line(1156,777,1720,777,E(15.62,16.24),5);
 if(t>=16.011){
 writeOn('world.execute(me);',1428,862,41,603,step(16.01,17.33),N,M,'bold')
 for(let i=0;i<4;i++){
 let ch='Mili'[i],z=pop(17.86+i*.224,.39);
 let theta=-1.57+(i-1.5)*.25;
 at(1430+cos(theta)*365,550+sin(theta)*365,theta+PI*.5,()=>alpha(z,()=>txt(ch,0,-25*(1-z),76,B,F,'center',117,'italic')))
 }
 if(t>=18.78)alpha(.68,()=>ticks(1430,550,321,step(18.78,20.42)*.5,B,72,PI,6))
 }}
 if(t>21.24){
 let k=E(21.24,21.55);rect(0,0,1920,540*k,N);rect(0,1080-540*k,1920,540*k,N)
 }
}
