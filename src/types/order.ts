import type { CartItem } from "./cart";

export type PaymentMethod = "cod" | "bank_transfer";

export type ShippingMethod = "standard" | "express";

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
  userId?: string;
  createdAt: string;
  items: OrderItem[];
  shippingInfo: ShippingInfo;
  shippingMethod?: ShippingMethod;
  paymentMethod: PaymentMethod;
  couponCode: string | null;
  subtotal: number;
  discount: number;
  shippingFee: number;
  total: number;
  status: OrderStatus;
}

export const SHIPPING_METHOD_LABELS: Record<ShippingMethod, string> = {
  standard: "Giao hàng tiêu chuẩn (2–3 ngày)",
  express: "Giao nhanh nội thành (trong ngày)",
};

export const ORDER_STATUS_LABELS: Record<OrderStatus, string> = {
  pending: "Chờ xác nhận",
  confirmed: "Đã xác nhận",
  shipping: "Đang giao",
  completed: "Hoàn thành",
  cancelled: "Đã hủy",
};
