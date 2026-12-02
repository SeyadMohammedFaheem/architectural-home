import { PROPERTIES } from '../data/properties';
import villaCurve from '../assets/villa-curve.jpg';
import villaCantilever from '../assets/villa-cantilever.jpg';
import villaTimber from '../assets/villa-timber.jpg';
import villaCourtyard from '../assets/villa-courtyard.jpg';
import villaInterior from '../assets/villa-interior.jpg';
import villaTerrace from '../assets/villa-terrace.jpg';

function ArchitecturalCard({ image, title, location, sheet, aspectClass, property, stagger = 0, onSelect }) {
  const [detailNum, sheetCode] = sheet.split('/');

  return (
    <article
      className="blueprint-card"
      data-liquid="card"
      data-liquid-stagger={stagger}
      role="button"
      tabIndex={0}
      onClick={() => onSelect(property)}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onSelect(property);
        }
      }}
    >
      <div className={`blueprint-media ${aspectClass}`}>
        <img src={image} alt={title} loading="lazy" decoding="async" />
      </div>
      <div className="blueprint-caption">
        <h3 className="blueprint-card-title">{title}</h3>
        <p className="blueprint-card-loc">{location}</p>
      </div>
    </article>
  );
}

export default function ShowcaseGrid({ onSelectProperty }) {
  return (
    <section id="residences" className="blueprint-showcase" aria-label="Architectural portfolio">
      <div className="blueprint-rows">
        {/* 1. Wide Landscape Left + Tall Portrait Right */}
        <div className="blueprint-row blueprint-row--1">
          <ArchitecturalCard
            image={villaCurve}
            title="Casa Travertino"
            location="Mallorca, Spain"
            sheet="1/A104"
            aspectClass="aspect-wide"
            property={PROPERTIES[0]}
            onSelect={onSelectProperty}
          />
          <ArchitecturalCard
            image={villaCourtyard}
            title="Courtyard Monolith"
            location="Comporta, Portugal"
            sheet="1/A102"
            aspectClass="aspect-tall"
            stagger={1}
            property={PROPERTIES[3]}
            onSelect={onSelectProperty}
          />
        </div>

        {/* 2. Square Photo Left + Monumental (A) 45 Stat Right */}
        <div className="blueprint-row blueprint-row--2">
          <ArchitecturalCard
            image={villaTimber}
            title="The Soffit Residence"
            location="Big Sur, California"
            sheet="1/A104"
            aspectClass="aspect-square-soft"
            property={PROPERTIES[2]}
            onSelect={onSelectProperty}
          />

          <div className="blueprint-stat-block" data-liquid="stat" data-liquid-stagger={1}>
            <div className="blueprint-stat-figure">
              <span className="blueprint-numeral-text">45</span>
            </div>
            <p className="blueprint-stat-caption">
              years of architecture,
              <br />
              planning, &amp; design.
            </p>
          </div>
        </div>

        {/* 3. Small Square Top-Left + Large Wide Landscape Right */}
        <div className="blueprint-row blueprint-row--3">
          <ArchitecturalCard
            image={villaInterior}
            title="Limestone Gallery"
            location="Mallorca, Spain"
            sheet="1/A102"
            aspectClass="aspect-square"
            property={PROPERTIES[0]}
            onSelect={onSelectProperty}
          />
          <ArchitecturalCard
            image={villaCantilever}
            title="Horizon Pavilion"
            location="Palm Springs, California"
            sheet="1/A104"
            aspectClass="aspect-wide"
            stagger={1}
            property={PROPERTIES[1]}
            onSelect={onSelectProperty}
          />
        </div>

        {/* 4. Two Equal Split Architectural Cards */}
        <div className="blueprint-row blueprint-row--4">
          <ArchitecturalCard
            image={villaTerrace}
            title="Dusk Terrace Pavilion"
            location="Comporta, Portugal"
            sheet="1/A104"
            aspectClass="aspect-landscape-soft"
            property={PROPERTIES[3]}
            onSelect={onSelectProperty}
          />
          <ArchitecturalCard
            image={villaCurve}
            title="Ridge Cantilever"
            location="Mallorca, Spain"
            sheet="1/A104"
            aspectClass="aspect-landscape-soft"
            stagger={1}
            property={PROPERTIES[0]}
            onSelect={onSelectProperty}
          />
        </div>

        {/* 5. Monumental 120+ Stat Left + Large Architectural Card Right */}
        <div className="blueprint-row blueprint-row--5">
          <div className="blueprint-stat-block" data-liquid="stat">
            <div className="blueprint-stat-figure">
              <span className="blueprint-numeral-text">
                120<sup className="blueprint-numeral-sup">+</sup>
              </span>
            </div>
            <p className="blueprint-stat-caption">
              architectural homes
              <br />
              privately placed.
            </p>
          </div>

          <ArchitecturalCard
            image={villaCantilever}
            title="Desert Horizon Wing"
            location="Palm Springs, California"
            sheet="1/A104"
            aspectClass="aspect-square-soft"
            stagger={1}
            property={PROPERTIES[1]}
            onSelect={onSelectProperty}
          />
        </div>
      </div>
    </section>
  );
}
