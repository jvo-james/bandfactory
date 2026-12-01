/* Premium festive theme shared by all public pages. Admin pages stay untouched. */
(()=>{
  const boot=()=>{
    const body=document.body;
    if(!body||body.classList.contains('admin-body')||/admin(?:-login)?\.html$/i.test(location.pathname))return;
    if(body.classList.contains('bf-christmas-ready'))return;
    body.classList.add('bf-christmas-season','bf-christmas-ready');
    const bar=document.createElement('aside');
    bar.className='bf-christmas-banner';
    bar.setAttribute('role','region');bar.setAttribute('aria-label','Christmas at Band Factory');
    bar.innerHTML='<div class="bf-christmas-copy"><span class="bf-christmas-kicker">Christmas is here</span><span class="bf-christmas-message">Find something special for your loved ones.</span></div><a class="bf-christmas-cta" href="shop.html">Shop Christmas collection <span aria-hidden="true">→</span></a>';
    const lights=document.createElement('span');lights.className='bf-christmas-lights';lights.setAttribute('aria-hidden','true');bar.appendChild(lights);
    body.insertBefore(bar,body.firstChild);
    if(body.classList.contains('home-page')){
      const hero=document.querySelector('.hero-slider');
      if(hero){const first=hero.querySelector('.hero-slide:first-child');if(first){const h=first.querySelector('h1'),p=first.querySelector('.hero-content>p'),k=first.querySelector('.hero-kicker'),primary=first.querySelector('.hero-actions .btn:first-child');if(h)h.innerHTML='Make This Christmas<br><em>Extra Special.</em>';if(p)p.textContent='Find the perfect gifts for everyone on your list, from everyday favourites to little treats worth wrapping.';if(k)k.innerHTML='<i></i> The Band Factory Christmas Collection';if(primary){primary.textContent='Shop Christmas Collection';primary.setAttribute('href','shop.html')}}
        if(!document.querySelector('.bf-xmas-shopping')){const section=document.createElement('section');section.className='bf-xmas-shopping';section.setAttribute('aria-label','Christmas shopping shortcuts');section.innerHTML='<div class="bf-xmas-shopping-head"><div class="bf-xmas-shopping-eyebrow">Christmas gifting, made easy</div><h2>Find a little something for everyone.</h2><p>Explore easy-to-love essentials and festive favourites. Shop a gift, pick a colour, and make someone\u2019s day.</p></div><div class="bf-xmas-shopping-grid"><a class="bf-xmas-shopping-card" href="shop.html"><div><strong>Shop all gifts</strong><span>Browse the full collection</span></div><span class="bf-xmas-card-icon" aria-hidden="true">🎁</span><span class="bf-xmas-arrow" aria-hidden="true">→</span></a><a class="bf-xmas-shopping-card" href="sets.html"><div><strong>Gift-ready sets</strong><span>Coordinated looks, easy gifting</span></div><span class="bf-xmas-card-icon" aria-hidden="true">🛍️</span><span class="bf-xmas-arrow" aria-hidden="true">→</span></a><a class="bf-xmas-shopping-card" href="tops.html"><div><strong>Everyday favourites</strong><span>Comfortable pieces to love</span></div><span class="bf-xmas-card-icon" aria-hidden="true">🧣</span><span class="bf-xmas-arrow" aria-hidden="true">→</span></a></div>';
          hero.insertAdjacentElement('afterend',section);
        }
      }
    }
    if(window.matchMedia?.('(prefers-reduced-motion: reduce)').matches)return;
    const layer=document.createElement('div');layer.className='bf-snow-layer';layer.setAttribute('aria-hidden','true');
    const snow=['❄','❅','❄','❅','❄','❅','❄','❅','❄','❅','❄','❅'];
    snow.forEach((glyph,i)=>{const flake=document.createElement('span');flake.className='bf-snowflake';flake.textContent=glyph;flake.style.setProperty('--snow-left',`${(i*8.35+3)%100}%`);flake.style.setProperty('--snow-size',`${8+(i%3)*4}px`);flake.style.setProperty('--snow-opacity',`${.16+(i%3)*.09}`);flake.style.setProperty('--snow-duration',`${22+(i%5)*5}s`);flake.style.setProperty('--snow-delay',`${-(i*2.1)}s`);flake.style.setProperty('--snow-drift',`${(i%2?1:-1)*(8+(i%3)*8)}px`);layer.appendChild(flake)});
    body.appendChild(layer);
  };
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',boot,{once:true});else boot();
})();
