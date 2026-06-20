import React, { useState } from 'react';
import { Search, Loader2, CheckCircle2, Clock, CookingPot, Truck, MapPin, PackageOpen, MessageSquareMore } from 'lucide-react';
import { Order, OrderStatus } from '../types';

interface OrderTrackingProps {
  orders: Order[];
}

export default function OrderTracking({ orders }: OrderTrackingProps) {
  const [searchId, setSearchId] = useState('');
  const [trackedOrder, setTrackedOrder] = useState<Order | null>(null);
  const [errorMessage, setErrorMessage] = useState('');

  const handleTrackSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage('');
    setTrackedOrder(null);

    if (!searchId.trim()) {
      setErrorMessage('Please type an active Order tracking ID to check status.');
      return;
    }

    const matched = orders.find(
      o => o.id.toLowerCase() === searchId.trim().toLowerCase()
    );

    if (matched) {
      setTrackedOrder(matched);
    } else {
      setErrorMessage(`Order ID "${searchId.toUpperCase()}" was not found. Place a new order or check for typos.`);
    }
  };

  // Stepper elements mapping
  const steps: { status: OrderStatus; label: string; description: string; icon: any }[] = [
    {
      status: 'Pending',
      label: 'Order Initiated',
      description: 'Your order was sent to our kitchen. Waiting for staff acknowledgment.',
      icon: Clock
    },
    {
      status: 'Confirmed',
      label: 'Confirmed',
      description: 'Kitchen manager confirmed your WhatsApp bill and items.',
      icon: CheckCircle2
    },
    {
      status: 'Preparing',
      label: 'Kitchen Preparing',
      description: 'Our executive chef is grilling starters and layering the saffron rice.',
      icon: CookingPot
    },
    {
      status: 'Out for Delivery',
      label: 'Out for Delivery',
      description: 'Injected into standard cloud kitchen delivery channels with hot insulated box.',
      icon: Truck
    },
    {
      status: 'Delivered',
      label: 'Delivered Successfully',
      description: 'Delivered warm. Thank you for choosing DFC Catering & Kitchen!',
      icon: PackageOpen
    }
  ];

  // Helper to determine status index of current step
  const getStatusIndex = (currentStatus: OrderStatus): number => {
    const statuses: OrderStatus[] = ['Pending', 'Confirmed', 'Preparing', 'Out for Delivery', 'Delivered'];
    return statuses.indexOf(currentStatus);
  };

  const activeIndex = trackedOrder ? getStatusIndex(trackedOrder.status) : 0;

  return (
    <div className="py-16 bg-zinc-950 text-left min-h-screen">
      <div className="max-w-4xl mx-auto px-4 sm:px-6">
        
        {/* Header section info */}
        <div className="text-center max-w-xl mx-auto space-y-3 mb-12">
          <span className="text-orange-500 font-mono text-xs uppercase font-bold tracking-wider">Live tracking dashboard</span>
          <h2 className="font-display font-black text-3xl sm:text-4xl text-white">
            Track Culinary Hot Delivery
          </h2>
          <p className="text-zinc-400 text-xs sm:text-sm">
            Enter your 6-digit Order ID (e.g. DFC-123456) received at checkout or in your direct WhatsApp message to view real-time kitchen progress.
          </p>
        </div>

        {/* Searching block */}
        <div className="glassmorphism p-6 sm:p-8 rounded-[2rem] border border-zinc-900 mb-8 max-w-xl mx-auto shadow-xl">
          <form onSubmit={handleTrackSubmit} className="flex gap-2">
            <div className="relative flex-1">
              <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-zinc-500">
                <Search className="w-4.5 h-4.5" />
              </div>
              <input
                type="text"
                placeholder="e.g. DFC-842884"
                value={searchId}
                onChange={(e) => setSearchId(e.target.value)}
                className="w-full pl-11 pr-4 py-3 bg-zinc-90 w bg-zinc-900 border border-zinc-800 rounded-xl text-sm text-white placeholder-zinc-600 focus:outline-none focus:border-amber-500 font-mono font-bold"
              />
            </div>
            <button
              type="submit"
              className="px-6 py-3 bg-gradient-to-r from-orange-600 to-amber-500 text-black font-display font-black text-xs rounded-xl hover:shadow-lg transition-all"
            >
              Check Status
            </button>
          </form>

          {errorMessage && (
            <p className="text-xs text-red-500 font-mono mt-3 text-center">{errorMessage}</p>
          )}

          {/* Quick guide indicators if no active search tracked */}
          {!trackedOrder && orders.length > 0 && (
            <div className="mt-6 pt-4 border-t border-zinc-90 w border-zinc-900/60 text-left">
              <span className="text-[10px] font-mono text-zinc-500 uppercase block tracking-wider mb-2">My Active Sessions Orders list</span>
              <div className="space-y-1.5">
                {orders.map(o => (
                  <button
                    key={o.id}
                    onClick={() => { setSearchId(o.id); setTrackedOrder(o); setErrorMessage(''); }}
                    className="w-full flex items-center justify-between text-xs bg-zinc-900/40 p-2.5 rounded-xl border border-zinc-800/65 hover:border-zinc-700 hover:bg-zinc-900 transition-colors"
                  >
                    <span className="font-mono text-amber-500 font-bold">{o.id}</span>
                    <span className="text-[10px] text-zinc-400 font-semibold">{o.customerName} (₹{o.totalAmount})</span>
                    <span className="text-[9px] px-2 py-0.5 bg-amber-500/10 text-amber-400 font-mono rounded uppercase">
                      {o.status}
                    </span>
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Live track Status layout */}
        {trackedOrder && (
          <div className="bg-zinc-900/10 border border-zinc-900 rounded-[2.5rem] p-6 sm:p-10 space-y-10 shadow-2xl relative overflow-hidden">
            
            {/* Top overview stats cards */}
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 pb-6 border-b border-zinc-900/80">
              <div>
                <span className="text-[10px] font-mono text-zinc-500 uppercase block tracking-wider">Active Culinary Order</span>
                <h3 className="font-display font-black text-xl text-white flex items-center gap-2">
                  <span>Track ID:</span>
                  <span className="text-amber-500 font-mono">{trackedOrder.id}</span>
                </h3>
              </div>
              <div className="text-right sm:text-left font-mono">
                <span className="text-[10px] text-zinc-500 block">Estimated Delivery</span>
                <span className="text-sm font-bold text-emerald-400">⚡ In 45 Mins</span>
              </div>
            </div>

            {/* Main Stepper */}
            <div className="relative pl-8 sm:pl-0 space-y-8 sm:space-y-0 sm:grid sm:grid-cols-5 gap-4">
              
              {/* Stepper timeline connector row line (Desktop only) */}
              <div className="hidden sm:block absolute top-[18px] left-[10%] right-[10%] h-[3px] bg-zinc-800 -z-0">
                <div 
                  className="h-full bg-gradient-to-r from-orange-600 via-amber-500 to-emerald-500 transition-all duration-500"
                  style={{ width: `${(activeIndex / (steps.length - 1)) * 100}%` }}
                />
              </div>

              {/* Stepper timeline vertical line (Mobile only) */}
              <div className="absolute top-2 left-[15px] bottom-3 w-[2px] bg-zinc-800 sm:hidden">
                <div 
                  className="w-full bg-gradient-to-b from-orange-600 via-amber-500 to-emerald-500 transition-all duration-500"
                  style={{ height: `${(activeIndex / (steps.length - 1)) * 100}%` }}
                />
              </div>

              {steps.map((step, idx) => {
                const isCompleted = idx < activeIndex;
                const isActive = idx === activeIndex;
                const isUpcoming = idx > activeIndex;
                
                const StepIcon = step.icon;

                return (
                  <div key={idx} className="relative z-10 flex sm:flex-col sm:items-center text-left sm:text-center group">
                    
                    {/* Step Icon element indicator bubble */}
                    <div 
                      className={`w-9 h-9 rounded-xl flex items-center justify-center transition-all border ${
                        isCompleted
                          ? 'bg-emerald-500 border-emerald-400 text-black shadow-lg shadow-emerald-500/20'
                          : isActive
                          ? 'bg-amber-500 border-amber-400 text-black shadow-lg shadow-amber-500/30'
                          : 'bg-zinc-950 border-zinc-800 text-zinc-600'
                      }`}
                    >
                      <StepIcon className="w-4 h-4" />
                    </div>

                    {/* Step details context text */}
                    <div className="ml-4 sm:ml-0 sm:mt-3 flex-1">
                      <h4 className={`text-xs font-display font-bold uppercase tracking-wider ${
                        isActive ? 'text-amber-400' : isCompleted ? 'text-zinc-200' : 'text-zinc-600'
                      }`}>
                        {step.label}
                      </h4>
                      <p className={`text-[10px] mt-1 leading-relaxed hidden sm:block ${
                        isActive ? 'text-zinc-300' : isCompleted ? 'text-zinc-500' : 'text-zinc-700'
                      }`}>
                        {step.description}
                      </p>
                      {/* Mobile description render */}
                      <p className="text-[10px] text-zinc-500 mt-0.5 sm:hidden leading-normal">
                        {step.description}
                      </p>
                    </div>

                  </div>
                );
              })}

            </div>

            {/* Bottom metadata drawer details of order */}
            <div className="mt-12 p-6 bg-zinc-900/60 rounded-2xl border border-zinc-800/70 text-left grid grid-cols-1 md:grid-cols-2 gap-6 text-xs text-zinc-400">
              <div className="space-y-4">
                <span className="text-[10px] font-mono text-zinc-500 uppercase block tracking-wider pb-2 border-b border-zinc-800/50">Delivery Information</span>
                <div className="space-y-2">
                  <div className="flex justify-between items-start leading-tight">
                    <span className="text-zinc-500">Recipient Name:</span>
                    <strong className="text-zinc-300 text-right">{trackedOrder.customerName}</strong>
                  </div>
                  <div className="flex justify-between items-start leading-tight">
                    <span className="text-zinc-500">Phone contact:</span>
                    <strong className="text-zinc-300 text-right">{trackedOrder.phoneNumber}</strong>
                  </div>
                  <div className="flex justify-between items-start">
                    <span className="text-zinc-500 shrink-0">Address:</span>
                    <span className="text-zinc-300 text-right max-w-[200px] leading-snug">{trackedOrder.deliveryAddress}</span>
                  </div>
                </div>
              </div>

              <div className="space-y-4">
                <span className="text-[10px] font-mono text-zinc-500 uppercase block tracking-wider pb-2 border-b border-zinc-800/50 font-bold">Bill Breakdown summary</span>
                <div className="space-y-1.5 font-mono text-[11px] max-h-[80px] overflow-y-auto">
                  {trackedOrder.items.map((it, i) => (
                    <div key={i} className="flex justify-between text-zinc-300 font-sans text-xs">
                      <span>{it.name} <b className="text-zinc-500">x{it.quantity}</b></span>
                      <span>₹{it.price * it.quantity}</span>
                    </div>
                  ))}
                </div>
                <div className="pt-2 border-t border-zinc-900 flex justify-between items-center text-sm">
                  <span className="font-display font-bold text-white">Grand Total paid</span>
                  <span className="font-mono font-black text-amber-500">₹{trackedOrder.totalAmount}</span>
                </div>
              </div>
            </div>

            {/* Fast chat support helpdesk with WhatsApp kitchen coordinator */}
            <div className="pt-4 flex items-center justify-between flex-wrap gap-4 text-xs font-mono text-zinc-500 border-t border-zinc-900/60 pb-1">
              <span className="flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5 text-orange-500 shrink-0" />
                <span>DFC Homemade Cloud Kitchen, Paralakhemundi</span>
              </span>
              <a
                href={`https://api.whatsapp.com/send?phone=917328050067&text=${encodeURIComponent(`Hi DFC Kitchen, I would like to check status of my Active Order Tracking ID: ${trackedOrder.id}`)}`}
                target="_blank"
                className="flex items-center gap-1.5 text-green-500 hover:text-green-400 hover:underline transition-colors"
              >
                <MessageSquareMore className="w-4 h-4 animate-bounce" />
                <span>Chat with Kitchen Manager</span>
              </a>
            </div>

          </div>
        )}

      </div>
    </div>
  );
}
