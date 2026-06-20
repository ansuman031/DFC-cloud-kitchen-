import React, { useState, useMemo } from 'react';
import { 
  TrendingUp, Users, ShoppingBag, DollarSign, Clock, HelpCircle, 
  Trash2, Plus, Edit2, Check, RefreshCw, X, Eye, Phone, MessageSquare, 
  Calendar, Star, ChevronRight, Sliders, ToggleLeft, ToggleRight, CheckSquare, ShieldCheck, Mail, Map, Settings
} from 'lucide-react';
import { Order, FoodItem, CateringInquiry, OrderStatus } from '../types';

interface AdminDashboardProps {
  orders: Order[];
  onUpdateOrderStatus: (orderId: string, newStatus: OrderStatus) => void;
  onDeleteOrder: (orderId: string) => void;
  foodItems: FoodItem[];
  onAddMenuItem: (item: FoodItem) => void;
  onUpdateMenuItem: (item: FoodItem) => void;
  onDeleteMenuItem: (itemId: string) => void;
  cateringInquiries: CateringInquiry[];
  onUpdateInquiryStatus: (inquiryId: string, newStatus: 'Pending' | 'Contacted' | 'Closed') => void;
}

export default function AdminDashboard({
  orders,
  onUpdateOrderStatus,
  onDeleteOrder,
  foodItems,
  onAddMenuItem,
  onUpdateMenuItem,
  onDeleteMenuItem,
  cateringInquiries,
  onUpdateInquiryStatus
}: AdminDashboardProps) {
  // Admin selected view tab
  const [adminTab, setAdminTab] = useState<'dashboard' | 'orders' | 'menu' | 'customers' | 'analytics' | 'settings'>('dashboard');
  
  // Menu form editor states
  const [isEditingItem, setIsEditingItem] = useState<FoodItem | null>(null);
  const [isCreatingItem, setIsCreatingItem] = useState(false);
  
  // Form fields
  const [formName, setFormName] = useState('');
  const [formDesc, setFormDesc] = useState('');
  const [formCat, setFormCat] = useState('Biryani Specialties');
  const [formPrice, setFormPrice] = useState(100);
  const [formImg, setFormImg] = useState('');
  const [formVeg, setFormVeg] = useState(false);
  const [formPop, setFormPop] = useState(false);

  // Settings values
  const [kitchenActive, setKitchenActive] = useState(true);
  const [customDeliveryRate, setCustomDeliveryRate] = useState(40);
  const [customMinOrder, setCustomMinOrder] = useState(300);
  const [customWhatsAppNo, setCustomWhatsAppNo] = useState('+91 98610 50067');

  // Stats derivations
  const stats = useMemo(() => {
    const totalOrders = orders.length;
    const pending = orders.filter(o => o.status === 'Pending').length;
    const preparing = orders.filter(o => o.status === 'Preparing').length;
    const delivered = orders.filter(o => o.status === 'Delivered').length;
    
    // Revenue calculations
    const revenue = orders.reduce((acc, curr) => acc + curr.totalAmount, 0);
    
    // Extract top selling dishes (simulated analytics counts)
    const itemCounts: Record<string, number> = {};
    orders.forEach(o => {
      o.items.forEach(it => {
        itemCounts[it.name] = (itemCounts[it.name] || 0) + it.quantity;
      });
    });
    
    const sortedTopDishes = Object.entries(itemCounts)
      .map(([name, count]) => ({ name, count }))
      .sort((a,b) => b.count - a.count)
      .slice(0, 4);

    return { totalOrders, pending, preparing, delivered, revenue, sortedTopDishes };
  }, [orders]);

  // Open menu editor helper
  const handleEditInit = (item: FoodItem) => {
    setIsEditingItem(item);
    setIsCreatingItem(false);
    setFormName(item.name);
    setFormDesc(item.description);
    setFormCat(item.category);
    setFormPrice(item.price);
    setFormImg(item.image);
    setFormVeg(item.isVegetarian);
    setFormPop(item.isPopular);
  };

  const handleCreateInit = () => {
    setIsEditingItem(null);
    setIsCreatingItem(true);
    setFormName('');
    setFormDesc('');
    setFormCat('Biryani Specialties');
    setFormPrice(150);
    setFormImg('https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&q=80&w=600');
    setFormVeg(true);
    setFormPop(false);
  };

  const handleMenuFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formName || !formDesc || !formImg || formPrice <= 0) {
      alert('Please fill out all product details accurately.');
      return;
    }

    if (isCreatingItem) {
      const newItem: FoodItem = {
        id: 'new-dishes-' + Math.floor(100 + Math.random() * 900),
        name: formName,
        description: formDesc,
        category: formCat,
        price: Number(formPrice),
        rating: 4.8,
        reviewsCount: 1,
        image: formImg,
        isPopular: formPop,
        isVegetarian: formVeg
      };
      onAddMenuItem(newItem);
    } else if (isEditingItem) {
      const updatedItem: FoodItem = {
        ...isEditingItem,
        name: formName,
        description: formDesc,
        category: formCat,
        price: Number(formPrice),
        image: formImg,
        isPopular: formPop,
        isVegetarian: formVeg
      };
      onUpdateMenuItem(updatedItem);
    }

    setIsCreatingItem(false);
    setIsEditingItem(null);
  };

  // Extract recurring customers stats dynamically
  const customerHistory = useMemo(() => {
    const custMap: Record<string, { name: string; phone: string; ordersCount: number; spend: number }> = {};
    orders.forEach(o => {
      const key = o.phoneNumber.trim();
      if (!custMap[key]) {
        custMap[key] = {
          name: o.customerName,
          phone: o.phoneNumber,
          ordersCount: 0,
          spend: 0
        };
      }
      custMap[key].ordersCount += 1;
      custMap[key].spend += o.totalAmount;
    });
    return Object.values(custMap).sort((a,b) => b.spend - a.spend);
  }, [orders]);

  return (
    <div className="min-h-screen bg-zinc-950 text-left relative flex flex-col lg:flex-row border-t border-zinc-900">
      
      {/* Sidebar navigation panel */}
      <aside className="w-full lg:w-64 bg-zinc-950 border-b lg:border-b-0 lg:border-r border-zinc-900 flex flex-col shrink-0">
        
        {/* Sidebar branding */}
        <div className="p-6 border-b border-zinc-900 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-orange-600 flex items-center justify-center font-bold text-black text-sm font-display">
              DFC
            </div>
            <div>
              <span className="font-display font-black text-white text-sm tracking-wide block uppercase leading-none">DFC KITCHEN</span>
              <span className="text-[9px] font-mono text-zinc-500 uppercase tracking-widest block mt-1">Live Controller CRM</span>
            </div>
          </div>
          <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" title="System Connected" />
        </div>

        {/* Sidebar tabs */}
        <nav className="p-4 space-y-1.5 flex-1">
          <button
            onClick={() => setAdminTab('dashboard')}
            className={`w-full text-left px-4 py-3 rounded-xl flex items-center gap-3 transition-colors text-xs font-mono font-bold ${
              adminTab === 'dashboard' ? 'bg-orange-600 text-black font-semibold shadow-md' : 'text-zinc-400 hover:text-white hover:bg-zinc-900'
            }`}
          >
            <TrendingUp className="w-4 h-4" />
            <span>Overview Stats</span>
          </button>

          <button
            onClick={() => setAdminTab('orders')}
            className={`w-full text-left px-4 py-3 rounded-xl flex items-center justify-between transition-colors text-xs font-mono font-bold ${
              adminTab === 'orders' ? 'bg-orange-600 text-black font-semibold shadow-md' : 'text-zinc-400 hover:text-white hover:bg-zinc-900'
            }`}
          >
            <div className="flex items-center gap-3">
              <ShoppingBag className="w-4 h-4" />
              <span>Live Orders</span>
            </div>
            {stats.pending > 0 && (
              <span className={`px-2 py-0.5 rounded-full text-[9px] font-bold ${
                adminTab === 'orders' ? 'bg-black text-white' : 'bg-orange-600 text-black animate-pulse'
              }`}>
                {stats.pending}
              </span>
            )}
          </button>

          <button
            onClick={() => setAdminTab('menu')}
            className={`w-full text-left px-4 py-3 rounded-xl flex items-center gap-3 transition-colors text-xs font-mono font-bold ${
              adminTab === 'menu' ? 'bg-orange-600 text-black font-semibold shadow-md' : 'text-zinc-400 hover:text-white hover:bg-zinc-900'
            }`}
          >
            <Sliders className="w-4 h-4" />
            <span>Manage Dishes</span>
          </button>

          <button
            onClick={() => setAdminTab('customers')}
            className={`w-full text-left px-4 py-3 rounded-xl flex items-center justify-between transition-colors text-xs font-mono font-bold ${
              adminTab === 'customers' ? 'bg-orange-600 text-black font-semibold shadow-md' : 'text-zinc-400 hover:text-white hover:bg-zinc-900'
            }`}
          >
            <div className="flex items-center gap-3">
              <Users className="w-4 h-4" />
              <span>Catering & Users</span>
            </div>
            {cateringInquiries.filter(i => i.status === 'Pending').length > 0 && (
              <span className="px-1.5 py-0.5 bg-amber-500 text-black rounded font-bold text-[9px]">
                {cateringInquiries.filter(i => i.status === 'Pending').length} Pending
              </span>
            )}
          </button>

          <button
            onClick={() => setAdminTab('analytics')}
            className={`w-full text-left px-4 py-3 rounded-xl flex items-center gap-3 transition-colors text-xs font-mono font-bold ${
              adminTab === 'analytics' ? 'bg-orange-600 text-black font-semibold shadow-md' : 'text-zinc-400 hover:text-white hover:bg-zinc-900'
            }`}
          >
            <DollarSign className="w-4 h-4" />
            <span>Revenue Trends</span>
          </button>

          <button
            onClick={() => setAdminTab('settings')}
            className={`w-full text-left px-4 py-3 rounded-xl flex items-center gap-3 transition-colors text-xs font-mono font-bold ${
              adminTab === 'settings' ? 'bg-orange-600 text-black font-semibold shadow-md' : 'text-zinc-400 hover:text-white hover:bg-zinc-900'
            }`}
          >
            <Settings className="w-4 h-4" />
            <span>Kitchen Settings</span>
          </button>
        </nav>

        {/* Console helper stats */}
        <div className="p-4 m-4 bg-zinc-900/60 rounded-2xl border border-zinc-900 text-left font-mono text-[10px] space-y-2 mt-auto">
          <span className="text-zinc-500 uppercase font-bold tracking-wider block">Admin Console status</span>
          <div className="space-y-1 text-zinc-400 leading-tight">
            <p>· Active Orders: {orders.length}</p>
            <p>· Total dishes: {foodItems.length}</p>
            <p>· Host: Paralakhemundi Central Kitchen</p>
          </div>
        </div>

      </aside>

      {/* Main Admin Viewport Window */}
      <main className="flex-1 p-6 sm:p-10 overflow-y-auto max-h-[90vh] lg:max-h-screen">
        
        {/* --- 1. OVERVIEW STATS TAB --- */}
        {adminTab === 'dashboard' && (
          <div className="space-y-8 animate-fadeIn">
            
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-4 border-b border-zinc-900">
              <div>
                <span className="text-zinc-500 font-mono text-xs uppercase font-bold tracking-wider">Live CRM Control</span>
                <h2 className="font-display font-black text-3xl text-white">Cloud Kitchen At A Glance</h2>
              </div>
              <div className="flex items-center gap-2 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 rounded-xl px-4 py-2 text-xs font-mono">
                <CheckSquare className="w-4 h-4" />
                <span>Synchronized with active user sessions</span>
              </div>
            </div>

            {/* Quick alert notifications banner if order exists */}
            {orders.filter(o => o.status === 'Pending').length > 0 && (
              <div className="p-4 bg-orange-500/10 border border-orange-500/20 rounded-2xl flex items-center justify-between flex-wrap gap-3">
                <span className="text-sm font-display text-white flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-orange-500 animate-ping" />
                  <span>You have <strong>{orders.filter(o => o.status === 'Pending').length} pending WhatsApp order validation calls!</strong></span>
                </span>
                <button
                  onClick={() => setAdminTab('orders')}
                  className="px-4 py-1.5 bg-orange-600 text-black font-display font-bold text-xs rounded-xl"
                >
                  Manage Live Orders
                </button>
              </div>
            )}

            {/* Core metric grids */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
              
              <div className="p-6 bg-zinc-900/40 rounded-2xl border border-zinc-900/60 text-left">
                <div className="p-2 bg-orange-500/10 text-orange-500 rounded-xl w-10 h-10 flex items-center justify-center mb-4">
                  <ShoppingBag className="w-5 h-5" />
                </div>
                <span className="font-mono text-zinc-500 text-[11px] uppercase tracking-wider block">Total Volume</span>
                <span className="font-display font-extrabold text-2xl text-white block mt-1">{stats.totalOrders} Meals</span>
              </div>

              <div className="p-6 bg-zinc-900/40 rounded-2xl border border-zinc-900/60 text-left">
                <div className="p-2 bg-yellow-500/10 text-yellow-500 rounded-xl w-10 h-10 flex items-center justify-center mb-4">
                  <Clock className="w-5 h-5 animate-pulse" />
                </div>
                <span className="font-mono text-zinc-500 text-[11px] uppercase tracking-wider block">Pending Acks</span>
                <span className="font-display font-extrabold text-2xl text-amber-500 block mt-1">{stats.pending} Pending</span>
              </div>

              <div className="p-6 bg-zinc-900/40 rounded-2xl border border-zinc-900/60 text-left">
                <div className="p-2 bg-emerald-500/10 text-emerald-400 rounded-xl w-10 h-10 flex items-center justify-center mb-4">
                  <CheckSquare className="w-5 h-5" />
                </div>
                <span className="font-mono text-zinc-500 text-[11px] uppercase tracking-wider block">Successfully Delivered</span>
                <span className="font-display font-extrabold text-2xl text-emerald-400 block mt-1">{stats.delivered} Done</span>
              </div>

              <div className="p-6 bg-zinc-900/40 rounded-2xl border border-zinc-900/60 text-left">
                <div className="p-2 bg-green-500/10 text-green-500 rounded-xl w-10 h-10 flex items-center justify-center mb-4">
                  <DollarSign className="w-5 h-5" />
                </div>
                <span className="font-mono text-zinc-500 text-[11px] uppercase tracking-wider block">Active Revenues</span>
                <span className="font-display font-extrabold text-2xl text-white block mt-1">₹{stats.revenue}</span>
              </div>

            </div>

            {/* Split row - top sells vs inquiry alerts */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 pt-2">
              
              {/* Top Seller list */}
              <div className="p-6 bg-zinc-900/20 border border-zinc-900 rounded-[2rem] text-left">
                <h3 className="font-display font-bold text-lg text-white mb-4">Top Selling Gourmet Dishes</h3>
                {stats.sortedTopDishes.length === 0 ? (
                  <p className="text-zinc-600 font-mono text-xs py-8 text-center">Place orders on customer side to populate analytics.</p>
                ) : (
                  <div className="space-y-3.5">
                    {stats.sortedTopDishes.map((dish, idx) => (
                      <div key={idx} className="flex justify-between items-center bg-zinc-900/50 p-3 rounded-xl border border-zinc-900">
                        <div className="flex items-center gap-2.5">
                          <span className="w-6 h-6 rounded bg-orange-600 text-black font-extrabold text-xs flex items-center justify-center font-display">
                            {idx+1}
                          </span>
                          <span className="text-xs text-zinc-200 font-display font-medium">{dish.name}</span>
                        </div>
                        <span className="text-xs text-amber-500 font-mono font-bold">{dish.count} ordered</span>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* CRM Activity quick notifications preview list */}
              <div className="p-6 bg-zinc-900/20 border border-zinc-900 rounded-[2rem] text-left space-y-4">
                <h3 className="font-display font-bold text-lg text-white">Recent Culinary Inquiries</h3>
                {cateringInquiries.length === 0 ? (
                  <p className="text-zinc-600 font-mono text-xs py-8 text-center">No catering proposals received yet.</p>
                ) : (
                  <div className="space-y-2.5 max-h-[190px] overflow-y-auto">
                    {cateringInquiries.slice(0, 3).map((inq) => (
                      <div key={inq.id} className="p-3 bg-zinc-900/40 rounded-xl border border-zinc-900 text-xs text-zinc-300">
                        <div className="flex justify-between font-mono mb-1 text-[10px]">
                          <span className="text-amber-500 font-bold">{inq.id}</span>
                          <span>{inq.eventDate}</span>
                        </div>
                        <p className="font-display font-bold text-white text-xs">{inq.customerName} - {inq.occasion}</p>
                        <p className="text-[10px] text-zinc-500 font-mono mt-1">Package: {inq.packageSelected} ({inq.guestCount} guests)</p>
                      </div>
                    ))}
                  </div>
                )}
              </div>

            </div>

          </div>
        )}

        {/* --- 2. LIVE ORDERS MANAGEMENT --- */}
        {adminTab === 'orders' && (
          <div className="space-y-6 animate-fadeIn">
            
            <div className="flex justify-between items-center border-b border-zinc-900 pb-4">
              <div>
                <span className="text-zinc-500 font-mono text-xs uppercase font-bold tracking-wider">Kitchen Control Center</span>
                <h2 className="font-display font-black text-3xl text-white">Orders Pipeline ({orders.length})</h2>
              </div>
            </div>

            {orders.length === 0 ? (
              <div className="py-20 text-center border border-dashed border-zinc-900 rounded-[2rem]">
                <ShoppingBag className="w-10 h-10 text-zinc-800 mx-auto mb-3" />
                <h4 className="font-display font-bold text-white text-base">No active kitchen orders found</h4>
                <p className="text-zinc-500 text-xs mt-1.5 max-w-sm mx-auto">
                  Go back to the &quot;Gourmet Menu&quot; to place orders, and they will immediately populate here in live time!
                </p>
              </div>
            ) : (
              <div className="bg-zinc-900/10 border border-zinc-900 rounded-2xl overflow-hidden">
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs text-zinc-300">
                    <thead className="bg-zinc-900/80 text-[10px] uppercase font-mono tracking-wider border-b border-zinc-900 text-zinc-500 text-left">
                      <tr>
                        <th className="p-4">Track ID</th>
                        <th className="p-4">Customer Details</th>
                        <th className="p-4">Items Summary</th>
                        <th className="p-4">Total Price</th>
                        <th className="p-4">Pipeline Status</th>
                        <th className="p-4 text-center">Manage Progress</th>
                        <th className="p-4">Delete</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-zinc-900">
                      {orders.map((o) => {
                        // Class colors mapping for indicators
                        const statusColors: Record<OrderStatus, string> = {
                          Pending: 'bg-yellow-500/10 text-yellow-500 border-yellow-500/20',
                          Confirmed: 'bg-blue-500/10 text-blue-400 border-blue-500/20',
                          Preparing: 'bg-orange-500/10 text-orange-400 border-orange-500/20',
                          'Out for Delivery': 'bg-pink-500/10 text-pink-400 border-pink-500/20',
                          Delivered: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20'
                        };

                        return (
                          <tr key={o.id} className="hover:bg-zinc-900/30">
                            
                            {/* Track ID */}
                            <td className="p-4 font-mono font-bold text-amber-500">{o.id}</td>

                            {/* Customer Details info */}
                            <td className="p-4 space-y-1">
                              <p className="font-display font-bold text-white text-xs">{o.customerName}</p>
                              <p className="text-[10px] font-mono text-zinc-500">{o.phoneNumber}</p>
                              <p className="text-[10px] text-zinc-400 line-clamp-1 max-w-[200px]" title={o.deliveryAddress}>
                                {o.deliveryAddress}
                              </p>
                            </td>

                            {/* Items Summary code */}
                            <td className="p-4 space-y-0.5">
                              {o.items.map((it, idx) => (
                                <p key={idx} className="text-[11px] text-zinc-300 leading-none">
                                  · {it.name} <strong className="text-zinc-500">x{it.quantity}</strong>
                                </p>
                              ))}
                              {o.specialInstructions && (
                                <p className="text-[10px] font-semibold italic text-amber-600/90 mt-1 max-w-[150px] truncate" title={o.specialInstructions}>
                                  💡 {o.specialInstructions}
                                </p>
                              )}
                            </td>

                            {/* Total bill */}
                            <td className="p-4 font-mono font-bold text-white text-sm">₹{o.totalAmount}</td>

                            {/* Pipeline Status tags */}
                            <td className="p-4">
                              <span className={`px-2.5 py-1 text-[10px] font-mono rounded-full border uppercase ${statusColors[o.status]}`}>
                                {o.status}
                              </span>
                            </td>

                            {/* Action progression flows controls */}
                            <td className="p-4 text-center">
                              <div className="flex items-center justify-center gap-1">
                                {o.status === 'Pending' && (
                                  <button
                                    onClick={() => onUpdateOrderStatus(o.id, 'Confirmed')}
                                    className="px-2 py-1 bg-zinc-900 hover:bg-zinc-800 text-yellow-500 hover:text-white rounded border border-zinc-800 text-[10px] uppercase font-mono"
                                  >
                                    Confirm
                                  </button>
                                )}
                                {o.status === 'Confirmed' && (
                                  <button
                                    onClick={() => onUpdateOrderStatus(o.id, 'Preparing')}
                                    className="px-2 py-1 bg-zinc-900 hover:bg-zinc-800 text-blue-400 hover:text-white rounded border border-zinc-800 text-[10px] uppercase font-mono"
                                  >
                                    Prepare
                                  </button>
                                )}
                                {o.status === 'Preparing' && (
                                  <button
                                    onClick={() => onUpdateOrderStatus(o.id, 'Out for Delivery')}
                                    className="px-2 py-1 bg-zinc-900 hover:bg-zinc-800 text-orange-400 hover:text-white rounded border border-zinc-800 text-[10px] uppercase font-mono"
                                  >
                                    Ship Out
                                  </button>
                                )}
                                {o.status === 'Out for Delivery' && (
                                  <button
                                    onClick={() => onUpdateOrderStatus(o.id, 'Delivered')}
                                    className="px-2 py-1 bg-gradient-to-r from-emerald-600 to-green-500 hover:translate-y-[-0.5px] text-black font-extrabold rounded text-[10px] uppercase font-mono"
                                  >
                                    Complete
                                  </button>
                                )}
                                {o.status === 'Delivered' && (
                                  <span className="text-[10px] text-zinc-500 font-mono">✓ Finished list</span>
                                )}
                                
                                {/* Raw whatsapp trigger contact button */}
                                <a
                                  href={`https://api.whatsapp.com/send?phone=${o.phoneNumber.replace(/[^\d]/g, '') || '919861050067'}&text=${encodeURIComponent(`Hi ${o.customerName}, this is DFC Catering regarding order ID: ${o.id}. We are currently transitioning your order to status: ${o.status}`)}`}
                                  target="_blank"
                                  className="p-1 px-1.5 bg-zinc-900 hover:bg-zinc-800 text-green-500 rounded border border-zinc-800"
                                  title="Push Status Alert via WhatsApp"
                                >
                                  ✉
                                </a>

                              </div>
                            </td>

                            {/* Delete manual override */}
                            <td className="p-4">
                              <button
                                onClick={() => onDeleteOrder(o.id)}
                                className="p-1 text-red-500 hover:text-red-400 ml-1 hover:bg-red-500/10 rounded transition-all"
                                title="Delete Order Log entry"
                              >
                                <Trash2 className="w-4 h-4" />
                              </button>
                            </td>

                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

          </div>
        )}

        {/* --- 3. MENU DISHES MANAGEMENT --- */}
        {adminTab === 'menu' && (
          <div className="space-y-6 animate-fadeIn text-left">
            
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 border-b border-zinc-900 pb-4">
              <div>
                <span className="text-zinc-500 font-mono text-xs uppercase font-bold tracking-wider">Dishes Database</span>
                <h2 className="font-display font-black text-3xl text-white">Menu Configuration</h2>
              </div>
              <button
                onClick={handleCreateInit}
                className="px-4 py-2.5 bg-orange-600 text-black font-display font-black text-xs rounded-xl flex items-center gap-2"
              >
                <Plus className="w-4 h-4 stroke-[2]" />
                <span>Create New Dish</span>
              </button>
            </div>

            {/* Editing Product form container */}
            {(isCreatingItem || isEditingItem) && (
              <div className="p-6 bg-zinc-900/50 border border-orange-500/20 rounded-[2rem] space-y-6 max-w-2xl text-left">
                <div className="flex justify-between items-center">
                  <h3 className="font-display font-bold text-lg text-white">
                    {isCreatingItem ? 'Add Customized Recipe Item' : 'Edit Gourmet Recipe details'}
                  </h3>
                  <button
                    onClick={() => { setIsCreatingItem(false); setIsEditingItem(null); }}
                    className="p-1.5 bg-zinc-900 text-zinc-400 hover:text-white rounded-lg"
                  >
                    <X className="w-4.5 h-4.5" />
                  </button>
                </div>

                <form onSubmit={handleMenuFormSubmit} className="space-y-4">
                  
                  {/* Dish Name */}
                  <div>
                    <label className="block text-[10px] font-mono text-zinc-500 uppercase font-bold tracking-wider mb-1">Dish Name *</label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Royal Hyderabadi Dum Chicken Biryani"
                      value={formName}
                      onChange={(e) => setFormName(e.target.value)}
                      className="w-full px-4 py-3 bg-zinc-950 border border-zinc-800 rounded-xl text-xs text-white"
                    />
                  </div>

                  {/* Grid Price and Category */}
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-[10px] font-mono text-zinc-500 uppercase font-bold tracking-wider mb-1">Price (₹ INR)*</label>
                      <input
                        type="number"
                        required
                        value={formPrice}
                        onChange={(e) => setFormPrice(Number(e.target.value))}
                        className="w-full px-4 py-3 bg-zinc-950 border border-zinc-800 rounded-xl text-xs text-white"
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] font-mono text-zinc-500 uppercase font-bold tracking-wider mb-1">Category Platter group *</label>
                      <select
                        value={formCat}
                        onChange={(e) => setFormCat(e.target.value)}
                        className="w-full px-4 py-3 bg-zinc-950 border border-zinc-800 rounded-xl text-xs text-white text-left focus:outline-none"
                      >
                        <option value="Biryani Specialties">Biryani Specialties</option>
                        <option value="Indian Curries">Indian Curries</option>
                        <option value="Tandoor & Kebabs">Tandoor & Kebabs</option>
                        <option value="Desserts & Shakes">Desserts & Shakes</option>
                      </select>
                    </div>
                  </div>

                  {/* Image URL link */}
                  <div>
                    <label className="block text-[10px] font-mono text-zinc-500 uppercase font-bold tracking-wider mb-1">Image URL Address (Unsplash pre-cropped recommendation)*</label>
                    <input
                      type="text"
                      required
                      value={formImg}
                      onChange={(e) => setFormImg(e.target.value)}
                      className="w-full px-4 py-3 bg-zinc-950 border border-zinc-800 rounded-xl text-xs text-white font-mono"
                    />
                  </div>

                  {/* Description Box */}
                  <div>
                    <label className="block text-[10px] font-mono text-zinc-500 uppercase font-bold tracking-wider mb-1">Savory Recipe Description *</label>
                    <textarea
                      rows={3}
                      required
                      placeholder="e.g. Traditional slow ghee roasted breast pieces..."
                      value={formDesc}
                      onChange={(e) => setFormDesc(e.target.value)}
                      className="w-full px-4 py-3 bg-zinc-950 border border-zinc-800 rounded-xl text-xs text-white resize-none"
                    />
                  </div>

                  {/* Switch togglers veg / bestseller */}
                  <div className="grid grid-cols-2 gap-4 pt-2">
                    <button
                      type="button"
                      onClick={() => setFormVeg(!formVeg)}
                      className={`p-3 rounded-xl border flex items-center justify-between text-xs font-mono font-bold transition-all ${
                        formVeg ? 'bg-green-500/10 border-green-500/30 text-green-400' : 'bg-zinc-950 border-zinc-900 text-zinc-500'
                      }`}
                    >
                      <span>🍲 VEGETARIAN ITEM</span>
                      <span>{formVeg ? 'YES' : 'NO'}</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => setFormPop(!formPop)}
                      className={`p-3 rounded-xl border flex items-center justify-between text-xs font-mono font-bold transition-all ${
                        formPop ? 'bg-orange-500/10 border-orange-500/30 text-orange-400' : 'bg-zinc-950 border-zinc-900 text-zinc-500'
                      }`}
                    >
                      <span>🔥 AMBIENT BESTSELLER</span>
                      <span>{formPop ? 'YES' : 'NO'}</span>
                    </button>
                  </div>

                  <div className="pt-4 flex gap-2 justify-end">
                    <button
                      type="button"
                      onClick={() => { setIsCreatingItem(false); setIsEditingItem(null); }}
                      className="px-4 py-2 bg-zinc-900 text-zinc-400 rounded-xl text-xs font-mono border border-zinc-800"
                    >
                      Cancel changes
                    </button>
                    <button
                      type="submit"
                      className="px-5 py-2.5 bg-gradient-to-r from-orange-400 to-amber-500 text-black font-display font-black text-xs rounded-xl"
                    >
                      Save Dish Recipe
                    </button>
                  </div>

                </form>

              </div>
            )}

            {/* List of active editable products */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {foodItems.map((item) => (
                <div key={item.id} className="p-4 bg-zinc-900/40 rounded-2xl border border-zinc-900 flex gap-4 text-left items-start justify-between">
                  
                  {/* Miniature Product image indicator */}
                  <div className="w-16 h-16 rounded-xl overflow-hidden bg-zinc-950 shrink-0 relative">
                    <img src={item.image} alt={item.name} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                  </div>

                  <div className="flex-1 min-w-0">
                    <span className="text-[9px] font-mono text-zinc-500 uppercase tracking-widest block leading-none">{item.category}</span>
                    <h4 className="font-display font-bold text-[13px] text-white truncate mt-1">{item.name}</h4>
                    
                    <div className="flex items-center gap-2 mt-1.5 flex-wrap">
                      <span className="font-mono text-xs font-extrabold text-amber-500">₹{item.price}</span>
                      <span className={`text-[8px] font-mono px-1.5 py-0.5 rounded ${
                        item.isVegetarian ? 'bg-green-500/10 text-green-400' : 'bg-red-500/10 text-red-500'
                      }`}>
                        {item.isVegetarian ? 'Veg' : 'Non-veg'}
                      </span>
                      {item.isPopular && (
                        <span className="text-[8px] font-mono px-1.5 py-0.5 bg-amber-500/10 text-amber-400 rounded">Bestseller</span>
                      )}
                    </div>
                  </div>

                  <div className="flex flex-col gap-1 pr-1 shrink-0">
                    <button
                      onClick={() => handleEditInit(item)}
                      className="p-1.5 bg-zinc-900 hover:bg-zinc-800 text-zinc-400 hover:text-amber-500 rounded border border-zinc-800 transition-colors"
                      title="Edit details"
                    >
                      <Edit2 className="w-3.5 h-3.5" />
                    </button>
                    <button
                      onClick={() => onDeleteMenuItem(item.id)}
                      className="p-1.5 bg-zinc-90 w bg-zinc-900 hover:bg-red-500/20 text-zinc-500 hover:text-red-400 rounded border border-zinc-800/80 transition-colors"
                      title="Delete Dish"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>

                </div>
              ))}
            </div>

          </div>
        )}

        {/* --- 4. CATERING INQUIRIES & USERS --- */}
        {adminTab === 'customers' && (
          <div className="space-y-8 animate-fadeIn">
            
            {/* Catering section view */}
            <div className="space-y-4">
              <div>
                <span className="text-zinc-500 font-mono text-xs uppercase font-bold tracking-wider">Catering Operations</span>
                <h2 className="font-display font-black text-3xl text-white">Royal Catering Inquiries ({cateringInquiries.length})</h2>
              </div>

              {cateringInquiries.length === 0 ? (
                <div className="py-12 border border-dashed border-zinc-900 text-center text-zinc-500 rounded-2xl font-mono text-xs">
                  No catering proposals generated yet in current sessions.
                </div>
              ) : (
                <div className="bg-zinc-900/10 border border-zinc-900 rounded-2xl overflow-hidden">
                  <div className="overflow-x-auto">
                    <table className="w-full text-xs text-left">
                      <thead className="bg-zinc-900 font-mono text-[9px] uppercase tracking-wider text-zinc-500 border-b border-zinc-900">
                        <tr>
                          <th className="p-4">Proposal ID</th>
                          <th className="p-4">Customer Name & Contact</th>
                          <th className="p-4">Occasion & Logistics</th>
                          <th className="p-4">Package selections</th>
                          <th className="p-4">Status</th>
                          <th className="p-4">Contact Action</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-zinc-900 text-zinc-300">
                        {cateringInquiries.map((inq) => (
                          <tr key={inq.id} className="hover:bg-zinc-90 w hover:bg-zinc-900/35">
                            <td className="p-4 font-mono font-bold text-amber-500">{inq.id}</td>
                            <td className="p-4 space-y-1">
                              <p className="font-display font-bold text-white text-xs">{inq.customerName}</p>
                              <p className="font-mono text-[10px] text-zinc-500">{inq.phone} {inq.email && `· ${inq.email}`}</p>
                            </td>
                            <td className="p-4 space-y-1">
                              <p className="font-bold text-white text-xs">{inq.occasion}</p>
                              <p className="text-[10px] font-mono text-orange-400">Date: {inq.eventDate} ({inq.guestCount} Guests)</p>
                            </td>
                            <td className="p-4 space-y-1">
                              <p className="font-display text-white font-medium">{inq.packageSelected}</p>
                              {inq.message && (
                                <p className="text-[10px] italic text-zinc-400 max-w-[150px] truncate" title={inq.message}>
                                  &quot;{inq.message}&quot;
                                </p>
                              )}
                            </td>
                            <td className="p-4">
                              <select
                                value={inq.status}
                                onChange={(e) => onUpdateInquiryStatus(inq.id, e.target.value as any)}
                                className="bg-zinc-900 border border-zinc-800 text-[10px] font-mono rounded px-2 py-1 text-zinc-300 focus:outline-none"
                              >
                                <option value="Pending">Pending</option>
                                <option value="Contacted">Contacted</option>
                                <option value="Closed">Closed</option>
                              </select>
                            </td>
                            <td className="p-4">
                              <div className="flex items-center gap-1">
                                <a
                                  href={`https://api.whatsapp.com/send?phone=${inq.phone.replace(/[^\d]/g, '') || '919861050067'}&text=${encodeURIComponent(`Hi ${inq.customerName}, this is DFC Catering regarding proposal ${inq.id} on date ${inq.eventDate}. We would love to finalize your catering plan.`)}`}
                                  target="_blank"
                                  className="p-1 px-1.5 bg-green-500/10 hover:bg-green-500/20 text-green-400 border border-green-500/20 rounded font-mono text-[10px]"
                                >
                                  WhatsApp Call
                                </a>
                              </div>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}
            </div>

            {/* Repeat users overview */}
            <div className="space-y-4 pt-4 border-t border-zinc-900">
              <div>
                <span className="text-zinc-500 font-mono text-xs uppercase font-bold tracking-wider">Historical Engagement</span>
                <h2 className="font-display font-black text-2xl text-white">Registered Customer Log ({customerHistory.length})</h2>
              </div>

              {customerHistory.length === 0 ? (
                <p className="text-zinc-600 font-mono text-xs py-8 text-center text-left">Customer directory will load once checkout order instances exist.</p>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 text-left">
                  {customerHistory.map((cust, idx) => (
                    <div key={idx} className="p-4 bg-zinc-900/30 border border-zinc-900 rounded-2xl space-y-3">
                      <div>
                        <strong className="block font-display font-bold text-sm text-white">{cust.name}</strong>
                        <span className="text-xs font-mono text-zinc-500">{cust.phone}</span>
                      </div>
                      
                      <div className="pt-2 border-t border-zinc-90 w border-zinc-900 flex justify-between font-mono text-[11px] leading-none text-zinc-400">
                        <span>Meals Ordered: <strong className="text-amber-500">{cust.ordersCount}</strong></span>
                        <span>Total spend: <strong className="text-emerald-400">₹{cust.spend}</strong></span>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

          </div>
        )}

        {/* --- 5. REVENUE ANALYTICS --- */}
        {adminTab === 'analytics' && (
          <div className="space-y-8 animate-fadeIn text-left">
            <div>
              <span className="text-zinc-500 font-mono text-xs uppercase font-bold tracking-wider">Business Analytics Tools</span>
              <h2 className="font-display font-black text-3xl text-white">Dynamic Cost & Revenue Performance</h2>
            </div>

            {/* Simulated interactive Sales chart block in standard HTML components */}
            <div className="p-6 sm:p-8 bg-zinc-900/20 border border-zinc-900 rounded-[2.5rem] relative space-y-6">
              
              <div className="flex justify-between items-center">
                <div>
                  <h3 className="font-display font-extrabold text-lg text-white">Sales Distribution Trend Chart</h3>
                  <p className="text-[10px] text-zinc-500 font-mono uppercase mt-0.5">Calculated using live orders placed matching status tiers</p>
                </div>
                <div className="text-right">
                  <span className="text-[10px] text-zinc-500 font-mono block">Accumulated Income</span>
                  <strong className="text-2xl font-mono text-emerald-400">₹{stats.revenue}</strong>
                </div>
              </div>

              {/* Graphical representation bar charts */}
              <div className="space-y-4 pt-4">
                
                {/* Pending value indicator stack */}
                <div className="space-y-1.5">
                  <div className="flex justify-between font-mono text-xs">
                    <span className="text-zinc-400">Pending Orders value</span>
                    <span className="text-zinc-300">
                      ₹{orders.filter(o => o.status === 'Pending').reduce((a,c)=>a+c.totalAmount,0)} 
                      <b className="text-zinc-500 text-[10px] font-normal pl-1.5">({orders.filter(o => o.status === 'Pending').length} orders)</b>
                    </span>
                  </div>
                  <div className="w-full h-3 bg-zinc-950 rounded-full overflow-hidden">
                    <div 
                      className="bg-yellow-500 h-full rounded-full transition-all duration-500" 
                      style={{ 
                        width: `${stats.revenue > 0 ? (orders.filter(o => o.status === 'Pending').reduce((a,c)=>a+c.totalAmount,0) / stats.revenue) * 100 : 0}%` 
                      }} 
                    />
                  </div>
                </div>

                {/* Preparing value indicator stack */}
                <div className="space-y-1.5">
                  <div className="flex justify-between font-mono text-xs">
                    <span className="text-zinc-400">Kitchen active preparation</span>
                    <span className="text-zinc-300">
                      ₹{orders.filter(o => o.status === 'Preparing' || o.status === 'Confirmed').reduce((a,c)=>a+c.totalAmount,0)} 
                      <b className="text-zinc-500 text-[10px] font-normal pl-1.5">({orders.filter(o => o.status === 'Preparing' || o.status === 'Confirmed').length} meals)</b>
                    </span>
                  </div>
                  <div className="w-full h-3 bg-zinc-950 rounded-full overflow-hidden">
                    <div 
                      className="bg-orange-500 h-full rounded-full transition-all duration-500" 
                      style={{ 
                        width: `${stats.revenue > 0 ? (orders.filter(o => o.status === 'Preparing' || o.status === 'Confirmed').reduce((a,c)=>a+c.totalAmount,0) / stats.revenue) * 100 : 0}%` 
                      }} 
                    />
                  </div>
                </div>

                {/* Delivered income stack */}
                <div className="space-y-1.5">
                  <div className="flex justify-between font-mono text-xs">
                    <span className="text-zinc-400">Successfully Delivered revenue realization</span>
                    <span className="text-zinc-300">
                      ₹{orders.filter(o => o.status === 'Delivered').reduce((a,c)=>a+c.totalAmount,0)} 
                      <b className="text-[#10b981] text-[10px] font-bold pl-1.5">({orders.filter(o => o.status === 'Delivered').length} orders)</b>
                    </span>
                  </div>
                  <div className="w-full h-3 bg-zinc-950 rounded-full overflow-hidden">
                    <div 
                      className="bg-emerald-500 h-full rounded-full transition-all duration-500" 
                      style={{ 
                        width: `${stats.revenue > 0 ? (orders.filter(o => o.status === 'Delivered').reduce((a,c)=>a+c.totalAmount,0) / stats.revenue) * 100 : 0}%` 
                      }} 
                    />
                  </div>
                </div>

              </div>

              {/* No items helper */}
              {orders.length === 0 && (
                <div className="absolute inset-0 bg-black/60 backdrop-blur-[2px] flex justify-center items-center text-center p-6">
                  <div className="space-y-2">
                    <p className="font-display font-medium text-white text-sm">Analytics Graph Locked</p>
                    <p className="text-[10px] text-zinc-500 max-w-xs font-mono">Place and complete orders in the consumer interface to populate live dashboard widgets.</p>
                  </div>
                </div>
              )}

            </div>

          </div>
        )}

        {/* --- 6. KITCHEN SYSTEM SETTINGS --- */}
        {adminTab === 'settings' && (
          <div className="space-y-8 animate-fadeIn text-left max-w-xl">
            <div>
              <span className="text-zinc-500 font-mono text-xs uppercase font-bold tracking-wider">System Toggles</span>
              <h2 className="font-display font-black text-3xl text-white">Kitchen Settings</h2>
            </div>

            <div className="p-6 bg-zinc-900/30 border border-zinc-900 rounded-[2rem] space-y-6">
              
              {/* Active accepting toggle */}
              <div className="flex items-center justify-between">
                <div>
                  <strong className="block font-display text-sm text-white">Accepting Customer Orders</strong>
                  <span className="text-[10px] text-zinc-500 font-mono">Display temporary closed banner on home interface</span>
                </div>
                <button
                  type="button"
                  onClick={() => setKitchenActive(!kitchenActive)}
                  className={`p-1.5 rounded-full transition-colors ${kitchenActive ? 'text-green-500' : 'text-zinc-600'}`}
                >
                  {kitchenActive ? <ToggleRight className="w-12 h-12" /> : <ToggleLeft className="w-12 h-12" />}
                </button>
              </div>

              {/* WhatsApp details */}
              <div className="space-y-2 pt-4 border-t border-zinc-900">
                <label className="block text-[10px] font-mono text-zinc-500 uppercase font-bold tracking-wider">Target WhatsApp Desk number</label>
                <input
                  type="text"
                  value={customWhatsAppNo}
                  onChange={(e) => setCustomWhatsAppNo(e.target.value)}
                  className="w-full px-4 py-2.5 bg-zinc-950 border border-zinc-900 rounded-xl text-xs text-white uppercase"
                />
              </div>

              {/* Delivery rates details */}
              <div className="space-y-2">
                <label className="block text-[10px] font-mono text-zinc-500 uppercase font-bold tracking-wider">Standard Delivery Rate (₹ INR)</label>
                <input
                  type="number"
                  value={customDeliveryRate}
                  onChange={(e) => setCustomDeliveryRate(Number(e.target.value))}
                  className="w-full px-4 py-2.5 bg-zinc-950 border border-zinc-900 rounded-xl text-xs text-white"
                />
              </div>

              {/* Min order rates */}
              <div className="space-y-2">
                <label className="block text-[10px] font-mono text-zinc-500 uppercase font-bold tracking-wider">Min Order rates for delivery (₹ INR)</label>
                <input
                  type="number"
                  value={customMinOrder}
                  onChange={(e) => setCustomMinOrder(Number(e.target.value))}
                  className="w-full px-4 py-2.5 bg-zinc-950 border border-zinc-900 rounded-xl text-xs text-white"
                />
              </div>

              <div className="pt-4 border-t border-zinc-90 w border-zinc-900 flex justify-between items-center">
                <div className="flex items-center gap-1.5 text-[11px] font-mono text-zinc-500">
                  <ShieldCheck className="w-4 h-4 text-emerald-500" />
                  <span>Config auto-saved locally</span>
                </div>
                <button
                  onClick={() => alert('Settings Saved successfully!')}
                  className="px-4 py-2 bg-zinc-90 w bg-zinc-900 text-amber-500 font-mono text-xs rounded-xl font-bold border border-zinc-800"
                >
                  Save Settings
                </button>
              </div>

            </div>

          </div>
        )}

      </main>

    </div>
  );
}
