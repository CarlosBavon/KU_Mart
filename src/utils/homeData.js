// Static content for the homepage. Listings below are sample data until Part 3
// wires them to GET /products?sort=newest&limit=8.
export const HOME_CATEGORIES = [
  { slug: 'textbooks', label: 'Textbooks & notes', sub: 'Course books, past papers', icon: 'book', tone: 'blue' },
  { slug: 'electronics', label: 'Electronics', sub: 'Laptops, audio, accessories', icon: 'laptop', tone: 'green' },
  { slug: 'phones', label: 'Phones', sub: 'Handsets, chargers, cases', icon: 'phone', tone: 'purple' },
  { slug: 'fashion', label: 'Fashion', sub: 'Clothes, shoes, bags', icon: 'shirt', tone: 'pink' },
  { slug: 'hostel', label: 'Hostel & home', sub: 'Fridges, curtains, bedding', icon: 'home', tone: 'yellow' },
  { slug: 'food', label: 'Food & snacks', sub: 'Homemade and packaged', icon: 'utensils', tone: 'peach' },
  { slug: 'stationery', label: 'Stationery & lab', sub: 'Calculators, lab coats, kits', icon: 'pencil', tone: 'cyan' },
  { slug: 'services', label: 'Student services', sub: 'Tutoring, laundry, braiding', icon: 'wrench', tone: 'lav' },
];

export const NAV_LINKS = [
  { label: 'All categories', to: '/products' },
  { label: 'Textbooks & notes', to: '/products?category=textbooks' },
  { label: 'Electronics', to: '/products?category=electronics' },
  { label: 'Fashion', to: '/products?category=fashion' },
  { label: 'Hostel & home', to: '/products?category=hostel' },
  { label: 'Food & snacks', to: '/products?category=food' },
  { label: 'Services', to: '/products?category=services' },
  { label: 'Safety centre', to: '/safety' },
];

export const HERO_LISTINGS = [
  { id: 'h1', title: 'HP EliteBook 840 G5, 8GB / 256GB', price: 32500, condition: 'Used', icon: 'laptop', tone: 'green', seller: 'Faith M.', faculty: 'ENG', place: 'Main campus', ago: '5h ago' },
  { id: 'h2', title: 'Engineering Mathematics (K.A. Stroud)', price: 850, condition: 'Good', icon: 'book', tone: 'blue', seller: 'Brian O.', faculty: 'SCI', place: 'Main campus', ago: '2h ago' },
  { id: 'h3', title: 'Nike Air Force 1, size 42', price: 3800, condition: 'Like new', icon: 'shoe', tone: 'pink', seller: 'Mercy W.', faculty: 'EDU', place: 'Main campus', ago: '1d ago' },
  { id: 'h4', title: 'JBL Tune 510BT headphones', price: 3200, condition: 'New', icon: 'headphones', tone: 'lav', seller: 'Allan K.', faculty: 'ENG', place: 'Student centre', ago: '3h ago' },
];

export const FRESH_LISTINGS = [
  HERO_LISTINGS[1],
  HERO_LISTINGS[0],
  { id: 'f3', title: 'Mini fridge 90L', price: 11000, condition: 'Like new', icon: 'home', tone: 'yellow', seller: 'Kevin N.', faculty: 'BUS', place: 'Hostels', ago: 'Yesterday' },
  HERO_LISTINGS[2],
  HERO_LISTINGS[3],
  { id: 'f6', title: '2-burner gas cooker + cylinder', price: 2900, condition: 'Used', icon: 'utensils', tone: 'peach', seller: 'Cynthia A.', faculty: 'HSS', place: 'Hostels', ago: '2d ago' },
  { id: 'f7', title: 'Oraimo 20,000mAh power bank', price: 1900, condition: 'New', icon: 'phone', tone: 'cyan', seller: 'Dennis M.', faculty: 'BUS', place: 'Main gate', ago: '4h ago' },
  { id: 'f8', title: 'Denim jacket, size M', price: 1200, condition: 'Good', icon: 'shirt', tone: 'blue', seller: 'Lilian J.', faculty: 'ART', place: 'Main campus', ago: '2d ago' },
];

export const SAFETY_STEPS = [
  { n: 1, title: 'Find and message', text: 'Browse verified listings and chat with the seller inside KU Mart. Keep all conversation on the platform.', link: true },
  { n: 2, title: 'Pay with a hold', text: 'Pay by M-Pesa. We hold the money safely and the seller is only paid after you confirm the item.' },
  { n: 3, title: 'Meet on campus', text: 'Pick a busy, well-lit meetup point, check the item, then tap Confirm received in your orders.' },
];

export const TRUST_ITEMS = [
  { icon: 'shield', title: 'Verified students', text: 'Every account is checked with a KU student email.' },
  { icon: 'lock', title: 'Payment held safely', text: 'Your M-Pesa payment is released only after you confirm receipt.' },
  { icon: 'pin', title: 'Campus meetup points', text: 'Trade in busy, well-lit places on campus.' },
  { icon: 'flag', title: 'Report in one tap', text: 'Flag a listing or a user and our team follows up.' },
];
