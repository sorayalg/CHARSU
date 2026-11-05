import React from 'react';
import { data, lang, Icon, ProductImage, money } from './shared';

export function StoreIntroduction() {
 const categories = data.categories.slice(0, 3).map(category => category.name);
 return <p className="landing-store-intro">
  {lang === 'fa'
   ? 'چارسو، فروشگاه آنلاین برای پیدا کردن و خرید انتخاب‌های تازه.'
   : 'CHARSU is your online store for discovering and shopping new finds.'}
  {categories.length > 0 && <span>{categories.join(lang === 'fa' ? '، ' : ' · ')}</span>}
 </p>;
}

export default function LandingProducts() {
 const products = data.products.slice(0, 4);
 if (!products.length) return null;
 return <section className="landing-products" aria-labelledby="landing-products-title">
  <div className="landing-products-heading">
   <div><span className="eyebrow">{lang === 'fa' ? 'از محصولات چارسو' : 'FROM THE CHARSU COLLECTION'}</span><h2 id="landing-products-title">{lang === 'fa' ? 'انتخاب بعدی‌تان را پیدا کنید.' : 'Find your next pick.'}</h2><p>{lang === 'fa' ? 'چند مورد از تازه‌ترین محصولات فروشگاه.' : 'A few of the latest arrivals in our store.'}</p></div>
   <a href={data.shopUrl}>{lang === 'fa' ? 'همه محصولات' : 'View all products'}<Icon kind="arrow" size={17}/></a>
  </div>
  <div className="landing-products-grid">
   {products.map(product => <article className="landing-product" key={product.id}>
    <a className="landing-product-image" href={product.url}><ProductImage product={product} loading="lazy"/></a>
    <div className="landing-product-copy"><span>{product.category}</span><h3><a href={product.url}>{product.name}</a></h3><div><strong dir="ltr">{money.format(Number(product.price))}</strong><a className="landing-product-details" href={product.url} aria-label={`${lang === 'fa' ? 'مشاهده محصول' : 'View product'}: ${product.name}`}><Icon kind="diagonal" size={19}/></a></div></div>
   </article>)}
  </div>
 </section>;
}
