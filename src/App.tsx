import React from 'react';
import { 
  Instagram, Facebook, MapPin, Mail, Phone, Calendar, Clock, Award, Star, 
  HelpCircle, ChevronDown, CheckCircle, Flame, ShieldAlert, ArrowRight, BookOpen, Utensils
} from 'lucide-react';

import { FoodItem, CartItem, Order, CateringInquiry } from './types';
import { INITIAL_FOOD_ITEMS, TESTIMONIALS, FAQS } from './data';
import { SEED_ORDERS, SEED_INQUIRIES } from './utils';

// Import local premium components
import CustomerHeader from './components/CustomerHeader';
import CustomerHero from './components/CustomerHero';
import MenuSection from './components/MenuSection';
import CateringSection from './components/CateringSection';
import CheckoutModal from './components/CheckoutModal';
import OrderTracker from './components/OrderTracker';
import AdminPanel from './components/AdminPanel';
import PushNotificationManager, { HistoryNotification } from './components/PushNotificationManager';

export default function App() {
  // 1. Core State Handlers (backed by localStorage persistent synchronization)
  const [activeTab, setActiveTab] = React.useState<string>('home');
  const [isAdminMode, setIsAdminMode] = React.useState<boolean>(false);
  const [whatsAppNumber, setWhatsAppNumber] = React.useState<string>('+91 7328050067');
  
  const [notifications, setNotifications] = React.useState<HistoryNotification[]>(() => {
    const saved = localStorage.getItem('dfc_customer_notifications');
    try {
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [foodItems, setFoodItems] = React.useState<FoodItem[]>(() => {
    const saved = localStorage.getItem('dfc_food_items');
    if (saved) {
      try {
        const parsed = JSON.parse(saved) as FoodItem[];
        const hasMuttonBiryani = parsed.some(item => item.id === 'meal-mutton-biryani');
        const hasMuttonCurry = parsed.some(item => item.id === 'meal-mutton-curry');
        const hasCorrectBiryaniImage = parsed.some(item => item.id === 'meal-mutton-biryani' && item.image.includes('photo-1633945274405-b6c8069047b0'));
        const hasCorrectNonVegThaliImage = parsed.some(item => item.id === 'meal-02' && item.image.includes('photo-1606491956689-2ea866880c84'));
        
        if (!hasMuttonBiryani || !hasMuttonCurry || !hasCorrectBiryaniImage || !hasCorrectNonVegThaliImage) {
          return INITIAL_FOOD_ITEMS;
        }
        return parsed;
      } catch (e) {
        return INITIAL_FOOD_ITEMS;
      }
    }
    return INITIAL_FOOD_ITEMS;
  });

  const [orders, setOrders] = React.useState<Order[]>(() => {
    const saved = localStorage.getItem('dfc_orders');
    return saved ? JSON.parse(saved) : SEED_ORDERS;
  });

  const [cateringInquiries, setCateringInquiries] = React.useState<CateringInquiry[]>(() => {
    const saved = localStorage.getItem('dfc_catering');
    return saved ? JSON.parse(saved) : SEED_INQUIRIES;
  });

  const [cart, setCart] = React.useState<CartItem[]>(() => {
    const saved = localStorage.getItem('dfc_cart');
    return saved ? JSON.parse(saved) : [];
  });

  const [showCheckout, setShowCheckout] = React.useState<boolean>(false);
  const [openFaqIdx, setOpenFaqIdx] = React.useState<number | null>(null);

  // Sync state modifications to localStorage
  React.useEffect(() => {
    localStorage.setItem('dfc_food_items', JSON.stringify(foodItems));
  }, [foodItems]);

  React.useEffect(() => {
    localStorage.setItem('dfc_orders', JSON.stringify(orders));
  }, [orders]);

  React.useEffect(() => {
    localStorage.setItem('dfc_catering', JSON.stringify(cateringInquiries));
  }, [cateringInquiries]);

  React.useEffect(() => {
    localStorage.setItem('dfc_cart', JSON.stringify(cart));
  }, [cart]);

  React.useEffect(() => {
    localStorage.setItem('dfc_customer_notifications', JSON.stringify(notifications));
  }, [notifications]);

  // 2. Cart Operations
  const handleAddCartItem = (item: FoodItem) => {
    setCart((prev) => {
      const existing = prev.find((it) => it.item.id === item.id);
      if (existing) {
        return prev.map((it) =>
          it.item.id === item.id ? { ...it, quantity: it.quantity + 1 } : it
        );
      }
      return [...prev, { item, quantity: 1 }];
    });
  };

  const handleRemoveCartItem = (item: FoodItem) => {
    setCart((prev) => {
      const existing = prev.find((it) => it.item.id === item.id);
      if (existing) {
        if (existing.quantity <= 1) {
          return prev.filter((it) => it.item.id !== item.id);
        }
        return prev.map((it) =>
          it.item.id === item.id ? { ...it, quantity: it.quantity - 1 } : it
        );
      }
      return prev;
    });
  };

  const handleClearCart = () => {
    setCart([]);
  };

  // 3. Order Management Operations
  const handlePlaceOrder = (newOrder: Order) => {
    setOrders((prev) => [newOrder, ...prev]);
    // Also auto redirect customer to track their new order instantly!
    setActiveTab('tracking');
  };

  const handleUpdateOrderStatus = (orderId: string, status: any) => {
    setOrders((prev) =>
      prev.map((o) => (o.id === orderId ? { ...o, status } : o))
    );
  };

  const handleDeleteOrder = (orderId: string) => {
    setOrders((prev) => prev.filter((o) => o.id !== orderId));
  };

  // 4. Catering Management Operations
  const handleAddInquiry = (inquiry: CateringInquiry) => {
    setCateringInquiries((prev) => [inquiry, ...prev]);
  };

  const handleUpdateInquiryStatus = (inqId: string, status: any) => {
    setCateringInquiries((prev) =>
      prev.map((inq) => (inq.id === inqId ? { ...inq, status } : inq))
    );
  };

  // 5. Menu Management Operations
  const handleAddFoodItem = (newItem: FoodItem) => {
    setFoodItems((prev) => [newItem, ...prev]);
  };

  const handleEditFoodItem = (updatedItem: FoodItem) => {
    setFoodItems((prev) =>
      prev.map((it) => (it.id === updatedItem.id ? updatedItem : it))
    );
  };

  const handleDeleteFoodItem = (itemId: string) => {
    setFoodItems((prev) => prev.filter((it) => it.id !== itemId));
  };

  // Derive cart analytics
  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <div className="w-full min-h-screen bg-[#050505] text-[#F5F5F5] font-sans flex flex-col relative selection:bg-orange-500/30 overflow-x-hidden">
      {/* Decorative Global Background Orbs */}
      <div className="absolute top-[-150px] right-[-150px] w-[500px] h-[500px] bg-orange-600/10 blur-[130px] rounded-full pointer-events-none"></div>
      <div className="absolute bottom-[-100px] left-[-100px] w-[400px] h-[400px] bg-amber-500/5 blur-[120px] rounded-full pointer-events-none"></div>

      {/* Customer Header Component */}
      <CustomerHeader
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        isAdminMode={isAdminMode}
        setIsAdminMode={setIsAdminMode}
        cartCount={cartCount}
        onOpenCart={() => setShowCheckout(true)}
        whatsAppNumber={whatsAppNumber}
        notifications={notifications}
        setNotifications={setNotifications}
      />

      {/* Push Notifications Hub for order status tracking */}
      <PushNotificationManager 
        orders={orders} 
        onViewOrderTracking={() => setActiveTab('tracking')}
        notifications={notifications}
        setNotifications={setNotifications}
      />

      {/* Primary Page Canvas Container */}
      <div className="flex-1 max-w-7xl w-full mx-auto px-4 md:px-8 py-8">
        
        {/* VIEW A: ADMIN MODE */}
        {isAdminMode ? (
          <div className="space-y-6">
            <div className="flex items-center gap-2 bg-amber-950/30 border border-amber-600/20 rounded-2xl p-4">
              <ShieldAlert className="w-5 h-5 text-amber-500 shrink-0" />
              <p className="text-xs text-zinc-300 leading-normal">
                <strong>Simulated Admin Environment:</strong> You are managing the DFC kitchen backend. Any order changes, inquiries updates, or menu changes made here will persist instantly across the active customer interface panels!
              </p>
            </div>
            
            <AdminPanel
              orders={orders}
              onUpdateOrderStatus={handleUpdateOrderStatus}
              onDeleteOrder={handleDeleteOrder}
              foodItems={foodItems}
              onAddFoodItem={handleAddFoodItem}
              onEditFoodItem={handleEditFoodItem}
              onDeleteFoodItem={handleDeleteFoodItem}
              cateringInquiries={cateringInquiries}
              onUpdateInquiryStatus={handleUpdateInquiryStatus}
              whatsAppNumber={whatsAppNumber}
              setWhatsAppNumber={setWhatsAppNumber}
            />
          </div>
        ) : (
          /* VIEW B: CUSTOMER MODE (Tabulated Navigation) */
          <div className="space-y-12">
            {/* Tab 1: Home page bento & featured highlights */}
            {activeTab === 'home' && (
              <div className="space-y-16">
                <CustomerHero
                  onOrderNowClick={() => setActiveTab('menu')}
                  onExploreCateringClick={() => setActiveTab('catering')}
                  featuredDishes={foodItems}
                  onAddProductToCart={handleAddCartItem}
                />

                {/* Promotional banner slider indicator */}
                <div className="mt-10 flex flex-col md:flex-row gap-6">
                  <div className="flex-1 bg-zinc-900/50 border border-white/5 rounded-3xl p-6 flex items-center gap-4 hover:border-orange-500/20 transition-all">
                    <div className="w-12 h-12 bg-orange-950 rounded-2xl flex items-center justify-center text-orange-500 text-xl shrink-0">🔥</div>
                    <div>
                      <p className="text-[10px] text-zinc-500 uppercase tracking-widest font-bold">Midnight Craving Deals</p>
                      <h4 className="text-sm font-bold text-white mt-0.5">Complimentary desserts for orders above ₹600</h4>
                    </div>
                  </div>
                  <div className="flex-1 bg-zinc-900/50 border border-white/5 rounded-3xl p-6 flex items-center gap-4 hover:border-amber-500/20 transition-all">
                    <div className="w-12 h-12 bg-amber-950 rounded-2xl flex items-center justify-center text-amber-500 text-xl shrink-0">⭐</div>
                    <div>
                      <p className="text-[10px] text-zinc-500 uppercase tracking-widest font-bold">VIP Catering</p>
                      <h4 className="text-sm font-bold text-white mt-0.5">Custom Live Clay oven setup included for 40+ Pax</h4>
                    </div>
                  </div>
                </div>

                {/* Visual testimonials section */}
                <section className="space-y-6">
                  <div className="text-center">
                    <span className="text-xs font-black text-orange-500 uppercase tracking-widest">Client Testimonials</span>
                    <h3 className="text-2xl font-bold font-display text-white mt-1">What Our Customers Say</h3>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {TESTIMONIALS.map((t) => (
                      <div key={t.id} className="bg-zinc-900/30 p-6 rounded-3xl border border-white/5 flex flex-col justify-between">
                        <div>
                          <div className="flex gap-1 mb-4 text-amber-500">
                            {[...Array(t.rating)].map((_, i) => <Star key={i} className="w-4 h-4 fill-amber-500" />)}
                          </div>
                          <p className="text-xs text-zinc-300 leading-relaxed italic">"{t.review}"</p>
                        </div>
                        <div className="flex items-center justify-between mt-6 pt-4 border-t border-white/5">
                          <div>
                            <h4 className="text-xs font-bold text-white">{t.name}</h4>
                            <p className="text-[10px] text-zinc-500 mt-0.5">{t.role}</p>
                          </div>
                          <span className="text-[9px] text-zinc-600 font-bold uppercase tracking-wider">{t.date}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </section>

                {/* Operational FAQs Section */}
                <section className="space-y-6 max-w-3xl mx-auto">
                  <div className="text-center">
                    <span className="text-[10px] text-orange-500 font-extrabold uppercase tracking-widest">Questions & Answers</span>
                    <h2 className="text-2xl font-bold font-display text-white mt-1">DFC Operational FAQ</h2>
                  </div>

                  <div className="space-y-3">
                    {FAQS.map((faq, idx) => {
                      const isOpen = openFaqIdx === idx;
                      return (
                        <div key={idx} className="bg-zinc-900/40 rounded-2xl border border-white/5 overflow-hidden">
                          <button
                            type="button"
                            onClick={() => setOpenFaqIdx(isOpen ? null : idx)}
                            className="w-full px-6 py-4 flex items-center justify-between text-left text-xs font-bold text-white hover:text-orange-500 transition-colors"
                          >
                            <span>{faq.question}</span>
                            <ChevronDown className={`w-4 h-4 text-zinc-500 transition-transform duration-300 ${isOpen ? 'rotate-180 text-orange-500' : ''}`} />
                          </button>
                          {isOpen && (
                            <div className="px-6 pb-4 pt-1 text-xs text-zinc-400 leading-relaxed border-t border-white/5 bg-zinc-950/40">
                              {faq.answer}
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </section>
              </div>
            )}

            {/* Tab 2: Menu Catalog section */}
            {activeTab === 'menu' && (
              <MenuSection
                foodItems={foodItems}
                cart={cart}
                onAddCartItem={handleAddCartItem}
                onRemoveCartItem={handleRemoveCartItem}
                onClearCart={handleClearCart}
                onCheckoutClick={() => setShowCheckout(true)}
              />
            )}

            {/* Tab 3: Catering section */}
            {activeTab === 'catering' && (
              <CateringSection
                whatsAppNumber={whatsAppNumber}
                onAddInquiry={handleAddInquiry}
              />
            )}

            {/* Tab 4: About & Location section */}
            {activeTab === 'about' && (
              <div className="space-y-12">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
                  <div className="space-y-5">
                    <span className="px-3 py-1 bg-orange-950 text-orange-400 text-[10px] font-bold uppercase rounded border border-orange-500/20">
                      Our Authentic Legacy
                    </span>
                    <h3 className="text-3xl font-bold font-display text-white tracking-tight">
                      Crafting Culinary Impressions Since 2018
                    </h3>
                    <p className="text-xs text-zinc-400 leading-relaxed">
                      At DFC Catering & Cloud Kitchen, we believe gourmet dining is not just about taste but the complete slow-cooked premium experience. We custom smoke our meats, hand-blend spices sourced directly from local producers, and seal our handis using artisanal wheat dough.
                    </p>
                    <p className="text-xs text-zinc-400 leading-relaxed">
                      Whether you require individual portion orders sent direct on WhatsApp or are hosts of a 200+ guests wedding feast, our dedicated dispatcher team works round-the-clock to prepare warm gourmet boxes that feel pristine.
                    </p>

                    <div className="grid grid-cols-2 gap-4 pt-2">
                      <div className="bg-zinc-900/30 p-4 rounded-xl border border-white/5">
                        <p className="text-lg font-black text-orange-500">100% Secure</p>
                        <p className="text-[10px] text-zinc-500 uppercase mt-0.5">WhatsApp Handshake</p>
                      </div>
                      <div className="bg-zinc-900/30 p-4 rounded-xl border border-white/5">
                        <p className="text-lg font-black text-orange-500">20k+ Meals</p>
                        <p className="text-[10px] text-zinc-500 uppercase mt-0.5">Dispatched Safely</p>
                      </div>
                    </div>
                  </div>

                  <div className="relative rounded-[32px] overflow-hidden border border-white/5 shadow-2xl aspect-[4/3]">
                    <img 
                      src="https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?auto=format&fit=crop&q=80&w=600" 
                      alt="DFC chefs kitchen" 
                      className="w-full h-full object-cover"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent"></div>
                  </div>
                </div>

                {/* Google Maps location mockup card */}
                <div className="bg-zinc-950 border border-white/5 rounded-3xl p-6 md:p-8 space-y-6">
                  <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                    <div>
                      <h4 className="text-lg font-bold font-display text-white">Cloud Kitchen Headquarters</h4>
                      <p className="text-xs text-zinc-400 mt-1">Gopalini Lane, Palace Street, Paralakhemundi, Odisha Pin 761200</p>
                    </div>
                    <a
                      href="https://maps.google.com"
                      target="_blank"
                      rel="noreferrer"
                      className="px-4 py-2 border border-white/10 hover:border-orange-500 text-zinc-300 hover:text-white rounded-xl text-xs font-bold uppercase transition-all"
                    >
                      Open Google Maps
                    </a>
                  </div>

                  {/* Aesthetic Simulated Map Component */}
                  <div className="relative w-full h-80 rounded-2xl overflow-hidden bg-zinc-900 border border-zinc-800 flex items-center justify-center p-4">
                    {/* Simulated vector styling for sleek look */}
                    <div className="absolute inset-0 opacity-20 bg-[radial-gradient(#ffffff_1px,transparent_1px)] [background-size:16px_16px]"></div>
                    
                    {/* Visual landmarks */}
                    <div className="absolute top-1/4 left-1/3 text-zinc-600 text-xs font-semibold">Palace Ground Road</div>
                    <div className="absolute bottom-1/3 right-1/4 text-zinc-600 text-xs font-semibold">Gajapati Boulevard</div>
                    
                    {/* DFC kitchen marked visually */}
                    <div className="relative z-10 flex flex-col items-center gap-2 bg-black/80 backdrop-blur-md px-6 py-4 rounded-xl border border-orange-500/30 text-center max-w-xs shadow-2xl">
                      <div className="w-8 h-8 rounded-full bg-orange-600 flex items-center justify-center text-white text-sm animate-ping absolute -top-1"></div>
                      <div className="w-8 h-8 rounded-full bg-orange-600 flex items-center justify-center text-white text-sm relative z-20">📍</div>
                      <h5 className="text-xs font-black text-white font-display">DFC Central Kitchen</h5>
                      <p className="text-[10px] text-zinc-400">Homely delivery radius: Paralakhemundi, Gunupur, Berhampur</p>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Tab 5: Order tracking section */}
            {activeTab === 'tracking' && (
              <OrderTracker orders={orders} />
            )}
          </div>
        )}
      </div>

      {/* Global Checkout Form Overlay Modal */}
      {showCheckout && (
        <CheckoutModal
          cart={cart}
          onAddCartItem={handleAddCartItem}
          onRemoveCartItem={handleRemoveCartItem}
          onClearCart={handleClearCart}
          onClose={() => setShowCheckout(false)}
          onPlaceOrder={handlePlaceOrder}
          whatsAppNumber={whatsAppNumber}
        />
      )}

      {/* Footer System Panel */}
      <footer className="mt-auto bg-black border-t border-white/5 py-12 px-4 md:px-8 text-zinc-500 leading-relaxed">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-8">
          
          <div className="space-y-4">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 bg-orange-600 rounded-lg flex items-center justify-center font-black text-black">
                D
              </div>
              <h4 className="text-sm font-bold font-display text-white">DFC CATERING</h4>
            </div>
            <p className="text-xs text-zinc-400">
              The gold-standard WhatsApp cloud storefront serving Paralakhemundi, Gunupur, and Berhampur with freshly prepared homemade meals.
            </p>
          </div>

          <div>
            <h5 className="text-xs font-bold text-white uppercase tracking-widest mb-4">Gourmet Segments</h5>
            <div className="flex flex-col gap-2.5 text-xs">
              <button onClick={() => { setActiveTab('menu'); setIsAdminMode(false); }} className="hover:text-white transition-colors text-left">Royal Biryanis</button>
              <button onClick={() => { setActiveTab('menu'); setIsAdminMode(false); }} className="hover:text-white transition-colors text-left">Clay Oven Starters</button>
              <button onClick={() => { setActiveTab('catering'); setIsAdminMode(false); }} className="hover:text-white transition-colors text-left">Anniversary Banquets</button>
              <button onClick={() => { setActiveTab('catering'); setIsAdminMode(false); }} className="hover:text-white transition-colors text-left">Corporate VIP Meals</button>
            </div>
          </div>

          <div>
            <h5 className="text-xs font-bold text-white uppercase tracking-widest mb-4">Operations hours</h5>
            <div className="text-xs space-y-2 text-zinc-400">
              <p>Daily Lunch: 11:30 AM – 3:30 PM</p>
              <p>Royal Dinner: 6:30 PM – 11:00 PM</p>
              <p className="text-[10px] text-orange-400">⚡ Dispatch Center is open 365 Days</p>
            </div>
          </div>

          <div>
            <h5 className="text-xs font-bold text-white uppercase tracking-widest mb-4">Secure Hotlines</h5>
            <div className="text-xs space-y-2.5 text-zinc-400">
              <p className="flex items-center gap-1.5"><Phone className="w-3.5 h-3.5 text-orange-500" /> WhatsApp: {whatsAppNumber}</p>
              <p className="flex items-center gap-1.5"><Mail className="w-3.5 h-3.5 text-orange-500" /> support@dfccatering.com</p>
              <div className="flex gap-2 pt-2">
                <a href="https://instagram.com" target="_blank" rel="noreferrer" className="p-2 rounded bg-zinc-900 hover:bg-zinc-800 text-zinc-400 hover:text-white">
                  <Instagram className="w-4 h-4" />
                </a>
                <a href="https://facebook.com" target="_blank" rel="noreferrer" className="p-2 rounded bg-zinc-900 hover:bg-zinc-800 text-zinc-400 hover:text-white">
                  <Facebook className="w-4 h-4" />
                </a>
              </div>
            </div>
          </div>

        </div>

        <div className="max-w-7xl mx-auto h-px bg-white/5 my-8"></div>

        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-4 text-[10px] uppercase font-bold tracking-widest">
          <div className="flex flex-wrap gap-4 items-center justify-center sm:justify-start">
            <span>© 2026 DFC Catering & Cloud Kitchen</span>
            <span className="text-zinc-700">|</span>
            <span>Paralakhemundi, Gunupur & Berhampur Network</span>
          </div>

          <div className="flex gap-4 items-center justify-center">
            <span className="text-orange-500">Built with RezoTap Tech Style</span>
            <button
              onClick={() => setIsAdminMode(!isAdminMode)}
              className="text-zinc-400 hover:text-white text-[9px] border border-white/10 px-2 py-1 rounded"
            >
              Toggle Admin Control Pane
            </button>
          </div>
        </div>
      </footer>
    </div>
  );
}
