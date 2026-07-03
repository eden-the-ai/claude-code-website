import React, { Suspense, useEffect, useState } from 'react';
import { createRoot } from 'react-dom/client';
import './styles.css';
import { useSmoothScroll, scrollTo } from './smooth';
import { Header, Footer, Metadata, ScrollProgress } from './ui';
import { CinematicHome } from './cinematic';
import { ServicesPage, WorkPage, PricingPage, ResourcesPage, AboutPage, ContactPage, NotFoundPage } from './pages';
import { CTA_LABEL, ctaHref, ctaExternal } from './site';

// three.js is heavy — load the WebGL layer as a deferred async chunk so it
// never blocks first paint (keeps mobile performance high).
const SiteBackground = React.lazy(() => import('./webgl').then((m) => ({ default: m.SiteBackground })));

// Full WebGL 3D only on capable devices. On mobile / reduced-motion we skip
// three.js entirely (never downloaded) and use a cheap CSS-composited animated
// background instead — this keeps mobile fast (Lighthouse) while desktop gets
// the full 3D experience.
const WANTS_WEBGL = typeof window !== 'undefined'
  && !window.matchMedia('(prefers-reduced-motion: reduce)').matches
  && !(window.innerWidth < 900 || window.matchMedia('(pointer: coarse)').matches);

const ROUTES = {
  '/': CinematicHome,
  '/services': ServicesPage,
  '/work': WorkPage,
  '/pricing': PricingPage,
  '/resources': ResourcesPage,
  '/about': AboutPage,
  '/contact': ContactPage,
};

const normalize = () => location.pathname.replace(/\/+$/, '') || '/';

function App() {
  useSmoothScroll();
  const [path, setPath] = useState(normalize());

  useEffect(() => {
    const onClick = (e) => {
      const a = e.target.closest('a[href]');
      if (!a) return;
      const href = a.getAttribute('href');
      if (!href || href.startsWith('http') || href.startsWith('mailto:') || href.startsWith('#') || a.target === '_blank') return;
      e.preventDefault();
      if (href !== location.pathname) {
        history.pushState({}, '', href);
        setPath(normalize());
        scrollTo(0, { immediate: true });
      }
    };
    const onPop = () => setPath(normalize());
    document.addEventListener('click', onClick);
    window.addEventListener('popstate', onPop);
    return () => { document.removeEventListener('click', onClick); window.removeEventListener('popstate', onPop); };
  }, []);

  const Page = ROUTES[path] || NotFoundPage;

  return (
    <>
      {WANTS_WEBGL ? <Suspense fallback={null}><SiteBackground /></Suspense> : <div className="css-bg" aria-hidden="true" />}
      <Metadata path={ROUTES[path] ? path : '/'} />
      <ScrollProgress />
      <Header path={path} />
      <main><Page /></main>
      <Footer />
      <a className="cine-btn primary mobile-cta" href={ctaHref} {...(ctaExternal ? { target: '_blank', rel: 'noopener noreferrer' } : {})}>{CTA_LABEL}</a>
    </>
  );
}

createRoot(document.getElementById('root')).render(<App />);
