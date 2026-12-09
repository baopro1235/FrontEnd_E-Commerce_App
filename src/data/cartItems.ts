import type { CartItem } from "../types/cart";

export const cartItems: CartItem[] = [
  {
    productId: 1,
    name: "Sơn nội thất lau chùi",
    brand: "Dulux",
    volume: "5 lít",
    color: "Trắng",
    price: 650000,
    quantity: 2,
    image: "/images/interior-paint.jpg",
  },
  {
    productId: 2,
    name: "Sơn ngoại thất chống thấm",
    brand: "Jotun",
    volume: "18 lít",
    color: "Trắng",
    price: 1850000,
    quantity: 1,
    image: "/images/exterior-paint.jpg",
  },
];
