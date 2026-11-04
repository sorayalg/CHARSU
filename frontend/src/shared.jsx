import React, { useEffect, useRef, useState } from 'react';
export const data = JSON.parse(document.getElementById('landing-data').textContent);
export const lang = data.language === 'fa' ? 'fa' : 'en';
export const t = ({
  en: {
    skip:'Skip to content', home:'Home', shop:'Shop', categories:'Categories', contact:'Contact', login:'Sign in', signup:'Sign up', logout:'Sign out', bag:'Shopping bag', search:'Search products', language:'Switch to Persian', menu:'Open menu', close:'Close menu', rights:'All rights reserved.',
    eyebrow:'THE Store SHOPPING JOURNEY', title:['A little click.', 'A big arrival.'], intro:'Choose it. Pack it. Send it. Open it.', enter:'Enter the store', move:'Move your cursor across the scene', touch:'Drag to explore the journey', play:'Play journey', pause:'Pause journey', journey:'Shopping journey', step:'Step',
    steps:['Pick your product', 'Packed with care', 'On its way', 'At your door'], details:['A new find goes into your bag.', 'Your order becomes a parcel.', 'The parcel travels to your address.', 'The best part: opening the door.'],
    simulation:'An illustrated shopping journey. Delivery options are shown at checkout.', scroll:'Explore the store', catalog:'SHOP / CATALOG', find:'Find your next', pick:'favorite.', searchHelp:'Search the store or browse a category.', all:'All categories', results:'products', recommendations:'Explore the collection', latest:'Latest additions', sort:'Sort by', newest:'Newest first', low:'Price: low to high', high:'Price: high to low', view:'View product', add:'Add to bag', empty:'No products found', reset:'Clear filters', emptyHelp:'Try a different search or category.', page:'Page', previous:'Previous', next:'Next', shortcuts:'Your account', browse:'Browse the store', bagCaption:'Your next find starts here.', bagLink:'Open your bag', featured:'In the spotlight', productDetails:'See the details', browseCategories:'Browse categories', back:'Back to the journey', categoryLabel:'Shop by category', top:'Back to top',
  },
  fa: {
    skip:'رفتن به محتوای اصلی', home:'خانه', shop:'فروشگاه', categories:'دسته‌بندی‌ها', contact:'تماس با ما', login:'ورود', signup:'ثبت‌نام', logout:'خروج', bag:'سبد خرید', search:'جست‌وجوی محصول', language:'تغییر زبان به انگلیسی', menu:'باز کردن منو', close:'بستن منو', rights:'تمام حقوق محفوظ است.',
    eyebrow:'مسیر خرید در Store', title:['یک کلیک کوچک.', 'یک رسیدنِ هیجان‌انگیز.'], intro:'انتخاب، بسته‌بندی، ارسال و دریافت.', enter:'ورود به فروشگاه', move:'موس را روی صحنه حرکت دهید', touch:'برای دیدن مسیر، نوار را جابه‌جا کنید', play:'پخش مسیر خرید', pause:'توقف نمایش', journey:'مسیر خرید', step:'مرحله',
    steps:['انتخاب محصول', 'آماده‌سازی بسته', 'در مسیر خانه', 'رسید به دستت'], details:['یک انتخاب تازه به سبد اضافه می‌شود.', 'سفارش به یک بسته تبدیل می‌شود.', 'بسته به‌سمت نشانی شما حرکت می‌کند.', 'لحظهٔ باز کردن در و دریافت بسته.'],
    simulation:'نمایش تصویری مسیر خرید؛ روش‌های ارسال هنگام تسویه‌حساب مشخص می‌شوند.', scroll:'مشاهدهٔ فروشگاه', catalog:'فروشگاه / محصولات', find:'انتخاب بعدی‌ات', pick:'را پیدا کن.', searchHelp:'در محصولات جست‌وجو کنید یا یک دسته‌بندی را ببینید.', all:'همهٔ دسته‌ها', results:'محصول', recommendations:'محصولات فروشگاه', latest:'جدیدترین محصولات', sort:'مرتب‌سازی', newest:'جدیدترین', low:'قیمت: کم به زیاد', high:'قیمت: زیاد به کم', view:'مشاهدهٔ محصول', add:'افزودن به سبد', empty:'محصولی پیدا نشد', reset:'پاک کردن فیلترها', emptyHelp:'عبارت یا دسته‌بندی دیگری را امتحان کنید.', page:'صفحه', previous:'قبلی', next:'بعدی', shortcuts:'حساب شما', browse:'مشاهدهٔ فروشگاه', bagCaption:'انتخاب‌های شما اینجا جمع می‌شوند.', bagLink:'مشاهدهٔ سبد', featured:'زیر ذره‌بین', productDetails:'مشاهدهٔ جزئیات', browseCategories:'مرور دسته‌بندی‌ها', back:'بازگشت به مسیر خرید', categoryLabel:'خرید بر اساس دسته‌بندی', top:'بازگشت به بالا',
  },
})[lang];
if (lang === 'en') t.title = ['From your cart.', 'To your door.'];
else t.title = ['از سبد خرید.', 'تا درِ خانه.'];
export const number = new Intl.NumberFormat(lang === 'fa' ? 'fa-IR' : 'en-US');
export const money = new Intl.NumberFormat(lang === 'fa' ? 'fa-IR' : 'en-US', {style:'currency', currency:'USD'});
export function Icon({kind='arrow', size=20}) {
  const paths={arrow:'M5 12h14m-6-6 6 6-6 6', diagonal:'M6 18 18 6M6 6h12v12', bag:'M5 7h14l1 14H4L5 7Zm3 0V5a4 4 0 0 1 8 0v2', menu:'M4 8h16M4 16h16', close:'m6 6 12 12M6 18 18 6', search:'m16 16 5 5M18 10a8 8 0 1 1-16 0 8 8 0 0 1 16 0', chevron:'m7 10 5 5 5-5', user:'M20 21v-2a7 7 0 0 0-14 0v2M16 6a4 4 0 1 1-8 0 4 4 0 0 1 8 0', globe:'M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0ZM3 12h18M12 3a17 17 0 0 1 0 18 17 17 0 0 1 0-18Z', shop:'M3 10h18M5 10v11h14V10M3 10l2-7h14l2 7M9 21v-7h6v7', grid:'M3 3h7v7H3ZM14 3h7v7h-7ZM3 14h7v7H3ZM14 14h7v7h-7Z', spark:'m12 2 2.4 7.6L22 12l-7.6 2.4L12 22l-2.4-7.6L2 12l7.6-2.4L12 2Z', contact:'M4 4h16v12H8l-4 4V4ZM8 8h8M8 12h5', box:'m3 7 9-5 9 5v10l-9 5-9-5V7Zm0 0 9 5 9-5M12 12v10M7 4l9 5', truck:'M2 5h12v12H2V5ZM14 9h4l4 4v4h-8M8 18a3 3 0 1 1-6 0 3 3 0 0 1 6 0ZM22 18a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z', home:'m3 10 9-8 9 8M5 9v13h14V9M9 22v-8h6v8', play:'m8 4 12 8-12 8V4Z', pause:'M8 4v16M16 4v16', back:'M19 12H5m6-6-6 6 6 6'};
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={paths[kind] || paths.grid}/></svg>;
}
export function Logo(){return <span className="interim-wordmark">STORE<span>↗</span></span>;}
export function ProductImage({product,...props}){
  const [failed,setFailed]=useState(false);
  return failed || product.image===data.fallbackImage ? <div className="image-placeholder" role="img" aria-label={product.name}><Icon kind="bag" size={56}/></div> : <img {...props} src={product.image} alt={product.name} onError={()=>setFailed(true)}/>;
}
export function shopLink(changes={}){
  const params=new URLSearchParams();
  const state={q:data.query||'', category:data.selectedCategory||'', sort:data.sort||'latest',...changes};
  for(const [key,value]of Object.entries(state))if(value!==''&&value!=null)params.set(key,String(value));
  return `${data.shopUrl}?${params}`;
}
export function Header({dark=false}){
  const [open,setOpen]=useState(false);
  const root=useRef(null);
  useEffect(()=>{
    const close=e=>{if(e.key==='Escape'){setOpen(false);root.current?.querySelectorAll('details[open]').forEach(el=>{el.open=false;el.querySelector('summary')?.focus()})}if(e.type==='pointerdown'&&!root.current?.contains(e.target)){setOpen(false);root.current?.querySelectorAll('details[open]').forEach(el=>el.open=false)}};
    document.addEventListener('keydown',close);document.addEventListener('pointerdown',close);
    return()=>{document.removeEventListener('keydown',close);document.removeEventListener('pointerdown',close)};
  },[]);
  return <header className={`site-header ${dark?'theme-dark':''}`} ref={root}><div className="header-inner shell"><a className="brand" href={data.homeUrl} aria-label={t.home}><Logo dark={dark}/></a><nav className={`navigation ${open?'is-open':''}`} id="main-navigation" aria-label={t.shop}><a className="nav-tile" href={data.shopUrl}><Icon kind="shop"/><span>{t.shop}</span></a><a className="nav-tile" href={`${data.shopUrl}#catalog`}><Icon kind="grid"/><span>{t.categories}</span></a><a className="nav-tile" href={data.contactUrl}><Icon kind="contact"/><span>{t.contact}</span></a></nav><div className="header-actions"><form className="language-switch" action={data.languageUrl} method="post"><input type="hidden" name="csrfmiddlewaretoken" value={data.csrfToken}/><input type="hidden" name="next" value={data.page==='shop'?shopLink():data.homeUrl}/><button name="language" value={lang==='en'?'fa':'en'} aria-label={t.language}><Icon kind="globe" size={17}/><span lang={lang==='en'?'fa':'en'}>{lang==='en'?'فارسی':'EN'}</span></button></form><details className="account-menu"><summary className="round-button" aria-label={data.username||t.login}><Icon kind="user"/></summary><div className="account-dropdown">{data.username?<><strong>{data.username}</strong><a href={data.accountUrl}>{t.logout}</a></>:<><a href={data.accountUrl}>{t.login}</a><a href={data.signupUrl}>{t.signup}</a></>}</div></details><a className="cart-link round-button" href={data.cartUrl} aria-label={`${t.bag}: ${data.cartCount}`}><Icon kind="bag"/><span>{number.format(data.cartCount)}</span></a><button className="round-button mobile-menu" aria-controls="main-navigation" aria-expanded={open} aria-label={open?t.close:t.menu} onClick={()=>setOpen(!open)}><Icon kind={open?'close':'menu'}/></button></div></div></header>;
}
export function ProductCard({product}){return <article className="catalog-card group"><a className="product-media" href={product.url}><span>{product.category}</span><ProductImage product={product} loading="lazy"/></a><div className="product-card-copy"><a href={product.url}><h3>{product.name}</h3></a><small>{product.category}</small><div className="product-bottom"><strong dir="ltr">{money.format(Number(product.price))}</strong><form method="post" action={product.addUrl}><input type="hidden" name="csrfmiddlewaretoken" value={data.csrfToken}/><input type="hidden" name="quantity" value="1"/><button className="add-button" aria-label={`${t.add}: ${product.name}`} title={t.add}><Icon kind="bag" size={17}/></button></form></div></div></article>;}
