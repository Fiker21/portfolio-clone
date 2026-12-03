import gsap from 'gsap';
import {ScrollTrigger} from 'gsap/ScrollTrigger';
import {$,$$,reduce,pad,fill} from '../utils/dom.js';
import {ASSETS,SITE,LINKS} from '../config.js';
import {state} from '../utils/state.js';

export default function init(){

const g=$('#grain'),ctx=g.getContext('2d');
g.width=g.height=160;
let f=0;
gsap.ticker.add(()=>{
  if(reduce||f++%3)
  return;
const d=ctx.createImageData(160,160);
  for(let i=0;i<d.data.length;i+=4){
    d.data[i]=d.data[i+1]=d.data[i+2]=Math.random()*255;d.data[i+3]=255}ctx.putImageData(d,0,0)
  });
}
