import React, { useEffect, useRef, useState } from 'react';
import { data, lang } from '../shared';
import './hero.css';

const fa = lang === 'fa';
export default function ShoppingHero() {
 const mount = useRef(null), controller = useRef(null);
 const [state, setState] = useState('loading');
 const [paused, setPaused] = useState(false);
 const [stage, setStage] = useState(0);
 useEffect(() => {
  let cancelled = false, dispose, generation = 0;
  const media = matchMedia('(prefers-reduced-motion: reduce)');
  async function setup() {
   const current = ++generation;
   dispose?.(); dispose = undefined; controller.current = null;
   if (media.matches) { setState('still'); return; }
   setState('loading');
   try {
    const { createScene } = await import('./scene');
    if (cancelled || media.matches || current !== generation) return;
    const scene = createScene(mount.current, { onStage: setStage, onComplete: () => setState('complete') });
    controller.current = scene; dispose = scene.dispose; setPaused(false); setStage(0); setState('ready');
   } catch (error) { if (!cancelled) { console.warn('CHARSU hero uses its static fallback.', error); setState('fallback'); } }
  }
  const lost = () => { controller.current = null; setState('fallback'); };
  const element = mount.current;
  element.addEventListener('hero-context-lost', lost);
  setup(); media.addEventListener('change', setup);
  return () => { cancelled = true; element.removeEventListener('hero-context-lost', lost); media.removeEventListener('change', setup); dispose?.(); };
 }, []);
 const labels = fa ? ['کشف تازه‌ها', 'در سبد شما', 'آمادهٔ ارسال', 'در مسیر شما'] : ['A world of finds', 'Good things, gathered', 'Packed with care', 'On the way to you'];
 const live = state === 'ready' || state === 'complete';
 return <section className="ch-hero" aria-label={fa ? 'داستان خرید چارسو' : 'The CHARSU shopping story'}>
  <div className="ch-copy"><span className="ch-eyebrow">{fa ? 'کشف تازه‌ها، لذت انتخاب.' : 'A LITTLE DISCOVERY. A LOT TO LOVE.'}</span><h1 dir="ltr">Discover more.<br/><span>Shop smarter.</span><br/>Get it delivered.</h1><p>{fa ? 'انتخاب‌های تازه، از اینجا تا در خانهٔ شما.' : 'Your next favorite find. A little closer.'}</p><a className="ch-cta" href={data.shopUrl}>{fa ? 'ورود به فروشگاه' : 'Explore the store'} <span aria-hidden="true">↗</span></a><span className="ch-note">{fa ? 'داستانی از انتخاب تا دریافت' : 'From a spark of discovery to your doorstep.'}</span></div>
  <div className="ch-visual">
   <div className="ch-scene" ref={mount} aria-hidden="true"/>
   {!live && <div className="ch-poster" aria-hidden="true"><span className="ch-orbit ch-orbit-one">♫</span><span className="ch-orbit ch-orbit-two">✦</span><div className="ch-poster-bag"><i/>CHARSU<small>GOOD THINGS INSIDE</small></div><span className="ch-orbit ch-orbit-three">✳</span></div>}
   <div className={`ch-signature ${state === 'complete' || !live ? 'is-visible' : ''}`}><img src={data.logoUrl} alt="CHARSU"/><p>Discover more. Shop smarter. Get it delivered.</p></div>
   <div className="ch-bottom"><span role="status">{live ? labels[stage] : fa ? 'انتخاب‌های خوب در راه‌اند' : 'Good things are on their way'}</span>{live && <div className="ch-controls"><button onClick={() => { controller.current?.play(); setPaused(false); setState('ready'); }}>{state === 'complete' ? (fa ? 'دوباره' : 'Replay') : (fa ? 'شروع' : 'Play story')}</button><button disabled={state === 'complete'} aria-pressed={paused} onClick={() => { controller.current?.pause(!paused); setPaused(!paused); }}>{paused ? (fa ? 'ادامه' : 'Resume') : (fa ? 'مکث' : 'Pause')}</button></div>}</div>
   {live && <p className="ch-hint"><span className="ch-pointer-hint">{fa ? 'نشانگر را حرکت دهید تا داستان آغاز شود' : 'Move your cursor. Let the good things roll.'}</span><span className="ch-touch-hint">{fa ? 'شروع را بزنید یا داستان را تماشا کنید' : 'Press Play, or watch the story unfold.'}</span></p>}
  </div>
 </section>;
}
