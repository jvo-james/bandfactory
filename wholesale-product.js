(function(){
  const qs=s=>document.querySelector(s);
  const esc=v=>String(v??'').replace(/[&<>\"]/g,m=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[m]));
  const money=v=>window.BF?.money?BF.money(v):`GHS ${Number(v||0).toLocaleString('en-GH',{minimumFractionDigits:0,maximumFractionDigits:2})}`;
  const params=new URLSearchParams(location.search),productId=params.get('id')||'';
  const PREORDER_SIZES=['2XS','XS','S','M','L','XL','2XL'];
  const NO_SIZE='__no_size__';
  let master=null,items=[],categories=[],settings={},selectedVariantId=params.get('variant')||'',selectedSize='',selectedQty='',galleryImages=[],galleryIndex=0,mix=[];

  const isTankTop=()=>String(master?.id||'')==='tops-tank-tops';
  const variants=()=>master&&BFCatalog.hasVariants(master)?BFCatalog.variants(master):[];
  const isPreorder=()=>BFCatalog.isPreorder(master);
  const selectedVariant=()=>{const list=variants();if(!list.length)return master||null;return selectedVariantId?BFCatalog.variant(master,selectedVariantId):BFCatalog.featuredVariant?.(master)||list[0]||null;};
  const currentView=()=>selectedVariant()?.id?BFCatalog.variantView(master,selectedVariant().id):master||{};
  const wholesale=()=>BFCatalog.wholesale(master||{});
  const swatchHex=name=>{const known=Object.fromEntries((BF.colors||[]).map(([label,hex])=>[String(label).toLowerCase(),hex]));const exact=String(name||'').trim().toLowerCase();const match=known[exact]||Object.keys(known).find(k=>exact.includes(k));return typeof match==='string'?match:known[match]||'#d8cbd0';};
  const viewForVariant=id=>id?BFCatalog.variant(master,id):master||{};
  const sizeOptions=()=>{
    if(isTankTop()){const variant=selectedVariant()||{};return variant.available!==false&&Number(variant.stock||0)>0?[NO_SIZE]:[];}
    if(isPreorder())return [...PREORDER_SIZES];
    const view=currentView()||{},sizeEntries=Object.entries(view.sizes||{}),availableSizes=sizeEntries.filter(([_,d])=>d?.available!==false&&Number(d?.stock||0)>0).map(([size])=>size);
    if(availableSizes.length)return availableSizes;
    const variant=selectedVariant()||{};
    return sizeEntries.length===0&&variant.available!==false&&Number(variant.stock||0)>0?[NO_SIZE]:[];
  };
  const maxForSize=(variant,size)=>{
    if(isPreorder())return Infinity;
    if(isTankTop())return Math.max(0,Number(variant?.stock??master?.stock??0));
    const sizes=variant?.sizes||{};
    if(size===NO_SIZE||Object.keys(sizes).length===0)return Math.max(0,Number(variant?.stock||0));
    const d=sizes[size];return d?Math.max(0,Number(d.stock||0)):0;
  };
  const numericValue=value=>String(value||'').replace(/\D/g,'');
  const totalMix=()=>mix.reduce((sum,row)=>sum+Math.max(0,Number(row.qty||0)),0);
  const targetQty=()=>Math.max(1,Number(wholesale().minQty||1));
  const storedSize=size=>size===NO_SIZE?'':String(size||'');
  const bagQtyFor=(variantId,size)=>BF.getCart().filter(line=>line?.productId===master?.id&&String(line.variantId||'')===String(variantId||'')&&String(line.size||'')===storedSize(size)).reduce((sum,line)=>sum+Math.max(0,Math.floor(Number(line.qty||0))),0);
  const mixQtyFor=(variantId,size,except=-1)=>mix.reduce((sum,row,index)=>index===except?sum:(row.variantId===variantId&&row.size===size?sum+Math.max(0,Math.floor(Number(row.qty||0))):sum),0);
  function mixStockValid(){
    const grouped=new Map();
    mix.forEach(row=>{const key=`${row.variantId}::${storedSize(row.size)}`;grouped.set(key,(grouped.get(key)||0)+Math.max(0,Math.floor(Number(row.qty||0))));});
    for(const [key,quantity] of grouped){const split=key.indexOf('::'),variantId=key.slice(0,split),sizeValue=key.slice(split+2),size=sizeValue===''?NO_SIZE:sizeValue,stock=maxForSize(viewForVariant(variantId),size),already=bagQtyFor(variantId,size);if(Number.isFinite(stock)&&quantity+already>stock)return false;}
    return true;
  }

  function renderGallery(){
    const view=currentView(),seen=new Set(),gallery=[];const add=x=>{if(x&&!seen.has(x)){seen.add(x);gallery.push(x)}};
    add(view.image);(view.images||[]).forEach(add);(master?.images||[]).forEach(add);if(!gallery.length)add(BFCatalog.fallbackImage(master,items,categories));
    galleryImages=gallery;galleryIndex=0;
    const main=qs('#wholesaleProductMainImage'),thumbs=qs('#wholesaleProductThumbs'),media=qs('#wholesaleProductMainMedia');if(!main||!media)return;
    const tankTop=isTankTop();
    media.classList.toggle('bf-tank-top-wholesale-media',tankTop);
    main.classList.toggle('bf-tank-top-wholesale-image',tankTop);
    main.src=gallery[0]||'images/second-skin-tee.jpg';main.alt=`${master?.name||'Product'}${view.color?` in ${view.color}`:''}`;
    if(thumbs){thumbs.innerHTML='';thumbs.hidden=true;}
    media.setAttribute('role','button');media.setAttribute('tabindex','0');media.setAttribute('aria-label','Open product image');
    media.onclick=()=>openWholesaleLightbox(galleryIndex);
    media.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();openWholesaleLightbox(galleryIndex);}};
  }

  function renderColourPicker(){
    const root=qs('#wholesaleColourPicker'),list=(variants().length?variants():[selectedVariant()]).filter(Boolean).filter(v=>v.available!==false);
    if(!list.length){root.innerHTML='';return;}
    if(!selectedVariantId||!list.some(v=>v.id===selectedVariantId))selectedVariantId=BFCatalog.featuredVariant?.(master)?.id||list[0].id;
    root.innerHTML=list.map(v=>`<button type="button" class="wholesale-colour-swatch ${v.id===selectedVariantId?'is-selected':''}" data-colour-id="${esc(v.id)}" aria-label="${esc(v.color)}" aria-pressed="${v.id===selectedVariantId?'true':'false'}" title="${esc(v.color)}"><span style="--swatch:${esc(v.hex||swatchHex(v.color))}"></span><strong>${esc(v.color)}</strong></button>`).join('');
    root.querySelectorAll('[data-colour-id]').forEach(btn=>btn.onclick=()=>{selectedVariantId=btn.dataset.colourId||selectedVariantId;selectedSize='';selectedQty='';const url=new URL(location.href);url.searchParams.set('variant',selectedVariantId);history.replaceState(null,'',url.toString());renderAll();});
  }

  function renderSelection(){
    const v=selectedVariant()||{},sizes=sizeOptions(),pillRoot=qs('#wholesaleSizePills'),label=qs('#wholesaleCurrentColourLabel'),summary=qs('#wholesaleSelectionSummary'),input=qs('#wholesaleQtyInput'),add=qs('#wholesaleAddSelection');
    if(label)label.textContent=v.color||master?.color||'Choose one below';
    if(isTankTop()){
      selectedSize=NO_SIZE;
      if(pillRoot){pillRoot.innerHTML='';pillRoot.hidden=true;}
      const card=pillRoot?.closest('.wholesale-selection-card');
      const stepNumber=card?.querySelector('.wholesale-step-number');if(stepNumber)stepNumber.textContent='2';
      const stepTitle=card?.querySelector('.wholesale-step-copy strong');if(stepTitle)stepTitle.textContent='How many pieces?';
      const qtyLabel=input?.closest('.wholesale-qty-label')?.querySelector('span');if(qtyLabel)qtyLabel.textContent='Number of pieces';
      if(!sizes.length){if(summary)summary.textContent=`${v.color||'This colour'} is currently out of stock.`;if(input){input.value='';input.disabled=true;}if(add)add.disabled=true;return;}
      if(summary)summary.textContent=`${v.color||'Selected colour'} selected. No size selection is needed.`;
      if(input){input.disabled=false;input.value=selectedQty||'';input.oninput=()=>{input.value=numericValue(input.value);selectedQty=input.value;if(add)add.disabled=Number(selectedQty||0)<1;};}
      if(add){add.disabled=Number(selectedQty||0)<1;const text=add.querySelector('span');if(text)text.textContent='Add colour to order';}
      return;
    }
    if(!sizes.length){
      const hasSizeChoices=Object.keys((v||{}).sizes||{}).length>0;
      if(pillRoot)pillRoot.innerHTML=`<span class="wholesale-empty-inline">${hasSizeChoices?'No sizes are currently in stock for this colour.':'This colour is currently sold out.'}</span>`;
      if(input){input.value='';input.disabled=true;}if(add)add.disabled=true;return;
    }
    if(!sizes.includes(selectedSize))selectedSize=sizes[0]||'';
    if(pillRoot)pillRoot.innerHTML=sizes.map(size=>{const label=size===NO_SIZE?'Colour only':size;return `<button class="wholesale-size-pill ${size===selectedSize?'is-selected':''}" type="button" data-size="${esc(size)}" aria-pressed="${size===selectedSize?'true':'false'}">${esc(label)}</button>`}).join('');
    const selectionLabel=selectedSize===NO_SIZE?(v.color||master?.color||'Selected colour'):`${v.color||master?.color||'Selected colour'} • ${selectedSize}`;
    if(summary)summary.textContent=selectedSize?selectionLabel:'Choose an option, then enter how many you want.';
    if(input){input.disabled=false;input.value=selectedQty||'';input.oninput=()=>{input.value=numericValue(input.value);selectedQty=input.value;};}
    pillRoot?.querySelectorAll('[data-size]').forEach(btn=>btn.onclick=()=>{selectedSize=btn.dataset.size||'';selectedQty='';if(input)input.value='';pillRoot.querySelectorAll('[data-size]').forEach(x=>{const active=x===btn;x.classList.toggle('is-selected',active);x.setAttribute('aria-pressed',active?'true':'false')});if(summary)summary.textContent=selectedSize===NO_SIZE?(v.color||master?.color||'Selected colour'):`${v.color||master?.color||'Selected colour'} • ${selectedSize}`;});
    if(add)add.disabled=!selectedSize;
  }

  function renderMix(){
    const root=qs('#wholesaleMix');if(!root)return;
    mix=mix.filter(row=>Number(row.qty||0)>0&&row.variantId&&row.size);
    if(!mix.length){root.hidden=true;root.innerHTML='';return;}
    root.hidden=false;
    root.innerHTML=`<div class="wholesale-mix-head"><div><span>${isTankTop()?'Your colour mix':'Your mix'}</span><strong>${totalMix()} pieces</strong></div><small>${isTankTop()?'Adjust the number of pieces for each colour below.':'Edit quantities below or add another colour.'}</small></div><div class="wholesale-mix-list">${mix.map((row,index)=>{const v=viewForVariant(row.variantId),variantName=v?.color||row.color||'Colour',sizeText=isTankTop()?'':(row.size===NO_SIZE?'Colour only':esc(row.size));return `<div class="wholesale-mix-item"><div class="wholesale-mix-colour"><span class="wholesale-mix-dot" style="--swatch:${esc(v?.hex||swatchHex(variantName))}"></span><div><strong>${esc(variantName)}</strong>${sizeText?`<small>${sizeText}</small>`:''}</div></div><label><span>${isTankTop()?'Pieces':'Qty'}</span><input type="text" inputmode="numeric" pattern="[0-9]*" data-mix-qty="${index}" value="${row.qty}" aria-label="${esc(variantName)} ${isTankTop()?'pieces':(row.size===NO_SIZE?'colour only':esc(row.size)+' quantity')}"></label><button type="button" data-remove-mix="${index}" aria-label="Remove ${esc(variantName)}">×</button></div>`}).join('')}</div>`;
    root.querySelectorAll('[data-mix-qty]').forEach(input=>input.oninput=()=>{
      const index=Number(input.dataset.mixQty),row=mix[index];if(!row)return;
      const requested=Math.max(0,Math.floor(Number(numericValue(input.value)||0))),stock=maxForSize(viewForVariant(row.variantId),row.size),already=bagQtyFor(row.variantId,row.size)+mixQtyFor(row.variantId,row.size,index),remaining=Number.isFinite(stock)?Math.max(0,stock-already):requested;
      row.qty=Math.min(requested,remaining);input.value=String(row.qty);renderOrderSummary();
    });
    root.querySelectorAll('[data-remove-mix]').forEach(btn=>btn.onclick=()=>{mix.splice(Number(btn.dataset.removeMix),1);renderMix();renderOrderSummary();});
  }

  function renderPricing(){
    const w=wholesale(),tiers=w.tiers||[],root=qs('#wholesaleProductTiers');if(!root)return;
    root.innerHTML=tiers.map((tier,index)=>{const next=tiers[index+1]?.minQty,range=next?`${tier.minQty}–${Math.max(tier.minQty,next-1)} pieces`:`${tier.minQty}+ pieces`;return `<div class="wholesale-tier-row"><span>${range}</span><strong>${money(tier.price)} each</strong></div>`}).join('')||'<p>No wholesale pricing is set yet.</p>';
  }

  function renderOrderSummary(){
    const total=totalMix(),min=targetQty(),price=total>=min?Number(BFCatalog.wholesalePriceForQty(master,total)||0):Number(BFCatalog.wholesalePriceForQty(master,min)||0),remaining=Math.max(0,min-total),payable=total>=min&&price>0,grand=total*price;
    qs('#wholesaleTargetCount').textContent=String(min);qs('#wholesaleSelectedCount').textContent=String(total);qs('#wholesalePiecesRemaining').textContent=remaining?(total?`${remaining} more ${remaining===1?'piece':'pieces'} needed`:`Add ${min} pieces to start`):'Minimum reached';qs('#wholesaleProductUnit').textContent=total===0?'Add pieces to see your price':(payable?`${money(price)} per piece`:`${money(price)} per piece from ${min} pieces`);qs('#wholesaleProductTotal').textContent=payable?money(grand):total?'Minimum not reached':'GHS 0.00';qs('#wholesaleProductAdd').disabled=!payable||!mixStockValid();
  }

  function addSelection(){
    const variant=selectedVariant(),size=String(isTankTop()?NO_SIZE:(selectedSize||'')),qty=Math.max(0,Math.floor(Number(numericValue(selectedQty)||0)));
    if(isTankTop()&&selectedSize!==NO_SIZE)selectedSize=NO_SIZE;if(!variant||!size)return BF.toast('Choose a colour option first.');if(qty<=0)return BF.toast('Enter a quantity first.');
    const max=maxForSize(variant,size),already=bagQtyFor(variant.id,size)+mixQtyFor(variant.id,size),remaining=Number.isFinite(max)?Math.max(0,max-already):Infinity;if(Number.isFinite(remaining)&&qty>remaining)return BF.toast(size===NO_SIZE?`Only ${remaining} more available in ${variant.color||'this colour'}.`:`Only ${remaining} more available in ${variant.color||'this colour'}, size ${size}.`);
    const found=mix.find(row=>row.variantId===variant.id&&row.size===size);if(found)found.qty+=qty;else mix.push({variantId:variant.id,color:variant.color||'',size,qty});selectedQty='';const input=qs('#wholesaleQtyInput');if(input)input.value='';renderSelection();renderMix();renderOrderSummary();
  }


  function ensureWholesaleLightbox(){
    let box=qs('#bfWholesaleLightbox');
    if(box)return box;
    box=document.createElement('div');
    box.id='bfWholesaleLightbox';
    box.className='bf-wholesale-lightbox';
    box.hidden=true;
    box.setAttribute('aria-hidden','true');
    box.innerHTML=`<div class="bf-wholesale-lightbox-backdrop" data-wholesale-lightbox-close></div><div class="bf-wholesale-lightbox-dialog" role="dialog" aria-modal="true" aria-label="Product image"><button type="button" class="bf-wholesale-lightbox-close" data-wholesale-lightbox-close aria-label="Close image">×</button><div class="bf-wholesale-lightbox-image-wrap"><img id="bfWholesaleLightboxImage" src="" alt=""></div><div class="bf-wholesale-lightbox-controls"><button type="button" id="bfWholesaleLightboxPrev" aria-label="Previous image">← Previous</button><span id="bfWholesaleLightboxCount">1 / 1</span><button type="button" id="bfWholesaleLightboxNext" aria-label="Next image">Next →</button></div></div>`;
    document.body.appendChild(box);
    box.querySelectorAll('[data-wholesale-lightbox-close]').forEach(el=>el.addEventListener('click',e=>{if(e.target===el)closeWholesaleLightbox();}));
    qs('#bfWholesaleLightboxPrev').onclick=()=>openWholesaleLightbox(galleryIndex-1);
    qs('#bfWholesaleLightboxNext').onclick=()=>openWholesaleLightbox(galleryIndex+1);
    document.addEventListener('keydown',e=>{
      if(box.hidden)return;
      if(e.key==='Escape')closeWholesaleLightbox();
      if(e.key==='ArrowLeft')openWholesaleLightbox(galleryIndex-1);
      if(e.key==='ArrowRight')openWholesaleLightbox(galleryIndex+1);
    });
    return box;
  }

  function openWholesaleLightbox(index=0){
    if(!galleryImages.length)return;
    const box=ensureWholesaleLightbox();
    galleryIndex=((index%galleryImages.length)+galleryImages.length)%galleryImages.length;
    const img=qs('#bfWholesaleLightboxImage');
    if(img){img.src=galleryImages[galleryIndex];img.alt=master?.name||'Product';}
    const count=qs('#bfWholesaleLightboxCount');
    if(count)count.textContent=`${galleryIndex+1} / ${galleryImages.length}`;
    const prev=qs('#bfWholesaleLightboxPrev'),next=qs('#bfWholesaleLightboxNext');
    const multi=galleryImages.length>1;
    if(prev)prev.hidden=!multi;
    if(next)next.hidden=!multi;
    box.hidden=false;box.setAttribute('aria-hidden','false');document.body.classList.add('wholesale-lightbox-open');
    requestAnimationFrame(()=>box.classList.add('is-open'));
  }

  function closeWholesaleLightbox(){
    const box=qs('#bfWholesaleLightbox');
    if(!box)return;
    box.classList.remove('is-open');box.setAttribute('aria-hidden','true');document.body.classList.remove('wholesale-lightbox-open');
    setTimeout(()=>{box.hidden=true;},180);
  }

  function renderProductCopy(){
    const view=currentView(),pre=isPreorder(),preDate=BFCatalog.preorderDate(master),retail=BFCatalog.price(master,settings),compare=BFCatalog.compareAtPrice(master,settings),w=wholesale(),tankTop=isTankTop();
    document.body.classList.toggle('bf-wholesale-tank-top',tankTop);
    qs('#wholesaleProductPage')?.classList.toggle('bf-wholesale-tank-top',tankTop);
    qs('#wholesaleProductName').textContent=master.name||'Product';qs('#wholesaleProductBreadcrumb').textContent=master.name||'Product';qs('#wholesaleProductCategory').textContent=categories.find(c=>c.id===master.category)?.name||master.category||'Wholesale';qs('#wholesaleProductSubtitle').textContent=view.color||master.subtitle||'';
    const priceRow=qs('#wholesaleProductPriceRow');priceRow.innerHTML=compare>retail?`<del>${money(compare)}</del><span class="retail-current">${money(retail)}</span><span class="sale-pill">Sale</span>`:`<span class="retail-current">${retail?money(retail):'Price available soon'}</span>`;
    const hasSizes=!tankTop&&(variants().some(v=>Object.keys(v.sizes||{}).length>0)||Object.keys(master.sizes||{}).length>0);
    const desc=String(master.description||master.shortDescription||'').trim();qs('#wholesaleProductDescription').innerHTML=desc?desc.split(/\n\s*\n|\n/).filter(Boolean).map(p=>`<p>${esc(p)}</p>`).join(''):(hasSizes?'<p>Choose the colours, sizes and quantities you need. You can mix them together to reach the wholesale minimum.</p>':'<p>Choose the colours and quantities you need. You can mix colours together to reach the wholesale minimum.</p>');
    const intro=qs('#wholesaleBuilderTitle')?.parentElement?.querySelector('p');if(intro)intro.textContent=tankTop?'Choose a colour, enter how many pieces you want, then tap Add this colour. To mix colours, repeat these steps for each colour. No size selection is needed.':(hasSizes?'Choose a colour, choose a size, enter how many you want, then add it. Repeat for the other colours or sizes you need.':'Choose a colour, enter how many you want, then add it. Repeat for any other colours you need.');
    const selectionTitle=qs('#wholesaleSelectionSummary')?.parentElement?.querySelector('strong');if(selectionTitle)selectionTitle.textContent=tankTop?'Enter quantity':(hasSizes?'Pick a size and quantity':'Choose quantity');
    const selectionSummary=qs('#wholesaleSelectionSummary');if(selectionSummary)selectionSummary.textContent=tankTop?'Choose a colour above, then enter how many pieces you need.':(hasSizes?'Pick a size, then enter how many you want.':'Choose a colour, then enter how many you want.');
    const pillRoot=qs('#wholesaleSizePills');if(pillRoot){pillRoot.hidden=tankTop;pillRoot.setAttribute('aria-label',hasSizes?'Choose a size':'Colour-only selection');}
    const quantityLabel=qs('#wholesaleQtyInput')?.closest('.wholesale-qty-label')?.querySelector('span');if(quantityLabel)quantityLabel.textContent=tankTop?'Number of pieces':'How many?';
    const addLabel=qs('#wholesaleAddSelection')?.querySelector('span');if(addLabel)addLabel.textContent=tankTop?'Add colour to order':'Add this selection';
    const badge=qs('#wholesaleProductBadge'),preBox=qs('#wholesaleProductPreorder');badge.hidden=!pre;preBox.hidden=!pre;if(pre){const dateText=BFFulfilment.formatDate(preDate);preBox.innerHTML=`<div><strong>Pre-order</strong><p>This item is available to order before it arrives. You will pay at checkout and it is planned for fulfilment from <strong>${esc(dateText)}</strong>.</p><small>Ready-to-ship and pre-order items can still be checked out together. Checkout will ask how you want the delivery to be handled.</small></div>`;}
    qs('#wholesaleProductNote').textContent=tankTop?`Minimum ${w.minQty} pieces. Mix any of the available colours in one order. No sizes are needed.`:`Minimum ${w.minQty} pieces. Mix colours${hasSizes?' and sizes':''} in one wholesale order.`;renderGallery();
  }
  function renderAll(){renderProductCopy();renderColourPicker();renderSelection();renderMix();renderPricing();renderOrderSummary();}
  async function init(){
    const loader=qs('#wholesaleProductLoading'),shell=qs('#wholesaleProductShell'),error=qs('#wholesaleProductError');
    try{
      if(loader){loader.hidden=false;loader.style.display='grid';}
      if(shell){shell.hidden=true;shell.style.display='none';}
      [items,settings,categories]=await Promise.all([BFCatalog.load(),BFStore.getDoc('settings/store',{}),BFCatalog.loadCategories()]);
      master=items.find(item=>item.id===productId)||null;
      if(!master||master.deleted===true||!BFCatalog.isWholesale(master)){if(loader){loader.hidden=true;loader.style.display='none';}if(error)error.hidden=false;return;}
      selectedVariantId=selectedVariantId&&variants().some(v=>v.id===selectedVariantId)?selectedVariantId:BFCatalog.featuredVariant?.(master)?.id||variants()[0]?.id||'';
      renderAll();document.title=`${master.name} Wholesale | Band Factory Ghana`;
      if(loader){loader.hidden=true;loader.style.display='none';}if(shell){shell.hidden=false;shell.style.display='';}
    }catch(err){console.error('[Band Factory] wholesale product load failed',err);if(loader){loader.hidden=true;loader.style.display='none';}if(shell)shell.style.display='none';if(error)error.hidden=false;}
  }
  qs('#wholesaleAddSelection')?.addEventListener('click',addSelection);
  qs('#wholesaleProductAdd')?.addEventListener('click',()=>{
    const total=totalMix(),min=targetQty(),price=BFCatalog.wholesalePriceForQty(master,total);if(total<min)return BF.toast(`Choose at least ${min} pieces.`);if(!price)return BF.toast('Wholesale pricing is not available for this quantity.');
    if(!mixStockValid()){BF.toast('Your mix is higher than the remaining stock. Please adjust the quantities.');return;}
    const selections=mix.map(row=>({variantId:row.variantId,size:row.size===NO_SIZE?'':row.size,qty:Math.max(0,Math.floor(Number(row.qty||0)))})).filter(x=>x.qty>0);BF.addWholesaleProductMix(master,total,price,selections);
  });
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();
})();
