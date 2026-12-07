
// Preserve the shopper's first known acquisition source across pages so checkout attribution remains useful.
(function captureBandFactoryAttribution(){
  const key='bf_attribution';
  try{
    const existing=JSON.parse(localStorage.getItem(key)||'{}');
    if(existing.capturedAt)return;
    const q=new URLSearchParams(location.search),ref=document.referrer||'';let detected='Direct / Unknown';
    const utm=q.get('utm_source');
    if(utm)detected=utm;
    else if(/tiktok/i.test(ref))detected='TikTok';
    else if(/instagram/i.test(ref))detected='Instagram';
    else if(/snapchat/i.test(ref))detected='Snapchat';
    else if(/wa\.me|whatsapp/i.test(ref))detected='WhatsApp';
    else if(/google/i.test(ref))detected='Google';
    else if(ref&&!ref.startsWith(location.origin))detected='Referral';
    localStorage.setItem(key,JSON.stringify({detectedSource:detected,utmSource:utm||'',utmMedium:q.get('utm_medium')||'',utmCampaign:q.get('utm_campaign')||'',landingPage:location.pathname+location.search,referrer:ref,capturedAt:new Date().toISOString()}));
  }catch(error){console.warn('[Band Factory] Attribution could not be saved.',error)}
})();

function bfLocalSmoothAsset(value){return typeof value==='string'&&/res\.cloudinary\.com/i.test(value)?'':(value||'');}

