import {
  UserProfile,
  Store,
  VehicleOption,
  ServiceCategory,
  ServiceProvider,
  WalletTransaction,
  AppNotification,
  AdminKPI,
  AdminUserRecord,
  SystemHealthMetric,
  AuditLogEntry,
  SupportTicket,
} from '@/types';

export const INITIAL_USER: UserProfile = {
  id: 'usr_enterprise_8901',
  name: 'Alexander Chen',
  email: 'alex.chen@vanguard-tech.io',
  phone: '+1 (415) 890-2341',
  avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80',
  kycStatus: 'VERIFIED',
  kycSubmittedDate: '2026-08-10',
  kycDocType: 'Passport',
  kycDocNumber: 'P892348109',
  walletBalance: 1485.50,
  rewardPoints: 3240,
  cashbackBalance: 48.20,
  savedAddresses: [
    {
      id: 'addr_1',
      title: 'Headquarters & Studio',
      tag: 'work',
      addressLine: '500 Howard Street, Suite 1400',
      city: 'San Francisco, CA',
      postalCode: '94105',
      isDefault: true,
    },
    {
      id: 'addr_2',
      title: 'Residential Loft',
      tag: 'home',
      addressLine: '2200 Pacific Avenue, Apt 4B',
      city: 'San Francisco, CA',
      postalCode: '94115',
      isDefault: false,
    },
    {
      id: 'addr_3',
      title: 'Tech Campus West',
      tag: 'other',
      addressLine: '1600 Amphitheatre Pkwy',
      city: 'Mountain View, CA',
      postalCode: '94043',
      isDefault: false,
    }
  ],
  paymentMethods: [
    {
      id: 'pay_wallet',
      type: 'wallet',
      isDefault: true,
    },
    {
      id: 'pay_card_1',
      type: 'card',
      cardBrand: 'visa',
      last4: '4242',
      expiry: '09/28',
      isDefault: false,
    },
    {
      id: 'pay_card_2',
      type: 'card',
      cardBrand: 'mastercard',
      last4: '8819',
      expiry: '12/29',
      isDefault: false,
    },
    {
      id: 'pay_apple',
      type: 'apple_pay',
      isDefault: false,
    }
  ],
  twoFactorEnabled: true,
  biometricEnabled: true,
  activeSessions: [
    {
      id: 'sess_1',
      device: 'Apple iPhone 16 Pro Max',
      browser: 'N1 Super App iOS 4.2.0',
      ip: '192.88.99.12',
      location: 'San Francisco, CA',
      lastActive: 'Active Now',
      isCurrent: true,
    },
    {
      id: 'sess_2',
      device: 'MacBook Pro M3 Max 16"',
      browser: 'Google Chrome 128.0',
      ip: '192.88.99.12',
      location: 'San Francisco, CA',
      lastActive: '2 hours ago',
      isCurrent: false,
    }
  ],
  privacyConsent: {
    marketing: true,
    analytics: true,
    location: true,
    pushNotifications: true,
  }
};

