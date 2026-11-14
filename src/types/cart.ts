export interface CartItem {
  productId: number;
  name: string;
  brand: string;
  volume: string;
  color: string;
  price: number;
  quantity: number;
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
  return `${item.productId}-${item.volume}-${item.color}`;
}