const BF = {
  products: {
    smooth: { id:'smooth', name:'Smooth Hairband', price:10,
      // IMAGE: DEFAULT PRODUCT FALLBACK - replace if you want a different fallback photo.
      image:'images/hero.webp' }
  },
  colors: [
    [
        "Pink",
        "#FF4A8D"
    ],
    [
        "Black",
        "#141414"
    ],
    [
        "White",
        "#F7F4EF"
    ],
    [
        "Gray",
        "#8C8C8C"
    ],
    [
        "Ash",
        "#B8ADA7"
    ],
    [
        "Red",
        "#FF0000"
    ],
    [
        "Blue Black",
        "#18202B"
    ],
    [
        "Baby Blue",
        "#ADCFE4"
    ],
    [
        "Royal Blue",
        "#2852AF"
    ],
    [
        "Nude",
        "#CAA38F"
    ],
    [
        "Mint",
        "#A9CFBD"
    ],
    [
        "Mustard",
        "#C89E3C"
    ],
    [
        "Dark Brown",
        "#56392F"
    ],
    [
        "Chocolate Brown",
        "#714B3D"
    ],
    [
        "Army Green",
        "#68705B"
    ],
    [
        "Peach",
        "#F97272"
    ],
    [
        "Burgundy",
        "#48020C"
    ],
    [
        "Teal Blue",
        "#017F7C"
    ],
    [
        "Ivory",
        "#ebdccc"
    ],
    [
        "Orange",
        "#f97123"
    ],
    [
        "Off White",
        "#e9e1db"
    ],
    [
        "Baby Pink",
        "#efc0c7"
    ],
    [
        "Chatreuse",
        "#c2c834"
    ],
    [
        "Purple",
        "#59306d"
    ],
    [
        "Pistachio",
        "#baba99"
    ],
    [
        "Green",
        "#10894f"
    ],
    [
        "Mocha",
        "#b09387"
    ],
    [
        "Emerald Green",
        "#013827"
    ],
    [
        "Lilac",
        "#ab8bcc"
    ]
],
  smoothPalette: [
    {
        "name": "Pink",
        "twistedImage": "",
        "hex": "#FF4A8D",
        "flatImage": "",
        "image": ""
    },
    {
        "name": "Black",
        "image": "",
        "twistedImage": "",
        "flatImage": "",
        "hex": "#141414"
    },
    {
        "image": "",
        "name": "White",
        "twistedImage": "",
        "hex": "#F7F4EF",
        "flatImage": ""
    },
    {
        "name": "Gray",
        "twistedImage": "",
        "flatImage": "",
        "hex": "#8C8C8C",
        "image": ""
    },
    {
        "hex": "#B8ADA7",
        "name": "Ash",
        "image": "",
        "twistedImage": "",
        "flatImage": ""
    },
    {
        "flatImage": "",
        "twistedImage": "",
        "hex": "#FF0000",
        "name": "Red",
        "image": ""
    },
    {
        "name": "Blue Black",
        "twistedImage": "",
        "flatImage": "",
        "hex": "#18202B",
        "image": ""
    },
    {
        "image": "",
        "flatImage": "",
        "name": "Baby Blue",
        "twistedImage": "",
        "hex": "#ADCFE4"
    },
    {
        "name": "Royal Blue",
        "flatImage": "",
        "hex": "#2852AF",
        "image": "",
        "twistedImage": ""
    },
    {
        "image": "",
        "twistedImage": "",
        "name": "Nude",
        "hex": "#CAA38F",
        "flatImage": ""
    },
    {
        "flatImage": "",
        "hex": "#A9CFBD",
        "image": "",
        "twistedImage": "",
        "name": "Mint"
    },
    {
        "name": "Mustard",
        "twistedImage": "",
        "flatImage": "",
        "hex": "#C89E3C",
        "image": ""
    },
    {
        "name": "Dark Brown",
        "image": "",
        "twistedImage": "",
        "flatImage": "",
        "hex": "#56392F"
    },
    {
        "flatImage": "",
        "name": "Chocolate Brown",
        "hex": "#714B3D",
        "image": "",
        "twistedImage": ""
    },
    {
        "name": "Army Green",
        "image": "",
        "flatImage": "",
        "hex": "#68705B",
        "twistedImage": ""
    },
    {
        "name": "Peach",
        "image": "",
        "twistedImage": "",
        "hex": "#F97272",
        "flatImage": ""
    },
    {
        "hex": "#48020C",
        "flatImage": "",
        "twistedImage": "",
        "image": "",
        "name": "Burgundy"
    },
    {
        "hex": "#017F7C",
        "name": "Teal Blue",
        "twistedImage": "",
        "flatImage": "",
        "image": ""
    },
    {
        "twistedImage": "",
        "image": "",
        "name": "Ivory",
        "flatImage": "",
        "hex": "#ebdccc"
    },
    {
        "twistedImage": "",
        "image": "",
        "hex": "#f97123",
        "flatImage": "",
        "name": "Orange"
    },
    {
        "twistedImage": "",
        "flatImage": "",
        "name": "Off White",
        "hex": "#e9e1db",
        "image": ""
    },
    {
        "name": "Baby Pink",
        "flatImage": "",
        "twistedImage": "",
        "hex": "#efc0c7",
        "image": ""
    },
    {
        "hex": "#c2c834",
        "image": "",
        "flatImage": "",
        "twistedImage": "",
        "name": "Chatreuse"
    },
    {
        "image": "",
        "twistedImage": "",
        "flatImage": "",
        "name": "Purple",
        "hex": "#59306d"
    },
    {
        "hex": "#baba99",
        "flatImage": "",
        "twistedImage": "",
        "name": "Pistachio",
        "image": ""
    },
    {
        "name": "Green",
        "image": "",
        "twistedImage": "",
        "flatImage": "",
        "hex": "#10894f"
    },
    {
        "flatImage": "",
        "image": "",
        "twistedImage": "",
        "name": "Mocha",
        "hex": "#b09387"
    },
    {
        "image": "",
        "flatImage": "",
        "twistedImage": "",
        "name": "Emerald Green",
        "hex": "#013827"
    },
    {
        "twistedImage": "",
        "image": "",
        "flatImage": "",
        "name": "Lilac",
        "hex": "#ab8bcc"
    }
],

  // Product photography is centralized in images.js.
  imageForColor(name){
    const custom=(this.smoothPalette||[]).find(x=>x.name===name),mapped=window.BF_IMAGES?.smoothFlat?.[name];
    const customImage=custom?.flatImage||custom?.image||'';
    return (/^https:\/\/res\.cloudinary\.com\//i.test(customImage)?customImage:mapped||customImage)||'images/placeholder-product.svg';
  },

imageForProduct(style='flat', name='Pink', material='smooth') {
    if(material==='ribbed'){
      const slug=String(name).toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'');
      return window.BF_IMAGES?.catalog?.[`ribbed-${slug}`] || window.BF_IMAGES?.catalog?.[`ribbed-${slug}-ribbed-hairband`] || 'images/ribbed-placeholder.svg';
    }
    const map=style==='twisted'?window.BF_IMAGES?.smoothTwisted:window.BF_IMAGES?.smoothFlat;
    const custom=(this.smoothPalette||[]).find(x=>x.name===name);
    const customImage=style==='twisted'?(custom?.twistedImage||custom?.image):(custom?.flatImage||custom?.image);
    return (/^https:\/\/res\.cloudinary\.com\//i.test(customImage||'')?customImage:map?.[name]||customImage)||(style==='twisted'?'images/twisted-placeholder.svg':'images/placeholder-product.svg');
  },

  variantData(productData={},style='flat',color='Pink'){
    return productData.styles?.[style]?.colors?.[color] || productData.colors?.[color] || {};
  },
  variantAvailable(productData={},settings={},style='flat',color='Pink'){
    const d=this.variantData(productData,style,color);
    const styleAvailable=style==='twisted'?settings.smoothTwistedAvailable!==false:settings.smoothFlatAvailable!==false;
    return settings.smoothAvailable!==false && styleAvailable && d.available!==false && Number(d.stock??1)>0;
  },
  lowStockMessage(stock,threshold=10){
    stock=Number(stock); threshold=Number(threshold||10);
    if(stock>0 && stock<=threshold) return 'Selling quickly. Limited stock is available, so order soon if this is your shade.';
    return '';
  },
  retailPrice(style='flat'){
    return Number(style==='twisted' ? (this.settings.twistedRetailPrice ?? this.settings.retailPrice ?? 10) : (this.settings.retailPrice ?? 10));
  },
  getCart(){ try{return JSON.parse(localStorage.getItem('bf_cart'))||[]}catch{return[]} },
  applyCartQuantityOffers(cart=[]){
    const groups=new Map();
    for(const line of cart){
      if(line?.type!=='catalog')continue;
      const base=Number(line.basePrice??line.price??0);line.basePrice=base;
      const offer=(Array.isArray(line.quantityOffers)?line.quantityOffers:[]).filter(x=>Number(x?.qty)>=2&&Number(x?.totalPrice)>0).sort((a,b)=>Number(a.qty)-Number(b.qty))[0];
      if(!offer){line.price=base;delete line.quantityOfferApplied;continue;}
      const key=`${line.productId||line.key}::${Number(offer.qty)}::${Number(offer.totalPrice)}`;
      if(!groups.has(key))groups.set(key,{offer,lines:[]});groups.get(key).lines.push(line);
    }
    for(const group of groups.values()){
      const qty=group.lines.reduce((sum,line)=>sum+Math.max(0,Math.floor(Number(line.qty||0))),0);
      if(qty<Number(group.offer.qty)){group.lines.forEach(line=>{line.price=Number(line.basePrice||0);delete line.quantityOfferApplied;});continue;}
      const baseTotal=group.lines.reduce((sum,line)=>sum+Number(line.basePrice||0)*Math.max(0,Math.floor(Number(line.qty||0))),0),averageBase=qty?baseTotal/qty:0,offerQty=Math.floor(Number(group.offer.qty)),packs=Math.floor(qty/offerQty),remainder=qty%offerQty,total=packs*Number(group.offer.totalPrice)+remainder*averageBase,unit=total/qty,savings=Math.max(0,baseTotal-total);
      group.lines.forEach(line=>{line.price=unit;line.quantityOfferApplied={qty:offerQty,totalPrice:Number(group.offer.totalPrice),label:group.offer.label||`${offerQty} for ${this.money(group.offer.totalPrice)}`,savings};});
    }
    return cart;
  },
  saveCart(cart){ const normalized=this.applyCartQuantityOffers(cart);localStorage.setItem('bf_cart',JSON.stringify(normalized)); this.updateBagUI(); },
  addRetail(color='Pink',qty=1,style='flat',material='smooth'){
    const cleanStyle=style==='twisted'?'twisted':'flat';
    const cleanMaterial=material==='ribbed'?'ribbed':'smooth';
    const cart=this.getCart(); const key=`retail-${cleanMaterial}-${cleanStyle}-${color}`; const found=cart.find(i=>i.key===key);
    const price=cleanMaterial==='smooth'?this.retailPrice(cleanStyle):Number(this.settings.ribbedPrice||0);
    const label=`${cleanMaterial[0].toUpperCase()+cleanMaterial.slice(1)} ${cleanStyle[0].toUpperCase()+cleanStyle.slice(1)} Hairband`;
    if(found) found.qty+=qty; else cart.push({key,type:'retail',name:label,material:cleanMaterial,style:cleanStyle,color,qty,price,image:this.imageForProduct(cleanStyle,color,cleanMaterial)});
    this.saveCart(cart); this.toast(`${qty} ${qty===1?'hairband':'hairbands'} added to your Bag`); this.openDrawer('bagDrawer');
  },
  addSimpleProduct(id,name,price,image,qty=1){
    const amount=Number(price||0); if(amount<=0)return this.toast('This item is not ready for checkout yet.');
    const cart=this.getCart(),key=`simple-${id}`,found=cart.find(i=>i.key===key);
    if(found)found.qty+=qty;else cart.push({key,type:'simple',productId:id,name,qty,price:amount,image});
    this.saveCart(cart);this.toast(`${name} added to your Bag`);this.openDrawer('bagDrawer');
  },
  addApparel(id,name,size,price,image,qty=1){
    const amount=Number(price||0),cleanSize=String(size||'').toUpperCase();if(amount<=0||!cleanSize)return this.toast('Choose a size before adding this item.');
    const cart=this.getCart(),key=`apparel-${id}-${cleanSize}`,found=cart.find(i=>i.key===key);
    if(found)found.qty+=qty;else cart.push({key,type:'apparel',productId:id,name,size:cleanSize,color:'Black',qty,price:amount,image});
    this.saveCart(cart);this.toast(`${name} · ${cleanSize} added to your Bag`);this.openDrawer('bagDrawer');
  },
  addCatalogProduct(item,size,price,image,qty=1,style='flat',variantId=''){
    const amount=Number(price||0);if(amount<=0)return this.toast('This product price has not been set yet.');
    const cleanSize=String(size||''),cleanStyle=style==='twisted'?'twisted':'flat',cleanVariant=String(variantId||''),cart=this.getCart();
    const styleKey=item.category==='ribbed'?`-${cleanStyle}`:'',variantKey=cleanVariant?`-v-${cleanVariant}`:'',key=`catalog-${item.id}${variantKey}${styleKey}-${cleanSize||'one'}`;
    const found=cart.find(i=>i.key===key),fulfilment=window.BFCatalog?.fulfilment?.(item)||{type:'standard',date:''},view=cleanVariant&&window.BFCatalog?.variantView?.(item,cleanVariant)?window.BFCatalog.variantView(item,cleanVariant):item;
    const line={key,type:'catalog',productId:item.id,variantId:cleanVariant,name:item.category==='ribbed'?`${cleanStyle[0].toUpperCase()+cleanStyle.slice(1)} ${item.name}`:(cleanVariant&&view.color?`${item.name} · ${view.color}`:item.name),size:cleanSize,color:view.color||item.color||'',category:item.category,material:item.category==='ribbed'?'ribbed':undefined,style:item.category==='ribbed'?cleanStyle:undefined,qty,price:amount,basePrice:amount,quantityOffers:Array.isArray(item.quantityOffers)?item.quantityOffers:[],image:image||window.BFCatalog?.image?.(item,cleanStyle,cleanVariant)||'',packSize:Number(item.packSize||1),fulfilmentType:fulfilment.type,fulfilmentDate:fulfilment.date||''};
    if(found){found.qty+=qty;found.basePrice=amount;found.price=amount;found.quantityOffers=line.quantityOffers;found.fulfilmentType=line.fulfilmentType;found.fulfilmentDate=line.fulfilmentDate;found.color=line.color;found.image=line.image;}else cart.push(line);
    this.saveCart(cart);this.toast(`${item.name} added to your Bag`);this.openDrawer('bagDrawer');
  },
  addWholesaleProduct(item,size='',qty=1,variantId=''){
    const cleanSize=String(size||''),cleanVariant=String(variantId||'');
    const wholesale=window.BFCatalog?.wholesale?.(item)||{enabled:false,minQty:1,tiers:[]};
    if(!wholesale.enabled)return this.toast('This product is not available for wholesale right now.');
    const cleanQty=Math.max(wholesale.minQty,Math.floor(Number(qty||wholesale.minQty))),unitPrice=Number(window.BFCatalog?.wholesalePriceForQty?.(item,cleanQty)||0);
    if(unitPrice<=0)return this.toast('Wholesale pricing has not been set for this product yet.');
    const view=cleanVariant&&window.BFCatalog?.variantView?.(item,cleanVariant)?window.BFCatalog.variantView(item,cleanVariant):item;
    if(view.sizes&&Object.keys(view.sizes).length&&!cleanSize)return this.toast('Choose a size before adding this wholesale item.');
    const cart=this.getCart(),key=`wholesale-product-${item.id}${cleanVariant?`-v-${cleanVariant}`:''}-${cleanSize||'one'}`,found=cart.find(i=>i.key===key),fulfilment=window.BFCatalog?.fulfilment?.(item)||{type:'standard',date:''};
    const line={key,type:'wholesale-product',productId:item.id,variantId:cleanVariant,name:cleanVariant&&view.color?`${item.name} · ${view.color}`:item.name,size:cleanSize,qty:cleanQty,price:unitPrice,image:window.BFCatalog?.image?.(item,'flat',cleanVariant)||item.image||'',category:item.category||'',color:view.color||item.color||'',fulfilmentType:fulfilment.type,fulfilmentDate:fulfilment.date||'',wholesaleMinQty:wholesale.minQty,wholesaleTiers:wholesale.tiers,packSize:Number(item.packSize||1)};
    if(found){found.qty+=cleanQty;found.price=Number(window.BFCatalog?.wholesalePriceForQty?.(item,found.qty)||unitPrice);found.wholesaleTiers=wholesale.tiers;found.wholesaleMinQty=wholesale.minQty;}else cart.push(line);
    this.saveCart(cart);this.toast(`${item.name} wholesale added to your Bag`);this.openDrawer('bagDrawer');
  },
  addWholesaleProductMix(item,totalQty=0,unitPrice=0,selections=[]){
    const wholesale=window.BFCatalog?.wholesale?.(item)||{enabled:false,minQty:1,tiers:[]};
    const cleanTotal=Math.max(0,Math.floor(Number(totalQty||0))),cleanSelections=Array.isArray(selections)?selections.map(sel=>({variantId:String(sel?.variantId||''),size:String(sel?.size||''),qty:Math.max(0,Math.floor(Number(sel?.qty||0)))})).filter(sel=>sel.qty>0):[];
    if(!wholesale.enabled)return this.toast('This product is not available for wholesale right now.');
    if(cleanTotal<wholesale.minQty)return this.toast(`Choose at least ${wholesale.minQty} pieces.`);
    const calculatedTotal=cleanSelections.reduce((sum,sel)=>sum+sel.qty,0);if(calculatedTotal!==cleanTotal)return this.toast('Please review your colour and size quantities.');
    const price=Number(unitPrice||window.BFCatalog?.wholesalePriceForQty?.(item,cleanTotal)||0);if(price<=0)return this.toast('Wholesale pricing has not been set for this quantity yet.');
    const fulfilment=window.BFCatalog?.fulfilment?.(item)||{type:'standard',date:''};
    const mixId=`wpmix-${Date.now().toString(36)}-${Math.random().toString(36).slice(2,7)}`;
    const cart=this.getCart();
    cleanSelections.forEach(sel=>{
      const view=sel.variantId&&window.BFCatalog?.variantView?.(item,sel.variantId)?window.BFCatalog.variantView(item,sel.variantId):item;
      const colour=view?.color||item.color||'';
      cart.push({key:`wholesale-product-${item.id}-mix-${mixId}-${sel.variantId||'default'}-${sel.size||'one'}`,type:'wholesale-product',productId:item.id,variantId:sel.variantId,name:colour?`${item.name} · ${colour}`:item.name,size:sel.size,qty:sel.qty,price,image:view?.image||window.BFCatalog?.image?.(item,'flat',sel.variantId)||item.image||'',category:item.category||'',color:colour,fulfilmentType:fulfilment.type,fulfilmentDate:fulfilment.date||'',wholesaleMinQty:wholesale.minQty,wholesaleTiers:wholesale.tiers,wholesaleMixId:mixId,wholesaleMixProductId:item.id,wholesaleMixTotalQty:cleanTotal,packSize:Number(item.packSize||1)});
    });
    this.saveCart(cart);this.toast(`${cleanTotal} wholesale pieces added to your Bag`);this.openDrawer('bagDrawer');
  },
  addWholesale(bundle,allocations,mode='custom',style='flat',material='smooth',styleAllocations=null){
    const cart=this.getCart();
    const cleanStyle=['flat','twisted','mixed'].includes(style)?style:'flat';
    const prettyStyle=cleanStyle==='mixed'?'Mixed':cleanStyle[0].toUpperCase()+cleanStyle.slice(1);
    const modeLabel=mode==='standard'?'Standard Wholesale':'Custom Colour Wholesale';
    const materialLabel=material[0].toUpperCase()+material.slice(1);
    const split=styleAllocations||{[cleanStyle]:bundle.pieces};

    let summary='';
    if(mode==='standard'){
      const splitText=cleanStyle==='mixed'?` · ${Number(split.flat||0)} Flat + ${Number(split.twisted||0)} Twisted`:'';
      summary=bundle.productName?`${bundle.productName} · Flat · GH₵10 each`:`Colours selected and mixed by Band Factory based on availability${splitText}`;
    }else if(cleanStyle==='mixed'&&allocations&&typeof allocations==='object'){
      const styleLines=['flat','twisted'].map(kind=>{
        const entries=Object.entries(allocations[kind]||{}).filter(([,q])=>Number(q)>0).map(([c,q])=>`${q} ${c}`).join(', ');
        return `${kind[0].toUpperCase()+kind.slice(1)} (${Number(split[kind]||0)}): ${entries||'No colours'}`;
      });
      summary=`${Number(split.flat||0)} Flat + ${Number(split.twisted||0)} Twisted · ${styleLines.join(' · ')}`;
    }else{
      summary=Object.entries(allocations||{}).filter(([,q])=>Number(q)>0).map(([c,q])=>`${q} ${c}`).join(' · ');
    }

    cart.push({
      key:`wholesale-${Date.now()}`,
      type:'wholesale',
      wholesaleMode:mode,
      name:bundle.productName?`${bundle.pieces} Piece ${bundle.productName} Ribbed Wholesale`:`${bundle.pieces} Piece ${materialLabel} ${prettyStyle} ${modeLabel}`,
      material,
      style:cleanStyle,
      styleAllocations:split,
      allocations,
      qty:1,
      price:bundle.price,
      // IMAGE: WHOLESALE BAG THUMBNAIL - replace this with your stacked/bulk hairband photo.
      image:bundle.image||'images/shopping.jpg',
      bundlePieces:bundle.pieces,
      wholesaleProductId:bundle.productId||'',
      wholesaleProductName:bundle.productName||'',
      lockedBundleQty:!!bundle.productName,
      summary
    });
    this.saveCart(cart); this.toast('Wholesale bundle added to your Bag'); this.openDrawer('bagDrawer');
  },
  cartCount(){return this.getCart().reduce((n,i)=>n+Number(i.qty||1),0)},
  cartSubtotal(){return this.applyCartQuantityOffers(this.getCart()).reduce((s,i)=>s+Number(i.price||0)*Number(i.qty||0),0)},
  money(v){return `GHS ${Number(v).toFixed(2).replace('.00','')}`},
  updateBagUI(){document.querySelectorAll('[data-bag-count]').forEach(el=>el.textContent=this.cartCount());this.renderBag()},
  renderBag(){
    const body=document.querySelector('[data-bag-body]'); if(!body)return; const cart=this.applyCartQuantityOffers(this.getCart());
    const totalEl=document.querySelector('[data-bag-total]'); if(totalEl) totalEl.textContent=this.money(this.cartSubtotal());
    const countText=document.querySelector('[data-bag-items-text]'); if(countText) countText.textContent=`${this.cartCount()} ${this.cartCount()===1?'item':'items'}`;
    if(!cart.length){body.innerHTML=`<div class="empty-state"><h3>Your Bag is waiting.</h3><p>Choose a product you love or build a wholesale order.</p><a class="btn" href="shop.html">Shop the collection</a></div>`;return}
    body.innerHTML=cart.map((i,idx)=>{const meta=i.type==='wholesale'?`${(i.material||'smooth')[0].toUpperCase()+(i.material||'smooth').slice(1)} · ${(i.style||'flat')[0].toUpperCase()+(i.style||'flat').slice(1)} · ${i.summary}`:i.type==='wholesale-product'?`Wholesale${i.color?` · ${i.color}`:''}${i.size?` · Size ${i.size}`:''} · ${i.qty} units`:i.type==='apparel'?`Black · Size ${i.size}`:i.type==='simple'?'Band Factory collection':`${i.color||i.category||'Product'}${i.style?` · ${(i.style||'flat')[0].toUpperCase()+(i.style||'flat').slice(1)}`:''}`;const preorder=(i.fulfilmentType==='preorder'||i.preorder===true);return `<div class="bag-row"><div class="bag-thumb"><img src="${i.image}" alt="${i.name}"></div><div><p class="bag-name">${i.name}</p><p class="bag-meta">${meta}${preorder?' · Pre-order':''}${i.quantityOfferApplied?` · ${i.quantityOfferApplied.label} applied`:''}</p><div class="bag-line"><strong>${this.money(i.price*i.qty)}</strong><div class="qty-control"><button data-cart-minus="${idx}" aria-label="Decrease quantity">−</button><span>${i.qty}</span><button data-cart-plus="${idx}" aria-label="Increase quantity">+</button></div></div><button class="remove-link" data-cart-remove="${idx}">Remove</button></div></div>`}).join('');
    body.querySelectorAll('[data-cart-plus]').forEach(b=>b.onclick=()=>this.changeQty(+b.dataset.cartPlus,1));body.querySelectorAll('[data-cart-minus]').forEach(b=>b.onclick=()=>this.changeQty(+b.dataset.cartMinus,-1));body.querySelectorAll('[data-cart-remove]').forEach(b=>b.onclick=()=>this.remove(+b.dataset.cartRemove));
  },
  async managedCartStockError(cart){
    if(typeof BFStore==='undefined')return '';
    try{
      const [settings,productData,apparelData,catalogData]=await Promise.all([BFStore.getDoc('settings/store',{}),BFStore.getDoc('products/smooth',{colors:{},styles:{}}),BFStore.getDoc('products/spandexTubeTop',{name:'Spandex Tube Top',price:64,color:'Black',sizes:{XS:{stock:3,available:true},S:{stock:4,available:true},M:{stock:3,available:true},L:{stock:3,available:true},XL:{stock:3,available:true},'2XL':{stock:3,available:true}}}),BFStore.getDoc('products/catalog',{items:[]})]);
      const remaining={flat:{},twisted:{}};
      const colors=new Set([...(this.colors||[]).map(x=>x[0]),...Object.keys(productData.colors||{}),...Object.keys(productData.styles?.flat?.colors||{}),...Object.keys(productData.styles?.twisted?.colors||{})]);
      for(const style of ['flat','twisted']) for(const color of colors){
        const d=this.variantData(productData,style,color);
        remaining[style][color]=this.variantAvailable(productData,settings,style,color)?Math.max(0,Number(d.stock??0)):0;
      }
      const take=(style,color,qty,label)=>{
        qty=Math.max(0,Number(qty||0));const have=Math.max(0,Number(remaining[style]?.[color]||0));
        if(qty>have)throw new Error(have>0?`Only ${have} ${label} ${have===1?'is':'are'} available right now.`:`${label} is sold out right now.`);
        remaining[style][color]=have-qty;
      };
      const takeStandard=(style,qty,label)=>{
        let need=Math.max(0,Number(qty||0));const choices=Object.entries(remaining[style]||{}).filter(([,stock])=>stock>0).sort((a,b)=>b[1]-a[1]);
        const total=choices.reduce((sum,[,stock])=>sum+stock,0);
        if(total<need)throw new Error(`Only ${total} ${style} wholesale piece${total===1?' is':'s are'} available for ${label} right now.`);
        for(const [color,stock] of choices){if(need<=0)break;const used=Math.min(stock,need);remaining[style][color]-=used;need-=used;}
      };
      const stockCatalogById=Object.fromEntries((window.BF_CATALOG_DEFAULTS||[]).map(x=>[x.id,x]));(catalogData?.items||[]).forEach(x=>{stockCatalogById[x.id]={...(stockCatalogById[x.id]||{}),...x};});const ribbedItems=JSON.parse(JSON.stringify(Object.values(stockCatalogById)));
      const printIds=new Set(['ribbed-cherry-milk','ribbed-navy-milk','ribbed-noir-gold']);
      const ribbedVariant=(product,style)=>{product.styles=product.styles||{};return {...(style==='flat'?{stock:Number(product.stock||0),available:product.available!==false}:{stock:0,available:false}),...(product.styles[style]||{})}};
      const takeRibbedProduct=(product,style,qty,label)=>{style=style==='twisted'?'twisted':'flat';qty=Math.max(0,Number(qty||0));const d=ribbedVariant(product,style),have=d.available===false?0:Math.max(0,Number(d.stock||0));if(qty>have)throw new Error(have>0?`Only ${have} ${label} ${have===1?'is':'are'} available right now.`:`${label} is sold out right now.`);product.styles[style]={...d,stock:have-qty};if(style==='flat')product.stock=have-qty;};
      const takeRibbedStandard=(style,qty,label)=>{let need=Math.max(0,Number(qty||0));const choices=ribbedItems.filter(x=>x.category==='ribbed'&&!printIds.has(x.id)).map(product=>({product,d:ribbedVariant(product,style)})).filter(x=>x.d.available!==false&&Number(x.d.stock)>0).sort((a,b)=>Number(b.d.stock)-Number(a.d.stock));const total=choices.reduce((sum,x)=>sum+Number(x.d.stock||0),0);if(total<need)throw new Error(`Only ${total} Ribbed ${style} wholesale piece${total===1?' is':'s are'} available for ${label} right now.`);for(const x of choices){if(need<=0)break;const used=Math.min(Number(ribbedVariant(x.product,style).stock||0),need);takeRibbedProduct(x.product,style,used,`${x.product.name} ${style}`);need-=used;}};
      for(const item of cart){
        const preorder=item.fulfilmentType==='preorder'||item.preorder===true||item.fulfilment?.type==='preorder';
        if(preorder&&(item.type==='catalog'||item.type==='wholesale-product'))continue;
        if(item.type==='catalog'&&item.category==='ribbed'){
          const product=ribbedItems.find(x=>x.id===item.productId);if(!product)throw new Error('That Ribbed Hairband is no longer available.');takeRibbedProduct(product,item.style==='twisted'?'twisted':'flat',Number(item.qty||0),`${item.color||product.name} Ribbed ${item.style||'flat'}`);continue;
        }
        if(item.type==='wholesale'&&item.material==='ribbed'){
          const mult=Math.max(1,Number(item.qty||1));
          if(item.wholesaleProductId){const product=ribbedItems.find(x=>x.id===item.wholesaleProductId);if(!product)throw new Error('That Ribbed print is no longer available.');takeRibbedProduct(product,'flat',Number(item.bundlePieces||0)*mult,item.wholesaleProductName||product.name);continue;}
          if(item.wholesaleMode==='custom'&&item.allocations){if(item.style==='mixed'){for(const style of ['flat','twisted'])for(const [color,qty] of Object.entries(item.allocations?.[style]||{})){const product=ribbedItems.find(x=>x.category==='ribbed'&&!printIds.has(x.id)&&String(x.color||'').toLowerCase()===String(color).toLowerCase());if(!product)throw new Error(`${color} Ribbed is no longer available.`);takeRibbedProduct(product,style,Number(qty)*mult,`${color} Ribbed ${style}`);}}else{const style=item.style==='twisted'?'twisted':'flat';for(const [color,qty] of Object.entries(item.allocations||{})){const product=ribbedItems.find(x=>x.category==='ribbed'&&!printIds.has(x.id)&&String(x.color||'').toLowerCase()===String(color).toLowerCase());if(!product)throw new Error(`${color} Ribbed is no longer available.`);takeRibbedProduct(product,style,Number(qty)*mult,`${color} Ribbed ${style}`);}}}else if(item.style==='mixed'){takeRibbedStandard('flat',Number(item.styleAllocations?.flat||0)*mult,'this Ribbed Mixed bundle');takeRibbedStandard('twisted',Number(item.styleAllocations?.twisted||0)*mult,'this Ribbed Mixed bundle');}else takeRibbedStandard(item.style==='twisted'?'twisted':'flat',Number(item.bundlePieces||0)*mult,`this Ribbed ${item.style||'flat'} bundle`);continue;
        }
        if((item.material||'smooth')!=='smooth')continue;
        if(item.type==='retail'){
          const style=item.style==='twisted'?'twisted':'flat';take(style,item.color,Number(item.qty||0),`${item.color} ${style} hairband${Number(item.qty||0)===1?'':'s'}`);
        }else if(item.type==='wholesale'){
          const mult=Math.max(1,Number(item.qty||1));
          if(item.wholesaleMode==='custom'&&item.allocations){
            if(item.style==='mixed'){
              for(const style of ['flat','twisted'])for(const [color,qty] of Object.entries(item.allocations?.[style]||{}))take(style,color,Number(qty)*mult,`${color} ${style} hairbands`);
            }else{
              const style=item.style==='twisted'?'twisted':'flat';for(const [color,qty] of Object.entries(item.allocations||{}))take(style,color,Number(qty)*mult,`${color} ${style} hairbands`);
            }
          }else if(item.style==='mixed'){
            takeStandard('flat',Number(item.styleAllocations?.flat||0)*mult,'this Standard Mixed bundle');
            takeStandard('twisted',Number(item.styleAllocations?.twisted||0)*mult,'this Standard Mixed bundle');
          }else{
            const style=item.style==='twisted'?'twisted':'flat';takeStandard(style,Number(item.bundlePieces||0)*mult,`this Standard ${style} bundle`);
          }
        }else if(item.type==='catalog'){
          const product=ribbedItems.find(x=>x.id===item.productId);if(product&&!((item.fulfilmentType==='preorder'||item.preorder===true))){const view=item.variantId&&product.variants?.length?window.BFCatalog.variantView(product,item.variantId):product;const need=Math.max(0,Number(item.qty||0));let have=0;if(view.sizes&&Object.keys(view.sizes).length){const d=view.sizes?.[item.size]||{};have=d.available===false?0:Math.max(0,Number(d.stock||0));}else have=view.available===false?0:Math.max(0,Number(view.stock||0));if(need>have)throw new Error(have>0?`Only ${have} ${product.name}${have===1?' is':'s are'} available right now.`:`${product.name} is sold out right now.`);}
        }else if(item.type==='wholesale-product'){
          const product=ribbedItems.find(x=>x.id===item.productId);if(!product||product.deleted===true||product.available===false)throw new Error(`${item.name||'This product'} is not available for wholesale right now.`);if(item.fulfilmentType==='preorder'||item.preorder===true)continue;const view=item.variantId&&product.variants?.length?window.BFCatalog.variantView(product,item.variantId):product,need=Math.max(0,Number(item.qty||0));let have=0;if(view.sizes&&Object.keys(view.sizes).length){const d=view.sizes?.[item.size]||{};have=d.available===false?0:Math.max(0,Number(d.stock||0));}else have=view.available===false?0:Math.max(0,Number(view.stock||0));if(need>have)throw new Error(have>0?`Only ${have} ${item.name} unit${have===1?' is':'s are'} available right now.`:`${item.name} is sold out right now.`);
        }else if(item.type==='apparel'&&item.productId==='spandex-tube-top'){
          const size=String(item.size||'').toUpperCase(),sizeData=apparelData?.sizes?.[size]||{},have=sizeData.available===false?0:Math.max(0,Number(sizeData.stock??0)),need=Math.max(0,Number(item.qty||0));
          if(need>have)throw new Error(have>0?`Only ${have} Spandex Tube Top${have===1?' is':'s are'} left in size ${size}.`:`Size ${size} is sold out right now.`);
        }
      }
      return '';
    }catch(error){return error?.message||'That quantity is no longer available.';}
  },
  async changeQty(index,delta){
    const c=this.getCart();if(!c[index])return;
    if(c[index].lockedBundleQty&&delta>0){this.toast('Signature print wholesale is sold only as 10, 30, 50, 100 or 200-piece bundles. Choose the bundle size you want.');return;}
    const previous=Number(c[index].qty||1),previousPrice=Number(c[index].price||0),minWholesale=Math.max(1,Number(c[index].wholesaleMinQty||1));
    const next=c[index].type==='wholesale-product'?Math.max(minWholesale,previous+delta):Math.max(1,previous+delta);
    if(next===previous)return;
    c[index].qty=next;
    if(c[index].type==='wholesale-product'){
      const tiers=Array.isArray(c[index].wholesaleTiers)?c[index].wholesaleTiers:[];let tierPrice=0;for(const tier of tiers){if(next>=Number(tier.minQty||0))tierPrice=Number(tier.price||0);}if(tierPrice>0)c[index].price=tierPrice;
    }
    const needsStockCheck=delta>0&&(((c[index].material||'smooth')==='smooth'&&(c[index].type==='retail'||c[index].type==='wholesale'))||c[index].type==='apparel'||c[index].type==='catalog'||c[index].type==='wholesale-product');
    if(needsStockCheck){
      const error=await this.managedCartStockError(c);
      if(error){c[index].qty=previous;c[index].price=previousPrice;this.saveCart(c);this.toast(`That's all we've got ✨ ${error}`);return;}
    }
    this.saveCart(c);
  },
  remove(index){const c=this.getCart();c.splice(index,1);this.saveCart(c)},
  openDrawer(id){document.getElementById(id)?.classList.add('open');document.querySelector('.drawer-backdrop')?.classList.add('show');document.body.classList.add('drawer-open')},
  closeDrawers(){document.querySelectorAll('.drawer').forEach(d=>d.classList.remove('open'));document.querySelector('.drawer-backdrop')?.classList.remove('show');document.body.classList.remove('drawer-open')},
  toast(msg){let t=document.querySelector('.toast');if(!t){t=document.createElement('div');t.className='toast';document.body.appendChild(t)}t.textContent=msg;t.classList.add('show');clearTimeout(this._toast);this._toast=setTimeout(()=>t.classList.remove('show'),2300)},
  settings:{ retailPrice:10, twistedRetailPrice:10, smoothFlatAvailable:true, smoothTwistedAvailable:true, heroTitle:'EVERYDAY ESSENTIALS. REIMAGINED.', heroCopy:'Thoughtful pieces made to finish the look - starting with our signature hairbands, with more everyday essentials to come.', wholesaleHeadline:'BUY MORE. BUILD MORE.', pickupAddress:'Pickup details are shared when your order is confirmed.', dispatchDays:[3,6] },
  async loadSettings(){
    try{const data=await BFStore.getDoc('settings/store',{});this.settings={...this.settings,...data};this.products.smooth.price=Number(this.settings.retailPrice||10);document.dispatchEvent(new CustomEvent('bf:settings',{detail:this.settings}));return this.settings}catch(e){console.warn(e);return this.settings}
  },
  async loadSmoothPalette(){
    try{
      const data=await BFStore.getDoc('products/smooth',{});
      if(Array.isArray(data.palette)&&data.palette.length){
        const palette=data.palette.map(x=>{
          const flat=window.BF_IMAGES?.smoothFlat?.[x.name]||'';
          const twisted=window.BF_IMAGES?.smoothTwisted?.[x.name]||flat;
          const existingImage=bfLocalSmoothAsset(x.image),existingFlat=bfLocalSmoothAsset(x.flatImage),existingTwisted=bfLocalSmoothAsset(x.twistedImage);
          const isCloudinary=value=>/^https:\/\/res\.cloudinary\.com\//i.test(String(value||''));
          return {...x,
            image:isCloudinary(existingImage)?existingImage:(flat||existingImage),
            flatImage:isCloudinary(existingFlat||existingImage)?(existingFlat||existingImage):(flat||existingFlat||existingImage),
            twistedImage:isCloudinary(existingTwisted||existingImage)?(existingTwisted||existingImage):(twisted||existingTwisted||existingImage)
          };
        });
        this.colors=palette.filter(x=>x&&x.deleted!==true&&x.visible!==false&&x.name).map(x=>[String(x.name),x.hex||'#d9d9d9']);
        this.smoothPalette=palette;
      }
      return this.colors;
    }catch(e){console.warn(e);return this.colors}
  },
  async getApprovedReviews(){try{return await BFStore.listWhere('reviews','status','==','approved')}catch{return[]}},
  async submitReview(data){
    const review={...data,status:'pending',submittedAt:new Date().toISOString()};
    const id=await BFStore.add('reviews',review);
    await BFStore.notify('review','New review awaiting approval',`${data.name} left a ${data.rating}-star review.`,{reviewId:id});
    BFEmail.sendReviewEmails({id}).catch(console.error);
    return id;
  },
async subscribe(email,name=''){
  const normalized = String(email || '').trim().toLowerCase();

  if (!normalized) {
    throw new Error('Email address is required.');
  }

  const id = await BFStore.add('subscribers', {
    email: normalized,
    name: String(name || '').trim(),
    status: 'active',
    source: 'homepage'
  });

  await BFStore.notify(
    'subscriber',
    'New updates subscriber',
    `${normalized} joined the Band Factory updates list.`,
    { email: normalized }
  );

  BFEmail.sendNewsletterWelcome({id}).catch(console.error);
}
};
function addDistributionNavLinks(){
  const addAfterWholesale=(container,mobile=false)=>{
    if(!container)return;
    const existing=container.querySelector('a[href="distribution.html"]');
    if(existing)return;
    const wholesale=container.querySelector('a[href="wholesale.html"]');
    if(!wholesale)return;
    const link=document.createElement('a');
    link.href='distribution.html';
    link.textContent=mobile?'Distribution Portal':'Distribution';
    if(!mobile)link.className='nav-link';
    if(document.body.classList.contains('distribution-page'))link.setAttribute('aria-current','page');
    wholesale.insertAdjacentElement('afterend',link);
  };
  addAfterWholesale(document.querySelector('.nav-left'));
  addAfterWholesale(document.querySelector('.mobile-menu'),true);
}

function buildSearchIndex(){
  const colourItems=BF.colors.map(([name])=>({title:`${name} Smooth Hairband`,meta:'Smooth Hairband · Retail',url:`product.html?color=${encodeURIComponent(name)}`,image:BF.imageForColor(name),terms:`${name} smooth flat twisted hairband retail colour color`}));
  const ribbed=[['Cherry Milk','ribbed-cherry-milk'],['Navy Milk','ribbed-navy-milk'],['Noir Gold','ribbed-noir-gold'],['Black','ribbed-black'],['White','ribbed-white'],['Yellow','ribbed-yellow'],['Baby Pink','ribbed-baby-pink'],['Hot Pink','ribbed-hot-pink'],['Chartreuse','ribbed-olive'],['Green','ribbed-teal'],['Orange','ribbed-orange'],['Burgundy','ribbed-burgundy'],['Caramel','ribbed-mustard'],['Flamingo','ribbed-flamingo']].map(([name,id])=>({title:name.includes('Milk')||name==='Noir Gold'?name:`${name} Ribbed Hairband`,meta:'Ribbed Hairband',url:`item.html?id=${id}`,image:window.BF_IMAGE?.(id),terms:`${name} ribbed hairband colour color print`}));
  const products=[
    {title:'Spandex Tube Top',meta:'Basics · Tops',url:'tube-top.html',image:'images/new.jpeg',terms:'spandex tube top black xs s m l xl 2xl top basics'},
    {title:'Second Skin Tee',meta:'Dark Brown · GHS 70',url:'item.html?id=second-skin-tee',image:window.BF_IMAGE?.('second-skin-tee'),terms:'second skin tee dark brown top basics small medium large xl 2xl'},
    {title:'Essential Vest Top',meta:'3-piece set · Black, Coral and White',url:'item.html?id=essential-vest-top',image:window.BF_IMAGE?.('essential-vest-top'),terms:'essential vest top black coral white 3 piece pack basics'},
    {title:'Second Skin Long Sleeve',meta:'3-piece top pack · White, Blue Black and Nude',url:'item.html?id=second-skin-long-sleeve',image:window.BF_IMAGE?.('second-skin-long-sleeve'),terms:'second skin long sleeve white blue black nude top tops basics'},
    {title:'Second Skin Set',meta:'White · GHS 160',url:'item.html?id=second-set',image:window.BF_IMAGE?.('second-set'),terms:'second skin set white hairband basics'}
  ];
  return [...colourItems,...ribbed,...products,
    {title:'Smooth Hairbands',meta:'Flat and Twisted',url:'smooth.html',terms:'smooth hairbands flat twisted shop'},
    {title:'Ribbed Hairbands',meta:'11 colours and print collection',url:'ribbed.html',terms:'ribbed hairbands shop cherry navy noir'},
    {title:'Tops',meta:'Band Factory Basics',url:'tops.html',terms:'tops basics clothing apparel'},
    {title:'Sets',meta:'Band Factory Basics',url:'sets.html',terms:'sets basics clothing apparel'},
    {title:'Wholesale',meta:'Choose hairbands or other products',url:'wholesale.html',terms:'wholesale bulk reseller business'},
    {title:'Hairbands Wholesale',meta:'Smooth and Ribbed',url:'hairbands-wholesale.html',terms:'wholesale standard custom colour mix bulk reseller hairbands smooth ribbed'},
    {title:'Other Products Wholesale',meta:'Wholesale clothing and products',url:'wholesale-products.html',terms:'wholesale products tops clothing bulk reseller'},
    {title:'Distribution Portal',meta:'Become a Band Factory distributor',url:'distribution.html',terms:'distribution distributor programme program reseller apply business bulk stockist'},
    {title:'Reviews',meta:'Customer Reviews',url:'index.html#reviews',terms:'reviews feedback worn loved customers'},
    {title:'Delivery and Pickup',meta:'Order fulfilment information',url:'checkout.html',terms:'delivery pickup dispatch wednesday saturday checkout'},
    {title:'Contact Band Factory',meta:'Questions and order help',url:'contact.html',terms:'contact whatsapp email help support'}];
}
function setupSiteSearch(){
  const overlay=document.getElementById('siteSearch'),input=document.getElementById('siteSearchInput'),results=document.getElementById('siteSearchResults'); if(!overlay||!input)return;
  let index=buildSearchIndex();
  (async()=>{try{await BF.loadSmoothPalette();if(window.BFCatalog){const [items,categories]=await Promise.all([BFCatalog.load(),BFCatalog.loadCategories()]),visible=categories.filter(c=>c.visible!==false&&c.deleted!==true),visibleIds=new Set(visible.map(c=>c.id));const smoothVisible=visibleIds.has('smooth');const dynamic=[];if(smoothVisible)for(const [name] of BF.colors)dynamic.push({title:`${name} Smooth Hairband`,meta:'Smooth Hairband · Retail',url:`product.html?color=${encodeURIComponent(name)}`,image:BF.imageForColor(name),terms:`${name} smooth flat twisted hairband retail colour color`});for(const c of visible)dynamic.push({title:c.name,meta:c.eyebrow||'Collection',url:BFCatalog.categoryUrl(c),image:c.image||'',terms:`${c.name} ${c.description||''} collection shop category`});for(const item of items.filter(x=>x.deleted!==true&&visibleIds.has(x.category)&&x.available!==false))dynamic.push({title:item.name,meta:(visible.find(c=>c.id===item.category)?.name||'Product'),url:item.id==='spandex-tube-top'?'tube-top.html':`item.html?id=${encodeURIComponent(item.id)}`,image:BFCatalog.image(item),terms:`${item.name} ${item.subtitle||''} ${item.color||''} ${item.description||''}`});index=[...dynamic,{title:'Wholesale',meta:'Choose hairbands or other products',url:'wholesale.html',terms:'wholesale bulk reseller business'},{title:'Hairbands Wholesale',meta:'Smooth and Ribbed',url:'hairbands-wholesale.html',terms:'wholesale standard custom colour mix bulk reseller hairbands'},{title:'Other Products Wholesale',meta:'Wholesale clothing and products',url:'wholesale-products.html',terms:'wholesale products tops clothing bulk reseller'},{title:'Distribution Portal',meta:'Become a Band Factory distributor',url:'distribution.html',terms:'distribution distributor programme program reseller apply business bulk stockist'},{title:'Reviews',meta:'Customer Reviews',url:'index.html#reviews',terms:'reviews feedback worn loved customers'},{title:'Contact Band Factory',meta:'Questions and order help',url:'contact.html',terms:'contact whatsapp email help support'}];}}catch(e){console.warn('[Band Factory] Search catalogue could not refresh.',e)}})();
  const render=q=>{const term=q.trim().toLowerCase();const found=term?index.filter(x=>(x.title+' '+x.meta+' '+x.terms).toLowerCase().includes(term)).slice(0,8):index.slice(0,6);results.innerHTML=found.map(x=>`<a class="search-result" href="${x.url}">${x.image?`<img src="${x.image}" alt="">`:`<span class="search-result-icon"><i class="fa-solid fa-arrow-right"></i></span>`}<span><strong>${x.title}</strong><small>${x.meta}</small></span><i class="fa-solid fa-arrow-up-right-from-square"></i></a>`).join('')||'<div class="search-empty">No results found. Try a product name, colour or category.</div>'};
  const open=()=>{overlay.classList.add('open');overlay.setAttribute('aria-hidden','false');document.body.classList.add('search-open');render(input.value);setTimeout(()=>input.focus(),100)};
  const close=()=>{overlay.classList.remove('open');overlay.setAttribute('aria-hidden','true');document.body.classList.remove('search-open')};
  document.querySelectorAll('[data-open-search]').forEach(b=>b.addEventListener('click',open));document.querySelectorAll('[data-close-search]').forEach(b=>b.addEventListener('click',close));overlay.addEventListener('click',e=>{if(e.target===overlay)close()});input.addEventListener('input',()=>render(input.value));document.addEventListener('keydown',e=>{if(e.key==='Escape'&&overlay.classList.contains('open'))close();if((e.metaKey||e.ctrlKey)&&e.key.toLowerCase()==='k'){e.preventDefault();open()}});
}

function sharedShell() {
  const shell = document.createElement('div');

  shell.innerHTML = `
    <div class="search-overlay" id="siteSearch" aria-hidden="true">
      <div class="search-shell">
        <div class="search-top">
          <span class="eyebrow">Search Band Factory</span>
          <button
            type="button"
            class="search-close"
            data-close-search
            aria-label="Close search"
          >
            ×
          </button>
        </div>

        <div class="search-field-wrap">
          <i class="fa-solid fa-magnifying-glass"></i>
          <input
            id="siteSearchInput"
            type="search"
            autocomplete="off"
            placeholder="Search Band Factory…"
            aria-label="Search Band Factory"
          >
        </div>

        <div class="search-hint">
          Search products, colours, categories, wholesale, delivery and more.
        </div>

        <div class="search-results" id="siteSearchResults"></div>
      </div>
    </div>

    <div class="drawer-backdrop"></div>

    <!-- BAG DRAWER -->
    <aside class="drawer bag-drawer" id="bagDrawer">

      <div class="drawer-head">
        <div>
          <div class="eyebrow" data-bag-items-text>0 items</div>
          <h2>Your Bag</h2>
        </div>

        <button class="drawer-close" aria-label="Close Bag">
          ×
        </button>
      </div>

      <div class="drawer-body" data-bag-body></div>

      <div class="drawer-footer">

        <div class="subtotal-row">
          <span>Subtotal</span>
          <span data-bag-total>GHS 0</span>
        </div>

        <a href="checkout.html" class="btn wide">
          Checkout
        </a>

        <p class="drawer-note">
          <i class="fa-solid fa-lock"></i>
          Secure payment powered by Paystack.
        </p>

      </div>
    </aside>


    <!-- REVIEW DRAWER -->
    <aside class="drawer review-drawer" id="reviewDrawer">

      <div class="drawer-head">
        <div>
          <div class="eyebrow">Worn & Loved</div>
          <h2>Share your experience</h2>
        </div>

        <button
          class="drawer-close"
          aria-label="Close review"
        >
          ×
        </button>
      </div>

      <div class="drawer-body">

        <form id="reviewForm">

          <!-- RATING -->
          <div class="form-group">
            <label>Your rating</label>

            <div class="rating-input">
              ${[1, 2, 3, 4, 5]
                .map(
                  n => `
                    <button
                      class="star-button"
                      type="button"
                      data-star="${n}"
                      aria-label="${n} stars"
                    >
                      ★
                    </button>
                  `
                )
                .join('')}
            </div>

            <input
              type="hidden"
              name="rating"
              value="5"
            >
          </div>


          <!-- NAME -->
          <div class="form-group">
            <label>Name</label>

            <input
              class="field"
              name="name"
              required
              placeholder="Your name"
            >
          </div>


          <!-- EMAIL -->
          <div class="form-group">
            <label>
              Email
              <span
                style="
                  font-weight:400;
                  text-transform:none;
                  letter-spacing:0;
                "
              >
                - not shown publicly
              </span>
            </label>

            <input
              class="field"
              name="email"
              type="email"
              required
              placeholder="you@example.com"
            >
          </div>


          <!-- CITY -->
          <div class="form-group">
            <label>City / Town</label>

            <input
              class="field"
              name="city"
              required
              placeholder="Your city or town"
            >
          </div>


          <!-- REVIEW -->
          <div class="form-group">
            <label>Your review</label>

            <textarea
              class="field"
              name="review"
              required
              placeholder="Tell us what you loved..."
            ></textarea>
          </div>


          <!-- PURCHASED -->
          <label class="checkline">
            <input
              type="checkbox"
              name="purchased"
            >

            <span>
              I purchased from Band Factory.
            </span>
          </label>


          <!-- SUBMIT -->
          <button
            class="btn wide"
            type="submit"
            style="margin-top:22px"
          >
            Submit review
          </button>


          <!-- SUCCESS MESSAGE -->
          <div
            class="form-success"
            style="display:none"
          >
            <strong>
              Thank you! Your review was submitted successfully. ✓
            </strong>

            <span>
              It has been received and will appear on the website after approval.
            </span>
          </div>

        </form>
      </div>
    </aside>
  `;


  /* =========================================================
     ADD SHELL TO PAGE
  ========================================================= */

  document.body.appendChild(shell);


  /* =========================================================
     BAG DRAWER
  ========================================================= */

  document
    .querySelectorAll('[data-open-bag]')
    .forEach(button => {
      button.onclick = () => {
        BF.openDrawer('bagDrawer');
      };
    });


  /* =========================================================
     REVIEW DRAWER
  ========================================================= */

  document
    .querySelectorAll('[data-open-review]')
    .forEach(button => {
      button.onclick = () => {
        BF.openDrawer('reviewDrawer');
      };
    });


  /* =========================================================
     CLOSE DRAWERS
  ========================================================= */

  document
    .querySelectorAll('.drawer-close')
    .forEach(button => {
      button.onclick = () => {
        BF.closeDrawers();
      };
    });


  const backdrop =
    document.querySelector('.drawer-backdrop');

  if (backdrop) {
    backdrop.onclick = () => {
      BF.closeDrawers();
    };
  }


  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') {
      BF.closeDrawers();
    }
  });


  /* =========================================================
     INITIALIZE BAG + SEARCH
  ========================================================= */

  BF.updateBagUI();
  setupSiteSearch();


  /* =========================================================
     REVIEW FORM
  ========================================================= */

  const rf =
    document.getElementById('reviewForm');

  if (!rf) return;


  let rating = 5;

  const stars = [
    ...rf.querySelectorAll('.star-button')
  ];

  const success =
    rf.querySelector('.form-success');

  const submitButton =
    rf.querySelector('button[type="submit"]');


  /* =========================================================
     STAR RATING
  ========================================================= */

  const paintStars = () => {
    stars.forEach((star, index) => {
      star.classList.toggle(
        'active',
        index < rating
      );
    });
  };


  paintStars();


  stars.forEach(star => {
    star.onclick = () => {
      rating = Number(
        star.dataset.star
      );

      rf.rating.value = rating;

      paintStars();

      /*
       * If they begin filling another review,
       * remove the previous success notice.
       */
      if (success) {
        success.style.display = 'none';
      }

      if (submitButton) {
        submitButton.textContent =
          'Submit review';
      }
    };
  });


  /* =========================================================
     REVIEW SUBMISSION
  ========================================================= */

  rf.onsubmit = async e => {
    e.preventDefault();

    if (!submitButton) return;


    submitButton.disabled = true;
    submitButton.textContent =
      'Submitting...';


    /*
     * Hide an old success message in case
     * this is their second submission.
     */
    if (success) {
      success.style.display = 'none';
    }


    const fd =
      new FormData(rf);


    try {

      await BF.submitReview({
        rating: Number(
          fd.get('rating')
        ),

        name:
          fd.get('name'),

        email:
          fd.get('email'),

        city:
          fd.get('city'),

        review:
          fd.get('review'),

        purchased:
          Boolean(
            fd.get('purchased')
          )
      });


      /* =====================================================
         SUCCESS
         IMPORTANT:
         The review drawer remains OPEN.
      ===================================================== */


      /*
       * Clear all input fields.
       */
      rf.reset();


      /*
       * Restore default 5-star rating.
       */
      rating = 5;

      rf.rating.value = 5;

      paintStars();


      /*
       * Show confirmation inside the drawer.
       */
      if (success) {
        success.style.display =
          'block';
      }


      /*
       * Make success obvious on the button too.
       */
      submitButton.textContent =
        'Review submitted ✓';


      /*
       * Do NOT call BF.closeDrawers().
       *
       * The customer should be able to read
       * the confirmation and close the drawer
       * themselves.
       */


      setTimeout(() => {
        submitButton.textContent =
          'Submit another review';
      }, 1800);


    } catch (err) {

      console.error(
        'Review submission failed:',
        err
      );


      BF.toast(
        'Could not submit review. Please try again.'
      );


      submitButton.textContent =
        'Submit review';


    } finally {

      submitButton.disabled = false;

    }
  };
}

