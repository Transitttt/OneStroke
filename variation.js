'use strict';
// Shot boundaries are the ones in the score. All motion uses the audio clock.
function variation(m){
 const f=Math.floor(m*60+1e-6);
 if(f>=2300 && f<2521)unrollCircle();
 else if(f>=3159 && f<3381)blindFold();
 else if(f>=4504 && f<4742)unwritten();
 else if(f>=4954 && f<5180)cutFruit();
 else if(f>=5180 && f<5404)threadCat();
 else if(f>=7841 && f<8172)registerCopies();
 else if(f>=8960 && f<9181)turnBook();
 else if(f>=9181 && f<9846){
   let b=(t-148.011103)*13/12,i=floor(b);
   if(![3,5,7,10].includes(i))return false;
   pressDetails(i,b-i)
 }else return false;
 return true
}

function unrollCircle(){
 const setup=E(33.331,34.186),run=E(34.37,36.303),handoff=E(36.65,37.01);
 const r=210,origin=393+T*r,base=767;
 let a=run*T,cx=mix(1367,origin,setup)-a*r,cy=mix(549,557,setup);
 const angle=PI+T*setup-PI*.5*E(34.05,34.37)-a-PI*.5*handoff;
 const pt=u=>[origin+r*(sin(u)-u),557+r*cos(u)];
 slots();
 alpha(pop(33.34,.66)*(1-handoff),()=>{
   line(1828,base,91,base,1,2.4,I);
   for(let k=0;k<=48;k++){
      let x=origin-r*T*k/48,h=k%12?9:36;
      rule(x,base+5,x,base+h,k%12?1.3:2.5,k/48<=run?B:I);
   }
   if(run>0){
    line(origin,base,cx,base,1,17,B);
    alpha(.35,()=>pen(u=>pt(a*u),ceil(run*220),3.4,B,9));
    for(let j=1;j<=4;j++)if(run>=j/4)dot(...pt(j*PI*.5),5.5,N)
   }
   for(let k=0;k<=4;k++)if(run>=k/4){
     let x=origin-r*T*k/4;
     hand(['0','πr / 2','πr','3πr / 2','2πr'][k],x,858,39,N)
   }
 });
 let radius=r+19*handoff;
 alpha(.32+.68*setup,()=>ring(cx,cy,radius,2,I));
 bow(cx,cy,radius,PI,PI+T*setup,13-11*handoff,B);
 if(setup)alpha(setup,()=>ticks(cx,cy,radius,1,B,64,angle,8));
 const x=cx+radius*cos(angle),y=cy+radius*sin(angle);
 line(cx,cy,x,y,setup,7,B);dot(cx,cy,6,N);dot(x,y,15,N);dot(x,y,5,P);
 if(setup>.95&&l!==18)hand('r',cx+86*cos(angle)+21*sin(angle),cy+86*sin(angle)-21*cos(angle)+8,44,N);
 if(l===18){
   lettering(ly,960,222,1553,155,pop(start,.41),N,F,'bold italic');
   alpha(pop(start+.09,.3)*(1-handoff),()=>{
    at(1071,582,-.087,()=>hand('2 π r',0,0,118,B));
    line(890,636,1266,603,pop(start+.092,.335),7,B)
   })
 }else if(l>=16)lyric(960,217,122,N,1650)
}

function blindFold(){
 // The alternating faces of each slat meet like shutters. No re-use of the eye strip.
 sheet(K);
 const tilt=-.17+.14*E(47.65,49.37)+.048*E(49.63,50.53)-.072*E(50.54,51.31);
 const phase=E(48.31,49.45),dizzy=step(49.49,51.338);
 const roll=sin(T*dizzy)*sin(dizzy*PI);
 clip(0,0,1920,828,()=>at(960,408,tilt,()=>{
   for(let j=-6;j<=6;j++){
    let x=j*174-87,fold=cubic(sat(phase*1.66-(j+6)*.053));
    let ang=fold*(1.18-.38*sin(PI*dizzy))+roll*.25*sin(j*.61+1.2),w=174*max(.08,cos(ang));
    let shift=(174-w)*.5;
    clip(x+shift,-697,w+.7,1400,()=>{
      rect(x-1,-700,176,1410,P);
      face(2,1940,-1112+sin(j*1.4)*fold*58, -952+roll*(47*j));
      alpha(.19*fold,()=>rect(x-1,-700,176,1410,B));
    });
    if(fold>.01){
      rule(x+shift, -700,x+shift,700,2,L);
      rule(x+174-shift+5,-700,x+174-shift+5,700,1.3,I)
    }
   }
 }));
 rule(0,829,1920,829,2,L);
 lyric(960,988,121,P,1730);
}

