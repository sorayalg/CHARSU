import React, { useEffect } from 'react';
import { createRoot } from 'react-dom/client';
import { t, Header } from './shared';
import Journey from './Journey';
import './style.css';
function App(){
  useEffect(()=>{document.title=`Store / ${t.journey}`},[]);
  return <><a className="skip-link" href="#main">{t.skip}</a><Header dark/><Journey/></>;
}
createRoot(document.getElementById('landing-root')).render(<App/>);