function bfDispatchDays(settings={}){
  const raw=Array.isArray(settings?.dispatchDays)?settings.dispatchDays:[3,6];
  const days=[...new Set(raw.map(Number).filter(n=>Number.isInteger(n)&&n>=0&&n<=6))];
  return days.length?days:[3,6];
}
function bfDispatchDaysText(settings={}){
  const names=['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'];
  const order=[1,2,3,4,5,6,0];
  const chosen=new Set(bfDispatchDays(settings));
  const labels=order.filter(day=>chosen.has(day)).map(day=>names[day]);
  if(labels.length===1)return labels[0];
  if(labels.length===2)return `${labels[0]} and ${labels[1]}`;
  return `${labels.slice(0,-1).join(', ')} and ${labels.at(-1)}`;
}
function bfApplyDeliveryDayCopy(settings={}){
  const days=bfDispatchDaysText(settings);
  document.querySelectorAll('[data-delivery-days-copy]').forEach(el=>{el.textContent=`Delivery is available nationwide. Orders are dispatched on ${days}; timing varies by destination.`});
  document.querySelectorAll('[data-delivery-days-checkout]').forEach(el=>{el.textContent=`Have your order sent to the address you provide. Dispatches run on ${days}.`});
}
window.BFDispatch={days:bfDispatchDays,text:bfDispatchDaysText,apply:bfApplyDeliveryDayCopy};

