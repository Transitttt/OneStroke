'use strict';
// The two touches meet in the paper, while the pale pencil waits below the blue stroke.
function vibrationSheet(){
 const s=t-103.463943;
 const left=out((s+.018)/.68),right=out((s-.47)/.89);
 const pulseIn=E(103.88,104.23),res=E(105.72,106.34)*(1-E(107.31,107.83));
 const retreat=E(107.53,109.58),end=1-E(109.41,109.99);
 const pluck=E(103.67,104.19)*(1-E(104.193,104.55));
 const echo=E(104.38,104.875)*(1-E(104.875,105.33));
 const lX=511-436*(1-left)-647*retreat,rX=1422+463*(1-right)+675*retreat;
 const lY=467+61*pluck-115*(1-left)-172*retreat-101*res;
 const rY=467-60*echo+154*(1-right)+202*retreat+132*res;
 const gain=(.7+.3*attack)*(1+.93*res);
 const wave=(x,i)=>{
   const k=i-3,travel=(x-512)/901;
   let m=k*(21+18*res);
   for(let b=0;b<6;b++){
     const f=(t-104.183-b*.466)*1.257;
     const d=travel-(b%2?1-f:f);
     const z=Math.exp(-9.8*d*d),v=sin(17*d+2.9*b+.177*i);
     if(f>0)m+=z*v*97*gain*min(1,4.7*f)
   }
   m+=61*pluck*Math.exp(-((x-511)**2)/44700)-60*echo*Math.exp(-((x-1422)**2)/44700);
   return 467+m*(1-retreat)
 };
 alpha(end,()=>{
   for(let side of [-1,1]){
     let pull=side===-1?left:right;
     let center=side===-1?511:1422;
     // Indigo at the contact, faint graphite on the reverse face.
     let col=side===-1?B:'#53669e';
     let from=side<0?0:1920,to=mix(960,960+side*321,E(105.48,106.24));
     const q=side===1?out((s-.19)*1.28):out((s+.15)*1.04);
     if(q>0)for(let i=0;i<7;i++){
       alpha(i===3?.84:i%2?.39:.23,()=>{
        const fn=u=>{let x=mix(from,to,u*q);return [x,wave(x,i)]};
        pen(fn,107,i===3?5.5:2.4,col,i+55);
        if(q<.998)dot(...fn(1),i===3?7:3,col);
       })
     }
     alpha((.28+.33*res)*pull,()=>{
       for(let i=0;i<61;i++){
        let xx=from-side*(10+i*10.14),off=wave(xx,3);
        let h=(1.5+75*pow(abs(sin(.015*xx+2.81*s)),3))*(.33+.67*res)*(1-retreat);
        rule(xx,off-h,xx,off+h,i%5?1.5:3,col)
       }
     });
     const f=side===-1?104.15:104.87;
     for(let j=0;j<4;j++){
       let z=step(f+j*.14,f+1.68+j*.14);
       if(z>0&&z<1)alpha(.71*pow(1-z,1.25),()=>{
         let r=23+303*z;
         const cy=467+(side<0?60:-60);
         bow(center,cy,r,-1.49,4.75,3.8-j*.38,col,14+j);
         bow(center,cy,r+5,.9,3.4,2,col,j+4)
       })
     }
   }
   for(let i=0;i<7;i++){
     const k=E(105.04+i*.047,105.69+i*.047)*(1-E(109.12,109.75));
     if(k)for(let side of [-1,1])alpha(k*(.29+.32*res),()=>{
       const r=331+i*14.5,span=.51+.57*res+.31*sin(s*5+i*.14);
       const a=(side===1?0:PI)+.24*sin(s*3.22+i*.41);
       bow(960,467,r,a-span,a+span,i===0?4:1.65,side===1?'#6178ae':B,2+i);
     })
   }
   // A tilted first hand and the pale reply never close the space between them.
   if(left>0)alpha(.92*left,()=>{
     at(lX,lY,.277+.107*pluck+.08*res,()=>grip(0,0,1143,0,3));
     dot(lX,lY,6*pulseIn,N)
   });
   if(right>0)alpha((.37+.27*echo+.15*res)*right,()=>{
     at(rX,rY,-.152-.12*echo,()=>{
       G.scale(-1,1);grip(0,0,1100,0,3)
     });
     dot(rX,rY,6,'#526399')
   });
   // A travelling pressure wave bends down to the pencil.
   for(let side of [-1,1]){
     let set=E(105.67,106.35),fade=1-E(109.2,109.82);
     for(let j=0;j<4;j++){
       const u=step(105.71+j*.132,106.47+j*.132);
       const path=q=>{
          let h=q*u,v=1-h,rad=13*j;
          return [960+side*(v*v*430+2*v*h*(355+rad)+h*32),467+v*v*19+2*v*h*(331+rad)+h*h*(299+rad*.11)]
       };
       if(u)alpha((.42-.07*j)*set*fade,()=>pen(path,61,j?2:5,B,j+4))
     }
   }
 })
}


