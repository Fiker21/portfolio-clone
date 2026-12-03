import gsap from 'gsap';
import {ScrollTrigger} from 'gsap/ScrollTrigger';
import {$,$$,reduce,pad,fill} from '../utils/dom.js';
import {ASSETS,SITE,LINKS} from '../config.js';
import {state} from '../utils/state.js';

export default function init(){

const city=$('#city'),cx=city.getContext('2d'),stat=document.createElement('canvas');
let CW,CH,HZ,VX,RWN,veh=[],xcars=[];
const rnd=(s=>()=>(s=(s*16807)%2147483647)/2147483647)(11);
const RS=s=>RWN*s,YS=s=>HZ+(CH-HZ)*s;
const rr=(x,y,w,h,r)=>{cx.beginPath();
  cx.roundRect?cx.roundRect(x,y,w,h,r):cx.rect(x,y,w,h)};
const poly=(c,p,f)=>{c.beginPath();
  p.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y));
  c.closePath();
  c.fillStyle=f;
  c.fill()
};
const glow=(x,y,r,col)=>{const g=cx.createRadialGradient(x,y,0,x,y,r);
  g.addColorStop(0,col);
  g.addColorStop(1,'rgba(0,0,0,0)');
  cx.fillStyle=g;
  cx.fillRect(x-r,y-r,r*2,r*2)
};
function buildCity(){
  CW=city.width=stat.width=innerWidth;
  CH=city.height=stat.height=innerHeight;
  HZ=CH*.42;
  VX=CW*.5;
  RWN=CW*.3;
  const s=stat.getContext('2d');
  let g=s.createLinearGradient(0,0,0,HZ+30);
  g.addColorStop(0,'#03040a');
  g.addColorStop(.65,'#10162a');
  g.addColorStop(1,'#5a3322');
  s.fillStyle=g;s.fillRect(0,0,CW,CH);
  s.filter='blur(1.6px)';
  for(let x=-20;x<CW+20;){
    const w=30+rnd()*70,h=40+rnd()*200;
    s.fillStyle=`hsl(225 25% ${5+rnd()*5}%)`;
    s.fillRect(x,HZ-h,w,h+6);
    for(let k=0;k<h*w/200;k++){
      s.fillStyle=rnd()>.25?`rgba(255,${180+rnd()*50|0},110,${.25+rnd()*.6})`:'rgba(150,190,255,.5)';
      s.fillRect(x+3+rnd()*(w-7),HZ-h+3+rnd()*(h-8),2,3)
    }
    x+=w+rnd()*8
  }
  s.filter='none';
  s.fillStyle='#07080b';
  s.fillRect(0,HZ,CW,CH-HZ);
  const K=17,sk=i=>1.2/(1+.55*i),H=q=>CH*1.15*q,fx=(sg,q)=>VX+sg*RWN*1.32*q;
  for(const sg of[-1,1])
    for(let i=K-1;i>=0;i--){
    const sa=sk(i),sb=sk(i+1);
    if(sa>.28&&sb<.38)
      continue;
    poly(s,[[fx(sg,sa),YS(sa)],[fx(sg,sb),YS(sb)],[fx(sg,sb),YS(sb)-H(sb)],[fx(sg,sa),YS(sa)-H(sa)]],`hsl(${215+rnd()*30} 14% ${6+rnd()*7}%)`);
    for(let j=0;j<2;j++){
      const d0=sb+(sa-sb)*(j*.5+.12),d1=sb+(sa-sb)*(j*.5+.4);
      for(let f=.06;
        f<.96;
        f+=.09){
          if(rnd()<.45)
            continue;
          const f1=f+.05;
        poly(s,[[fx(sg,d0),YS(d0)-f*H(d0)],[fx(sg,d1),YS(d1)-f*H(d1)],[fx(sg,d1),YS(d1)-f1*H(d1)],[fx(sg,d0),YS(d0)-f1*H(d0)]],
          rnd()>.2?`rgba(255,${190+rnd()*40|0},120,${.35+rnd()*.55})`:'rgba(150,190,255,.55)'
        )}}}
  s.fillStyle='#0a0b10';
  s.fillRect(0,YS(.28),CW,YS(.38)-YS(.28));
  g=s.createLinearGradient(0,HZ,0,CH);
  g.addColorStop(0,'#2a1a12');
  g.addColorStop(.25,'#0d0e14');
  g.addColorStop(1,'#050609');
  poly(s,[[VX-RS(.02),YS(.02)],[VX+RS(.02),YS(.02)],[VX+RS(1.3),YS(1.3)],[VX-RS(1.3),YS(1.3)]],g);
  for(let i=0;i<34;i++){
    const a=1.25/(1+.32*i),b=1.25/(1+.32*(i+.55)),wa=CW*.004*a,wb=CW*.004*b;
    poly(s,[[VX-wa,YS(a)],[VX+wa,YS(a)],[VX+wb,YS(b)],[VX-wb,YS(b)]],'rgba(255,240,200,.38)'
  )}
  for(const sg of[-.93,.93])
    poly(s,[[VX+sg*RS(.03)-1,YS(.03)],[VX+sg*RS(1.3)-4,YS(1.3)],[VX+sg*RS(1.3)+4,YS(1.3)],[VX+sg*RS(.03)+1,YS(.03)]],'rgba(255,255,255,.12)');
  s.globalCompositeOperation='lighter';
  for(let i=1;i<14;i++){
    const a=1.2/(1+.7*i);
    for(const sg of[-1,1]){
    const x=VX+sg*RWN*1.12*a,y=YS(a)-CH*.34*a,r=CH*.2*a;
    let l=s.createRadialGradient(x,y,0,x,y,r);
    l.addColorStop(0,'rgba(255,190,110,.3)');
    l.addColorStop(1,'rgba(255,150,70,0)');
    s.fillStyle=l;
    s.fillRect(x-r,y-r,2*r,2*r);
    l=s.createLinearGradient(0,YS(a),0,YS(a)+CH*.3*a);
    l.addColorStop(0,'rgba(255,190,110,.09)');
    l.addColorStop(1,'rgba(0,0,0,0)');
    s.fillStyle=l;
    s.fillRect(VX+sg*RS(a)*.75-CH*.012*a,YS(a),CH*.024*a,CH*.3*a)
  }}
  for(let i=0;i<26;i++){
    s.fillStyle=`rgba(${rnd()>.5?'255,180,100':'255,60,40'},${.05+rnd()*.09})`;
    s.beginPath();
    s.arc(rnd()*CW,HZ-CH*.05+rnd()*CH*.55,6+rnd()*20,0,7);
    s.fill()
  }
  s.globalCompositeOperation='source-over';
  g=s.createRadialGradient(VX,HZ+CH*.1,CH*.2,VX,HZ+CH*.1,CW*.75);
  g.addColorStop(0,'rgba(0,0,0,0)');
  g.addColorStop(1,'rgba(0,0,0,.65)');
  s.fillStyle=g;
  s.fillRect(0,0,CW,CH);
  veh=[];
  for(let i=0;i<14;i++){
    const on=i%2===0;
    veh.push({on,L:on?-.55-rnd()*.1:.5+rnd()*.12,s:.06+rnd()*1.05,sp:.16+rnd()*.14,big:rnd()>.82,hue:rnd()

    })}
  xcars=[0,1,2,3].map(i=>({
    x:rnd()*CW,d:i%2?1:-1,sp:180+rnd()*160,big:rnd()>.6
  }));
}
function stepCars(dt){
  for(const v of veh){
    v.s*=v.on?1+v.sp*dt:1-v.sp*dt*.8;
    if(v.on&&v.s>1.25){
      v.s=.05;
      v.sp=.16+rnd()*.14
    }
    else if
    (!v.on&&v.s<.04)
    v.s=1.1
  }
  for(const c of xcars){
    c.x+=c.d*c.sp*dt;
    if(c.d>0&&c.x>CW+200)
      c.x=-200;
    if(c.d<0&&c.x<-200)
      c.x=CW+200
    }
}
function drawCity(){
  cx.globalCompositeOperation='source-over';
  cx.drawImage(stat,0,0);
  for(const v of[...veh].sort((a,b)=>a.s-b.s)){
    const s=v.s,x=VX+v.L*RS(s),y=YS(s),w=CW*.075*s*(v.big?1.3:1),h=w*.6;
    cx.globalCompositeOperation='source-over';
    cx.fillStyle='#07080c';rr(x-w/2,y-h,w,h,w*.14);
    cx.fill();
    cx.fillStyle=`hsl(${v.hue*360|0} 10% 12%)`;
    rr(x-w*.38,y-h*1.3,w*.76,h*.55,w*.12);
    cx.fill();
    cx.fillStyle='rgba(140,160,210,.10)';
    cx.fillRect(x-w*.3,y-h*1.22,w*.6,h*.22);
    cx.globalCompositeOperation='lighter';
    const col=v.on?'rgba(255,240,205,.95)':'rgba(255,38,22,.95)',lx=w*.36,ly=y-h*.5;
    for(const sg of[-1,1]){
      glow(x+sg*lx,ly,w*(v.on?.9:.6),v.on?'rgba(255,225,170,.5)':'rgba(255,40,20,.45)');
      cx.fillStyle=col;
      cx.fillRect(x+sg*lx-w*.07,ly-w*.035,w*.14,w*.07);
      let rg=cx.createLinearGradient(0,y,0,y+h*1.6);
      rg.addColorStop(0,v.on?'rgba(255,225,170,.35)':'rgba(255,40,20,.3)');
      rg.addColorStop(1,'rgba(0,0,0,0)');
      cx.fillStyle=rg;
      cx.fillRect(x+sg*lx-w*.05,y,w*.1,h*1.6);
      const s2=v.on?s*.72:s*1.35,x2=VX+v.L*RS(s2),y2=YS(s2)-h*(s2/s)*.5,l2=w*(s2/s)*.36;
      const tg=cx.createLinearGradient(x+sg*lx,ly,x2+sg*l2,y2);
      tg.addColorStop(0,col.replace('.95','.45'));
      tg.addColorStop(1,'rgba(0,0,0,0)');
      cx.strokeStyle=tg;
      cx.lineWidth=Math.max(1,w*.05);
      cx.beginPath();
      cx.moveTo(x+sg*lx,ly);
      cx.lineTo(x2+sg*l2,y2);
      cx.stroke()
    }
  }
  const yc=YS(.33),WH='rgba(255,240,205,.9)',RD='rgba(255,38,22,.9)';
  for(const c of xcars){
    const L=CW*.05*(c.big?1.45:1),h=L*.36;
    cx.globalCompositeOperation='source-over';
    cx.fillStyle='#07080c';
    rr(c.x-L/2,yc-h,L,h,h*.3);cx.fill();
    cx.fillStyle='rgba(120,140,190,.12)';
    cx.fillRect(c.x-L*.25,yc-h*.95,L*.5,h*.32);
    cx.globalCompositeOperation='lighter';
    [[c.d,WH],[-c.d,RD]].forEach(([sd,cl])=>{
      const px=c.x+sd*L/2;
      glow(px,yc-h*.45,L*.35,cl.replace('.9','.4'));
      cx.fillStyle=cl;
      cx.fillRect(px-3,yc-h*.55,6,h*.2)
    });
    const bx=c.x-c.d*L/2,ex=c.x-c.d*(L/2+L*1.4),tg=cx.createLinearGradient(bx,0,ex,0);
    tg.addColorStop(0,'rgba(255,38,22,.4)');
    tg.addColorStop(1,'rgba(0,0,0,0)');
    cx.fillStyle=tg;
    cx.fillRect(Math.min(bx,ex),yc-h*.55,L*1.4,h*.2)}
  cx.globalCompositeOperation='source-over';
}
buildCity();
addEventListener('resize',buildCity);
let lastT=performance.now();
gsap.ticker.add(()=>{
  const n=performance.now(),dt=Math.min(.05,(n-lastT)/1000);
  lastT=n;
  stepCars(reduce?0:dt);
  drawCity()
});
}
