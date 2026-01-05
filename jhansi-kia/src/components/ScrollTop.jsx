// ScrollToTop.js
import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

const ScrollToTop = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    // Prefer manual scroll restoration so SPA navigation doesn't keep previous scroll
    if ('scrollRestoration' in window.history) {
      try {
        window.history.scrollRestoration = 'manual';
      } catch (e) {
        // some browsers may throw if not allowed
      }
    }

    // Immediately jump to top on route change (use 'auto' so it's instant)
    window.scrollTo({ top: 0, left: 0, behavior: 'auto' });

    // Also attempt a second time slightly later to handle layout shifts (images, fonts)
    const t = setTimeout(() => window.scrollTo(0, 0), 120);

    return () => {
      clearTimeout(t);
    };
  }, [pathname]);

  return null;
};

export default ScrollToTop;