function waitingPencil(x,y,angle,raised){
 // The second pencil hovers. No stroke is deposited.
 at(x+raised*14,y+9+raised*32,angle+.019*raised,()=>{
    alpha(.18*(1-.46*raised),()=>curve('M0 0L155 -32H1210V39H155Z',1,K,true))
 });
 at(x,y,angle,()=>{
   curve('M0 0 L151 -34 H1280 V34 H151Z',1,'#dfd5c4',true);
   curve('M0 0 L151 -34 H1280 V34 H151Z',2.2,N);
   curve('M0 0L145 8 L165 34Z',1,'#b0a799',true);
   curve('M0 0L34 -8Q41 -2 36 8Z',1,K,true);
   for(let j=0;j<12;j++){
     let h=(j-6)*4.8;
     line(47+29*rand(j),h*.49,166,h,1,1.35,'#a0968d')
   }
   curve('M158 -33 Q126 -24 156 -12 Q123 -2 152 13 Q135 22 164 33 H1280V-33Z',1,'#a5a5b4',true);
   curve('M158 -33Q126 -24 156 -12H1280V-33Z',1,'#dadbe4',true);
   curve('M152 13Q135 22 164 33H1280V13Z',1,'#636c88',true);
   for(let h of [-12,13])rule(156,h,1275,h,1.8,'#e8e7eb');
   for(let j=0;j<14;j++)alpha(.23,()=>line(164+430*rand(j),-32+j*4.8,1177,-32+j*4.8,1,1,'#fcfbff'));
   mono('2B',477,8,20,K);
   alpha(.32,()=>{
     for(let k=0;k<19;k++)line(142+3*k,-28,166+3*k,30,1,1.4,N);
     for(let k=0;k<17;k++)line(47+5*k,6+k,66+5*k,-7-k,1,1.5,'#7f7064')
   })
 })
}

function unwritten(){
 const settle=pop(70.055,.59),reach=E(70.59,71.89),lift=E(72.28,72.73),withdraw=E(72.72,73.88);
 sheet(N);
 const x=887,y=446+126*(1-settle);
 at(x,y,-.084-.042*(1-settle),()=>{
    for(let k=3;k>=0;k--)at(2*k,8*k,.026*k,()=>{
      rect(-721,-304,1458,624,k?'#dad8dd':P);
      rule(-720,320,735,320,2,'#908da3')
    });
    slots('#6c77ad',-252,1440,-718);
    for(let j=0;j<5;j++)rule(-719,-159+j*100,735,-159+j*100,1.55,'#c6c6d9');
    rule(-543,-303,-543,319,2,'#adaccb');
    mono('YOU',-631,-69,30,N,'center');
    writeOn('One stroke each.',1,-61,109,1000,step(70.075,71.469),N,U,'');
    line(-452,-49,448,-49,E(71.36,71.87),5,B);
    mono('02',-631,135,32,N,'center');
    for(let j=0;j<33;j++)rule(-457+29*j,140,-443+29*j,140,3,'#8789a1');
    cross(-458,140,11,N);
    const h=(1-reach)*133+lift*52+withdraw*216;
    waitingPencil(93+591*(1-reach)+1010*withdraw,140-h,-.381+.104*reach-.093*lift,1-reach+lift);
 });
 if(l===44)lettering(ly,960,1011,1350,151,pop(start,.371),P,F,'bold italic');
 else lyric(960,991,107,P,1650)
}

function lifeStudy(k,i,x,y,w,v){
 at(x,y,0,()=>{
   G.scale(w/1122,w/1122);
   traceStudy('life'+k,0,0,1122,748,v);
   at(0,-159,0,()=>atlasFinish(i,0));
 })
}

