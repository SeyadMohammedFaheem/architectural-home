import { useEffect, useRef, useState } from 'react';
import { PROPERTIES } from '../data/properties';

const LOADER_IMAGES = PROPERTIES.map((p) => p.image);

function preloadImage(src) {
  return new Promise((resolve) => {
    if (!src) {
      resolve();
      return;
    }
    const finish = () => resolve();
    const img = new Image();
    img.onload = () => {
      if (typeof img.decode === 'function') {
        img.decode().then(finish).catch(finish);
      } else {
        finish();
      }
    };
    img.onerror = finish;
    img.src = src;
    if (img.complete) {
      if (typeof img.decode === 'function') {
        img.decode().then(finish).catch(finish);
      } else {
        finish();
      }
    }
  });
}

/**
 * Minimalist full-screen entry preloader featuring a centered architectural
 * portrait stack that glides smoothly through residence frames before unveiling the site.
 */
export default function PageLoader({ onReady, onComplete }) {
  const [step, setStep] = useState(0);
  const [exiting, setExiting] = useState(false);

  const onReadyRef = useRef(onReady);
  const onCompleteRef = useRef(onComplete);
  onReadyRef.current = onReady;
  onCompleteRef.current = onComplete;

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      setExiting(true);
      onReadyRef.current?.();
      const t = setTimeout(() => onCompleteRef.current?.(), 240);
      return () => clearTimeout(t);
    }

    let cancelled = false;
    let assetsReady = false;
    let interval;
    let holdTimer;
    let unmountTimer;

    const blockWheel = (e) => e.preventDefault();
    window.addEventListener('wheel', blockWheel, { passive: false });

    const fontsReady = document.fonts ? document.fonts.ready : Promise.resolve();
    const imagesReady = Promise.all(LOADER_IMAGES.slice(0, 2).map(preloadImage));

    const safetyTimer = setTimeout(() => {
      assetsReady = true;
    }, 3000);

    Promise.all([fontsReady, imagesReady]).then(() => {
      assetsReady = true;
      clearTimeout(safetyTimer);
    });

    let currentStep = 0;
    const totalSteps = LOADER_IMAGES.length;

    const finish = () => {
      holdTimer = setTimeout(() => {
        if (cancelled) return;
        window.removeEventListener('wheel', blockWheel);
        onReadyRef.current?.();
        setExiting(true);
        unmountTimer = setTimeout(() => {
          if (!cancelled) onCompleteRef.current?.();
        }, 650);
      }, 150);
    };

    // Brief decode head start so frame transitions run smoothly without lag
    Promise.race([
      imagesReady,
      new Promise((resolve) => setTimeout(resolve, 150)),
    ]).then(() => {
      if (cancelled) return;
      interval = setInterval(() => {
        if (cancelled) return;
        if (currentStep < totalSteps - 1) {
          currentStep += 1;
          setStep(currentStep);
          if (currentStep === totalSteps - 1 && assetsReady) {
            clearInterval(interval);
            finish();
          }
        } else if (assetsReady) {
          clearInterval(interval);
          finish();
        }
      }, 200);
    });

    return () => {
      cancelled = true;
      clearInterval(interval);
      clearTimeout(safetyTimer);
      clearTimeout(holdTimer);
      clearTimeout(unmountTimer);
      window.removeEventListener('wheel', blockWheel);
    };
  }, []);

  const visibleCount = step + 1;

  return (
    <div
      className={`page-loader ${exiting ? 'page-loader--exiting' : ''}`}
      role="status"
      aria-label="Loading Auren"
    >
      <div className="page-loader-stack">
        {LOADER_IMAGES.slice(0, visibleCount).map((src, idx) => {
          const isFirst = idx === 0;
          const isBehind = idx < step;
          const depth = step - idx;

          if (depth > 3) return null;

          return (
            <div
              key={`${src}-${idx}`}
              className={`page-loader-card ${isFirst ? 'is-first' : ''}`}
              style={{ zIndex: idx + 1 }}
            >
              <div className={`page-loader-card-inner ${isBehind ? 'is-behind' : ''}`}>
                <img src={src} alt="" />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

/**
 * Subtle top hairline architectural sweep displayed on in-app route changes.
 */
export function RouteTransitionBar({ routeKey }) {
  const [visible, setVisible] = useState(false);
  const initialKeyRef = useRef(routeKey);

  useEffect(() => {
    if (routeKey === initialKeyRef.current) return;
    initialKeyRef.current = routeKey;
    setVisible(true);
    const timer = setTimeout(() => setVisible(false), 540);
    return () => clearTimeout(timer);
  }, [routeKey]);

  if (!visible) return null;

  return <div key={routeKey} className="route-progress-bar" aria-hidden="true" />;
}
