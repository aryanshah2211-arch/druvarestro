export type MenuCategoryId = 'starters' | 'mains' | 'breads-rice' | 'sweets';

export type DishIllustrationKey =
  | 'puneri-misal'
  | 'kothimbir-vadi'
  | 'sabudana-vada'
  | 'kolhapuri-tikka'
  | 'mutton-sukka'
  | 'bharli-vangi'
  | 'rassa-duet'
  | 'zunka'
  | 'thalipeeth'
  | 'jowar-bhakri'
  | 'masale-bhaat'
  | 'varan-bhaat'
  | 'ukadiche-modak'
  | 'puran-poli'
  | 'shrikhand'
  | 'basundi';

export interface MenuItem {
  id: string;
  name: string;
  category: MenuCategoryId;
  isVeg: boolean;
  price: number;
  description: string;
  /** Real generated editorial food photograph when available */
  image?: string;
  imageAlt: string;
  /** Hand-crafted botanical/plate illustration key (also serves as graceful fallback) */
  illustration: DishIllustrationKey;
}

export interface MenuCategory {
  id: MenuCategoryId;
  label: string;
  note: string;
}

export const MENU_CATEGORIES: MenuCategory[] = [
  {
    id: 'starters',
    label: 'Starters',
    note: 'Small plates from the morning market and charcoal grill.',
  },
  {
    id: 'mains',
    label: 'Mains',
    note: 'Slow-simmered gravies and iron-kadhai classics built on stone-ground masalas.',
  },
  {
    id: 'breads-rice',
    label: 'Breads and rice',
    note: 'Hand-patted millet flatbreads and heirloom Indrayani rice.',
  },
  {
    id: 'sweets',
    label: 'Sweets',
    note: 'Festive wada desserts finished with saffron, jaggery, and house ghee.',
  },
];

