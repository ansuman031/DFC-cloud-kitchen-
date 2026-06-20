import React from 'react';
import { X, ShoppingCart, Send, ShieldCheck, AlertCircle } from 'lucide-react';
import { CartItem, Order, FoodItem } from '../types';
import { generateOrderId, formatWhatsAppMessage } from '../utils';

interface CheckoutModalProps {
  cart: CartItem[];
  onAddCartItem: (item: FoodItem) => void;
  onRemoveCartItem: (item: FoodItem) => void;
  onClearCart: () => void;
  onClose: () => void;
  onPlaceOrder: (order: Order) => void;
  whatsAppNumber: string;
}

export default function CheckoutModal({
  cart,
  onAddCartItem,
  onRemoveCartItem,
  onClearCart,
  onClose,
  onPlaceOrder,
  whatsAppNumber
}: CheckoutModalProps) {
  const [customerName, setCustomerName] = React.useState('');
  const [phone, setPhone] = React.useState('');
  const [address, setAddress] = React.useState('');
  const [instructions, setInstructions] = React.useState('');
  const [isOrdering, setIsOrdering] = React.useState(false);

  const subtotal = cart.reduce((sum, item) => sum + item.item.price * item.quantity, 0);
  const deliveryCharge = subtotal > 800 ? 0 : 50;
  const totalAmount = subtotal + deliveryCharge;

  const handlePlaceOrderSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customerName || !phone || !address) {
      alert('Please fill out all mandatory fields: Name, Phone Number, and Delivery Address.');
      return;
    }

    setIsOrdering(true);

    const newOrder: Order = {
      id: generateOrderId(),
      customerName,
      phoneNumber: phone,
      deliveryAddress: address,
      specialInstructions: instructions,
      items: cart.map(cartItem => ({
        id: cartItem.item.id,
        name: cartItem.item.name,
        quantity: cartItem.quantity,
        price: cartItem.item.price
      })),
      totalAmount,
      status: 'Pending',
      createdAt: new Date().toISOString(),
      orderTime: 'Just now'
    };

    // Save locally
    onPlaceOrder(newOrder);

    // Format WhatsApp message link
    const waUrl = formatWhatsAppMessage(newOrder, whatsAppNumber);

    // Open WhatsApp flow with delay
    setTimeout(() => {
      window.open(waUrl, '_blank', 'noreferrer');
      setIsOrdering(false);
      onClearCart();
      onClose();
    }, 1500);
  };

  return (
    <div id="checkout-modal-backdrop" className="fixed inset-0 bg-black/80 backdrop-blur-md z-50 flex items-center justify-center p-4 overflow-y-auto">
      <div 
        id="checkout-modal-content" 
        className="bg-zinc-950 border border-white/5 rounded-[32px] w-full max-w-4xl max-h-[90vh] overflow-hidden flex flex-col md:flex-row shadow-2xl animate-in zoom-in-95 duration-200"
      >
        {/* Left pane: Cart Review */}
        <div className="flex-1 p-6 md:p-8 flex flex-col justify-between border-b md:border-b-0 md:border-r border-white/5 overflow-y-auto max-h-[45vh] md:max-h-none">
          <div>
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-xl font-bold font-display text-white flex items-center gap-2">
                <ShoppingCart className="w-5 h-5 text-orange-500" />
                Gourmet Cart
              </h3>
              <button
                onClick={onClearCart}
                id="btn-clear-cart"
                className="text-[10px] uppercase font-bold text-zinc-500 hover:text-orange-500 transition-colors"
              >
                Clear Cart
              </button>
            </div>

            {cart.length > 0 ? (
              <div className="space-y-4">
                {cart.map((cartItem) => (
                  <div
                    key={cartItem.item.id}
                    className="flex justify-between items-center gap-4 bg-zinc-900/30 p-3 rounded-xl border border-white/5"
                    id={`cart-modal-item-${cartItem.item.id}`}
                  >
                    <div className="flex items-center gap-3">
                      <img
                        src={cartItem.item.image}
                        alt={cartItem.item.name}
                        className="w-10 h-10 object-cover rounded-lg shrink-0"
                        referrerPolicy="no-referrer"
                      />
                      <div>
                        <h4 className="text-xs font-bold text-white line-clamp-1">{cartItem.item.name}</h4>
                        <p className="text-[10px] text-zinc-500">₹{cartItem.item.price} each</p>
                      </div>
                    </div>

                    <div className="flex items-center gap-3">
                      <div className="flex items-center bg-zinc-900 border border-white/5 rounded-lg overflow-hidden shrink-0">
                        <button
                          onClick={() => onRemoveCartItem(cartItem.item)}
                          className="px-2.5 py-1 text-zinc-400 hover:text-white font-bold text-xs"
                        >
                          -
                        </button>
                        <span className="px-2 text-white font-extrabold text-xs">
                          {cartItem.quantity}
                        </span>
                        <button
                          onClick={() => onAddCartItem(cartItem.item)}
                          className="px-2.5 py-1 text-zinc-400 hover:text-white font-bold text-xs"
                        >
                          +
                        </button>
                      </div>
                      <span className="text-xs font-bold text-white shrink-0 min-w-[50px] text-right">
                        ₹{cartItem.item.price * cartItem.quantity}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-12 text-zinc-500 text-xs">
                Your gourmet cart is empty. Add culinary delights from our menu!
              </div>
            )}
          </div>

          <div className="mt-8 pt-4 border-t border-white/5 space-y-2.5">
            <div className="flex justify-between text-xs text-zinc-400 font-semibold">
              <span>Cart Subtotal</span>
              <span>₹{subtotal}</span>
            </div>
            <div className="flex justify-between text-xs text-zinc-400 font-semibold">
              <span>Kitchen packaging & Delivery Fee</span>
              <span>{deliveryCharge === 0 ? 'FREE' : `₹${deliveryCharge}`}</span>
            </div>
            {deliveryCharge > 0 && (
              <p className="text-[9px] text-orange-400 font-medium leading-none">
                *Order above ₹800 to enjoy complimentary premium free delivery!
              </p>
            )}
            <div className="h-px bg-white/5 my-2"></div>
            <div className="flex justify-between text-base font-extrabold text-white">
              <span className="font-display">Total Amount Payable</span>
              <span>₹{totalAmount}</span>
            </div>
          </div>
        </div>

        {/* Right pane: Delivery Checkout Details Form */}
        <div className="flex-1 p-6 md:p-8 bg-zinc-900/40 relative flex flex-col justify-between overflow-y-auto">
          {/* Close trigger button */}
          <button
            onClick={onClose}
            id="checkout-close-btn"
            className="absolute top-6 right-6 p-2 rounded-full bg-zinc-950 border border-white/10 text-zinc-400 hover:text-white transition-colors"
          >
            <X className="w-4 h-4" />
          </button>

          <div>
            <h3 className="text-lg font-bold font-display text-white mb-2">Delivery & Dispatch Info</h3>
            <p className="text-[10px] text-zinc-400 leading-relaxed mb-6">
              Please declare your active delivery parameters. This will formulate your instant WhatsApp catalog dispatch payload automatically!
            </p>

            {isOrdering ? (
              <div className="py-20 text-center flex flex-col items-center justify-center gap-3">
                <p className="text-xl">🍱</p>
                <h4 className="text-sm font-extrabold text-white">Compiling Gourmet WhatsApp Payload...</h4>
                <p className="text-zinc-500 text-xs max-w-xs leading-relaxed">
                  We are formulating your customized template with detailed spice directions. Stand by as WhatsApp takes over!
                </p>
              </div>
            ) : (
              <form onSubmit={handlePlaceOrderSubmit} className="space-y-4" id="checkout-form">
                <div>
                  <label className="text-[10px] text-zinc-400 font-extrabold uppercase tracking-widest block mb-1.5">
                    Your Name *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="Enter full name"
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    id="checkout-name-input"
                    className="w-full bg-zinc-950 border border-white/5 rounded-xl px-4 py-3 text-xs text-white placeholder-zinc-700 focus:outline-none focus:border-orange-500"
                  />
                </div>

                <div>
                  <label className="text-[10px] text-zinc-400 font-extrabold uppercase tracking-widest block mb-1.5">
                    Contact / WhatsApp Number *
                  </label>
                  <input
                    type="tel"
                    required
                    placeholder="+91 XXXXX XXXXX"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    id="checkout-phone-input"
                    className="w-full bg-zinc-950 border border-white/5 rounded-xl px-4 py-3 text-xs text-white placeholder-zinc-700 focus:outline-none focus:border-orange-500"
                  />
                </div>

                <div>
                  <label className="text-[10px] text-zinc-400 font-extrabold uppercase tracking-widest block mb-1.5">
                    Full Delivery Address *
                  </label>
                  <textarea
                    required
                    rows={3}
                    placeholder="Provide full address: house number, locality, landmark details in Paralakhemundi, Gunupur, or Berhampur"
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                    id="checkout-address-input"
                    className="w-full bg-zinc-950 border border-white/5 rounded-xl px-4 py-3 text-xs text-white placeholder-zinc-700 focus:outline-none focus:border-orange-500"
                  ></textarea>
                </div>

                <div>
                  <label className="text-[10px] text-zinc-400 font-extrabold uppercase tracking-widest block mb-1.5">
                    Special Kitchen Notes (Spiciness, Allergy Warnings)
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. Mild spicy, send extra chutney, leave at door..."
                    value={instructions}
                    onChange={(e) => setInstructions(e.target.value)}
                    id="checkout-instructions-input"
                    className="w-full bg-zinc-950 border border-white/5 rounded-xl px-4 py-3 text-xs text-white placeholder-zinc-700 focus:outline-none focus:border-orange-500"
                  />
                </div>

                <div className="pt-4">
                  <button
                    type="submit"
                    disabled={cart.length === 0}
                    id="btn-place-order-whatsapp"
                    className="w-full py-4 rounded-xl bg-orange-600 hover:bg-orange-500 disabled:bg-zinc-800 disabled:text-zinc-600 disabled:cursor-not-allowed text-white font-black text-xs uppercase tracking-widest transition-all flex items-center justify-center gap-2 shadow-[0_0_20px_rgba(234,88,12,0.3)]"
                  >
                    <Send className="w-4 h-4 fill-white" />
                    Place Order & Launch WhatsApp Detail Chat
                  </button>
                </div>
              </form>
            )}
          </div>

          <div className="mt-8 flex items-center gap-2 justify-center text-[10px] text-zinc-500 font-semibold uppercase">
            <ShieldCheck className="w-4 h-4 text-emerald-500" />
            <span>DFC Zero-leak Secure checkout routing</span>
          </div>
        </div>
      </div>
    </div>
  );
}