export const STORES_DATA: Store[] = [
  {
    id: 'store_1',
    name: 'Artisan Burger Lab & Co.',
    category: 'food',
    subCategory: 'Gourmet Burgers • Craft Fries',
    rating: 4.9,
    reviewsCount: 1420,
    deliveryTime: '20-30 min',
    deliveryFee: 1.99,
    minOrder: 15.00,
    isOpen: true,
    isFeatured: true,
    bannerImage: 'https://images.unsplash.com/photo-1550547660-d9450f859349?w=800&auto=format&fit=crop&q=80',
    logoImage: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=150&auto=format&fit=crop&q=80',
    address: '428 Mission St, Financial District',
    distance: '1.2 km',
    tags: ['Best Seller', 'Wagyu Beef', 'Fast Delivery'],
    menuCategories: ['Signature Burgers', 'Artisan Sides', 'Shakes & Beverages'],
    items: [
      {
        id: 'prod_101',
        storeId: 'store_1',
        name: 'The Truffle Wagyu Smash',
        description: 'Double 100% Miyazaki Wagyu smash patties, black truffle aioli, aged Gruyère, caramelized shallots on toasted brioche.',
        price: 18.50,
        originalPrice: 21.00,
        image: 'https://images.unsplash.com/photo-1586190848861-99aa4a171e90?w=600&auto=format&fit=crop&q=80',
        category: 'Signature Burgers',
        rating: 4.95,
        isVegetarian: false,
        inStock: true,
        options: [
          {
            name: 'Patty Doneness',
            required: true,
            choices: [
              { name: 'Juicy Medium (Chef Recommended)', extraPrice: 0 },
              { name: 'Medium Well', extraPrice: 0 },
              { name: 'Well Done', extraPrice: 0 },
            ]
          },
          {
            name: 'Bun Style',
            required: true,
            choices: [
              { name: 'Golden Brioche Bun', extraPrice: 0 },
              { name: 'Gluten-Free Seeded Bun', extraPrice: 1.50 },
              { name: 'Lettuce Wrap (Keto)', extraPrice: 0 },
            ]
          }
        ],
        addOns: [
          { id: 'add_1', name: 'Applewood Smoked Bacon', price: 2.50 },
          { id: 'add_2', name: 'Extra Melted Gruyère Cheese', price: 1.75 },
          { id: 'add_3', name: 'Truffle Aioli Dip (50ml)', price: 1.25 },
        ]
      },
      {
        id: 'prod_102',
        storeId: 'store_1',
        name: 'Smoked Jalapeño & Cheddar Burger',
        description: 'Single Angus beef patty, roasted jalapeño relish, aged smoked cheddar, house barbecue drizzle.',
        price: 15.00,
        image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=600&auto=format&fit=crop&q=80',
        category: 'Signature Burgers',
        rating: 4.8,
        isSpicy: true,
        inStock: true,
        addOns: [
          { id: 'add_4', name: 'Double Patty Upgrade', price: 4.00 },
          { id: 'add_5', name: 'Crispy Onion Rings On Top', price: 1.50 }
        ]
      },
      {
        id: 'prod_103',
        storeId: 'store_1',
        name: 'Parmesan & Truffle Herb Fries',
        description: 'Hand-cut Yukon gold potatoes, white truffle oil, freshly grated 24-month Parmigiano-Reggiano, and rosemary parsley salt.',
        price: 7.50,
        image: 'https://images.unsplash.com/photo-1576107232684-1279f3908594?w=600&auto=format&fit=crop&q=80',
        category: 'Artisan Sides',
        rating: 4.9,
        isVegetarian: true,
        inStock: true
      },
      {
        id: 'prod_104',
        storeId: 'store_1',
        name: 'Madagascar Bourbon Vanilla Shake',
        description: 'Slow-churned organic vanilla bean ice cream, whole milk, whipped cream, and shaved white chocolate.',
        price: 6.75,
        image: 'https://images.unsplash.com/photo-1572490122747-3968b75cc699?w=600&auto=format&fit=crop&q=80',
        category: 'Shakes & Beverages',
        rating: 4.85,
        isVegetarian: true,
        inStock: true
      }
    ]
  },
  {
    id: 'store_2',
    name: 'GreenHarvest Organic Superstore',
    category: 'grocery',
    subCategory: 'Farm-Fresh Produce • Organic Dairy',
    rating: 4.92,
    reviewsCount: 2310,
    deliveryTime: '15-25 min',
    deliveryFee: 0.99,
    minOrder: 20.00,
    isOpen: true,
    isFeatured: true,
    bannerImage: 'https://images.unsplash.com/photo-1542838132-92c53300491e?w=800&auto=format&fit=crop&q=80',
    logoImage: 'https://images.unsplash.com/photo-1610348725531-843dff563e2c?w=150&auto=format&fit=crop&q=80',
    address: '888 Brannan St, SOMA',
    distance: '0.8 km',
    tags: ['Certified Organic', 'Zero Emission Delivery', 'Top Rated'],
    menuCategories: ['Fresh Fruits & Greens', 'Dairy & Plant Milk', 'Pantry & Essentials'],
    items: [
      {
        id: 'prod_201',
        storeId: 'store_2',
        name: 'Organic Hass Avocados (Pack of 4)',
        description: 'Hand-selected, ripe & ready-to-eat California organic avocados with rich, creamy texture.',
        price: 5.99,
        originalPrice: 7.50,
        image: 'https://images.unsplash.com/photo-1523049673857-eb18f1d7b578?w=600&auto=format&fit=crop&q=80',
        category: 'Fresh Fruits & Greens',
        rating: 4.9,
        isVegetarian: true,
        inStock: true
      },
      {
        id: 'prod_202',
        storeId: 'store_2',
        name: 'Organic Wild Mountain Blueberries (300g)',
        description: 'Antioxidant-rich fresh organic blueberries packed with crisp, sweet flavor.',
        price: 4.75,
        image: 'https://images.unsplash.com/photo-1498557850523-fd3d118b962e?w=600&auto=format&fit=crop&q=80',
        category: 'Fresh Fruits & Greens',
        rating: 4.95,
        isVegetarian: true,
        inStock: true
      },
      {
        id: 'prod_203',
        storeId: 'store_2',
        name: 'Barista Organic Oat Milk (1 Litre)',
        description: 'Creamy plant-based oat beverage specially formulated for micro-foam coffee lattes and smoothies.',
        price: 3.99,
        image: 'https://images.unsplash.com/photo-1550583724-b2692b85b150?w=600&auto=format&fit=crop&q=80',
        category: 'Dairy & Plant Milk',
        rating: 4.88,
        isVegetarian: true,
        inStock: true
      }
    ]
  },
  {
    id: 'store_3',
    name: 'Tokyo Zen Sushi & Omakase',
    category: 'food',
    subCategory: 'Japanese • Fresh Sashimi • Bento',
    rating: 4.96,
    reviewsCount: 3100,
    deliveryTime: '25-35 min',
    deliveryFee: 2.49,
    minOrder: 25.00,
    isOpen: true,
    isFeatured: true,
    bannerImage: 'https://images.unsplash.com/photo-1579871494447-9811cf80d66c?w=800&auto=format&fit=crop&q=80',
    logoImage: 'https://images.unsplash.com/photo-1611143669185-af224c5e3252?w=150&auto=format&fit=crop&q=80',
    address: '150 Post St, Union Square',
    distance: '1.8 km',
    tags: ['Michelin Recommended', 'Wild Caught', 'Eco Packaging'],
    menuCategories: ['Omakase Nigiri', 'Signature Rolls', 'Sashimi Platters'],
    items: [
      {
        id: 'prod_301',
        storeId: 'store_3',
        name: 'Premium Omakase Nigiri Box (10 pcs)',
        description: 'Chef selection of Otoro (bluefin tuna belly), King Salmon, Hokkaido Scallop, Sea Urchin (Uni), and Yellowtail with nikiri glaze.',
        price: 36.00,
        originalPrice: 42.00,
        image: 'https://images.unsplash.com/photo-1579871494447-9811cf80d66c?w=600&auto=format&fit=crop&q=80',
        category: 'Omakase Nigiri',
        rating: 4.98,
        inStock: true,
        addOns: [
          { id: 'add_301', name: 'Fresh Grated Shizuoka Wasabi', price: 2.00 },
          { id: 'add_302', name: 'Organic Red Miso Soup', price: 3.50 }
        ]
      },
      {
        id: 'prod_302',
        storeId: 'store_3',
        name: 'Dragon King Truffle Roll',
        description: 'Tempura prawn, avocado, topped with torched unagi, truffle caviar, and unagi glaze.',
        price: 19.50,
        image: 'https://images.unsplash.com/photo-1611143669185-af224c5e3252?w=600&auto=format&fit=crop&q=80',
        category: 'Signature Rolls',
        rating: 4.9,
        inStock: true
      }
    ]
  },
  {
    id: 'store_4',
    name: 'MedExpress 24/7 Pharmacy',
    category: 'pharmacy',
    subCategory: 'Prescriptions • Wellness & Supplements',
    rating: 4.88,
    reviewsCount: 890,
    deliveryTime: '15-20 min',
    deliveryFee: 1.49,
    minOrder: 10.00,
    isOpen: true,
    isFeatured: false,
    bannerImage: 'https://images.unsplash.com/photo-1587854692152-cbe660dbde88?w=800&auto=format&fit=crop&q=80',
    logoImage: 'https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=150&auto=format&fit=crop&q=80',
    address: '740 Market St, Financial District',
    distance: '0.6 km',
    tags: ['Licensed Pharmacist', 'Express 15m', 'Confidential Packaging'],
    menuCategories: ['Pain & Fever', 'Immune & Vitamins', 'First Aid'],
    items: [
      {
        id: 'prod_401',
        storeId: 'store_4',
        name: 'Ultra Vitamin C 1000mg + Zinc (90 Capsules)',
        description: 'Immunity defense booster with bioflavonoids for sustained cellular protection.',
        price: 14.99,
        image: 'https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?w=600&auto=format&fit=crop&q=80',
        category: 'Immune & Vitamins',
        rating: 4.9,
        inStock: true
      },
      {
        id: 'prod_402',
        storeId: 'store_4',
        name: 'Rapid Relief Hydrocolloid First Aid Kit',
        description: 'Hospital grade sterile bandages, antiseptic wipes, burn gel, and medical shears in waterproof pouch.',
        price: 18.50,
        image: 'https://images.unsplash.com/photo-1603398938378-e54eab446dde?w=600&auto=format&fit=crop&q=80',
        category: 'First Aid',
        rating: 4.85,
        inStock: true
      }
    ]
  },
  {
    id: 'store_5',
    name: 'TechHaven Official Store',
    category: 'shopping',
    subCategory: 'Audio • Smart Accessories • Chargers',
    rating: 4.91,
    reviewsCount: 1670,
    deliveryTime: '30-45 min',
    deliveryFee: 0.00,
    minOrder: 30.00,
    isOpen: true,
    isFeatured: true,
    bannerImage: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800&auto=format&fit=crop&q=80',
    logoImage: 'https://images.unsplash.com/photo-1546868871-7041f2a55e12?w=150&auto=format&fit=crop&q=80',
    address: '845 Market St, Westfield Hub',
    distance: '1.5 km',
    tags: ['Official Warranty', 'Same Day Delivery', 'Authentic Gear'],
    menuCategories: ['Wireless Audio', 'Cables & Power', 'Smart Wearables'],
    items: [
      {
        id: 'prod_501',
        storeId: 'store_5',
        name: 'Pro ANC Wireless Noise-Cancelling Headphones',
        description: 'Adaptive active noise cancellation, 40-hour battery life, high-res spatial audio, and memory foam ear cushions.',
        price: 199.00,
        originalPrice: 249.00,
        image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600&auto=format&fit=crop&q=80',
        category: 'Wireless Audio',
        rating: 4.94,
        inStock: true,
        options: [
          {
            name: 'Color Finish',
            required: true,
            choices: [
              { name: 'Matte Obsidian Black', extraPrice: 0 },
              { name: 'Titanium Silver', extraPrice: 0 },
              { name: 'Midnight Navy', extraPrice: 5.00 }
            ]
          }
        ]
      },
      {
        id: 'prod_502',
        storeId: 'store_5',
        name: 'GaN 100W Fast Multi-Port Charger Hub',
        description: 'Compact ultra-fast charging with 3x USB-C Power Delivery and 1x USB-A ports for laptop and phone simultaneous charge.',
        price: 49.99,
        image: 'https://images.unsplash.com/photo-1583863788434-e58a36330cf0?w=600&auto=format&fit=crop&q=80',
        category: 'Cables & Power',
        rating: 4.88,
        inStock: true
      }
    ]
  },
  {
    id: 'store_6',
    name: 'Bella Italia Trattoria & Pizzeria',
    category: 'food',
    subCategory: 'Woodfired Pizza • Handmade Pasta',
    rating: 4.89,
    reviewsCount: 1980,
    deliveryTime: '25-35 min',
    deliveryFee: 2.10,
    minOrder: 18.00,
    isOpen: true,
    isFeatured: false,
    bannerImage: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?w=800&auto=format&fit=crop&q=80',
    logoImage: 'https://images.unsplash.com/photo-1574894709920-11b28e7367e3?w=150&auto=format&fit=crop&q=80',
    address: '600 Columbus Ave, North Beach',
    distance: '2.1 km',
    tags: ['Wood Fired', 'Imported Flour', 'Authentic'],
    menuCategories: ['Artisan Pizza', 'Fresh Pasta', 'Dolci'],
    items: [
      {
        id: 'prod_601',
        storeId: 'store_6',
        name: 'Bufalina Margherita D.O.P.',
        description: 'San Marzano tomatoes, fresh Buffalo mozzarella from Campania, fresh basil, extra virgin olive oil.',
        price: 17.00,
        image: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?w=600&auto=format&fit=crop&q=80',
        category: 'Artisan Pizza',
        rating: 4.92,
        isVegetarian: true,
        inStock: true
      },
      {
        id: 'prod_602',
        storeId: 'store_6',
        name: 'Truffle & Porcini Tagliatelle',
        description: 'Handmade egg tagliatelle ribbons, wild porcini mushrooms, black truffle butter, and aged Pecorino Romano.',
        price: 21.50,
        image: 'https://images.unsplash.com/photo-1621996346565-e3d5d6281048?w=600&auto=format&fit=crop&q=80',
        category: 'Fresh Pasta',
        rating: 4.95,
        isVegetarian: true,
        inStock: true
      }
    ]
  }
];

