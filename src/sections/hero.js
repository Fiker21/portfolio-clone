import gsap from 'gsap';
import {ScrollTrigger} from 'gsap/ScrollTrigger';
import {$,$$,reduce,pad,fill} from '../utils/dom.js';
import {ASSETS,SITE,LINKS} from '../config.js';
import {state} from '../utils/state.js';

export default function init(){

if(!reduce){
  gsap.from('[data-s]',{yPercent:105,duration:1.1,stagger:.12,ease:'power4.out'});
  gsap.from('.ul path',{strokeDashoffset:1,strokeDasharray:1,duration:1.2,ease:'power2.out',delay:.3,scrollTrigger:{trigger:'.stm',start:'top 80%'}});
}
$$('.ul path').forEach(p=>{p.style.strokeDasharray=1});
if(!reduce){
  gsap.to('.hname',{scale:.5,x:'-6vw',y:'-14vh',opacity:0,transformOrigin:'0 100%',ease:'none',scrollTrigger:{trigger:'#hero',start:'top top',end:'bottom 30%',scrub:true}});
  gsap.to('.hbot',{opacity:0,y:60,ease:'none',scrollTrigger:{trigger:'#hero',start:'top top',end:'bottom 60%',scrub:true}});
  gsap.from('.stm h2',{yPercent:40,opacity:0,scrollTrigger:{trigger:'.stm',start:'top 80%',end:'top 35%',scrub:1}});
  gsap.from('.stm .cap',{x:-80,opacity:0,scrollTrigger:{trigger:'.stm .cap',start:'top 95%',end:'top 65%',scrub:1}});
  const stl=gsap.timeline({scrollTrigger:{trigger:'.stats',start:'top 88%',end:'bottom 25%',toggleActions:'play reverse play reverse'}});
  stl.from('.stat',{x:-90,opacity:0,stagger:.2,duration:.8,ease:'power3.out'});
  $$('.stat b').forEach((b,i)=>{const n=parseInt(b.textContent),o={v:0};b.textContent='0+';stl.to(o,{v:n,duration:1.5,ease:'power2.out',onUpdate:()=>{b.textContent=Math.round(o.v)+'+'}},i*.2)});
}
}
