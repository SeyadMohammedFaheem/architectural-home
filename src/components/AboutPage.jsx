import { useState } from 'react';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { PROPERTIES } from '../data/properties';
import villaCurve from '../assets/villa-curve.webp';
import villaCantilever from '../assets/villa-cantilever.webp';
import villaTimber from '../assets/villa-timber.webp';
import villaCourtyard from '../assets/villa-courtyard.webp';
import villaInterior from '../assets/villa-interior.webp';
import villaTerrace from '../assets/villa-terrace.webp';

const MATERIAL_STUDIES = [
  {
    id: 'travertine',
    num: '01',
    name: 'Honed Roman Travertine',
    origin: 'Lazio, Italy · Casa Travertino',
    sheet: '1/M01',
    image: villaCurve,
    propertyId: 'casa-travertino',
    summary:
      'Cut unfilled along coastal quarry bedding planes so direct Mediterranean sun diffuses into warm shadow without specular glare.',
  },
  {
    id: 'cedar',
    num: '02',
    name: 'Kiln-Dried Western Cedar',
    origin: 'Pacific Northwest · The Soffit Residence',
    sheet: '1/M02',
    image: villaTimber,
    propertyId: 'atelier-sofit',
    summary:
      'Hand-milled soffit staves run seamlessly past recessed glass pockets into ocean eaves, warming interior acoustics against Pacific wind.',
  },
  {
    id: 'concrete',
    num: '03',
    name: 'Board-Formed Concrete',
    origin: 'Cast In-Situ · Horizon Pavilion',
    sheet: '1/M03',
    image: villaCantilever,
    propertyId: 'horizon-pavilion',
    summary:
      'Mineral-pigmented concrete poured against rough-sawn Douglas fir formwork, anchoring twin cantilevered planes into desert rock.',
  },
  {
    id: 'courtyard',
    num: '04',
    name: 'Basalt & Olive Cloisters',
    origin: 'Alentejo, Portugal · Courtyard Monolith',
    sheet: '1/M04',
    image: villaCourtyard,
    propertyId: 'courtyard-monolith',
    summary:
      'Shallow dark basalt reflecting basins and planted olive courts cool summer drafts naturally while reflecting twilight across plaster ceilings.',
  },
];

const ALLIED_PRACTICES = [
  {
    practice: 'Studio Solis',
    location: 'Mallorca & Deià, Spain',
    focus: 'Honed limestone villas & solar galleries',
    propertyId: 'casa-travertino',
  },
  {
    practice: 'Kestrel Architecture',
    location: 'Palm Springs, California',
    focus: 'Desert cantilevers & reflection courts',
    propertyId: 'horizon-pavilion',
  },
  {
    practice: 'Atelier Moura',
    location: 'Comporta & Ibiza',
    focus: 'Monastic cloisters & olive courtyards',
    propertyId: 'courtyard-monolith',
  },
  {
    practice: 'Auren Design Studio',
    location: 'Big Sur, California',
    focus: 'Acoustic cedar sanctuaries overlooking the Pacific',
    propertyId: 'atelier-sofit',
  },
];

function findProperty(id) {
  return PROPERTIES.find((p) => p.id === id) || PROPERTIES[0];
}

