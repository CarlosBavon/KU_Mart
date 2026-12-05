import { ALL_LISTINGS } from './browseData';

// SAMPLE product detail data. Replace getProduct() with GET /products/:productId when the API is wired.
const FACULTY = {
  ENG: 'School of Engineering', SCI: 'School of Science', BUS: 'School of Business',
  EDU: 'School of Education', HSS: 'School of Humanities & Social Sciences', ART: 'School of Creative Arts',
};
const TONES = ['green', 'blue', 'yellow', 'pink'];

const RICH = {
  e1: {
    fullTitle: 'HP EliteBook 840 G5, 8GB RAM / 256GB SSD',
    negotiable: true,
    description: 'Reliable business laptop, perfect for coursework, coding and research. Battery holds a charge through a full lecture block. Includes charger and a padded sleeve. Happy to demo it at the meetup before you pay.',
    details: [['Brand', 'HP'], ['Model', 'EliteBook 840 G5'], ['Processor', 'Intel Core i5'], ['Memory', '8 GB RAM'], ['Storage', '256 GB SSD'], ['Screen', '14 inch Full HD'], ['Condition', 'Used, good'], ['Included', 'Charger, sleeve']],
    meetup: { name: 'Library entrance', note: 'Busy, well-lit, with security nearby. Meet in daylight and bring a friend.' },
    seller: { year: '3rd year', since: 2024 },
  },
};

const longAgo = (s = '') => s.replace(/(\d+)h ago/, (_, n) => `${n} hour${n === '1' ? '' : 's'} ago`).replace(/(\d+)d ago/, (_, n) => `${n} day${n === '1' ? '' : 's'} ago`).replace(/^Yesterday$/, 'yesterday');

export function getProduct(id) {
  const base = ALL_LISTINGS.find((i) => i.id === id);
  if (!base) return null;
  const rich = RICH[id] || {};
  const images = TONES.map((t, i) => ({ tone: i === 0 ? base.tone : t, src: null }));
  return {
    ...base,
    fullTitle: rich.fullTitle || base.title,
    negotiable: rich.negotiable ?? false,
    conditionLabel: base.condition === 'Used' ? 'Used · good condition' : base.condition,
    listed: `Listed ${longAgo(base.ago)} · ${base.place}`,
    images,
    description: rich.description || `${base.title} in ${base.condition.toLowerCase()} condition. Message the seller with any questions and agree a safe campus meetup point before you pay.`,
    details: rich.details || [['Category', base.sub], ['Condition', base.condition], ['Meetup area', base.place], ['Listed', longAgo(base.ago)]],
    meetup: rich.meetup || { name: base.place, note: 'A busy campus point. Meet in daylight and bring a friend for expensive items.' },
    sellerInfo: { name: base.seller, school: FACULTY[base.faculty] || base.faculty, year: rich.seller?.year || '2nd year', since: rich.seller?.since || 2025 },
  };
}

export const getSimilar = (p, n = 4) =>
  ALL_LISTINGS.filter((i) => i.category === p.category && i.id !== p.id).slice(0, n);
