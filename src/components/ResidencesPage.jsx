import { useMemo, useState } from 'react';
import { ChevronRight, RotateCcw } from 'lucide-react';
import { PROPERTIES } from '../data/properties';

const PRICE_OPTIONS = [
  { id: 'all', label: 'All Prices' },
  { id: 'under-8', label: 'Under $8M' },
  { id: '8-12', label: '$8M – $12M' },
  { id: 'over-12', label: '$12M+' },
];

const SQFT_OPTIONS = [
  { id: 'all', label: 'Any Area' },
  { id: 'under-6000', label: 'Under 6,000 sq ft' },
  { id: '6000-7500', label: '6,000 – 7,500 sq ft' },
  { id: 'over-7500', label: '7,500+ sq ft' },
];

const TYPOLOGY_OPTIONS = [
  { id: 'all', label: 'All Typologies' },
  { id: 'Villas', label: 'Villas' },
  { id: 'Estates', label: 'Estates' },
  { id: 'Penthouses', label: 'Penthouses' },
];

const BED_OPTIONS = [
  { id: 'all', label: 'Any Bedrooms' },
  { id: '4', label: '4+ Suites' },
  { id: '5', label: '5+ Suites' },
];

const BATH_OPTIONS = [
  { id: 'all', label: 'Any Bathrooms' },
  { id: '4', label: '4+ Baths' },
  { id: '6', label: '6+ Baths' },
];

