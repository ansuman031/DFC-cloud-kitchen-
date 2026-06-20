import React from 'react';
import { Search, Compass, ShieldAlert, CheckCircle, Flame, Clock, Heart, Truck } from 'lucide-react';
import { Order, OrderStatus } from '../types';

interface OrderTrackerProps {
  orders: Order[];
}

export default function OrderTracker({ orders }: OrderTrackerProps) {
  const [trackId, setTrackId] = React.useState('');
  const [activeOrder, setActiveOrder] = React.useState<Order | null>(null);

  // If there are placed orders and activeOrder is null, set first one as default
  React.useEffect(() => {
    if (orders.length > 0 && !activeOrder) {
      setActiveOrder(orders[orders.length - 1]);
    }
  }, [orders, activeOrder]);

  const handleTrackSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!trackId) return;

    // Search case-insensitive
    const found = orders.find(
      o => o.id.toLowerCase() === trackId.trim().toLowerCase()
    );

    if (found) {
      setActiveOrder(found);
    } else {
      alert(`No order found matching tracking reference "${trackId}". Please verify your order receipt.`);
    }
  };

  const getStatusStepIndex = (status: OrderStatus) => {
    const steps: OrderStatus[] = ['Pending', 'Confirmed', 'Preparing', 'Out for Delivery', 'Delivered'];
    return steps.indexOf(status);
  };

  const stepsList: { label: OrderStatus; desc: string; icon: string }[] = [
    { label: 'Pending', desc: 'Awaiting Kitchen Accept', icon: '🛎️' },
    { label: 'Confirmed', desc: 'Ingredients Sourced', icon: '✅' },
    { label: 'Preparing', desc: 'Chef Slow Cooking', icon: '🔥' },
    { label: 'Out for Delivery', desc: 'Thermal Wrapped Transit', icon: '🛵' },
    { label: 'Delivered', desc: 'Feast Handed Over', icon: '✨' }
  ];

  const currentStepIndex = activeOrder ? getStatusStepIndex(activeOrder.status) : 0;

  return (
    <div className="flex flex-col gap-10 max-w-4xl mx-auto">
      {/* Overview */}
      <div className="text-center">
        <span className="px-3 py-1 bg-gradient-to-r from-orange-600 to-amber-600 text-black text-[10px] font-black uppercase rounded-lg tracking-widest">
          Live Culinary GPS
        </span>
        <h2 className="text-3xl font-extrabold font-display text-white mt-3">
          Track Your Cloud Kitchen Order
        </h2>
        <p className="text-xs text-zinc-400 mt-2">
          Verify live food preparation milestones and chef assignments directly from Sundergarh clay oven fires.
        </p>
      </div>

      {/* Input query section */}
      <div className="bg-zinc-900/40 border border-white/5 rounded-3xl p-6 flex flex-col md:flex-row gap-4 items-center justify-between">
        <div className="w-full md:max-w-md">
          <form onSubmit={handleTrackSubmit} className="flex gap-2.5 w-full">
            <input
              type="text"
              placeholder="Enter your DFC Order ID (e.g. DFC-92B10)..."
              value={trackId}
              onChange={(e) => setTrackId(e.target.value)}
              id="tracker-input"
              className="flex-1 bg-black/60 border border-white/5 rounded-xl px-4 py-3 text-xs text-white placeholder-zinc-600 focus:outline-none focus:border-orange-500 font-mono"
            />
            <button
              type="submit"
              id="btn-submit-track"
              className="px-5 py-3 bg-orange-600 hover:bg-orange-500 rounded-xl text-xs font-bold uppercase text-white tracking-wider flex items-center gap-1.5 shrink-0"
            >
              <Search className="w-3.5 h-3.5" />
              Track
            </button>
          </form>
        </div>

        {orders.length > 0 && (
          <div className="flex flex-wrap gap-2 items-center">
            <span className="text-[10px] text-zinc-500 font-bold uppercase tracking-wider block mr-1">
              Your Placed Orders:
            </span>
            {orders.map((o) => (
              <button
                key={o.id}
                onClick={() => setActiveOrder(o)}
                id={`btn-track-select-${o.id}`}
                className={`px-3 py-1.5 rounded-lg text-xs font-mono font-bold border transition-all ${
                  activeOrder?.id === o.id
                    ? 'bg-orange-950/40 border-orange-500 text-orange-400'
                    : 'bg-zinc-900 border-white/5 text-zinc-400 hover:text-white'
                }`}
              >
                {o.id}
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Primary tracking panel */}
      {activeOrder ? (
        <div className="bg-zinc-950 border border-white/5 rounded-[32px] p-6 md:p-8 flex flex-col gap-8 shadow-2xl relative overflow-hidden" id="tracker-active-view">
          <div className="absolute top-0 right-0 w-[150px] h-[150px] bg-orange-600/5 blur-[60px] rounded-full pointer-events-none"></div>

          {/* Header metadata Info */}
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 pb-6 border-b border-white/5">
            <div>
              <div className="flex items-center gap-3">
                <span className="text-xl">🍱</span>
                <div>
                  <p className="text-xs text-zinc-500 font-bold uppercase tracking-widest">Order ID Reference</p>
                  <h3 className="text-lg font-mono font-black text-white">{activeOrder.id}</h3>
                </div>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <span className="text-xs text-zinc-400 font-semibold bg-zinc-900 px-3 py-1.5 border border-white/5 rounded-lg">
                Date: {new Date(activeOrder.createdAt).toLocaleDateString(undefined, { month: 'short', day: 'numeric' })}
              </span>
              <span className="px-3.5 py-1.5 bg-orange-600/20 text-orange-400 border border-orange-500/20 text-xs font-black uppercase rounded-lg tracking-wider">
                {activeOrder.status}
              </span>
            </div>
          </div>

          {/* Interactive Stepper Visualizer */}
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 relative py-4">
            {/* Horizontal Line background helper for desktop */}
            <div className="hidden md:block absolute left-8 right-8 top-12 h-0.5 bg-zinc-800 z-0"></div>

            {stepsList.map((step, idx) => {
              const isFinished = idx <= currentStepIndex;
              const isActive = idx === currentStepIndex;

              return (
                <div key={idx} className="flex md:flex-col items-center gap-3 text-left md:text-center flex-1 z-10 w-full relative">
                  <div
                    className={`w-12 h-12 rounded-2xl flex items-center justify-center text-lg shadow-xl shrink-0 transition-all ${
                      isFinished
                        ? 'bg-gradient-to-tr from-orange-600 to-amber-500 border border-orange-400 text-black scale-110'
                        : 'bg-zinc-900 border border-white/5 text-zinc-600'
                    }`}
                  >
                    {step.icon}
                  </div>
                  <div>
                    <h4
                      className={`text-xs md:text-sm font-bold ${
                        isActive ? 'text-orange-500' : isFinished ? 'text-white' : 'text-zinc-600'
                      }`}
                    >
                      {step.label}
                    </h4>
                    <p className="text-[10px] text-zinc-500 font-medium leading-tight md:mt-1">{step.desc}</p>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="h-px bg-white/5 w-full my-2"></div>

          {/* Middle context: Items & Delivery destination details */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-2">
            <div className="space-y-4">
              <h4 className="text-xs font-extrabold uppercase tracking-widest text-zinc-400">Order Manifest Items</h4>
              <div className="space-y-2.5">
                {activeOrder.items.map((item, index) => (
                  <div key={index} className="flex justify-between items-center text-xs text-zinc-300">
                    <span className="flex items-center gap-2 font-medium">
                      <span className="w-1.5 h-1.5 bg-rose-500 rounded-full"></span>
                      {item.name} <span className="text-zinc-500">x{item.quantity}</span>
                    </span>
                    <span className="font-mono text-zinc-400">₹{item.price * item.quantity}</span>
                  </div>
                ))}
              </div>
              <div className="pt-3 border-t border-white/5 flex justify-between items-center text-sm font-bold text-white font-display">
                <span>Gross Total Paid (incl. packing)</span>
                <span>₹{activeOrder.totalAmount}</span>
              </div>
            </div>

            <div className="space-y-4 bg-zinc-900/30 p-5 rounded-2xl border border-white/5 flex flex-col justify-between">
              <div>
                <h4 className="text-[10px] font-extrabold uppercase tracking-widest text-zinc-500">Delivery Information</h4>
                <p className="text-xs font-bold text-white mt-1.5">{activeOrder.customerName}</p>
                <p className="text-xs text-zinc-400 mt-1 leading-snug">{activeOrder.deliveryAddress}</p>
                {activeOrder.specialInstructions && (
                  <p className="text-[10px] text-orange-400 italic mt-3 bg-orange-950/20 px-2.5 py-1.5 rounded border border-orange-500/10">
                    *Instructions: "{activeOrder.specialInstructions}"
                  </p>
                )}
              </div>

              <div className="mt-4 pt-4 border-t border-white/5 flex items-center gap-3">
                <Compass className="w-5 h-5 text-orange-500 shrink-0" />
                <p className="text-[10px] text-zinc-400 leading-normal font-sans">
                  Need custom packaging updates or address corrections? Chat with the cloud kitchen dispatcher on WhatsApp anytime.
                </p>
              </div>
            </div>
          </div>
        </div>
      ) : (
        <div className="py-16 text-center bg-zinc-900/20 border border-white/5 rounded-[32px] max-w-2xl mx-auto flex flex-col items-center justify-center p-8">
          <span className="text-3xl mb-4">🍢</span>
          <h3 className="text-lg font-bold text-white font-display">No Order Placed in this Session</h3>
          <p className="text-xs text-zinc-400 leading-normal max-w-md mt-2">
            If you have recently placed a premium WhatsApp feast order, insert your pre-generated Order Reference ID (e.g. DFC-92B10) in the tracking search bar above!
          </p>
        </div>
      )}
    </div>
  );
}
