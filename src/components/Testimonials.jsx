import { useState } from 'react';
import { ArrowUpRight, ChevronLeft, ChevronRight } from 'lucide-react';
import { PROPERTIES } from '../data/properties';

const TESTIMONIALS = [
  {
    id: 't1',
    quote:
      'Auren understood before we spoke a word that we were looking for silence and stone, not square footage. Morning light across the travertine gallery still feels unreal.',
    author: 'Henrik & Clara Lindqvist',
    role: 'Collectors · Casa Travertino, Mallorca',
    propertyIndex: 0,
  },
  {
    id: 't2',
    quote:
      'Rarely does an advisory speak fluently about acoustic cedar geometry, solar orientation, and thermal mass. They connected our work with someone who treats the house like a gallery.',
    author: 'Mateo Solis',
    role: 'Principal Architect · Studio Solis',
    propertyIndex: 2,
  },
  {
    id: 't3',
    quote:
      'Every viewing felt unhurried—timed intentionally to late afternoon so we could see how the desert ridge and reflection basin hold twilight together.',
    author: 'Elena Vance',
    role: 'Private Owner · Horizon Pavilion, Palm Springs',
    propertyIndex: 1,
  },
  {
    id: 't4',
    quote:
      'From first correspondence to closing, nothing felt transactional. The dossier, material provenance, and courtyard study arrived quietly and spoke for themselves.',
    author: 'Duarte Moura',
    role: 'Founder · Atelier Moura, Comporta',
    propertyIndex: 3,
  },
];

export default function Testimonials({ onSelectProperty }) {
  const [activeIdx, setActiveIdx] = useState(0);
  const current = TESTIMONIALS[activeIdx];
  const linkedProperty = PROPERTIES[current.propertyIndex];

  const handlePrev = () => {
    setActiveIdx((prev) => (prev - 1 + TESTIMONIALS.length) % TESTIMONIALS.length);
  };

  const handleNext = () => {
    setActiveIdx((prev) => (prev + 1) % TESTIMONIALS.length);
  };

  return (
    <section id="testimonials" className="testimonials-section" aria-label="Client and architect perspectives">
      <div className="testimonials-grid" data-liquid="section">
        {/* Left Rail — Label & Counter */}
        <div className="testimonials-aside">
          <div className="testimonials-aside-top">
            <span className="testimonials-label">Perspectives</span>
            <span className="testimonials-counter">
              0{activeIdx + 1} / 0{TESTIMONIALS.length}
            </span>
          </div>
        </div>

        {/* Right Body — Featured Residence Pill, Editorial Quote, Attribution & Controls */}
        <div className="testimonials-main">
          {linkedProperty && (
            <div className="testimonials-residence-bar">
              <button
                type="button"
                className="testimonials-residence-pill"
                onClick={() => onSelectProperty(linkedProperty)}
              >
                <span className="testimonials-pill-thumb">
                  <img src={linkedProperty.image} alt="" loading="lazy" decoding="async" />
                </span>
                <span className="testimonials-pill-text">
                  <span className="testimonials-pill-name">{linkedProperty.title}</span>
                  <span className="testimonials-pill-dot" aria-hidden="true">&middot;</span>
                  <span className="testimonials-pill-loc">{linkedProperty.location}</span>
                </span>
                <ArrowUpRight size={14} strokeWidth={1.65} className="testimonials-pill-icon" />
              </button>
            </div>
          )}

          <blockquote key={current.id} className="testimonials-quote">
            &ldquo;{current.quote}&rdquo;
          </blockquote>

          <div className="testimonials-footer-row">
            <div className="testimonials-author-block">
              <span className="testimonials-author">{current.author}</span>
              <span className="testimonials-role">{current.role}</span>
            </div>

            <div className="testimonials-controls">
              <button
                type="button"
                className="testimonials-arrow-btn"
                onClick={handlePrev}
                aria-label="Previous testimonial"
              >
                <ChevronLeft size={18} strokeWidth={1.6} />
              </button>
              <button
                type="button"
                className="testimonials-arrow-btn"
                onClick={handleNext}
                aria-label="Next testimonial"
              >
                <ChevronRight size={18} strokeWidth={1.6} />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
