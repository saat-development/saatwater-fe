import { useEffect } from 'react';
import { BrowserRouter, useLocation } from 'react-router-dom';

import AppRoutes from './routes/AppRoutes';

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
  return (
    <BrowserRouter>
      <ScrollHandler />
      <AppRoutes />
    </BrowserRouter>
  );
}

export default App;
