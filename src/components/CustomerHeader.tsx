import React from 'react';
import { 
  Menu, 
  X, 
  Phone, 
  ShieldCheck, 
  ShoppingCart, 
  Loader2, 
  Bell, 
  BellRing, 
  Trash2, 
  Clock, 
  CheckCircle, 
  ChefHat, 
  Truck, 
  Sparkles,
  Volume2,
  VolumeX,
  Volume2 as SoundOnIcon
} from 'lucide-react';
import { HistoryNotification } from './PushNotificationManager';

interface CustomerHeaderProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  isAdminMode: boolean;
  setIsAdminMode: (mode: boolean) => void;
  cartCount: number;
  onOpenCart: () => void;
  whatsAppNumber: string;
  notifications: HistoryNotification[];
  setNotifications: React.Dispatch<React.SetStateAction<HistoryNotification[]>>;
}

export default function CustomerHeader({
  activeTab,
  setActiveTab,
  isAdminMode,
  setIsAdminMode,
  cartCount,
  onOpenCart,
  whatsAppNumber,
  notifications,
  setNotifications,
}: CustomerHeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = React.useState(false);
  const [showNotifMenu, setShowNotifMenu] = React.useState(false);
  
  // Local settings mirroring PushNotificationManager
  const [soundEnabled, setSoundEnabled] = React.useState<boolean>(() => {
    return localStorage.getItem('dfc_notif_sound') !== 'false';
  });

  const [browserPermission, setBrowserPermission] = React.useState<string>(() => {
    if (!('Notification' in window)) return 'unsupported';
    return Notification.permission;
  });

  const navLinks = [
    { id: 'home', label: 'Home' },
    { id: 'menu', label: 'Menu' },
    { id: 'catering', label: 'Catering & Bulk' },
    { id: 'about', label: 'About & Contact' },
    { id: 'tracking', label: 'Track Order' }
  ];

  const unreadCount = notifications.filter((n) => !n.read).length;

  // Toggle sound setting
  const toggleSound = () => {
    const newVal = !soundEnabled;
    setSoundEnabled(newVal);
    localStorage.setItem('dfc_notif_sound', String(newVal));
  };

  // Request browser permission
  const handleRequestNativePermission = async () => {
    if (!('Notification' in window)) return;
    try {
      const permission = await Notification.requestPermission();
      setBrowserPermission(permission);
    } catch (e) {
      console.warn('Error fetching browser permission status:', e);
    }
  };

  const handleMarkAllRead = () => {
    setNotifications((prev) => prev.map((n) => ({ ...n, read: true })));
  };

  const handleClearAll = () => {
    setNotifications([]);
  };

  const handleNotificationClick = (notif: HistoryNotification) => {
    // Mark as read
    setNotifications((prev) =>
      prev.map((n) => (n.id === notif.id ? { ...n, read: true } : n))
    );
    setShowNotifMenu(false);
    setMobileMenuOpen(false);
    setActiveTab('tracking');
    setIsAdminMode(false);
  };

  // Format relative timestamp humanly
  const formatTime = (isoString: string) => {
    try {
      const diffMs = Date.now() - new Date(isoString).getTime();
      const diffMins = Math.floor(diffMs / 60000);
      if (diffMins < 1) return 'Just now';
      if (diffMins < 60) return `${diffMins}m ago`;
      const diffHours = Math.floor(diffMins / 60);
      return `${diffHours}h ago`;
    } catch (e) {
      return 'Recent';
    }
  };

  // Icon depending on status
  const getSubnotifIcon = (notif: HistoryNotification) => {
    if (notif.type === 'placed') {
      return <Sparkles className="w-3.5 h-3.5 text-amber-500 shrink-0" />;
    }
    switch (notif.newStatus) {
      case 'Confirmed':
        return <CheckCircle className="w-3.5 h-3.5 text-emerald-500 shrink-0" />;
      case 'Preparing':
        return <ChefHat className="w-3.5 h-3.5 text-amber-500 shrink-0" />;
      case 'Out for Delivery':
        return <Truck className="w-3.5 h-3.5 text-indigo-400 shrink-0" />;
      case 'Delivered':
        return <CheckCircle className="w-3.5 h-3.5 text-green-400 shrink-0" />;
      default:
        return <Clock className="w-3.5 h-3.5 text-zinc-400 shrink-0" />;
    }
  };

  return (
    <header className="sticky top-0 z-50 h-20 px-4 md:px-8 flex items-center justify-between border-b border-white/5 bg-black/60 backdrop-blur-xl">
      {/* Brand Logo & Tagline */}
      <div 
        className="flex items-center gap-3 cursor-pointer" 
        onClick={() => { setActiveTab('home'); setIsAdminMode(false); setShowNotifMenu(false); }}
        id="header-brand-logo"
      >
        <div className="w-10 h-10 bg-gradient-to-tr from-orange-600 to-amber-400 rounded-xl flex items-center justify-center shadow-[0_0_15px_rgba(234,88,12,0.2)]">
          <span className="font-extrabold text-black text-xl italic font-display">D</span>
        </div>
        <div className="leading-tight">
          <h1 className="text-base md:text-lg font-bold tracking-tight font-display text-white">DFC CATERING</h1>
          <p className="text-[9px] md:text-[10px] text-orange-500 font-extrabold uppercase tracking-widest">Cloud Kitchen Premium</p>
        </div>
      </div>

      {/* Desktop Navigation */}
      <nav className="hidden lg:flex gap-8 text-xs font-bold uppercase tracking-widest text-zinc-400">
        {navLinks.map((link) => (
          <button
            key={link.id}
            onClick={() => {
              setActiveTab(link.id);
              setIsAdminMode(false);
              setShowNotifMenu(false);
            }}
            id={`nav-link-${link.id}`}
            className={`transition-all duration-300 hover:text-orange-500 relative py-2 ${
              !isAdminMode && activeTab === link.id
                ? 'text-white border-b-2 border-orange-500'
                : ''
            }`}
          >
            {link.label}
          </button>
        ))}
      </nav>

      {/* Desktop Action Buttons */}
      <div className="hidden md:flex items-center gap-4 relative">
        <button
          onClick={() => { setIsAdminMode(!isAdminMode); setShowNotifMenu(false); }}
          id="btn-admin-panel"
          className={`px-4 py-2 rounded-full border text-[10px] font-bold uppercase tracking-widest transition-all ${
            isAdminMode
              ? 'bg-orange-600 border-orange-500 text-white'
              : 'border-white/10 text-zinc-400 hover:bg-white/5 hover:text-white'
          }`}
        >
          {isAdminMode ? 'Customer View 🍛' : 'Admin Login 🔒'}
        </button>

        {/* Real-time Order Action Bell Button */}
        <div className="relative">
          <button
            onClick={() => { setShowNotifMenu(!showNotifMenu); }}
            id="btn-bell-desktop"
            className={`relative p-3 rounded-full bg-zinc-900 border text-white transition-all hover:bg-zinc-800 ${
              unreadCount > 0 ? 'border-orange-500/40' : 'border-white/5'
            }`}
            title="Operational notification dispatch center"
          >
            {unreadCount > 0 ? (
              <BellRing className="w-5 h-5 text-orange-500 animate-wiggle" />
            ) : (
              <Bell className="w-5 h-5 text-zinc-400 hover:text-white" />
            )}
            {unreadCount > 0 && (
              <span className="absolute -top-1 -right-1 w-5 h-5 bg-orange-600 text-[10px] font-extrabold rounded-full flex items-center justify-center text-white border border-black animate-pulse">
                {unreadCount}
              </span>
            )}
          </button>

          {/* Core Notification Flyout Panel */}
          {showNotifMenu && (
            <div 
              id="notif-dropdown-desktop"
              className="absolute right-0 mt-3 w-96 bg-[#0a0a0c]/98 border border-white/10 rounded-2xl shadow-[0_20px_50px_rgba(0,0,0,0.6)] font-sans overflow-hidden z-50 animate-in fade-in duration-200"
            >
              {/* Flyout Header */}
              <div className="bg-zinc-950 px-4 py-3.5 flex items-center justify-between border-b border-white/5">
                <div>
                  <h4 className="text-xs font-black text-white uppercase tracking-widest font-display">DFC DISPATCH LOG</h4>
                  <p className="text-[10px] text-zinc-500 mt-0.5">Real-time status tracking logs</p>
                </div>
                
                {notifications.length > 0 && (
                  <div className="flex gap-2">
                    <button
                      onClick={handleMarkAllRead}
                      className="text-[10px] font-bold text-zinc-400 hover:text-orange-500 transition-colors uppercase tracking-wider"
                    >
                      Read All
                    </button>
                    <span className="text-zinc-800">|</span>
                    <button
                      onClick={handleClearAll}
                      className="text-[10px] font-bold text-zinc-500 hover:text-red-500 transition-colors uppercase tracking-wider"
                    >
                      Clear
                    </button>
                  </div>
                )}
              </div>

              {/* Scrollable alerts roll */}
              <div className="max-h-[320px] overflow-y-auto divide-y divide-white/5">
                {notifications.length === 0 ? (
                  <div className="p-8 text-center space-y-2">
                    <div className="w-10 h-10 rounded-full bg-zinc-900 border border-zinc-800 flex items-center justify-center text-zinc-600 mx-auto">
                      <Bell className="w-4 h-4" />
                    </div>
                    <h5 className="text-xs font-bold text-zinc-400">Your feed is clean</h5>
                    <p className="text-[10px] text-zinc-600 leading-normal max-w-[240px] mx-auto">
                      Whenever you place order and admin changes progress status, instant device updates populate here.
                    </p>
                  </div>
                ) : (
                  notifications.map((notif) => (
                    <div 
                      key={notif.id}
                      onClick={() => handleNotificationClick(notif)}
                      className={`p-3.5 hover:bg-white/[0.02] cursor-pointer transition-all flex items-start gap-3 relative ${
                        !notif.read ? 'bg-orange-500/[0.02] border-l-2 border-orange-500' : ''
                      }`}
                    >
                      {/* Left circular icon status indicator */}
                      <div className="w-8 h-8 rounded-lg bg-zinc-900 border border-white/5 flex items-center justify-center shrink-0">
                        {getSubnotifIcon(notif)}
                      </div>

                      {/* Right segment layout */}
                      <div className="flex-1 space-y-1 text-left">
                        <div className="flex items-center justify-between text-[10px]">
                          <span className="font-extrabold text-orange-400 font-display uppercase">Order #{notif.orderId}</span>
                          <span className="text-[9px] text-zinc-600 font-semibold">{formatTime(notif.timestamp)}</span>
                        </div>
                        <p className="text-xs text-zinc-300 leading-relaxed font-medium">
                          {notif.type === 'placed' ? (
                            <span>Your gourmet setup has been placed successfully. Awaiting confirmation.</span>
                          ) : (
                            <span>
                              Order is now <strong className="text-white">{notif.newStatus}</strong>! Transitioned from {notif.oldStatus || 'Pending'}.
                            </span>
                          )}
                        </p>
                        <p className="text-[10px] text-zinc-500 line-clamp-1 truncate">{notif.itemsSummary}</p>
                      </div>
                    </div>
                  ))
                )}
              </div>

              {/* Preferences control panel tray */}
              <div className="bg-zinc-950 p-3.5 border-t border-white/5 flex flex-col gap-2">
                <div className="flex items-center justify-between text-[10px] text-zinc-400">
                  <span className="font-bold">Sound Alert Echo:</span>
                  <button
                    onClick={toggleSound}
                    className="flex items-center gap-1 text-zinc-400 hover:text-white transition-all"
                  >
                    {soundEnabled ? (
                      <>
                        <Volume2 className="w-3.5 h-3.5 text-orange-500" />
                        <span className="text-orange-500 font-bold">Enabled</span>
                      </>
                    ) : (
                      <>
                        <VolumeX className="w-3.5 h-3.5 text-zinc-600" />
                        <span>Muted</span>
                      </>
                    )}
                  </button>
                </div>

                <div className="flex items-center justify-between text-[10px] text-zinc-400">
                  <span className="font-bold">Device Native API:</span>
                  {browserPermission === 'granted' ? (
                    <span className="text-teal-400 font-bold">Active ✅</span>
                  ) : (
                    <button
                      onClick={handleRequestNativePermission}
                      className="text-[9px] bg-zinc-900 border border-white/10 hover:border-orange-500/40 text-orange-400 px-2 py-1 rounded transition-colors"
                    >
                      Enable Browser Alerts
                    </button>
                  )}
                </div>
              </div>

            </div>
          )}
        </div>

        <button
          onClick={onOpenCart}
          id="btn-cart-desktop"
          className="relative p-3 rounded-full bg-zinc-900 border border-white/5 text-white hover:bg-zinc-800 transition-all"
        >
          <ShoppingCart className="w-5 h-5 text-orange-500" />
          {cartCount > 0 && (
            <span className="absolute -top-1 -right-1 w-5 h-5 bg-orange-600 text-[10px] font-extrabold rounded-full flex items-center justify-center text-white scale-95 border border-black animate-pulse">
              {cartCount}
            </span>
          )}
        </button>

        <a
          href={`https://wa.me/${whatsAppNumber.replace(/\+/g, '').replace(/\s+/g, '')}`}
          target="_blank"
          referrerPolicy="no-referrer"
          id="btn-whatsapp-header"
          className="px-5 py-2.5 rounded-full bg-gradient-to-r from-orange-600 to-amber-500 text-black font-extrabold text-[11px] uppercase tracking-wider flex items-center gap-2 hover:scale-[1.03] transition-all shadow-[0_0_20px_rgba(234,88,12,0.3)]"
        >
          <Phone className="w-3.5 h-3.5 fill-black" />
          WhatsApp Order
        </a>
      </div>

      {/* Mobile Control Indicators */}
      <div className="flex md:hidden items-center gap-3">
        {/* Mobile Bell Button */}
        <button
          onClick={() => { setShowNotifMenu(!showNotifMenu); }}
          id="btn-bell-mobile"
          className={`relative p-2.5 rounded-full bg-zinc-900 border text-white hover:bg-zinc-800 transition-all ${
            unreadCount > 0 ? 'border-orange-500/40' : 'border-white/5'
          }`}
        >
          {unreadCount > 0 ? (
            <BellRing className="w-4.5 h-4.5 text-orange-500 animate-wiggle" />
          ) : (
            <Bell className="w-4.5 h-4.5 text-zinc-400" />
          )}
          {unreadCount > 0 && (
            <span className="absolute -top-1 -right-1 w-4.5 h-4.5 bg-orange-600 text-[9px] font-black rounded-full flex items-center justify-center text-white">
              {unreadCount}
            </span>
          )}
        </button>

        <button
          onClick={onOpenCart}
          id="btn-cart-mobile"
          className="relative p-2.5 rounded-full bg-zinc-900 border border-white/5 text-white"
        >
          <ShoppingCart className="w-4.5 h-4.5 text-orange-500" />
          {cartCount > 0 && (
            <span className="absolute -top-1 -right-1 w-4.5 h-4.5 bg-orange-600 text-[9px] font-black rounded-full flex items-center justify-center text-white">
              {cartCount}
            </span>
          )}
        </button>

        <button
          onClick={() => {
            setIsAdminMode(!isAdminMode);
            setMobileMenuOpen(false);
            setShowNotifMenu(false);
          }}
          className={`p-2 rounded-full border text-[9px] font-bold uppercase ${
            isAdminMode ? 'bg-orange-600 border-orange-500 text-white' : 'border-white/10 text-zinc-400'
          }`}
        >
          {isAdminMode ? 'User' : 'Admin'}
        </button>

        <button
          onClick={() => { setMobileMenuOpen(!mobileMenuOpen); setShowNotifMenu(false); }}
          id="btn-mobile-menu"
          className="p-2 rounded-lg bg-zinc-900 border border-white/5 text-zinc-400 hover:text-white"
        >
          {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Mobile Notification Flyout Dropdown Overlay */}
      {showNotifMenu && (
        <div id="mobile-notifications-panel" className="absolute top-20 left-0 right-0 bg-[#0a0a0c] border-b border-white/10 p-4 shrink-0 flex flex-col md:hidden z-40 shadow-2xl animate-in slide-in-from-top-4 duration-200">
          <div className="flex items-center justify-between pb-3 border-b border-white/5 mb-3">
            <h5 className="text-[10px] font-black uppercase text-zinc-400 tracking-widest font-display">Notifications dispatch log</h5>
            {notifications.length > 0 && (
              <div className="flex gap-2">
                <button onClick={handleMarkAllRead} className="text-[10px] text-orange-400 font-bold uppercase">Read All</button>
                <span className="text-zinc-800">|</span>
                <button onClick={handleClearAll} className="text-[10px] text-zinc-650 font-bold uppercase">Clear</button>
              </div>
            )}
          </div>

          <div className="max-h-60 overflow-y-auto divide-y divide-white/5">
            {notifications.length === 0 ? (
              <p className="text-[11px] text-zinc-500 text-center py-4">No recent order status notifications.</p>
            ) : (
              notifications.map((notif) => (
                <div
                  key={notif.id}
                  onClick={() => handleNotificationClick(notif)}
                  className={`py-2.5 flex items-start gap-2.5 cursor-pointer ${!notif.read ? 'bg-orange-500/[0.01]' : ''}`}
                >
                  <div className="w-7 h-7 rounded bg-zinc-900 border border-white/5 flex items-center justify-center shrink-0">
                    {getSubnotifIcon(notif)}
                  </div>
                  <div className="flex-1 text-left text-xs">
                    <div className="flex justify-between items-center text-[10px] text-zinc-500">
                      <strong className="text-orange-400">Order #{notif.orderId}</strong>
                      <span>{formatTime(notif.timestamp)}</span>
                    </div>
                    <p className="text-zinc-300 mt-0.5 font-medium leading-normal">
                      {notif.type === 'placed' ? (
                        <span>Order placed logging is successful!</span>
                      ) : (
                        <span>Is now <strong className="text-white">{notif.newStatus}</strong>!</span>
                      )}
                    </p>
                  </div>
                </div>
              ))
            )}
          </div>

          <div className="mt-3 pt-3 border-t border-white/5 flex items-center justify-between text-[10px] text-zinc-500 bg-zinc-950/40 p-2.5 rounded-lg">
            <button onClick={toggleSound} className="flex items-center gap-1">
              {soundEnabled ? <Volume2 className="w-4 h-4 text-orange-500" /> : <VolumeX className="w-4 h-4 text-zinc-650" />}
              <span>{soundEnabled ? 'Chime Active' : 'Chime Silent'}</span>
            </button>
            <button onClick={handleRequestNativePermission} className="text-orange-400 font-bold">
              {browserPermission === 'granted' ? 'Native Alerts Active' : 'Enable Native Alerts'}
            </button>
          </div>
        </div>
      )}

      {/* Mobile Menu Content Panel */}
      {mobileMenuOpen && (
        <div id="mobile-dropdown-menu" className="absolute top-20 left-0 right-0 bg-zinc-950 border-b border-white/5 p-5 flex flex-col gap-4 md:hidden z-40 shadow-2xl animate-in fade-in slide-in-from-top duration-200">
          <div className="flex flex-col gap-3">
            {navLinks.map((link) => (
              <button
                key={link.id}
                onClick={() => {
                  setActiveTab(link.id);
                  setIsAdminMode(false);
                  setMobileMenuOpen(false);
                }}
                className={`py-2 text-left text-sm font-semibold tracking-wide ${
                  !isAdminMode && activeTab === link.id ? 'text-orange-500' : 'text-zinc-300'
                }`}
              >
                {link.label}
              </button>
            ))}
          </div>

          <div className="h-px bg-white/5 w-full my-1"></div>

          <div className="flex flex-col gap-2">
            <button
              onClick={() => {
                setIsAdminMode(true);
                setMobileMenuOpen(false);
              }}
              className="w-full py-2.5 rounded-xl border border-white/10 text-xs font-bold uppercase bg-zinc-900 text-zinc-300 hover:text-white text-center"
            >
              Sign In to Admin Dashboard
            </button>
            <a
              href={`https://wa.me/${whatsAppNumber.replace(/\+/g, '').replace(/\s+/g, '')}`}
              target="_blank"
              referrerPolicy="no-referrer"
              className="w-full py-3 rounded-xl bg-orange-600 text-white font-extrabold text-xs uppercase tracking-wider text-center flex items-center justify-center gap-2"
            >
              <Phone className="w-4 h-4 fill-white" />
              Order Instantly on WhatsApp
            </a>
          </div>
        </div>
      )}
    </header>
  );
}

