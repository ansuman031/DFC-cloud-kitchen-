import { FoodItem, Order, OrderStatus, CateringInquiry } from './types';

export function formatWhatsAppMessage(order: Order, whatsappNumber: string): string {
  const itemsStr = order.items
    .map(val => `• ${val.name} x${val.quantity} (₹${val.price * val.quantity})`)
    .join('\n');

  const text = `*New Order - DFC Kitchen* 🍱

*Customer Name:* ${order.customerName}
*Phone Number:* ${order.phoneNumber}
*Delivery Address:* ${order.deliveryAddress}

*Items Ordered:*
${itemsStr}

*Total Amount:* ₹${order.totalAmount}

${order.specialInstructions ? `*Special Instructions:* ${order.specialInstructions}` : ''}

_Generated via DFC Cloud Kitchen Portal_`;

  // Clean the number
  const cleanPhone = whatsappNumber.replace(/\+/g, '').replace(/\s+/g, '');
  return `https://wa.me/${cleanPhone}?text=${encodeURIComponent(text)}`;
}

export function formatCateringWhatsAppMessage(inquiry: CateringInquiry, whatsappNumber: string): string {
  const text = `*New Catering Inquiry - DFC Kitchen* 🍱

*Customer Name:* ${inquiry.customerName}
*Email:* ${inquiry.email}
*Phone:* ${inquiry.phone}
*Event Date:* ${inquiry.eventDate}
*Guests Count:* ${inquiry.guestCount} Pax
*Occasion:* ${inquiry.occasion}
*Selected Package:* ${inquiry.packageSelected}

${inquiry.message ? `*Message:* ${inquiry.message}` : ''}

_Please contact me with custom menu offerings._`;

  const cleanPhone = whatsappNumber.replace(/\+/g, '').replace(/\s+/g, '');
  return `https://wa.me/${cleanPhone}?text=${encodeURIComponent(text)}`;
}

// Generates stable random-looking order IDs
export function generateOrderId(): string {
  const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
  let result = 'DFC-';
  for (let i = 0; i < 5; i++) {
    result += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return result;
}

// Initial mock orders to seed the admin dashboard
export const SEED_ORDERS: Order[] = [
  {
    id: 'DFC-92B10',
    customerName: 'Aniket Kumar',
    phoneNumber: '+91 94371 83294',
    deliveryAddress: 'Gopalini Lane, Palace Street, Paralakhemundi',
    specialInstructions: 'Please deliver near palace road. Make it extra spicy.',
    items: [
      { id: 'meal-02', name: 'Non Veg Thali', quantity: 2, price: 200 },
      { id: 'meal-03', name: 'DFC Smart Meal', quantity: 1, price: 160 }
    ],
    totalAmount: 560,
    status: 'Preparing',
    createdAt: new Date(Date.now() - 3650000).toISOString(),
    orderTime: '45 mins ago'
  },
  {
    id: 'DFC-403A1',
    customerName: 'Sanya Gupta',
    phoneNumber: '+91 82490 12053',
    deliveryAddress: 'Flat 305, Gajapati Enclave, Berhampur',
    specialInstructions: 'Send standard raita pack, do not add onions.',
    items: [
      { id: 'meal-01', name: 'Veg Thali', quantity: 1, price: 150 },
      { id: 'addon-08', name: 'Homestyle Sweet / Gulab Jamun', quantity: 2, price: 20 }
    ],
    totalAmount: 190,
    status: 'Confirmed',
    createdAt: new Date(Date.now() - 1200000).toISOString(),
    orderTime: '15 mins ago'
  },
  {
    id: 'DFC-18F72',
    customerName: 'Rohit Mehra',
    phoneNumber: '+91 99342 04825',
    deliveryAddress: 'Main Bazar Gali, Gunupur',
    specialInstructions: 'Contact on arrival.',
    items: [
      { id: 'meal-04', name: 'DFC Special Meal', quantity: 3, price: 199 }
    ],
    totalAmount: 597,
    status: 'Delivered',
    createdAt: new Date(Date.now() - 10800000).toISOString(),
    orderTime: '3 hours ago'
  },
  {
    id: 'DFC-7711C',
    customerName: 'Dr. Alok Mohanty',
    phoneNumber: '+91 90432 11942',
    deliveryAddress: 'Medical Compound Quarter C-12, Paralakhemundi',
    specialInstructions: 'Leave with security guard.',
    items: [
      { id: 'monthly-01', name: 'Student Meal Plan (Monthly - 1 Time Daily)', quantity: 1, price: 2500 }
    ],
    totalAmount: 2500,
    status: 'Out for Delivery',
    createdAt: new Date(Date.now() - 5400000).toISOString(),
    orderTime: '1.5 hours ago'
  }
];

export const SEED_INQUIRIES: CateringInquiry[] = [
  {
    id: 'INQ-1001',
    customerName: 'Debasmita Patnaik',
    email: 'debasmita@yahoo.co.in',
    phone: '+91 94370 29331',
    eventDate: '2026-07-15',
    guestCount: 25,
    occasion: 'Anniversary Celebration',
    packageSelected: 'Chota Parivar (Small Party Combo) (₹650/Pax)',
    message: 'Require high-quality veg starters option substitution suggestion.',
    status: 'Pending',
    createdAt: new Date(Date.now() - 10000000).toISOString()
  },
  {
    id: 'INQ-1002',
    customerName: 'Siddharth Srichandan',
    email: 'siddharth@gmail.com',
    phone: '+91 70081 53920',
    eventDate: '2026-08-02',
    guestCount: 120,
    occasion: 'Corporate Product Launch',
    packageSelected: 'Ghar Ki Feast (Big Family Package) (₹850/Pax)',
    message: 'Need additional dessert variety. Urgent call back requested.',
    status: 'Contacted',
    createdAt: new Date(Date.now() - 30000000).toISOString()
  }
];