function cutFruit(){
 const s=77.550943,open=E(s,s+.73),zoom=E(78.45,80.51),hit=E(80.51,80.76);
 const w=1850+336*zoom,cx=466-62*zoom,cy=547+19*zoom;
 const x=cx-.481*w,y=cy-.352*w;
 // The drawing enlarges about its core. The two diagonal cut lines pass behind the wash.
 alpha(.44,()=>{
   for(let j of [-1,1])line(-20,1026+j*10,1190,-5+j*10,open,j>0?2:5,B);
   for(let a of [-.872,-.557,.63]){
     let dx=cos(a),dy=sin(a);
     line(cx,cy,cx+848*dx,cy+848*dy,open,1.4,N)
   }
 });
 lifeStudy(1,1,x,y,w,step(s,s+2.958));
 let end=E(77.96,78.88);
 for(let j of [-1,1]){
   let v=j<0?0:1,X=1185+v*149,Y=525+j*204;
   let ax=X-427,ay=Y-134*j;
   const p=j<0?end:E(78.76,79.87);
   if(p>0){
     alpha(p,()=>{dot(ax,ay,8,P);dot(ax,ay,4,N)});
     line(ax,ay,X,Y,min(1,2*p),3.2,N);
     line(X,Y,1827,Y,sat(2*p-1),2.8,N);
     if(p>.985)cross(1827,Y,9,N)
   }
 }
 alpha(end,()=>{
   mono('II',1183,297,29,N);
   txt('Solanum lycopersicum',1816,298,36,N,S,'right',536,'italic');
 });
 if(l===50)big(ly,1462,572,103,B,'center',748);
 else lyric(1462,567,100,N,748);
 // A seed diagram drawn from the five chambers of the plate.
 for(let j=0;j<5;j++){
   const p=pop(79.612+j*.163,.24);
   if(p)at(1341+j*94,795-8*hit,-.43+j*.29,()=>{
     G.scale(p,p);
     curve('M0 -25 C-2 -19 -19 2 -16 13 C-15 26 9 31 15 15 C19 5 6 -15 0 -25Z',3.7,B);
     line(-8,12,5,-10,1,3.7,B);line(-4,19,8,-3,1,2.6,B)
   })
 }
}

const threadPath=document.createElementNS('http://www.w3.org/2000/svg','path');
threadPath.setAttribute('d','M-80 516 C196 593 224 200 401 325 C567 444 100 503 231 690 C356 863 708 746 971 772 C1270 797 1471 732 1510 632 C1539 525 1353 527 1371 646 C1391 786 1692 830 1992 563');
const threadLen=threadPath.getTotalLength();
function threadCat(){
 let s=81.325943,first=E(s,s+1.1),pull=E(82.94,84.184),p=.63*first+.37*pull;
 let breath=sin(T*range(t,84.1,84.96)*2);
 if(p>0){
  const pt=u=>{let a=threadPath.getPointAtLength(u*threadLen);return [a.x,a.y]};
  pen(u=>pt(u*p),ceil(310*p),8,B,13);
  dot(...pt(p),10,N)
 }
 let w=1284,x=960-.5*w,y=20;
 lifeStudy(3,2,x,y,w,step(s,s+2.88));
 // Delicate resonant marks finish on the same line as the first rays in the next shot.
 for(let j=0;j<3;j++){
   let v=pop(82.761+j*.23,.355),r=66+34*j+breath*9;
   if(v)at(1701,405,0,()=>{
     let a=-1.05+j*.26;
     bow(0,0,r,a,mix(a,.012,v),5,B,8+j)
   });
 }
 if(l===53)lettering(ly,960,1017,1184,143,pop(start,.368),N,F,'bold italic');
 else lyric(960,1000,112,N,1560);
}

