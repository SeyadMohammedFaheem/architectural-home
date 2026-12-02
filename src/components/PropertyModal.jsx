import { useState } from 'react';
import { X, ArrowRight, Check } from 'lucide-react';

export default function PropertyModal({ property, onClose }) {
  const [requested, setRequested] = useState(false);

  if (!property) return null;

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal-panel" onClick={(e) => e.stopPropagation()}>
        <button
          type="button"
          className="modal-close"
          onClick={onClose}
          aria-label="Close property details"
        >
          <X size={18} />
        </button>

        <img src={property.image} alt={property.title} className="modal-hero-img" />

        <div className="modal-body">
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'flex-start',
              flexWrap: 'wrap',
              gap: '16px',
              marginBottom: '28px',
            }}
          >
            <div>
              <p className="section-eyebrow" style={{ marginBottom: '8px' }}>
                {property.location} &middot; {property.year}
              </p>
              <h2 className="section-title" style={{ fontSize: '2.6rem' }}>
                {property.title}
              </h2>
            </div>
            <div style={{ textAlign: 'right' }}>
              <p style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', textTransform: 'uppercase', letterSpacing: '0.12em' }}>
                Offering Price
              </p>
              <p style={{ fontFamily: 'var(--font-serif)', fontSize: '2rem', color: '#f5f2ed' }}>
                {property.price}
              </p>
            </div>
          </div>

          <div className="modal-grid">
            <div>
              <p style={{ fontSize: '0.95rem', lineHeight: 1.7, color: 'var(--text-secondary)', marginBottom: '24px' }}>
                {property.summary}
              </p>

              <p className="section-eyebrow" style={{ marginBottom: '12px' }}>
                Architectural Highlights
              </p>
              <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '10px' }}>
                {property.highlights.map((item) => (
                  <li
                    key={item}
                    style={{
                      fontSize: '0.88rem',
                      color: '#f5f2ed',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '10px',
                    }}
                  >
                    <span
                      style={{
                        width: '5px',
                        height: '5px',
                        borderRadius: '50%',
                        background: '#9b958d',
                        flexShrink: 0,
                      }}
                    />
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            <div
              style={{
                background: 'rgba(11, 10, 9, 0.55)',
                border: '1px solid rgba(245, 242, 237, 0.08)',
                borderRadius: '16px',
                padding: '24px',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                gap: '24px',
              }}
            >
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
                <div>
                  <p style={{ fontSize: '0.72rem', color: 'var(--text-secondary)', textTransform: 'uppercase', letterSpacing: '0.1em' }}>
                    Interior Area
                  </p>
                  <p style={{ fontSize: '1.05rem', marginTop: '4px' }}>{property.sqft} sq ft</p>
                </div>
                <div>
                  <p style={{ fontSize: '0.72rem', color: 'var(--text-secondary)', textTransform: 'uppercase', letterSpacing: '0.1em' }}>
                    Bedrooms
                  </p>
                  <p style={{ fontSize: '1.05rem', marginTop: '4px' }}>{property.beds} Suites</p>
                </div>
                <div>
                  <p style={{ fontSize: '0.72rem', color: 'var(--text-secondary)', textTransform: 'uppercase', letterSpacing: '0.1em' }}>
                    Bathrooms
                  </p>
                  <p style={{ fontSize: '1.05rem', marginTop: '4px' }}>{property.baths} Baths</p>
                </div>
                <div>
                  <p style={{ fontSize: '0.72rem', color: 'var(--text-secondary)', textTransform: 'uppercase', letterSpacing: '0.1em' }}>
                    Architect
                  </p>
                  <p style={{ fontSize: '0.95rem', marginTop: '4px' }}>{property.architect}</p>
                </div>
              </div>

              {requested ? (
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '10px',
                    padding: '14px 18px',
                    borderRadius: '12px',
                    background: 'rgba(245, 242, 237, 0.08)',
                    fontSize: '0.85rem',
                    color: '#f5f2ed',
                  }}
                >
                  <Check size={16} />
                  <span>Private dossier &amp; viewing request received.</span>
                </div>
              ) : (
                <button
                  type="button"
                  className="btn-pill"
                  style={{ width: '100%', justifyContent: 'center' }}
                  onClick={() => setRequested(true)}
                >
                  <span>Request private viewing</span>
                  <ArrowRight size={16} />
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
