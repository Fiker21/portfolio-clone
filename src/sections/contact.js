import gsap from 'gsap';
import {ScrollTrigger} from 'gsap/ScrollTrigger';
import {$,reduce,fill} from '../utils/dom.js';
import {ASSETS,SITE,LINKS} from '../config.js';
import {state} from '../utils/state.js';

export default function init(){
 
  const wall=$('#tiles'),zone=$('#wall'),imgs=ASSETS.contact.filter(Boolean);
  for(let i=0;i<15;i++){
    const t=document.createElement('i');
    t.style.background=`hsl(${(i*47)%360} 55% ${32+(i%3)*9}%)`;
    fill(t,imgs.length?imgs[i%imgs.length]:'',`Image ${String(i+1).padStart(2,'0')}`);
    wall.append(t);
  }

  let dx=0,dy=0,sx=0,sy=0,on=false;
  zone.addEventListener('pointerdown',e=>{on=true;sx=e.clientX-dx;sy=e.clientY-dy});
  addEventListener('pointermove',e=>{
    if(!on)
      return;
    dx=e.clientX-sx;
    dy=e.clientY-sy;
    gsap.to('#tiles i',{x:dx*.2,y:dy*.2,duration:.4,overwrite:true

    })});
  addEventListener('pointerup',()=>{
    if(!on)
      return;
    on=false;
    dx=dy=0;
    gsap.to('#tiles i',{x:0,y:0,duration:.9,ease:'elastic.out(1,.5)'
      
    })});
  $('#up').addEventListener('click',()=>state.lenis?state.lenis.scrollTo(0):scrollTo({top:0}));

  if(!reduce){
    gsap.from('#tiles i',{scale:.3,opacity:0,y:140,rotation:()=>gsap.utils.random(-30,30),stagger:{each:.05,from:'random'},scrollTrigger:{trigger:'#wall',start:'top 90%',end:'top 10%',scrub:1}});
    gsap.from('#wall .mid',{scale:.85,opacity:0,scrollTrigger:{trigger:'#wall',start:'top 60%',end:'top 5%',scrub:1}});
  }
}
