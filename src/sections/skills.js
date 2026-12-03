import gsap from 'gsap';
import {ScrollTrigger} from 'gsap/ScrollTrigger';
import {$,$$,reduce,pad,fill} from '../utils/dom.js';
import {ASSETS,SITE,LINKS} from '../config.js';
import {state} from '../utils/state.js';

export default function init(){

$$('.srow').forEach(r=>ScrollTrigger.create({trigger:r,start:'top 75%',end:'bottom 25%',onToggle:t=>r.classList.toggle('on',t.isActive)}));
if(!reduce){
  $$('.srow').forEach((r,i)=>gsap.from(r,{x:i%2?220:-220,scrollTrigger:{trigger:r,start:'top 95%',end:'top 55%',scrub:1}}));
}
}
