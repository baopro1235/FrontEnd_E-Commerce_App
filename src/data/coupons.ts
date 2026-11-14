import type { Coupon } from "../types/cart";

export const availableCoupons: Coupon[] = [
  {
    code: "SON10",
    description: "Giảm 10% tối đa 200.000đ cho đơn từ 500.000đ",
    type: "percent",
    value: 10,
    minOrder: 500000,
    maxDiscount: 200000,
  },
  {
    code: "GIAM50K",
    description: "Giảm 50.000đ cho đơn từ 300.000đ",
    type: "fixed",
    value: 50000,
    minOrder: 300000,
  },
  {
    code: "SON200K",
    description: "Giảm 200.000đ cho đơn từ 2.000.000đ",
    type: "fixed",
    value: 200000,
    minOrder: 2000000,
  },
];
