import { createContext, useContext, useEffect, useState } from "react";
import type { ReactNode } from "react";
import { cartItems } from "../data/cartItems";
import type { CartItem } from "../types/cart";

const storageKey = "paint-store-cart";

interface CartContextValue {
  items: CartItem[];
  totalQuantity: number;
  subtotal: number;
  storageError: string;
  addToCart: (item: CartItem) => void;
  updateQuantity: (item: CartItem, quantity: number) => void;
  removeItem: (item: CartItem) => void;
}

const CartContext = createContext<CartContextValue | undefined>(undefined);

// kiểm tra dữ liệu giỏ hàng đã lưu
function isCartItem(value: unknown): value is CartItem {
  if (typeof value !== "object" || value === null) return false;
  const item = value as Record<string, unknown>;

  return (
    typeof item.productId === "number" && Number.isSafeInteger(item.productId) &&
    typeof item.name === "string" &&
    typeof item.brand === "string" &&
    typeof item.volume === "string" &&
    typeof item.color === "string" &&
    typeof item.price === "number" && Number.isFinite(item.price) && item.price >= 0 &&
    typeof item.quantity === "number" && Number.isSafeInteger(item.quantity) && item.quantity > 0
  );
}

// lấy giỏ đã lưu hoặc dùng dữ liệu mẫu khi chưa có giỏ
function loadCart(): CartItem[] {
  try {
    const savedCart = localStorage.getItem(storageKey);
    if (savedCart === null) return cartItems;

    const data: unknown = JSON.parse(savedCart);
    if (Array.isArray(data) && data.every(isCartItem)) return data;
  } catch {
    return cartItems;
  }

  return cartItems;
}

// phân biệt sản phẩm theo dung tích và màu
function isSameItem(first: CartItem, second: CartItem) {
  return first.productId === second.productId &&
    first.volume === second.volume && first.color === second.color;
}

// cung cấp giỏ hàng dùng chung cho các trang
export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>(loadCart);
  const [storageError, setStorageError] = useState("");

  // lưu giỏ hàng mỗi khi dữ liệu thay đổi
  useEffect(() => {
    try {
      localStorage.setItem(storageKey, JSON.stringify(items));
      setStorageError("");
    } catch {
      setStorageError("Không thể lưu giỏ hàng trên trình duyệt, dữ liệu có thể mất khi tải lại trang");
    }
  }, [items]);

  // thêm sản phẩm và gộp số lượng nếu cùng lựa chọn
  function addToCart(item: CartItem) {
    if (!isCartItem(item)) return;

    setItems((currentItems) => {
      const existingItem = currentItems.find((current) => isSameItem(current, item));
      if (!existingItem) return [...currentItems, { ...item }];
      const quantity = existingItem.quantity + item.quantity;
      if (!Number.isSafeInteger(quantity)) return currentItems;

      return currentItems.map((current) =>
        isSameItem(current, item) ? { ...current, quantity } : current,
      );
    });
  }

  // cập nhật số lượng nguyên và lớn hơn không
  function updateQuantity(item: CartItem, quantity: number) {
    if (!Number.isSafeInteger(quantity) || quantity < 1) return;

    setItems((currentItems) => currentItems.map((current) =>
      isSameItem(current, item) ? { ...current, quantity } : current,
    ));
  }

  // xóa đúng sản phẩm với dung tích và màu đã chọn
  function removeItem(item: CartItem) {
    setItems((currentItems) => currentItems.filter((current) => !isSameItem(current, item)));
  }

  const totalQuantity = items.reduce((total, item) => total + item.quantity, 0);
  const subtotal = items.reduce((total, item) => total + item.price * item.quantity, 0);

  return (
    <CartContext.Provider value={{ items, totalQuantity, subtotal, storageError, addToCart, updateQuantity, removeItem }}>
      {children}
    </CartContext.Provider>
  );
}

// lấy dữ liệu và thao tác giỏ hàng trong component
export function useCart() {
  const context = useContext(CartContext);
  if (!context) throw new Error("useCart cần được dùng bên trong CartProvider");
  return context;
}
