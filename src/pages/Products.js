import { useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import Breadcrumb from '../components/common/Breadcrumb';
import ListingCard from '../components/common/ListingCard';
import Pagination from '../components/common/Pagination';
import Icon from '../components/common/Icon';
import FilterSidebar from '../components/browse/FilterSidebar';
import { CATEGORY_META, SORTS, queryListings } from '../utils/browseData';
import '../styles/browse.css';

const readFilters = (sp) => ({
  category: sp.get('category') || '',
  sub: sp.get('sub') || '',
  search: sp.get('search') || '',
  min: sp.get('min') || '',
  max: sp.get('max') || '',
  condition: sp.get('condition') ? sp.get('condition').split(',') : [],
  meetup: sp.get('meetup') || '',
  verified: sp.get('verified') === '1',
  sort: sp.get('sort') || 'newest',
  page: Number(sp.get('page')) || 1,
});

export default function Products() {
  const [sp, setSp] = useSearchParams();
  const [showFilters, setShowFilters] = useState(false);
  const f = useMemo(() => readFilters(sp), [sp]);

  // Write filters to the URL (single source of truth), dropping empty values.
  const commit = (next) => {
    const p = new URLSearchParams();
    const put = (k, v) => v && p.set(k, v);
    put('category', next.category); put('sub', next.sub); put('search', next.search);
    put('min', next.min); put('max', next.max);
    put('condition', next.condition.join(',')); put('meetup', next.meetup);
    put('verified', next.verified ? '1' : '');
    put('sort', next.sort !== 'newest' ? next.sort : '');
    put('page', next.page > 1 ? String(next.page) : '');
    setSp(p);
  };
  const update = (patch) => commit({ ...f, page: 1, ...patch });

  const { items, total, pages, page } = useMemo(() => queryListings(f), [f]);
  const meta = CATEGORY_META[f.category];
  const title = f.search ? `Results for “${f.search}”` : meta ? meta.label : 'All categories';
  const desc = meta ? meta.desc : 'Browse everything from verified KU students.';

  const crumbs = [{ label: 'Home', to: '/' }];
  if (meta) crumbs.push({ label: 'All categories', to: '/products' }, { label: f.sub || meta.label });
  else crumbs.push({ label: 'All categories' });

  const chips = [
    ...f.condition.map((c) => ({ label: c, clear: () => update({ condition: f.condition.filter((x) => x !== c) }) })),
    f.verified && { label: 'Verified sellers', clear: () => update({ verified: false }) },
    f.meetup && { label: f.meetup, clear: () => update({ meetup: '' }) },
    (f.min || f.max) && { label: `KSh ${f.min || 0}–${f.max || '∞'}`, clear: () => update({ min: '', max: '' }) },
  ].filter(Boolean);

  return (
    <>
      <Breadcrumb items={crumbs} />

      <div className="browse-head">
        <div>
          <h1>{title}</h1>
          <p className="muted">{desc}</p>
        </div>
        <label className="sort">
          <span>Sort by</span>
          <select value={f.sort} onChange={(e) => update({ sort: e.target.value })}>
            {SORTS.map((s) => <option key={s.value} value={s.value}>{s.label}</option>)}
          </select>
        </label>
      </div>

      <button type="button" className="btn btn-outline filters-toggle" onClick={() => setShowFilters((v) => !v)}>
        <Icon name="filter" size={16} /> {showFilters ? 'Hide filters' : 'Filters'}
      </button>

      <div className="browse-layout">
        <div className={`filters-wrap${showFilters ? ' open' : ''}`}>
          <FilterSidebar
            values={f}
            onApply={(draft) => commit({ ...f, ...draft, page: 1 })}
            onClear={() => commit({ ...f, sub: '', min: '', max: '', condition: [], meetup: '', verified: false, page: 1 })}
            onCategory={(category, sub) => commit({ ...f, category, sub, page: 1 })}
          />
        </div>

        <section>
          <div className="result-bar">
            <span className="muted">Showing {items.length} item{items.length === 1 ? '' : 's'}{total > items.length ? ` of ${total}` : ''}</span>
            {chips.map((c) => (
              <button key={c.label} type="button" className="chip" onClick={c.clear} title="Remove filter">{c.label}</button>
            ))}
          </div>

          {items.length ? (
            <div className="browse-grid">{items.map((i) => <ListingCard key={i.id} item={i} />)}</div>
          ) : (
            <div className="card-lg center empty">
              <h2>No items match your filters</h2>
              <p className="muted">Try removing a filter or searching for something else.</p>
            </div>
          )}

          <Pagination page={page} pages={pages} onChange={(n) => { commit({ ...f, page: n }); window.scrollTo({ top: 0, behavior: 'smooth' }); }} />
        </section>
      </div>
    </>
  );
}