// Light falls across the desk, not across the chat bubble. The drawing on the glass
// is a passing reflection. It leaves the display before the sheet touches it.
function studioDesk(){
 const enter=E(194,195.8);
 sheet('#243261');
 if(!enter)return;
 alpha(enter,()=>{
   const shade=G.createLinearGradient(125,50,1770,1060);
   shade.addColorStop(0,'#53567b');shade.addColorStop(.61,'#1a285e');shade.addColorStop(1,'#0d193e');
   sheet(shade);
   for(let j=0;j<17;j++){
    let v=94+j*77;
    alpha(.13,()=>line(-25,v,1930,v-411,1,j%4?1.4:2.8,I))
   }
   // The uneven edges of older proofs remain visible to either side.
   for(let k=2;k>=0;k--)at(28+6*k,763+33*k,-.253+.033*k,()=>{
     rect(-137,-365,655,810,k?'#babcd1':'#e7e5de');
     rule(-137,-365,-137,450,2,K);rule(-137,-365,518,-365,1.5,I);
     if(!k){
       slots('#858ba8',-331,655,-137);
       for(let i=0;i<7;i++)alpha(.6,()=>bow(150,-21,158+9*i,2.51,5.39,i===0?5:1.4,B,71+i));
       for(let j=0;j<8;j++)line(-91,171+8*j,113,121+9*j,1,2.6,'#7882ae')
     }
   });
   const pickup=E(198.05,199.98);
   if(pickup<1)at(1844+331*pickup,4-231*pickup,1.734-.34*pickup,()=>{G.scale(.89,.89);waitingPencil(0,0,0,.45+pickup)});
   for(let j=6;j>=0;j--)block(187-4*j,42+4*j,1552+7*j,1016,49,'#06133210')
 })
}
let faintProfile;
function glassImage(){
 if(t<194 || t>199.703359)return;
 const reveal=E(194,195.62),gone=E(197.75,199.62);
 const a=reveal*(1-gone);
 if(a<.001)return;
 if(!faintProfile){
   const img=A.faces0;
   const cv=create(img.width,img.height),d=cv.getContext('2d');
   d.drawImage(img,0,0);
   d.globalCompositeOperation='destination-in';
   let g=d.createLinearGradient(0,0,0,img.height);
   for(let [pos,h] of [[0,0],[.09,0],[.34,.94],[.62,1],[.84,.12],[1,0]])g.addColorStop(pos,'rgba(0,0,0,'+h+')');
   d.fillStyle=g;d.fillRect(0,0,img.width,img.height);
   g=d.createLinearGradient(0,0,img.width,0);
   g.addColorStop(0,'#00000000');g.addColorStop(.25,'#000000ce');g.addColorStop(.84,'#000');
   d.fillStyle=g;d.fillRect(0,0,img.width,img.height);
   faintProfile=cv
 }
 clip(224,61,1471,937,()=>{
   const slide=E(194.14,199.46);
   const x=1598-86*slide,y=274+39*slide;
   alpha(a*.5,()=>at(x,y,0,()=>{
     G.scale(-1,1);G.drawImage(faintProfile,0,0,651,651)
   }));
   const band=G.createLinearGradient(392+990*slide,258,950+990*slide,552);
   for(let [pos,h] of [[0,0],[.31,.14],[.322,.43],[.65,.16],[.665,0],[.72,0],[.76,.22],[1,0]])band.addColorStop(pos,'rgba(255,255,255,'+h+')');
   alpha(a,()=>rect(224,61,1471,937,band))
 });
}
function reply(){
 if(t<194){replyScene();return}
 const closer=E(194,195.98),focus=E(196.24,198.61),back=E(199.29,201.9);
 const zoom=1+(.167*closer+.059*focus)*(1-back);
 at(960+(1-back)*(86*focus-46*closer),540+(1-back)*(80*closer-166*focus),0,()=>{
   G.scale(zoom,zoom);G.translate(-960,-540);replyScene()
 });
 if(t>=199.703359)overlayPaper()
}