export default function ResidencesPage({ onSelectProperty }) {
  const [openGroups, setOpenGroups] = useState({
    price: true,
    sqft: false,
    typology: false,
    beds: false,
    baths: false,
  });

  const [filters, setFilters] = useState({
    price: 'all',
    sqft: 'all',
    typology: 'all',
    beds: 'all',
    baths: 'all',
  });

  const toggleGroup = (key) => {
    setOpenGroups((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const resetFilters = () => {
    setFilters({
      price: 'all',
      sqft: 'all',
      typology: 'all',
      beds: 'all',
      baths: 'all',
    });
  };

  const hasActiveFilters = Object.values(filters).some((v) => v !== 'all');

  const filteredProperties = useMemo(() => {
    return PROPERTIES.filter((p) => {
      if (filters.price === 'under-8' && p.priceNum >= 8000000) return false;
      if (filters.price === '8-12' && (p.priceNum < 8000000 || p.priceNum > 12000000)) return false;
      if (filters.price === 'over-12' && p.priceNum <= 12000000) return false;

      if (filters.sqft === 'under-6000' && p.sqftNum >= 6000) return false;
      if (filters.sqft === '6000-7500' && (p.sqftNum < 6000 || p.sqftNum > 7500)) return false;
      if (filters.sqft === 'over-7500' && p.sqftNum <= 7500) return false;

      if (filters.typology !== 'all' && p.category !== filters.typology) return false;
      if (filters.beds !== 'all' && p.beds < Number(filters.beds)) return false;
      if (filters.baths !== 'all' && p.baths < Number(filters.baths)) return false;

      return true;
    });
  }, [filters]);

  const filterGroups = [
    { key: 'price', title: 'Price Range', options: PRICE_OPTIONS },
    { key: 'sqft', title: 'Square Footage', options: SQFT_OPTIONS },
    { key: 'typology', title: 'Typology', options: TYPOLOGY_OPTIONS },
    { key: 'beds', title: 'Bedrooms', options: BED_OPTIONS },
    { key: 'baths', title: 'Bathrooms', options: BATH_OPTIONS },
  ];

  return (
    <main className="catalog-page">
      {/* Editorial Architectural Header + Quick Typology Pills */}
      <header className="catalog-header">
        <h1 className="catalog-title">Browse Architectural Residences</h1>
        <p className="catalog-subtitle">
          Private villas, cantilevered estates, and gallery penthouses curated across Mallorca,
          Big Sur, Palm Springs, and Comporta.
        </p>

        <div className="catalog-header-bar">
          <div className="filter-row" role="group" aria-label="Filter by typology">
            {TYPOLOGY_OPTIONS.map((opt) => (
              <button
                key={opt.id}
                type="button"
                className={`filter-pill ${filters.typology === opt.id ? 'active' : ''}`}
                onClick={() =>
                  setFilters((prev) => ({ ...prev, typology: opt.id }))
                }
              >
                {opt.id === 'all' ? 'All' : opt.label}
              </button>
            ))}
          </div>
          <span className="catalog-count">
            {filteredProperties.length} {filteredProperties.length === 1 ? 'Residence' : 'Residences'}
          </span>
        </div>
      </header>

      {/* Split Sidebar Filters + 3-Column Grid */}
      <div className="catalog-workspace">
        <aside className="catalog-sidebar" aria-label="Filter residences">
          <div className="catalog-sidebar-head">
            <span className="catalog-sidebar-title">Filters</span>
            {hasActiveFilters && (
              <button type="button" className="catalog-reset-btn" onClick={resetFilters}>
                <RotateCcw size={12} strokeWidth={1.75} />
                <span>Reset</span>
              </button>
            )}
          </div>

          <div className="catalog-filter-groups">
            {filterGroups.map((group) => {
              const isOpen = openGroups[group.key];
              const activeVal = filters[group.key];
              return (
                <div key={group.key} className="catalog-filter-group">
                  <button
                    type="button"
                    className={`catalog-accordion-trigger ${isOpen ? 'open' : ''}`}
                    aria-expanded={isOpen}
                    onClick={() => toggleGroup(group.key)}
                  >
                    <span className="catalog-accordion-label">
                      {group.title}
                      {activeVal !== 'all' && <span className="catalog-active-dot" />}
                    </span>
                    <ChevronRight size={15} strokeWidth={1.6} className="catalog-accordion-icon" />
                  </button>

                  {isOpen && (
                    <div className="catalog-filter-options">
                      {group.options.map((opt) => (
                        <button
                          key={opt.id}
                          type="button"
                          className={`catalog-filter-opt ${activeVal === opt.id ? 'active' : ''}`}
                          onClick={() =>
                            setFilters((prev) => ({ ...prev, [group.key]: opt.id }))
                          }
                        >
                          <span className="catalog-opt-radio" />
                          <span>{opt.label}</span>
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </aside>

        <section className="catalog-results" aria-label="Residence listings">
          {filteredProperties.length === 0 ? (
            <div className="catalog-empty">
              <h2 className="catalog-empty-title">No matching residences</h2>
              <p className="catalog-empty-copy">
                Adjust your architectural criteria or reset filters to view the full collection.
              </p>
              <button type="button" className="btn-pill" onClick={resetFilters}>
                <span>Reset all filters</span>
              </button>
            </div>
          ) : (
            <div className="catalog-grid">
              {filteredProperties.map((property) => (
                <article
                  key={property.id}
                  className="catalog-card"
                  role="button"
                  tabIndex={0}
                  onClick={(e) => {
                    const media = e.currentTarget.querySelector('.catalog-card-media');
                    onSelectProperty(property, media);
                  }}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      const media = e.currentTarget.querySelector('.catalog-card-media');
                      onSelectProperty(property, media);
                    }
                  }}
                >
                  <div className="catalog-card-media">
                    <img src={property.image} alt={property.title} loading="lazy" decoding="async" />
                    <span className="catalog-card-tag">{property.category}</span>
                  </div>
                  <div className="catalog-card-body">
                    <div className="catalog-card-top">
                      <h2 className="catalog-card-title">{property.title}</h2>
                      <span className="catalog-card-price">{property.price}</span>
                    </div>
                    <div className="catalog-card-meta">
                      <span>{property.location}</span>
                      <span>&middot;</span>
                      <span>{property.beds} Beds</span>
                      <span>&middot;</span>
                      <span>{property.sqft} sq ft</span>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          )}
        </section>
      </div>
    </main>
  );
}
