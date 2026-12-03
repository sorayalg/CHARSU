import React, { useState } from 'react';
export const data = JSON.parse(document.getElementById('landing-data').textContent);
export const lang = data.language === 'fa' ? 'fa' : 'en';
export const t = ({
  en: {
    journeyWatching:'Watch your shopping journey unfold', journeyInMotion:'FROM CART TO DOOR', journeyComplete:'Delivered. Enjoy your find!', stageComplete:'COMPLETED',
    skip:'Skip to content', home:'Home', shop:'Shop', categories:'Categories', contact:'Contact', login:'Sign in', signup:'Sign up', logout:'Sign out', bag:'Shopping bag', search:'Search products', language:'Switch to Persian', menu:'Open menu', close:'Close menu', rights:'All rights reserved.',
    eyebrow:'THE CHARSU SHOPPING JOURNEY', title:['A little click.', 'A big arrival.'], intro:'Choose it. Pack it. Send it. Open it.', enter:'Enter the store', scrollJourney:'Scroll down to explore the journey', move:'Move your cursor across the scene', touch:'Drag to explore the journey', play:'Play journey', pause:'Pause journey', journey:'Shopping journey', step:'Step',
    steps:['Pick your product', 'Packed with care', 'On its way', 'At your door'], details:['A new find goes into your bag.', 'Your order becomes a parcel.', 'The parcel travels to your address.', 'The best part: opening the door.'],
    simulation:'An illustrated shopping journey. Delivery options are shown at checkout.', scroll:'Explore the store', catalog:'SHOP / CATALOG', find:'Find your next', pick:'favorite.', searchHelp:'Search the store or browse a category.', all:'All categories', results:'products', recommendations:'Explore the collection', latest:'Latest additions', sort:'Sort by', newest:'Newest first', low:'Price: low to high', high:'Price: high to low', view:'View product', add:'Add to cart', empty:'No products found', reset:'Clear filters', emptyHelp:'Try a different search or category.', page:'Page', previous:'Previous', next:'Next', shortcuts:'Your account', browse:'Browse the store', bagCaption:'Your next find starts here.', bagLink:'Open your bag', featured:'In the spotlight', productDetails:'See the details', browseCategories:'Browse categories', back:'Back to the journey', categoryLabel:'Shop by category', top:'Back to top',
  },
  fa: {
    journeyWatching:'مسیر خریدت را تماشا کن', journeyInMotion:'از انتخاب تا دریافت', journeyComplete:'رسید به دستت؛ مبارکت باشه!', stageComplete:'انجام شد',
    skip:'رفتن به محتوای اصلی', home:'خانه', shop:'فروشگاه', categories:'دسته‌بندی‌ها', contact:'تماس با ما', login:'ورود', signup:'ثبت‌نام', logout:'خروج', bag:'سبد خرید', search:'جست‌وجوی محصول', language:'تغییر زبان به انگلیسی', menu:'باز کردن منو', close:'بستن منو', rights:'تمام حقوق محفوظ است.',
    eyebrow:'مسیر خرید در CHARSU', title:['یک کلیک کوچک.', 'یک رسیدنِ هیجان‌انگیز.'], intro:'انتخاب، بسته‌بندی، ارسال و دریافت.', enter:'ورود به فروشگاه', scrollJourney:'برای دیدن مسیر به پایین اسکرول کنید', move:'موس را روی صحنه حرکت دهید', touch:'برای دیدن مسیر، نوار را جابه‌جا کنید', play:'پخش مسیر خرید', pause:'توقف نمایش', journey:'مسیر خرید', step:'مرحله',
    steps:['انتخاب محصول', 'آماده‌سازی بسته', 'در مسیر خانه', 'رسید به دستت'], details:['یک انتخاب تازه به سبد اضافه می‌شود.', 'سفارش به یک بسته تبدیل می‌شود.', 'بسته به‌سمت نشانی شما حرکت می‌کند.', 'لحظهٔ باز کردن در و دریافت بسته.'],
    simulation:'نمایش تصویری مسیر خرید؛ روش‌های ارسال هنگام تسویه‌حساب مشخص می‌شوند.', scroll:'مشاهدهٔ فروشگاه', catalog:'فروشگاه / محصولات', find:'انتخاب بعدی‌ات', pick:'را پیدا کن.', searchHelp:'در محصولات جست‌وجو کنید یا یک دسته‌بندی را ببینید.', all:'همهٔ دسته‌ها', results:'محصول', recommendations:'محصولات فروشگاه', latest:'جدیدترین محصولات', sort:'مرتب‌سازی', newest:'جدیدترین', low:'قیمت: کم به زیاد', high:'قیمت: زیاد به کم', view:'مشاهدهٔ محصول', add:'افزودن به سبد', empty:'محصولی پیدا نشد', reset:'پاک کردن فیلترها', emptyHelp:'عبارت یا دسته‌بندی دیگری را امتحان کنید.', page:'صفحه', previous:'قبلی', next:'بعدی', shortcuts:'حساب شما', browse:'مشاهدهٔ فروشگاه', bagCaption:'انتخاب‌های شما اینجا جمع می‌شوند.', bagLink:'مشاهدهٔ سبد', featured:'زیر ذره‌بین', productDetails:'مشاهدهٔ جزئیات', browseCategories:'مرور دسته‌بندی‌ها', back:'بازگشت به مسیر خرید', categoryLabel:'خرید بر اساس دسته‌بندی', top:'بازگشت به بالا',
  },
})[lang];
if (lang === 'en') t.title = ['From your cart.', 'To your door.'];
else t.title = ['از سبد خرید.', 'تا درِ خانه.'];
export const number = new Intl.NumberFormat(lang === 'fa' ? 'fa-IR' : 'en-US');
export const money = new Intl.NumberFormat(lang === 'fa' ? 'fa-IR' : 'en-US', {style:'currency', currency:'USD'});
export function Icon({kind='arrow', size=20}) {
  const paths={check:'m5 12 4 4 10-10', arrow:'M5 12h14m-6-6 6 6-6 6', diagonal:'M6 18 18 6M6 6h12v12', bag:'M5 7h14l1 14H4L5 7Zm3 0V5a4 4 0 0 1 8 0v2', menu:'M4 8h16M4 16h16', close:'m6 6 12 12M6 18 18 6', search:'m16 16 5 5M18 10a8 8 0 1 1-16 0 8 8 0 0 1 16 0', chevron:'m7 10 5 5 5-5', user:'M20 21v-2a7 7 0 0 0-14 0v2M16 6a4 4 0 1 1-8 0 4 4 0 0 1 8 0', globe:'M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0ZM3 12h18M12 3a17 17 0 0 1 0 18 17 17 0 0 1 0-18Z', shop:'M3 10h18M5 10v11h14V10M3 10l2-7h14l2 7M9 21v-7h6v7', grid:'M3 3h7v7H3ZM14 3h7v7h-7ZM3 14h7v7H3ZM14 14h7v7h-7Z', spark:'m12 2 2.4 7.6L22 12l-7.6 2.4L12 22l-2.4-7.6L2 12l7.6-2.4L12 2Z', contact:'M4 4h16v12H8l-4 4V4ZM8 8h8M8 12h5', box:'m3 7 9-5 9 5v10l-9 5-9-5V7Zm0 0 9 5 9-5M12 12v10M7 4l9 5', truck:'M2 5h12v12H2V5ZM14 9h4l4 4v4h-8M8 18a3 3 0 1 1-6 0 3 3 0 0 1 6 0ZM22 18a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z', home:'m3 10 9-8 9 8M5 9v13h14V9M9 22v-8h6v8', play:'m8 4 12 8-12 8V4Z', pause:'M8 4v16M16 4v16', back:'M19 12H5m6-6-6 6 6 6'};
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={paths[kind] || paths.grid}/></svg>;
}
export function Logo({dark=false}){return <img className="store-logo" src={dark?data.logoDarkUrl:data.logoUrl} width="286" height="60" alt="CHARSU"/>;}
export function ProductImage({product,...props}){
  const [failed,setFailed]=useState(false);
  return failed || product.image===data.fallbackImage ? <div className="image-placeholder" role="img" aria-label={product.name}><Icon kind="bag" size={56}/></div> : <img {...props} src={product.image} alt={product.name} onError={()=>setFailed(true)}/>;
}
export function shopLink(changes={}){
  const params=new URLSearchParams();
  const state={q:data.query||'', ...(data.filters || {category:data.selectedCategory||''}), sort:data.sort||'latest',...changes};
  for(const [key,value]of Object.entries(state))for(const item of Array.isArray(value)?value:[value])if(item!==''&&item!=null)params.append(key,String(item));
  return `${data.shopUrl}?${params}`;
}
export function ProductPrice({product, showSavings=false}) {
 return <span className={`product-price${product.originalPrice ? ' is-on-sale' : ''}`} dir="ltr">
  {product.originalPrice && <del className="pricing-original" aria-label={lang === 'fa' ? 'قیمت اصلی' : 'Regular price'}>{money.format(Number(product.originalPrice))}</del>}
  <strong className="price-current">{money.format(Number(product.price))}</strong>
  {showSavings && product.savings && <span className="product-save" dir={lang === 'fa' ? 'rtl' : 'ltr'}>{lang === 'fa' ? `${money.format(Number(product.savings))} صرفه‌جویی` : `Save ${money.format(Number(product.savings))}`}</span>}
 </span>;
}
export function ProductCard({product}) {
 const onSale = Boolean(product.originalPrice);
 const offer = product.discountPercent > 0
  ? (lang === 'fa' ? `${number.format(product.discountPercent)}٪ تخفیف` : `${number.format(product.discountPercent)}% OFF`)
  : (lang === 'fa' ? 'تخفیف ویژه' : 'SALE');
 return <article className={`catalog-card group${onSale ? ' catalog-card-on-sale' : ''}`}>
  <a className="product-media" href={product.url}>
   <span className="product-category-label">{product.category}</span>
   {onSale && <span className="product-sale-badge"><Icon kind="spark" size={13}/>{offer}</span>}
   <ProductImage product={product} loading="lazy"/>
  </a>
  <div className="product-card-copy">
   <a href={product.url}><h3>{product.name}</h3></a><small>{product.category}</small>
   <div className="product-bottom">
    <ProductPrice product={product} showSavings/>
    <form data-cart-add="" method="post" action={product.addUrl}>
     <input type="hidden" name="csrfmiddlewaretoken" value={data.csrfToken}/><input type="hidden" name="quantity" value="1"/>
     <button type="submit" className="add-button" aria-label={`${t.add}: ${product.name}`} title={t.add}><Icon kind="bag" size={17}/><span className="product-add-label">{t.add}</span></button>
    </form>
   </div>
  </div>
 </article>;
}
