import { useEffect, useState } from 'react';
import { X, ArrowRight, ArrowLeft, Check } from 'lucide-react';
import villaCurve from '../assets/villa-curve.webp';
import villaCantilever from '../assets/villa-cantilever.webp';
import villaTimber from '../assets/villa-timber.webp';
import villaCourtyard from '../assets/villa-courtyard.webp';

const REGIONS = [
  {
    name: 'Mediterranean Coast',
    note: 'Sun-bleached travertine & sea cliffs',
    image: villaCurve,
  },
  {
    name: 'Pacific Northwest & Big Sur',
    note: 'Red cedar soffits & ocean horizon',
    image: villaTimber,
  },
  {
    name: 'Desert Southwest',
    note: 'Cantilevered limestone & reflection pools',
    image: villaCantilever,
  },
  {
    name: 'Iberian Countryside',
    note: 'Olive courtyards & twilight stone',
    image: villaCourtyard,
  },
];

const STYLES = [
  { name: 'Coastal Villa', note: 'Open loggias, curved stone, direct sea light' },
  { name: 'Cantilevered Estate', note: 'Horizontal planes framed over water' },
  { name: 'Courtyard Residence', note: 'Monastic cloisters & central greenery' },
  { name: 'Off-Market Brief', note: 'Private architectural dossiers by request' },
];

