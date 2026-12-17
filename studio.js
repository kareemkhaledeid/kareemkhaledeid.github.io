
(() => {
  'use strict';
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const bar = document.createElement('div');
  bar.className = 'studio-progress'; bar.setAttribute('aria-hidden','true'); document.body.append(bar);
  let pending = false;
  function paint(){pending=false;const max=document.documentElement.scrollHeight-innerHeight;bar.style.transform='scaleX('+(max>0?Math.min(1,Math.max(0,scrollY/max)):0)+')';}
  function queue(){if(!pending){pending=true;requestAnimationFrame(paint);}}
  addEventListener('scroll',queue,{passive:true});addEventListener('resize',queue);queue();
  const photo=document.querySelector('.hero-photo');
  if(photo && matchMedia('(hover: hover) and (pointer: fine)').matches){
    photo.addEventListener('pointermove',e=>{if(reduced.matches)return;const r=photo.getBoundingClientRect();photo.style.setProperty('--light-x',((e.clientX-r.left)/r.width*100)+'%');photo.style.setProperty('--light-y',((e.clientY-r.top)/r.height*100)+'%');},{passive:true});
    photo.addEventListener('pointerleave',()=>{photo.style.removeProperty('--light-x');photo.style.removeProperty('--light-y');});
  }
  const groups=[...document.querySelectorAll('.archive-group[id]')];
  const archiveNav=document.querySelector('.archive-nav');
  if(groups.length && archiveNav){
    const filters=document.createElement('div');filters.className='archive-filter';filters.setAttribute('role','group');filters.setAttribute('aria-label','Filter archive by discipline');
    const status=document.createElement('p');status.className='archive-filter-status';status.setAttribute('role','status');
    const options=[['all','All work'],...groups.map(g=>[g.id,(archiveNav.querySelector('a[href="#'+g.id+'"]')?.textContent||g.querySelector('h2')?.textContent||g.id).trim()])];
    function select(id){groups.forEach(g=>{g.hidden=id!=='all'&&g.id!==id;});filters.querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.group===id)));status.textContent=id==='all'?groups.length+' disciplines shown':'Showing '+options.find(o=>o[0]===id)[1];queue();}
    options.forEach(([id,label])=>{const b=document.createElement('button');b.type='button';b.dataset.group=id;b.textContent=label;b.addEventListener('click',()=>select(id));filters.append(b);});
    filters.append(status);archiveNav.after(filters);select('all');
    function restore(){if(groups.some(g=>'#'+g.id===location.hash))select('all');}
    archiveNav.addEventListener('click',e=>{if(e.target.closest('a'))select('all');});addEventListener('hashchange',restore);restore();
  }
  const chapters=[...document.querySelectorAll('section.chapter[aria-labelledby]')];
  if(chapters.length>1){
    const nav=document.createElement('nav');nav.className='studio-chapters container';nav.setAttribute('aria-label','Case study chapters');
    chapters.forEach(section=>{const id=section.getAttribute('aria-labelledby'),heading=document.getElementById(id);if(!heading)return;const a=document.createElement('a');a.href='#'+id;a.textContent=heading.textContent.trim();nav.append(a);});
    chapters[0].before(nav);
  }
  const links=[...document.querySelectorAll('.nav-links a[href^="#"]')];
  if(links.length && 'IntersectionObserver' in window){
    const map=new Map(links.map(a=>[document.getElementById(a.hash.slice(1)),a]).filter(([el])=>el));
    const observer=new IntersectionObserver(entries=>{for(const e of entries)if(e.isIntersecting){links.forEach(a=>a.removeAttribute('aria-current'));map.get(e.target)?.setAttribute('aria-current','location');}}, {rootMargin:'-15% 0px -65% 0px'});
    map.forEach((_,el)=>observer.observe(el));
  }
})();
