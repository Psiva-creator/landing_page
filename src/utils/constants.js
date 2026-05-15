// ============================================
// Constants & Data — Menu items, nav links, testimonials
// ============================================

export const NAV_LINKS = [
  { name: 'Home', path: '/' },
  { name: 'Menu', path: '/menu' },
  { name: 'About', path: '/about' },
  { name: 'Reservation', path: '/reservation' },
  { name: 'Contact', path: '/contact' },
];

export const MENU_CATEGORIES = ['All', 'Starters', 'Mains', 'Desserts', 'Drinks'];

export const MENU_ITEMS = [
  {
    id: 1,
    name: 'Truffle Burrata',
    description: 'Creamy burrata with black truffle shavings, heirloom tomatoes & aged balsamic',
    price: '$28',
    category: 'Starters',
    image: 'https://images.unsplash.com/photo-1546039907-7fa05f864c02?w=400&h=300&fit=crop',
  },
  {
    id: 2,
    name: 'Lobster Bisque',
    description: 'Velvety smooth bisque with Maine lobster, brandy cream & chive oil',
    price: '$22',
    category: 'Starters',
    image: 'https://images.unsplash.com/photo-1547592166-23ac45744acd?w=400&h=300&fit=crop',
  },
  {
    id: 3,
    name: 'Wagyu Ribeye',
    description: 'A5 Japanese wagyu with roasted bone marrow, black garlic & red wine jus',
    price: '$95',
    category: 'Mains',
    image: 'https://images.unsplash.com/photo-1558030006-450675393462?w=400&h=300&fit=crop',
  },
  {
    id: 4,
    name: 'Pan-Seared Salmon',
    description: 'Atlantic salmon with citrus beurre blanc, asparagus & saffron risotto',
    price: '$42',
    category: 'Mains',
    image: 'https://images.unsplash.com/photo-1467003909585-2f8a72700288?w=400&h=300&fit=crop',
  },
  {
    id: 5,
    name: 'Duck Confit',
    description: 'Slow-cooked duck leg with cherry gastrique, pomme purée & micro greens',
    price: '$48',
    category: 'Mains',
    image: 'https://images.unsplash.com/photo-1432139509613-5c4255a1d197?w=400&h=300&fit=crop',
  },
  {
    id: 6,
    name: 'Crème Brûlée',
    description: 'Madagascar vanilla bean custard with a perfect caramelized sugar crust',
    price: '$16',
    category: 'Desserts',
    image: 'https://images.unsplash.com/photo-1470124182917-cc6e71b22ecc?w=400&h=300&fit=crop',
  },
  {
    id: 7,
    name: 'Chocolate Fondant',
    description: 'Rich dark chocolate cake with a molten center, gold leaf & raspberry coulis',
    price: '$18',
    category: 'Desserts',
    image: 'https://images.unsplash.com/photo-1606313564200-e75d5e30476c?w=400&h=300&fit=crop',
  },
  {
    id: 8,
    name: 'Espresso Martini',
    description: 'Premium vodka, fresh espresso, coffee liqueur & vanilla syrup',
    price: '$19',
    category: 'Drinks',
    image: 'https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?w=400&h=300&fit=crop',
  },
  {
    id: 9,
    name: 'Aged Negroni',
    description: 'Barrel-aged gin, Campari & sweet vermouth with orange zest',
    price: '$21',
    category: 'Drinks',
    image: 'https://images.unsplash.com/photo-1536935338788-846bb9981813?w=400&h=300&fit=crop',
  },
];

export const TESTIMONIALS = [
  {
    id: 1,
    name: 'Alexandra Chen',
    role: 'Food Critic, NY Times',
    text: '"Savoria redefines fine dining. Every dish is a masterpiece, and the ambiance is nothing short of magical."',
    avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=100&h=100&fit=crop&crop=face',
    rating: 5,
  },
  {
    id: 2,
    name: 'Marcus Williams',
    role: 'Michelin Guide Reviewer',
    text: '"An extraordinary culinary journey. The wagyu alone is worth the visit, but it is the entire experience that earns our highest recommendation."',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&crop=face',
    rating: 5,
  },
  {
    id: 3,
    name: 'Sophie Laurent',
    role: 'Chef & Author',
    text: '"The attention to detail at Savoria is remarkable. From the carefully curated wine list to the artful plating — pure excellence."',
    avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop&crop=face',
    rating: 5,
  },
];

export const SOCIAL_LINKS = {
  instagram: '#',
  facebook: '#',
  twitter: '#',
};

export const RESTAURANT_INFO = {
  name: 'Savoria',
  tagline: 'Where Every Dish Tells a Story',
  address: '127 Grand Avenue, Manhattan, New York, NY 10013',
  phone: '+1 (212) 555-0147',
  email: 'hello@savoria.com',
  hours: {
    weekday: 'Mon — Fri: 5:00 PM — 11:00 PM',
    weekend: 'Sat — Sun: 4:00 PM — 12:00 AM',
  },
};
