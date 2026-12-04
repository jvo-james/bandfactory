/* Band Factory seasonal storefront treatment.
   Photo assets: Unsplash contributors Jonathan Borba, Rod Long, Petra Bednarova,
   Bruno Souza, Aaron Burden and Owais Khan (Unsplash License). Santa hat photo:
   visualhunter via nohat.cc (CC0). Admin pages are intentionally excluded. */
(()=>{
  const ASSETS={
    garland:'https://images.unsplash.com/photo-1577564901001-b1cef3cb8c28?auto=format&fit=crop&w=2200&h=260&q=86',
    tree:'https://images.unsplash.com/photo-1765167029910-427da6ac09be?auto=format&fit=crop&w=1100&q=86',
    holly:'https://images.unsplash.com/photo-1764667557814-f8a5138e8ad3?auto=format&fit=crop&w=900&q=86',
    pinkBauble:'https://images.unsplash.com/photo-1765651998332-a9ee2099dd3a?auto=format&fit=crop&w=700&q=86',
    pinkGoldBaubles:'https://images.unsplash.com/photo-1608380151267-688dc5a26b80?auto=format&fit=crop&w=700&q=86',
    bell:'https://images.unsplash.com/photo-1639487602266-ed3e3bad6b08?auto=format&fit=crop&w=700&q=86',
    confetti:'https://images.unsplash.com/photo-1761505976134-e7d71f8747b9?auto=format&fit=crop&w=700&q=86',
    santaHat:'https://aigus.nohat.me/487793ea_0_0_640.webp'
  };

  const boot=()=>{
    const body=document.body;
    if(!body||body.classList.contains('admin-body')||/admin(?:-login)?\.html$/i.test(location.pathname))return;
    if(body.classList.contains('bf-christmas-ready'))return;
    body.classList.add('bf-christmas-season','bf-christmas-ready');

    const image=(src,alt='')=>{
      const img=document.createElement('img');
      img.src=src;img.alt=alt;img.loading='lazy';img.decoding='async';
      img.referrerPolicy='no-referrer';
      img.addEventListener('error',()=>{
        const ornament=img.closest('.bf-real-ornament');
        if(ornament){ornament.remove();return;}
        img.closest('.bf-real-photo,.bf-real-garland,.bf-real-santa-hat,.bf-real-footer-holly,.bf-real-confetti-burst')?.remove();
      },{once:true});
      return img;
    };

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

    // Remove obsolete injected homepage campaign content left by older cached versions.
    document.querySelectorAll('.bf-xmas-shopping,.bf-holiday-shop').forEach(node=>node.remove());

    const bar=document.createElement('aside');
    bar.className='bf-christmas-banner';
    bar.setAttribute('role','region');
    bar.setAttribute('aria-label','Christmas at Band Factory');
    bar.innerHTML='<div class="bf-christmas-copy"><span class="bf-christmas-message">Christmas is here! Find something special for your loved ones.</span></div><a class="bf-christmas-cta" href="shop.html">Shop now <span aria-hidden="true">→</span></a>';
    body.insertBefore(bar,body.firstChild);

    // A real photographed pine garland sits along the top of every storefront header.
    const header=document.querySelector('.site-header');
    if(header){
      const garland=document.createElement('div');
      garland.className='bf-real-garland';garland.setAttribute('aria-hidden','true');
      const garlandImage=image(ASSETS.garland,'');garlandImage.loading='eager';
      garland.appendChild(garlandImage);header.insertBefore(garland,header.firstChild);
      addHangingOrnaments(header);
    }

    function addHangingOrnaments(headerElement){
      if(headerElement.querySelector('.bf-real-ornament-rail'))return;
      const rail=document.createElement('div');
      rail.className='bf-real-ornament-rail';rail.setAttribute('aria-label','Interactive Christmas ornaments');
      const ornaments=[
        {src:ASSETS.pinkBauble,label:'Jingle the pink ornament',kind:'bauble'},
        {src:ASSETS.bell,label:'Jingle the gold bell',kind:'bell'},
        {src:ASSETS.pinkGoldBaubles,label:'Jingle the gold and pink ornament',kind:'bauble'}
      ];
      ornaments.forEach((item,index)=>{
        const button=document.createElement('button');
        button.type='button';button.className=`bf-real-ornament bf-real-ornament-${index+1} bf-real-ornament--${item.kind}`;
        button.setAttribute('aria-label',item.label);button.title='Tap for a little Christmas jingle';
        const thread=document.createElement('span');thread.className='bf-real-ornament-thread';thread.setAttribute('aria-hidden','true');
        const photo=image(item.src,'');photo.className='bf-real-ornament-photo';photo.loading='eager';
        button.append(thread,photo);
        button.addEventListener('pointerenter',()=>button.classList.add('is-swinging'));
        button.addEventListener('pointerleave',()=>button.classList.remove('is-swinging'));
        button.addEventListener('click',()=>{
          button.classList.remove('is-ringing');void button.offsetWidth;button.classList.add('is-ringing');
          window.setTimeout(()=>button.classList.remove('is-ringing'),950);
          playBellChime();
        });
        rail.appendChild(button);
      });
      headerElement.appendChild(rail);
    }

    // A tiny, user-triggered chime. No sound plays until an ornament is clicked.
    let chimeContext=null;
    function playBellChime(){
      try{
        const AudioContextClass=window.AudioContext||window.webkitAudioContext;
        if(!AudioContextClass)return;
        chimeContext=chimeContext||new AudioContextClass();
        if(chimeContext.state==='suspended')chimeContext.resume();
        const now=chimeContext.currentTime;
        [1760,2217,2637].forEach((frequency,index)=>{
          const oscillator=chimeContext.createOscillator();
          const gain=chimeContext.createGain();
          oscillator.type='sine';oscillator.frequency.setValueAtTime(frequency,now+index*.055);
          gain.gain.setValueAtTime(.0001,now+index*.055);
          gain.gain.exponentialRampToValueAtTime(.045,now+index*.055+.012);
          gain.gain.exponentialRampToValueAtTime(.0001,now+index*.055+.62);
          oscillator.connect(gain);gain.connect(chimeContext.destination);
          oscillator.start(now+index*.055);oscillator.stop(now+index*.055+.66);
        });
      }catch(error){/* Audio is an optional enhancement; the ornament still swings. */}
    }

    // Real photographic holiday details are faded into hero corners rather than drawn as clip-art.
    const addPhoto=(target,src,kind)=>{
      if(!target||target.querySelector(`:scope > .bf-real-photo-${kind}`))return;
      if(getComputedStyle(target).position==='static')target.style.position='relative';
      target.classList.add('bf-real-photo-host');
      const photo=image(src,'');photo.className=`bf-real-photo bf-real-photo-${kind}`;
      photo.setAttribute('aria-hidden','true');photo.draggable=false;
      target.appendChild(photo);
    };

    const homeSlides=[...document.querySelectorAll('.home-page .hero-slider .hero-slide')];
    const slideAssets=[
      {src:ASSETS.tree,kind:'tree'},
      {src:ASSETS.pinkBauble,kind:'bauble'},
      {src:ASSETS.garland,kind:'garland'}
    ];
    homeSlides.forEach((slide,index)=>{
      const item=slideAssets[index%slideAssets.length];
      addPhoto(slide,item.src,item.kind);
      slide.classList.add('bf-real-holiday-slide');
    });

    document.querySelectorAll('.shop-hub-hero').forEach(el=>addPhoto(el,ASSETS.tree,'tree'));
    document.querySelectorAll('.wholesale-hero,.wholesale-hub-hero').forEach(el=>addPhoto(el,ASSETS.garland,'garland'));
    document.querySelectorAll('.dynamic-collection-hero,.polished-category-head').forEach(el=>addPhoto(el,ASSETS.holly,'holly'));
    document.querySelectorAll('.pdp,.wholesale-product-page').forEach(el=>addPhoto(el,ASSETS.holly,'holly'));

    // Real holly photography frames the footer on all public pages.
    document.querySelectorAll('.footer').forEach(footer=>{
      if(footer.querySelector('.bf-real-footer-holly'))return;
      ['left','right'].forEach(side=>{
        const photo=image(ASSETS.holly,'');
        photo.className=`bf-real-footer-holly bf-real-footer-holly-${side}`;
        photo.setAttribute('aria-hidden','true');footer.appendChild(photo);
      });
    });

    // Use a real transparent photographic Santa hat on selected product images only.
    // A small observer catches product grids that are populated after Firebase loads.
    const cardSelector='.product-card:nth-child(5n + 1),.catalog-tile:nth-child(5n + 1),.home-product:nth-child(4n + 2),.shop-hub-card:nth-child(4n + 1)';
    const decorateCard=card=>{
      const media=card.querySelector('.product-media,.catalog-tile-media,.image,.shop-hub-card-image')||card;
      if(media.querySelector('.bf-real-santa-hat'))return;
      media.classList.add('bf-real-hat-anchor');
      const hat=image(ASSETS.santaHat,'');hat.className='bf-real-santa-hat';hat.loading='lazy';
      hat.setAttribute('aria-hidden','true');media.appendChild(hat);
    };
    const scanCards=(root=document)=>{
      if(root.nodeType===1&&root.matches?.(cardSelector))decorateCard(root);
      root.querySelectorAll?.(cardSelector).forEach(decorateCard);
    };
    scanCards();
    const cardObserver=new MutationObserver(records=>records.forEach(record=>record.addedNodes.forEach(node=>{
      if(node.nodeType===1)scanCards(node);
    })));
    cardObserver.observe(body,{childList:true,subtree:true});

    // The confetti burst is a short-lived, masked photo texture, not emoji or vector stars.
    const reducedMotion=window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if(!reducedMotion){
      document.addEventListener('click',event=>{
        const trigger=event.target.closest?.('.bf-christmas-cta,.hero-actions .btn,.wholesale-hero .btn,.pdp-details .btn,.btn.primary,button.primary');
        if(!trigger||trigger.dataset.noConfetti==='true')return;
        const burst=image(ASSETS.confetti,'');
        burst.className='bf-real-confetti-burst';burst.setAttribute('aria-hidden','true');
        burst.style.left=`${event.clientX}px`;burst.style.top=`${event.clientY}px`;
        document.body.appendChild(burst);
        burst.addEventListener('animationend',()=>burst.remove(),{once:true});
        window.setTimeout(()=>burst.remove(),1100);
      },{passive:true});
    }

    // Natural, layered snowfall across the storefront. Tiny particles replace glyphs.
    if(!reducedMotion){
      const layer=document.createElement('div');
      layer.className='bf-snow-layer';layer.setAttribute('aria-hidden','true');
      const mobile=window.matchMedia?.('(max-width: 700px)').matches;
      const count=mobile?46:76;
      for(let i=0;i<count;i++){
        const flake=document.createElement('span');flake.className='bf-snowflake';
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
      menu.addEventListener('click',event=>{
        if(event.target===menu){
          menu.classList.remove('open');body.classList.remove('menu-open');
          document.querySelector('.mobile-toggle')?.setAttribute('aria-expanded','false');
        }
      });
    }
  };
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',boot,{once:true});else boot();
})();
