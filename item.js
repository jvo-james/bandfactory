let currentItem=null,currentView=null,currentSettings={},selectedSize='',selectedRibbedStyle='flat',selectedVariantId='',qty=1,allItems=[],allCategories=[],itemGalleryImages=[],itemGalleryIndex=0;
const $id=id=>document.getElementById(id);
const apparelSizeOrder=['2XS','XS','S','M','L','XL','2XL','3XL','4XL','5XL','6XL'];
function esc(v=''){return String(v??'').replace(/[&<>"]/g,m=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[m]));}
function sortedSizes(sizes={}){return Object.entries(sizes).sort(([a],[b])=>{const A=String(a).trim().toUpperCase(),B=String(b).trim().toUpperCase(),ai=apparelSizeOrder.indexOf(A),bi=apparelSizeOrder.indexOf(B);return (ai<0?1000:ai)-(bi<0?1000:bi)||A.localeCompare(B,undefined,{numeric:true});});}
function showError(msg=''){const el=$id('itemError');if(!el)return;el.textContent=msg;el.hidden=!msg;}
function hasColorVariants(){return !!currentItem?.variants?.length;}
function activeProduct(){return hasColorVariants()?BFCatalog.variantView(currentItem,selectedVariantId):currentItem||{};}
function itemHasSizes(){return (BFCatalog.sizeEntries(currentItem,hasColorVariants()?selectedVariantId:'')||[]).length>0;}
function currentVariant(){if(currentItem?.category==='ribbed'&&!hasColorVariants())return BFCatalog.variant(currentItem,selectedRibbedStyle);if(hasColorVariants())return BFCatalog.variant(currentItem,selectedVariantId);return activeProduct();}
function itemStock(){
  // Ribbed hairbands have independent Flat and Twisted inventory. Read the selected
  // style's stock instead of the product-level (Flat) stock for both styles.
  if(currentItem?.category==='ribbed'&&!hasColorVariants())return BFCatalog.stock(currentVariant()||{},selectedSize);
  return BFCatalog.stock(currentItem,selectedSize,hasColorVariants()?selectedVariantId:'');
}
function itemIsPreorder(){return !!BFCatalog?.isPreorder?.(currentItem);}
function currentImage(){const direct=BFCatalog.image(currentItem,currentItem?.category==='ribbed'&&!hasColorVariants()?selectedRibbedStyle:'flat',hasColorVariants()?selectedVariantId:'');return direct&&direct!=='images/placeholder-product.svg'?direct:BFCatalog.fallbackImage(currentItem,allItems,allCategories);}
function itemTitle(){if(currentItem?.category==='ribbed'&&!hasColorVariants()){const style=selectedRibbedStyle==='twisted'?'Twisted':'Flat';return `${style} ${String(currentItem.name||'').replace(/^(Flat |Twisted )?/,'')}`;}return hasColorVariants()&&activeProduct().color?`${currentItem.name} · ${activeProduct().color}`:currentItem.name;}
function renderVariantPicker(){const box=$id('itemVariantArea');if(!box)return;if(!hasColorVariants()){box.hidden=true;box.innerHTML='';return;}const variants=BFCatalog.variants(currentItem);box.hidden=false;box.innerHTML=`<div class="option-label"><span>Choose your colour</span><small id="selectedVariantLabel">${esc(activeProduct().color||'Choose one to continue')}</small></div><div class="item-variant-grid" role="group" aria-label="Product colours">${variants.map(v=>`<button type="button" class="item-variant-option ${v.id===selectedVariantId?'active':''}" data-variant-id="${esc(v.id)}" aria-pressed="${v.id===selectedVariantId?'true':'false'}"><span class="item-variant-thumb">${(v.image||v.images?.[0])?`<img src="${esc(v.image||v.images?.[0])}" alt="${esc(v.color)} colour preview">`:'<i class="fa-regular fa-image"></i>'}</span><span class="item-variant-name">${esc(v.color)}</span><i class="item-variant-check fa-solid fa-check" aria-hidden="true"></i></button>`).join('')}</div>`;box.querySelectorAll('[data-variant-id]').forEach(btn=>btn.onclick=()=>{selectedVariantId=btn.dataset.variantId||'';selectedSize='';qty=1;history.replaceState(null,'',`item.html?id=${encodeURIComponent(currentItem.id)}&variant=${encodeURIComponent(selectedVariantId)}`);renderItemView();if(window.innerWidth<=700)requestAnimationFrame(()=>document.querySelector('.catalog-pdp-image')?.scrollIntoView({behavior:'smooth',block:'start'}));});}
function renderSizePicker(){const area=$id('itemSizeArea'),box=$id('itemSizes');if(!area||!box)return;const entries=BFCatalog.sizeEntries(currentItem,hasColorVariants()?selectedVariantId:''),sizes=Object.fromEntries(entries),preorder=itemIsPreorder();if(!entries.length){area.hidden=true;box.innerHTML='';return;}area.hidden=false;box.innerHTML=sortedSizes(sizes).map(([size,d])=>{const disabled=!preorder&&(d.available===false||Number(d.stock||0)<=0);return `<button class="tube-size-btn ${size===selectedSize?'active':''}" data-size="${esc(size)}" ${disabled?'disabled':''}>${esc(size)}</button>`}).join('');box.querySelectorAll('[data-size]').forEach(b=>b.onclick=()=>{selectedSize=b.dataset.size||'';qty=1;showError();$id('selectedSizeLabel').textContent=`Selected: ${selectedSize}`;box.querySelectorAll('button').forEach(x=>x.classList.toggle('active',x===b));updateBuy();});}
function renderFulfilmentNotice(){const box=$id('itemFulfilmentNotice');if(!box)return;const preorder=itemIsPreorder();if(!preorder){box.hidden=true;box.innerHTML='';return;}const date=window.BFFulfilment?.formatDate?.(BFCatalog.preorderDate(currentItem))||BFCatalog.preorderDate(currentItem)||'the announced date';box.hidden=false;box.innerHTML=`<i class="fa-regular fa-calendar" aria-hidden="true"></i><div><strong>Pre-order</strong><span>This item is not ready for immediate delivery yet. You can pay for it now and we will prepare it for fulfilment from <strong>${esc(date)}</strong>.</span><small>When you add ready-to-ship items to the same bag, checkout will let you choose whether to receive those items first or have everything delivered together.</small></div>`;}
function addBundleSelectionsToBag(selections){
  const cart=BF.getCart(),fulfilment=BFCatalog.fulfilment(currentItem)||{type:'standard',date:''};
  selections.forEach(selection=>{
    const variantId=selection.variantId,size=selection.size,variant=BFCatalog.variant(currentItem,variantId),view=BFCatalog.variantView(currentItem,variantId),price=BFCatalog.price(currentItem,currentSettings,variantId),image=variant?.image||BFCatalog.variantImage(currentItem,variantId,allItems,allCategories),key=`catalog-${currentItem.id}-v-${variantId}-${size}`;
    const line={key,type:'catalog',productId:currentItem.id,variantId,name:`${currentItem.name}${view?.color?` · ${view.color}`:''}`,size,color:view?.color||'',category:currentItem.category,qty:1,price,basePrice:price,quantityOffers:Array.isArray(currentItem.quantityOffers)?currentItem.quantityOffers:[],image,packSize:Number(currentItem.packSize||1),fulfilmentType:fulfilment.type,fulfilmentDate:fulfilment.date||''};
    const found=cart.find(item=>item.key===key);
    if(found){found.qty+=1;found.price=price;found.basePrice=price;found.quantityOffers=line.quantityOffers;found.image=image;found.color=line.color;}
    else cart.push(line);
  });
  BF.saveCart(cart);
  BF.toast('Your three-piece offer has been added to your Bag.');
  BF.openDrawer('bagDrawer');
}
function renderBundleBuilder(){
  const box=$id('itemBundleBuilder');if(!box)return;
  const offer=currentItem?.id==='dresses-ribbed-tube-maxi'?(currentItem.quantityOffers||[]).find(entry=>Number(entry.qty)===3&&Number(entry.totalPrice)>0):null;
  if(!offer){box.hidden=true;box.innerHTML='';return;}
  const variants=BFCatalog.variants(currentItem).filter(variant=>variant.available!==false);
  if(!variants.length){box.hidden=true;box.innerHTML='';return;}
  const defaultVariant=variants.find(variant=>variant.id===selectedVariantId)?.id||variants.find(variant=>variant.id===currentItem.featuredVariantId)?.id||variants[0].id;
  const variantOptions=variants.map(variant=>`<option value="${esc(variant.id)}">${esc(variant.color||'Colour')}</option>`).join('');
  const total=BF.money(offer.totalPrice),label=esc(offer.label||`${offer.qty} for ${total}`);
  box.hidden=false;
  box.innerHTML=`
    <div class="item-bundle-builder-head">
      <span class="item-bundle-builder-icon" aria-hidden="true"><i class="fa-solid fa-tags"></i></span>
      <div class="item-bundle-builder-heading"><small>Mix and match</small><strong>${label}</strong><p>Choose a colour and size for each piece. You can mix them any way you like.</p></div>
      <span class="item-bundle-builder-price">${total}</span>
    </div>
    <div class="item-bundle-pieces">
      ${Array.from({length:3},(_,index)=>`<article class="item-bundle-piece" data-bundle-piece="${index}">
        <img class="item-bundle-piece-image" data-bundle-image src="${esc(variants.find(variant=>variant.id===defaultVariant)?.image||currentItem.image||'') }" alt="Selected colour">
        <div class="item-bundle-piece-fields">
          <label>Colour<select data-bundle-variant aria-label="Choose colour for a piece">${variantOptions}</select></label>
          <label>Size<select data-bundle-size aria-label="Choose size for a piece"><option value="">Choose size</option></select></label>
        </div>
      </article>`).join('')}
    </div>
    <p class="item-bundle-builder-guidance" data-bundle-guidance>Choose a colour and size for each piece to continue.</p>
    <p class="item-bundle-builder-error" data-bundle-error hidden></p>
    <button class="item-bundle-builder-button" type="button" data-bundle-add disabled><i class="fa-solid fa-bag-shopping" aria-hidden="true"></i> Add all three to Bag <span>${total}</span></button>
  `;
  const rows=[...box.querySelectorAll('[data-bundle-piece]')];
  const fillSizes=(row,preferred='')=>{
    const variantId=row.querySelector('[data-bundle-variant]').value,sizeSelect=row.querySelector('[data-bundle-size]');
    const availableSizes=BFCatalog.sizeEntries(currentItem,variantId).filter(([size,data])=>data?.available!==false&&BFCatalog.stock(currentItem,size,variantId)>0);
    sizeSelect.innerHTML='<option value="">Choose size</option>'+availableSizes.map(([size])=>`<option value="${esc(size)}">${esc(size)}</option>`).join('');
    if(preferred&&availableSizes.some(([size])=>String(size)===String(preferred)))sizeSelect.value=preferred;
  };
  const readSelections=()=>rows.map(row=>({variantId:row.querySelector('[data-bundle-variant]').value,size:row.querySelector('[data-bundle-size]').value}));
  const validateSelections=()=>{
    const selections=readSelections(),complete=selections.every(selection=>selection.variantId&&selection.size),needed=new Map();
    if(complete)selections.forEach(selection=>{const key=`${selection.variantId}::${selection.size}`;needed.set(key,(needed.get(key)||0)+1);});
    let stockValid=true;
    const inBag=new Map();
    BF.getCart().filter(line=>line?.type==='catalog'&&line.productId===currentItem.id).forEach(line=>{
      const key=`${line.variantId||''}::${line.size||''}`;inBag.set(key,(inBag.get(key)||0)+Math.max(0,Math.floor(Number(line.qty||0))));
    });
    for(const [key,count] of needed){const [variantId,size]=key.split('::'),already=inBag.get(key)||0;if(count+already>BFCatalog.stock(currentItem,size,variantId)){stockValid=false;break;}}
    const guidance=box.querySelector('[data-bundle-guidance]'),error=box.querySelector('[data-bundle-error]'),button=box.querySelector('[data-bundle-add]');
    button.disabled=!complete||!stockValid;
    if(error){error.hidden=stockValid;error.textContent=stockValid?'':'There is not enough stock for that exact colour and size combination. Please change one of your selections.';}
    if(guidance)guidance.textContent=!complete?'Choose a colour and size for each piece.':stockValid?`Your selections are ready. All three pieces cost ${total}.`:'Please adjust your selections to match the remaining stock.';
    return {complete,stockValid,selections};
  };
  rows.forEach(row=>{
    const variantSelect=row.querySelector('[data-bundle-variant]'),image=row.querySelector('[data-bundle-image]');
    variantSelect.value=defaultVariant;
    fillSizes(row);
    const setImage=()=>{const variant=BFCatalog.variant(currentItem,variantSelect.value);if(variant&&image){image.src=variant.image||currentItem.image||'';image.alt=`${currentItem.name} in ${variant.color||'selected colour'}`;}};
    variantSelect.addEventListener('change',()=>{fillSizes(row);setImage();validateSelections();});
    row.querySelector('[data-bundle-size]').addEventListener('change',validateSelections);
    setImage();
  });
  box.querySelector('[data-bundle-add]').addEventListener('click',()=>{
    const result=validateSelections();if(!result.complete||!result.stockValid)return;
    addBundleSelectionsToBag(result.selections);
  });
  validateSelections();
}
function updateRibbedStyleUI(){if(currentItem?.category!=='ribbed'||hasColorVariants())return;const styleName=selectedRibbedStyle==='twisted'?'Twisted':'Flat',d=currentVariant();$id('itemStyles')?.querySelectorAll('[data-item-style]').forEach(b=>b.classList.toggle('active',b.dataset.itemStyle===selectedRibbedStyle));if($id('selectedStyleLabel'))$id('selectedStyleLabel').textContent=`Selected: ${styleName}`;if($id('itemImage')){$id('itemImage').src=BFCatalog.image(currentItem,selectedRibbedStyle);$id('itemImage').alt=`${styleName} ${currentItem.name}`;}history.replaceState(null,'',`item.html?id=${encodeURIComponent(currentItem.id)}&style=${selectedRibbedStyle}`);if(d.available===false||Number(d.stock??0)<=0)showError(`${styleName} is currently sold out in this colour.`);else showError();}
function setItemGalleryImage(index,openLightbox=false,scrollToImage=false){
  if(!itemGalleryImages.length)return;
  itemGalleryIndex=Math.max(0,Math.min(index,itemGalleryImages.length-1));const src=itemGalleryImages[itemGalleryIndex],image=$id('itemImage');if(image){image.src=src;image.alt=itemTitle();}
  $id('itemGallery')?.querySelectorAll('[data-gallery-index]').forEach(btn=>btn.classList.toggle('active',Number(btn.dataset.galleryIndex||0)===itemGalleryIndex));
  if(scrollToImage&&window.innerWidth<=700)requestAnimationFrame(()=>document.querySelector('.catalog-pdp-image')?.scrollIntoView({behavior:'smooth',block:'start'}));
  if(openLightbox)openItemLightbox(itemGalleryIndex);
}
function ensureItemLightbox(){
  let box=$id('bfItemLightbox');
  if(box)return box;
  box=document.createElement('div');box.id='bfItemLightbox';box.className='bf-item-lightbox';box.hidden=true;box.setAttribute('aria-hidden','true');box.innerHTML=`<div class="bf-item-lightbox-backdrop" data-lightbox-close></div><div class="bf-item-lightbox-dialog" role="dialog" aria-modal="true" aria-label="Product image"><button type="button" class="bf-item-lightbox-close" data-lightbox-close aria-label="Close image">×</button><div class="bf-item-lightbox-image-wrap"><img id="bfItemLightboxImage" src="" alt=""></div><div class="bf-item-lightbox-controls"><button type="button" id="bfItemLightboxPrev" aria-label="Previous image">← Previous</button><span id="bfItemLightboxCount">1 / 1</span><button type="button" id="bfItemLightboxNext" aria-label="Next image">Next →</button></div></div>`;
  document.body.appendChild(box);
  box.querySelectorAll('[data-lightbox-close]').forEach(el=>el.addEventListener('click',e=>{if(e.target===el)closeItemLightbox();}));
  $id('bfItemLightboxPrev').onclick=()=>openItemLightbox(itemGalleryIndex-1);
  $id('bfItemLightboxNext').onclick=()=>openItemLightbox(itemGalleryIndex+1);
  document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!box.hidden)closeItemLightbox();if(!box.hidden&&e.key==='ArrowLeft')openItemLightbox(itemGalleryIndex-1);if(!box.hidden&&e.key==='ArrowRight')openItemLightbox(itemGalleryIndex+1);});
  return box;
}
function openItemLightbox(index=0){
  const box=ensureItemLightbox();if(!itemGalleryImages.length)return;itemGalleryIndex=((index%itemGalleryImages.length)+itemGalleryImages.length)%itemGalleryImages.length;const img=$id('bfItemLightboxImage');if(img){img.src=itemGalleryImages[itemGalleryIndex];img.alt=itemTitle();}const count=$id('bfItemLightboxCount');if(count)count.textContent=`${itemGalleryIndex+1} / ${itemGalleryImages.length}`;const prev=$id('bfItemLightboxPrev'),next=$id('bfItemLightboxNext');if(prev){prev.disabled=itemGalleryImages.length<2;prev.hidden=itemGalleryImages.length<2;}if(next){next.disabled=itemGalleryImages.length<2;next.hidden=itemGalleryImages.length<2;}box.hidden=false;box.setAttribute('aria-hidden','false');document.body.classList.add('product-lightbox-open');requestAnimationFrame(()=>box.classList.add('is-open'));}
