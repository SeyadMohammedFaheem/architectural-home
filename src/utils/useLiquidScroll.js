import { useEffect } from 'react';

function clamp(val, min, max) {
  return Math.max(min, Math.min(max, val));
}

function easeOutCubic(t) {
  return 1 - Math.pow(1 - t, 3);
}

/**
 * Applies a continuous viscous liquid fade-in / fade-out and parallax response
 * to all `[data-liquid]` elements based on their live viewport position.
 */
export function useLiquidScroll(dependencyKey) {
  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const elements = Array.from(document.querySelectorAll('[data-liquid]'));

    if (prefersReduced || elements.length === 0) {
      elements.forEach((el) => {
        el.style.opacity = '';
        el.style.transform = '';
        el.style.filter = '';
      });
      return;
    }

    const state = new Map();
    elements.forEach((el) => {
      const isHero = el.dataset.liquid === 'hero';
      state.set(el, {
        opacity: isHero ? 1 : 0,
        y: isHero ? 0 : 36,
        scale: isHero ? 1 : 0.95,
        blur: isHero ? 0 : 6,
      });
    });

    let rafId;

    const update = () => {
      const vh = window.innerHeight || 800;
      const atBottom =
        window.scrollY + vh >= document.documentElement.scrollHeight - 40;

      // Pass 1: Read geometry (avoid layout thrashing)
      const measurements = elements.map((el) => ({
        el,
        rect: el.getBoundingClientRect(),
        stagger: Number(el.dataset.liquidStagger || 0),
        mode: el.dataset.liquid || 'card',
      }));

      // Pass 2: Lerp & write GPU transforms
      for (const { el, rect, stagger, mode } of measurements) {
        const current = state.get(el);
        if (!current) continue;

        // Enter progress: 0 when top is at vh*1.03, 1 when top reaches vh*0.64
        const enterStart = vh * (1.03 + stagger * 0.06);
        const enterEnd = vh * (0.64 + stagger * 0.04);
        const enterRaw = atBottom && rect.top < vh
          ? 1
          : clamp((enterStart - rect.top) / (enterStart - enterEnd), 0, 1);
        const enter = easeOutCubic(enterRaw);

        // Exit progress: 1 while below top edge, fades cleanly toward 0 as bottom leaves top of viewport
        const exitThreshold = Math.min(rect.height * 0.55, vh * 0.34);
        const exitRaw = clamp(rect.bottom / exitThreshold, 0, 1);
        const exit = easeOutCubic(exitRaw);

        const visibility = Math.min(enter, exit);

        let targetOpacity = visibility;
        let targetY = (1 - enter) * 42 - (1 - exit) * 28;
        let targetScale = 0.95 + visibility * 0.05;
        let targetBlur = (1 - visibility) * (mode === 'hero' ? 6 : 7);

        if (mode === 'hero') {
          // Keep hero crisp on initial load; fade & float cleanly on scroll out
          targetOpacity = exit;
          targetY = -(1 - exit) * 32;
          targetScale = 0.96 + exit * 0.04;
          targetBlur = (1 - exit) * 6;
        }

        // Viscous liquid interpolation factor
        const ease = 0.13;
        current.opacity += (targetOpacity - current.opacity) * ease;
        current.y += (targetY - current.y) * ease;
        current.scale += (targetScale - current.scale) * ease;
        current.blur += (targetBlur - current.blur) * ease;

        const op = current.opacity < 0.005 ? 0 : current.opacity > 0.995 ? 1 : current.opacity;
        const bl = current.blur < 0.1 ? 0 : current.blur;
        const nextOpacity = op.toFixed(3);
        const nextTransform = `translate3d(0, ${current.y.toFixed(2)}px, 0) scale(${current.scale.toFixed(4)})`;
        const nextFilter = bl > 0 ? `blur(${bl.toFixed(2)}px)` : 'none';

        if (current.lastOpacity !== nextOpacity) {
          el.style.opacity = nextOpacity;
          current.lastOpacity = nextOpacity;
        }
        if (current.lastTransform !== nextTransform) {
          el.style.transform = nextTransform;
          current.lastTransform = nextTransform;
        }
        if (current.lastFilter !== nextFilter) {
          el.style.filter = nextFilter;
          current.lastFilter = nextFilter;
        }
      }

      rafId = requestAnimationFrame(update);
    };

    rafId = requestAnimationFrame(update);
    return () => cancelAnimationFrame(rafId);
  }, [dependencyKey]);
}
