import React, { useEffect } from 'react';
import { createRoot } from 'react-dom/client';
import { data, t, Header } from './shared';
import Journey from './Journey';
import Shop from './Shop';
import './style.css';
function App(){
 const shop=data.page==='shop';
 useEffect(()=>{document.title=`CHARSU / ${shop?t.shop:t.journey}`},[shop]);
 return <><a className="skip-link" href="#main">{t.skip}</a><Header dark={!shop}/>{shop?<Shop/>:<Journey/>}</>;
}
createRoot(document.getElementById('landing-root')).render(<App/>);
