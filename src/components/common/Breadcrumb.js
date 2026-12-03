import { Link } from 'react-router-dom';

// items: [{ label, to? }]. The last item is the current page (no link).
export default function Breadcrumb({ items }) {
  return (
    <nav className="breadcrumb" aria-label="Breadcrumb">
      {items.map((it, i) => (
        <span key={`${it.label}-${i}`}>
          {it.to ? <Link to={it.to}>{it.label}</Link> : <span aria-current="page">{it.label}</span>}
          {i < items.length - 1 && <i>/</i>}
        </span>
      ))}
    </nav>
  );
}