document.addEventListener('DOMContentLoaded',()=>{if(!document.body.classList.contains('admin-body')){sharedShell();addDistributionNavLinks()}BF.loadSettings().then(async st=>{bfApplyDeliveryDayCopy(st);const socials={...BF_CONFIG.socials,instagram:st.instagramUrl||BF_CONFIG.socials.instagram,tiktok:st.tiktokUrl||BF_CONFIG.socials.tiktok};document.querySelectorAll('[data-social]').forEach(a=>{const k=a.dataset.social;if(k==='whatsapp')a.href=`https://wa.me/${socials.whatsapp}`;else if(k==='snapchat')a.href=`https://www.snapchat.com/add/${socials.snapchat}`;else if(socials[k])a.href=socials[k]})});const header=document.querySelector('.site-header');if(document.body.classList.contains('home-page')&&header){const update=()=>header.classList.toggle('scrolled',scrollY>30);update();addEventListener('scroll',update,{passive:true})}
  const toggle=document.querySelector('.mobile-toggle'),menu=document.querySelector('.mobile-menu');
  if(toggle&&menu){
    if(!menu.querySelector('.mobile-menu-head'))menu.insertAdjacentHTML('afterbegin',`<div class="mobile-menu-head"><div class="mobile-menu-brand"><strong>BΛND FACTORY</strong><span>Menu</span></div><button class="mobile-menu-close" type="button" aria-label="Close menu">×</button></div>`);
    const closeMenu=()=>{menu.classList.remove('open');document.body.classList.remove('menu-open');toggle.setAttribute('aria-expanded','false');};
    const openMenu=()=>{menu.classList.add('open');document.body.classList.add('menu-open');toggle.setAttribute('aria-expanded','true');};
    toggle.setAttribute('aria-expanded','false');
    toggle.onclick=()=>menu.classList.contains('open')?closeMenu():openMenu();
    menu.querySelector('.mobile-menu-close')?.addEventListener('click',closeMenu);
    document.querySelectorAll('.mobile-menu a').forEach(a=>a.addEventListener('click',closeMenu));
    menu.querySelectorAll('button[data-open-search]').forEach(b=>b.addEventListener('click',closeMenu));
    document.addEventListener('keydown',e=>{if(e.key==='Escape'&&menu.classList.contains('open'))closeMenu();});
  }
});




