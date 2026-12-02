import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  CornerDownLeft,
  Maximize2,
  Scan,
  BedDouble,
  Bath,
  Compass,
  PenTool,
  Check,
} from 'lucide-react';

export default function PropertyDetail({
  property,
  onBack,
  onSelectProperty,
  allProperties,
  expandSource,
  onExpandDone,
}) {
  const [activeImageIdx, setActiveImageIdx] = useState(0);
  const [activeTab, setActiveTab] = useState('design');
  const [viewingRequested, setViewingRequested] = useState(false);
  const [ghostRect, setGhostRect] = useState(null);
  const [ghostFlying, setGhostFlying] = useState(false);
  const mainMediaRef = useRef(null);

  useEffect(() => {
    setActiveImageIdx(0);
    setActiveTab('design');
    setViewingRequested(false);
    if (expandSource) {
      window.scrollTo(0, 0);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, [property?.id, expandSource]);

  useLayoutEffect(() => {
    if (!expandSource || expandSource.id !== property?.id || !mainMediaRef.current) {
      setGhostRect(null);
      setGhostFlying(false);
      return;
    }

    setGhostRect({
      ...expandSource.rect,
      borderRadius: 16,
    });
    setGhostFlying(false);

    let raf1;
    let raf2;
    let doneTimer;

    raf1 = requestAnimationFrame(() => {
      raf2 = requestAnimationFrame(() => {
        if (!mainMediaRef.current) return;
        const target = mainMediaRef.current.getBoundingClientRect();
        setGhostFlying(true);
        setGhostRect({
          top: target.top,
          left: target.left,
          width: target.width,
          height: target.height,
          borderRadius: 22,
        });

        doneTimer = setTimeout(() => {
          setGhostRect(null);
          setGhostFlying(false);
          onExpandDone?.();
        }, 580);
      });
    });

    return () => {
      cancelAnimationFrame(raf1);
      cancelAnimationFrame(raf2);
      clearTimeout(doneTimer);
    };
  }, [expandSource, property?.id]);

  if (!property) return null;

  const gallery = property.gallery && property.gallery.length > 0 ? property.gallery : [property.image];

  const handlePrev = () => {
    setActiveImageIdx((prev) => (prev - 1 + gallery.length) % gallery.length);
  };

  const handleNext = () => {
    setActiveImageIdx((prev) => (prev + 1) % gallery.length);
  };

  const currentIdx = allProperties.findIndex((p) => p.id === property.id);
  const prevProperty = allProperties[(currentIdx - 1 + allProperties.length) % allProperties.length];
  const nextProperty = allProperties[(currentIdx + 1) % allProperties.length];

  return (
    <main className="detail-page">
      {ghostRect && (
        <div
          className={`detail-expand-ghost ${ghostFlying ? 'is-flying' : ''}`}
          style={{
            top: `${ghostRect.top}px`,
            left: `${ghostRect.left}px`,
            width: `${ghostRect.width}px`,
            height: `${ghostRect.height}px`,
            borderRadius: `${ghostRect.borderRadius}px`,
          }}
          aria-hidden="true"
        >
          <img src={expandSource.image} alt="" />
        </div>
      )}

      <div className="detail-container">
        {/* Main 2-Column Split Layout */}
        <div className="detail-grid">
          {/* Left Column — Main Photo + Controls + 5 Thumbnails */}
          <div className="detail-gallery">
            <div
              ref={mainMediaRef}
              className="detail-main-media"
              style={{ opacity: ghostRect ? 0 : 1 }}
            >
              <img
                src={gallery[activeImageIdx]}
                alt={`${property.title} — view ${activeImageIdx + 1}`}
                className="detail-main-img"
                fetchPriority="high"
                decoding="async"
              />

              <div className="detail-slider-controls">
                <button
                  type="button"
                  className="detail-slider-btn"
                  onClick={handlePrev}
                  aria-label="Previous image"
                >
                  <ChevronLeft size={18} strokeWidth={1.6} />
                </button>
                <span className="detail-slider-divider" />
                <button
                  type="button"
                  className="detail-slider-btn"
                  onClick={handleNext}
                  aria-label="Next image"
                >
                  <ChevronRight size={18} strokeWidth={1.6} />
                </button>
              </div>
            </div>

            <div className="detail-thumbs" role="tablist" aria-label="Residence photo gallery">
              {gallery.map((imgSrc, idx) => (
                <button
                  key={`${property.id}-thumb-${idx}`}
                  type="button"
                  role="tab"
                  aria-selected={activeImageIdx === idx}
                  className={`detail-thumb ${activeImageIdx === idx ? 'active' : ''}`}
                  onClick={() => setActiveImageIdx(idx)}
                >
                  <img src={imgSrc} alt={`${property.title} thumbnail ${idx + 1}`} />
                </button>
              ))}
            </div>
          </div>

          {/* Right Column — Title, Summary & Hairline Specs Grid */}
          <div className="detail-info">
            <div className="detail-heading-block">
              <span className="detail-location">{property.location}</span>
              <div className="detail-title-row">
                <h1 className="detail-title">{property.title}</h1>
                <span className="detail-price">{property.price}</span>
              </div>
            </div>

            <p className="detail-summary">{property.summary}</p>

            {/* 2-Column Hairline Specs Grid */}
            <div className="detail-specs-grid">
              <div className="detail-spec-cell">
                <span className="detail-spec-label">Interior Area</span>
                <div className="detail-spec-val">
                  <Maximize2 size={15} strokeWidth={1.5} className="detail-spec-icon" />
                  <span>{property.sqft} sq ft</span>
                </div>
              </div>

              <div className="detail-spec-cell">
                <span className="detail-spec-label">Lot Area</span>
                <div className="detail-spec-val">
                  <Scan size={15} strokeWidth={1.5} className="detail-spec-icon" />
                  <span>{property.lotSqft} sq ft</span>
                </div>
              </div>

              <div className="detail-spec-cell">
                <span className="detail-spec-label">Bedrooms</span>
                <div className="detail-spec-val">
                  <BedDouble size={15} strokeWidth={1.5} className="detail-spec-icon" />
                  <span>{property.beds} Suites</span>
                </div>
              </div>

              <div className="detail-spec-cell">
                <span className="detail-spec-label">Bathrooms</span>
                <div className="detail-spec-val">
                  <Bath size={15} strokeWidth={1.5} className="detail-spec-icon" />
                  <span>{property.baths} Baths</span>
                </div>
              </div>

              <div className="detail-spec-cell">
                <span className="detail-spec-label">Terrace Area</span>
                <div className="detail-spec-val">
                  <Compass size={15} strokeWidth={1.5} className="detail-spec-icon" />
                  <span>{property.terraceSqft} sq ft</span>
                </div>
              </div>

              <div className="detail-spec-cell">
                <span className="detail-spec-label">Architect</span>
                <div className="detail-spec-val">
                  <PenTool size={15} strokeWidth={1.5} className="detail-spec-icon" />
                  <span>{property.architect}</span>
                </div>
              </div>
            </div>

            {/* CTA Buttons */}
            <div className="detail-actions">
              {viewingRequested ? (
                <div className="detail-confirm-pill">
                  <Check size={15} strokeWidth={1.85} />
                  <span>Private viewing &amp; dossier request sent</span>
                </div>
              ) : (
                <button
                  type="button"
                  className="btn-pill"
                  onClick={() => setViewingRequested(true)}
                >
                  <span>Request private viewing</span>
                  <ArrowRight size={15} strokeWidth={1.75} />
                </button>
              )}

              <button
                type="button"
                className="btn-ghost"
                onClick={() => setActiveTab('materials')}
              >
                Material specification
              </button>
            </div>
          </div>
        </div>

        {/* Bottom Architectural Details Tabs (matching the bottom-left anchor in reference) */}
        <section className="detail-tabs-section">
          <div className="detail-tabs-bar" role="tablist" aria-label="Architectural details">
            {[
              { id: 'design', label: 'Architecture & Design' },
              { id: 'materials', label: 'Materials & Craft' },
              { id: 'orientation', label: 'Site & Orientation' },
            ].map((tab) => (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={activeTab === tab.id}
                className={`detail-tab-btn ${activeTab === tab.id ? 'active' : ''}`}
                onClick={() => setActiveTab(tab.id)}
              >
                <span>{tab.label}</span>
                {activeTab === tab.id && <CornerDownLeft size={13} strokeWidth={1.75} />}
              </button>
            ))}
          </div>

          <div className="detail-tab-panel">
            {activeTab === 'design' && (
              <div className="detail-tab-grid">
                <div>
                  <h2 className="detail-tab-heading">Spatial Concept</h2>
                  <p className="detail-tab-copy">{property.designNote}</p>
                </div>
                <ul className="detail-highlights-list">
                  {property.highlights.map((item) => (
                    <li key={item} className="detail-highlight-item">
                      <span className="detail-highlight-dot" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {activeTab === 'materials' && (
              <div className="detail-tab-grid">
                <div>
                  <h2 className="detail-tab-heading">Material Palette</h2>
                  <p className="detail-tab-copy">
                    Every surface is chosen to weather gracefully with light and season—balancing raw tactile stone with warm milled joinery.
                  </p>
                </div>
                <div className="detail-materials-grid">
                  {property.materials.map((mat) => (
                    <div key={mat.name} className="detail-material-card">
                      <span className="detail-spec-label">{mat.role}</span>
                      <span className="detail-material-name">{mat.name}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeTab === 'orientation' && (
              <div className="detail-tab-grid">
                <div>
                  <h2 className="detail-tab-heading">Light &amp; Exposure</h2>
                  <p className="detail-tab-copy">{property.orientationNote}</p>
                </div>
                <div className="detail-materials-grid">
                  <div className="detail-material-card">
                    <span className="detail-spec-label">Completion</span>
                    <span className="detail-material-name">{property.year}</span>
                  </div>
                  <div className="detail-material-card">
                    <span className="detail-spec-label">Solar Exposure</span>
                    <span className="detail-material-name">{property.exposure}</span>
                  </div>
                </div>
              </div>
            )}
          </div>
        </section>

        {/* Bottom Editorial Residence Switcher */}
        <nav className="detail-switcher" aria-label="Switch residence">
          <button
            type="button"
            className="detail-switch-card"
            onClick={() => onSelectProperty(prevProperty)}
          >
            <img src={prevProperty.image} alt={prevProperty.title} className="detail-switch-thumb" />
            <div className="detail-switch-meta">
              <span className="detail-switch-dir">
                <ArrowLeft size={13} strokeWidth={1.75} />
                <span>Previous</span>
              </span>
              <span className="detail-switch-name">{prevProperty.title}</span>
            </div>
          </button>

          <button type="button" className="btn-ghost detail-all-btn" onClick={onBack}>
            <span>All residences</span>
          </button>

          <button
            type="button"
            className="detail-switch-card detail-switch-card--next"
            onClick={() => onSelectProperty(nextProperty)}
          >
            <div className="detail-switch-meta">
              <span className="detail-switch-dir">
                <span>Next residence</span>
                <ArrowRight size={13} strokeWidth={1.75} />
              </span>
              <span className="detail-switch-name">{nextProperty.title}</span>
            </div>
            <img src={nextProperty.image} alt={nextProperty.title} className="detail-switch-thumb" />
          </button>
        </nav>
      </div>
    </main>
  );
}
