import { createContext, useContext, useState } from "react";
import type { ReactNode } from "react";
import { cartItems } from "../data/cartItems";
import { availableCoupons } from "../data/coupons";
import { getCartItemKey } from "../types/cart";
import type { CartItem, Coupon, CouponApplyResult } from "../types/cart";

const storageKey = "paint-store-cart";

interface CartContextValue {
  items: CartItem[];
  totalQuantity: number;
  subtotal: number;
  selectedItems: CartItem[];
  selectedQuantity: number;
  selectedSubtotal: number;
  isAllSelected: boolean;
  appliedCoupon: Coupon | null;
  discountAmount: number;
  finalTotal: number;
  storageError: string;
  isItemSelected: (item: CartItem) => boolean;
  toggleItemSelection: (item: CartItem) => void;
  toggleSelectAll: () => void;
  addToCart: (item: CartItem) => void;
  updateQuantity: (item: CartItem, quantity: number) => void;
  removeItem: (item: CartItem) => void;
  applyCoupon: (code: string) => CouponApplyResult;
  removeCoupon: () => void;
  clearSelectedItems: () => void;
  removeSelectedItems: () => void;
  resetSampleCart: () => void;
}

const CartContext = createContext<CartContextValue | undefined>(undefined);

// kiểm tra dữ liệu giỏ hàng đã lưu
function isCartItem(value: unknown): value is CartItem {
  if (typeof value !== "object" || value === null) return false;
  const item = value as Record<string, unknown>;
  const validProductId =
    (typeof item.productId === "number" && Number.isSafeInteger(item.productId)) ||
    (typeof item.productId === "string" && item.productId.trim().length > 0);
  const validImage = item.image === undefined || typeof item.image === "string";

  return (
    validProductId &&
    validImage &&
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
  return (
    String(first.productId) === String(second.productId) &&
    first.volume === second.volume &&
    first.color === second.color
  );
}

// tính số tiền giảm giá theo mã và tạm tính đã chọn
function calculateDiscount(coupon: Coupon | null, orderSubtotal: number): number {
  if (!coupon || orderSubtotal < coupon.minOrder) return 0;

  if (coupon.type === "fixed") {
    return Math.min(coupon.value, orderSubtotal);
  }

  const rawDiscount = Math.round((orderSubtotal * coupon.value) / 100);
  const capped = coupon.maxDiscount ? Math.min(rawDiscount, coupon.maxDiscount) : rawDiscount;
  return Math.min(capped, orderSubtotal);
}

// cung cấp giỏ hàng dùng chung cho các trang
export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>(loadCart);
  const [selectedKeys, setSelectedKeys] = useState<string[]>(() =>
    loadCart().map(getCartItemKey),
  );
  const [appliedCoupon, setAppliedCoupon] = useState<Coupon | null>(null);
  const [storageError, setStorageError] = useState("");

  function updateItemsAndPersist(updater: (current: CartItem[]) => CartItem[]) {
    setItems((currentItems) => {
      const nextItems = updater(currentItems);
      try {
        localStorage.setItem(storageKey, JSON.stringify(nextItems));
        setStorageError("");
      } catch {
        setStorageError(
          "Không thể lưu giỏ hàng trên trình duyệt, dữ liệu có thể mất khi tải lại trang",
        );
      }
      return nextItems;
    });
  }

  function isItemSelected(item: CartItem): boolean {
    return selectedKeys.includes(getCartItemKey(item));
  }

  function toggleItemSelection(item: CartItem) {
    const key = getCartItemKey(item);
    setSelectedKeys((current) =>
      current.includes(key) ? current.filter((k) => k !== key) : [...current, key],
    );
  }

  const isAllSelected =
    items.length > 0 && items.every((item) => selectedKeys.includes(getCartItemKey(item)));

  function toggleSelectAll() {
    if (isAllSelected) {
      setSelectedKeys([]);
    } else {
      setSelectedKeys(items.map(getCartItemKey));
    }
  }

  // thêm sản phẩm và gộp số lượng nếu cùng lựa chọn
  function addToCart(item: CartItem) {
    if (!isCartItem(item)) return;
    const key = getCartItemKey(item);

    updateItemsAndPersist((currentItems) => {
      const existingItem = currentItems.find((current) => isSameItem(current, item));
      if (!existingItem) return [...currentItems, { ...item }];
      const quantity = existingItem.quantity + item.quantity;
      if (!Number.isSafeInteger(quantity)) return currentItems;

      return currentItems.map((current) =>
        isSameItem(current, item) ? { ...current, quantity } : current,
      );
    });

    setSelectedKeys((current) => (current.includes(key) ? current : [...current, key]));
  }

  // cập nhật số lượng nguyên và lớn hơn không
  function updateQuantity(item: CartItem, quantity: number) {
    if (!Number.isSafeInteger(quantity) || quantity < 1) return;

    updateItemsAndPersist((currentItems) =>
      currentItems.map((current) =>
        isSameItem(current, item) ? { ...current, quantity } : current,
      ),
    );
  }

  // xóa đúng sản phẩm với dung tích và màu đã chọn
  function removeItem(item: CartItem) {
    const key = getCartItemKey(item);
    updateItemsAndPersist((currentItems) =>
      currentItems.filter((current) => !isSameItem(current, item)),
    );
    setSelectedKeys((current) => current.filter((k) => k !== key));
  }

  const totalQuantity = items.reduce((total, item) => total + item.quantity, 0);
  const subtotal = items.reduce((total, item) => total + item.price * item.quantity, 0);

  const selectedItems = items.filter((item) => selectedKeys.includes(getCartItemKey(item)));
  const selectedQuantity = selectedItems.reduce((total, item) => total + item.quantity, 0);
  const selectedSubtotal = selectedItems.reduce(
    (total, item) => total + item.price * item.quantity,
    0,
  );

  const discountAmount = calculateDiscount(appliedCoupon, selectedSubtotal);
  const finalTotal = Math.max(0, selectedSubtotal - discountAmount);

  function applyCoupon(code: string): CouponApplyResult {
    const normalized = code.trim().toUpperCase();
    if (!normalized) {
      return { ok: false, message: "Vui lòng nhập mã giảm giá" };
    }

    if (selectedItems.length === 0) {
      return { ok: false, message: "Vui lòng chọn ít nhất 1 sản phẩm trước khi áp dụng mã" };
    }

    const found = availableCoupons.find((coupon) => coupon.code === normalized);
    if (!found) {
      return { ok: false, message: "Mã giảm giá không hợp lệ hoặc đã hết hạn" };
    }

    if (selectedSubtotal < found.minOrder) {
      return {
        ok: false,
        message: `Đơn hàng cần tối thiểu ${found.minOrder.toLocaleString("vi-VN")} đ để dùng mã ${found.code}`,
      };
    }

    setAppliedCoupon(found);
    return { ok: true, message: `Đã áp dụng mã ${found.code}: ${found.description}` };
  }

  function removeCoupon() {
    setAppliedCoupon(null);
  }

  // xoa cac san pham da dat khoi gio hang sau khi checkout
  function clearSelectedItems() {
    updateItemsAndPersist((currentItems) =>
      currentItems.filter((item) => !selectedKeys.includes(getCartItemKey(item))),
    );
    setSelectedKeys([]);
    setAppliedCoupon(null);
  }

  // xoa nhanh cac san pham dang duoc tick chon trong gio
  function removeSelectedItems() {
    if (selectedKeys.length === 0) return;
    updateItemsAndPersist((currentItems) =>
      currentItems.filter((item) => !selectedKeys.includes(getCartItemKey(item))),
    );
    setSelectedKeys([]);
  }

  // khoi phuc gio hang mau de test hoac mua nhanh
  function resetSampleCart() {
    const restored = cartItems.map((item) => ({ ...item }));
    updateItemsAndPersist(() => restored);
    setSelectedKeys(restored.map(getCartItemKey));
    setAppliedCoupon(null);
  }

  return (
    <CartContext.Provider
      value={{
        items,
        totalQuantity,
        subtotal,
        selectedItems,
        selectedQuantity,
        selectedSubtotal,
        isAllSelected,
        appliedCoupon,
        discountAmount,
        finalTotal,
        storageError,
        isItemSelected,
        toggleItemSelection,
        toggleSelectAll,
        addToCart,
        updateQuantity,
        removeItem,
        applyCoupon,
        removeCoupon,
        clearSelectedItems,
        removeSelectedItems,
        resetSampleCart,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

// lấy dữ liệu và thao tác giỏ hàng trong component
// eslint-disable-next-line react-refresh/only-export-components
export function useCart() {
  const context = useContext(CartContext);
  if (!context) throw new Error("useCart cần được dùng bên trong CartProvider");
  return context;
}