// One moving leaf holds the entire landscape. The reply is below the leaf and stays put.
const shoreOutline='M-922 -465 H823 L927 -375 V464 H-922 Z';
const shoreMask=new Path2D(shoreOutline);
const ridgeSets=[
 [[0,0],[38,24],[70,30],[126,91],[171,72],[208,96],[241,87],[288,149],[311,137],[337,177],[364,179],[405,228],[433,202],[459,215],[496,182],[538,165],[587,211],[653,248]],
 [[0,0],[46,18],[64,15],[111,58],[168,32],[191,66],[244,58],[293,106],[332,85],[359,101],[413,142],[449,119],[516,174],[558,139],[613,138],[666,165]],
 [[0,0],[60,10],[113,36],[171,28],[203,43],[238,36],[300,73],[318,64],[355,102],[427,118],[518,86],[581,156],[650,118]]
];
function crest(set,d){
 let n=1;
 while(n<set.length-1&&set[n][0]<d)n++;
 const [x1,y1]=set[n-1],[x2,y2]=set[n];
 return mix(y1,y2,range(d,x1,x2))+(3.3*sin(.256*d)+2.6*sin(.43*d+2.6)+5.4*sin(.094*d)+1.4*sin(1.67*d))*min(1,d/58)
}
function pine(x,y,h,seed){
 at(x,y,.09*(rand(seed)-.5),()=>{
  pen(p=>[0,-p*h],12,h*.055,'#1c3875',seed);
  for(let i=0;i<7;i++)for(let d of [-1,1]){
    let u=(i+.5)/7,w=h*(.033+.163*u)*(.64+.44*rand(seed+i*7+d));
    let py=h*(-.96+.71*u);
    pen(p=>[d*p*w,py+h*.157*p*(1.34-.39*p)],6,h*(.03+.063*u),'#1a387b',seed+i)
  }
 })
}
function shoreRange(side,depth,amount){
 let k=depth,offset=side<0?[349,462,553][k]:[331,474,585][k];
 let ridge=ridgeSets[(side===-1?k:(k===0?1:k===1?0:2))];
 let span=931-offset,base=side<0?91:114;
 const pos=d=>[side*(d+offset),base-crest(ridge,d*(side<0?1:1.06))*(side<0?.85:1.03)*[1,.81,.62][k]-.011*(span-d)];
 const col=['#6b82bd','#3f5daa','#173b8b'][k];
 alpha(amount,()=>{
   const pts=Array.from({length:ceil(span/2)+1},(_,i)=>pos(i*2));
   const m=new Path2D();
   m.moveTo(...pts[0]);for(let v of pts)m.lineTo(...v);
   m.lineTo(side*940,base+3);m.lineTo(side*offset,base+3);m.closePath();
   G.fillStyle=['#dae1eb','#c1cce3','#899cc8'][k];G.fill(m);
   mask(m,()=>{
     for(let i=0;i<ceil(span/3);i++){
       let d=i*3,y=pos(d)[1],q=rand(52+i+17*k);
       const x=side*(d+offset),length=(base-y)*(.14+.66*q);
       const slope=.56+.21*sin(d*.031)+.15*cos(d*.073);
       alpha(.26+.4*q,()=>pen(a=>[x-side*(length*slope+5)*a+2*sin(5*a+d*.06),y-2+a*length],20,1.1+q*2.35,col,53+i));
       if(i%2===0)alpha(.73,()=>line(x,y,x+side*(.26*length+6),y+.64*length,1,2.4,P));
     }
     for(let j=0;j<45;j++){
       let px=side*(277+rand(j+89)*691),py=base-6-rand(j+32)*68;
       alpha(.53,()=>line(px,py,px+side*125,py-13,1,1.8,col))
     }
   });
   pen(u=>pos(u*span),ceil(span*.57),3.5+k*.64,col,51+k);
   alpha(.8,()=>pen(u=>{let [x,y]=pos(u*span);return [x,y-4+1.4*sin(55*u)]},ceil(span*.57),1.4,col,15+k));
   if(k===2)for(let j=0;j<54;j++){
     let d=(j+rand(j+85))*(span-53)/54+48;
     const [xx,yy]=pos(d),h=(11+38*rand(j+83))*min(1,d/158)*(.88+.42*sin(d*.041));
     if(sin(d*.073+side*4)>.29||rand(j+4)<.39)pine(xx,yy+3,h,37+j)
   }
 })
}
function cirrus(x,y,r,sign,opacity){
 at(x,y,0,()=>{
  G.scale(sign*r,r);
  alpha(opacity,()=>{
   for(let d=0;d<4;d++)alpha(d?.35:.76,()=>at(13*d,5.2*d,0,()=>{
     curve('M-228 18 Q-193 17 -163 11 Q-136 2 -126 3 Q-109 -17 -77 -9 C-55 -29 -23 -29 -10 -30 C25 -80 95 -65 104 -25 Q145 -29 164 4 L251 6',d?1.35:2.9,'#4563a4')
   }));
   for(let j=0;j<17;j++){
     let dx=-164+rand(j+33)*232,h=16+rand(j+49)*21;
     line(dx,h,dx+15+rand(j+24)*160,h-1,1,j%3?1.7:3.3,'#667ab2')
   }
   for(let k=0;k<41;k++){
     let a=rand(127+k),x=-34+3.31*k;
     line(x,6,x+13+a*7,-3-13*a-16*sin(k*PI/41),1,1.55,'#91a3c8')
   }
  })
 })
}
function gull(x,y,size,phase,ink){
 at(x,y,-.18+.09*sin(phase),()=>{
  G.scale(size,size);
  for(let side of [-1,1]){
    pen(u=>[side*43*u,-(21+11*sin(phase))*sin(1.93*u)+15*u*u-(side===1?3:0)*u],21,5.2,ink,side+17);
    pen(u=>[side*23*u,2-(9+4*sin(phase))*sin(2.18*u)],14,3,ink,side+3)
  }
 })
}
function seaLines(finish){
 let z=E(205.89,207.71),v=E(207.25,210.35);
 const y0=x=>103+.0137*x;
 // Short, broken strokes grow longer towards the viewer.
 for(let j=0;j<225;j++){
   let p=rand(j+124),h=24+p*p*284,k=rand(j+511);
   const x=(k-.5)*1848+(3+16*p)*sin(8.31*k+v*4.4)*(finish);
   const y=y0(x)+h;
   const size=(20+124*p)*(.35+.93*rand(j+777));
   let phi=rand(j+899)*T,w=1.55+1.96*p;
   let u=(.23+.48*rand(j*2+38))*(1-.48*p);
   alpha(u,()=>pen(a=>[x+size*(a-.5),y+1.7*sin(6*a+phi)+size*.016*a],13,w,'#284893',j+22))
 }
 if(!z)return;
 for(let j=0;j<59;j++){
    let p=(j+.32*rand(j+2))/59,y=121+285*p;
    let k=rand(j+348);
    let x=-7+(k-.5)*(93+109*p)+11*sin(p*23+4*v);
    let width=(20+rand(j+131)*126)*(.7+.73*p);
    alpha(z*(.81-.32*p+.14*sin(v*14+j)),()=>{
      pen(u=>[x+(u-.5)*width,y+1.45*sin(7*u+j)+2.3*u],16,2+rand(j)*4.6,j%4?'#dc8d56':'#fff7cc',j+34)
    })
 }
}
function shoreDrawing(){
 const start=E(199.85,202.89),contrast=E(205.86,207.39),settle=E(207.25,210.48);
 const quiet=.59*start+.34*contrast;
 if(!start)return;
 const light=G.createRadialGradient(-19,101,12,-28,98,517);
 light.addColorStop(0,'#ffb35eac');light.addColorStop(.46,'#ffce9263');light.addColorStop(1,'#fff5de00');
 alpha(contrast,()=>rect(-720,-461,1460,910,light));
 alpha(quiet,()=>{
  // The distant outlines are already on the viewer's tracing paper.
  cirrus(-610+17*settle,-163,.94,1,.74);
  cirrus(-356+21*settle,-242,.46,1,.51);
  cirrus(627+12*settle,-188,1.01,-1,.74);
  cirrus(496+22*settle,-99,.43,-1,.61);
  for(let i=0;i<3;i++)for(let side of [-1,1])shoreRange(side,i,.71+i*.12);
  seaLines(contrast);
  if(contrast>0){
    for(let j=0;j<39;j++){
      let a=PI+.22+2.71*(j/38),r=330+(j%4===0?36:21)+7*rand(j);
      let len=(15+rand(j+193)*46+(j%5===0?59:0))*contrast;
      alpha(.39+.27*rand(j),()=>line(r*cos(a),101+r*sin(a),(r+len)*cos(a),101+(r+len)*sin(a),1,j%4===0?4:2,'#bb8053'))
    }
  }
  alpha(E(203.05,204.88),()=>{
    let f=E(203.02,210.54);
    for(let i=0;i<3;i++){
      const x=475-i*91-201*f,y=-211+(i===1?-26:16)+i*18-140*f+13*sin(f*3.6+i);
      gull(x,y,[.87,.61,.51][i],f*9.2+.87*i,N);
    }
  })
 })
}