export const VEHICLE_OPTIONS: VehicleOption[] = [
  {
    id: 'veh_economy',
    name: 'N1 Economy',
    category: 'economy',
    capacity: 4,
    eta: '3 min away',
    price: 14.50,
    baseFare: 3.50,
    description: 'Affordable, reliable everyday rides with vetted drivers.',
    image: 'https://images.unsplash.com/photo-1549399542-7e3f8b79c341?w=200&auto=format&fit=crop&q=80',
  },
  {
    id: 'veh_comfort',
    name: 'N1 Comfort',
    category: 'comfort',
    capacity: 4,
    eta: '4 min away',
    price: 21.80,
    baseFare: 5.00,
    description: 'Spacious legroom, newer vehicles, top-rated professional drivers.',
    image: 'https://images.unsplash.com/photo-1552519507-da3b142c6e3d?w=200&auto=format&fit=crop&q=80',
    surgeMultiplier: 1.0,
  },
  {
    id: 'veh_green',
    name: 'N1 Eco Green',
    category: 'green',
    capacity: 4,
    eta: '5 min away',
    price: 17.90,
    baseFare: 4.00,
    description: '100% Electric vehicles (Tesla, Ioniq, Polestar) for zero-emission travel.',
    image: 'https://images.unsplash.com/photo-1563720223185-11003d516935?w=200&auto=format&fit=crop&q=80',
  },
  {
    id: 'veh_premium',
    name: 'N1 Executive Black',
    category: 'premium',
    capacity: 4,
    eta: '6 min away',
    price: 36.50,
    baseFare: 9.00,
    description: 'Luxury sedans (Mercedes E-Class, BMW 5) with executive amenities.',
    image: 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=200&auto=format&fit=crop&q=80',
  },
  {
    id: 'veh_bike',
    name: 'N1 Express Bike',
    category: 'bike',
    capacity: 1,
    eta: '2 min away',
    price: 7.90,
    baseFare: 2.00,
    description: 'Fastest transit through dense city traffic. Helmet provided.',
    image: 'https://images.unsplash.com/photo-1558981403-c5f9899a28bc?w=200&auto=format&fit=crop&q=80',
  }
];

