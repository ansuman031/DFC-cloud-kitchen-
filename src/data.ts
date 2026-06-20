import { FoodItem } from './types';

export const INITIAL_FOOD_ITEMS: FoodItem[] = [
  // 1. MEAL PLANS & THALIS (Veg & Non-Veg)
  {
    id: 'meal-mutton-biryani',
    name: 'Ghar Ki Mutton Biryani',
    description: 'Tender goat mutton cooked with our secret homespice mix and premium long-grain rice, prepared in a traditional clay handi. Absolute bestseller!',
    category: 'Thalis & Daily Meals',
    price: 490,
    rating: 4.9,
    reviewsCount: 212,
    image: 'https://images.unsplash.com/photo-1633945274405-b6c8069047b0?auto=format&fit=crop&q=80&w=600',
    isPopular: true,
    isVegetarian: false
  },
  {
    id: 'meal-mutton-curry',
    name: 'Homestyle Mutton Curry',
    description: 'Freshly prepared tender mutton cooked slowly in our special home spice gravy, just like mother makes it at home.',
    category: 'Thalis & Daily Meals',
    price: 450,
    rating: 4.9,
    reviewsCount: 174,
    image: 'https://images.unsplash.com/photo-1627308595229-7830a5c91f9f?auto=format&fit=crop&q=80&w=600',
    isPopular: true,
    isVegetarian: false
  },
  {
    id: 'meal-01',
    name: 'Veg Thali',
    description: 'A comforting, balanced thali with Dal, Mix Veg, Paneer Curry, steamed Rice, 2 soft Rotis, fresh Salad, Papad, and tangy Pickle.',
    category: 'Thalis & Daily Meals',
    price: 150,
    rating: 4.8,
    reviewsCount: 142,
    image: 'https://images.unsplash.com/photo-1626777552726-4a6b54c97e46?auto=format&fit=crop&q=80&w=600',
    isPopular: true,
    isVegetarian: true
  },
  {
    id: 'meal-02',
    name: 'Non Veg Thali',
    description: 'Protein-rich home meal featuring juicy Chicken Curry, boiled Egg Curry, slow-simmered Dal, steamed Rice, 2 soft Rotis, Salad, Papad, and Pickle.',
    category: 'Thalis & Daily Meals',
    price: 200,
    rating: 4.9,
    reviewsCount: 189,
    image: 'https://images.unsplash.com/photo-1606491956689-2ea866880c84?auto=format&fit=crop&q=80&w=600',
    isPopular: true,
    isVegetarian: false
  },
  {
    id: 'meal-03',
    name: 'DFC Smart Meal',
    description: 'Our most popular lunch combo! Comes with steamed Rice, yellow Dal, seasonal Veg Curry, tender Chicken Curry, and fresh Salad.',
    category: 'Thalis & Daily Meals',
    price: 160,
    rating: 4.9,
    reviewsCount: 234,
    image: 'https://images.unsplash.com/photo-1541832676-9b763b0239ab?auto=format&fit=crop&q=80&w=600',
    isPopular: true,
    isVegetarian: false
  },
  {
    id: 'meal-04',
    name: 'DFC Special Meal',
    description: 'A rich culinary treat featuring premium Chicken Dish/Masala, fragrant Dal Fry, soft Paneer curry / choice Veg item, fresh Salad, and a delicious Sweet/Dessert.',
    category: 'Thalis & Daily Meals',
    price: 199,
    rating: 4.8,
    reviewsCount: 156,
    image: 'https://images.unsplash.com/photo-1546833999-b9f581a1996d?auto=format&fit=crop&q=80&w=600',
    isPopular: false,
    isVegetarian: false
  },
  {
    id: 'meal-05',
    name: 'One Time Daily Meal (Day Time - Rice)',
    description: 'Simple and comforting day meal containing steamed Rice, homestyle Dal, freshly cooked Veg Curry, and fresh Salad.',
    category: 'Thalis & Daily Meals',
    price: 100,
    rating: 4.7,
    reviewsCount: 94,
    image: 'https://images.unsplash.com/photo-1589301760014-d929f3979dbc?auto=format&fit=crop&q=80&w=600',
    isPopular: false,
    isVegetarian: true
  },
  
  // 2. MONTHLY MEAL PLANS
  {
    id: 'monthly-01',
    name: 'Student Meal Plan (Monthly - 1 Time Daily)',
    description: 'Clean, hygienic, and extremely homely single meal delivered daily. Consists of Rice, Dal, Veg Curry/Sabji, and Salad. Perfect for hostellers and bachelors!',
    category: 'Monthly Meal Plans',
    price: 2500,
    rating: 4.9,
    reviewsCount: 88,
    image: 'https://images.unsplash.com/photo-1626777552726-4a6b54c97e46?auto=format&fit=crop&q=80&w=600',
    isPopular: true,
    isVegetarian: true
  },
  {
    id: 'monthly-02',
    name: 'Two Time Meal Plan (Monthly - Rice + Roti/Sabji)',
    description: 'Complete daily nutrition! Day time features steamed Rice, Dal, and Veg Sabji. Night features 2 soft Methi Rotis/Rotis, delicious Sabji, Salad, and occasional Sweets.',
    category: 'Monthly Meal Plans',
    price: 5000,
    rating: 4.9,
    reviewsCount: 112,
    image: 'https://images.unsplash.com/photo-1606491956689-2ea866880c84?auto=format&fit=crop&q=80&w=600',
    isPopular: false,
    isVegetarian: true
  },

  // 3. ADD-ONS / SIDES
  {
    id: 'addon-01',
    name: 'Extra Rice portion',
    description: 'A steaming bowl of extra fluffy long-grain basmati or local rice.',
    category: 'Add-ons & Sides',
    price: 20,
    rating: 4.5,
    reviewsCount: 412,
    image: 'https://images.unsplash.com/photo-1591814468924-cafb06220237?auto=format&fit=crop&q=80&w=600',
    isVegetarian: true,
    isPopular: false
  },
  {
    id: 'addon-02',
    name: 'Extra Dal portion',
    description: 'Rich, comforting yellow or black dal cooked slowly with garlic tempering.',
    category: 'Add-ons & Sides',
    price: 20,
    rating: 4.6,
    reviewsCount: 301,
    image: 'https://images.unsplash.com/photo-1546833999-b9f581a1996d?auto=format&fit=crop&q=80&w=600',
    isVegetarian: true,
    isPopular: false
  },
  {
    id: 'addon-03',
    name: 'Extra Curry portion (Veg / Non-Veg)',
    description: 'An extra serving of our special daily handi gravy/sukha.',
    category: 'Add-ons & Sides',
    price: 30,
    rating: 4.7,
    reviewsCount: 220,
    image: 'https://images.unsplash.com/photo-1601050690597-df056fb4ce78?auto=format&fit=crop&q=80&w=600',
    isVegetarian: true,
    isPopular: false
  },
  {
    id: 'addon-04',
    name: 'Soft Rotis (2 pcs)',
    description: '2 piece plain soft rotis (or methi rotis when available), made fresh off the tandoor/tawa.',
    category: 'Add-ons & Sides',
    price: 15,
    rating: 4.8,
    reviewsCount: 520,
    image: 'https://images.unsplash.com/photo-1626132647523-66f5bf380027?auto=format&fit=crop&q=80&w=600',
    isVegetarian: true,
    isPopular: false
  },
  {
    id: 'addon-05',
    name: 'Fresh Salad',
    description: 'Cucumbers, onions, carrots, and spicy green chilies sliced fresh.',
    category: 'Add-ons & Sides',
    price: 15,
    rating: 4.5,
    reviewsCount: 104,
    image: 'https://images.unsplash.com/photo-1540420773420-3366772f4999?auto=format&fit=crop&q=80&w=600',
    isVegetarian: true,
    isPopular: false
  },
  {
    id: 'addon-06',
    name: 'Thick Curd portion',
    description: 'One bowl of cold, high-protein setting curd, perfect digestively.',
    category: 'Add-ons & Sides',
    price: 15,
    rating: 4.6,
    reviewsCount: 98,
    image: 'https://images.unsplash.com/photo-1488477181946-6428a0291777?auto=format&fit=crop&q=80&w=600',
    isVegetarian: true,
    isPopular: false
  },
  {
    id: 'addon-07',
    name: 'Crisp Papads (2 pcs)',
    description: '2 pieces of deep baked crunchy plain masala appalams/papads.',
    category: 'Add-ons & Sides',
    price: 10,
    rating: 4.4,
    reviewsCount: 167,
    image: 'https://images.unsplash.com/photo-1601050690597-df056fb4ce78?auto=format&fit=crop&q=80&w=600',
    isVegetarian: true,
    isPopular: false
  },
  {
    id: 'addon-08',
    name: 'Homestyle Sweet / Gulab Jamun',
    description: 'A warm, ghee-based sweet dessert, fresh out of the boiling sugar syrup.',
    category: 'Add-ons & Sides',
    price: 20,
    rating: 4.9,
    reviewsCount: 310,
    image: 'https://images.unsplash.com/photo-1589301760014-d929f3979dbc?auto=format&fit=crop&q=80&w=600',
    isVegetarian: true,
    isPopular: false
  }
];

