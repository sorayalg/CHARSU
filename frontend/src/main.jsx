import React, { Suspense, lazy, useEffect } from 'react';
import { createRoot } from 'react-dom/client';
import '../../static/js/cart-live.js';
import { data, t } from './shared';
const Journey = lazy(() => import('./Journey'));
const CinematicPreview = lazy(() => import('./hero/CinematicPreview'));
import Shop from './Shop';
import './style.css';
function App(){
 const shop=data.page==='shop';
 const cinematic=!shop&&new URLSearchParams(window.location.search).get('hero')==='cinematic';
 useEffect(()=>{document.title=`CHARSU / ${shop?t.shop:t.journey}`},[shop]);
 return <>{shop?<Shop/>:<Suspense fallback={<main className="shell"><h1>CHARSU</h1><p>Discover more. Shop smarter. Get it delivered.</p></main>}>{cinematic?<CinematicPreview/>:<Journey/>}</Suspense>}</>;
}
createRoot(document.getElementById('landing-root')).render(<App/>);
