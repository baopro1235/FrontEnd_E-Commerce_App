import type {
  Order,
  OrderItem,
  PaymentMethod,
  ShippingInfo,
  ShippingMethod,
} from "../types/order";

const ORDERS_STORAGE_KEY = "paint-store-orders";

const sampleOrders: Order[] = [
  {
    id: "DH-20261118-101",
    userId: "u1",
    createdAt: "2026-11-18T09:30:00+07:00",
    items: [
      {
        productId: 1,
        name: "Sơn nội thất lau chùi",
        brand: "Dulux",
        volume: "5 lít",
        color: "Trắng",
        price: 650000,
        quantity: 2,
      },
    ],
    shippingInfo: {
      fullName: "Nguyễn Minh Tuấn",
      phone: "0912345678",
      address: "125 Nguyễn Văn Cừ, Quận 5, TP. Hồ Chí Minh",
      note: "Giao giờ hành chính",
    },
    shippingMethod: "standard",
    paymentMethod: "cod",
    couponCode: "SON10",
    subtotal: 1300000,
    discount: 130000,
    shippingFee: 0,
    total: 1170000,
    status: "completed",
  },
  {
    id: "DH-20261119-204",
    userId: "guest",
    createdAt: "2026-11-19T15:12:00+07:00",
    items: [
      {
        productId: 2,
        name: "Sơn ngoại thất chống thấm",
        brand: "Jotun",
        volume: "18 lít",
        color: "Xám nhạt",
        price: 1850000,
        quantity: 1,
      },
    ],
    shippingInfo: {
      fullName: "Trần Thị Hương",
      phone: "0987654321",
      address: "48 Lê Lợi, Quận Hải Châu, Đà Nẵng",
      note: "",
    },
    shippingMethod: "standard",
    paymentMethod: "bank_transfer",
    couponCode: null,
    subtotal: 1850000,
    discount: 0,
    shippingFee: 0,
    total: 1850000,
    status: "shipping",
  },
];

export interface CreateOrderInput {
  userId?: string;
  items: OrderItem[];
  shippingInfo: ShippingInfo;
  shippingMethod?: ShippingMethod;
  paymentMethod: PaymentMethod;
  couponCode: string | null;
  subtotal: number;
  discount: number;
  shippingFee: number;
  total: number;
}

// doc danh sach don hang tu localStorage hoac dung du lieu mau
export function getOrders(): Order[] {
  try {
    const raw = localStorage.getItem(ORDERS_STORAGE_KEY);
    if (raw === null) {
      localStorage.setItem(ORDERS_STORAGE_KEY, JSON.stringify(sampleOrders));
      return sampleOrders;
    }

    const parsed: unknown = JSON.parse(raw);
    if (Array.isArray(parsed)) {
      return parsed as Order[];
    }
  } catch {
    return sampleOrders;
  }

  return sampleOrders;
}

function saveOrders(orders: Order[]) {
  try {
    localStorage.setItem(ORDERS_STORAGE_KEY, JSON.stringify(orders));
  } catch {
    // bo qua neu trinh duyet chan localStorage
  }
}

// tao ma don hang ngau nhien theo ngay
function generateOrderId(): string {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, "0");
  const d = String(now.getDate()).padStart(2, "0");
  const suffix = String(Math.floor(100 + Math.random() * 900));
  return `DH-${y}${m}${d}-${suffix}`;
}

// tao don hang moi va luu len dau danh sach
export function createOrder(input: CreateOrderInput): Order {
  const newOrder: Order = {
    id: generateOrderId(),
    userId: input.userId ?? "guest",
    createdAt: new Date().toISOString(),
    items: input.items.map((item) => ({ ...item })),
    shippingInfo: {
      fullName: input.shippingInfo.fullName.trim(),
      phone: input.shippingInfo.phone.trim(),
      address: input.shippingInfo.address.trim(),
      note: input.shippingInfo.note.trim(),
    },
    shippingMethod: input.shippingMethod ?? "standard",
    paymentMethod: input.paymentMethod,
    couponCode: input.couponCode,
    subtotal: input.subtotal,
    discount: input.discount,
    shippingFee: input.shippingFee,
    total: input.total,
    status: "pending",
  };

  const currentOrders = getOrders();
  saveOrders([newOrder, ...currentOrders]);
  return newOrder;
}

// tim don hang theo ma don
export function getOrderById(orderId: string): Order | undefined {
  return getOrders().find((order) => order.id === orderId);
}

// tim don hang theo ma va dung tai khoan dang xem
export function getOrderByIdForUser(
  orderId: string,
  userId?: string,
): Order | undefined {
  const targetUserId = userId ?? "guest";
  return getOrders().find(
    (order) =>
      order.id === orderId && (order.userId ?? "guest") === targetUserId,
  );
}

// loc danh sach don hang theo nguoi dung hien tai
export function getOrdersByUser(userId?: string): Order[] {
  const targetUserId = userId ?? "guest";
  return getOrders().filter(
    (order) => (order.userId ?? "guest") === targetUserId,
  );
}

// huy don hang khi dang o trang thai cho xac nhan
export function cancelOrder(
  orderId: string,
  userId?: string,
): Order | undefined {
  const orders = getOrders();
  let updatedOrder: Order | undefined;

  const nextOrders = orders.map((order) => {
    const matchesUser =
      userId === undefined || (order.userId ?? "guest") === userId;
    if (order.id === orderId && matchesUser && order.status === "pending") {
      updatedOrder = { ...order, status: "cancelled" };
      return updatedOrder;
    }
    return order;
  });

  if (updatedOrder) {
    saveOrders(nextOrders);
  }

  return updatedOrder;
}
