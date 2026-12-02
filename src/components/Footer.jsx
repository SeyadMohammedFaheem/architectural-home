import { useState } from 'react';
import { ArrowRight, Check } from 'lucide-react';

export default function Footer({ onContact, onExplore, onTop }) {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const scrollToTop = () => {
    if (onTop) {
      onTop();
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
  };

  return (
    <footer className="auren-footer">
      <div className="auren-footer-grid-area" data-liquid="section">
        {/* Top Row — Contact & Links Left + Newsletter Right */}
        <div className="auren-footer-main">
          <div className="auren-footer-right">
            <div className="auren-footer-right-cols">
              <a href="mailto:hello@auren.studio" className="auren-footer-bullet">
                <span>HELLO@AUREN.STUDIO</span>
              </a>
              <span className="auren-footer-bullet">
                <span>MALLORCA &middot; BIG SUR</span>
              </span>
            </div>

            <div className="auren-footer-right-cols">
              <div className="auren-footer-meta-stack">
                <a href="#top" className="auren-footer-meta-link" onClick={(e) => { e.preventDefault(); onExplore?.(); }}>
                  INSTAGRAM
                </a>
                <a href="#top" className="auren-footer-meta-link" onClick={(e) => { e.preventDefault(); onExplore?.(); }}>
                  LINKEDIN
                </a>
                <a href="#top" className="auren-footer-meta-link" onClick={(e) => { e.preventDefault(); onExplore?.(); }}>
                  X (TWITTER)
                </a>
              </div>

              <div className="auren-footer-meta-stack">
                <button type="button" className="auren-footer-meta-link" onClick={onContact}>
                  PRIVACY POLICY
                </button>
                <button type="button" className="auren-footer-meta-link" onClick={onContact}>
                  TERMS OF SERVICE
                </button>
              </div>
            </div>
          </div>

          <div className="auren-footer-lead auren-footer-lead--right">
            {subscribed ? (
              <div className="auren-newsletter-confirm">
                <Check size={14} strokeWidth={1.85} />
                <span>Subscribed &mdash; watch for our next seasonal dispatch.</span>
              </div>
            ) : (
              <form className="auren-newsletter-form" onSubmit={handleSubscribe}>
                <div className="auren-newsletter-row">
                  <input
                    id="footer-newsletter-email"
                    type="email"
                    required
                    aria-label="Email address for newsletter"
                    placeholder="Enter your email"
                    className="auren-newsletter-input"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                  />
                  <button type="submit" className="auren-newsletter-submit">
                    <span>Subscribe</span>
                    <ArrowRight size={13} strokeWidth={1.75} />
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>

        {/* Monumental Full-Width Bottom-Cropped Auren Wordmark in Newsreader */}
        <div className="auren-wordmark-crop" aria-label="Auren">
          <svg
            className="auren-wordmark-svg"
            viewBox="0 0 1120 295"
            preserveAspectRatio="xMidYMin slice"
            role="img"
            aria-label="Auren"
          >
            <text
              x="560"
              y="335"
              textAnchor="middle"
              fontFamily="'Newsreader', Georgia, serif"
              fontWeight="400"
              fontSize="455"
              letterSpacing="2"
              fill="#f5f2ed"
              style={{ fontOpticalSizing: 'auto' }}
            >
              Auren
            </text>
          </svg>
        </div>
      </div>

      {/* Bottom Legal Bar */}
      <div className="auren-subfooter">
        <span>&copy; 2026 AUREN. ALL RIGHTS RESERVED.</span>
        <span className="auren-subfooter-center">
          BUILT BY{' '}
          <a
            href="https://faheem.work"
            target="_blank"
            rel="noopener noreferrer"
            className="auren-subfooter-credit-link"
          >
            FAHEEM.WORK
          </a>
        </span>
      </div>
    </footer>
  );
}
