/* Band Factory seasonal storefront treatment. Admin stays completely untouched. */
(()=>{
  const boot=()=>{
    const body=document.body;
    if(!body||body.classList.contains('admin-body')||/admin(?:-login)?\.html$/i.test(location.pathname))return;
    if(body.classList.contains('bf-christmas-ready'))return;
    body.classList.add('bf-christmas-season','bf-christmas-ready');

    // Keep every storefront category menu in step with the admin's visible catalogue.
    const syncCategoryNavigation=async()=>{
      try{
        const categories=await window.BFCatalog?.loadCategories?.();
        if(!Array.isArray(categories))return;
        const visible=categories.filter(c=>c.visible!==false&&c.deleted!==true);
        const escapeMarkup=value=>String(value??'').replace(/[&<>"']/g,m=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#039;'}[m]));
        document.querySelectorAll('.shop-dropdown-menu').forEach(menu=>{
          menu.innerHTML=visible.map(c=>`<a href="${escapeMarkup(window.BFCatalog.categoryUrl(c))}" role="menuitem"><span>${escapeMarkup(c.name||'Collection')}</span><i aria-hidden="true">→</i></a>`).join('');
        });
        document.querySelectorAll('.category-switcher [data-cat]').forEach(link=>{
          const category=visible.find(c=>c.id===link.dataset.cat);
          link.hidden=!category;
        });
      }catch(error){console.warn('Category navigation could not be refreshed.',error);}
    };
    syncCategoryNavigation();

    // Remove any older injected campaign content that may remain in cached markup.
    document.querySelectorAll('.bf-xmas-shopping,.bf-holiday-shop').forEach(node=>node.remove());

    const bar=document.createElement('aside');
    bar.className='bf-christmas-banner';
    bar.setAttribute('role','region');
    bar.setAttribute('aria-label','Christmas at Band Factory');
    bar.innerHTML='<div class="bf-christmas-copy"><span class="bf-christmas-message">Christmas is here! Find something special for your loved ones.</span></div><a class="bf-christmas-cta" href="shop.html">Shop now <span aria-hidden="true">→</span></a>';
    body.insertBefore(bar,body.firstChild);

    // Fuller, soft snowfall across every storefront page. Decorative only and never blocks interaction.
    if(!window.matchMedia?.('(prefers-reduced-motion: reduce)').matches){
      const layer=document.createElement('div');
      layer.className='bf-snow-layer';layer.setAttribute('aria-hidden','true');
      const mobile=window.matchMedia?.('(max-width: 700px)').matches;
      const count=mobile?34:52;
      const flakes=['❄','❅','❆','❄','❅','❆','❄','❅','❆','❄'];
      for(let i=0;i<count;i++){
        const glyph=flakes[(i*7+i%3)%flakes.length];
        const flake=document.createElement('span');
        flake.className='bf-snowflake';
        flake.textContent=glyph;
        const spread=(i*37.7+11.3)%100;
        const layerOffset=(i%4)*.7;
        const size=6+(i%7)*1.55;
        const opacity=.38+(i%5)*.105;
        const duration=15+(i%9)*1.65;
        const delay=-((i*2.17+layerOffset)%duration);
        const drift=(i%2?1:-1)*(8+(i%6)*5);
        flake.style.setProperty('--snow-left',`${spread}%`);
        flake.style.setProperty('--snow-size',`${size.toFixed(1)}px`);
        flake.style.setProperty('--snow-opacity',`${Math.min(.92,opacity).toFixed(2)}`);
        flake.style.setProperty('--snow-duration',`${duration.toFixed(1)}s`);
        flake.style.setProperty('--snow-delay',`${delay.toFixed(1)}s`);
        flake.style.setProperty('--snow-drift',`${drift}px`);
        flake.style.setProperty('--snow-color',i%5===0?'#F4B6CA':(i%7===0?'#FADCE7':'#FFFFFF'));
        if(i%6===0)flake.classList.add('bf-snowflake-large');
        layer.appendChild(flake);
      }
      body.appendChild(layer);
    }

    // Hide the header while scrolling down, reveal it while scrolling up.
    const header=document.querySelector('.site-header');
    if(header){
      let lastY=Math.max(0,window.scrollY||0),scheduled=false;
      const update=()=>{
        const y=Math.max(0,window.scrollY||0),delta=y-lastY;
        if(document.body.classList.contains('menu-open'))header.classList.remove('bf-header-hidden');
        else if(y<130)header.classList.remove('bf-header-hidden');
        else if(delta>7)header.classList.add('bf-header-hidden');
        else if(delta<-5)header.classList.remove('bf-header-hidden');
        lastY=y;scheduled=false;
      };
      window.addEventListener('scroll',()=>{if(!scheduled){window.requestAnimationFrame(update);scheduled=true;}},{passive:true});
    }

    // Close the full-screen mobile menu when tapping outside the panel or navigating.
    const menu=document.querySelector('.mobile-menu');
    if(menu){
      menu.addEventListener('click',event=>{if(event.target===menu){menu.classList.remove('open');document.body.classList.remove('menu-open');document.querySelector('.mobile-toggle')?.setAttribute('aria-expanded','false');}});
    }
  };
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',boot,{once:true});else boot();
})();
