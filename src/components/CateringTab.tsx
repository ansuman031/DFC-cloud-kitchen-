import React, { useState, useMemo } from 'react';
import { Sparkles, Calendar, Users, PartyPopper, PhoneCall, Send, Star, CheckCircle, HelpCircle } from 'lucide-react';
import { CATERING_PACKAGES, TESTIMONIALS } from '../data';
import { CateringInquiry } from '../types';

interface CateringTabProps {
  onAddCateringInquiry: (inquiry: CateringInquiry) => void;
}

export default function CateringTab({ onAddCateringInquiry }: CateringTabProps) {
  // Config state
  const [selectedPackage, setSelectedPackage] = useState(CATERING_PACKAGES[0]);
  const [guestCount, setGuestCount] = useState(40);
  
  // Inquiry form states
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [eventDate, setEventDate] = useState('');
  const [occasion, setOccasion] = useState('');
  const [message, setMessage] = useState('');
  
  // UI triggers
  const [inquirySuccess, setInquirySuccess] = useState(false);

  // Dynamic estimate calculations
  const estimatedBillTotal = useMemo(() => {
    return guestCount * selectedPackage.pricePerGUEST;
  }, [guestCount, selectedPackage]);

  const handleInquirySubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!name || !phone || !eventDate || !occasion) {
      alert('Please fill out all required fields marked with *');
      return;
    }

    const uniqueId = 'CAT-' + Math.floor(1000 + Math.random() * 9000);
    const currentDate = new Date().toLocaleDateString('en-IN');

    const newInquiry: CateringInquiry = {
      id: uniqueId,
      customerName: name,
      email: email,
      phone: phone,
      eventDate: eventDate,
      guestCount: guestCount,
      occasion: occasion,
      packageSelected: selectedPackage.name,
      message: message,
      status: 'Pending',
      createdAt: currentDate
    };

    // Save locally
    onAddCateringInquiry(newInquiry);

    // Format perfect WhatsApp catering message
    let caterText = `New Catering Inquiry - DFC Catering\n\n`;
    caterText += `Inquiry ID: ${uniqueId}\n`;
    caterText += `Customer Name: ${name}\n`;
    caterText += `WhatsApp Phone: ${phone}\n`;
    caterText += `Email address: ${email || 'Not provided'}\n`;
    caterText += `Occasion: ${occasion}\n`;
    caterText += `Event Date: ${eventDate}\n`;
    caterText += `Estimated Guests: ${guestCount} Guests\n`;
    caterText += `Selected Package: ${selectedPackage.name} (₹${selectedPackage.pricePerGUEST}/plate)\n`;
    caterText += `Estimated Food Budget: approx. ₹${estimatedBillTotal}\n\n`;
    
    if (message.trim()) {
      caterText += `Custom Requests: ${message.trim()}\n`;
    }

    caterText += `\n*Please connect with me to finalize custom food items and booking. Thank you!*`;

    const whatsAppUrl = `https://api.whatsapp.com/send?phone=919861050067&text=${encodeURIComponent(caterText)}`;
    
    setInquirySuccess(true);
    window.open(whatsAppUrl, '_blank');
  };

  return (
    <div className="py-16 bg-zinc-950 text-left min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header section */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
          <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-amber-500/10 text-amber-500 text-xs font-mono font-bold uppercase tracking-widest">
            <Sparkles className="w-3.5 h-3.5" />
            <span>DFC Luxury Banquets</span>
          </span>
          <h2 className="font-display font-black text-4xl sm:text-5xl text-white tracking-tight">
            Craft Extraordinary Event Memories
          </h2>
          <p className="text-zinc-400 text-sm sm:text-base leading-relaxed">
            From majestic weddings to intimate corporate briefings, our signature catering setup brings elite cloud kitchen flavors, designer copper chaffing service, and warm hospitality to any venue.
          </p>
        </div>

        {/* Dynamic Banquet Menu Plans Selector */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start mb-16">
          {CATERING_PACKAGES.map((pkg) => (
            <div
              key={pkg.id}
              onClick={() => {
                setSelectedPackage(pkg);
                // Adjust minimum guest counts seamlessly based on selection
                if (guestCount < pkg.minGuests) {
                  setGuestCount(pkg.minGuests);
                }
              }}
              className={`relative p-8 rounded-3xl cursor-pointer transition-all duration-300 flex flex-col justify-between h-full border ${
                selectedPackage.id === pkg.id
                  ? 'bg-zinc-900 border-amber-500 shadow-xl shadow-amber-950/20'
                  : 'bg-zinc-900/40 border-zinc-900 hover:border-zinc-800'
              }`}
            >
              <div className="space-y-6">
                
                {/* Header info */}
                <div className="flex items-start justify-between">
                  <div>
                    <span className="text-[10px] font-mono text-amber-500 font-bold uppercase tracking-wider bg-amber-500/10 px-2 py-0.5 rounded">
                      {pkg.tag}
                    </span>
                    <h3 className="font-display font-bold text-xl text-white mt-2">{pkg.name}</h3>
                  </div>
                  <div className="text-right">
                    <span className="text-2xl font-mono font-extrabold text-white">₹{pkg.pricePerGUEST}</span>
                    <span className="text-zinc-500 text-[10px] block">per guest plate</span>
                  </div>
                </div>

                <p className="text-zinc-400 text-xs leading-relaxed">{pkg.description}</p>
                
                {/* Feature checklist */}
                <div className="space-y-3 pt-4 border-t border-zinc-900">
                  <span className="text-[10px] uppercase font-mono text-zinc-500 font-bold block">Inclusions & Layout items:</span>
                  <ul className="space-y-2.5">
                    {pkg.features.map((f, idx) => (
                      <li key={idx} className="flex items-start gap-2 text-xs text-zinc-300">
                        <CheckCircle className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                        <span>{f}</span>
                      </li>
                    ))}
                  </ul>
                </div>

              </div>

              {/* Card Footer indicator */}
              <div className="mt-8 pt-4 border-t border-zinc-90 w border-zinc-900 flex justify-between items-center">
                <span className="text-[10px] font-mono text-zinc-500">Min Guests required: {pkg.minGuests}</span>
                <span className={`w-5 h-5 rounded-full border flex items-center justify-center transition-all ${
                  selectedPackage.id === pkg.id 
                    ? 'bg-amber-500 border-amber-500 text-black' 
                    : 'border-zinc-800 text-transparent'
                }`}>
                  ✓
                </span>
              </div>

            </div>
          ))}
        </div>

        {/* Dynamic Calculator & WhatsApp Inquiry Submission Drawer */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center bg-zinc-900/30 rounded-[2.5rem] border border-zinc-900 p-8 sm:p-12 relative overflow-hidden">
          
          {/* Subtle background bloom */}
          <div className="absolute -bottom-20 -left-20 w-80 h-80 bg-amber-500/5 rounded-full blur-[100px] pointer-events-none" />

          {/* Left Column - Slide selectors & Price estimate breakdowns */}
          <div className="space-y-8 relative z-10">
            <div className="space-y-2">
              <span className="text-orange-500 font-mono text-xs uppercase font-bold tracking-wider">Catering Configurator</span>
              <h3 className="font-display font-black text-2xl sm:text-3xl text-white">
                Live Guest Plate Estimator
              </h3>
              <p className="text-zinc-500 text-xs">
                Drag the interactive selector slider below to calculate approximate overall catering budgets based on item configurations.
              </p>
            </div>

            {/* Slider count selector */}
            <div className="space-y-4">
              <div className="flex justify-between items-end">
                <span className="flex items-center gap-1.5 text-xs text-zinc-400 font-mono">
                  <Users className="w-4 h-4 text-amber-500" />
                  Estimated Guests
                </span>
                <span className="text-2xl font-mono font-black text-white">{guestCount} <strong className="text-xs text-zinc-500 font-normal">invitees</strong></span>
              </div>
              <input
                type="range"
                min={selectedPackage.minGuests}
                max="500"
                step="5"
                value={guestCount}
                onChange={(e) => setGuestCount(Number(e.target.value))}
                className="w-full h-2 bg-zinc-800 rounded-lg appearance-none cursor-pointer accent-orange-500"
              />
              <div className="flex justify-between text-[11px] text-zinc-600 font-mono">
                <span>Min: {selectedPackage.minGuests}</span>
                <span>Max: 500+</span>
              </div>
            </div>

            {/* Price breakdown display stats */}
            <div className="p-6 bg-zinc-950/60 rounded-2xl border border-zinc-900 space-y-4">
              <div className="flex justify-between text-xs text-zinc-400 font-mono">
                <span>Selected Tier Plan:</span>
                <span className="text-white font-bold">{selectedPackage.name}</span>
              </div>
              <div className="flex justify-between text-xs text-zinc-400 font-mono">
                <span>Price details:</span>
                <span className="text-white">₹{selectedPackage.pricePerGUEST} / Guest Plate</span>
              </div>
              <div className="flex justify-between text-xs text-zinc-400 font-mono">
                <span>Logistics & Designer Buffets:</span>
                <span className="text-emerald-500 font-bold">INCLUDED</span>
              </div>

              <div className="pt-4 border-t border-zinc-900 flex justify-between items-end">
                <div>
                  <span className="text-[10px] font-mono text-zinc-500 uppercase block tracking-wider">Estimated Budget Code</span>
                  <span className="text-2xl font-display font-bold text-white">Estimated Quote</span>
                </div>
                <div className="text-right">
                  <span className="text-3xl font-mono font-black text-amber-500">₹{estimatedBillTotal}</span>
                  <span className="text-[10px] text-zinc-500 block">estimated total cost</span>
                </div>
              </div>
            </div>

            {/* Quick trust bullet points */}
            <div className="grid grid-cols-2 gap-4 pt-2">
              <div className="p-4 rounded-xl bg-zinc-900/60 border border-zinc-900 flex items-start gap-2.5">
                <span className="p-1 px-1.5 bg-green-500/10 text-green-400 rounded text-xs font-bold font-mono">✓</span>
                <p className="text-[11px] text-zinc-400 leading-normal">Professional chefs & trained table servers included.</p>
              </div>
              <div className="p-4 rounded-xl bg-zinc-900/60 border border-zinc-900 flex items-start gap-2.5">
                <span className="p-1 px-1.5 bg-green-500/10 text-green-400 rounded text-xs font-bold font-mono">✓</span>
                <p className="text-[11px] text-zinc-400 leading-normal">Premium food-grade packaging or luxury live buffet setup.</p>
              </div>
            </div>

          </div>

          {/* Right Column - Booking Inquiry Form */}
          <div className="p-6 sm:p-8 bg-zinc-950 rounded-3xl border border-zinc-900 text-left relative z-10">
            <div className="flex items-center gap-2 mb-6">
              <div className="w-8 h-8 rounded-lg bg-orange-500/10 text-orange-500 flex items-center justify-center">
                <Calendar className="w-4 h-4" />
              </div>
              <div>
                <h4 className="font-display font-bold text-lg text-white">Create Catering Pitch</h4>
                <p className="text-[10px] text-zinc-500">Send custom requirements instantly to WhatsApp</p>
              </div>
            </div>

            {inquirySuccess ? (
              <div className="p-8 text-center space-y-4">
                <div className="w-12 h-12 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 rounded-full flex items-center justify-center mx-auto">
                  ✓
                </div>
                <div>
                  <h4 className="font-display font-bold text-white text-lg">Inquiry Sent to WhatsApp!</h4>
                  <p className="text-zinc-500 text-xs mt-1.5 leading-relaxed">
                    We have successfully composed your customized budget breakdown. Please follow up on WhatsApp to secure food items!
                  </p>
                </div>
                <button
                  onClick={() => setInquirySuccess(false)}
                  className="px-5 py-2 bg-zinc-900 text-zinc-300 hover:text-white rounded-xl text-xs font-mono"
                >
                  Create New Plan
                </button>
              </div>
            ) : (
              <form onSubmit={handleInquirySubmit} className="space-y-4">
                
                {/* Name */}
                <div>
                  <label className="block text-[10px] font-mono text-zinc-500 uppercase font-bold tracking-wider mb-1">Your Name *</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Vikram Aditya Dev"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full px-4 py-2.5 bg-zinc-90 w bg-zinc-900 border border-zinc-800 rounded-xl text-xs text-white placeholder-zinc-600 focus:outline-none focus:border-amber-500"
                  />
                </div>

                {/* Grid phone & date */}
                <div className="grid grid-cols-2 gap-3.5">
                  <div>
                    <label className="block text-[10px] font-mono text-zinc-500 uppercase font-bold tracking-wider mb-1">WhatsApp Phone *</label>
                    <input
                      type="tel"
                      required
                      placeholder="e.g. 98610 50067"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      className="w-full px-4 py-2.5 bg-zinc-900 border border-zinc-800 rounded-xl text-xs text-white placeholder-zinc-600 focus:outline-none focus:border-amber-500"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] font-mono text-zinc-500 uppercase font-bold tracking-wider mb-1">Occasion / Theme *</label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Wedding Reception"
                      value={occasion}
                      onChange={(e) => setOccasion(e.target.value)}
                      className="w-full px-4 py-2.5 bg-zinc-900 border border-zinc-800 rounded-xl text-xs text-white placeholder-zinc-600 focus:outline-none focus:border-amber-500"
                    />
                  </div>
                </div>

                {/* Grid date & guest limit display */}
                <div className="grid grid-cols-2 gap-3.5">
                  <div>
                    <label className="block text-[10px] font-mono text-zinc-500 uppercase font-bold tracking-wider mb-1">Event Date *</label>
                    <input
                      type="date"
                      required
                      value={eventDate}
                      onChange={(e) => setEventDate(e.target.value)}
                      className="w-full px-4 py-2.5 bg-zinc-900 border border-zinc-800 rounded-xl text-xs text-white uppercase focus:outline-none focus:border-amber-500"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] font-mono text-zinc-500 uppercase font-bold tracking-wider mb-1">Email (Optional)</label>
                    <input
                      type="email"
                      placeholder="e.g. name@gmail.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full px-4 py-2.5 bg-zinc-900 border border-zinc-800 rounded-xl text-xs text-white placeholder-zinc-600 focus:outline-none"
                    />
                  </div>
                </div>

                {/* Additional requests box */}
                <div>
                  <label className="block text-[10px] font-mono text-zinc-500 uppercase font-bold tracking-wider mb-1">Custom Requests / Menu Ideas</label>
                  <textarea
                    rows={2}
                    placeholder="e.g. Want extra curd raita, customized non-veg starters..."
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    className="w-full px-4 py-2.5 bg-zinc-900 border border-zinc-800 rounded-xl text-xs text-white placeholder-zinc-600 focus:outline-none resize-none"
                  />
                </div>

                <div className="pt-2">
                  <button
                    type="submit"
                    className="w-full py-3 px-5 bg-gradient-to-r from-orange-600 to-amber-500 text-black font-display font-black text-sm rounded-xl hover:shadow-lg transition-colors flex items-center justify-center gap-2"
                  >
                    <Send className="w-4 h-4 fill-black stroke-[1.5]" />
                    <span>Send Catering WhatsApp Inquiry</span>
                  </button>
                </div>

              </form>
            )}

          </div>

        </div>

      </div>
    </div>
  );
}