// The two paper edges, crosses, and pen endpoints all agree at the same instant.
function registerCopies(){
 sheet('#243875');
 const converge=.67*E(125.95,128.51)+.33*E(128.79,130.55),lock=E(130.34,130.68);
 const spread=1-converge,scale=2.64+1.27*converge;
 const size=scale/3.91;
 const x=960,y=439;
 for(let i of [-1,1]){
  at(x+i*391*spread,y+i*(102*spread+59*sin(PI*converge)),i*.137*spread-.056,()=>{
   G.scale(size,size);
   const c=i<0?B:'#566796';
   rect(-803,-345,1606,690,i<0?P:'#fff9eb85');
   block(-803,-345,1606,690,0,null,'#fdf5e8',3);
   slots('#8f9ac9',-293,1606,-803);
   for(let z of [-1,1]){
     cross(z*729,243,16,c);cross(z*729,-247,16,c);
     line(z*695,-214,z*695,216,1,1.4,'#b6bed5')
   }
   alpha(.7,()=>{
    rule(-680,0,682,0,1.5,'#9ba6c6');
    for(let j=-17;j<=17;j++)rule(40*j,0,40*j,j%5?9:24,1.6,'#9ba6c6')
   });
   if(i===-1)mono('GPT',-674,-225,43,c,'left');
   else mono('YOU',675,-225,43,c,'right');
   at(0,-10,-.127,()=>{
     signature(1,i<0?B:'#283b7cc2',3.91);
     const end=nibPath.getPointAtLength(autographLen);
     const tx=3.91*end.x,ty=3.91*end.y;
     cross(tx,ty,26,c);
     if(i>0){
      alpha(lock,()=>{
       dot(tx,ty,11,N);
       bow(tx,ty,49,PI,PI+T*lock,7,N);
       bow(tx,ty,59,PI*.5,PI*.5+T*.74*lock,2.5,B)
      });
      if(converge>.7)alpha((converge-.7)*3.3,()=>{
        line(tx,ty+69,tx,ty+168,1,2.1,B);
        line(tx+2,ty+168,-630,ty+168,lock,2.1,B)
      })
     }
   })
  });
 }
 lyric(960,988,115,P,1651);
}

// A bound book runs backwards in eight beats. The underside keeps only the impression.
function turnBook(){
 sheet(K);
 const q=range(t,144.3188,148.011103),age=q*8,k=min(7,floor(age));
 const turn=k===7?0:cubic(range(age-k,.35,1)),fold=cos(PI*turn),band=sin(PI*turn);
 const zoom=1.09-.23*E(144.325,146.56)+.08*E(146.66,147.92);
 function leaf(i,left=false){
  rect(0,-415,751,830,left?'#e4dfd6':P);
  clip(1,-413,747,826,()=>{
   let g=G.createLinearGradient(0,0,157,0);
   g.addColorStop(0,'#12245145');g.addColorStop(1,'#12245100');
   rect(0,-415,169,830,g);
   for(let v of [-1,1]){cross(688,340*v,12,I);cross(79,340*v,12,I)}
   if(!left)mono(String(8-i).padStart(2,'0'),623,355,24,N,'right');
   alpha(left?.18:1,()=>at(376,0,0,()=>{
    if(i===0)at(0,-27,-.156,()=>signature(1,B,1.99));
    if(i===1){bow(0,0,257,PI,3*PI,15,B);loopSeam(0,0,257,1)}
    if(i===2){grip(155,-47,834,-.17,3);line(119,-46,321,-46,1,5,B)}
    if(i===3){pen(u=>[-334+668*u,-175*sin(u*T)],140,9,B);rule(-344,0,344,0,1,B)}
    if(i===4){bow(0,0,249,PI,T,13,B);alpha(.5,()=>arc(0,0,249,0,PI,2,I))}
    if(i===5)face(0,790,-453,-396);
    if(i===6)at(0,0,-.082,()=>signature(1,B,1.28));
    if(i===7){
     const mark=E(147.604,147.991);
     dot(0,0,13,B);
     if(mark)alpha(.67,()=>{cross(0,0,32*mark,B);bow(0,0,112,PI,PI+mark*T,2.2,B)})
    }
   }));
   if(left)for(let z=-5;z<=5;z++)rule(42,68*z,710,68*z,1,'#9298b756')
  });
 }
 at(960-38*sin(q*PI),529,.096-.212*q,()=>{
   G.scale(zoom,zoom);
   for(let j=6;j>=1;j--){
    rect(-759-3*j,-411+7*j,1518+6*j,830,'#e0dbcb');
    rule(-759-3*j,419+7*j,759+3*j,419+7*j,2,'#8287a1')
   }
   scope(()=>{G.scale(-1,1);leaf(max(0,k-1),true)});
   leaf(turn>0?min(7,k+1):k);
   if(turn>0){
     rect(0,-415,max(1,740*fold+band*117),830,'#34345338');
     if(abs(fold)>.003)scope(()=>{
       G.transform(fold,-band*.149,0,1,0,0);
       leaf(k,fold<0);
       alpha(band*.31,()=>rect(0,-415,750,830,N))
     })
   }
   rule(0,-413,0,416,3,'#192b6095')
 })
}

