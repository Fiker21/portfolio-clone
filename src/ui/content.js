import {$,$$,fill} from '../utils/dom.js';
import {SITE,LINKS,ASSETS} from '../config.js';

export default function init(){
  $$('[data-first]').forEach(e=>e.textContent=SITE.firstName);
  $$('[data-last]').forEach(e=>e.textContent=SITE.lastName);
  $$('[data-city]').forEach(e=>e.textContent=SITE.city);
  $$('[data-bio]').forEach(e=>e.innerHTML=`${SITE.role}<br>${SITE.skills}`);

  $$('[data-link]').forEach(a=>{
    const url=LINKS[a.dataset.link]||'#';a.href=url;
    if(/^https?:/.test(url)){
      a.target='_blank';
      a.rel='noopener'
    }
  });
  $$('a[href^="mailto:"]').forEach(a=>{
    a.href='mailto:'+SITE.email;
    const t=[...a.childNodes].find(n=>n.nodeType===3&&n.textContent.trim());
    if(t)t.textContent=SITE.email;
  });

  $$('.pimg').forEach(e=>fill(e,ASSETS.portrait,e.dataset.ph||'Portrait'));

  const video=(src,id,css)=>{
    const v=document.createElement('video');
    Object.assign(v,{src,muted:true,loop:true,autoplay:true,playsInline:true});
    v.id=id;
    v.setAttribute('aria-hidden','true');
    if(css)
      v.style.cssText=css;
    document.body.append(v);
    v.play&&v.play().catch(()=>{});
  };
  if(ASSETS.cityVideo){
    video(ASSETS.cityVideo,'cityv');
    $('#city').style.display='none'}
  if(ASSETS.noiseVideo)
    video(ASSETS.noiseVideo,'noisev','position:fixed;inset:0;width:100%;height:100%;object-fit:cover;opacity:.12;mix-blend-mode:screen;pointer-events:none;z-index:69');
  document.body.classList.toggle('city-full',!!ASSETS.cityFull||matchMedia('(hover:none)').matches);
}
