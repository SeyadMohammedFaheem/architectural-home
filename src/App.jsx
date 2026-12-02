import { lazy, Suspense, useEffect, useRef, useState } from 'react';
import Lenis from 'lenis';
import Navbar from './components/Navbar';
import Carousel from './components/Carousel';
import Footer from './components/Footer';
import PageLoader, { RouteTransitionBar } from './components/PageLoader';
import { PROPERTIES } from './data/properties';
import { useLiquidScroll } from './utils/useLiquidScroll';

const ShowcaseGrid = lazy(() => import('./components/ShowcaseGrid'));
const Testimonials = lazy(() => import('./components/Testimonials'));
const ResidencesPage = lazy(() => import('./components/ResidencesPage'));
const AboutPage = lazy(() => import('./components/AboutPage'));
const PropertyDetail = lazy(() => import('./components/PropertyDetail'));
const InquiryModal = lazy(() => import('./components/InquiryModal'));

function getRouteFromHash() {
  const hash = window.location.hash;
  if (hash === '#residences') {
    return { page: 'residences', property: null };
  }
  if (hash === '#about') {
    return { page: 'about', property: null };
  }
  const match = hash.match(/^#residence\/(.+)$/);
  if (match) {
    const property = PROPERTIES.find((p) => p.id === match[1]) || null;
    if (property) return { page: 'detail', property };
  }
  return { page: 'home', property: null };
}

export default function App() {
  const [route, setRoute] = useState(getRouteFromHash);
  const [inquiryOpen, setInquiryOpen] = useState(false);
  const [loading, setLoading] = useState(true);
  const [loaderBlocking, setLoaderBlocking] = useState(true);
  const [expandSource, setExpandSource] = useState(null);
  const lenisRef = useRef(null);

  const selectedProperty = route.property;
  const isResidencesPage = route.page === 'residences';
  const isAboutPage = route.page === 'about';

  useLiquidScroll(route.page === 'home' ? 'home' : route.page);

  useEffect(() => {
    const lenis = new Lenis({
      lerp: 0.085,
      smoothWheel: true,
    });
    lenisRef.current = lenis;

    let rafId;
    const raf = (time) => {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    };
    rafId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  useEffect(() => {
    if (!lenisRef.current) return;
    if (inquiryOpen || loaderBlocking) {
      lenisRef.current.stop();
    } else {
      lenisRef.current.start();
    }
  }, [inquiryOpen, loaderBlocking]);

  useEffect(() => {
    const onHashChange = () => {
      setRoute(getRouteFromHash());
      lenisRef.current?.scrollTo(0, { immediate: true });
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const openHome = () => {
    setRoute({ page: 'home', property: null });
    if (window.location.hash) {
      history.pushState(null, '', window.location.pathname + window.location.search);
    }
    lenisRef.current?.scrollTo(0, { immediate: true });
  };

  const openResidencesPage = () => {
    setRoute({ page: 'residences', property: null });
    window.location.hash = 'residences';
    lenisRef.current?.scrollTo(0, { immediate: true });
  };

  const openAboutPage = () => {
    setRoute({ page: 'about', property: null });
    window.location.hash = 'about';
    lenisRef.current?.scrollTo(0, { immediate: true });
  };

  const openProperty = (property, sourceEl = null) => {
    if (
      sourceEl &&
      !window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      const rect = sourceEl.getBoundingClientRect();
      if (rect.width > 0 && rect.height > 0) {
        setExpandSource({
          id: property.id,
          image: property.image,
          rect: {
            top: rect.top,
            left: rect.left,
            width: rect.width,
            height: rect.height,
          },
        });
      }
    } else {
      setExpandSource(null);
    }
    setRoute({ page: 'detail', property });
    window.location.hash = `residence/${property.id}`;
    lenisRef.current?.scrollTo(0, { immediate: true });
  };

  return (
    <div id="top">
      {loading && (
        <PageLoader
          onReady={() => setLoaderBlocking(false)}
          onComplete={() => setLoading(false)}
        />
      )}
      <RouteTransitionBar routeKey={`${route.page}-${route.property?.id || ''}`} />

      <Navbar
        activePage={route.page}
        onHome={openHome}
        onAbout={openAboutPage}
        onContact={() => setInquiryOpen(true)}
        onOpenResidences={openResidencesPage}
      />

      {selectedProperty ? (
        <Suspense fallback={null}>
          <PropertyDetail
            property={selectedProperty}
            allProperties={PROPERTIES}
            onBack={openResidencesPage}
            onSelectProperty={openProperty}
            expandSource={expandSource}
            onExpandDone={() => setExpandSource(null)}
          />
        </Suspense>
      ) : isResidencesPage ? (
        <Suspense fallback={null}>
          <ResidencesPage onSelectProperty={openProperty} />
        </Suspense>
      ) : isAboutPage ? (
        <Suspense fallback={null}>
          <AboutPage
            onOpenResidences={openResidencesPage}
            onContact={() => setInquiryOpen(true)}
            onSelectProperty={openProperty}
          />
        </Suspense>
      ) : (
        <main className="hero">
          <div className="hero-upper">
            <div className="hero-content" data-liquid="hero">
              <div className="hero-text">
                <h1 className="hero-title">
                  Architectural homes
                  <br />
                  for modern living
                </h1>
                <p className="hero-subtitle">
                  We partner with visionary architects and collectors to curate
                  residences shaped by light, stone, and horizon.
                </p>
              </div>
              <div className="hero-actions">
                <button
                  type="button"
                  className="btn-pill"
                  onClick={openResidencesPage}
                >
                  <span>Explore residences</span>
                </button>
                <button
                  type="button"
                  className="btn-ghost"
                  onClick={() => setInquiryOpen(true)}
                >
                  Private inquiry
                </button>
              </div>
            </div>
          </div>

          <Carousel items={PROPERTIES} />
        </main>
      )}

      {route.page === 'home' && (
        <>
          <section id="philosophy" className="about-fold">
            <div className="about-grid" data-liquid="section">
              <span className="about-label">About</span>
              <div className="about-body">
                <h2 className="about-statement">
                  We create residences where architecture, light, and material come
                  together to shape a quieter way of living.
                </h2>

                <div className="about-details-cols">
                  <p className="about-detail-copy">
                    Established in 1981 between Mallorca and Big Sur, Auren curates landmark
                    coastal, desert, and cliffside homes—studying solar orientation, regional
                    quarry stone, and acoustic calm across every elevation.
                  </p>
                  <p className="about-detail-copy">
                    Working alongside independent ateliers including Studio Solis, Kestrel
                    Architecture, and Atelier Moura, we steward private off-market transfers
                    and bespoke site commissions built to endure.
                  </p>
                </div>

                <div className="about-meta-strip">
                  <div className="about-meta-item">
                    <span className="about-meta-key">Established</span>
                    <span className="about-meta-val">1981</span>
                  </div>
                  <div className="about-meta-item">
                    <span className="about-meta-key">Studios</span>
                    <span className="about-meta-val">Mallorca &amp; Big Sur</span>
                  </div>
                  <div className="about-meta-item">
                    <span className="about-meta-key">Placement</span>
                    <span className="about-meta-val">Private &amp; Off-Market</span>
                  </div>
                  <button
                    type="button"
                    className="btn-ghost"
                    onClick={openAboutPage}
                  >
                    Read our story
                  </button>
                </div>
              </div>
            </div>
          </section>

          <Suspense fallback={null}>
            <ShowcaseGrid onSelectProperty={openProperty} />
            <Testimonials onSelectProperty={openProperty} />
          </Suspense>
        </>
      )}

      <Footer
        onContact={() => setInquiryOpen(true)}
        onExplore={openResidencesPage}
        onTop={() => lenisRef.current?.scrollTo(0, { duration: 1.2 })}
      />

      {inquiryOpen && (
        <Suspense fallback={null}>
          <InquiryModal
            open={inquiryOpen}
            onClose={() => setInquiryOpen(false)}
          />
        </Suspense>
      )}
    </div>
  );
}
