import { useEffect, useState } from 'react';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import aurenLogo from '../assets/auren-white-transparent.png';

export default function Navbar({ activePage, onHome, onAbout, onContact, onOpenResidences }) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 32);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleLinkClick = (e, action) => {
    e.preventDefault();
    setMenuOpen(false);
    if (action) action();
  };

  return (
    <>
      <header className={`navbar ${scrolled ? 'scrolled' : ''}`}>
        <a
          href="#top"
          className="brand-mark"
          aria-label="Auren Home"
          onClick={(e) => handleLinkClick(e, onHome)}
        >
          <img src={aurenLogo} alt="Auren" className="brand-logo" width={58} height={34} decoding="async" />
        </a>

        <div className="nav-right">
          <nav className="nav-links" aria-label="Primary">
            <a
              href="#residences"
              className={`nav-link ${activePage === 'residences' ? 'active' : ''}`}
              onClick={(e) => handleLinkClick(e, onOpenResidences)}
            >
              Residences
            </a>
            <a
              href="#about"
              className={`nav-link ${activePage === 'about' ? 'active' : ''}`}
              onClick={(e) => handleLinkClick(e, onAbout)}
            >
              About
            </a>
            <a
              href="#contact"
              className="nav-link"
              onClick={(e) => handleLinkClick(e, onContact)}
            >
              Contact
            </a>
          </nav>

          <button
            type="button"
            className="nav-circle-btn mobile-only-btn"
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            {menuOpen ? <X size={16} strokeWidth={1.75} /> : <Menu size={16} strokeWidth={1.75} />}
          </button>
        </div>
      </header>

      {menuOpen && (
        <div
          className="modal-backdrop"
          style={{ justifyContent: 'flex-end', padding: 0 }}
          onClick={() => setMenuOpen(false)}
        >
          <div
            style={{
              width: '100%',
              maxWidth: '420px',
              height: '100%',
              background: '#11100e',
              borderLeft: '1px solid rgba(245, 242, 237, 0.1)',
              padding: '32px 36px',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
            }}
            onClick={(e) => e.stopPropagation()}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span className="brand-name" style={{ color: 'var(--text-secondary)' }}>
                Navigation
              </span>
              <button
                type="button"
                className="nav-circle-btn"
                onClick={() => setMenuOpen(false)}
                aria-label="Close menu"
              >
                <X size={16} />
              </button>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
              {[
                { label: 'Featured Residences', action: onOpenResidences, count: '01' },
                { label: 'About Auren', action: onAbout, count: '02' },
                { label: 'Overview', action: onHome, count: '03' },
                { label: 'Private Advisory', action: onContact, count: '04' },
              ].map((item) => (
                <button
                  key={item.label}
                  type="button"
                  onClick={() => {
                    setMenuOpen(false);
                    if (item.action) item.action();
                  }}
                  style={{
                    display: 'flex',
                    alignItems: 'baseline',
                    justifyContent: 'space-between',
                    paddingBottom: '16px',
                    borderBottom: '1px solid rgba(245, 242, 237, 0.08)',
                    textAlign: 'left',
                  }}
                >
                  <span style={{ fontFamily: 'var(--font-serif)', fontSize: '2.1rem' }}>
                    {item.label}
                  </span>
                  <span style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>{item.count}</span>
                </button>
              ))}
            </div>

            <div>
              <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', marginBottom: '16px' }}>
                Seeking off-market architectural estates? Speak directly with a senior partner.
              </p>
              <button
                type="button"
                className="btn-pill"
                style={{ width: '100%', justifyContent: 'center' }}
                onClick={() => {
                  setMenuOpen(false);
                  if (onContact) onContact();
                }}
              >
                <span>Schedule a private viewing</span>
                <ArrowUpRight size={16} />
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