export const CATERING_PACKAGES = [
  {
    id: 'pkg-01',
    name: 'Ghar Ki Feast (Big Family Package)',
    description: 'Perfect for weddings, family functions, and warm community gatherings.',
    pricePerGUEST: 850,
    minGuests: 20,
    tag: 'All-inclusive Family Favor',
    features: [
      '2 Welcome Drinks (Home Style Sharbat & Lemon Mint Cooler)',
      '3 Starters (Chicken Malai Tikka, Paneer Tikka, Hara Bhara Kebab)',
      '1 Signature Rice (Homemade Chicken or Mutton Biryani)',
      '2 Main Curries (Kali Dal & Homemade Butter Chicken / Paneer Masala)',
      'Breads (Soft Butter Naan & Laccha Paratha)',
      '2 Desserts (Homemade Shahi Tukda & Warm Gulab Jamun)'
    ]
  },
  {
    id: 'pkg-02',
    name: 'Chota Parivar (Small Party Combo)',
    description: 'Best for cozy family get-togethers, birthdays, and anniversaries at home.',
    pricePerGUEST: 650,
    minGuests: 20,
    tag: 'Cozy Pick',
    features: [
      '1 Welcome Drink (Fresh Mango Lassi)',
      '2 Starters (Soft Chicken Tikka & Tangy Soya Chaap)',
      '1 Rice (Homemade Chicken or Veg Dum Biryani)',
      '2 Main Curries (Ghar Ka Paneer Masala & Slow-Cooked Kali Dal)',
      'Breads (Fresh Rotis & Butter Naan)',
      '1 Dessert (Creamy Rabdi bowl)'
    ]
  },
  {
    id: 'pkg-03',
    name: 'Office Lunch Box Combo',
    description: 'Simple and comforting meal box options for team lunches and office gatherings.',
    pricePerGUEST: 450,
    minGuests: 20,
    tag: 'Simple & Tasty',
    features: [
      '1 Welcome Drink (Fresh Lemonade)',
      '2 Light Snacks (Hara Bhara Kebab & Hot Samosas)',
      '1 Rice (Jeera Rice or Simple Over-the-counter Veg Pulao)',
      '1 Main Curry (Slow-Cooked Kali Dal or Homemade Kadai Paneer)',
      'Breads (Soft Chapatis / Roti)',
      '1 Dessert (Simple Gulab Jamun)'
    ]
  }
];

