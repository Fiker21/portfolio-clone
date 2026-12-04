export const $=s=>document.querySelector(s);
export const $$=s=>[...document.querySelectorAll(s)];
export const reduce=matchMedia('(prefers-reduced-motion:reduce)').matches;

const VIDEO=/\.(mp4|webm|mov|m4v|ogv)(\?.*)?$/i;
const watcher=window.IntersectionObserver&&new window.IntersectionObserver(
    list=>list.forEach(
        e=>e.isIntersecting?e.target.play().catch(()=>{}):e.target.pause()),{threshold:.1});
export const fill=(el,url,label)=>{
  if(label)el.dataset.ph=label;
  el.querySelectorAll(':scope>video.slot-video').forEach(v=>v.remove());
  const vid=!!url&&VIDEO.test(url);
  el.style.backgroundImage=url&&!vid?`url("${url}")`:'';
  el.classList.toggle('has-img',!!url);
  el.classList.toggle('has-vid',vid);
  el.classList.toggle('ph',!url);
  if(!vid)
    return;
  const v=document.createElement('video');
  Object.assign(v,{src:url,muted:true,defaultMuted:true,loop:true,autoplay:true,playsInline:true,preload:'metadata'});
  v.className='slot-video';
  v.setAttribute('muted','');
  v.setAttribute('aria-hidden','true');
  el.prepend(v);
  if(watcher)
    watcher.observe(v);
else
     v.play().catch(()=>{});
};
export const pad=(n,l)=>String(Math.max(0,Math.round(n))).padStart(l,'0');