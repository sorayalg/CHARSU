import React from 'react';
import {data, t, lang, Icon, number, shopLink} from './shared';

const text = lang === 'fa' ? {
 filters:'فیلترها', clear:'پاک کردن همه', selected:'فیلترهای انتخاب‌شده', category:'دسته‌بندی',
 price:'قیمت', color:'رنگ', rating:'امتیاز', shipping:'روش ارسال',
 min:'حداقل', max:'حداکثر', apply:'اعمال قیمت', remove:'حذف', search:'جست‌وجو',
 colors:['قرمز','آبی','نارنجی','مشکی'], shippingNames:['استاندارد','اقتصادی','روز بعد','فوری'],
 unavailable:'این روش ارسال فعلاً در دسترس نیست.',
 ratingLabel:value => `${number.format(value)} ستاره و بیشتر`,
} : {
 filters:'Filters', clear:'Clear All', selected:'Selected filters', category:'Category',
 price:'Price', color:'Color', rating:'Rating', shipping:'Shipping Options',
 min:'min', max:'max', apply:'Apply price', remove:'Remove', search:'Search',
 colors:['Red','Blue','Orange','Black'], shippingNames:['Regular','Economic','Next Day','Instant'],
 unavailable:'This delivery option is currently unavailable.',
 ratingLabel:value => `${value} stars and up`,
};
const priceBands = [['0-50','$0–$50'],['50-75','$50–$75'],['75-150','$75–$150'],['150-plus','$150+']];
const colors = ['red','blue','orange','black'];

export function FilterFields() {
 return (data.filterParams || []).map(([key,value]) => <input key={`${key}-${value}`} type="hidden" name={key} value={value}/>);
}

function Section({title, children}) {
 return <details className="filter-section" open>
  <summary>{title}<Icon kind="chevron" size={13}/></summary>
  <div className="filter-section-body">{children}</div>
 </details>;
}

export default function Filters() {
 const filters = data.filters || {};
 const selected = key => filters[key] || [];
 const chips = [];
 if (data.query) chips.push({key:'q', value:data.query, label:`${text.search}: ${data.query}`});
 for (const id of selected('category')) {
  const category = data.categories.find(item=>String(item.id)===id);
  if (category) chips.push({key:'category', value:id, label:`${text.category}: ${category.name}`});
 }
 for (const value of selected('price')) chips.push({key:'price',value,label:priceBands.find(band=>band[0]===value)?.[1]});
 for (const key of ['min_price','max_price']) {
  if (filters[key]) chips.push({key, value:filters[key], label:`${key==='min_price'?text.min:text.max}: $${number.format(Number(filters[key]))}`});
 }
 for (const value of selected('color')) chips.push({key:'color',value,label:`${text.color}: ${text.colors[colors.indexOf(value)]}`});
 if (filters.rating) chips.push({key:'rating',value:filters.rating,label:text.ratingLabel(filters.rating)});
 if (selected('shipping').length) chips.push({key:'shipping',value:'regular',label:`${text.shipping}: ${text.shippingNames[0]}`});
 function remove(chip) {
  const value = Array.isArray(filters[chip.key]) ? filters[chip.key].filter(item=>item!==chip.value) : '';
  return shopLink({[chip.key]:value,page:1});
 }
 function submitChoice(event) {
  if (['checkbox','radio'].includes(event.target.type)) event.currentTarget.requestSubmit();
 }
 return <aside id="shop-filters" className="category-sidebar catalog-filters" aria-label={text.filters}>
  <div className="filter-heading">
   <strong><svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" aria-hidden="true"><path d="M4 6h16M4 12h16M4 18h16M8 4v4M16 10v4M10 16v4"/></svg>{text.filters}</strong>
   <a href={data.shopUrl}>{text.clear}</a>
  </div>
  {chips.length>0 && <div className="filter-chips" aria-label={text.selected}>
   {chips.map(chip=><a key={`${chip.key}-${chip.value}`} href={remove(chip)} aria-label={`${text.remove}: ${chip.label}`}><span>{chip.label}</span><Icon kind="close" size={11}/></a>)}
  </div>}
  <form className="catalog-filter-form" action={data.shopUrl} method="get" onChange={submitChoice}>
   <input type="hidden" name="q" value={data.query || ''}/>
   <input type="hidden" name="sort" value={data.sort || 'latest'}/>
   <Section title={text.category}>
    {data.categories.map(category=><label className="filter-check" key={category.id}>
     <input type="checkbox" name="category" value={category.id} defaultChecked={selected('category').includes(String(category.id))}/><span>{category.name}</span>
    </label>)}
    {!data.categories.length && <span className="filter-muted">{t.all}</span>}
   </Section>
   <Section title={text.price}>
    {priceBands.map(([value,label])=><label className="filter-check" key={value}>
     <input type="checkbox" name="price" value={value} defaultChecked={selected('price').includes(value)}/><span dir="ltr">{label}</span>
    </label>)}
    <div className="filter-price-range">
     <label><input type="number" name="min_price" min="0" max="99999999.99" step="0.01" defaultValue={filters.min_price || ''} placeholder="0" aria-label={`${text.price}: ${text.min}`}/><span>{text.min}</span></label>
     <span aria-hidden="true">–</span>
     <label><input type="number" name="max_price" min="0" max="99999999.99" step="0.01" defaultValue={filters.max_price || ''} placeholder="0" aria-label={`${text.price}: ${text.max}`}/><span>{text.max}</span></label>
     <button type="submit" className="filter-price-apply" aria-label={text.apply} title={text.apply}><Icon kind="arrow" size={13}/></button>
    </div>
   </Section>
   <Section title={text.color}>
    <div className="filter-colors">
     {colors.map((color,index)=><label key={color} className={`filter-color filter-color-${color}`}>
      <input type="checkbox" name="color" value={color} defaultChecked={selected('color').includes(color)}/>
      <span><i aria-hidden="true"/>{text.colors[index]}</span>
     </label>)}
    </div>
   </Section>
   <Section title={text.rating}>
    <div className="filter-ratings">
     {[5,4,3,2,1].map(value=><label className="filter-rating" key={value}>
      <input type="checkbox" name="rating" value={value} checked={filters.rating===String(value)} aria-label={text.ratingLabel(value)} onChange={event=>{
       // A single minimum rating applies at a time; clicking it again clears it.
       event.stopPropagation();
       window.location.assign(shopLink({rating:filters.rating===String(value)?'':String(value),page:1}));
      }}/>
      <span dir="ltr">{value<5?'≥':''}{number.format(value)}<i aria-hidden="true">★</i></span>
     </label>)}
    </div>
   </Section>
   <Section title={text.shipping}>
    {['regular','economic','next-day','instant'].map((value,index)=><label className="filter-check" key={value} title={index?text.unavailable:undefined}>
     <input type="checkbox" name="shipping" value={value} defaultChecked={selected('shipping').includes(value)} disabled={index>0}/><span>{text.shippingNames[index]}</span>
    </label>)}
   </Section>
  </form>
 </aside>;
}
