import gsap from 'gsap';
import {ScrollTrigger} from 'gsap/ScrollTrigger';
import {$,$$,reduce,pad,fill} from '../utils/dom.js';
import {ASSETS,SITE,LINKS} from '../config.js';
import {state} from '../utils/state.js';

export default function init(){

const rt=$('#rt'),rl=$('#rl');
for(let i=1;i<=14;i++)
  rt.insertAdjacentHTML('beforeend',`<span style="left:${i*6.6+.2}%">${i*100}</span>`);
for(let i=0;i<8;i++)
  rl.insertAdjacentHTML('beforeend',`<span style="top:${6+i*13}%"></span>`);
const rls=[...rl.children];

let mx=innerWidth/2,my=innerHeight*.4,bx=mx,by=my;
addEventListener('pointermove',e=>{
  mx=e.clientX;
  my=e.clientY
});
gsap.ticker.add(()=>{
  const m=Math.max(1,document.documentElement.scrollHeight-innerHeight);
  $('#hud').textContent=`X:${pad(mx,4)} Y:${pad(my,4)} P:${pad(scrollY/m*100,3)}% S:${state.sec}`;
  bx+=(mx-bx)*.08;by+=(my-by)*.08;
  document.documentElement.style.setProperty('--bx',bx+'px');
  document.documentElement.style.setProperty('--by',by+'px');
  $('#tt').style.transform=`translateX(${mx}px)`;$('#tl').style.transform=`translateY(${my}px)`;
  const base=Math.floor(scrollY/100);
  rls.forEach((s,i)=>s.textContent=(base+i+1)*100);
});
}
