export interface CartItem {
  productId: number | string;
  name: string;
  brand: string;
  volume: string;
  color: string;
  price: number;
  quantity: number;
  image?: string;
}

export type CouponType = "percent" | "fixed";

export interface Coupon {
  code: string;
  description: string;
  type: CouponType;
  value: number;
  minOrder: number;
  maxDiscount?: number;
}

export interface CouponApplyResult {
  ok: boolean;
  message: string;
}

export function getCartItemKey(item: CartItem): string {
  return `${String(item.productId)}-${item.volume}-${item.color}`;
}