export const POPULAR_DESTINATIONS = [
  { name: 'San Francisco International Airport (SFO)', subtitle: 'Terminals 1-3 & International Departures', coords: [37.6213, -122.3790] as [number, number], distance: '18.4 km', icon: 'plane' },
  { name: 'Salesforce Tower & Transit Center', subtitle: '415 Mission St, Financial District', coords: [37.7897, -122.3972] as [number, number], distance: '1.2 km', icon: 'building' },
  { name: 'Chase Center Arena', subtitle: '1 Warriors Way, Mission Bay', coords: [37.7680, -122.3877] as [number, number], distance: '3.6 km', icon: 'map-pin' },
  { name: 'Ferry Building & Embarcadero Promenade', subtitle: '1 Ferry Building, The Embarcadero', coords: [37.7955, -122.3937] as [number, number], distance: '2.0 km', icon: 'navigation' },
  { name: 'Palace of Fine Arts', subtitle: '3301 Lyon St, Marina District', coords: [37.8029, -122.4484] as [number, number], distance: '5.8 km', icon: 'compass' },
];

export const SERVICE_CATEGORIES: ServiceCategory[] = [
  {
    id: 'cat_ac',
    name: 'AC & Climate Control',
    iconName: 'wind',
    description: 'Expert HVAC maintenance, gas recharge, and filter sanitization.',
    startingPrice: 49,
    popularCount: 1420,
    image: 'https://images.unsplash.com/photo-1621905251189-08b45d6a269e?w=400&auto=format&fit=crop&q=80'
  },
  {
    id: 'cat_plumbing',
    name: 'Plumbing Masters',
    iconName: 'droplet',
    description: 'Leak fixes, pipe replacements, water heaters, and drain unclogging.',
    startingPrice: 39,
    popularCount: 2180,
    image: 'https://images.unsplash.com/photo-1581578731548-c64695cc6952?w=400&auto=format&fit=crop&q=80'
  },
  {
    id: 'cat_electrical',
    name: 'Electrical & Smart Home',
    iconName: 'zap',
    description: 'Certified electricians for wiring, breaker panels, EV chargers & smart devices.',
    startingPrice: 45,
    popularCount: 1890,
    image: 'https://images.unsplash.com/photo-1621905252507-b35492cc74b4?w=400&auto=format&fit=crop&q=80'
  },
  {
    id: 'cat_cleaning',
    name: 'Deep Cleaning & Maid',
    iconName: 'sparkles',
    description: 'Eco-friendly whole-home deep cleaning, carpet shampoo, and sanitization.',
    startingPrice: 59,
    popularCount: 3450,
    image: 'https://images.unsplash.com/photo-1581578731548-c64695cc6952?w=400&auto=format&fit=crop&q=80'
  },
  {
    id: 'cat_appliance',
    name: 'Appliance Repair',
    iconName: 'wrench',
    description: 'Fast diagnostics & repair for refrigerators, washers, dryers & ovens.',
    startingPrice: 42,
    popularCount: 1120,
    image: 'https://images.unsplash.com/photo-1585338107529-13afc5f02586?w=400&auto=format&fit=crop&q=80'
  },
  {
    id: 'cat_painting',
    name: 'Painting & Restoration',
    iconName: 'palette',
    description: 'Interior & exterior precision painting with premium zero-VOC coats.',
    startingPrice: 85,
    popularCount: 680,
    image: 'https://images.unsplash.com/photo-1589939705384-5185137a7f0f?w=400&auto=format&fit=crop&q=80'
  },
  {
    id: 'cat_handyman',
    name: 'Handyman Express',
    iconName: 'hammer',
    description: 'Furniture assembly, TV mounting, door/lock fixes, and home repairs.',
    startingPrice: 35,
    popularCount: 2900,
    image: 'https://images.unsplash.com/photo-1505798577917-a65157d3320a?w=400&auto=format&fit=crop&q=80'
  },
  {
    id: 'cat_beauty',
    name: 'Wellness & Grooming',
    iconName: 'heart',
    description: 'At-home professional salon, massage therapy, and barber services.',
    startingPrice: 50,
    popularCount: 1540,
    image: 'https://images.unsplash.com/photo-1560750588-73207b1ef5b8?w=400&auto=format&fit=crop&q=80'
  },
  {
    id: 'cat_it',
    name: 'IT & Smart Office',
    iconName: 'cpu',
    description: 'Mesh Wi-Fi setup, workstation cable management & cybersecurity audit.',
    startingPrice: 65,
    popularCount: 820,
    image: 'https://images.unsplash.com/photo-1544717305-2782549b5136?w=400&auto=format&fit=crop&q=80'
  }
];

