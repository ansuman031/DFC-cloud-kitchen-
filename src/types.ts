export interface FoodItem {
  id: string;
  name: string;
  description: string;
  category: string;
  price: number;
  rating: number;
  reviewsCount: number;
  image: string;
  isPopular: boolean;
  isVegetarian: boolean;
}

export interface CartItem {
  item: FoodItem;
  quantity: number;
}

export type OrderStatus = 'Pending' | 'Confirmed' | 'Preparing' | 'Out for Delivery' | 'Delivered';

export interface Order {
  id: string;
  customerName: string;
  phoneNumber: string;
  deliveryAddress: string;
  specialInstructions: string;
  items: {
    id: string;
    name: string;
    quantity: number;
    price: number;
  }[];
  totalAmount: number;
  status: OrderStatus;
  createdAt: string;
  orderTime: string;
}

export interface CateringInquiry {
  id: string;
  customerName: string;
  email: string;
  phone: string;
  eventDate: string;
  guestCount: number;
  occasion: string;
  packageSelected: string;
  message: string;
  status: 'Pending' | 'Contacted' | 'Closed';
  createdAt: string;
}

export interface AdminSettings {
  whatsAppNumber: string;
  cloudKitchenName: string;
  isAcceptingOrders: boolean;
  deliveryCharge: number;
  minimumOrder: number;
}
