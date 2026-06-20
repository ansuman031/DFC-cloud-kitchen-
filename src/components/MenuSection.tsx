import React from 'react';
import { Search, Star, MessageSquareCode, ShoppingBag, ArrowRight } from 'lucide-react';
import { FoodItem, CartItem } from '../types';

interface MenuSectionProps {
  foodItems: FoodItem[];
  cart: CartItem[];
  onAddCartItem: (item: FoodItem) => void;
  onRemoveCartItem: (item: FoodItem) => void;
  onClearCart: () => void;
  onCheckoutClick: () => void;
}

export default function MenuSection({
  foodItems,
  cart,
  onAddCartItem,
  onRemoveCartItem,
  onClearCart,
  onCheckoutClick
}: MenuSectionProps) {
  const [searchQuery, setSearchQuery] = React.useState('');
  const [selectedCategory, setSelectedCategory] = React.useState('All');
  const [onlyVegetarian, setOnlyVegetarian] = React.useState(false);

  // Derive unique categories
  const categories = ['All', ...Array.from(new Set(foodItems.map(item => item.category)))];

  // Filter items
  const filteredItems = foodItems.filter(item => {
    const matchesSearch = item.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          item.description.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === 'All' || item.category === selectedCategory;
    const matchesVeg = !onlyVegetarian || item.isVegetarian;

    return matchesSearch && matchesCategory && matchesVeg;
  });

  const getCartQuantity = (itemId: string) => {
    const found = cart.find(cartItem => cartItem.item.id === itemId);
    return found ? found.quantity : 0;
  };

  const totalAmount = cart.reduce((sum, item) => sum + item.item.price * item.quantity, 0);
  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <div className="flex flex-col gap-8">
      {/* Search and Filters Section */}
      <div className="flex flex-col md:flex-row gap-4 items-center justify-between p-6 rounded-3xl bg-zinc-900/40 border border-white/5 sticky top-20 z-30 backdrop-blur-md">
        <div className="relative w-full md:max-w-md">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-500 w-4.5 h-4.5" />
          <input
            type="text"
            placeholder="Search specialties (e.g. Biryani, Butter Chicken, Dal)..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            id="search-input"
            className="w-full pl-11 pr-4 py-3 bg-black/60 border border-white/5 rounded-2xl text-sm text-white placeholder-zinc-500 focus:outline-none focus:border-orange-500/50 transition-all font-sans"
          />
        </div>

        <div className="flex w-full md:w-auto items-center justify-between md:justify-end gap-4">
          {/* Vegetarian Toggle Switch */}
          <button
            onClick={() => setOnlyVegetarian(!onlyVegetarian)}
            id="btn-toggle-veg"
            className={`px-4 py-2.5 rounded-2xl text-xs font-bold uppercase tracking-wider border transition-all flex items-center gap-2 ${
              onlyVegetarian
                ? 'bg-emerald-900/30 border-emerald-500 text-emerald-400'
                : 'border-white/5 bg-black/40 text-zinc-400 hover:text-white'
            }`}
          >
            <span className={`w-2.5 h-2.5 rounded-full ${onlyVegetarian ? 'bg-emerald-400' : 'bg-zinc-600'}`}></span>
            Veg Only
          </button>

          <span className="text-xs text-zinc-500 font-bold uppercase tracking-wider">
            {filteredItems.length} Dishes
          </span>
        </div>
      </div>

      {/* Category Pills Slider */}
      <div className="flex gap-2.5 overflow-x-auto pb-3 snap-x scrollbar-none">
        {categories.map((category) => (
          <button
            key={category}
            onClick={() => setSelectedCategory(category)}
            id={`category-pill-${category.replace(/\s+/g, '-')}`}
            className={`px-5 py-3 rounded-full text-xs font-bold uppercase tracking-widest transition-all whitespace-nowrap snap-align-start ${
              selectedCategory === category
                ? 'bg-orange-600 text-white shadow-[0_0_15px_rgba(234,88,12,0.3)]'
                : 'bg-zinc-900/50 hover:bg-zinc-900 text-zinc-400 hover:text-white border border-white/5'
            }`}
          >
            {category}
          </button>
        ))}
      </div>

      {/* Food Grid */}
      {filteredItems.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredItems.map((item) => {
            const quantityInCart = getCartQuantity(item.id);
            return (
              <div
                key={item.id}
                className="bg-zinc-900/30 border border-white/5 hover:border-orange-500/20 rounded-[24px] overflow-hidden flex flex-col justify-between group transition-all duration-300 relative"
                id={`menu-card-${item.id}`}
              >
                {/* Thumbnail Layer */}
                <div className="relative h-44 overflow-hidden">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-full h-full object-cover group-hover:scale-103 transition-transform duration-500"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black via-black/10 to-transparent"></div>

                  {/* Rating / Review Layer */}
                  <div className="absolute top-3 right-3 px-2 py-1 bg-black/60 backdrop-blur-md rounded-lg text-amber-500 text-[10px] font-bold flex items-center gap-1 border border-white/5">
                    <Star className="w-3.5 h-3.5 fill-amber-500" />
                    {item.rating}
                  </div>

                  {/* Veg / Non-veg marker */}
                  <div className="absolute top-3 left-3">
                    {item.isVegetarian ? (
                      <span className="px-2 py-1 bg-emerald-600/90 text-white text-[9px] font-black uppercase rounded-lg tracking-wide flex items-center gap-1">
                        <span className="w-1.5 h-1.5 bg-white rounded-full"></span> VEG
                      </span>
                    ) : (
                      <span className="px-2 py-1 bg-red-600/90 text-white text-[9px] font-black uppercase rounded-lg tracking-wide flex items-center gap-1">
                        <span className="w-1.5 h-1.5 bg-white rounded-full"></span> NON-VEG
                      </span>
                    )}
                  </div>
                </div>

                {/* Content Details */}
                <div className="p-5 flex-1 flex flex-col justify-between gap-4">
                  <div>
                    <span className="text-[10px] text-orange-500 font-extrabold uppercase tracking-widest">
                      {item.category}
                    </span>
                    <h4 className="text-base font-bold text-white font-display mt-1 leading-snug group-hover:text-orange-400 transition-colors">
                      {item.name}
                    </h4>
                    <p className="text-zinc-400 text-xs leading-relaxed mt-2 line-clamp-2">
                      {item.description}
                    </p>
                  </div>

                  <div className="flex items-center justify-between pt-3 border-t border-white/5">
                    <div>
                      <p className="text-sm font-extrabold text-white">₹{item.price}</p>
                      <p className="text-[9px] text-zinc-500">Includes packaging</p>
                    </div>

                    {quantityInCart > 0 ? (
                      <div className="flex items-center bg-orange-600 rounded-xl overflow-hidden border border-orange-500">
                        <button
                          onClick={() => onRemoveCartItem(item)}
                          id={`btn-minus-${item.id}`}
                          className="px-3 py-1.5 text-white hover:bg-orange-700 font-bold text-xs"
                        >
                          -
                        </button>
                        <span className="px-2.5 text-white text-xs font-black">
                          {quantityInCart}
                        </span>
                        <button
                          onClick={() => onAddCartItem(item)}
                          id={`btn-plus-${item.id}`}
                          className="px-3 py-1.5 text-white hover:bg-orange-700 font-bold text-xs"
                        >
                          +
                        </button>
                      </div>
                    ) : (
                      <button
                        onClick={() => onAddCartItem(item)}
                        id={`btn-add-menu-${item.id}`}
                        className="px-4 py-2 bg-zinc-900 border border-white/10 hover:border-orange-500/30 hover:bg-orange-600 hover:text-white rounded-xl text-xs font-black text-white transition-all active:scale-95"
                      >
                        + ADD
                      </button>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        <div className="py-20 text-center bg-zinc-900/20 border border-white/5 rounded-3xl">
          <p className="text-zinc-500 text-sm">No gourmet dishes found matching your selection.</p>
          <button
            onClick={() => {
              setSearchQuery('');
              setSelectedCategory('All');
              setOnlyVegetarian(false);
            }}
            className="mt-4 px-4 py-2 bg-zinc-800 text-white rounded-xl text-xs font-bold uppercase tracking-wider"
          >
            Clear all filters
          </button>
        </div>
      )}

      {/* Sticky Mobile/Bottom Cart Bar indicator */}
      {cart.length > 0 && (
        <div id="sticky-cart-bar" className="fixed bottom-6 left-6 right-6 md:left-auto md:right-12 md:max-w-md bg-gradient-to-r from-orange-600 to-amber-600 rounded-2xl p-4 flex items-center justify-between shadow-2xl z-40 animate-bounce">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-black/20 rounded-xl flex items-center justify-center text-white text-sm font-black">
              {totalItems}
            </div>
            <div>
              <p className="text-xs font-black text-black">₹{totalAmount} Total</p>
              <p className="text-[10px] text-zinc-900 font-medium">Click checkout to open WhatsApp flow</p>
            </div>
          </div>
          <button
            onClick={onCheckoutClick}
            id="sticky-cart-checkout-btn"
            className="px-4 py-2 bg-black text-white text-xs font-black uppercase tracking-wider rounded-xl hover:scale-105 active:scale-95 transition-all flex items-center gap-1.5"
          >
            Checkout
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      )}
    </div>
  );
}