function applyConfiguredImages(){
  document.querySelectorAll('[data-bf-image]').forEach(img=>{const path=img.dataset.bfImage.split('.').reduce((obj,key)=>obj?.[key],window.BF_IMAGES);if(path)img.src=path;});
}
document.addEventListener('DOMContentLoaded',applyConfiguredImages);
document.addEventListener('DOMContentLoaded',()=>{document.querySelectorAll('[data-category-hero]').forEach(hero=>{const path=hero.dataset.categoryHero.split('.').reduce((o,k)=>o?.[k],window.BF_IMAGES);if(path)hero.style.backgroundImage=`url("${path}")`})});

/* ===== FINAL STOREFRONT POLISH ===== */
function enhanceStorefrontChrome(){
  document.querySelectorAll('.bag-mark').forEach(mark=>{
    const count=mark.querySelector('[data-bag-count]');
    mark.querySelector('.bag-icon')?.remove();
    if(!mark.querySelector('.bf-normal-bag-icon')){
      const icon=document.createElement('i');
      icon.className='fa-solid fa-bag-shopping bf-normal-bag-icon';
      icon.setAttribute('aria-hidden','true');
      mark.insertBefore(icon,count||null);
    }
  });

  document.querySelectorAll('.footer-brand-col').forEach(col=>{
    if(col.querySelector('.footer-updates'))return;
    const social=col.querySelector('.social-row');
    const box=document.createElement('div');
    box.className='footer-updates';
    box.innerHTML=`<span>EMAIL FOR UPDATES</span><p>New drops, restocks and Band Factory news, straight to your inbox.</p><form class="footer-newsletter" data-footer-updates><input type="email" name="email" required autocomplete="email" placeholder="Your email address" aria-label="Email address"><button type="submit" aria-label="Join email updates"><i class="fa-solid fa-arrow-right"></i></button></form><small class="footer-updates-status" aria-live="polite"></small>`;
    if(social)col.insertBefore(box,social); else col.appendChild(box);
  });
  document.querySelectorAll('[data-footer-updates]').forEach(form=>{
    form.addEventListener('submit',async e=>{
      e.preventDefault();const input=form.elements.email,status=form.parentElement.querySelector('.footer-updates-status'),btn=form.querySelector('button');
      if(!input?.value.trim())return;
      btn.disabled=true; status.textContent='Joining...';
      try{await BF.subscribe(input.value.trim());input.value='';status.textContent='You are on the list ♡';}
      catch(err){console.error(err);status.textContent='Please try again in a moment.';}
      finally{btn.disabled=false;}
    });
  });

  const switcher=document.querySelector('.collection-switcher');
  if(switcher){let lastY=window.scrollY,ticking=false;const update=()=>{const y=window.scrollY,delta=y-lastY;if(y<110)switcher.classList.remove('nav-hidden');else if(delta>7)switcher.classList.add('nav-hidden');else if(delta<-7)switcher.classList.remove('nav-hidden');lastY=y;ticking=false};window.addEventListener('scroll',()=>{if(!ticking){requestAnimationFrame(update);ticking=true}},{passive:true});}
}
document.addEventListener('DOMContentLoaded',enhanceStorefrontChrome);


