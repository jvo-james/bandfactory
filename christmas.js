/* Small, accessible festive accents shared by every Band Factory page. */
(()=>{
  const boot=()=>{
    if(document.querySelector('.bf-christmas-banner'))return;
    const body=document.body;
    if(!body)return;
    body.classList.add('bf-christmas-season');
    const isAdmin=body.classList.contains('admin-body');
    const isLogin=/admin-login\.html$/i.test(location.pathname);
    const banner=document.createElement('div');
    banner.className='bf-christmas-banner';
    banner.setAttribute('role','region');
    banner.setAttribute('aria-label','Band Factory Christmas season');
    const message=isAdmin
      ? 'Festive storefront is live. Set your Christmas offers in Store Editor.'
      : isLogin
        ? 'Merry Christmas from Band Factory. The festive edit is here.'
        : 'Gift-worthy favourites, wrapped in Christmas magic.';
    banner.innerHTML=`<div class="bf-christmas-copy"><span class="bf-christmas-kicker">🎄 The Christmas Edit</span><span class="bf-christmas-message">${message}</span></div>${isAdmin?'<span class="bf-christmas-kicker">✨ Merry &amp; Bright</span>':'<a class="bf-christmas-cta" href="shop.html">Shop Christmas offers <span aria-hidden="true">↗</span></a>'}`;
    const lights=document.createElement('span');
    lights.className='bf-christmas-lights';
    lights.setAttribute('aria-hidden','true');
    banner.appendChild(lights);
    body.insertBefore(banner,body.firstChild);

    if(window.matchMedia?.('(prefers-reduced-motion: reduce)').matches)return;
    const layer=document.createElement('div');
    layer.className='bf-snow-layer';
    layer.setAttribute('aria-hidden','true');
    const flakes=['❄','✧','❅','·','❄','✦','❅','·','❄','✧','❅','·'];
    flakes.forEach((flake,index)=>{
      const span=document.createElement('span');
      span.className='bf-snowflake';
      span.textContent=flake;
      span.style.setProperty('--snow-left',`${(index*8.35+4)%100}%`);
      span.style.setProperty('--snow-size',`${10+(index%4)*3}px`);
      span.style.setProperty('--snow-opacity',`${.26+(index%4)*.12}`);
      span.style.setProperty('--snow-duration',`${17+(index%5)*4}s`);
      span.style.setProperty('--snow-delay',`${-(index*2.3)}s`);
      span.style.setProperty('--snow-drift',`${(index%2?1:-1)*(12+(index%3)*9)}px`);
      layer.appendChild(span);
    });
    body.appendChild(layer);
  };
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',boot,{once:true});
  else boot();
})();
