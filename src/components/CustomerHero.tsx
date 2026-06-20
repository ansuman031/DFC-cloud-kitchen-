import React from 'react';
import { ChefHat, ShoppingBag, Clock, Star, Gift, ShieldAlert, Sparkles, AlertCircle } from 'lucide-react';
import { FoodItem } from '../types';

interface CustomerHeroProps {
  onOrderNowClick: () => void;
  onExploreCateringClick: () => void;
  featuredDishes: FoodItem[];
  onAddProductToCart: (item: FoodItem) => void;
}

export default function CustomerHero({
  onOrderNowClick,
  onExploreCateringClick,
  featuredDishes,
  onAddProductToCart
}: CustomerHeroProps) {
  const [activeSlide, setActiveSlide] = React.useState(0);

  const heroBanners = [
    {
      title1: 'Ghar Ki Traditional',
      title2: 'Mutton Dum Biryani',
      sub: 'Slow-cooked fragrant rice layered with tender mutton chunks in a traditional clay handi. Made with clean ingredients and absolute care.',
      bgImg: 'https://images.unsplash.com/photo-1633945274405-b6c8069047b0?auto=format&fit=crop&q=80&w=1200',
      tag: '🔥 Bestseller',
      priceText: 'Only ₹490'
    },
    {
      title1: 'Fresh & Comforting',
      title2: 'Homestyle Mutton Curry',
      sub: 'Juicy tender mutton pieces simmered in our special family-recipe ground spices gravy. Pure homemade taste and healthy preparation.',
      bgImg: 'https://images.unsplash.com/photo-1627308595229-7830a5c91f9f?auto=format&fit=crop&q=80&w=1200',
      tag: '👑 Masterpiece',
      priceText: 'Only ₹450'
    },
    {
      title1: 'Daily Balanced',
      title2: 'Homestyle Veg Thali',
      sub: 'Comforting yellow dal, fresh mix veg, soft paneer, tawa rotis, crisp salad, and hot steamed rice. Genuinely healthy daily food.',
      bgImg: 'https://images.unsplash.com/photo-1626777552726-4a6b54c97e46?auto=format&fit=crop&q=80&w=1200',
      tag: '❤️ Daily Comfort',
      priceText: 'Only ₹150'
    }
  ];

  React.useEffect(() => {
    const interval = setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % heroBanners.length);
    }, 6000);
    return () => clearInterval(interval);
  }, [heroBanners.length]);

  return (
    <div className="flex flex-col gap-12">
      {/* 1. Large Fluid Premium Hero Slideshow Banner */}
      <section className="relative w-full rounded-[30px] md:rounded-[40px] overflow-hidden border border-white/5 shadow-2xl bg-zinc-950 min-h-[460px] md:min-h-[520px] flex items-end">
        {/* Dynamic slides */}
        {heroBanners.map((banner, index) => (
          <div
            key={index}
            className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
              index === activeSlide ? 'opacity-100' : 'opacity-0 pointer-events-none'
            }`}
          >
            <div 
              className="absolute inset-0 bg-cover bg-center bg-no-repeat scale-[1.02] transform duration-[6000ms]"
              style={{ backgroundImage: `url('${banner.bgImg}')` }}
            >
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/55 to-black/30"></div>
            </div>

            <div className="absolute top-6 left-6 md:top-8 md:left-8">
              <span className="px-4 py-1.5 bg-black/60 backdrop-blur-md border border-white/10 rounded-full text-[10px] md:text-xs font-bold uppercase tracking-wider text-orange-500 flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5" />
                {banner.tag}
              </span>
            </div>

            <div className="absolute bottom-6 left-6 right-6 md:bottom-12 md:left-12 md:right-12 z-10 flex flex-col items-start max-w-2xl">
              <p className="text-orange-500 font-extrabold text-xs md:text-sm tracking-[0.25em] uppercase mb-1 md:mb-2">{banner.priceText}</p>
              <h2 className="text-3xl md:text-5xl font-black font-display leading-none tracking-tight text-white mb-3 md:mb-4">
                {banner.title1} <br/>
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-400 to-amber-300">{banner.title2}</span>
              </h2>
              <p className="text-zinc-300 text-xs md:text-sm leading-relaxed mb-6">
                {banner.sub}
              </p>
              <div className="flex flex-wrap gap-4">
                <button
                  onClick={onOrderNowClick}
                  id="hero-order-cta"
                  className="px-6 py-3.5 rounded-2xl bg-orange-600 hover:bg-orange-500 text-white text-xs font-black uppercase tracking-widest transition-all shadow-[0_0_20px_rgba(234,88,12,0.4)] active:scale-95"
                >
                  Explore Premium Menu
                </button>
                <button
                  onClick={onExploreCateringClick}
                  className="px-6 py-3.5 rounded-2xl bg-zinc-900/80 hover:bg-zinc-800 text-zinc-200 hover:text-white border border-white/10 text-xs font-bold uppercase tracking-widest transition-all"
                >
                  Catering Packages
                </button>
              </div>
            </div>
          </div>
        ))}

        {/* Carousel Indicators */}
        <div className="absolute bottom-6 right-6 md:bottom-12 md:right-12 z-20 flex gap-2">
          {heroBanners.map((_, i) => (
            <button
              key={i}
              onClick={() => setActiveSlide(i)}
              className={`w-2.5 h-2.5 rounded-full transition-all ${
                i === activeSlide ? 'bg-orange-500 w-8' : 'bg-white/20 hover:bg-white/40'
              }`}
              id={`hero-slide-dot-${i}`}
            ></button>
          ))}
        </div>
      </section>

      {/* 2. Interactive Highlights Bento Grid */}
      <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        <div className="bg-zinc-900/30 border border-white/5 rounded-3xl p-6 hover:border-orange-500/20 transition-all group">
          <div className="w-12 h-12 bg-orange-950/50 rounded-2xl flex items-center justify-center text-orange-500 mb-4 group-hover:scale-110 transition-transform">
            <Gift className="w-6 h-6" />
          </div>
          <h3 className="text-base font-bold text-white mb-2 font-display">Special Celebration Perks</h3>
          <p className="text-xs text-zinc-400 leading-relaxed">
            Get premium dessert or choice drinks completely on us for birthdays, anniversaries, and corporate events. Just tell us in instructions!
          </p>
        </div>

        <div className="bg-zinc-900/30 border border-white/5 rounded-3xl p-6 hover:border-amber-500/20 transition-all group">
          <div className="w-12 h-12 bg-amber-950/50 rounded-2xl flex items-center justify-center text-amber-500 mb-4 group-hover:scale-110 transition-transform">
            <Clock className="w-6 h-6" />
          </div>
          <h3 className="text-base font-bold text-white mb-2 font-display">Lightning Fast Dispatch</h3>
          <p className="text-xs text-zinc-400 leading-relaxed">
            No stale storage. Cooked fresh upon order and immediately wrapped in specialized food preservation thermal bags.
          </p>
        </div>

        <div className="bg-zinc-900/30 border border-white/5 rounded-3xl p-6 hover:border-orange-500/20 transition-all group sm:col-span-2 lg:col-span-1">
          <div className="w-12 h-12 bg-orange-950/50 rounded-2xl flex items-center justify-center text-orange-500 mb-4 group-hover:scale-110 transition-transform">
            <ChefHat className="w-6 h-6" />
          </div>
          <h3 className="text-base font-bold text-white mb-2 font-display">Gajapati Home Spices</h3>
          <p className="text-xs text-zinc-400 leading-relaxed">
            Freshly prepared homely meals made using traditional spices and recipes crafted by the experienced DFC kitchen team.
          </p>
        </div>
      </section>

      {/* 3. Popular Culinary Masterpieces Section */}
      <section className="flex flex-col gap-6">
        <div className="flex justify-between items-end">
          <div>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-500 to-amber-500 text-xs font-black tracking-widest uppercase">Popular Dishes</span>
            <h3 className="text-2xl font-bold font-display text-white mt-1">DFC Kitchen Super-Sellers</h3>
          </div>
          <button 
            onClick={onOrderNowClick} 
            className="text-xs font-bold text-orange-500 hover:text-orange-400 flex items-center gap-1 transition-all uppercase tracking-wider"
          >
            View Entire Menu →
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {featuredDishes.slice(0, 3).map((item) => (
            <div 
              key={item.id} 
              className="bg-zinc-900/40 border border-white/5 rounded-[22px] overflow-hidden flex flex-col group hover:border-orange-500/20 transition-all duration-300"
              id={`popular-item-${item.id}`}
            >
              {/* Product Thumbnail with Tags */}
              <div className="relative h-48 overflow-hidden">
                <img 
                  src={item.image} 
                  alt={item.name} 
                  className="w-full h-full object-cover group-hover:scale-105 transition-all duration-500" 
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent"></div>
                
                {/* badges overlay */}
                <div className="absolute top-3 left-3 flex flex-col gap-1.5">
                  {item.isPopular && (
                    <span className="px-2.5 py-1 bg-orange-600 text-white text-[9px] font-black uppercase rounded-lg tracking-wide">
                      🔥 MUST HAVE
                    </span>
                  )}
                  {item.isVegetarian ? (
                    <span className="px-2.5 py-1 bg-emerald-600/90 text-white text-[9px] font-black uppercase rounded-lg tracking-wide flex items-center gap-1">
                      <span className="w-1.5 h-1.5 bg-white rounded-full"></span> VEG
                    </span>
                  ) : (
                    <span className="px-2.5 py-1 bg-red-600/90 text-white text-[9px] font-black uppercase rounded-lg tracking-wide flex items-center gap-1">
                      <span className="w-1.5 h-1.5 bg-white rounded-full"></span> NON-VEG
                    </span>
                  )}
                </div>

                <div className="absolute top-3 right-3">
                  <div className="px-2 py-1 bg-black/75 backdrop-blur-md text-amber-400 text-[10px] font-bold rounded-lg flex items-center gap-1">
                    <Star className="w-3 h-3 fill-amber-400" />
                    {item.rating}
                  </div>
                </div>

                <div className="absolute bottom-3 left-3 right-3 flex justify-between items-end">
                  <span className="px-2.5 py-1 bg-zinc-950/70 backdrop-blur-sm rounded-lg text-[10px] font-bold text-zinc-300">
                    {item.category}
                  </span>
                </div>
              </div>

              {/* Content Panel */}
              <div className="p-5 flex-1 flex flex-col justify-between">
                <div>
                  <h4 className="text-base font-bold text-white group-hover:text-orange-500 transition-colors font-display mb-1.5">
                    {item.name}
                  </h4>
                  <p className="text-zinc-400 text-xs leading-relaxed line-clamp-2 mb-4">
                    {item.description}
                  </p>
                </div>

                <div className="flex items-center justify-between pt-2 border-t border-white/5">
                  <div>
                    <span className="text-[10px] text-zinc-500 uppercase font-medium">Single Portion</span>
                    <p className="text-lg font-extrabold text-white">₹{item.price}</p>
                  </div>
                  <button
                    onClick={() => onAddProductToCart(item)}
                    id={`btn-add-popular-${item.id}`}
                    className="px-4 py-2 bg-zinc-900 border border-white/10 hover:border-orange-500/30 hover:bg-orange-600 hover:text-white rounded-xl text-xs font-black text-white transition-all active:scale-95"
                  >
                    + ADD TO CART
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 4. Luxury Catering Promotion Banner Banner */}
      <section className="bg-gradient-to-br from-zinc-950 via-zinc-900 to-orange-950/30 border border-white/5 rounded-3xl p-8 relative overflow-hidden flex flex-col md:flex-row items-center gap-8 group">
        <div className="absolute top-0 right-0 w-[200px] h-[200px] bg-orange-600/5 blur-[80px] rounded-full pointer-events-none"></div>
        <div className="flex-[1.2] flex flex-col items-start">
          <span className="px-3 py-1 bg-orange-950 text-orange-500 border border-orange-500/20 text-[10px] font-black uppercase rounded-lg tracking-wider mb-4">
            DFC Signature Catering
          </span>
          <h3 className="text-2xl md:text-3xl font-bold font-display text-white tracking-tight mb-3">
            Hosting an Event? Let our master chefs treat your guests.
          </h3>
          <p className="text-zinc-400 text-xs leading-relaxed mb-6">
            From elegant birthday settings with 15 family members to grand corporate events for 200+ partners, our gourmet buffets and clay oven setups leave a legendary culinary impression.
          </p>
          <div className="flex flex-wrap gap-3">
            <button
              onClick={onExploreCateringClick}
              className="px-5 py-3 rounded-xl bg-orange-600 hover:bg-orange-500 text-white font-bold text-xs uppercase tracking-wider transition-all"
            >
              Browse Packages & Inquiry
            </button>
            <a
              href="tel:+919861050067"
              className="px-5 py-3 rounded-xl bg-zinc-900 hover:bg-zinc-800 text-zinc-200 border border-white/10 text-xs font-bold uppercase tracking-wider"
            >
              Call Kitchen Manager
            </a>
          </div>
        </div>
        <div className="flex-1 w-full relative">
          <div className="relative rounded-2xl overflow-hidden aspect-[4/3] border border-white/10 shadow-2xl">
            <img 
              src="https://images.unsplash.com/photo-1551024601-bec78aea704b?auto=format&fit=crop&q=80&w=600" 
              alt="Catering Feast" 
              className="w-full h-full object-cover scale-102 group-hover:scale-105 transition-all duration-[4000ms]"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent"></div>
            <div className="absolute bottom-4 left-4 right-4 text-white">
              <p className="text-[10px] text-amber-400 font-extrabold uppercase tracking-widest">Shahi Shubh Vivah & Celebrations</p>
              <h4 className="text-sm font-bold mt-1 font-display">Smoky Live Tandoors & Custom Dessert Rabdi Counters</h4>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