export const SERVICE_PROVIDERS: ServiceProvider[] = [
  {
    id: 'prov_1',
    name: 'Marcus Vance',
    companyName: 'Vance Precision HVAC & Climate Systems',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80',
    rating: 4.97,
    reviewCount: 380,
    experienceYears: 12,
    verified: true,
    category: 'cat_ac',
    hourlyRate: 65,
    bio: 'EPA Certified Master HVAC technician with 12+ years specializing in residential and light commercial multi-split, heat pump, and central AC systems.',
    badges: ['EPA Certified', 'Bonded & Insured $2M', 'Background Checked', 'Top Performer'],
    servicesOffered: [
      {
        id: 'srv_101',
        title: 'Full AC Comprehensive Tune-Up & Deep Clean',
        duration: '90 mins',
        price: 79,
        description: 'Complete inspection of coils, refrigerant pressure test, microbial blower wash, condensate line flush, and thermostat calibration.'
      },
      {
        id: 'srv_102',
        title: 'Refrigerant Leak Detection & Top-Up',
        duration: '60 mins',
        price: 110,
        description: 'Electronic acoustic sniff check, leak sealing, and factory-spec Freon / R410A recharge.'
      },
      {
        id: 'srv_103',
        title: 'Smart Thermostat Installation & Setup',
        duration: '45 mins',
        price: 49,
        description: 'Professional mounting and wire configuration for Nest, Ecobee, or Honeywell smart thermostats.'
      }
    ],
    reviews: [
      {
        userName: 'David Sterling',
        rating: 5,
        comment: 'Marcus arrived on time, wore shoe covers, diagnosed our AC unit cooling drop within 10 minutes and had it blowing ice-cold air in under an hour. Outstanding!',
        date: '3 days ago'
      },
      {
        userName: 'Elena Rostova',
        rating: 5,
        comment: 'Incredible professional. Clean, transparent pricing, and showed me before/after photos of the sanitized evaporator coils.',
        date: '1 week ago'
      }
    ]
  },
  {
    id: 'prov_2',
    name: 'Elena Ramos',
    companyName: 'Ramos Master Plumbing & Hydro Works',
    avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=150&auto=format&fit=crop&q=80',
    rating: 4.95,
    reviewCount: 520,
    experienceYears: 9,
    verified: true,
    category: 'cat_plumbing',
    hourlyRate: 60,
    bio: 'Licensed Master Plumber specializing in emergency leak resolutions, smart water filtration systems, and tankless water heaters.',
    badges: ['State Licensed #PL-9921', 'Insured', '100% Satisfaction Guarantee'],
    servicesOffered: [
      {
        id: 'srv_201',
        title: 'Hydro-Jet Emergency Drain Unclogging',
        duration: '60 mins',
        price: 85,
        description: 'High-pressure water jetting to clear heavy kitchen, bathroom or main sewer line blockages.'
      },
      {
        id: 'srv_202',
        title: 'Faucet, Fixture & Toilet Leak Repair',
        duration: '45 mins',
        price: 55,
        description: 'Valve cartridge replacement, seal tightening, wax ring inspection, and drip elimination.'
      }
    ],
    reviews: [
      {
        userName: 'Jonathan Pierce',
        rating: 5,
        comment: 'Elena saved our hardwood floor from a major under-sink pipe rupture. Fast response and flawless craft.',
        date: '5 days ago'
      }
    ]
  },
  {
    id: 'prov_3',
    name: 'Liam Gallagher',
    companyName: 'Apex Spark Electric & Smart Living',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&auto=format&fit=crop&q=80',
    rating: 4.99,
    reviewCount: 410,
    experienceYears: 14,
    verified: true,
    category: 'cat_electrical',
    hourlyRate: 75,
    bio: 'Union certified master electrician specializing in home EV charging stations, modern recessed lighting, and safety breaker panel upgrades.',
    badges: ['Master Electrician', 'Tesla Certified EV Installer', 'Insured $3M'],
    servicesOffered: [
      {
        id: 'srv_301',
        title: 'Level 2 EV Home Charger Installation',
        duration: '120 mins',
        price: 180,
        description: 'Dedicated 240V 50A breaker install, heavy-gauge conduit run, and wallbox testing.'
      },
      {
        id: 'srv_302',
        title: 'Smart Chandelier & Designer Fixture Hanging',
        duration: '60 mins',
        price: 70,
        description: 'Reinforced junction box installation and safe balancing for ceiling lighting.'
      }
    ],
    reviews: [
      {
        userName: 'Sarah Jenkins',
        rating: 5,
        comment: 'Installed our Tesla wall connector seamlessly with concealed conduit. Highly recommended!',
        date: '2 weeks ago'
      }
    ]
  },
  {
    id: 'prov_4',
    name: 'Clara Dupont',
    companyName: 'LuxeShine Eco Deep Cleaners',
    avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150&auto=format&fit=crop&q=80',
    rating: 4.96,
    reviewCount: 680,
    experienceYears: 7,
    verified: true,
    category: 'cat_cleaning',
    hourlyRate: 50,
    bio: 'Providing 5-star hotel grade deep cleaning with non-toxic, pet-safe, biodegradable plant-based formulas and HEPA micro-filtration vacuums.',
    badges: ['Eco-Certified', 'Bonded Team', 'Hospitality Grade'],
    servicesOffered: [
      {
        id: 'srv_401',
        title: 'Complete 3-Bedroom Residential Deep Clean',
        duration: '180 mins',
        price: 135,
        description: 'Baseboards, inside ovens/microwaves, window sills, bathroom descaling, steam mopping.'
      },
      {
        id: 'srv_402',
        title: 'Move-In / Move-Out Sanitize Package',
        duration: '240 mins',
        price: 175,
        description: 'Thorough sanitization of all interior cabinetry, appliances, grout lines, and closets.'
      }
    ],
    reviews: [
      {
        userName: 'Michael Zhang',
        rating: 5,
        comment: 'House smells amazing, not a single speck of dust left anywhere. Will book bi-weekly from now on.',
        date: '4 days ago'
      }
    ]
  }
];