function pressDetails(i,z){
 sheet(N);
 if(i===3){
   // The syllables cut into different details of the drawing. One continuous band.
   const x0=[0,543,1021,1342,1920],words=['EX','EC','U','TION'];
   for(let k=0;k<4;k++){
     let q=out((z-[0,.235,.485,.705][k])*6.6),x=x0[k]+6,w=x0[k+1]-x-6,sign=k%2?1:-1;
     let y=90+sign*(1-q)*261;
     clip(x,y,w,708,()=>{
      rect(x,y,w,708,'#1c3587');
      alpha(.15+.85*q,()=>{
        rect(x,y,w,708,P);
        at(x+w/2,y+354,0,()=>{
         if(k===0)face(2,1440,-461,-644);
         if(k===1)grip(139,-166,1530,-.2,3);
         if(k===2)cel('wings3',-1137,-791,2310,1540);
         if(k===3)at(0,0,-.73,()=>signature(1,B,5.3))
        });
      });
     });
     line(x,y+709,x+w,y+709,1,3,P);
     alpha(.18+.82*q,()=>big(words[k],x+w/2,946+42*(1-q),142,P,'center',w-44));
   }
 }else if(i===5){
   // Follow the grey point through the blank copy before the two pencils meet.
   const travel=.09+.84*cubic(range(z,.06,.79)),x=1920*travel;
   const bend=u=>594+45*sin(u*T+.46)+24*sin(u*T*2+.55)-52*u;
   rect(0,348,1920,376,K);
   for(let j of [-1,1]){
    line(-100,536+j*190,2030,536+j*190,1,4,L);
    for(let k=0;k<50;k++){
     let xx=k*40;
     rule(xx,536+j*184,xx,536+j*(k%5?175:158),1.5,I)
    }
   }
   alpha(.55,()=>pen(u=>[1920*u,bend(u)],180,1.8,I,8));
   pen(u=>[x*u,bend(travel*u)],max(8,ceil(travel*190)),17,P,12);
   const y=bend(travel),lift=out((z-.81)*6);
   at(x+86*lift,y-165*lift,-.23,()=>{
     G.scale(2.45,2.45);waitingPencil(0,0,-.43+.131*z,.25+lift*.72)
   });
   dot(x,y,11,P);loopWord(960,934,1640,187,z)
 }else if(i===7){
   // The single line left between the hands is pulled into a bank of hatch marks.
   let lift=out(z*2.05);
   at(926,557,-.102*lift,()=>{
    for(let j=-87;j<=87;j++){
      const p=out(2.22*z-.91*(abs(j)/87)-.2*rand(7+j));
      if(!p)continue;
      let xx=j*14.2,h=317+45*(rand(j+31)-.5),xOffset=247;
      alpha(.62+.37*rand(j+9),()=>pen(v=>{
        let m=mix(-1,1,v*p);
        return [xx-m*xOffset+1.5*sin(v*8+j),m*h+1.8*sin(v*16+j)]
      },52,14+6*rand(j+27),P,38+j));
    }
    if(z<.49)alpha(1-lift,()=>line(34,91,-179,18,1,10,P));
    alpha(out(z*6),()=>{
     rect(-1120,-168,2240,322,K);
     line(-1114,-142,1114,-142,lift,2.7,L);
     loopWord(0,79,1693,236,z,P);
     line(1114,126,-1114,126,lift,2.7,L)
    })
   });
 }else{
   // A narrowing corridor with an empty centre. Save the small back view for bar twelve.
   sheet(K);
   let cx=1510-550*cubic(sat(z*1.37)),cy=337+203*E(157.24,157.98);
   for(let k=0;k<12;k++){
    let d=(k+z*2)%12,r=pow(.807,d),x=mix(cx,960,r),y=mix(cy,540,r);
    at(x,y,(1-r)*.22*(1-z),()=>{
      block(-1093*r,-622*r,2186*r,1244*r,12*r,null,k%3?I:P,k%3?2:6);
      rule(-963*r,417*r,962*r,417*r,2,I)
    });
   }
   alpha(.26+.68*z,()=>dot(cx,cy,9,P));
   rect(0,825,1920,147,K);loopWord(960,937,1240,137,z)
 }
 edgeMarks(i,z)
}
