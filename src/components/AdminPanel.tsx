import React from 'react';
import { 
  TrendingUp, ShoppingBag, CheckCircle, Clock, Users, Coffee, Plus, Edit2, Trash2, 
  Settings as SettingsIcon, Bell, DollarSign, CalendarCheck, ShieldAlert 
} from 'lucide-react';
import { Order, OrderStatus, FoodItem, CateringInquiry } from '../types';

interface AdminPanelProps {
  orders: Order[];
  onUpdateOrderStatus: (orderId: string, status: OrderStatus) => void;
  onDeleteOrder: (orderId: string) => void;
  foodItems: FoodItem[];
  onAddFoodItem: (item: FoodItem) => void;
  onEditFoodItem: (item: FoodItem) => void;
  onDeleteFoodItem: (itemId: string) => void;
  cateringInquiries: CateringInquiry[];
  onUpdateInquiryStatus: (inqId: string, status: 'Pending' | 'Contacted' | 'Closed') => void;
  whatsAppNumber: string;
  setWhatsAppNumber: (num: string) => void;
}

export default function AdminPanel({
  orders,
  onUpdateOrderStatus,
  onDeleteOrder,
  foodItems,
  onAddFoodItem,
  onEditFoodItem,
  onDeleteFoodItem,
  cateringInquiries,
  onUpdateInquiryStatus,
  whatsAppNumber,
  setWhatsAppNumber
}: AdminPanelProps) {
  const [activeAdminTab, setActiveAdminTab] = React.useState<'dashboard'|'orders'|'menu'|'customers'|'settings'>('dashboard');

  // Menu Creation/Editing states
  const [showMenuForm, setShowMenuForm] = React.useState(false);
  const [editingItem, setEditingItem] = React.useState<FoodItem | null>(null);
  
  // Menu form inputs
  const [itemName, setItemName] = React.useState('');
  const [itemDesc, setItemDesc] = React.useState('');
  const [itemCategory, setItemCategory] = React.useState('Biryani Specialties');
  const [itemPrice, setItemPrice] = React.useState(250);
  const [itemImage, setItemImage] = React.useState('');
  const [isPopular, setIsPopular] = React.useState(false);
  const [isVeg, setIsVeg] = React.useState(true);

  // Settings states
  const [kitchenName, setKitchenName] = React.useState('DFC Catering & Cloud Kitchen');
  const [isAcceptingOrders, setIsAcceptingOrders] = React.useState(true);
  const [deliveryCharge, setDeliveryCharge] = React.useState(50);
  const [minOrderCheck, setMinOrderCheck] = React.useState(300);

  // Open creation modal
  const openCreateModal = () => {
    setEditingItem(null);
    setItemName('');
    setItemDesc('');
    setItemCategory('Biryani Specialties');
    setItemPrice(250);
    setItemImage('https://images.unsplash.com/photo-1546833999-b9f581a1996d?auto=format&fit=crop&q=80&w=600');
    setIsPopular(false);
    setIsVeg(true);
    setShowMenuForm(true);
  };

  // Open edit modal
  const openEditModal = (item: FoodItem) => {
    setEditingItem(item);
    setItemName(item.name);
    setItemDesc(item.description);
    setItemCategory(item.category);
    setItemPrice(item.price);
    setItemImage(item.image);
    setIsPopular(item.isPopular);
    setIsVeg(item.isVegetarian);
    setShowMenuForm(true);
  };

  const handleMenuFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!itemName || !itemDesc) {
      alert('Please fill out Name and Description.');
      return;
    }

    if (editingItem) {
      // Edit mode
      const updated: FoodItem = {
        ...editingItem,
        name: itemName,
        description: itemDesc,
        category: itemCategory,
        price: Number(itemPrice),
        image: itemImage || 'https://images.unsplash.com/photo-1546833999-b9f581a1996d?auto=format&fit=crop&q=80&w=600',
        isPopular,
        isVegetarian: isVeg
      };
      onEditFoodItem(updated);
    } else {
      // Add mode
      const newItem: FoodItem = {
        id: `custom-dish-${Date.now()}`,
        name: itemName,
        description: itemDesc,
        category: itemCategory,
        price: Number(itemPrice),
        rating: 4.8,
        reviewsCount: 1,
        image: itemImage || 'https://images.unsplash.com/photo-1546833999-b9f581a1996d?auto=format&fit=crop&q=80&w=600',
        isPopular,
        isVegetarian: isVeg
      };
      onAddFoodItem(newItem);
    }
    setShowMenuForm(false);
  };

  // Analytics helper metrics
  const totalReceived = orders.length;
  const pendingCount = orders.filter(o => o.status === 'Pending').length;
  const preparingCount = orders.filter(o => o.status === 'Preparing').length;
  const deliveredCount = orders.filter(o => o.status === 'Delivered').length;
  const grossRevenue = orders
    .filter(o => o.status !== 'Pending') // assume confirmed + preparing + transit + delivered contribute to revenue
    .reduce((sum, o) => sum + o.totalAmount, 0);

  // Derive top selling item mock calculation
  const itemSalesMap: { [key: string]: number } = {};
  orders.forEach(o => {
    o.items.forEach(it => {
      itemSalesMap[it.name] = (itemSalesMap[it.name] || 0) + it.quantity;
    });
  });
  const topDishesList = Object.entries(itemSalesMap)
    .map(([name, qty]) => ({ name, qty }))
    .sort((a,b) => b.qty - a.qty)
    .slice(0, 3);

  return (
    <div className="flex flex-col lg:flex-row gap-8">
      {/* Sidebar Control Deck */}
      <aside className="w-full lg:w-60 bg-zinc-950 border border-white/5 p-5 rounded-[28px] shrink-0 self-start">
        <div className="flex items-center gap-2.5 mb-6 px-1">
          <span className="w-2.5 h-2.5 rounded-full bg-orange-500 animate-pulse"></span>
          <h3 className="text-sm font-bold font-display uppercase tracking-wider text-zinc-300">Admin Live Control</h3>
        </div>

        <nav className="flex flex-wrap lg:flex-col gap-1.5">
          <button
            onClick={() => setActiveAdminTab('dashboard')}
            id="admin-tab-btn-dashboard"
            className={`flex-1 lg:flex-none py-3 px-4 rounded-xl text-left text-xs font-bold uppercase tracking-wider flex items-center gap-2.5 transition-all ${
              activeAdminTab === 'dashboard'
                ? 'bg-gradient-to-r from-orange-600 to-amber-600 text-black shadow-lg scale-102'
                : 'bg-transparent text-zinc-400 hover:text-white hover:bg-zinc-900/40'
            }`}
          >
            <TrendingUp className="w-4 h-4 shrink-0" />
            Analytics Info
          </button>

          <button
            onClick={() => setActiveAdminTab('orders')}
            id="admin-tab-btn-orders"
            className={`flex-1 lg:flex-none py-3 px-4 rounded-xl text-left text-xs font-bold uppercase tracking-wider flex items-center gap-2.5 transition-all relative ${
              activeAdminTab === 'orders'
                ? 'bg-gradient-to-r from-orange-600 to-amber-600 text-black shadow-lg scale-102'
                : 'bg-transparent text-zinc-400 hover:text-white hover:bg-zinc-900/40'
            }`}
          >
            <ShoppingBag className="w-4 h-4 shrink-0" />
            WhatsApp Orders
            {pendingCount > 0 && (
              <span className="absolute right-3 bg-red-600 text-white font-extrabold text-[9px] px-1.5 py-0.5 rounded-full animate-bounce">
                {pendingCount}New
              </span>
            )}
          </button>

          <button
            onClick={() => setActiveAdminTab('menu')}
            id="admin-tab-btn-menu"
            className={`flex-1 lg:flex-none py-3 px-4 rounded-xl text-left text-xs font-bold uppercase tracking-wider flex items-center gap-2.5 transition-all ${
              activeAdminTab === 'menu'
                ? 'bg-gradient-to-r from-orange-600 to-amber-600 text-black shadow-lg scale-102'
                : 'bg-transparent text-zinc-400 hover:text-white hover:bg-zinc-900/40'
            }`}
          >
            <Coffee className="w-4 h-4 shrink-0" />
            Menu Catalog
          </button>

          <button
            onClick={() => setActiveAdminTab('customers')}
            id="admin-tab-btn-customers"
            className={`flex-1 lg:flex-none py-3 px-4 rounded-xl text-left text-xs font-bold uppercase tracking-wider flex items-center gap-2.5 transition-all ${
              activeAdminTab === 'customers'
                ? 'bg-gradient-to-r from-orange-600 to-amber-600 text-black shadow-lg scale-102'
                : 'bg-transparent text-zinc-400 hover:text-white hover:bg-zinc-900/40'
            }`}
          >
            <Users className="w-4 h-4 shrink-0" />
            Inquiries ({cateringInquiries.length})
          </button>

          <button
            onClick={() => setActiveAdminTab('settings')}
            id="admin-tab-btn-settings"
            className={`flex-1 lg:flex-none py-3 px-4 rounded-xl text-left text-xs font-bold uppercase tracking-wider flex items-center gap-2.5 transition-all ${
              activeAdminTab === 'settings'
                ? 'bg-gradient-to-r from-orange-600 to-amber-600 text-black shadow-lg scale-102'
                : 'bg-transparent text-zinc-400 hover:text-white hover:bg-zinc-900/40'
            }`}
          >
            <SettingsIcon className="w-4 h-4 shrink-0" />
            Store Settings
          </button>
        </nav>
      </aside>

      {/* Main Panel Content Area */}
      <main className="flex-1 bg-zinc-900/20 border border-white/5 rounded-[32px] p-6 lg:p-8 min-h-[500px]">
        {/* 1. Dashboard Tab View */}
        {activeAdminTab === 'dashboard' && (
          <div className="space-y-8 animate-in fade-in duration-200">
            {/* Header statistics */}
            <div className="flex justify-between items-center border-b border-white/5 pb-4">
              <div>
                <h3 className="text-xl font-bold font-display text-white">Live Operations Dashboard</h3>
                <p className="text-[10px] text-zinc-400 mt-0.5">Real-time status updates from Sundergarh DFC Kitchen fire units</p>
              </div>
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 bg-emerald-500 rounded-full"></span>
                <span className="text-[10px] text-zinc-500 font-bold uppercase tracking-widest">Kitchen Server Live</span>
              </div>
            </div>

            {/* Stats Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="bg-black/40 border border-white/5 p-5 rounded-2xl">
                <div className="flex justify-between items-center text-zinc-500 mb-2">
                  <span className="text-[10px] text-zinc-400 font-extrabold uppercase tracking-wider">Gross Sales</span>
                  <div className="w-7 h-7 bg-orange-950/40 rounded-lg flex items-center justify-center text-orange-500"><DollarSign className="w-4 h-4" /></div>
                </div>
                <p className="text-2xl font-black text-white font-display">₹{grossRevenue}</p>
                <span className="text-[9px] text-green-400 mt-1 block">▲ 14.5% vs last weekend</span>
              </div>

              <div className="bg-black/40 border border-white/5 p-5 rounded-2xl">
                <div className="flex justify-between items-center text-zinc-500 mb-2">
                  <span className="text-[10px] text-zinc-400 font-extrabold uppercase tracking-wider">Total Orders</span>
                  <div className="w-7 h-7 bg-orange-950/40 rounded-lg flex items-center justify-center text-orange-500"><ShoppingBag className="w-4 h-4" /></div>
                </div>
                <p className="text-2xl font-black text-white font-display">{totalReceived}</p>
                <span className="text-[9px] text-orange-400 mt-1 block">{pendingCount} awaiting approval</span>
              </div>

              <div className="bg-black/40 border border-white/5 p-5 rounded-2xl">
                <div className="flex justify-between items-center text-zinc-500 mb-2">
                  <span className="text-[10px] text-zinc-400 font-extrabold uppercase tracking-wider">Preparing Dishes</span>
                  <div className="w-7 h-7 bg-orange-950/40 rounded-lg flex items-center justify-center text-orange-500"><Clock className="w-4 h-4" /></div>
                </div>
                <p className="text-2xl font-black text-white font-display">{preparingCount}</p>
                <span className="text-[9px] text-zinc-400 mt-1 block">Active clay tandoors</span>
              </div>

              <div className="bg-black/40 border border-white/5 p-5 rounded-2xl">
                <div className="flex justify-between items-center text-zinc-500 mb-2">
                  <span className="text-[10px] text-zinc-400 font-extrabold uppercase tracking-wider">Feasts Completed</span>
                  <div className="w-7 h-7 bg-orange-950/40 rounded-lg flex items-center justify-center text-orange-500"><CheckCircle className="w-4 h-4" /></div>
                </div>
                <p className="text-2xl font-black text-white font-display">{deliveredCount}</p>
                <span className="text-[9px] text-emerald-400 mt-1 block">Prinstine delivery ratings</span>
              </div>
            </div>

            {/* Middle analytics layouts: Sales chart simulation and Top dishes */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {/* Sales Chart Container */}
              <div className="bg-black/20 border border-white/5 p-6 rounded-2xl lg:col-span-2">
                <h4 className="text-xs font-bold text-white uppercase tracking-widest mb-4">Hourly Dispatch Saffron Trends</h4>
                
                {/* Visual Chart Bars */}
                <div className="flex items-end justify-between h-44 pt-4 border-b border-white/5">
                  <div className="w-10 bg-orange-600/20 hover:bg-orange-600/40 rounded-t-lg h-2/5 flex flex-col justify-end text-center pb-2 text-[10px] font-bold"><span className="text-white">11 AM</span></div>
                  <div className="w-10 bg-orange-600/30 hover:bg-orange-600/50 rounded-t-lg h-3/5 flex flex-col justify-end text-center pb-2 text-[10px] font-bold"><span className="text-white">1 PM</span></div>
                  <div className="w-10 bg-orange-600/20 hover:bg-orange-600/40 rounded-t-lg h-2/5 flex flex-col justify-end text-center pb-2 text-[10px] font-bold"><span className="text-white">4 PM</span></div>
                  <div className="w-10 bg-orange-600/70 hover:bg-orange-600/90 rounded-t-lg h-[90%] flex flex-col justify-end text-center pb-2 text-[10px] font-bold"><span className="text-black">8 PM</span></div>
                  <div className="w-10 bg-orange-600/40 hover:bg-orange-600/60 rounded-t-lg h-4/5 flex flex-col justify-end text-center pb-2 text-[10px] font-bold"><span className="text-white">10 PM</span></div>
                </div>
                <div className="flex justify-between text-[11px] text-zinc-500 font-semibold uppercase tracking-widest mt-2 px-1">
                  <span>Slow Lunch</span>
                  <span>Office Breaks</span>
                  <span>Midnight Feast Peak</span>
                </div>
              </div>

              {/* Top Selling Items */}
              <div className="bg-black/20 border border-white/5 p-6 rounded-2xl space-y-4">
                <h4 className="text-xs font-bold text-white uppercase tracking-widest">Top Selling Delicacies</h4>
                {topDishesList.length > 0 ? (
                  <div className="space-y-4">
                    {topDishesList.map((dish, i) => (
                      <div key={i} className="flex justify-between items-center text-xs">
                        <div className="flex items-center gap-2.5">
                          <span className="w-5 h-5 bg-orange-950/80 rounded-full flex items-center justify-center text-[10px] text-orange-400 font-bold">
                            {i+1}
                          </span>
                          <span className="text-white font-bold max-w-[140px] truncate">{dish.name}</span>
                        </div>
                        <span className="text-zinc-400 font-mono font-bold bg-zinc-900 border border-white/5 px-2 py-1 rounded">
                          {dish.qty} Sold
                        </span>
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="text-[11px] text-zinc-500 pt-8 text-center leading-relaxed">
                    Awaiting customer checkout orders to map dynamic sales rankings.
                  </p>
                )}
              </div>
            </div>
          </div>
        )}

        {/* 2. Orders Tab View */}
        {activeAdminTab === 'orders' && (
          <div className="space-y-6 animate-in fade-in duration-200">
            <div className="flex justify-between items-center">
              <div>
                <h3 className="text-lg font-bold font-display text-white">Live Customer Orders</h3>
                <p className="text-xs text-zinc-400 mt-0.5">Control live state: Pend → Confirm → Prep → Delivery → Delivered</p>
              </div>
              <span className="px-3 py-1 bg-zinc-900 border border-white/5 rounded-lg text-xs font-bold">
                {orders.length} Total orders
              </span>
            </div>

            {orders.length > 0 ? (
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse text-xs">
                  <thead>
                    <tr className="border-b border-white/5 text-zinc-500 font-bold uppercase tracking-wider">
                      <th className="py-3 px-3">Order ID</th>
                      <th className="py-3 px-3">Customer Info</th>
                      <th className="py-3 px-3">Ordered Gourmet Dishes</th>
                      <th className="py-3 px-3">Total Amount</th>
                      <th className="py-3 px-3">Current Status</th>
                      <th className="py-3 px-3 text-right">Edit Status Action</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/5">
                    {orders.map((o) => (
                      <tr key={o.id} className="hover:bg-zinc-900/30">
                        <td className="py-4 px-3 font-mono font-bold text-orange-500">{o.id}</td>
                        <td className="py-4 px-3">
                          <p className="font-extrabold text-white">{o.customerName}</p>
                          <p className="text-[10px] text-zinc-400">{o.phoneNumber}</p>
                          <p className="text-[9px] text-zinc-500 truncate max-w-[150px]" title={o.deliveryAddress}>
                            {o.deliveryAddress}
                          </p>
                        </td>
                        <td className="py-4 px-3">
                          <ul className="space-y-1">
                            {o.items.map((item, index) => (
                              <li key={index} className="text-[11px] text-zinc-300">
                                • {item.name} <span className="text-orange-500 font-bold">x{item.quantity}</span>
                              </li>
                            ))}
                          </ul>
                          {o.specialInstructions && (
                            <p className="text-[10px] text-orange-400 italic mt-1.5">*Inst: "{o.specialInstructions}"</p>
                          )}
                        </td>
                        <td className="py-4 px-3 font-mono font-bold text-white">₹{o.totalAmount}</td>
                        <td className="py-4 px-3">
                          <span className={`px-2.5 py-1 rounded text-[10px] uppercase font-black tracking-wide ${
                            o.status === 'Pending' ? 'bg-rose-950 text-rose-400 border border-rose-900/30' :
                            o.status === 'Confirmed' ? 'bg-zinc-900 text-zinc-300 border border-zinc-800' :
                            o.status === 'Preparing' ? 'bg-orange-950 text-orange-400 border border-orange-900/30' :
                            o.status === 'Out for Delivery' ? 'bg-amber-950 text-amber-400 border border-amber-900/30' :
                            'bg-emerald-950 text-emerald-400 border border-emerald-900/30'
                          }`}>
                            {o.status}
                          </span>
                        </td>
                        <td className="py-4 px-3 text-right">
                          <div className="flex items-center justify-end gap-2">
                            <select
                              value={o.status}
                              onChange={(e) => onUpdateOrderStatus(o.id, e.target.value as OrderStatus)}
                              className="bg-zinc-900 border border-white/5 rounded px-2 py-1 text-[11px] text-white focus:outline-none focus:border-orange-500 cursor-pointer"
                            >
                              <option value="Pending">Pending</option>
                              <option value="Confirmed">Confirmed</option>
                              <option value="Preparing">Preparing</option>
                              <option value="Out for Delivery">Out for Delivery</option>
                              <option value="Delivered">Delivered</option>
                            </select>

                            <button
                              onClick={() => onDeleteOrder(o.id)}
                              className="p-1 text-zinc-500 hover:text-red-500 transition-colors"
                              title="Delete Order Record"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            ) : (
              <div className="py-12 text-center text-zinc-500 text-xs">
                No orders waiting in log. Place dynamic orders from client view to test triggers!
              </div>
            )}
          </div>
        )}

        {/* 3. Menu Management Tab View */}
        {activeAdminTab === 'menu' && (
          <div className="space-y-6 animate-in fade-in duration-200">
            <div className="flex justify-between items-center flex-wrap gap-4">
              <div>
                <h3 className="text-lg font-bold font-display text-white">Cloud Kitchen Menu Catalog</h3>
                <p className="text-xs text-zinc-400 mt-0.5">Control visual ingredients, tags, pricing, and category divisions</p>
              </div>
              <button
                onClick={openCreateModal}
                id="btn-add-new-dish"
                className="px-4 py-2.5 bg-orange-600 hover:bg-orange-500 rounded-xl text-xs font-bold uppercase tracking-wider text-white flex items-center gap-1.5 transition-all active:scale-95 shadow-md"
              >
                <Plus className="w-4 h-4" />
                Add New Dish
              </button>
            </div>

            {/* Menu Form overlay drawer */}
            {showMenuForm && (
              <div className="bg-zinc-950 border border-white/10 p-6 rounded-2xl animate-in zoom-in-95 duration-200">
                <h4 className="text-sm font-bold text-white uppercase tracking-widest mb-4">
                  {editingItem ? `Edit Specialty: ${editingItem.name}` : 'Instantiate New Gourmet Specialty'}
                </h4>
                
                <form onSubmit={handleMenuFormSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="text-[10px] text-zinc-400 uppercase tracking-widest font-bold mb-1.5 block">Dish Name *</label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Saffron Mutton Dum"
                      value={itemName}
                      onChange={(e) => setItemName(e.target.value)}
                      className="w-full bg-zinc-900 border border-white/5 rounded-xl px-3.5 py-2.5 text-xs text-white"
                    />
                  </div>

                  <div>
                    <label className="text-[10px] text-zinc-400 uppercase tracking-widest font-bold mb-1.5 block">Price (₹) *</label>
                    <input
                      type="number"
                      required
                      placeholder="e.g. 390"
                      value={itemPrice}
                      onChange={(e) => setItemPrice(Number(e.target.value))}
                      className="w-full bg-zinc-900 border border-white/5 rounded-xl px-3.5 py-2.5 text-xs text-white"
                    />
                  </div>

                  <div>
                    <label className="text-[10px] text-zinc-400 uppercase tracking-widest font-bold mb-1.5 block">Category Path</label>
                    <select
                      value={itemCategory}
                      onChange={(e) => setItemCategory(e.target.value)}
                      className="w-full bg-zinc-900 border border-white/5 rounded-xl px-3.5 py-2.5 text-xs text-white cursor-pointer"
                    >
                      <option value="Biryani Specialties">Biryani Specialties</option>
                      <option value="Indian Curries">Indian Curries</option>
                      <option value="Tandoor & Kebabs">Tandoor & Kebabs</option>
                      <option value="Desserts & Shakes">Desserts & Shakes</option>
                    </select>
                  </div>

                  <div>
                    <label className="text-[10px] text-zinc-400 uppercase tracking-widest font-bold mb-1.5 block">Visual Image URL</label>
                    <input
                      type="text"
                      placeholder="https://images.unsplash.com/..."
                      value={itemImage}
                      onChange={(e) => setItemImage(e.target.value)}
                      className="w-full bg-zinc-900 border border-white/5 rounded-xl px-3.5 py-2.5 text-xs text-white"
                    />
                  </div>

                  <div className="md:col-span-2">
                    <label className="text-[10px] text-zinc-400 uppercase tracking-widest font-bold mb-1.5 block">Description & Recipe Notes *</label>
                    <textarea
                      required
                      rows={2}
                      placeholder="Brief culinary highlights and presentation info..."
                      value={itemDesc}
                      onChange={(e) => setItemDesc(e.target.value)}
                      className="w-full bg-zinc-900 border border-white/5 rounded-xl px-3.5 py-2.5 text-xs text-white"
                    ></textarea>
                  </div>

                  <div className="flex items-center gap-6 mt-2">
                    <label className="flex items-center gap-2 text-xs font-bold text-zinc-300">
                      <input
                        type="checkbox"
                        checked={isVeg}
                        onChange={(e) => setIsVeg(e.target.checked)}
                        className="rounded border-zinc-800 accent-orange-500 w-4.5 h-4.5"
                      />
                      Vegetarian Recipe
                    </label>

                    <label className="flex items-center gap-2 text-xs font-bold text-zinc-300">
                      <input
                        type="checkbox"
                        checked={isPopular}
                        onChange={(e) => setIsPopular(e.target.checked)}
                        className="rounded border-zinc-800 accent-orange-500 w-4.5 h-4.5"
                      />
                      "Must-Have" Feature Tag
                    </label>
                  </div>

                  <div className="md:col-span-2 flex justify-end gap-3 pt-2">
                    <button
                      type="button"
                      onClick={() => setShowMenuForm(false)}
                      className="px-4 py-2.5 rounded-xl bg-zinc-900 text-zinc-400 hover:text-white text-xs font-bold"
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      className="px-5 py-2.5 rounded-xl bg-orange-600 text-white hover:bg-orange-500 text-xs font-black uppercase tracking-wider"
                    >
                      {editingItem ? 'Update Dish Specialty' : 'Publish to Catalog'}
                    </button>
                  </div>
                </form>
              </div>
            )}

            {/* Menu catalog table representation */}
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-xs">
                <thead>
                  <tr className="border-b border-white/5 text-zinc-500 font-bold uppercase tracking-wider">
                    <th className="py-3 px-3">Dish Spec</th>
                    <th className="py-3 px-3">Category</th>
                    <th className="py-3 px-3">Price</th>
                    <th className="py-3 px-3">Status Badges</th>
                    <th className="py-3 px-3 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/5">
                  {foodItems.map((item) => (
                    <tr key={item.id} className="hover:bg-zinc-900/30">
                      <td className="py-3 px-3">
                        <div className="flex items-center gap-3">
                          <img
                            src={item.image}
                            alt={item.name}
                            className="w-10 h-10 object-cover rounded-lg shrink-0"
                            referrerPolicy="no-referrer"
                          />
                          <div>
                            <p className="font-extrabold text-white text-sm leading-tight">{item.name}</p>
                            <p className="text-zinc-500 text-[10px] mt-0.5 max-w-sm truncate" title={item.description}>{item.description}</p>
                          </div>
                        </div>
                      </td>
                      <td className="py-3 px-3">
                        <span className="px-2 py-1 bg-zinc-900 border border-white/5 rounded text-[10px] text-zinc-300">
                          {item.category}
                        </span>
                      </td>
                      <td className="py-3 px-3 font-mono font-bold text-white">₹{item.price}</td>
                      <td className="py-3 px-3">
                        <div className="flex gap-1.5 items-center">
                          {item.isVegetarian ? (
                            <span className="text-[10px] text-emerald-400 font-bold bg-emerald-950/40 px-2 py-0.5 rounded border border-emerald-900/20">Veg</span>
                          ) : (
                            <span className="text-[10px] text-red-500 font-bold bg-rose-950/40 px-2 py-0.5 rounded border border-red-900/20">Non-Veg</span>
                          )}
                          {item.isPopular && (
                            <span className="text-[10px] text-orange-400 font-black bg-orange-950/40 px-2 py-0.5 rounded border border-orange-900/20">Popular</span>
                          )}
                        </div>
                      </td>
                      <td className="py-3 px-3 text-right">
                        <div className="flex items-center justify-end gap-2">
                          <button
                            onClick={() => openEditModal(item)}
                            id={`btn-edit-dish-${item.id}`}
                            className="p-1 px-2.5 py-1.5 rounded bg-zinc-900 hover:bg-zinc-850 text-zinc-300 hover:text-white transition-all flex items-center gap-1 text-[10px]"
                          >
                            <Edit2 className="w-3.5 h-3.5" />
                            Edit
                          </button>
                          <button
                            onClick={() => onDeleteFoodItem(item.id)}
                            id={`btn-delete-dish-${item.id}`}
                            className="p-1 px-2.5 py-1.5 rounded bg-rose-950/30 hover:bg-rose-900/40 text-rose-500 transition-all flex items-center gap-1 text-[10px]"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                            Delete
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* 4. Catering Inquiries & Customers Database Tab View */}
        {activeAdminTab === 'customers' && (
          <div className="space-y-6 animate-in fade-in duration-200">
            <div className="flex justify-between items-center">
              <div>
                <h3 className="text-lg font-bold font-display text-white">Catering & Event Inquiries Log</h3>
                <p className="text-xs text-zinc-400 mt-0.5">Control status: connect with hosts to close high-guest premium banquet deals</p>
              </div>
              <span className="px-3 py-1 bg-zinc-900 border border-white/5 rounded-lg text-xs font-bold">
                {cateringInquiries.length} Active leads
              </span>
            </div>

            {cateringInquiries.length > 0 ? (
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse text-xs">
                  <thead>
                    <tr className="border-b border-white/5 text-zinc-500 font-bold uppercase tracking-wider">
                      <th className="py-3 px-3">Inquiry Details</th>
                      <th className="py-3 px-3">Event Parameters</th>
                      <th className="py-3 px-3">Gourmet Selection</th>
                      <th className="py-3 px-3">Custom Demands</th>
                      <th className="py-3 px-3 text-right">Action status</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/5">
                    {cateringInquiries.map((inq) => (
                      <tr key={inq.id} className="hover:bg-zinc-900/30">
                        <td className="py-4 px-3">
                          <p className="font-mono text-orange-500 font-bold text-[10px]">{inq.id}</p>
                          <p className="font-extrabold text-white mt-1">{inq.customerName}</p>
                          <p className="text-[10px] text-zinc-400">{inq.phone}</p>
                          <p className="text-[10px] text-zinc-500">{inq.email}</p>
                        </td>
                        <td className="py-4 px-3">
                          <p className="font-bold text-white uppercase text-[10px]">{inq.occasion}</p>
                          <p className="text-[10px] text-zinc-400 mt-1 flex items-center gap-1">
                            📅 Date: {inq.eventDate}
                          </p>
                          <p className="text-[10px] text-orange-500 font-bold mt-0.5">
                            👥 Guests: {inq.guestCount} Pax
                          </p>
                        </td>
                        <td className="py-4 px-3">
                          <span className="px-2 py-1 bg-zinc-900 border border-white/5 rounded text-[10px] text-zinc-300">
                            {inq.packageSelected}
                          </span>
                        </td>
                        <td className="py-4 px-3">
                          <p className="text-[11px] text-zinc-300 leading-snug">
                            {inq.message || 'No custom notes declared.'}
                          </p>
                        </td>
                        <td className="py-4 px-3 text-right">
                          <select
                            value={inq.status}
                            onChange={(e) => onUpdateInquiryStatus(inq.id, e.target.value as any)}
                            className="bg-zinc-900 border border-white/5 rounded px-2.5 py-1.5 text-[11px] text-white focus:outline-none focus:border-orange-500 cursor-pointer"
                          >
                            <option value="Pending">Pending review</option>
                            <option value="Contacted">Contacted Host</option>
                            <option value="Closed">Deal Closed 🎉</option>
                          </select>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            ) : (
              <div className="py-12 text-center text-zinc-500 text-xs">
                Awaiting premium catering submissions. Use Inquiry form on Catering section to populate.
              </div>
            )}
          </div>
        )}

        {/* 5. Cloud Kitchen Settings Tab View */}
        {activeAdminTab === 'settings' && (
          <div className="space-y-8 animate-in fade-in duration-200">
            <div>
              <h3 className="text-lg font-bold font-display text-white">Kitchen Parameters & Settings</h3>
              <p className="text-xs text-zinc-400 mt-0.5">Configure operational thresholds, WhatsApp numbers, and delivery pricing rules</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-3xl">
              <div>
                <label className="text-[10px] text-zinc-400 uppercase tracking-widest font-extrabold mb-1.5 block">WhatsApp Operational Hotline *</label>
                <input
                  type="text"
                  value={whatsAppNumber}
                  onChange={(e) => setWhatsAppNumber(e.target.value)}
                  className="w-full bg-zinc-950 border border-white/5 rounded-xl px-4 py-3 text-xs text-white"
                  placeholder="+91 98610 50067"
                />
                <p className="text-[9px] text-zinc-500 mt-1">This number receives formulated order payloads directly.</p>
              </div>

              <div>
                <label className="text-[10px] text-zinc-400 uppercase tracking-widest font-extrabold mb-1.5 block">Kitchen Label Title</label>
                <input
                  type="text"
                  value={kitchenName}
                  onChange={(e) => setKitchenName(e.target.value)}
                  className="w-full bg-zinc-950 border border-white/5 rounded-xl px-4 py-3 text-xs text-white"
                />
              </div>

              <div>
                <label className="text-[10px] text-zinc-400 uppercase tracking-widest font-extrabold mb-1.5 block">Delivery Fee (₹)</label>
                <input
                  type="number"
                  value={deliveryCharge}
                  onChange={(e) => setDeliveryCharge(Number(e.target.value))}
                  className="w-full bg-zinc-950 border border-white/5 rounded-xl px-4 py-3 text-xs text-white"
                />
              </div>

              <div>
                <label className="text-[10px] text-zinc-400 uppercase tracking-widest font-extrabold mb-1.5 block">Minimum Home Delivery Cap (₹)</label>
                <input
                  type="number"
                  value={minOrderCheck}
                  onChange={(e) => setMinOrderCheck(Number(e.target.value))}
                  className="w-full bg-zinc-950 border border-white/5 rounded-xl px-4 py-3 text-xs text-white"
                />
              </div>

              <div className="md:col-span-2 pt-4 border-t border-white/5">
                <div className="flex items-center justify-between p-4 bg-black/60 rounded-xl border border-white/5">
                  <div>
                    <h4 className="text-xs font-bold text-white">Accept New Incoming Orders</h4>
                    <p className="text-[10px] text-zinc-500 mt-0.5">Toggle status of the digital kitchen storefront availability.</p>
                  </div>

                  <button
                    onClick={() => setIsAcceptingOrders(!isAcceptingOrders)}
                    className={`px-4 py-2 rounded-lg text-xs font-extrabold uppercase transition-all ${
                      isAcceptingOrders
                        ? 'bg-emerald-600/20 text-emerald-400 border border-emerald-500/30'
                        : 'bg-red-950/20 text-red-500 border border-red-900/30'
                    }`}
                  >
                    {isAcceptingOrders ? '● ACCEPTING ORDERS' : '● CLOSED'}
                  </button>
                </div>
              </div>
            </div>

            <div className="pt-6 border-t border-white/5 flex justify-end gap-3">
              <button
                onClick={() => alert('Operational settings saved successfully inside active application state!')}
                className="px-6 py-3 rounded-xl bg-orange-600 hover:bg-orange-500 text-white font-black text-xs uppercase tracking-widest transition-all shadow-[0_0_15px_rgba(234,88,12,0.3)] active:scale-95"
              >
                Save Settings
              </button>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