export const INITIAL_TRANSACTIONS: WalletTransaction[] = [
  {
    id: 'txn_9012',
    title: 'Artisan Burger Lab & Co.',
    category: 'food',
    type: 'debit',
    amount: 32.74,
    fee: 0.00,
    timestamp: 'Today, 1:15 PM',
    status: 'completed',
    referenceId: 'ORD-98234-SF',
    recipientOrMerchant: 'Artisan Burger Lab',
    paymentSource: 'N1 Unified Balance'
  },
  {
    id: 'txn_9011',
    title: 'N1 Executive Ride Trip',
    category: 'ride',
    type: 'debit',
    amount: 36.50,
    fee: 0.00,
    timestamp: 'Yesterday, 6:45 PM',
    status: 'completed',
    referenceId: 'RIDE-77812-DM',
    recipientOrMerchant: 'DriveMond Mobility',
    paymentSource: 'N1 Unified Balance'
  },
  {
    id: 'txn_9010',
    title: 'Top-Up via Apple Pay',
    category: 'deposit',
    type: 'credit',
    amount: 250.00,
    fee: 0.00,
    timestamp: 'Aug 16, 2026, 10:20 AM',
    status: 'completed',
    referenceId: 'DEP-55129-AP',
    recipientOrMerchant: 'Chase Checking (••4242)',
    paymentSource: 'Apple Pay Instant'
  },
  {
    id: 'txn_9009',
    title: 'Cashback Reward (5% Super Promo)',
    category: 'cashback',
    type: 'credit',
    amount: 8.50,
    fee: 0.00,
    timestamp: 'Aug 15, 2026, 8:12 PM',
    status: 'completed',
    referenceId: 'CBK-10293-N1',
    recipientOrMerchant: 'N1 Rewards Ecosystem',
    paymentSource: 'Loyalty Tier Gold'
  },
  {
    id: 'txn_9008',
    title: 'Home HVAC Maintenance Service',
    category: 'service',
    type: 'debit',
    amount: 79.00,
    fee: 0.00,
    timestamp: 'Aug 14, 2026, 3:30 PM',
    status: 'completed',
    referenceId: 'SRV-44912-DM',
    recipientOrMerchant: 'Vance Precision HVAC',
    paymentSource: 'N1 Unified Balance'
  },
  {
    id: 'txn_9007',
    title: 'P2P Transfer to Sophia Taylor',
    category: 'transfer',
    type: 'debit',
    amount: 45.00,
    fee: 0.00,
    timestamp: 'Aug 12, 2026, 11:05 AM',
    status: 'completed',
    referenceId: 'P2P-88310-TX',
    recipientOrMerchant: 'sophia.taylor@tech.com',
    paymentSource: 'N1 Unified Balance'
  }
];

