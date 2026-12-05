import villaCurve from '../assets/villa-curve.webp';
import villaCantilever from '../assets/villa-cantilever.webp';
import villaTimber from '../assets/villa-timber.webp';
import villaCourtyard from '../assets/villa-courtyard.webp';
import villaInterior from '../assets/villa-interior.webp';
import villaTerrace from '../assets/villa-terrace.webp';
import horizonPavilionVideo from '../assets/building-2.webm';

export const PROPERTIES = [
  {
    id: 'casa-travertino',
    code: '101',
    title: 'Casa Travertino',
    location: 'Mallorca, Spain',
    category: 'Villas',
    price: '$8,450,000',
    priceNum: 8450000,
    beds: 5,
    baths: 6,
    sqft: '6,820',
    sqftNum: 6820,
    lotSqft: '14,500',
    terraceSqft: '1,940',
    architect: 'Studio Solis',
    year: '2025',
    exposure: 'South-West Coastal',
    image: villaCurve,
    gallery: [villaCurve, villaInterior, villaTerrace, villaTimber, villaCantilever],
    summary:
      'Sculpted from honed Roman travertine and warm cedar, Casa Travertino follows the natural contour of the coastal ridge to capture shifting Mediterranean light from dawn to dusk.',
    designNote:
      'Conceived as a single fluid rib of cast concrete and hand-laid travertine, the residence wraps around a sheltered limestone loggia so living spaces transition effortlessly into sea air.',
    orientationNote:
      'Set 48 meters above the cove on a gentle limestone promontory, deep cantilevered eaves shield summer noon glare while welcoming golden late-afternoon light across the main gallery.',
    materials: [
      { role: 'Primary Stone', name: 'Honed Roman Travertine' },
      { role: 'Ceiling Soffit', name: 'Kiln-Dried Western Cedar' },
      { role: 'Glazing & Frames', name: 'Minimalist Bronze Steel' },
      { role: 'Interior Flooring', name: 'Brushed Limestone Slabs' },
    ],
    highlights: [
      'Sweeping curved cantilevered terrace overlooking the cove',
      'Custom monolithic stone kitchen & subterranean wine cellar',
      'Passive solar orientation with floor-to-ceiling bronze glazing',
    ],
  },
  {
    id: 'horizon-pavilion',
    code: '204',
    title: 'Horizon Pavilion',
    location: 'Palm Springs, California',
    category: 'Estates',
    price: '$11,200,000',
    priceNum: 11200000,
    beds: 4,
    baths: 5,
    sqft: '7,400',
    sqftNum: 7400,
    lotSqft: '28,000',
    terraceSqft: '2,650',
    architect: 'Kestrel Architecture',
    year: '2024',
    exposure: 'West Desert Range',
    image: villaCantilever,
    video360: horizonPavilionVideo,
    gallery: [villaCantilever, villaTerrace, villaInterior, villaCourtyard, villaCurve],
    summary:
      'A weightless limestone and glass composition anchored into the desert floor. Twin cantilevered volumes frame uninterrupted views across the San Jacinto range.',
    designNote:
      'Two intersecting horizontal planes float above a cooling reflection basin, creating shaded micro-climates and quiet visual corridors toward the rugged mountain silhouette.',
    orientationNote:
      'Positioned along a strict east-west axis to capture desert sunrise across the reflective pool and dramatic violet twilight behind the San Jacinto peaks.',
    materials: [
      { role: 'Structure', name: 'Board-Formed Limestone Concrete' },
      { role: 'Facade Glass', name: 'UV-Filtered Low-Iron Vitrocsa' },
      { role: 'Joinery', name: 'Quarter-Sawn White Oak' },
      { role: 'Exterior Deck', name: 'Flamed Desert Basalt' },
    ],
    highlights: [
      '75-foot zero-edge salt-water reflection pool',
      'Private guest casita connected by a shaded limestone colonnade',
      'Museum-grade UV-filtered glazing & Lutron circadian lighting',
    ],
  },
  {
    id: 'atelier-sofit',
    code: '305',
    title: 'The Soffit Residence',
    location: 'Big Sur, California',
    category: 'Villas',
    price: '$14,900,000',
    priceNum: 14900000,
    beds: 5,
    baths: 6.5,
    sqft: '8,150',
    sqftNum: 8150,
    lotSqft: '34,200',
    terraceSqft: '2,180',
    architect: 'Auren Design Studio',
    year: '2025',
    exposure: 'Full Pacific Horizon',
    image: villaTimber,
    gallery: [villaTimber, villaInterior, villaCurve, villaTerrace, villaCourtyard],
    summary:
      'Defined by its hand-milled Western red cedar soffits and lime-washed plaster arches, this cliffside sanctuary blurs the boundary between interior warmth and the Pacific horizon.',
    designNote:
      'The sweeping timber roof canopy acts like a sculpted acoustic shell—drawing ocean horizons inward while concealing indirect linear cove illumination along every curve.',
    orientationNote:
      'Anchored into granite bedrock overlooking the open Pacific, with recessed courtyard windbreaks allowing year-round outdoor dining at dusk.',
    materials: [
      { role: 'Signature Canopy', name: 'Hand-Milled Red Cedar' },
      { role: 'Interior Walls', name: 'Mineral Lime Plaster' },
      { role: 'Flooring', name: 'Wide-Plank Danish Oak' },
      { role: 'Hardware', name: 'Unlacquered Oil-Rubbed Brass' },
    ],
    highlights: [
      'Double-height great room with acoustic timber ceiling geometry',
      'Private cliffside path to secluded coastal overlook',
      'Geothermal radiant heating beneath wide-plank Danish oak',
    ],
  },
  {
    id: 'courtyard-monolith',
    code: '412',
    title: 'Courtyard Monolith',
    location: 'Comporta, Portugal',
    category: 'Penthouses',
    price: '$6,750,000',
    priceNum: 6750000,
    beds: 4,
    baths: 4.5,
    sqft: '5,340',
    sqftNum: 5340,
    lotSqft: '11,800',
    terraceSqft: '1,620',
    architect: 'Atelier Moura',
    year: '2025',
    exposure: 'South Courtyard Glow',
    image: villaCourtyard,
    gallery: [villaCourtyard, villaTerrace, villaInterior, villaCantilever, villaCurve],
    summary:
      'An introspective sanctuary organized around a tranquil olive-tree courtyard and shallow reflecting basin. Board-formed concrete meets tactile travertine and warm twilight glow.',
    designNote:
      'Inspired by monastic cloisters, every room opens inward toward a central planted courtyard so water, olive foliage, and dusk light compose a living still life.',
    orientationNote:
      'Screened from Atlantic coastal breezes by cantilevered stone walls, capturing warm southern sun across the central reflecting pool throughout all four seasons.',
    materials: [
      { role: 'Exterior Envelope', name: 'Pigmented Board-Formed Concrete' },
      { role: 'Courtyard Paving', name: 'Split-Face Alentejo Stone' },
      { role: 'Millwork', name: 'Smoked European Walnut' },
      { role: 'Lighting', name: 'Warm Architectural Linear Cove' },
    ],
    highlights: [
      'Central biophilic courtyard with century-old olive trees',
      'Seamless indoor-outdoor pocket glass walls',
      'Private rooftop stargazing deck & outdoor fireplace',
    ],
  },
  {
    id: 'limestone-gallery',
    code: '508',
    title: 'Limestone Gallery',
    location: 'Deia, Mallorca',
    category: 'Penthouses',
    price: '$7,900,000',
    priceNum: 7900000,
    beds: 4,
    baths: 4,
    sqft: '5,890',
    sqftNum: 5890,
    lotSqft: '9,600',
    terraceSqft: '1,480',
    architect: 'Studio Solis',
    year: '2025',
    exposure: 'Tramuntana Ridge',
    image: villaInterior,
    gallery: [villaInterior, villaCurve, villaTerrace, villaCourtyard, villaTimber],
    summary:
      'Crafted as a quiet sequence of sunlit travertine galleries under beamed cedar ceilings, with uninterrupted thresholds opening directly onto mountain-facing terraces.',
    designNote:
      'Minimalist pocket glazing retracts completely into stone walls, merging the interior salon with an elevated dry-stone terrace overlooking the valley.',
    orientationNote:
      'Oriented toward soft morning light off the limestone peaks, keeping interiors cool through summer afternoons without mechanical glare.',
    materials: [
      { role: 'Interior Walls', name: 'Split-Honed Travertine' },
      { role: 'Timber Beams', name: 'Sustainably Milled Cedar' },
      { role: 'Textiles & Finish', name: 'Raw Belgian Linen & Plaster' },
      { role: 'Glazing', name: 'Slimline Matte Steel' },
    ],
    highlights: [
      'Museum-proportioned gallery living pavilion',
      'Zero-threshold indoor-outdoor stone terrace',
      'Private library wing with acoustic cedar joinery',
    ],
  },
  {
    id: 'dusk-terrace-pavilion',
    code: '619',
    title: 'Dusk Terrace Pavilion',
    location: 'Ibiza, Spain',
    category: 'Estates',
    price: '$12,600,000',
    priceNum: 12600000,
    beds: 6,
    baths: 7,
    sqft: '8,940',
    sqftNum: 8940,
    lotSqft: '31,500',
    terraceSqft: '3,120',
    architect: 'Atelier Moura',
    year: '2026',
    exposure: 'West Cove Twilight',
    image: villaTerrace,
    gallery: [villaTerrace, villaCourtyard, villaCantilever, villaInterior, villaCurve],
    summary:
      'Anchored by a covered cedar dining canopy and dark mirror reflection pool, this coastal estate celebrates slow twilight gatherings framed by ancient olive trees.',
    designNote:
      'A cantilevered timber roof shades an expansive outdoor limestone pavilion directly beside the reflection basin, turning dusk into the architectural focal hour.',
    orientationNote:
      'Balanced perfectly along the western cove horizon so sunset reflections linger across the water court until nightfall.',
    materials: [
      { role: 'Canopy Timber', name: 'Oiled Douglas Fir & Cedar' },
      { role: 'Pool Basin', name: 'Honed Dark Basalt' },
      { role: 'Retaining Walls', name: 'Hand-Chiseled Ibiza Limestone' },
      { role: 'Lighting', name: '2400K Warm Architectural Wash' },
    ],
    highlights: [
      'Covered outdoor dining pavilion with recessed linear warmth',
      'Century-old olive courtyard & private guest house',
      'Direct cliffside stone staircase toward the Mediterranean',
    ],
  },
];
