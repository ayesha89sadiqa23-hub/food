export type ProductCategory = 'all' | 'oils-honey' | 'grains-cacao' | 'spices-spreads';

export interface Product {
  id: string;
  name: string;
  category: Exclude<ProductCategory, 'all'>;
  unit: string;
  origin: string;
  price: number;
  description: string;
  batchTag: string;
  imageUrl: string;
  imageAlt: string;
  harvestDate: string;
  cooperative: string;
  packaging: string;
  tastingNotes: string;
  farmGatePercent: number;
}

export interface BasketItem {
  id: string;
  name: string;
  price: number;
  unit: string;
  qty: number;
}

export type DeliveryMethodId = 'courier' | 'bike';

export interface DeliveryOption {
  id: DeliveryMethodId;
  title: string;
  cost: number;
  costLabel: string;
  subtitle: string;
}

export type PaymentMethod = 'card' | 'apple-pay' | 'bank';

export interface OrderReceipt {
  orderId: string;
  customerName: string;
  email: string;
  address: string;
  deliveryTitle: string;
  paymentMethod: PaymentMethod;
  subtotal: number;
  deliveryCost: number;
  growerShare: number;
  total: number;
  items: BasketItem[];
  timestamp: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
  defaultOpen?: boolean;
}

export interface SupportTicket {
  ticketId: string;
  topic: string;
  orderId?: string;
  message: string;
}