export const TESTIMONIALS = [
  {
    id: 't-1',
    name: 'Vikram Aditya Dev',
    role: 'Hosteller',
    review: 'The Student Meal Plan from DFC is a lifesaver. Genuinely homely tasting food, extremely hygienic, and always delivered warm and on time. Best in the area.',
    rating: 5,
    date: '2 weeks ago'
  },
  {
    id: 't-2',
    name: 'Suhana Patnaik',
    role: 'Family Event Planner',
    review: 'Our housewarming catering package was a roaring success. All guests kept asking where we ordered the Veg & Non-Veg Thalis and sweet Gulab Jamun from. High-quality homestyle food.',
    rating: 5,
    date: '1 month ago'
  },
  {
    id: 't-3',
    name: 'Ananya Sahu',
    role: 'Regular Customer',
    review: 'DFC Kitchen is my default go-to cloud kitchen spot. Ordering via WhatsApp is incredibly fast. You place the order, and the hot, fresh food is at your doorstep in minutes!',
    rating: 5,
    date: '3 days ago'
  }
];

export const FAQS = [
  {
    question: 'How do I place an order via WhatsApp?',
    answer: 'Simply browse our platform, add your favorite daily thalis or meal plans to your cart, fill in your delivery details in our checkout window, and press "Create WhatsApp Order". A pre-formatted, detailed order message will open in your WhatsApp app. Just send it to us at +91 7328050067!'
  },
  {
    question: 'Do you cater for small house parties?',
    answer: 'Yes! Our custom party and bulk catering packages are perfect for family get-togethers, birthdays, and kitty parties starting at a dynamic minimum of only 20 plates onwards.'
  },
  {
    question: 'How far in advance should I book catering packages or bulk orders?',
    answer: 'For premium bulk or high-guest catering menus (20+ plates), we recommend booking at least 12 to 24 hours in advance so our kitchen can prepare fresh, high-quality ingredients.'
  },
  {
    question: 'What are your delivery hours and locations?',
    answer: 'We deliver daily across Paralakhemundi, Gunupur, Berhampur, and nearby areas. Keep ordering secure, homely meals anytime!'
  }
];
