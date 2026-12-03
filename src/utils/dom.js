export const $=s=>document.querySelector(s);
export const $$=s=>[...document.querySelectorAll(s)];
export const reduce=matchMedia('(prefers-reduced-motion:reduce)').matches;

export const fill=(el,url,label)=>
    {if(label)
    el.dataset.ph=label;el.style.backgroundImage=url?`url("${url}")`:'';
    el.classList.toggle('has-img',!!url);
    el.classList.toggle('ph',!url)
};
export const pad=(n,l)=>String(Math.max(0,Math.round(n))).padStart(l,'0');
