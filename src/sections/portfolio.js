import gsap from 'gsap';
import {ScrollTrigger} from 'gsap/ScrollTrigger';
import {$,$$,reduce,pad,fill} from '../utils/dom.js';
import {ASSETS,SITE,LINKS} from '../config.js';
import {state} from '../utils/state.js';

export default function init(){

const track=$('#track'),cols=['#d9b92e','#cfcfca','#161616','#bda7b2','#c94b2e'];
cols.forEach((c,i)=>{
  const d=document.createElement('article');
  d.className='wc';
  d.style.background=c;
  d.style.color=['#161616','#2b3a2f','#3a2f45'].includes(c)?'#eee':'#111';
  d.innerHTML=`<em>● Name / ${pad(i+1,2)}</em><strong>Project title</strong>`;
  fill(d,ASSETS.works[i],'Work '+(i+1));
  track.append(d)
});
const cards=[...track.children];
const tilt=()=>cards.forEach(c=>{
  const r=c.getBoundingClientRect(),x=(r.left+r.width/2-innerWidth*.45)/innerWidth;
  c.style.transform=`rotateY(${Math.max(-38,Math.min(38,-x*42))}deg) rotateX(8deg)`});
gsap.ticker.add(tilt);
if(!reduce){
  gsap.to(track,{x:()=>-(track.scrollWidth-innerWidth*.9),ease:'none',scrollTrigger:{trigger:'#wscene',start:'top top',end:()=>'+='+(track.scrollWidth-innerWidth*.9),pin:true,scrub:1,invalidateOnRefresh:true}});
}else{$('#wscene').style.overflowX='auto'}
}
