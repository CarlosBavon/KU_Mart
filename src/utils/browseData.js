// Category metadata + SAMPLE listings for the browse page.
// Part 3 (API wiring) replaces queryListings() with GET /products?category=&search=&minPrice=...
export const CATEGORY_META = {
  textbooks: { label: 'Textbooks & notes', desc: 'Course books, past papers and revision notes from verified KU students.', subs: ['Course books', 'Past papers', 'Revision notes', 'Novels'] },
  electronics: { label: 'Electronics', desc: 'Laptops, audio, chargers and accessories from verified KU students.', subs: ['Laptops & computers', 'Audio & headphones', 'Chargers & power banks', 'Phones & tablets', 'Calculators', 'Cables & accessories'] },
  phones: { label: 'Phones', desc: 'Handsets, chargers and cases from verified KU students.', subs: ['Smartphones', 'Cases & covers', 'Chargers'] },
  fashion: { label: 'Fashion', desc: 'Clothes, shoes and bags from verified KU students.', subs: ['Tops', 'Jackets', 'Shoes', 'Bags'] },
  hostel: { label: 'Hostel & home', desc: 'Fridges, curtains and bedding for hostel life.', subs: ['Appliances', 'Bedding', 'Furniture'] },
  food: { label: 'Food & snacks', desc: 'Homemade and packaged food from campus sellers.', subs: ['Homemade', 'Packaged'] },
  stationery: { label: 'Stationery & lab', desc: 'Calculators, lab coats and kits.', subs: ['Calculators', 'Lab coats', 'Kits'] },
  services: { label: 'Student services', desc: 'Tutoring, laundry and braiding by students.', subs: ['Tutoring', 'Laundry', 'Braiding'] },
};

export const MEETUP_POINTS = ['Library entrance', 'Main gate', 'Student centre', 'Hostels reception', 'Admin block lobby'];
// Meetup point (filter label) -> short place name stored on listings.
const MEETUP_TO_PLACE = { 'Library entrance': 'Library', 'Main gate': 'Main gate', 'Student centre': 'Student centre', 'Hostels reception': 'Hostels', 'Admin block lobby': 'Admin block' };
export const CONDITIONS = ['New', 'Like new', 'Good', 'Used'];
export const SORTS = [
  { value: 'newest', label: 'Newest first' },
  { value: 'price_asc', label: 'Price: low to high' },
  { value: 'price_desc', label: 'Price: high to low' },
];
export const PAGE_SIZE = 12;

const L = (id, title, price, condition, icon, tone, seller, faculty, place, ago, category, sub, extra = {}) =>
  ({ id, title, price, condition, icon, tone, seller, faculty, place, ago, category, sub, verified: true, ...extra });