// A single viewer stroke. Retain the original four pressure intervals and small skip.
function horizonProgress(){
 const a=[205.724943,205.934943,206.164943,206.424943,206.65];
 return step(a[0],a[1])*.22+step(a[1],a[2])*.39+step(a[2],a[3])*.32+E(a[3],a[4])*.07
}
function horizonPoint(z){
 return [-878+1742*z,103+24*(z-.5)+3*cos(z*18)+1.4*sin(51*z)-12*Math.exp(-((z-.692)**2)/.00009)]
}
function viewerPencil(p){
 const approach=E(203.86,205.698),lift=E(206.65,207.117);
 if(!approach||lift>=1)return;
 const [px,py]=horizonPoint(p);
 let x=px-211*(1-approach)+410*lift,y=py+466*(1-approach)-52*lift;
 const a=1.03+.64*p+.12*(1-approach)+.135*lift;
 const gap=50*(1-approach)+74*lift;
 at(x+8+gap,y+8+gap*.71,a-.072,()=>{
   alpha(.16,()=>curve('M0 0L123 -27H834V28H123Z',1,'#242748',true))
 });
 at(x,y,a,()=>{
    curve('M0 0 L113 -26 H833 V26 H113Z',1,'#e7cdae',true);
    curve('M0 0 L113 -26 H833 V26 H113Z',1.9,'#494e71');
    curve('M0 0L108 7L115 25Z',1,'#b69b81',true);
    for(let j=0;j<12;j++){
     let d=(j-6)*3.6;
     line(43+19*rand(15+j),d*.38,118,d,1,1.17,'#8f7e78')
    }
    curve('M112 -25Q95 -22 110 -12Q97 -2 110 8Q99 18 117 25H833V-25Z',1,'#726d76',true);
    curve('M112 -25Q95 -22 110 -12H833V-25Z',1,'#ddd4bd',true);
    curve('M110 -12Q97 -2 110 8H833V-12Z',1,'#a9a5af',true);
    for(let j=0;j<11;j++)alpha(.38,()=>line(137+63*rand(j+3),-24+4.4*j,545,-24+4.4*j,1,1,'#ede3cf'));
    rule(119,-12,810,-12,2.1,'#ebe5d9');rule(119,9,811,9,1.8,'#cabebe');
    const load=E(205.667,205.758);
    curve('M0 0L31 -7Q36 -3 30 7Z',1,'#534558',true);
    alpha(load,()=>curve('M0 0L31 -7Q36 -3 30 7Z',1,O,true));
    for(let j=0;j<3;j++)line(228+j*9,-24,230+j*9,24,1,2.4,'#d8cec6')
 })
}
function overlayPaper(){
 const dr=E(199.703359,202.79),shift=E(207.25,208.46);
 const x=960+shift*48+362*(1-dr),y=540-12*shift+702*(1-dr);
 const tilt=-.021+.016*shift+.109*(1-dr);
 at(x+17*(1-dr),y+7+26*(1-dr),tilt,()=>{
   alpha(.16*(1-dr),()=>curve(shoreOutline,1,K,true))
 });
 at(x,y,tilt,()=>{
   const paper=.168+.132*dr;
   alpha(paper,()=>curve(shoreOutline,1,P,true));
   mask(shoreMask,()=>shoreDrawing());
   alpha(.61,()=>curve(shoreOutline,2.6,'#fff9e6'));
   slots('#53577866',-415,1844,-922);
   curve('M823 -465 L818 -374 L927 -375Z',1,'#eee4ceec',true);
   line(818,-374,825,-463,1,1.2,'#8f8b8a');
   const p=horizonProgress();
   if(p>0){
     pen(z=>horizonPoint(z*p),ceil(200*p),24,O,3);
     alpha(.74,()=>{for(let i=0;i<6;i++)pen(z=>{let [x,y]=horizonPoint(z*p);return [x,y+3.8*(i-2.5)+2*rand(z)]},ceil(136*p),1.6,i===3?'#ffd4a588':O,i,0)})
   }
   viewerPencil(p)
 })
}
