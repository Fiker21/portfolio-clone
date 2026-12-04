import gsap from 'gsap';
import {ScrollTrigger} from 'gsap/ScrollTrigger';
import {$,$$,reduce,pad,fill} from '../utils/dom.js';
import {ASSETS,SITE,LINKS} from '../config.js';
import {state} from '../utils/state.js';

export default function init(){

const setTag=h=>$('#vtag').innerHTML=h;
$$('section').forEach(s=>ScrollTrigger.create({trigger:s,start:'top 50%',end:'bottom 50%',
  onToggle:t=>{if(!t.isActive)
    return;
    state.sec=s.id.toUpperCase();
    setTag(s.dataset.tag);
    $$('.sn a,.tn a,.mn a').forEach(a=>a.classList.toggle('on',a.getAttribute('href')==='#'+s.id))
  }}));
ScrollTrigger.create({
  trigger:'#hero',start:'top 50%',end:'bottom 50%',onToggle:t=>{document.body.classList.toggle('hero',t.isActive);if(t.isActive)setTag('')

  }});
ScrollTrigger.create({
  trigger:'#works',endTrigger:'#awards',start:'top 55%',end:'bottom 40%',onToggle:t=>{
  $('#plabel').textContent=t.isActive?'Showcase / 02':'Portrait / 01';
  fill($('#pcard'),t.isActive?ASSETS.showcase:ASSETS.portrait,t.isActive?'Showcase':'Portrait');
}});

const words=SITE.tagline;
let wi=0;
setInterval(()=>{wi=(wi+1)%words.length;
  $('#word').textContent=words[wi]},2400);

ScrollTrigger.create({
  trigger:'#hist',endTrigger:'#awards',start:'top 60%',end:'bottom 40%',toggleClass:{targets:document.body,className:'late'

  }});
ScrollTrigger.create({
  trigger:'#contact',start:'top 95%',toggleClass:{targets:document.body,className:'full'
    
  }});
}
