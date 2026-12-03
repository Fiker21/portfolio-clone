import gsap from 'gsap';
import {ScrollTrigger} from 'gsap/ScrollTrigger';
import {$,$$,reduce,pad,fill} from '../utils/dom.js';
import {ASSETS,SITE,LINKS} from '../config.js';
import {state} from '../utils/state.js';

export default function init(){
$$('.sl2').forEach((e,i)=>fill(e,ASSETS.slides[i],'Slide '+(i+1)));

const sl=$('#sl');
if(!reduce){
  sl.style.overflow='hidden';
  const dist=()=>Math.max(0,sl.scrollWidth-sl.clientWidth);
  gsap.to(sl.children,{x:()=>-dist(),ease:'none',scrollTrigger:{trigger:'#hist',start:'top top',end:()=>'+='+dist(),pin:true,scrub:1,invalidateOnRefresh:true,onUpdate:s=>{$('#cnt').textContent='0'+(1+Math.round(s.progress*4))+' / 05'}}})}
else
   sl.addEventListener('scroll',()=>{const i=Math.round(sl.scrollLeft/(sl.children[0].offsetWidth+16));
  $('#cnt').textContent='0'+Math.min(5,i+1)+' / 05'});
if(!reduce){
  gsap.from('#exp h2',{xPercent:-30,opacity:0,scrollTrigger:{trigger:'#exp',start:'top 70%',end:'top 20%',scrub:1}});
  gsap.from('#exp .row,#exp .meta',{y:80,opacity:0,stagger:.2,scrollTrigger:{trigger:'#exp .row',start:'top 95%',end:'top 55%',scrub:1}});
}
}
