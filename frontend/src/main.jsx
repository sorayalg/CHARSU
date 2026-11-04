import React from 'react';
import { createRoot } from 'react-dom/client';
import './style.css';

const mount = document.getElementById('landing-root');
if (mount) createRoot(mount).render(<React.StrictMode />);
