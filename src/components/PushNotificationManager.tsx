import React from 'react';
import { 
  Bell, 
  BellRing, 
  BellOff, 
  Volume2, 
  VolumeX, 
  X, 
  ShieldCheck, 
  ArrowRight, 
  ChefHat, 
  Truck, 
  CheckCircle, 
  Clock, 
  Package, 
  Sparkles,
  Info
} from 'lucide-react';
import { Order, OrderStatus } from '../types';

// Web Audio API Sound Synthesizer for high-premium notifications
export const playNotificationChime = () => {
  try {
    const AudioCtx = window.AudioContext || (window as any).webkitAudioContext;
    if (!AudioCtx) return;
    
    const audioCtx = new AudioCtx();
    const now = audioCtx.currentTime;
    
    // Create dual-tone warm chime
    const osc1 = audioCtx.createOscillator();
    const gain1 = audioCtx.createGain();
    osc1.frequency.setValueAtTime(987.77, now); // B5
    osc1.frequency.exponentialRampToValueAtTime(1318.51, now + 0.15); // E6
    osc1.type = 'sine';
    
    const osc2 = audioCtx.createOscillator();
    const gain2 = audioCtx.createGain();
    osc2.frequency.setValueAtTime(1318.51, now + 0.08); // E6
    osc2.frequency.exponentialRampToValueAtTime(1975.53, now + 0.25); // B6
    osc2.type = 'sine';

    // Connect Node 1
    osc1.connect(gain1);
    gain1.connect(audioCtx.destination);
    
    // Connect Node 2
    osc2.connect(gain2);
    gain2.connect(audioCtx.destination);

    // Chime envelopes
    gain1.gain.setValueAtTime(0, now);
    gain1.gain.linearRampToValueAtTime(0.12, now + 0.05);
    gain1.gain.exponentialRampToValueAtTime(0.0001, now + 0.7);

    gain2.gain.setValueAtTime(0, now + 0.08);
    gain2.gain.linearRampToValueAtTime(0.10, now + 0.12);
    gain2.gain.exponentialRampToValueAtTime(0.0001, now + 0.9);

    osc1.start(now);
    osc2.start(now + 0.08);

    osc1.stop(now + 0.8);
    osc2.stop(now + 1.0);
  } catch (e) {
    console.warn('Web Audio API chime blocked by interaction rules or not supported:', e);
  }
};

// Interface for serialized notification records
export interface HistoryNotification {
  id: string;
  orderId: string;
  customerName: string;
  type: 'status_change' | 'placed';
  oldStatus?: OrderStatus;
  newStatus: OrderStatus;
  itemsSummary: string;
  itemsCount: number;
  totalAmount: number;
  timestamp: string;
  read: boolean;
}

interface PushNotificationManagerProps {
  orders: Order[];
  onViewOrderTracking: () => void;
  onNotificationTriggered?: (notif: HistoryNotification) => void;
  // Shared notifications state so CustomerHeader and other views can display unread badge
  notifications: HistoryNotification[];
  setNotifications: React.Dispatch<React.SetStateAction<HistoryNotification[]>>;
}

