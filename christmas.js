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

    // Natural, layered snowfall across the storefront. Tiny particles replace decorative snowflake glyphs.
    // The effect stays behind navigation and never intercepts clicks.
    if(!window.matchMedia?.('(prefers-reduced-motion: reduce)').matches){
      const layer=document.createElement('div');
      layer.className='bf-snow-layer';
      layer.setAttribute('aria-hidden','true');
      const mobile=window.matchMedia?.('(max-width: 700px)').matches;
      const count=mobile?46:76;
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

    // Transparent seasonal cut-outs. No rectangular photography is used for decorations.
    const holidayAssets={
      garland:'https://cdn.pixabay.com/photo/2017/12/02/21/09/frame-2993725_1280.png',
      ornaments:'https://pngaz.com/media/png/8d/christmasornaments-3966a7.png',
      bells:'https://pngaz.com/media/png/a7/christmas-bells-227546.png',
      tree:'https://cdn.pixabay.com/photo/2020/12/07/08/29/christmas-5810921_1280.png',
      santaHat:'https://cdn.pixabay.com/photo/2012/04/28/18/17/santas-hat-43847_1280.png'
    };
    const cutout=(className,src,loading='lazy')=>{
      const img=document.createElement('img');
      img.className=className;
      img.src=src;
      img.alt='';
      img.setAttribute('aria-hidden','true');
      img.decoding='async';
      img.loading=loading;
      img.draggable=false;
      img.addEventListener('error',()=>{img.remove();},{once:true});
      return img;
    };

    // A transparent garland cut-out frames the upper header edge. Navigation stays above it.
    if(header&&!header.querySelector('.bf-transparent-garland')){
      header.appendChild(cutout('bf-transparent-garland','https://cdn.pixabay.com/photo/2017/12/02/21/09/frame-2993725_1280.png','eager'));
    }

    // Use a user-triggered chime for every interactive bell, never autoplay.
    const playBellChime=()=>{
      try{
        const AudioContextClass=window.AudioContext||window.webkitAudioContext;
        if(!AudioContextClass)return;
        const ctx=new AudioContextClass();
        const now=ctx.currentTime;
        [1760,2217,1976,2637].forEach((frequency,index)=>{
          const osc=ctx.createOscillator();
          const gain=ctx.createGain();
          const onset=now+index*.115;
          osc.type='sine';
          osc.frequency.setValueAtTime(frequency,onset);
          gain.gain.setValueAtTime(.0001,onset);
          gain.gain.exponentialRampToValueAtTime(.04,onset+.012);
          gain.gain.exponentialRampToValueAtTime(.0001,onset+.4);
          osc.connect(gain);gain.connect(ctx.destination);
          osc.start(onset);osc.stop(onset+.43);
        });
        window.setTimeout(()=>ctx.close().catch(()=>{}),900);
      }catch(error){/* Decorative sound is optional. */}
    };
    const makeBell=({className='',src=holidayAssets.bells,label='Play a Christmas bell chime'}={})=>{
      const button=document.createElement('button');
      button.type='button';
      button.className=`bf-hanging-cutout bf-hanging-bell ${className}`.trim();
      button.setAttribute('aria-label',label);
      button.title=label;
      button.appendChild(cutout('bf-hanging-cutout-image',src,'eager'));
      button.addEventListener('click',()=>{
        button.classList.remove('is-jingling');
        void button.offsetWidth;
        button.classList.add('is-jingling');
        window.setTimeout(()=>button.classList.remove('is-jingling'),850);
        playBellChime();
      });
      return button;
    };

    // Two small garland clusters frame the header while the navigation stays readable.
    if(header&&!header.querySelector('.bf-header-ornament-cluster')){
      const left=cutout('bf-header-ornament-cluster bf-header-ornament-left',holidayAssets.ornaments,'eager');
      const right=cutout('bf-header-ornament-cluster bf-header-ornament-right',holidayAssets.ornaments,'eager');
      header.append(left,right);
    }

    // Add a few separate hanging cut-outs to the header garland. They sit in the
    // gaps around the logo/navigation, not over the actual controls.
    if(header&&!header.querySelector('.bf-header-hanging')){
      const headerDecor=[
        {kind:'ornament',left:'8%',delay:'-.6s',scale:'.68'},
        {kind:'bell',left:'39%',delay:'-.25s',scale:'.7'},
        {kind:'bell',left:'61%',delay:'-.8s',scale:'.7'},
        {kind:'ornament',left:'92%',delay:'-.4s',scale:'.68'}
      ];
      headerDecor.forEach((item,index)=>{
        let node;
        if(item.kind==='bell'){
          node=makeBell({className:'bf-header-hanging'});
        }else{
          node=document.createElement('span');
          node.className='bf-hanging-cutout bf-hanging-ornament bf-header-hanging';
          node.setAttribute('aria-hidden','true');
          node.appendChild(cutout('bf-hanging-cutout-image',holidayAssets.ornaments,'eager'));
        }
        node.classList.add(`bf-header-hanging-${index}`);
        node.style.setProperty('--decor-left',item.left);
        node.style.setProperty('--decor-delay',item.delay);
        node.style.setProperty('--decor-scale',item.scale);
        header.appendChild(node);
      });
    }

    // More hanging ornaments and bells, spaced around the announcement copy.
    const banner=document.querySelector('.bf-christmas-banner');
    if(banner&&!banner.querySelector('.bf-hanging-cutout')){
      const hanging=[
        {kind:'ornament',left:'4%',delay:'-.4s',scale:'.92'},
        {kind:'bell',left:'14%',delay:'-.9s',scale:'.82'},
        {kind:'ornament',left:'26%',delay:'-.2s',scale:'.84'},
        {kind:'ornament',left:'74%',delay:'-.7s',scale:'.84'},
        {kind:'bell',left:'86%',delay:'-.5s',scale:'.82'},
        {kind:'ornament',left:'96%',delay:'-.1s',scale:'.92'}
      ];
      hanging.forEach((item,index)=>{
        let node;
        if(item.kind==='bell'){
          node=makeBell({className:'bf-banner-hanging-cutout'});
        }else{
          node=document.createElement('span');
          node.className='bf-hanging-cutout bf-hanging-ornament bf-banner-hanging-cutout';
          node.setAttribute('aria-hidden','true');
          node.appendChild(cutout('bf-hanging-cutout-image',holidayAssets.ornaments,'eager'));
        }
        node.style.setProperty('--decor-left',item.left);
        node.style.setProperty('--decor-delay',item.delay);
        node.style.setProperty('--decor-scale',item.scale);
        node.dataset.decorIndex=String(index);
        banner.appendChild(node);
      });
    }

    // The homepage tree stays deliberately small so it never competes with campaign photography.
    const hero=document.querySelector('.hero-slider');
    if(hero&&!hero.querySelector('.bf-seasonal-tree-cutout')){
      hero.appendChild(cutout('bf-seasonal-tree-cutout',holidayAssets.tree,'eager'));
    }

    // Bring the same Christmas details to both wholesale entry points.
    // These are transparent cut-outs layered only at the edges of the hero.
    const wholesaleHeroes=[...document.querySelectorAll('.wholesale-hub-hero,.wholesale-hero')];
    wholesaleHeroes.forEach((wholesaleHero,index)=>{
      wholesaleHero.classList.add('bf-wholesale-christmas-hero');
      if(!wholesaleHero.querySelector('.bf-wholesale-garland')){
        wholesaleHero.appendChild(cutout('bf-wholesale-garland',holidayAssets.garland,'eager'));
      }
      if(!wholesaleHero.querySelector('.bf-wholesale-tree-cutout')){
        wholesaleHero.appendChild(cutout('bf-wholesale-tree-cutout',holidayAssets.tree,'eager'));
      }
      if(!wholesaleHero.querySelector('.bf-wholesale-hanging')){
        const pieces=[
          {kind:'ornament',left:'7%',delay:'-.35s',scale:'.72'},
          {kind:'bell',left:'93%',delay:'-.7s',scale:'.76'}
        ];
        pieces.forEach(item=>{
          let node;
          if(item.kind==='bell'){
            node=makeBell({className:'bf-wholesale-hanging'});
          }else{
            node=document.createElement('span');
            node.className='bf-hanging-cutout bf-hanging-ornament bf-wholesale-hanging';
            node.setAttribute('aria-hidden','true');
            node.appendChild(cutout('bf-hanging-cutout-image',holidayAssets.ornaments,'eager'));
          }
          node.style.setProperty('--decor-left',item.left);
          node.style.setProperty('--decor-delay',item.delay);
          node.style.setProperty('--decor-scale',item.scale);
          wholesaleHero.appendChild(node);
        });
      }
    });

    // The bell artwork includes holly leaves and berries, so footer accents remain transparent.
    const footer=document.querySelector('.footer');
    if(footer&&!footer.querySelector('.bf-footer-holly-cutout')){
      footer.appendChild(cutout('bf-footer-holly-cutout bf-footer-holly-left',holidayAssets.bells));
      footer.appendChild(cutout('bf-footer-holly-cutout bf-footer-holly-right',holidayAssets.bells));
    }

    // Only selected cards get a tiny hat pinned to the card's top-right corner.
    // Never fall back to the image element, so the product photo cannot be covered.
    const decorateSelectedCards=()=>{
      const cards=[...document.querySelectorAll('.home-product,.product-card,.catalog-tile')];
      cards.forEach((card,index)=>{
        if(index!==0&&index!==5)return;
        if(card.querySelector(':scope > .bf-santa-hat-corner'))return;
        card.classList.add('bf-santa-hat-card-anchor');
        card.appendChild(cutout('bf-santa-hat-corner',holidayAssets.santaHat));
      });
    };
    decorateSelectedCards();
    const cardRoots=['#homeProducts','.catalog-page-grid','.catalog','.product-grid','#shopProducts']
      .map(selector=>document.querySelector(selector)).filter(Boolean);
    if(cardRoots.length&&'MutationObserver'in window){
      const cardObserver=new MutationObserver(decorateSelectedCards);
      cardRoots.forEach(root=>cardObserver.observe(root,{childList:true,subtree:true}));
    }

    // Small paper confetti bursts are triggered only by a deliberate shopping click.
    const confettiColors=['#E890AE','#F4B6CA','#D8B77B','#FFFFFF','#A94F70'];
    const burstConfetti=(x,y)=>{
      const burst=document.createElement('div');
      burst.className='bf-confetti-burst';
      burst.style.left=`${x}px`;burst.style.top=`${y}px`;
      for(let i=0;i<20;i++){
        const bit=document.createElement('i');
        const angle=(Math.PI*2*i/20)+(Math.random()-.5)*.34;
        const distance=34+Math.random()*72;
        bit.style.setProperty('--piece-x',`${Math.cos(angle)*distance}px`);
        bit.style.setProperty('--piece-y',`${Math.sin(angle)*distance-18}px`);
        bit.style.setProperty('--piece-rotate',`${Math.round(Math.random()*520-260)}deg`);
        bit.style.setProperty('--piece-color',confettiColors[i%confettiColors.length]);
        bit.style.setProperty('--piece-w',`${3+Math.random()*4}px`);
        bit.style.setProperty('--piece-h',`${5+Math.random()*7}px`);
        if(i%4===0)bit.style.setProperty('--piece-radius','50%');
        bit.style.setProperty('--piece-delay',`${Math.round(Math.random()*55)}ms`);
        burst.appendChild(bit);
      }
      document.body.appendChild(burst);
      window.setTimeout(()=>burst.remove(),1150);
    };
    document.addEventListener('click',event=>{
      const trigger=event.target.closest('a.btn:not(.ghost),button.btn:not(.ghost),.bf-christmas-cta,.product-buy,.small-btn.primary,.wholesale-product-add,.wholesale-add-selection');
      if(!trigger||trigger.disabled||trigger.classList.contains('bf-real-bell-trigger'))return;
      const rect=trigger.getBoundingClientRect();
      burstConfetti(rect.left+rect.width/2,rect.top+Math.min(rect.height/2,24));
    },{passive:true});
  };
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',boot,{once:true});else boot();
})();