export default function AboutPage({ onOpenResidences, onContact, onSelectProperty }) {
  const [activeMatIdx, setActiveMatIdx] = useState(0);
  const currentMaterial = MATERIAL_STUDIES[activeMatIdx];
  const specimenHouse = findProperty(currentMaterial.propertyId);

  const galleryResidence = findProperty('limestone-gallery');
  const soffitResidence = findProperty('atelier-sofit');
  const courtyardResidence = findProperty('courtyard-monolith');
  const terraceResidence = findProperty('dusk-terrace-pavilion');

  return (
    <main className="ap-page">
      {/* Chapter 1 — Editorial Monograph Opening */}
      <section className="ap-opening" aria-label="About Auren">
        <div className="ap-opening-top" data-liquid="hero">
          <h1 className="ap-title">
            Architecture shaped
            <br />
            for a quieter permanence.
          </h1>
        </div>

        <div className="ap-opening-split" data-liquid="hero">
          <article
            className="ap-opening-figure"
            role="button"
            tabIndex={0}
            onClick={() => onSelectProperty(galleryResidence)}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                onSelectProperty(galleryResidence);
              }
            }}
          >
            <div className="ap-frame ap-frame--hero">
              <img
                src={villaInterior}
                alt="Limestone Gallery sunlit travertine salon in Mallorca"
              />
            </div>
            <div className="ap-caption-row">
              <span className="ap-caption-title">{galleryResidence.title}</span>
              <span className="ap-caption-loc">{galleryResidence.location}</span>
            </div>
          </article>

          <div className="ap-opening-aside">
            <p className="ap-lead-copy">
              Founded in 1981 between Mallorca and Big Sur, Auren curates and represents private
              residences judged not by square footage, but by acoustic calm, natural stone, and how
              daylight crosses a room.
            </p>

            <div className="ap-fact-list">
              <div className="ap-fact-row">
                <span className="ap-fact-key">Established</span>
                <span className="ap-fact-val">1981</span>
              </div>
              <div className="ap-fact-row">
                <span className="ap-fact-key">Ateliers</span>
                <span className="ap-fact-val">Mallorca · Big Sur</span>
              </div>
              <div className="ap-fact-row">
                <span className="ap-fact-key">Practice</span>
                <span className="ap-fact-val">Architectural Curation &amp; Advisory</span>
              </div>
            </div>

            <div className="ap-actions">
              <button type="button" className="btn-pill" onClick={onOpenResidences}>
                <span>Explore residences</span>
                <ArrowRight size={15} strokeWidth={1.75} />
              </button>
              <button type="button" className="btn-ghost" onClick={onContact}>
                Private inquiry
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Chapter 2 — Founding Thesis Band */}
      <section className="ap-manifesto" aria-label="Founding thesis">
        <div className="ap-manifesto-grid" data-liquid="section">
          <span className="ap-rail-label">Thesis</span>

          <div className="ap-manifesto-body">
            <h2 className="ap-manifesto-quote">
              A house only reveals itself at six in the morning and six at dusk—when shadow draws
              the true elevation.
            </h2>

            <div className="ap-prose-cols">
              <p className="ap-prose-text">
                Auren began four decades ago as a research archive documenting modernist ridge villas
                across the Balearic Islands and timber cliffside retreats in northern California.
                Rather than chasing market velocity, every study cataloged orientation, cross-ventilation,
                and natural patina.
              </p>
              <p className="ap-prose-text">
                Today that archive guides private collectors, family offices, and land stewards—pairing
                architecturally singular residences with buyers who intend to preserve them intact
                across generations.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Chapter 3 — Asymmetric Diptych & Monumental Scale */}
      <section className="ap-gallery" aria-label="Architectural study">
        <div className="ap-gallery-rows">
          <div className="ap-gallery-row ap-gallery-row--1">
            <article
              className="ap-study-card"
              data-liquid="card"
              role="button"
              tabIndex={0}
              onClick={() => onSelectProperty(soffitResidence)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  onSelectProperty(soffitResidence);
                }
              }}
            >
              <div className="ap-frame ap-frame--tall">
                <img src={villaTimber} alt="The Soffit Residence coastal cedar pavilion" />
              </div>
              <div className="ap-caption-row">
                <span className="ap-caption-title">{soffitResidence.title}</span>
                <span className="ap-caption-loc">{soffitResidence.location}</span>
              </div>
            </article>

            <div className="ap-study-side" data-liquid="card" data-liquid-stagger={1}>
              <article
                className="ap-study-card"
                role="button"
                tabIndex={0}
                onClick={() => onSelectProperty(courtyardResidence)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    onSelectProperty(courtyardResidence);
                  }
                }}
              >
                <div className="ap-frame ap-frame--soft">
                  <img
                    src={villaCourtyard}
                    alt="Courtyard Monolith twilight olive tree court"
                  />
                </div>
                <div className="ap-caption-row">
                  <span className="ap-caption-title">{courtyardResidence.title}</span>
                  <span className="ap-caption-loc">{courtyardResidence.location}</span>
                </div>
              </article>

              <p className="ap-study-note">
                Over half of our transfers take place quietly via private architectural dossiers—giving
                both seller and incoming steward unhurried time to experience seasonal light inside
                the residence.
              </p>
            </div>
          </div>

          <div className="ap-gallery-row ap-gallery-row--2">
            <div className="ap-year-monument" data-liquid="stat">
              <span className="ap-monument-numeral">1981</span>
              <p className="ap-monument-caption">
                Forty-five years uniting collectors, quarries, and regional architects.
              </p>
            </div>

            <article
              className="ap-study-card"
              data-liquid="card"
              data-liquid-stagger={1}
              role="button"
              tabIndex={0}
              onClick={() => onSelectProperty(terraceResidence)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  onSelectProperty(terraceResidence);
                }
              }}
            >
              <div className="ap-frame ap-frame--wide">
                <img
                  src={villaTerrace}
                  alt="Dusk Terrace Pavilion dark basalt water basin in Ibiza"
                />
              </div>
              <div className="ap-caption-row">
                <span className="ap-caption-title">{terraceResidence.title}</span>
                <span className="ap-caption-loc">{terraceResidence.location}</span>
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* Chapter 4 — Interactive Materiality Study */}
      <section className="ap-craft" aria-label="Material palette">
        <div className="ap-craft-grid" data-liquid="section">
          <div className="ap-craft-left">
            <span className="ap-rail-label">Materials &amp; Patina</span>
            <h2 className="ap-craft-title">
              Honest finishes that weather with the headland.
            </h2>

            <div className="ap-mat-list" role="tablist" aria-label="Material library">
              {MATERIAL_STUDIES.map((mat, idx) => {
                const isActive = idx === activeMatIdx;
                return (
                  <button
                    key={mat.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    className={`ap-mat-item ${isActive ? 'active' : ''}`}
                    onClick={() => setActiveMatIdx(idx)}
                  >
                    <div className="ap-mat-item-left">
                      <span className="ap-mat-num">{mat.num}</span>
                      <div className="ap-mat-text">
                        <span className="ap-mat-name">{mat.name}</span>
                        <span className="ap-mat-origin">{mat.origin}</span>
                      </div>
                    </div>
                    <ArrowRight size={15} strokeWidth={1.6} className="ap-mat-arrow" />
                  </button>
                );
              })}
            </div>
          </div>

          <article key={currentMaterial.id} className="ap-craft-stage" role="tabpanel">
            <div className="ap-frame ap-frame--soft">
              <img src={currentMaterial.image} alt={currentMaterial.name} />
            </div>

            <div className="ap-craft-stage-foot">
              <p className="ap-craft-desc">{currentMaterial.summary}</p>
              <button
                type="button"
                className="ap-inline-link"
                onClick={() => onSelectProperty(specimenHouse)}
              >
                <span>View {specimenHouse.title}</span>
                <ArrowUpRight size={14} strokeWidth={1.75} />
              </button>
            </div>
          </article>
        </div>
      </section>

      {/* Chapter 5 — Allied Practices Directory (Solid Obsidian, Clean Borders) */}
      <section className="ap-studios" aria-label="Allied architects and regional studios">
        <div className="ap-studios-grid" data-liquid="section">
          <div className="ap-studios-aside">
            <span className="ap-rail-label">Allied Practices</span>
            <h2 className="ap-studios-heading">
              Four studios, shared discipline.
            </h2>
          </div>

          <div className="ap-studios-list">
            {ALLIED_PRACTICES.map((item) => {
              const targetHouse = findProperty(item.propertyId);
              return (
                <button
                  key={item.practice}
                  type="button"
                  className="ap-studio-row"
                  onClick={() => onSelectProperty(targetHouse)}
                >
                  <span className="ap-studio-name">{item.practice}</span>
                  <span className="ap-studio-loc">{item.location}</span>
                  <span className="ap-studio-focus">{item.focus}</span>
                  <ArrowUpRight size={15} strokeWidth={1.6} className="ap-studio-icon" />
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Chapter 6 — Quiet Closing Invitation */}
      <section className="ap-invitation" aria-label="Private inquiry">
        <div className="ap-invitation-inner" data-liquid="section">
          <h2 className="ap-invitation-title">Begin a quiet conversation.</h2>
          <p className="ap-invitation-copy">
            Speak directly with a partner regarding private off-market dossiers, coastal land
            acquisitions, or unhurried twilight viewings.
          </p>
          <div className="ap-actions">
            <button type="button" className="btn-pill" onClick={onContact}>
              <span>Private briefing</span>
              <ArrowRight size={15} strokeWidth={1.75} />
            </button>
            <button type="button" className="btn-ghost" onClick={onOpenResidences}>
              Browse residences
            </button>
          </div>
        </div>
      </section>
    </main>
  );
}