/* ===== SHOP NAV DROPDOWN ===== */
function initShopNavigationDropdowns(){
  const dropdowns=[...document.querySelectorAll('[data-shop-dropdown]')];

  dropdowns.forEach(wrap=>{
    const button=wrap.querySelector('[data-shop-toggle]');
    if(!button||wrap.dataset.shopDropdownReady==='true')return;
    wrap.dataset.shopDropdownReady='true';

    let pinned=false;
    let hovered=false;
    const isDesktop=wrap.classList.contains('shop-nav-desktop');

    const sync=()=>{
      const open=pinned||(isDesktop&&hovered);
      wrap.classList.toggle('is-open',open);
      wrap.classList.toggle('is-pinned',pinned);
      button.setAttribute('aria-expanded',String(open));
    };

    if(isDesktop){
      wrap.addEventListener('mouseenter',()=>{hovered=true;sync();});
      wrap.addEventListener('mouseleave',()=>{hovered=false;sync();});
    }

    button.addEventListener('click',e=>{
      e.preventDefault();
      e.stopPropagation();
      pinned=!pinned;
      sync();
    });

    document.addEventListener('click',e=>{
      if(pinned&&!wrap.contains(e.target)){
        pinned=false;
        hovered=false;
        sync();
      }
    });

    document.addEventListener('keydown',e=>{
      if(e.key==='Escape'&&(pinned||hovered)){
        pinned=false;
        hovered=false;
        sync();
        button.focus();
      }
    });
  });
}
document.addEventListener('DOMContentLoaded',initShopNavigationDropdowns);
function initWholesaleNavigationDropdowns(){
  const targets=[...document.querySelectorAll('.nav-left a[href="wholesale.html"], .mobile-menu > a[href="wholesale.html"]')];
  targets.forEach(link=>{
    if(link.closest('.wholesale-nav-dropdown'))return;
    const isMobile=!!link.closest('.mobile-menu'),wrap=document.createElement('div');wrap.className=`wholesale-nav-dropdown ${isMobile?'wholesale-nav-mobile':'wholesale-nav-desktop'}`;wrap.dataset.wholesaleNav='true';
    if(isMobile){wrap.innerHTML=`<div class="wholesale-mobile-row"><a class="wholesale-main-link" href="wholesale.html">Wholesale</a><button class="wholesale-dropdown-toggle" type="button" data-wholesale-toggle aria-label="Show Wholesale options" aria-expanded="false"><span aria-hidden="true">⌄</span></button></div><div class="wholesale-dropdown-menu" role="menu"><a href="hairbands-wholesale.html" role="menuitem"><span>Hairbands Wholesale</span><i aria-hidden="true">→</i></a><a href="wholesale-products.html" role="menuitem"><span>Other Products Wholesale</span><i aria-hidden="true">→</i></a></div>`;link.replaceWith(wrap);
    }else{wrap.innerHTML=`<div class="wholesale-nav-trigger"><a class="nav-link wholesale-main-link" href="wholesale.html">Wholesale</a><button class="wholesale-dropdown-toggle" type="button" data-wholesale-toggle aria-label="Show Wholesale options" aria-expanded="false"><span aria-hidden="true">⌄</span></button></div><div class="wholesale-dropdown-menu" role="menu"><a href="hairbands-wholesale.html" role="menuitem"><span>Hairbands Wholesale</span><i aria-hidden="true">→</i></a><a href="wholesale-products.html" role="menuitem"><span>Other Products Wholesale</span><i aria-hidden="true">→</i></a></div>`;link.replaceWith(wrap);}
    const button=wrap.querySelector('[data-wholesale-toggle]');let pinned=false,hovered=false;const sync=()=>{const open=pinned||(!isMobile&&hovered);wrap.classList.toggle('is-open',open);button?.setAttribute('aria-expanded',String(open));};
    if(!isMobile){wrap.addEventListener('mouseenter',()=>{hovered=true;sync()});wrap.addEventListener('mouseleave',()=>{hovered=false;sync()});}
    button?.addEventListener('click',e=>{e.preventDefault();e.stopPropagation();pinned=!pinned;sync()});document.addEventListener('click',e=>{if(pinned&&!wrap.contains(e.target)){pinned=false;sync()}});document.addEventListener('keydown',e=>{if(e.key==='Escape'&&pinned){pinned=false;sync();button?.focus()}});
  });
}
document.addEventListener('DOMContentLoaded',initWholesaleNavigationDropdowns);


