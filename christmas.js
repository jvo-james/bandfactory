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

    {
    // A pink-and-gold garland with bells that only make sound after a visitor clicks.
    const header=document.querySelector('.site-header');
    if(header&&!header.querySelector('.bf-header-garland')){
      const garland=document.createElement('div');
      garland.className='bf-header-garland';
      garland.setAttribute('role','group');
      garland.setAttribute('aria-label','Interactive Christmas bells');
      garland.innerHTML='<svg class="bf-garland-vine" viewBox="0 0 1200 62" preserveAspectRatio="none" aria-hidden="true"><path d="M0 5 C260 60 420 56 600 34 C790 11 960 2 1200 40" fill="none" stroke="#78917F" stroke-width="5" stroke-linecap="round"/><path d="M0 5 C260 60 420 56 600 34 C790 11 960 2 1200 40" fill="none" stroke="#B6C5B4" stroke-width="1.5" stroke-dasharray="2 11" stroke-linecap="round"/></svg>';
      [9,24,41,59,76,92].forEach((position,index)=>{
        if(index%2===0){
          const ornament=document.createElement('span');
          ornament.className=`bf-garland-bauble bf-garland-bauble-${index%3}`;
          ornament.style.left=`${position}%`;
          ornament.setAttribute('aria-hidden','true');
          garland.appendChild(ornament);
        }else{
          const bell=document.createElement('button');
          bell.type='button';
          bell.className='bf-garland-bell';
          bell.style.left=`${position}%`;
          bell.setAttribute('aria-label','Ring a Christmas bell');
          bell.innerHTML='<span class="bf-bell-shape" aria-hidden="true"></span>';
          bell.addEventListener('click',()=>{
            bell.classList.remove('is-ringing');
            void bell.offsetWidth;
            bell.classList.add('is-ringing');
            try{
              const AudioContext=window.AudioContext||window.webkitAudioContext;
              if(!AudioContext)return;
              const context=new AudioContext();
              const now=context.currentTime;
              [1318.5,1760,2093].forEach((frequency,n)=>{
                const oscillator=context.createOscillator();
                const gain=context.createGain();
                oscillator.type='sine';
                oscillator.frequency.setValueAtTime(frequency,now+n*.055);
                gain.gain.setValueAtTime(.0001,now+n*.055);
                gain.gain.exponentialRampToValueAtTime(.12/(n+1),now+n*.055+.015);
                gain.gain.exponentialRampToValueAtTime(.0001,now+n*.055+.42);
                oscillator.connect(gain);gain.connect(context.destination);
                oscillator.start(now+n*.055);oscillator.stop(now+n*.055+.46);
              });
              window.setTimeout(()=>context.close().catch(()=>{}),850);
            }catch(error){/* Audio is an optional enhancement. */}
          });
          garland.appendChild(bell);
        }
      });
      header.appendChild(garland);
    }

    // Add hanging mini-baubles to major headings without changing their copy or typography.
    const headingSelector=[
      '.hero-content h1','.shop-hub-hero h1','.dynamic-collection-hero h1',
      '.wholesale-hero h1','.wholesale-hub-hero h1','.pdp-details h1',
      '.wholesale-product-details>h1','.section-title'
    ].join(',');
    document.querySelectorAll(headingSelector).forEach((heading,index)=>{
      if(heading.querySelector('.bf-title-baubles'))return;
      const decor=document.createElement('span');
      decor.className='bf-title-baubles';
      decor.setAttribute('aria-hidden','true');
      decor.innerHTML='<i></i><i></i><i></i>';
      decor.style.setProperty('--bf-title-drop',`${index%3*4}px`);
      heading.appendChild(decor);
      heading.classList.add('bf-ornament-heading');
    });

    // Vector corner illustrations scale crisply on every screen and never intercept clicks.
    const hollyArt='<svg viewBox="0 0 260 150" xmlns="http://www.w3.org/2000/svg"><g fill="none" stroke="#647F6C" stroke-width="5" stroke-linecap="round"><path d="M8 135C68 94 104 74 164 28M72 105C116 114 154 116 210 105"/></g><g fill="#829A83"><path d="M35 115C13 86 16 65 45 67C53 88 49 103 35 115ZM67 93C54 65 64 49 88 58C90 79 81 91 67 93ZM101 72C94 45 108 31 130 45C127 64 116 72 101 72ZM145 43C144 19 160 9 178 27C170 44 158 48 145 43ZM94 112C111 84 133 85 139 107C123 122 108 121 94 112ZM148 115C163 89 187 92 190 116C174 128 158 126 148 115Z"/></g><g fill="#D9789B" stroke="#FADCE7" stroke-width="2"><circle cx="190" cy="66" r="8"/><circle cx="208" cy="82" r="6"/><circle cx="174" cy="89" r="5"/></g><g fill="#D8B77B"><circle cx="190" cy="66" r="2"/><circle cx="208" cy="82" r="2"/></g><path d="M189 49q12-12 20 0q-9 8-20 0Z" fill="#E890AE"/><path d="M198 49q-12-12-20 0q9 8 20 0Z" fill="#F4B6CA"/></svg>';
    const treeArt='<svg viewBox="0 0 250 300" xmlns="http://www.w3.org/2000/svg"><g stroke="#5D7A66" stroke-linejoin="round"><path d="M126 12 90 77h23L70 132h35L55 192h142l-50-60h35l-43-55h22Z" fill="#78927A" stroke="#59755E" stroke-width="3"/><path d="M126 16 106 77h16l-42 55h31l-48 57h63Z" fill="#96AA91" opacity=".7" stroke="none"/><path d="M116 192h20v35h-20z" fill="#9A7258" stroke="#84614D" stroke-width="2"/></g><path d="M126 4l5 10 11 1-8 7 2 11-10-5-10 5 2-11-8-7 11-1Z" fill="#D8B77B" stroke="#F3D9A1" stroke-width="1.5"/><g fill="#D9789B" stroke="#FADCE7" stroke-width="2"><circle cx="111" cy="86" r="7"/><circle cx="151" cy="112" r="8"/><circle cx="96" cy="151" r="7"/><circle cx="164" cy="162" r="7"/></g><g fill="#D8B77B"><circle cx="139" cy="68" r="4"/><circle cx="126" cy="132" r="4"/><circle cx="120" cy="175" r="4"/></g><g><rect x="24" y="220" width="75" height="53" rx="3" fill="#F4B6CA" stroke="#D9789B" stroke-width="3"/><path d="M57 220v53M24 242h75" stroke="#FFF9FC" stroke-width="7"/><path d="M60 220c-23-24-39-7-20 2 7 3 13 2 20-2Zm0 0c23-24 39-7 20 2-7 3-13 2-20-2Z" fill="#D8B77B" stroke="#B79254" stroke-width="2"/><rect x="154" y="232" width="70" height="42" rx="3" fill="#E890AE" stroke="#C96F91" stroke-width="3"/><path d="M185 232v42M154 249h70" stroke="#FFF9FC" stroke-width="6"/><path d="M188 232c-19-20-33-6-17 2 6 2 11 1 17-2Zm0 0c19-20 33-6 17 2-6 2-11 1-17-2Z" fill="#D8B77B" stroke="#B79254" stroke-width="2"/></g></svg>';
    const addCornerArt=(container,kind)=>{
      if(!container||container.querySelector(':scope > .bf-corner-art'))return;
      container.classList.add('bf-has-corner-art');
      const left=document.createElement('span');left.className='bf-corner-art bf-corner-art-left';left.setAttribute('aria-hidden','true');left.innerHTML=hollyArt;
      const right=document.createElement('span');right.className=`bf-corner-art bf-corner-art-right ${kind==='footer'?'bf-footer-tree':''}`;right.setAttribute('aria-hidden','true');right.innerHTML=treeArt;
      container.append(left,right);
    };
    document.querySelectorAll('.hero-slider,.wholesale-hero,.dynamic-collection-hero,.wholesale-hub-hero').forEach(node=>addCornerArt(node,'hero'));
    document.querySelectorAll('.footer').forEach(node=>addCornerArt(node,'footer'));

    // Santa hats appear on a curated subset of cards, keeping photography visible.
    const hatSvg='<svg viewBox="0 0 64 48" xmlns="http://www.w3.org/2000/svg"><path d="M9 34C12 13 25 3 42 5c-1 9 2 16 10 22L9 34Z" fill="#D9789B" stroke="#B95D82" stroke-width="2"/><path d="M40 5c7-5 14-1 13 7-1 5-5 8-10 7-4-1-6-7-3-14Z" fill="#FFF" stroke="#E8DDE2" stroke-width="2"/><path d="M7 31c12-7 31-9 49-4l2 8C40 42 19 43 6 38Z" fill="#FFF" stroke="#E8DDE2" stroke-width="2"/><circle cx="52" cy="12" r="5" fill="#FFF"/></svg>';
    const decorateCards=()=>{
      const cards=[...document.querySelectorAll('.product-card,.catalog-tile,.home-product,.shop-hub-card,.wholesale-hub-card,.review-box')];
      cards.forEach((card,index)=>{
        if(index%4!==0||card.querySelector('.bf-santa-hat'))return;
        const hat=document.createElement('span');hat.className='bf-santa-hat';hat.setAttribute('aria-hidden','true');hat.innerHTML=hatSvg;card.appendChild(hat);
      });
    };
    decorateCards();
    const cardObserver=new MutationObserver(()=>decorateCards());
    cardObserver.observe(document.querySelector('main')||body,{childList:true,subtree:true});

    // A soft rose-gold confetti burst on deliberate shopping-button clicks.
    document.addEventListener('click',event=>{
      const button=event.target.closest('a.btn.primary,a.btn.light,button.primary,.bf-christmas-cta,[data-hero-next],[data-hero-prev]');
      if(!button||window.matchMedia?.('(prefers-reduced-motion: reduce)').matches)return;
      const burst=document.createElement('span');
      burst.className='bf-confetti-burst';burst.setAttribute('aria-hidden','true');
      const rect=button.getBoundingClientRect();
      burst.style.left=`${event.clientX||rect.left+rect.width/2}px`;
      burst.style.top=`${event.clientY||rect.top+rect.height/2}px`;
      for(let i=0;i<12;i++){
        const bit=document.createElement('i');
        const angle=(Math.PI*2*i/12)+(i%3)*.12;
        bit.style.setProperty('--bf-x',`${Math.cos(angle)*(22+(i%3)*9)}px`);
        bit.style.setProperty('--bf-y',`${Math.sin(angle)*(22+(i%3)*9)}px`);
        bit.style.setProperty('--bf-rot',`${i*43}deg`);
        bit.className=`bf-confetti-bit bf-confetti-bit-${i%4}`;
        burst.appendChild(bit);
      }
      body.appendChild(burst);
      window.setTimeout(()=>burst.remove(),950);
    },true);
    }
  };
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',boot,{once:true});else boot();
})();
