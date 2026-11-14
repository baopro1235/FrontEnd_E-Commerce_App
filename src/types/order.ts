import type { CartItem } from "./cart";

export type PaymentMethod = "cod" | "bank_transfer";

export type OrderStatus =
  | "pending"
  | "confirmed"
  | "shipping"
  | "completed"
  | "cancelled";

export interface ShippingInfo {
  fullName: string;
  phone: string;
  address: string;
  note: string;
}

export type OrderItem = CartItem;

export interface Order {
  id: string;
  createdAt: string;
  items: OrderItem[];
  shippingInfo: ShippingInfo;
  paymentMethod: PaymentMethod;
  couponCode: string | null;
  subtotal: number;
  discount: number;
  shippingFee: number;
  total: number;
  status: OrderStatus;
}