export const INITIAL_NOTIFICATIONS: AppNotification[] = [
  {
    id: 'notif_1',
    category: 'orders',
    title: 'Order En Route 🛵',
    message: 'Your gourmet order from Artisan Burger Lab is picked up by Rider Carlos (Yamaha NMAX). ETA 12 mins.',
    timestamp: '10 min ago',
    isRead: false,
    iconType: 'truck'
  },
  {
    id: 'notif_2',
    category: 'rides',
    title: 'Ride Confirmed 🚗',
    message: 'Driver Michael (Tesla Model Y - 8XYZ90) is 3 minutes away from 500 Howard Street.',
    timestamp: '1 hour ago',
    isRead: false,
    iconType: 'car'
  },
  {
    id: 'notif_3',
    category: 'wallet',
    title: 'Wallet Funded ($250.00) 💳',
    message: 'Instant top-up of $250.00 via Apple Pay was successfully deposited to your 6Cash wallet.',
    timestamp: '2 hours ago',
    isRead: true,
    iconType: 'wallet'
  },
  {
    id: 'notif_4',
    category: 'security',
    title: 'KYC Verification Approved ✅',
    message: 'Congratulations! Your Tier-3 Enterprise Identity Verification (Passport) has been verified with 100% compliance score.',
    timestamp: '1 day ago',
    isRead: true,
    iconType: 'shield-check'
  },
  {
    id: 'notif_5',
    category: 'offers',
    title: 'Exclusive Gold VIP Offer 🔥',
    message: 'Enjoy 20% off all gourmet restaurants and zero delivery fees this weekend with code N1SUPER.',
    timestamp: '2 days ago',
    isRead: true,
    iconType: 'tag'
  }
];

// Admin KPI and Telemetry Mock Data
export const ADMIN_KPIS: AdminKPI = {
  totalUsers: 148920,
  activeUsersToday: 32410,
  ordersToday: 8940,
  ridesToday: 12650,
  serviceBookingsToday: 1420,
  gmvToday: 489210.50,
  totalRevenue: 68490.20,
  walletVolume: 924500.00,
  conversionRate: 6.8,
  disputeCount: 14
};

export const ADMIN_USERS_LIST: AdminUserRecord[] = [
  {
    id: 'usr_8901',
    name: 'Alexander Chen',
    email: 'alex.chen@vanguard-tech.io',
    phone: '+1 (415) 890-2341',
    kycStatus: 'VERIFIED',
    walletBalance: 1485.50,
    totalOrders: 48,
    totalRides: 82,
    status: 'active',
    joinedDate: '2025-11-12',
    riskScore: 'low',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80'
  },
  {
    id: 'usr_8902',
    name: 'Sarah Jenkins',
    email: 'sarah.j@apexventures.co',
    phone: '+1 (415) 342-9981',
    kycStatus: 'VERIFIED',
    walletBalance: 3210.00,
    totalOrders: 65,
    totalRides: 110,
    status: 'active',
    joinedDate: '2025-10-04',
    riskScore: 'low',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&auto=format&fit=crop&q=80'
  },
  {
    id: 'usr_8903',
    name: 'Marcus Vance',
    email: 'marcus.v@hvacpros.net',
    phone: '+1 (510) 902-1823',
    kycStatus: 'VERIFIED',
    walletBalance: 450.00,
    totalOrders: 12,
    totalRides: 28,
    status: 'active',
    joinedDate: '2026-01-15',
    riskScore: 'low',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80'
  },
  {
    id: 'usr_8904',
    name: 'Devon Brooks',
    email: 'devon.b99@gmail.com',
    phone: '+1 (650) 412-8874',
    kycStatus: 'PENDING',
    walletBalance: 85.00,
    totalOrders: 4,
    totalRides: 9,
    status: 'under_review',
    joinedDate: '2026-08-14',
    riskScore: 'medium',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&auto=format&fit=crop&q=80'
  },
  {
    id: 'usr_8905',
    name: 'Elena Rostova',
    email: 'elena.rostova@synapse.org',
    phone: '+1 (415) 789-4412',
    kycStatus: 'VERIFIED',
    walletBalance: 890.25,
    totalOrders: 31,
    totalRides: 44,
    status: 'active',
    joinedDate: '2026-02-20',
    riskScore: 'low',
    avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=150&auto=format&fit=crop&q=80'
  },
  {
    id: 'usr_8906',
    name: 'Dmitri Volkov',
    email: 'd.volkov.sec@proton.me',
    phone: '+1 (408) 991-3001',
    kycStatus: 'REJECTED',
    walletBalance: 0.00,
    totalOrders: 0,
    totalRides: 1,
    status: 'suspended',
    joinedDate: '2026-08-17',
    riskScore: 'high',
    avatar: 'https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?w=150&auto=format&fit=crop&q=80'
  }
];