export default function InquiryModal({ open, onClose }) {
  const [step, setStep] = useState(1);
  const [region, setRegion] = useState(REGIONS[0]);
  const [style, setStyle] = useState(STYLES[0]);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [notes, setNotes] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const resetAndClose = () => {
    setStep(1);
    setSubmitted(false);
    setName('');
    setEmail('');
    setNotes('');
    onClose();
  };

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') resetAndClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open]);

  if (!open) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name.trim() || !email.trim()) return;
    setSubmitted(true);
  };

  return (
    <div className="modal-backdrop" onClick={resetAndClose}>
      <div
        className="inquiry-modal-panel"
        role="dialog"
        aria-modal="true"
        aria-labelledby="inquiry-modal-heading"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          className="modal-close"
          onClick={resetAndClose}
          aria-label="Close inquiry"
        >
          <X size={16} strokeWidth={1.75} />
        </button>

        <div className="inquiry-split">
          {/* Left Atmospheric Architectural Rail */}
          <aside className="inquiry-aside">
            <img
              src={region.image}
              alt={region.name}
              className="inquiry-aside-img"
            />
            <div className="inquiry-aside-scrim" aria-hidden="true" />
            <div className="inquiry-aside-content">
              <span className="inquiry-aside-eyebrow">Auren &middot; Private Advisory</span>
              <div className="inquiry-aside-brief">
                <div className="inquiry-aside-row">
                  <span className="inquiry-aside-label">Landscape</span>
                  <span className="inquiry-aside-val">{region.name}</span>
                </div>
                <div className="inquiry-aside-row">
                  <span className="inquiry-aside-label">Typology</span>
                  <span className="inquiry-aside-val">{style.name}</span>
                </div>
                <div className="inquiry-aside-row">
                  <span className="inquiry-aside-label">Response</span>
                  <span className="inquiry-aside-val">Within 2 working days</span>
                </div>
              </div>
            </div>
          </aside>

          {/* Right Interactive Body */}
          <div className="inquiry-main">
            {submitted ? (
              <div className="inquiry-success">
                <div className="inquiry-success-top">
                  <span className="inquiry-success-badge">
                    <Check size={16} strokeWidth={1.85} />
                  </span>
                  <span className="inquiry-step-tag">Dossier Brief Received</span>
                </div>

                <h3 id="inquiry-modal-heading" className="inquiry-modal-title">
                  Thank you, {name.trim()}.
                </h3>
                <p className="inquiry-modal-copy">
                  A senior architectural partner is preparing a private selection
                  tailored to your criteria—written to you directly, with no
                  unscheduled calls.
                </p>

                <div className="inquiry-receipt-grid">
                  <div className="inquiry-receipt-cell">
                    <span className="inquiry-aside-label">Region</span>
                    <span className="inquiry-receipt-val">{region.name}</span>
                  </div>
                  <div className="inquiry-receipt-cell">
                    <span className="inquiry-aside-label">Typology</span>
                    <span className="inquiry-receipt-val">{style.name}</span>
                  </div>
                  <div className="inquiry-receipt-cell inquiry-receipt-cell--full">
                    <span className="inquiry-aside-label">Direct Correspondence</span>
                    <span className="inquiry-receipt-val">{email}</span>
                  </div>
                </div>

                <div className="inquiry-modal-footer">
                  <button type="button" className="btn-pill" onClick={resetAndClose}>
                    <span>Return to Auren</span>
                    <ArrowRight size={15} strokeWidth={1.75} />
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="inquiry-modal-body">
                <div className="inquiry-step-bar">
                  <span className="inquiry-step-tag">Step 0{step} / 03</span>
                  <div className="inquiry-step-dots">
                    {[1, 2, 3].map((idx) => (
                      <span
                        key={idx}
                        className={`inquiry-step-dot ${step >= idx ? 'active' : ''}`}
                      />
                    ))}
                  </div>
                </div>

                {step === 1 && (
                  <>
                    <div>
                      <h3 id="inquiry-modal-heading" className="inquiry-modal-title">
                        Where do you imagine living?
                      </h3>
                      <p className="inquiry-modal-copy">
                        Select a landscape that aligns with your pace and light.
                      </p>
                    </div>
                    <div className="inquiry-option-grid">
                      {REGIONS.map((item) => {
                        const active = region.name === item.name;
                        return (
                          <button
                            key={item.name}
                            type="button"
                            className={`inquiry-option-btn ${active ? 'active' : ''}`}
                            onClick={() => setRegion(item)}
                          >
                            <div className="inquiry-option-head">
                              <span className="inquiry-option-title">{item.name}</span>
                              {active && <Check size={14} strokeWidth={2} />}
                            </div>
                            <span className="inquiry-option-note">{item.note}</span>
                          </button>
                        );
                      })}
                    </div>
                    <div className="inquiry-modal-footer">
                      <span />
                      <button type="button" className="btn-pill" onClick={() => setStep(2)}>
                        <span>Continue</span>
                        <ArrowRight size={15} />
                      </button>
                    </div>
                  </>
                )}

                {step === 2 && (
                  <>
                    <div>
                      <h3 id="inquiry-modal-heading" className="inquiry-modal-title">
                        Which form speaks to you?
                      </h3>
                      <p className="inquiry-modal-copy">
                        Choose an architectural typology or private off-market brief.
                      </p>
                    </div>
                    <div className="inquiry-option-grid">
                      {STYLES.map((item) => {
                        const active = style.name === item.name;
                        return (
                          <button
                            key={item.name}
                            type="button"
                            className={`inquiry-option-btn ${active ? 'active' : ''}`}
                            onClick={() => setStyle(item)}
                          >
                            <div className="inquiry-option-head">
                              <span className="inquiry-option-title">{item.name}</span>
                              {active && <Check size={14} strokeWidth={2} />}
                            </div>
                            <span className="inquiry-option-note">{item.note}</span>
                          </button>
                        );
                      })}
                    </div>
                    <div className="inquiry-modal-footer">
                      <button type="button" className="btn-ghost" onClick={() => setStep(1)}>
                        <ArrowLeft size={14} />
                        <span>Back</span>
                      </button>
                      <button type="button" className="btn-pill" onClick={() => setStep(3)}>
                        <span>Continue</span>
                        <ArrowRight size={15} />
                      </button>
                    </div>
                  </>
                )}

                {step === 3 && (
                  <>
                    <div>
                      <h3 id="inquiry-modal-heading" className="inquiry-modal-title">
                        How should we write to you?
                      </h3>
                      <p className="inquiry-modal-copy">
                        No automated follow-ups, no unscheduled phone calls.
                      </p>
                    </div>
                    <div className="inquiry-fields">
                      <input
                        type="text"
                        className="input-field"
                        placeholder="Your full name"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                      />
                      <input
                        type="email"
                        className="input-field"
                        placeholder="Email address"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                      />
                      <textarea
                        className="input-field"
                        rows={3}
                        placeholder="Optional notes on timeline, bedrooms, or solar orientation"
                        value={notes}
                        onChange={(e) => setNotes(e.target.value)}
                        style={{ resize: 'vertical' }}
                      />
                    </div>
                    <div className="inquiry-modal-footer">
                      <button type="button" className="btn-ghost" onClick={() => setStep(2)}>
                        <ArrowLeft size={14} />
                        <span>Back</span>
                      </button>
                      <button type="submit" className="btn-pill">
                        <span>Send quiet inquiry</span>
                        <ArrowRight size={15} />
                      </button>
                    </div>
                  </>
                )}
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