const ELECTRONICS_BASE = [
  L('e1', 'HP EliteBook 840 G5, 8GB / 256GB', 32500, 'Used', 'laptop', 'green', 'Faith M.', 'ENG', 'Main campus', '5h ago', 'electronics', 'Laptops & computers'),
  L('e2', 'JBL Tune 510BT headphones', 3200, 'New', 'headphones', 'lav', 'Allan K.', 'ENG', 'Student centre', '3h ago', 'electronics', 'Audio & headphones'),
  L('e3', 'Samsung Galaxy A14, 128GB', 14500, 'Like new', 'phone', 'cyan', 'Ruth N.', 'HSS', 'Library', '6h ago', 'electronics', 'Phones & tablets'),
  L('e4', 'Oraimo 20,000mAh power bank', 1900, 'New', 'plug', 'cyan', 'Dennis M.', 'BUS', 'Main gate', '4h ago', 'electronics', 'Chargers & power banks'),
  L('e5', 'Dell 24-inch monitor', 7800, 'Like new', 'laptop', 'blue', 'Peter L.', 'SCI', 'Hostels', '1d ago', 'electronics', 'Laptops & computers'),
  L('e6', 'Casio fx-991EX calculator', 1600, 'Like new', 'calc', 'yellow', 'Joy C.', 'ENG', 'Main campus', '1d ago', 'electronics', 'Calculators'),
  L('e7', 'Logitech wireless mouse', 900, 'New', 'mouse', 'pink', 'Sam O.', 'SCI', 'Library', '2d ago', 'electronics', 'Cables & accessories'),
  L('e8', 'Portable Bluetooth speaker', 1800, 'New', 'speaker', 'purple', 'Beth K.', 'EDU', 'Student centre', '2d ago', 'electronics', 'Audio & headphones'),
  L('e9', 'Smart watch, black', 2200, 'Like new', 'watch', 'green', 'Ian W.', 'BUS', 'Main gate', '3d ago', 'electronics', 'Phones & tablets'),
  L('e10', 'USB-C charger 65W', 1500, 'New', 'plug', 'peach', 'Tabitha M.', 'ENG', 'Main campus', '3d ago', 'electronics', 'Chargers & power banks'),
  L('e11', 'Wired earphones, pack of 2', 400, 'New', 'headphones', 'blue', 'Victor A.', 'HSS', 'Hostels', '4d ago', 'electronics', 'Audio & headphones'),
  L('e12', 'Lenovo ThinkPad T480', 28000, 'Used', 'laptop', 'green', 'Mary G.', 'ENG', 'Library', '4d ago', 'electronics', 'Laptops & computers'),
];

// Repeated 4x so pagination has pages to show with sample data.
const ELECTRONICS = [0, 1, 2, 3].flatMap((k) => ELECTRONICS_BASE.map((i) => ({ ...i, id: k ? `${i.id}-${k}` : i.id })));

const OTHERS = [
  L('t1', 'Engineering Mathematics (K.A. Stroud)', 850, 'Good', 'book', 'blue', 'Brian O.', 'SCI', 'Main campus', '2h ago', 'textbooks', 'Course books'),
  L('t2', 'Organic Chemistry notes', 300, 'Good', 'book', 'yellow', 'Wanjiru K.', 'BUS', 'Library', '2d ago', 'textbooks', 'Revision notes'),
  L('f1', 'Nike Air Force 1, size 42', 3800, 'Like new', 'shoe', 'pink', 'Mercy W.', 'EDU', 'Main campus', '1d ago', 'fashion', 'Shoes'),
  L('f2', 'Denim jacket, size M', 1200, 'Good', 'shirt', 'blue', 'Lilian J.', 'ART', 'Main campus', '2d ago', 'fashion', 'Jackets'),
  L('h1', 'Mini fridge 90L', 11000, 'Like new', 'home', 'yellow', 'Kevin N.', 'BUS', 'Hostels', 'Yesterday', 'hostel', 'Appliances'),
  L('h2', '2-burner gas cooker + cylinder', 2900, 'Used', 'utensils', 'peach', 'Cynthia A.', 'HSS', 'Hostels', '2d ago', 'hostel', 'Appliances'),
];

export const ALL_LISTINGS = [...ELECTRONICS, ...OTHERS];

export function queryListings(f) {
  let items = ALL_LISTINGS.filter((i) => {
    if (f.category && i.category !== f.category) return false;
    if (f.sub && i.sub !== f.sub) return false;
    if (f.search && !i.title.toLowerCase().includes(f.search.toLowerCase())) return false;
    if (f.min && i.price < Number(f.min)) return false;
    if (f.max && i.price > Number(f.max)) return false;
    if (f.condition.length && !f.condition.includes(i.condition)) return false;
    if (f.meetup && i.place !== MEETUP_TO_PLACE[f.meetup]) return false;
    if (f.verified && !i.verified) return false;
    return true;
  });
  if (f.sort === 'price_asc') items = [...items].sort((a, b) => a.price - b.price);
  if (f.sort === 'price_desc') items = [...items].sort((a, b) => b.price - a.price);
  const total = items.length;
  const pages = Math.max(1, Math.ceil(total / PAGE_SIZE));
  const page = Math.min(Math.max(1, f.page), pages);
  return { items: items.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE), total, pages, page };
}
