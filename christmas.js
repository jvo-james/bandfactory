/* Band Factory seasonal storefront treatment. Admin remains untouched. */
(()=>{
  const boot=()=>{
    const body=document.body;
    if(!body||body.classList.contains('admin-body')||/admin(?:-login)?\.html$/i.test(location.pathname))return;
    if(body.classList.contains('bf-christmas-ready'))return;
    body.classList.add('bf-christmas-season','bf-christmas-ready');

    // Keep public category navigation aligned with the admin-visible catalogue.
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
          link.hidden=!visible.some(c=>c.id===link.dataset.cat);
        });
      }catch(error){console.warn('Category navigation could not be refreshed.',error);}
    };
    syncCategoryNavigation();

    // Remove stale injected shopping modules from older Christmas versions.
    document.querySelectorAll('.bf-xmas-shopping,.bf-holiday-shop').forEach(node=>node.remove());

    const bar=document.createElement('aside');
    bar.className='bf-christmas-banner';
    bar.setAttribute('role','region');
    bar.setAttribute('aria-label','Christmas at Band Factory');
    bar.innerHTML='<div class="bf-christmas-copy"><span class="bf-christmas-message">Christmas is here! Find something special for your loved ones.</span></div><a class="bf-christmas-cta" href="shop.html">Shop now <span aria-hidden="true">→</span></a>';
    body.insertBefore(bar,body.firstChild);

    // Keep the existing natural snowfall and reduced-motion support.
    if(!window.matchMedia?.('(prefers-reduced-motion: reduce)').matches){
      const layer=document.createElement('div');
      layer.className='bf-snow-layer';
      layer.setAttribute('aria-hidden','true');
      const count=window.matchMedia?.('(max-width: 700px)').matches?46:76;
      for(let i=0;i<count;i++){
        const flake=document.createElement('span');
        flake.className='bf-snowflake';
        const spread=(i*37.7+11.3)%100;
        const size=1.8+(i%9)*.68;
        const opacity=.34+(i%6)*.085;
        const duration=13+(i%11)*1.55;
        const delay=-((i*2.31+(i%4)*.8)%duration);
        const drift=(i%2?1:-1)*(7+(i%7)*4.2);
        flake.style.setProperty('--snow-left',`${spread.toFixed(2)}%`);
        flake.style.setProperty('--snow-size',`${size.toFixed(2)}px`);
        flake.style.setProperty('--snow-opacity',`${Math.min(.86,opacity).toFixed(2)}`);
        flake.style.setProperty('--snow-duration',`${duration.toFixed(2)}s`);
        flake.style.setProperty('--snow-delay',`${delay.toFixed(2)}s`);
        flake.style.setProperty('--snow-drift',`${drift.toFixed(1)}px`);
        if(i%9===0)flake.classList.add('bf-snowflake-large');
        if(i%3===0)flake.classList.add('bf-snowflake-soft');
        layer.appendChild(flake);
      }
      body.appendChild(layer);
    }

    // Existing scroll behavior: hide on down, reveal on up.
    const header=document.querySelector('.site-header');
    if(header){
      let lastY=Math.max(0,window.scrollY||0),scheduled=false;
      const update=()=>{
        const y=Math.max(0,window.scrollY||0),delta=y-lastY;
        if(document.body.classList.contains('menu-open')||y<130)header.classList.remove('bf-header-hidden');
        else if(delta>7)header.classList.add('bf-header-hidden');
        else if(delta<-5)header.classList.remove('bf-header-hidden');
        lastY=y;scheduled=false;
      };
      window.addEventListener('scroll',()=>{if(!scheduled){window.requestAnimationFrame(update);scheduled=true;}},{passive:true});
    }

    const menu=document.querySelector('.mobile-menu');
    if(menu){
      menu.addEventListener('click',event=>{
        if(event.target===menu){
          menu.classList.remove('open');body.classList.remove('menu-open');
          document.querySelector('.mobile-toggle')?.setAttribute('aria-expanded','false');
        }
      });
    }

    // Authentic seasonal assets selected from Pixabay. No stock thumbnails are
    // cropped into fake icons; images are used as complete photos/cutouts.
    const assets={
      garland:'https://cdn.pixabay.com/photo/2018/12/23/13/59/christmas-garland-3891232_1280.jpg',
      bells:'https://cdn.pixabay.com/photo/2019/12/15/16/58/bells-4697562_1280.jpg',
      holly:'https://cdn.pixabay.com/photo/2021/12/04/10/44/holly-6844951_1280.jpg',
      tree:'https://cdn.pixabay.com/photo/2020/12/07/08/29/christmas-5810921_1280.png',
      redBauble:'https://cdn.pixabay.com/photo/2022/12/17/22/02/christmas-7662441_1280.jpg',
      goldBauble:'https://cdn.pixabay.com/photo/2019/12/06/19/08/christmas-4678027_1280.jpg',
      santaHat:'https://cdn.pixabay.com/photo/2016/12/09/21/41/santa-hat-1896083_1280.jpg'
    };
    const photo=(className,src,loading='lazy')=>{
      const img=document.createElement('img');
      img.className=className;img.src=src;img.alt='';img.setAttribute('aria-hidden','true');
      img.decoding='async';img.loading=loading;img.draggable=false;
      return img;
    };

    // Real pine garland details frame the outer header corners without covering navigation.
    if(header&&!header.querySelector('.bf-real-garland-corner')){
      header.append(photo('bf-real-garland-corner bf-real-garland-left',assets.garland,'eager'));
      header.append(photo('bf-real-garland-corner bf-real-garland-right',assets.garland,'eager'));
    }

    // Two full photographic bauble crops hang from the announcement strip.
    if(!bar.querySelector('.bf-photo-bauble')){
      [
        {src:assets.goldBauble,tone:'is-gold',side:'13%'},
        {src:assets.redBauble,tone:'is-rose',side:'82%'}
      ].forEach(item=>{
        const ornament=document.createElement('span');
        ornament.className=`bf-photo-bauble ${item.tone}`;
        ornament.style.left=item.side;
        ornament.setAttribute('aria-hidden','true');
        ornament.append(photo('',item.src,'eager'));
        bar.append(ornament);
      });
      const bell=document.createElement('button');
      bell.type='button';bell.className='bf-real-bell-trigger';
      bell.setAttribute('aria-label','Play a Christmas bell chime');
      bell.title='Play a Christmas chime';
      bell.append(photo('',assets.bells,'eager'));
      bar.append(bell);
      bell.addEventListener('click',()=>{
        bell.classList.remove('is-jingling');void bell.offsetWidth;bell.classList.add('is-jingling');
        window.setTimeout(()=>bell.classList.remove('is-jingling'),800);
        try{
          const AudioContextClass=window.AudioContext||window.webkitAudioContext;
          if(!AudioContextClass)return;
          const ctx=new AudioContextClass(),now=ctx.currentTime;
          [1760,2217,1976,2637].forEach((frequency,index)=>{
            const osc=ctx.createOscillator(),gain=ctx.createGain(),start=now+index*.12;
            osc.type='sine';osc.frequency.setValueAtTime(frequency,start);
            gain.gain.setValueAtTime(.0001,start);
            gain.gain.exponentialRampToValueAtTime(.038,start+.014);
            gain.gain.exponentialRampToValueAtTime(.0001,start+.40);
            osc.connect(gain);gain.connect(ctx.destination);osc.start(start);osc.stop(start+.43);
          });
          window.setTimeout(()=>ctx.close().catch(()=>{}),1000);
        }catch(error){/* A sound effect is optional; visual movement still works. */}
      });
    }

    // A single transparent tree-and-presents cutout decorates the homepage hero.
    const hero=document.querySelector('.hero-slider');
    if(hero&&!hero.querySelector('.bf-seasonal-tree-corner'))hero.append(photo('bf-seasonal-tree-corner',assets.tree,'eager'));

    // Photographic holly details sit at the footer edges across public pages.
    const footer=document.querySelector('.footer');
    if(footer&&!footer.querySelector('.bf-footer-holly-photo')){
      footer.append(photo('bf-footer-holly-photo bf-footer-holly-left',assets.holly));
      footer.append(photo('bf-footer-holly-photo bf-footer-holly-right',assets.holly));
    }

    // A small real Santa-hat photograph appears only on two selected product cards.
    const decorateSelectedCards=()=>{
      const cards=[...document.querySelectorAll('.home-product,.product-card,.catalog-tile')];
      cards.forEach((card,index)=>{
        if(index!==0&&index!==5)return;
        if(card.querySelector('.bf-santa-photo-badge'))return;
        const media=card.querySelector('.image,.product-media,.catalog-tile-media')||card;
        media.classList.add('bf-card-hat-anchor');
        media.append(photo('bf-santa-photo-badge',assets.santaHat));
      });
    };
    decorateSelectedCards();
    const roots=['#homeProducts','.catalog-page-grid','.catalog','.product-grid','#shopProducts']
      .map(selector=>document.querySelector(selector)).filter(Boolean);
    if(roots.length&&'MutationObserver'in window){
      const observer=new MutationObserver(decorateSelectedCards);
      roots.forEach(root=>observer.observe(root,{childList:true,subtree:true}));
    }

    // Small, short-lived paper confetti, triggered only by deliberate shop actions.
    const palette=['#E890AE','#F4B6CA','#D8B77B','#FFFFFF','#A94F70'];
    const burstConfetti=(x,y)=>{
      const burst=document.createElement('div');burst.className='bf-confetti-burst';
      burst.style.left=`${x}px`;burst.style.top=`${y}px`;
      for(let i=0;i<18;i++){
        const bit=document.createElement('i');
        const angle=(Math.PI*2*i/18)+(Math.random()-.5)*.32;
        const distance=30+Math.random()*62;
        bit.style.setProperty('--piece-x',`${Math.cos(angle)*distance}px`);
        bit.style.setProperty('--piece-y',`${Math.sin(angle)*distance-14}px`);
        bit.style.setProperty('--piece-rotate',`${Math.round(Math.random()*460-230)}deg`);
        bit.style.setProperty('--piece-color',palette[i%palette.length]);
        bit.style.setProperty('--piece-w',`${3+Math.random()*3.5}px`);
        bit.style.setProperty('--piece-h',`${5+Math.random()*6}px`);
        bit.style.setProperty('--piece-delay',`${Math.round(Math.random()*45)}ms`);
        burst.append(bit);
      }
      document.body.append(burst);window.setTimeout(()=>burst.remove(),1050);
    };
    document.addEventListener('click',event=>{
      const trigger=event.target.closest('a.btn:not(.ghost),button.btn:not(.ghost),.bf-christmas-cta,.product-buy,.small-btn.primary,.wholesale-product-add,.wholesale-add-selection');
      if(!trigger||trigger.disabled||trigger.classList.contains('bf-real-bell-trigger'))return;
      const rect=trigger.getBoundingClientRect();
      burstConfetti(rect.left+rect.width/2,rect.top+Math.min(rect.height/2,22));
    },{passive:true});
  };
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',boot,{once:true});else boot();
})();
