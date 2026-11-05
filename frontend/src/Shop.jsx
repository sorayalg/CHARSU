import React from 'react';
import {data,t,lang,Icon,ProductCard,shopLink,number} from './shared';
import Filters, {FilterFields} from './Filters';

export default function Shop() {
 const labels = lang === 'fa'
  ? {products:'محصولات', newest:'جدیدترین', ratings:'امتیاز', low:'ارزان‌ترین', high:'گران‌ترین'}
  : {products:'Products', newest:'Newest', ratings:'Ratings', low:'Price ↑', high:'Price ↓'};
 return <main id="main" className="shop-layout shell shop-streamlined shop-dashboard">
  <nav className="shop-icon-rail" aria-label={t.menu}>
   <a href={data.homeUrl} title={t.home} aria-label={t.home}><Icon kind="home"/></a>
   <a href={data.shopUrl} className="active" title={t.shop} aria-label={t.shop} aria-current="page"><Icon kind="shop"/></a>
   <a href="#shop-filters" title={t.categories} aria-label={t.categories}><Icon kind="grid"/></a>
   <a href={data.cartUrl} title={t.bag} aria-label={t.bag}><Icon kind="bag"/></a>
   <a href={data.contactUrl} title={t.contact} aria-label={t.contact}><Icon kind="contact"/></a>
  </nav>
  <Filters/>
  <div className="shop-content">
   <section className="catalog-section" id="catalog" aria-label={t.recommendations}>
    <div className="catalog-heading shop-results-toolbar">
     <div><h1 id="shop-title">{labels.products}</h1><span className="shop-result-count" aria-live="polite">{number.format(data.totalProducts)} {t.results}</span></div>
     <form action={data.shopUrl} method="get" className="sort-form catalog-sort">
      <input type="hidden" name="q" value={data.query}/><FilterFields/>
      <label htmlFor="catalog-sort">{t.sort}{lang==='en'?':':''}</label>
      <span className="catalog-sort-control">
       <span className="catalog-sort-star" aria-hidden="true">★</span>
       <select id="catalog-sort" name="sort" defaultValue={data.sort} onChange={e => e.currentTarget.form.requestSubmit()}>
        <option value="latest">{labels.newest}</option><option value="rating">{labels.ratings}</option><option value="price">{labels.low}</option><option value="-price">{labels.high}</option>
       </select>
       <Icon kind="chevron" size={11}/>
      </span>
     </form>
    </div>
    {data.products.length > 0 ? <div className="catalog-grid">{data.products.map(product => <ProductCard key={product.id} product={product}/>)}</div> : <div className="empty-state"><Icon kind="search" size={32}/><h3>{t.empty}</h3><p>{t.emptyHelp}</p><a className="primary-button" href={data.shopUrl}>{t.reset}</a></div>}
    {data.pagination.pages > 1 && <nav className="pagination" aria-label={t.page}>{data.pagination.hasPrevious && <a href={shopLink({page:data.pagination.current-1})}><Icon kind="back" size={16}/>{t.previous}</a>}<span>{t.page} {number.format(data.pagination.current)} / {number.format(data.pagination.pages)}</span>{data.pagination.hasNext && <a href={shopLink({page:data.pagination.current+1})}>{t.next}<Icon kind="arrow" size={16}/></a>}</nav>}
   </section>
  </div>
 </main>;
}