export default function PushNotificationManager({
  orders,
  onViewOrderTracking,
  onNotificationTriggered,
  notifications,
  setNotifications,
}: PushNotificationManagerProps) {
  // Toast presentation states
  const [activeToast, setActiveToast] = React.useState<HistoryNotification | null>(null);
  const [toastTimer, setToastTimer] = React.useState<NodeJS.Timeout | null>(null);
  
  // Settings states
  const [soundEnabled, setSoundEnabled] = React.useState<boolean>(() => {
    const saved = localStorage.getItem('dfc_notif_sound');
    return saved === null ? true : saved === 'true';
  });
  
  const [browserPermission, setBrowserPermission] = React.useState<NotificationPermission>(() => {
    if (!('Notification' in window)) return 'denied';
    return Notification.permission;
  });

  const prevOrdersRef = React.useRef<Order[]>([]);

  // Sound preference persistence
  React.useEffect(() => {
    localStorage.setItem('dfc_notif_sound', String(soundEnabled));
  }, [soundEnabled]);

  // Request browser Notification permission
  const requestBrowserPermission = async () => {
    if (!('Notification' in window)) {
      alert('Your browser does not support native desktop push notifications. We are using state-of-the-art DFC in-app notifications!');
      return;
    }
    try {
      const permission = await Notification.requestPermission();
      setBrowserPermission(permission);
      
      if (permission === 'granted') {
        const tempNotif = new Notification('DFC Notifications Enabled! 🔔', {
          body: 'You will receive real-time push updates directly on your device when your slow-cooked meals change statuses!',
          icon: 'https://images.unsplash.com/photo-1633945274405-b6c8069047b0?auto=format&fit=crop&q=80&w=128'
        });
        setTimeout(() => tempNotif.close(), 4000);
      }
    } catch (e) {
      console.warn('Error requesting native permission:', e);
    }
  };

  // Helper to trigger native background Notification
  const triggerNativeNotification = (notif: HistoryNotification) => {
    if (!('Notification' in window) || Notification.permission !== 'granted') return;
    
    let titleStr = '';
    let bodyStr = '';
    
    if (notif.type === 'placed') {
      titleStr = `Order Placed Successfully! 🍛 (#${notif.orderId})`;
      bodyStr = `Hi ${notif.customerName}, your order for ${notif.itemsSummary} (Total: ₹${notif.totalAmount}) is awaiting confirmation.`;
    } else {
      titleStr = `Order #${notif.orderId} is ${notif.newStatus}!`;
      bodyStr = `Updated from ${notif.oldStatus || 'Pending'} to ${notif.newStatus}. items: ${notif.itemsSummary}`;
    }

    try {
      const nativeNotif = new Notification(titleStr, {
        body: bodyStr,
        icon: 'https://images.unsplash.com/photo-1633945274405-b6c8069047b0?auto=format&fit=crop&q=80&w=128',
        tag: notif.orderId,
        requireInteraction: false
      });
      // Auto close after 6 seconds to prevent clogging customer OS notification feed
      setTimeout(() => nativeNotif.close(), 6000);
    } catch (e) {
      console.warn('Sandbox or browser blocked native notification instantiation:', e);
    }
  };

  // Main trigger factory to dispatch in-app and native hooks
  const dispatchNotification = (
    order: Order,
    type: 'placed' | 'status_change',
    oldStatus?: OrderStatus
  ) => {
    // Generate summarized item text
    const itemsSummary = order.items
      .map((it) => `${it.quantity}x ${it.name}`)
      .join(', ');
    const itemsCount = order.items.reduce((sum, it) => sum + it.quantity, 0);

    const newNotification: HistoryNotification = {
      id: `notif-${Date.now()}-${Math.random().toString(36).substr(2, 5)}`,
      orderId: order.id,
      customerName: order.customerName,
      type,
      oldStatus,
      newStatus: order.status,
      itemsSummary,
      itemsCount,
      totalAmount: order.totalAmount,
      timestamp: new Date().toISOString(),
      read: false
    };

    // Update state log
    setNotifications((prev) => {
      const updated = [newNotification, ...prev];
      // Keep only last 25 notifications in history to optimize state sizes
      return updated.slice(0, 25);
    });

    // Handle interactive Chime
    if (soundEnabled) {
      playNotificationChime();
    }

    // Handle system tray notification
    triggerNativeNotification(newNotification);

    // Present active slide-in Toast
    if (toastTimer) clearTimeout(toastTimer);
    setActiveToast(newNotification);
    
    // Auto collapse after 7 seconds
    const timer = setTimeout(() => {
      setActiveToast(null);
    }, 7500);
    setToastTimer(timer);

    // Trigger parent callbacks if needed
    if (onNotificationTriggered) {
      onNotificationTriggered(newNotification);
    }
  };

  // Effect to scan for transitions / updates on the orders roster
  React.useEffect(() => {
    if (orders.length === 0) {
      prevOrdersRef.current = [];
      return;
    }

    // Match previous list
    const prevOrders = prevOrdersRef.current;

    // Loop through current orders to see if we have status changes or completely new orders
    orders.forEach((currentOrder) => {
      const prevOrder = prevOrders.find((o) => o.id === currentOrder.id);
      
      if (!prevOrder) {
        // A direct new order placement! Let's trigger a placement success alert
        // Guard so it only fires if we have previous orders in memory (avoiding bulk notifications on cold boot)
        if (prevOrders.length > 0) {
          dispatchNotification(currentOrder, 'placed');
        }
      } else if (prevOrder.status !== currentOrder.status) {
        // Concrete status transit detected we MUST run trigger!
        dispatchNotification(currentOrder, 'status_change', prevOrder.status);
      }
    });

    // Persist active orders array state inside Ref
    prevOrdersRef.current = orders;
  }, [orders]);

  // Handle toast action clicks (navigates & marks read)
  const handleToastActionClick = (notif: HistoryNotification) => {
    setNotifications((prev) =>
      prev.map((n) => (n.id === notif.id ? { ...n, read: true } : n))
    );
    setActiveToast(null);
    onViewOrderTracking();
  };

  // Visual badge style factories
  const getStatusConfig = (status: OrderStatus) => {
    switch (status) {
      case 'Pending':
        return { 
          bg: 'bg-zinc-900 border-zinc-700 text-zinc-300', 
          icon: <Clock className="w-4 h-4 text-zinc-400" /> 
        };
      case 'Confirmed':
        return { 
          bg: 'bg-emerald-950/80 border-emerald-500/30 text-emerald-400', 
          icon: <ShieldCheck className="w-4 h-4 text-emerald-400" /> 
        };
      case 'Preparing':
        return { 
          bg: 'bg-amber-950/80 border-amber-600/30 text-amber-500', 
          icon: <ChefHat className="w-4 h-4 text-amber-400" /> 
        };
      case 'Out for Delivery':
        return { 
          bg: 'bg-indigo-950/80 border-indigo-500/30 text-indigo-400', 
          icon: <Truck className="w-4 h-4 text-indigo-400" /> 
        };
      case 'Delivered':
        return { 
          bg: 'bg-green-950/80 border-green-500/30 text-green-400', 
          icon: <CheckCircle className="w-4 h-4 text-green-450" /> 
        };
      default:
        return { 
          bg: 'bg-zinc-900 border-zinc-700 text-zinc-300', 
          icon: <Package className="w-4 h-4 text-zinc-300" /> 
        };
    }
  };

  return (
    <>
      {/* 1. Device Push-Notification Slide-in Banner Overlay Mockup */}
      {activeToast && (
        <div 
          id="device-push-toast"
          className="fixed top-24 left-4 right-4 md:left-auto md:right-8 md:w-[420px] z-[999] bg-[#0c0c0e]/95 backdrop-blur-2xl rounded-2xl border border-orange-500/30 shadow-[0_15px_40px_rgba(234,88,12,0.15)] overflow-hidden transition-all duration-300 transform translate-y-0 animate-in slide-in-from-top-12 ease-out"
        >
          {/* Header OS-style system layout */}
          <div className="bg-black/40 px-4 py-2 flex items-center justify-between border-b border-white/5 text-[9px] text-zinc-400 uppercase tracking-widest font-black">
            <div className="flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-orange-600 animate-ping"></span>
              <span className="font-extrabold text-orange-400 font-display">DFC DISPATCH DISK</span>
            </div>
            <div className="flex items-center gap-2">
              <span>Just Now</span>
              <button 
                onClick={() => setActiveToast(null)} 
                className="text-zinc-500 hover:text-white transition-colors"
                aria-label="Dismiss Notification"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          {/* Core Body Container */}
          <div className="p-4 space-y-3.5">
            <div className="flex items-start gap-3">
              {/* Dynamic Status Icon Circle */}
              <div className="w-10 h-10 rounded-xl bg-orange-950/60 border border-orange-500/20 flex items-center justify-center shrink-0 text-orange-500">
                {activeToast.type === 'placed' ? (
                  <Sparkles className="w-5 h-5 text-amber-400 animate-bounce" />
                ) : (
                  getStatusConfig(activeToast.newStatus).icon
                )}
              </div>

              {/* Text Blocks */}
              <div className="flex-1 space-y-1">
                <div className="flex items-center justify-between gap-2 flex-wrap">
                  <h4 className="text-xs font-black text-white font-display">
                    {activeToast.type === 'placed' ? (
                      <span>Order Placed Successfully! 🎉</span>
                    ) : (
                      <span>Order Status Updated! ⚡</span>
                    )}
                  </h4>
                  <span className="px-2 py-0.5 rounded text-[9px] font-bold tracking-wider bg-orange-950 border border-orange-600/20 text-orange-400">
                    #{activeToast.orderId}
                  </span>
                </div>

                <p className="text-xs text-zinc-300 leading-relaxed font-medium">
                  {activeToast.type === 'placed' ? (
                    <span>
                      Hi <strong className="text-white">{activeToast.customerName}</strong>, your slow-cooked gourmet order has been logged! Total <strong>₹{activeToast.totalAmount}</strong> for ({activeToast.itemsSummary}).
                    </span>
                  ) : (
                    <span>
                      Your meal sequence has transition from 
                      <span className="text-zinc-400 px-1 italic">{activeToast.oldStatus || 'Pending'}</span> 
                      to <strong className="text-white font-semibold underline decoration-orange-500 decoration-2">{activeToast.newStatus}</strong>! 
                    </span>
                  )}
                </p>
                
                {/* Details layout for Status Changes */}
                {activeToast.type === 'status_change' && (
                  <span className="inline-flex items-center gap-1.5 mt-1 px-2.5 py-1 text-[10px] rounded-lg border font-bold capitalize bg-black/40 text-zinc-300 border-zinc-800">
                    <span className="text-[9px] font-black uppercase text-zinc-500">Items:</span> {activeToast.itemsSummary}
                  </span>
                )}
              </div>
            </div>

            {/* Interactive Dispatch Chimes Control Bar */}
            <div className="flex items-center justify-between pt-3 border-t border-white/5 text-[10px]">
              {/* Sound preference indicator */}
              <button 
                type="button"
                onClick={() => setSoundEnabled(!soundEnabled)}
                className="flex items-center gap-1 text-zinc-500 hover:text-zinc-300 transition-colors"
                title={soundEnabled ? 'Mute Alert Echo' : 'Unmute Alert Echo'}
              >
                {soundEnabled ? (
                  <>
                    <Volume2 className="w-3.5 h-3.5 text-orange-500" />
                    <span>Chimes On</span>
                  </>
                ) : (
                  <>
                    <VolumeX className="w-3.5 h-3.5 text-zinc-600" />
                    <span>In-App Sound muted</span>
                  </>
                )}
              </button>

              {/* Track Order Actions Trigger */}
              <button
                type="button"
                onClick={() => handleToastActionClick(activeToast)}
                className="inline-flex items-center gap-1 text-xs font-black text-white hover:text-orange-400 transition-colors bg-gradient-to-r from-orange-600 bg-orange-500 px-3 py-1.5 rounded-lg text-[10px] uppercase tracking-wide shrink-0 shadow-lg"
              >
                <span>Track Live Order</span>
                <ArrowRight className="w-3 h-3" />
              </button>
            </div>
          </div>
        </div>
      )}

      {/* 2. Hidden control component ensuring browser notification preference handles easily inline */}
      <div className="hidden">
        {/* State container for manual settings mapping */}
        <span id="state-sound-enabled">{soundEnabled ? 'yes' : 'no'}</span>
        <span id="state-native-permission">{browserPermission}</span>
      </div>
    </>
  );
}
