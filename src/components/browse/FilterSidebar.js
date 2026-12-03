import { useEffect, useState } from 'react';
import { CATEGORY_META, CONDITIONS, MEETUP_POINTS } from '../../utils/browseData';

// Holds a draft of the filters; "Apply filters" commits them to the URL via onApply.
export default function FilterSidebar({ values, onApply, onClear, onCategory }) {
  const [draft, setDraft] = useState(values);
  useEffect(() => setDraft(values), [values]);
  const set = (k, v) => setDraft((d) => ({ ...d, [k]: v }));
  const toggleCond = (c) =>
    set('condition', draft.condition.includes(c) ? draft.condition.filter((x) => x !== c) : [...draft.condition, c]);

  const meta = CATEGORY_META[values.category];

  return (
    <aside className="filters">
      <div className="filters-head">
        <h2>Filters</h2>
        <button type="button" className="link-blue" onClick={onClear}>Clear all</button>
      </div>

      <div className="f-block">
        <h3>Category</h3>
        <ul className="f-cats">
          {meta ? (
            <>
              <li><button type="button" className={!values.sub ? 'on' : ''} onClick={() => onCategory(values.category, '')}>All {meta.label.toLowerCase()}</button></li>
              {meta.subs.map((s) => (
                <li key={s}><button type="button" className={values.sub === s ? 'on' : ''} onClick={() => onCategory(values.category, s)}>{s}</button></li>
              ))}
            </>
          ) : (
            Object.entries(CATEGORY_META).map(([slug, m]) => (
              <li key={slug}><button type="button" onClick={() => onCategory(slug, '')}>{m.label}</button></li>
            ))
          )}
        </ul>
      </div>

      <div className="f-block">
        <h3>Price (KSh)</h3>
        <div className="price-row">
          <input type="number" min="0" inputMode="numeric" placeholder="Min" value={draft.min} onChange={(e) => set('min', e.target.value)} aria-label="Minimum price" />
          <span>to</span>
          <input type="number" min="0" inputMode="numeric" placeholder="Max" value={draft.max} onChange={(e) => set('max', e.target.value)} aria-label="Maximum price" />
        </div>
      </div>

      <div className="f-block">
        <h3>Condition</h3>
        {CONDITIONS.map((c) => (
          <label key={c} className="check">
            <input type="checkbox" checked={draft.condition.includes(c)} onChange={() => toggleCond(c)} /> {c}
          </label>
        ))}
      </div>

      <div className="f-block">
        <h3>Meetup point</h3>
        <select className="f-select" value={draft.meetup} onChange={(e) => set('meetup', e.target.value)}>
          <option value="">Any campus point</option>
          {MEETUP_POINTS.map((m) => <option key={m} value={m}>{m}</option>)}
        </select>
      </div>

      <label className="check check-between">
        <strong>Verified sellers only</strong>
        <input type="checkbox" checked={draft.verified} onChange={(e) => set('verified', e.target.checked)} />
      </label>

      <button type="button" className="btn btn-blue btn-block btn-lg" onClick={() => onApply(draft)}>Apply filters</button>
    </aside>
  );
}
