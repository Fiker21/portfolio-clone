import gsap from 'gsap';
import {ScrollTrigger} from 'gsap/ScrollTrigger';
import {$,reduce,fill} from '../utils/dom.js';
import {ASSETS} from '../config.js';

const AWARDS=[['Theme of the day','#1c2b55'],['Theme of the day','#233a7a'],['Site of the day','#241f19'],['Honorable mention','#141414'],['Special kudos','#5b3a2e'],
              ['UI award','#3a5a3a'],['UX award','#6b2f2f'],['Innovation','#2f4f5e'],['Nominee','#4a3a63'],['Site of the month','#5e5320']];
const STEP=36;   

export default function init(){
  const fan=document.createElement('div');
  fan.className='fan';
  const wheel=document.createElement('div');
  wheel.className='wheel';
  AWARDS.forEach(([title,color],i)=>{
    const e=document.createElement('i');
    e.textContent=title;
    e.style.background=color;
    e.style.setProperty('--a',`${(i-2)*STEP}deg`);
    fill(e,ASSETS.awards[i],`Award ${i+1}`);
    wheel.append(e);
  });
  fan.append(wheel);
  fan.insertAdjacentHTML('beforeend','<span class="scr fan-label">Awards ↗</span>');
  $('#awards').append(fan);

    const phone=matchMedia('(max-width:700px)').matches;  
  if(!reduce){
    gsap.from('.aw h2',{x:-120,opacity:0,scrollTrigger:{
      trigger:'.aw h2',start:'top 90%',end:'top 50%',scrub:1
    }});
    gsap.from('.cols a',{x:-40,opacity:0,stagger:.05,scrollTrigger:{
      trigger:'.cols',start:'top 90%',end:'top 45%',scrub:1
    }});
    if(!phone){
      gsap.from(wheel,{
        y:'45vh',ease:'none',scrollTrigger:{
          trigger:fan,start:'top 100%',end:'top 15%',scrub:1
        }});
      gsap.from('.fan i',{
        opacity:0,stagger:.05,scrollTrigger:{
          trigger:fan,start:'top 95%',end:'top 30%',scrub:1
        }});
      gsap.fromTo(wheel,{
        rotation:0
      },
      {
        rotation:-180,ease:'none',scrollTrigger:{
          trigger:fan,start:'top top',end:'+=150%',pin:true,scrub:1,anticipatePin:1
        }});
    }
  }
}
