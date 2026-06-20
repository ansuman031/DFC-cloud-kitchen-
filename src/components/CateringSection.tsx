import React from 'react';
import { Calendar, Users, Award, Sparkles, Send, CheckCircle2 } from 'lucide-react';
import { CATERING_PACKAGES } from '../data';
import { CateringInquiry } from '../types';
import { formatCateringWhatsAppMessage } from '../utils';

interface CateringSectionProps {
  whatsAppNumber: string;
  onAddInquiry: (inquiry: CateringInquiry) => void;
}

export default function CateringSection({
  whatsAppNumber,
  onAddInquiry
}: CateringSectionProps) {
  // Simulator State
  const [selectedPackId, setSelectedPackId] = React.useState(CATERING_PACKAGES[0].id);
  const [guestsCount, setGuestsCount] = React.useState(50);
  
  // Form State
  const [customerName, setCustomerName] = React.useState('');
  const [email, setEmail] = React.useState('');
  const [phone, setPhone] = React.useState('');
  const [eventDate, setEventDate] = React.useState('');
  const [occasion, setOccasion] = React.useState('Wedding Banquet');
  const [message, setMessage] = React.useState('');
  const [submittedInquiryMsg, setSubmittedInquiryMsg] = React.useState(false);

  const activePack = CATERING_PACKAGES.find(p => p.id === selectedPackId) || CATERING_PACKAGES[0];
  const calculatedTotal = activePack.pricePerGUEST * guestsCount;

  const handleSubmitInquiry = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customerName || !phone || !eventDate) {
      alert('Please fill out Name, Phone, and Event Date to request royal catering.');
      return;
    }

    const newInquiry: CateringInquiry = {
      id: `INQ-${Math.floor(1000 + Math.random() * 9000)}`,
      customerName,
      email,
      phone,
      eventDate,
      guestCount: guestsCount,
      occasion,
      packageSelected: `${activePack.name} (₹${activePack.pricePerGUEST}/GUEST)`,
      message,
      status: 'Pending',
      createdAt: new Date().toISOString()
    };

    onAddInquiry(newInquiry);
    setSubmittedInquiryMsg(true);

    // Open WhatsApp flow with formatted message
    const waUrl = formatCateringWhatsAppMessage(newInquiry, whatsAppNumber);
    
    // Open in new tab elegantly
    setTimeout(() => {
      window.open(waUrl, '_blank', 'noreferrer');
    }, 1500);
  };

  return (
    <div className="flex flex-col gap-12">
      {/* Overview Headings */}
      <div className="text-center max-w-xl mx-auto">
        <span className="px-3 py-1 bg-orange-950 text-orange-500 text-[10px] font-black uppercase rounded-lg tracking-widest border border-orange-500/20">
          Home Style Catering
        </span>
        <h2 className="text-3xl md:text-4xl font-extrabold font-display text-white mt-3">
          DFC Party & Bulk Orders
        </h2>
        <p className="text-xs text-zinc-400 mt-2">
          Healthy, fresh, and delicious home-cooked meals for birthday parties, family get-togethers, and warm community functions.
        </p>
      </div>

      {/* Luxury Catering Packages Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {CATERING_PACKAGES.map((pkg) => (
          <div
            key={pkg.id}
            onClick={() => {
              setSelectedPackId(pkg.id);
              if (guestsCount < pkg.minGuests) {
                setGuestsCount(pkg.minGuests);
              }
            }}
            id={`catering-pkg-card-${pkg.id}`}
            className={`cursor-pointer rounded-3xl p-6 flex flex-col justify-between transition-all relative ${
              selectedPackId === pkg.id
                ? 'bg-gradient-to-b from-zinc-900 to-orange-950/20 border-2 border-orange-500 shadow-2xl'
                : 'bg-zinc-900/30 border border-white/5 hover:border-zinc-800'
            }`}
          >
            {selectedPackId === pkg.id && (
              <span className="absolute top-4 right-4 bg-orange-600 text-black font-black text-[9px] uppercase tracking-wider px-2.5 py-1 rounded-md">
                SELECTED FOR ESTIMATE
              </span>
            )}
            
            <div>
              <span className="text-xs text-orange-400 font-extrabold uppercase tracking-wider block mb-2">{pkg.tag}</span>
              <h3 className="text-lg font-bold text-white font-display leading-tight">{pkg.name}</h3>
              <p className="text-zinc-400 text-xs mt-2 mb-4 leading-relaxed">{pkg.description}</p>
              
              <div className="flex items-baseline gap-1.5 py-4 border-t border-b border-white/5 mb-6">
                <span className="text-2xl font-black text-white">₹{pkg.pricePerGUEST}</span>
                <span className="text-xs text-zinc-500 font-medium">/ Guest (Pax)</span>
              </div>

              <p className="text-[10px] text-zinc-400 font-extrabold uppercase tracking-widest mb-3">Feast Offerings Included:</p>
              <ul className="space-y-2 mb-8">
                {pkg.features.map((feature, idx) => (
                  <li key={idx} className="flex items-start gap-2 text-xs text-zinc-300">
                    <CheckCircle2 className="w-4 h-4 text-orange-500 shrink-0 mt-0.5" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <p className="text-[10px] text-zinc-500 font-bold uppercase tracking-wide">Minimum Order Requirement</p>
              <p className="text-xs text-white font-semibold">{pkg.minGuests} Guests or above</p>
            </div>
          </div>
        ))}
      </div>

      {/* Interactive Guest Count & Budget Estimate Simulator */}
      <div className="bg-zinc-900/40 border border-white/5 rounded-3xl p-6 md:p-8 grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
        <div>
          <span className="text-xs text-orange-500 font-black uppercase tracking-wider">Dynamic Budget Estimator</span>
          <h3 className="text-xl font-bold font-display text-white mt-1">Configure Your Party Size</h3>
          <p className="text-xs text-zinc-400 leading-relaxed mt-2">
            Slide the selector to estimate customized package pricing. All orders are packed in hygienic high-grade warm containers with disposable serving cutlery.
          </p>

          <div className="mt-6 flex flex-col gap-3">
            <div className="flex justify-between items-center text-xs font-bold text-zinc-300">
              <span className="flex items-center gap-1"><Users className="w-4 h-4 text-orange-500" /> Invited Guests (Pax)</span>
              <span className="text-sm font-extrabold text-white">{guestsCount} guests</span>
            </div>
            <input
              type="range"
              min={activePack.minGuests}
              max="300"
              step="5"
              value={guestsCount}
              onChange={(e) => setGuestsCount(Number(e.target.value))}
              id="guest-count-slider"
              className="w-full accent-orange-500 h-1.5 bg-zinc-800 rounded-lg cursor-pointer"
            />
            <div className="flex justify-between text-[10px] text-zinc-500 font-semibold uppercase font-mono">
              <span>Min required: {activePack.minGuests}</span>
              <span>Capacity: 300+ Pax</span>
            </div>
          </div>
        </div>

        <div className="bg-black/60 rounded-2xl p-6 border border-white/5 text-center flex flex-col justify-center items-center">
          <p className="text-xs text-zinc-400 font-bold uppercase tracking-widest mb-1">
            ESTIMATED TOTAL FOR PARTY
          </p>
          <p className="text-zinc-500 text-[10px] uppercase font-bold italic mb-4">
            ({activePack.name} with {guestsCount} pax)
          </p>
          <div className="text-4xl font-black text-transparent bg-clip-text bg-gradient-to-r from-orange-400 to-amber-300 mb-1 font-display">
            ₹{calculatedTotal.toLocaleString('en-IN')}
          </div>
          <p className="text-[10px] text-zinc-500 leading-none">
            *Exclusive of optional custom live counters
          </p>
        </div>
      </div>

      {/* Catering Inquiry Form */}
      <div className="bg-zinc-950 border border-white/5 rounded-3xl p-6 md:p-8 max-w-3xl mx-auto w-full">
        <div className="flex items-center gap-2 mb-6">
          <Calendar className="w-5 h-5 text-orange-500" />
          <h3 className="text-xl font-bold font-display text-white">Send Catering Inquiry</h3>
        </div>

        {submittedInquiryMsg ? (
          <div className="py-8 text-center flex flex-col items-center justify-center gap-3 animate-in fade-in">
            <div className="w-16 h-16 bg-orange-950 rounded-full flex items-center justify-center text-orange-500 text-2xl">
              👑
            </div>
            <h4 className="text-base font-bold text-white">Your Feast Inquiry has been Generated!</h4>
            <p className="text-zinc-400 text-xs max-w-md">
              We are automatically routing you to WhatsApp with a pre-formatted catalog layout. The DFC Kitchen Manager will message you back shortly.
            </p>
            <p className="text-[10px] text-orange-500 font-semibold animate-pulse mt-4">
              Opening WhatsApp redirect in a new window...
            </p>
          </div>
        ) : (
          <form onSubmit={handleSubmitInquiry} className="grid grid-cols-1 md:grid-cols-2 gap-5" id="catering-form">
            <div>
              <label className="text-[10px] text-zinc-400 font-bold uppercase tracking-widest block mb-1.5">
                Customer Name *
              </label>
              <input
                type="text"
                required
                placeholder="Enter full name"
                value={customerName}
                onChange={(e) => setCustomerName(e.target.value)}
                id="inquiry-name"
                className="w-full bg-zinc-900/50 border border-white/5 rounded-xl px-4 py-3 text-xs text-white placeholder-zinc-600 focus:outline-none focus:border-orange-500"
              />
            </div>

            <div>
              <label className="text-[10px] text-zinc-400 font-bold uppercase tracking-widest block mb-1.5">
                Active Phone / WhatsApp *
              </label>
              <input
                type="tel"
                required
                placeholder="+91 9XXXX XXXXX"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                id="inquiry-phone"
                className="w-full bg-zinc-900/50 border border-white/5 rounded-xl px-4 py-3 text-xs text-white placeholder-zinc-600 focus:outline-none focus:border-orange-500"
              />
            </div>

            <div>
              <label className="text-[10px] text-zinc-400 font-bold uppercase tracking-widest block mb-1.5">
                Email Address (Optional)
              </label>
              <input
                type="email"
                placeholder="example@gmail.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                id="inquiry-email"
                className="w-full bg-zinc-900/50 border border-white/5 rounded-xl px-4 py-3 text-xs text-white placeholder-zinc-600 focus:outline-none focus:border-orange-500"
              />
            </div>

            <div>
              <label className="text-[10px] text-zinc-400 font-bold uppercase tracking-widest block mb-1.5">
                Proposed Event Date *
              </label>
              <input
                type="date"
                required
                value={eventDate}
                onChange={(e) => setEventDate(e.target.value)}
                id="inquiry-date"
                className="w-full bg-zinc-900/50 border border-white/5 rounded-xl px-4 py-3 text-xs text-white placeholder-zinc-600 focus:outline-none focus:border-orange-500"
              />
            </div>

            <div>
              <label className="text-[10px] text-zinc-400 font-bold uppercase tracking-widest block mb-1.5">
                Celebration Occasion
              </label>
              <select
                value={occasion}
                onChange={(e) => setOccasion(e.target.value)}
                id="inquiry-occasion"
                className="w-full bg-zinc-900/50 border border-white/5 rounded-xl px-4 py-3 text-xs text-white focus:outline-none focus:border-orange-500 cursor-pointer"
              >
                <option value="Wedding / Reception">Wedding Banquet / Reception</option>
                <option value="Anniversary Party">Anniversary Party</option>
                <option value="Elite Housewarming">Elite Housewarming</option>
                <option value="Birthday Extravaganza">Birthday Extravaganza</option>
                <option value="Corporate Keynote Plenary">Corporate Keynote Plenary</option>
                <option value="Holiday Executive Dinner">Holiday Executive Dinner</option>
                <option value="Custom Private Tasting">Custom Private Tasting</option>
              </select>
            </div>

            <div>
              <label className="text-[10px] text-zinc-400 font-bold uppercase tracking-widest block mb-1.5">
                Estimated Guest Count
              </label>
              <input
                type="number"
                min={activePack.minGuests}
                value={guestsCount}
                onChange={(e) => setGuestsCount(Number(e.target.value))}
                id="inquiry-guestcount"
                className="w-full bg-zinc-900/50 border border-white/5 rounded-xl px-4 py-3 text-xs text-white focus:outline-none focus:border-orange-500"
              />
            </div>

            <div className="md:col-span-2">
              <label className="text-[10px] text-zinc-400 font-bold uppercase tracking-widest block mb-1.5">
                Specific Customizations or Cooking Notes
              </label>
              <textarea
                rows={3}
                placeholder="Mention any food allergies, choice of starters, live tandoor requests, etc."
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                id="inquiry-message"
                className="w-full bg-zinc-900/50 border border-white/5 rounded-xl px-4 py-3 text-xs text-white placeholder-zinc-600 focus:outline-none focus:border-orange-500"
              ></textarea>
            </div>

            <div className="md:col-span-2 mt-2">
              <button
                type="submit"
                id="btn-submit-catering"
                className="w-full py-4 rounded-xl bg-orange-600 hover:bg-orange-500 text-white font-black text-xs uppercase tracking-widest transition-all flex items-center justify-center gap-2 shadow-[0_0_20px_rgba(234,88,12,0.3)]"
              >
                <Send className="w-4 h-4" />
                Proceed & Send Catering Inquiry to WhatsApp
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