function closeItemLightbox(){const box=$id('bfItemLightbox');if(!box)return;box.classList.remove('is-open');box.setAttribute('aria-hidden','true');document.body.classList.remove('product-lightbox-open');setTimeout(()=>{box.hidden=true;},180);}
function bindMainImageLightbox(){const image=$id('itemImage');if(!image)return;image.onclick=()=>openItemLightbox(itemGalleryIndex);image.setAttribute('role','button');image.setAttribute('tabindex','0');image.setAttribute('aria-label','Open product image');image.onkeydown=e=>{if((e.key==='Enter'||e.key===' ')&&!$id('bfItemLightbox'))return; if(e.key==='Enter'||e.key===' '){e.preventDefault();openItemLightbox(itemGalleryIndex);}};}
function renderItemView(){
  currentView=activeProduct();
  document.body.classList.toggle("bf-tank-top-pdp",currentItem?.id==="tops-tank-tops");
  const title=itemTitle(),img=currentImage(),preorder=itemIsPreorder(),categoryInfo=allCategories.find(c=>c.id===currentItem.category),variantId=hasColorVariants()?selectedVariantId:'',p=BFCatalog.price(currentItem,currentSettings,variantId),compareAt=BFCatalog.compareAtPrice(currentItem,currentSettings,variantId);
  const variantQuery=hasColorVariants()?`&variant=${encodeURIComponent(selectedVariantId)}`:'';
  const seoTitle=`${title} | Band Factory Ghana`,seoDesc=currentItem.description?`${currentItem.description} ${preorder?`Pre-order for fulfilment from ${window.BFFulfilment?.formatDate?.(BFCatalog.preorderDate(currentItem))||BFCatalog.preorderDate(currentItem)}.`:'Shop online from Band Factory Ghana.'}`:`Shop ${title} from Band Factory Ghana.`;const canonical=`https://bandfactory.store/item.html?id=${encodeURIComponent(currentItem.id)}${currentItem.category==='ribbed'?`&style=${selectedRibbedStyle}`:''}${variantQuery}`;
  document.title=seoTitle;document.querySelector('meta[name="description"]')?.setAttribute('content',seoDesc);document.querySelector('link[rel="canonical"]')?.setAttribute('href',canonical);[['og:title',seoTitle],['og:description',seoDesc],['og:url',canonical],['og:image',new URL(img,'https://bandfactory.store/').href]].forEach(([k,v])=>document.querySelector(`meta[property="${k}"]`)?.setAttribute('content',v));[['twitter:title',seoTitle],['twitter:description',seoDesc],['twitter:image',new URL(img,'https://bandfactory.store/').href]].forEach(([k,v])=>document.querySelector(`meta[name="${k}"]`)?.setAttribute('content',v));
  $id('itemName').textContent=title;$id('itemCrumb').textContent=title;$id('itemDescription').textContent=currentItem.description||'';$id('itemDetailsAccordion').textContent=currentItem.description||'';$id('itemImage').src=img;$id('itemImage').alt=title;$id('itemCategory').textContent=currentItem.category==='ribbed'?'Ribbed Hairband':(categoryInfo?.name||'Band Factory Collection');
  const saving=$id('itemSavingNote');if(saving){saving.innerHTML=p?BFCatalog.savingsHtml(p,compareAt):'';saving.hidden=!saving.innerHTML;}$id('itemPrice').innerHTML=p?BFCatalog.priceHtml(p,compareAt,'pdp-sale-price'):'Price available soon';
  renderBundleBuilder();
  const features=(currentView.subtitle||currentView.color||'').split('·').map(x=>x.trim()).filter(Boolean).slice(0,4);$id('itemFeatureRow').innerHTML=features.map(x=>`<span>${esc(x)}</span>`).join('');$id('itemPackNote').innerHTML=currentItem.quantityOffers?.length?'':currentItem.packSize?`<i class="fa-solid fa-layer-group"></i> ${currentItem.packSize}-piece purchase.`:'';
  renderVariantPicker();renderFulfilmentNotice();renderSizePicker();
  const gallery=[img,...(currentView.images||[]),...(currentItem.images||[])].filter((x,i,a)=>x&&a.indexOf(x)===i);itemGalleryImages=gallery;itemGalleryIndex=0;const galleryBox=$id('itemGallery');if(galleryBox){galleryBox.hidden=gallery.length<=1;if(gallery.length>1)galleryBox.innerHTML=gallery.map((url,i)=>`<button type="button" class="${i===0?'active':''}" data-gallery-index="${i}"><img src="${esc(url)}" alt="${esc(title)}"></button>`).join('');galleryBox.querySelectorAll('[data-gallery-index]').forEach(btn=>btn.onclick=()=>{const i=Number(btn.dataset.galleryIndex||0);setItemGalleryImage(i,false,true);});}ensureItemLightbox();
  bindMainImageLightbox();
  if(currentItem.category==='ribbed'&&!hasColorVariants()){$id('itemStyleArea').hidden=false;$id('itemStyles').querySelectorAll('[data-item-style]').forEach(b=>b.onclick=()=>{selectedRibbedStyle=b.dataset.itemStyle==='twisted'?'twisted':'flat';qty=1;renderItemView();});updateRibbedStyleUI();}else $id('itemStyleArea').hidden=true;
  const back=$id('itemBackLink');if(back){back.href=currentItem.category==='ribbed'?`ribbed.html?style=${selectedRibbedStyle}`:currentItem.category==='tops'?'tops.html':currentItem.category==='sets'?'sets.html':BFCatalog.categoryUrl(categoryInfo);back.innerHTML=`<i class="fa-solid fa-arrow-left"></i> Back to ${esc(categoryInfo?.name||'collection')}`;}
  updateBuy();
}
function updateBuy(){
  const variantId=hasColorVariants()?selectedVariantId:'',price=BFCatalog.price(currentItem,currentSettings,variantId),total=BFCatalog.quantityTotalPrice(currentItem,qty,variantId),btn=$id('itemAdd');$id('qtyValue').textContent=qty;if(!btn)return;
  const preorder=itemIsPreorder(),p=activeProduct(),ribbed=currentItem?.category==='ribbed'&&!hasColorVariants(),styleUnavailable=ribbed&&currentVariant()?.available===false,noStock=!preorder&&itemStock()<=0;
  btn.textContent=itemHasSizes()&&!selectedSize?'Choose a size':price?`Add to Bag · ${BF.money(total)}`:'Add to Bag';btn.disabled=p.available===false||styleUnavailable||(!preorder&&noStock)||(itemHasSizes()&&!selectedSize);
}
async function initItem(){
  const params=new URLSearchParams(location.search),id=params.get('id');selectedRibbedStyle=params.get('style')==='twisted'?'twisted':'flat';selectedVariantId=params.get('variant')||'';[allItems,currentSettings,allCategories]=await Promise.all([BFCatalog.load(),BFStore.getDoc('settings/store',{}),BFCatalog.loadCategories()]);currentItem=allItems.find(x=>x.id===id&&x.deleted!==true);if(!currentItem||!allCategories.some(c=>c.id===currentItem.category&&c.visible!==false&&c.deleted!==true)){location.href='shop.html';return;}
  if(hasColorVariants()){const v=BFCatalog.variant(currentItem,selectedVariantId);selectedVariantId=v.id;}
  let saving=$id('itemSavingNote');if(!saving&&$id('itemPrice')){saving=document.createElement('div');saving.id='itemSavingNote';$id('itemPrice').insertAdjacentElement('afterend',saving);}
  $id('qtyMinus').onclick=()=>{qty=Math.max(1,qty-1);showError();updateBuy();};$id('qtyPlus').onclick=()=>{if(itemHasSizes()&&!selectedSize)return showError('Choose a size first.');if(currentItem?.category==='ribbed'&&!hasColorVariants()&&currentVariant()?.available===false)return showError(`${selectedRibbedStyle==='twisted'?'Twisted':'Flat'} is currently unavailable in this colour.`);const stock=itemStock();if(!itemIsPreorder()&&stock&&qty>=stock)return showError(`Only ${stock} ${stock===1?'piece is':'pieces are'} available right now.`);qty+=1;showError();updateBuy();};$id('itemAdd').onclick=()=>{if(itemHasSizes()&&!selectedSize)return showError('Choose a size first.');if(currentItem?.category==='ribbed'&&!hasColorVariants()&&currentVariant()?.available===false)return showError(`${selectedRibbedStyle==='twisted'?'Twisted':'Flat'} is currently unavailable in this colour.`);const stock=itemStock();if(!itemIsPreorder()){if(stock<=0)return showError('This option is currently sold out.');if(qty>stock)return showError(`Only ${stock} ${stock===1?'piece is':'pieces are'} available right now.`);}else if(activeProduct().available===false)return showError('This option is not available for pre-order.');const p=BFCatalog.price(currentItem,currentSettings,hasColorVariants()?selectedVariantId:'');BF.addCatalogProduct(currentItem,selectedSize,p,currentImage(),qty,selectedRibbedStyle,selectedVariantId);qty=1;updateBuy();};
  renderItemView();
}
document.addEventListener('DOMContentLoaded',initItem);