export const MENU_ITEMS: MenuItem[] = [
  // Starters
  {
    id: 'puneri-misal',
    name: 'Puneri misal',
    category: 'starters',
    isVeg: true,
    price: 280,
    description:
      'Nine-hour sprouted matki rassa finished with bright kat, crisp farsan, red onion, lime, and toasted ladi pav.',
    image: '/src/assets/images/menu_puneri_misal_1796484474104.jpg',
    imageAlt:
      'Puneri misal in a hammered brass and stoneware bowl topped with farsan and red onion beside toasted pav and buttermilk',
    illustration: 'puneri-misal',
  },
  {
    id: 'kothimbir-vadi',
    name: 'Kothimbir vadi',
    category: 'starters',
    isVeg: true,
    price: 240,
    description:
      'Steamed and pan-seared diamond cakes of fresh Junnar coriander, gram flour, toasted white sesame, and green chilli.',
    imageAlt:
      'Pan-seared diamond slices of kothimbir vadi crusted with toasted sesame seeds',
    illustration: 'kothimbir-vadi',
  },
  {
    id: 'sabudana-vada',
    name: 'Sabudana vada',
    category: 'starters',
    isVeg: true,
    price: 220,
    description:
      'Crisp golden sago and crushed roasted-peanut patties served warm with cool sweetened curd and green thecha.',
    imageAlt:
      'Golden crisp sabudana vadas arranged beside a katori of sweetened curd',
    illustration: 'sabudana-vada',
  },
  {
    id: 'kolhapuri-chicken-tikka',
    name: 'Kolhapuri chicken tikka',
    category: 'starters',
    isVeg: false,
    price: 460,
    description:
      'Charcoal-roasted chicken morsels marinated in stone-ground kanda-lasun masala, dry coconut, and tangy kokum.',
    imageAlt:
      'Charcoal-seared Kolhapuri chicken tikka glazed in red kanda-lasun spice with charred shallots',
    illustration: 'kolhapuri-tikka',
  },

  // Mains
  {
    id: 'mutton-sukka',
    name: 'Mutton sukka',
    category: 'mains',
    isVeg: false,
    price: 720,
    description:
      'Slow-braised goat shoulder tossed in dark roasted coconut and kala masala, charred shallots, and crisp curry leaves.',
    image: '/src/assets/images/menu_mutton_sukka_1796484475858.jpg',
    imageAlt:
      'Slow-roasted Maharashtrian mutton sukka in a dark stoneware bowl served with crimson tambada rassa and bhakri',
    illustration: 'mutton-sukka',
  },
  {
    id: 'bharli-vangi',
    name: 'Bharli vangi',
    category: 'mains',
    isVeg: true,
    price: 380,
    description:
      'Tender Mulshi baby brinjals stuffed with crushed peanut, toasted sesame, jaggery, tamarind, and wada goda masala.',
    imageAlt:
      'Stuffed baby brinjals simmered in rich peanut and goda masala gravy',
    illustration: 'bharli-vangi',
  },
  {
    id: 'tambada-pandhra-rassa',
    name: 'Tambada & pandhra rassa',
    category: 'mains',
    isVeg: false,
    price: 660,
    description:
      'The Kolhapuri duet: slow-simmered red chilli mutton broth alongside a delicate coconut and whole-spice white broth.',
    imageAlt:
      'Twin hammered brass bowls of crimson tambada rassa and pale coconut pandhra rassa',
    illustration: 'rassa-duet',
  },
  {
    id: 'zunka',
    name: 'Kadhai zunka',
    category: 'mains',
    isVeg: true,
    price: 320,
    description:
      'Seasoned iron-kadhai gram flour tempered with crackling mustard seeds, crushed garlic, green chilli, and sweet onion.',
    imageAlt:
      'Dry spiced gram flour zunka tempered with mustard seeds, garlic, and fresh coriander',
    illustration: 'zunka',
  },

  // Breads and rice
  {
    id: 'thalipeeth',
    name: 'Thalipeeth',
    category: 'breads-rice',
    isVeg: true,
    price: 180,
    description:
      'Roasted five-grain bhajani flatbread patted by hand, griddled crisp, and topped with fresh white loni butter and thecha.',
    image: '/src/assets/images/menu_thalipeeth_bhakri_1796484478071.jpg',
    imageAlt:
      'Multigrain thalipeeth and hand-patted jowar bhakri topped with melting white loni butter beside stone bowls of curd and green thecha',
    illustration: 'thalipeeth',
  },
  {
    id: 'jowar-bhakri',
    name: 'Jowar bhakri',
    category: 'breads-rice',
    isVeg: true,
    price: 90,
    description:
      'Stone-milled sorghum flour patted to order and blistered over an open iron tava until fragrant and crisp at the rim.',
    imageAlt:
      'Freshly blistered hand-patted jowar bhakri served warm on a brass plate',
    illustration: 'jowar-bhakri',
  },
  {
    id: 'masale-bhaat',
    name: 'Masale bhaat',
    category: 'breads-rice',
    isVeg: true,
    price: 360,
    description:
      'Heirloom Indrayani rice steamed with ivy gourd, roasted cashews, goda masala, grated fresh coconut, and warm ghee.',
    imageAlt:
      'Spiced Maharashtrian masale bhaat garnished with grated fresh coconut, cashews, and coriander',
    illustration: 'masale-bhaat',
  },
  {
    id: 'varan-bhaat',
    name: 'Varan bhaat & toop',
    category: 'breads-rice',
    isVeg: true,
    price: 260,
    description:
      'Soft fragrant Indrayani rice served with silky tur dal, a squeeze of fresh lime, and a generous spoon of cultured ghee.',
    imageAlt:
      'Steamed Indrayani rice poured with golden varan dal, clarified butter, and a wedge of lime',
    illustration: 'varan-bhaat',
  },

  // Sweets
  {
    id: 'ukadiche-modak',
    name: 'Ukadiche modak',
    category: 'sweets',
    isVeg: true,
    price: 290,
    description:
      'Hand-pleated steamed rice-flour dumplings filled with freshly scraped coconut, organic jaggery, and green cardamom, finished with saffron ghee.',
    image: '/src/assets/images/menu_ukadiche_modak_1796484479153.jpg',
    imageAlt:
      'Five steamed hand-pleated ukadiche modak dumplings on a banana leaf drizzled with golden saffron ghee',
    illustration: 'ukadiche-modak',
  },
  {
    id: 'puran-poli',
    name: 'Puran poli',
    category: 'sweets',
    isVeg: true,
    price: 240,
    description:
      'Delicate whole-wheat flatbread filled with nutmeg-scented sweet chana dal and Kolhapur jaggery, served with warm saffron milk.',
    imageAlt:
      'Golden griddle-toasted puran poli brushed with ghee beside a brass bowl of saffron milk',
    illustration: 'puran-poli',
  },
  {
    id: 'kesar-shrikhand',
    name: 'Kesar shrikhand',
    category: 'sweets',
    isVeg: true,
    price: 210,
    description:
      'Overnight muslin-hung yogurt whipped velvety with Kashmiri saffron infusion, crushed cardamom, and roasted pistachios.',
    imageAlt:
      'Saffron-tinted shrikhand served in an earthen matka bowl topped with slivered pistachios',
    illustration: 'shrikhand',
  },
  {
    id: 'sitaphal-basundi',
    name: 'Sitaphal basundi',
    category: 'sweets',
    isVeg: true,
    price: 250,
    description:
      'Full-cream milk reduced gently for four hours with nutmeg, toasted charoli seeds, and seasonal Purandar custard apple.',
    imageAlt:
      'Slow-reduced milk basundi finished with toasted charoli seeds and nutmeg',
    illustration: 'basundi',
  },
];
