export type SizeOption = 'S' | 'M' | 'L' | 'XL';

export type CategoryFilter = 'All' | 'Co-ord sets' | 'Western wear' | 'New arrivals';

export type OrderStatus =
  | 'New Order'
  | 'Packed'
  | 'Dispatched'
  | 'Store Pickup'
  | 'Delivered';

export type PaymentMode = 'UPI / Online' | 'Rajkot Store Pickup';

export type PageRoute = 'storefront' | 'product' | 'checkout' | 'track' | 'admin';

export interface Product {
  id: string;
  name: string;
  shortName: string;
  category: Exclude<CategoryFilter, 'All'>;
  sub: string;
  price: number;
  img: string;
  gallery: string[];
  tag: string;
  isNew: boolean;
  description: string;
  fabricCare: string;
}

export interface ProductMetric {
  productId: string;
  unitsSold: number;
  revenue: number;
  stock: number;
}

export interface BagItem {
  id: string;
  name: string;
  price: number;
  size: SizeOption;
  qty: number;
  img: string;
}

export interface Offer {
  id: string;
  title: string;
  code: string;
  discount: number;
  active: boolean;
  desc: string;
}

export interface Order {
  id: string;
  customer: string;
  phone?: string;
  address?: string;
  payMode?: PaymentMode;
  items: string;
  units: number;
  total: number;
  status: OrderStatus;
  time: string;
}
