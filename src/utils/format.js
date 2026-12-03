// Display-only helpers. The backend is the source of truth for all money values.
export const formatKsh = (n) =>
  `KSh ${Number(n || 0).toLocaleString('en-KE', { maximumFractionDigits: 0 })}`;

export const formatDate = (d) =>
  d ? new Date(d).toLocaleDateString('en-KE', { day: 'numeric', month: 'short', year: 'numeric' }) : '';

export const CATEGORIES = [
  { slug: 'electronics', label: 'Electronics', icon: '📱' },
  { slug: 'books', label: 'Books', icon: '📚' },
  { slug: 'clothing', label: 'Clothing', icon: '👕' },
  { slug: 'shoes', label: 'Shoes', icon: '👟' },
  { slug: 'food', label: 'Food', icon: '🍔' },
  { slug: 'beauty', label: 'Beauty', icon: '💄' },
  { slug: 'stationery', label: 'Stationery', icon: '📝' },
  { slug: 'furniture', label: 'Furniture', icon: '🛋️' },
  { slug: 'services', label: 'Services', icon: '🔧' },
];
