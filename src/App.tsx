import { useEffect } from 'react';
import { BrowserRouter, useLocation } from 'react-router-dom';
import { APIProvider } from '@vis.gl/react-google-maps';

import AppRoutes from './routes/AppRoutes';
import { useLanguage } from './contexts/LanguageContext';

const GOOGLE_MAPS_API_KEY = import.meta.env.VITE_GOOGLE_MAPS_API_KEY;

function ScrollHandler() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) {
      const element = document.getElementById(hash.slice(1));

      if (element) {
        requestAnimationFrame(() => {
          element.scrollIntoView({
            behavior: 'auto',
            block: 'start',
          });
        });

        return;
      }
    }

    window.scrollTo({
      top: 0,
      left: 0,
      behavior: 'auto',
    });
  }, [pathname, hash]);

  return null;
}

function App() {
  const { language } = useLanguage();

  return (
    <div className={language === 'KM' ? 'font-khmer' : ''}>
      <APIProvider apiKey={GOOGLE_MAPS_API_KEY}>
        <BrowserRouter>
          <ScrollHandler />
          <AppRoutes />
        </BrowserRouter>
      </APIProvider>
    </div>
  );
}

export default App;