async function hydrateDynamicStorefront(){
  try{
    await BF.loadSmoothPalette();
    if(!window.BFCatalog)return;
    const categories=(await BFCatalog.loadCategories()).filter(c=>c.visible!==false&&c.deleted!==true),links=categories.map(c=>({name:c.name,url:BFCatalog.categoryUrl(c),id:c.id}));
    document.querySelectorAll('.shop-dropdown-menu').forEach(menu=>{menu.innerHTML=links.map(c=>`<a href="${c.url}" role="menuitem"><span>${escapeStorefront(c.name)}</span><i aria-hidden="true">→</i></a>`).join('')});
    document.querySelectorAll('.category-switcher').forEach(nav=>{nav.innerHTML=links.map(c=>`<a href="${c.url}" data-cat="${escapeStorefront(c.id)}">${escapeStorefront(c.name)}</a>`).join('');const active=window.BF_CATEGORY; if(active)nav.querySelector(`[data-cat="${CSS.escape(active)}"]`)?.classList.add('active')});
    document.querySelectorAll('.footer-grid').forEach(grid=>{const heading=[...grid.querySelectorAll('h4')].find(h=>h.textContent.trim()==='Shop');const wrap=heading?.nextElementSibling;if(wrap?.classList.contains('footer-links'))wrap.innerHTML=links.map(c=>`<a href="${c.url}">${escapeStorefront(c.name)}</a>`).join('')});
  }catch(e){console.warn('[Band Factory] Storefront navigation could not refresh.',e)}
}
function escapeStorefront(v=''){return String(v).replace(/[&<>\"]/g,m=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[m]))}
document.addEventListener('DOMContentLoaded',hydrateDynamicStorefront);

