import React, { useEffect, useRef, useState } from 'react';
import { data, lang } from '../shared';
import LandingProducts from '../LandingProducts';
import './hero.css';
import './cinematic.css';

const fa = lang === 'fa';
const finishes = [
 { key: 'Beach', label: fa ? 'صورتی' : 'Rose', color: '#d6a4ae' },
 { key: 'Midnight', label: fa ? 'آبی' : 'Ocean', color: '#158db5' },
 { key: 'Street', label: fa ? 'گرافیتی' : 'Graphite', color: '#49484b' },
];

export default function CinematicPreview() {
 const mount = useRef(null), controller = useRef(null);
 const [status, setStatus] = useState('loading');
 const [paused, setPaused] = useState(false);
 const [finish, setFinish] = useState('Beach');
 const [retry, setRetry] = useState(0);
 const assets = document.getElementById('landing-root').dataset;
 useEffect(() => {
  let disposed = false, scene, generation = 0;
  const media = matchMedia('(prefers-reduced-motion: reduce)');
  async function setup() {
   const current = ++generation;
   scene?.dispose(); scene = undefined; controller.current = null;
   setPaused(false); setFinish('Beach');
   if (media.matches) { setStatus('still'); return; }
   setStatus('loading');
   try {
    const { createCinematicScene } = await import('./cinematic-scene');
    if (disposed || current !== generation) return;
    scene = createCinematicScene(mount.current, {
     url: matchMedia('(max-width: 700px)').matches ? assets.cinematicMobile : assets.cinematicDesktop,
     onReady: () => { if (!disposed && current === generation) setStatus('ready'); },
     onComplete: () => { if (!disposed && current === generation) setStatus('complete'); },
     onError: () => { if (!disposed && current === generation) { controller.current = null; setStatus('fallback'); } },
    });
    controller.current = scene;
   } catch (error) {
    if (!disposed && current === generation) setStatus('fallback');
    console.warn('CHARSU cinematic preview could not initialize.', error);
   }
  }
  setup(); media.addEventListener('change', setup);
  return () => { disposed = true; generation++; media.removeEventListener('change', setup); scene?.dispose(); };
 }, [retry, assets.cinematicDesktop, assets.cinematicMobile]);
 const ready = status === 'ready' || status === 'complete';
 const fallback = status === 'still' || status === 'fallback';
 const text = status === 'loading' ? (fa ? 'در حال آماده‌سازی صحنه…' : 'Preparing the studio…')
  : status === 'fallback' ? (fa ? 'نمای ثابت محصول' : 'Product still')
  : status === 'still' ? (fa ? 'نمای بدون حرکت' : 'Still view')
  : status === 'complete' ? (fa ? 'جزئیات، از نزدیک' : 'Details worth a closer look')
  : (fa ? 'نور، بافت و حرکت' : 'Light. Texture. Motion.');
 function choose(key) { controller.current?.setVariant(key); setFinish(key); }
 return <main id="main" className="ch-landing ch-cinematic-preview">
  <div className="ch-review-note"><span>{fa ? 'پیش‌نمایش جهت هنری · مطالعهٔ محصول ۰۱' : 'ART DIRECTION PREVIEW · PRODUCT STUDY 01'}</span><a href={data.homeUrl}>{fa ? 'صفحهٔ اصلی' : 'Back to homepage'} ↗</a></div>
  <section className="ch-hero ch-cinema" aria-label={fa ? 'پیش‌نمایش سینمایی چارسو' : 'CHARSU cinematic product preview'}>
   <div className="ch-copy"><span className="ch-eyebrow">CHARSU / STUDIO</span><h1 dir="ltr">Discover more.<br/><span>Look closer.</span></h1><p>{fa ? 'جزئیاتی که انتخاب را متفاوت می‌کنند.' : 'Every texture. Every detail. A new perspective on your next find.'}</p><a className="ch-cta" href={data.shopUrl}>{fa ? 'مشاهدهٔ فروشگاه' : 'Explore the store'} <span aria-hidden="true">↗</span></a><p className="ch-cinema-slogan" dir="ltr">Discover more. Shop smarter.<br/>Get it delivered.</p></div>
   <div className="ch-visual ch-cinema-visual" data-status={status}>
    <div ref={mount} className="ch-scene ch-cinema-scene" data-finish={finish} aria-hidden="true"/>
    {fallback && <img className="ch-cinema-poster" src={assets.cinematicPoster} alt={fa ? 'کفش با نورپردازی استودیویی' : 'Detailed sneaker under studio lighting'}/>}
    {status === 'loading' && <div className="ch-cinema-loading" aria-hidden="true"><span/>CHARSU STUDIO</div>}
    <span className="ch-cinema-edition">CHARSU / 01</span>
    <div className="ch-bottom"><span role="status">{text}</span>{ready && <div className="ch-controls"><button data-cinematic-play onClick={() => { controller.current?.play(); setPaused(false); setStatus('ready'); }}>{status === 'complete' ? (fa ? 'دوباره' : 'Replay') : (fa ? 'شروع' : 'Play')}</button><button data-cinematic-pause aria-pressed={paused} disabled={status === 'complete'} onClick={() => { controller.current?.pause(!paused); setPaused(!paused); }}>{paused ? (fa ? 'ادامه' : 'Resume') : (fa ? 'مکث' : 'Pause')}</button></div>}{status === 'fallback' && <div className="ch-controls"><button onClick={() => setRetry(value => value + 1)}>{fa ? 'تلاش دوباره' : 'Retry 3D'}</button></div>}</div>
   </div>
   <div className="ch-cinema-finishes" role="group" aria-label={fa ? 'رنگ محصول' : 'Product finish'}>{finishes.map(option => <button key={option.key} disabled={!ready} aria-pressed={finish === option.key} onClick={() => choose(option.key)}><i style={{ background: option.color }}/>{option.label}</button>)}</div>
  </section>
  <p className="ch-cinema-credit">{fa ? 'مدل نمایشی: ' : 'Sample model: '}Shopify · <a href="https://creativecommons.org/licenses/by/4.0/" target="_blank" rel="noreferrer">CC BY 4.0</a> · <a href={assets.cinematicCredit}>{fa ? 'منبع و تغییرات' : 'Source & modifications'}</a></p>
  <p className="ch-cinema-scope">{fa ? 'این پیش‌نمایش برای ارزیابی کیفیت مدل، متریال و نور است. داستان کامل کیف و ون هنوز جایگزین نشده است.' : 'A study of model, material and light. The complete bag and delivery sequence has not been replaced.'}</p>
  <div className="shell"><LandingProducts/></div>
 </main>;
}
