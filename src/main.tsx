import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import App from './App';
import './styles/global.css';

// Restore a deep link after GitHub Pages serves public/404.html for an SPA route.
const search = new URLSearchParams(window.location.search);
const recoveredRoute = search.get('__route');
if (recoveredRoute) {
  search.delete('__route');
  const route = recoveredRoute.startsWith('/') ? recoveredRoute : '/'+recoveredRoute;
  const base = import.meta.env.BASE_URL.endsWith('/') ? import.meta.env.BASE_URL.slice(0, -1) : import.meta.env.BASE_URL;
  const query = search.toString();
  window.history.replaceState(null, '', base + route + (query ? '?'+query : '') + window.location.hash);
}

ReactDOM.createRoot(document.getElementById('root')!).render(<React.StrictMode><BrowserRouter><App /></BrowserRouter></React.StrictMode>);