export const SYSTEM_HEALTH_METRICS: SystemHealthMetric[] = [
  { service: 'Auth & Identity Gateway (OIDC)', status: 'healthy', latencyMs: 18, uptime: '99.99%', cpuLoad: 24, memoryUsage: 42, errorRate: 0.001 },
  { service: 'Marketplace Engine (6amMart Core)', status: 'healthy', latencyMs: 32, uptime: '99.98%', cpuLoad: 38, memoryUsage: 55, errorRate: 0.004 },
  { service: 'DriveMond Realtime Dispatch & GIS', status: 'healthy', latencyMs: 14, uptime: '99.99%', cpuLoad: 46, memoryUsage: 61, errorRate: 0.002 },
  { service: 'Demandium On-Demand Service Engine', status: 'healthy', latencyMs: 28, uptime: '99.97%', cpuLoad: 22, memoryUsage: 35, errorRate: 0.001 },
  { service: '6Cash Ledger & Vault Core', status: 'healthy', latencyMs: 9, uptime: '100.00%', cpuLoad: 18, memoryUsage: 28, errorRate: 0.000 },
  { service: 'Notification & Webhook Hub', status: 'healthy', latencyMs: 22, uptime: '99.95%', cpuLoad: 15, memoryUsage: 30, errorRate: 0.012 },
];

export const AUDIT_LOGS_DATA: AuditLogEntry[] = [
  {
    id: 'log_9901',
    timestamp: '2026-08-18 09:45:12',
    user: 'Compliance_Officer_03',
    role: 'KYC Officer',
    action: 'APPROVED_IDENTITY_VERIFICATION',
    module: 'KYC & Regulatory',
    ip: '10.240.12.88',
    device: 'Admin Console / Chrome MacOS',
    status: 'success',
    details: 'Approved KYC document Passport #P892348109 for user usr_8901 with 99.4% automated facial match.'
  },
  {
    id: 'log_9902',
    timestamp: '2026-08-18 09:32:04',
    user: 'Automated_WAF_Sentinel',
    role: 'Security System',
    action: 'RATE_LIMIT_IP_BLOCKED',
    module: 'Security & WAF',
    ip: '185.220.101.5',
    device: 'Edge Gateway Cloudflare',
    status: 'warning',
    details: 'Blocked IP after 450 requests/sec burst targeting /api/v1/auth/sms-otp.'
  },
  {
    id: 'log_9903',
    timestamp: '2026-08-18 08:50:45',
    user: 'Super_Admin_Root',
    role: 'Super Admin',
    action: 'DEPLOY_CANARY_RELEASE',
    module: 'CI/CD Ops',
    ip: '10.240.0.1',
    device: 'Terraform Pipeline',
    status: 'success',
    details: 'Promoted microservice release v4.2.1 to 100% production traffic with 0.00% rollback metric.'
  },
  {
    id: 'log_9904',
    timestamp: '2026-08-18 08:15:30',
    user: 'Finance_Controller_01',
    role: 'Finance Admin',
    action: 'SETTLE_MERCHANT_BATCH',
    module: '6Cash Settlements',
    ip: '10.240.8.14',
    device: 'Treasury Dashboard',
    status: 'success',
    details: 'Processed daily merchant batch payout: $248,910.00 across 840 vendors via automated ACH.'
  }
];

export const SUPPORT_TICKETS_DATA: SupportTicket[] = [
  {
    id: 'TCK-8812',
    user: 'Alexander Chen',
    userEmail: 'alex.chen@vanguard-tech.io',
    category: 'order',
    subject: 'Request extra truffle aioli on delivered order',
    status: 'resolved',
    priority: 'low',
    createdAt: 'Today, 8:40 AM',
    messages: [
      { sender: 'user', text: 'Hi, just making sure the restaurant includes the extra truffle dip.', timestamp: '8:40 AM' },
      { sender: 'agent', text: 'Hello Alexander, we contacted the kitchen manager at Artisan Burger Lab and they confirmed your extra dip is packaged safely!', timestamp: '8:42 AM' },
      { sender: 'user', text: 'Perfect, thank you so much!', timestamp: '8:45 AM' }
    ]
  },
  {
    id: 'TCK-8813',
    user: 'Sarah Jenkins',
    userEmail: 'sarah.j@apexventures.co',
    category: 'ride',
    subject: 'Lost item in Executive Black sedan',
    status: 'in_progress',
    priority: 'high',
    createdAt: 'Yesterday, 11:20 PM',
    messages: [
      { sender: 'user', text: 'I may have left a dark blue umbrella in vehicle plate 8XYZ90.', timestamp: '11:20 PM' },
      { sender: 'agent', text: 'We have alerted Driver Michael and he confirmed retrieving your item. He will coordinate return at your default address.', timestamp: '11:28 PM' }
    ]
  },
  {
    id: 'TCK-8814',
    user: 'Devon Brooks',
    userEmail: 'devon.b99@gmail.com',
    category: 'kyc',
    subject: 'Status update on National ID review',
    status: 'open',
    priority: 'medium',
    createdAt: 'Today, 7:15 AM',
    messages: [
      { sender: 'user', text: 'Uploaded my state ID 2 hours ago. When will the wallet withdrawal unlock?', timestamp: '7:15 AM' }
    ]
  }
];
